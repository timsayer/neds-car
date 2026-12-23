"""Start upright, then test both landscape directions and orientation fallback."""
import os
from playwright.sync_api import sync_playwright
url=os.getenv("PREVIEW_URL","http://127.0.0.1:4173/").rstrip("/")+"/"
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':393,'height':854},has_touch=True,is_mobile=True)
 page.set_default_timeout(180000)
 errors=[]
 page.on('pageerror',lambda m:errors.append(str(m)))
 page.goto(url+"?test=1&mobile=1&autoTilt=1")
 page.wait_for_function("window.qa?.state.state==='home'")
 def samples(deg,source='motion',count=25):
  return page.evaluate("""async ([deg,source,count])=>{
  for(let j=0;j<count;j++){
   const a=deg*Math.PI/180,g={x:-9.81*Math.sin(a),y:9.81*Math.cos(a),z:0}
   const e=new Event('device'+source)
   if(source==='motion')Object.defineProperty(e,'accelerationIncludingGravity',{value:g})
   else Object.assign(e,{gamma:Math.sign(deg)*90,beta:90-Math.abs(deg)})
   window.dispatchEvent(e)
   await new Promise(resolve=>setTimeout(resolve,18))
   qa.advance(.019,false)
  }
  return qa.live()
 }""",[deg,source,count])
 for side,source in [(1,'motion'),(-1,'orientation')]:
  page.set_viewport_size(dict(width=393,height=854))
  if side==1:
   page.locator('#rivals').tap()
   page.locator('#drive').tap()
  else:page.evaluate('qa.init(false)')
  samples(0)
  portrait=page.evaluate("qa.advance(5,false);qa.live()")
  assert portrait['position']==0 and portrait['countdown']==3,portrait
  page.set_viewport_size(dict(width=854,height=393))
  page.wait_for_function("document.querySelector('#rotate').hidden")
  for a in [21,54,82,90]:samples(side*a,source,5)
  samples(side*90,source,38)
  page.evaluate('qa.advance(3.1,false)')
  centre=samples(side*90,source)
  assert centre['tilt']==0 and abs(centre['steer'])<.01 and abs(centre['side'])<.1,centre
  right=samples(side*90+9,source)
  assert right['tilt']>.2 and right['side']>0,right
  page.set_viewport_size(dict(width=853,height=365))
  held=samples(side*90+9,source)
  assert held['tilt']>.2,held
  left=samples(side*90-9,source,34)
  assert left['tilt']<-.2 and left['side']<0,left
  page.set_viewport_size(dict(width=393,height=854))
  page.wait_for_function("!document.querySelector('#rotate').hidden")
  stop=samples(0,source)
  assert stop['position']==left['position'],stop
  page.set_viewport_size(dict(width=854,height=393))
  back=samples(-side*90,source,65)
  assert back['tilt']==0 and abs(back['steer'])<.01,back
  print(source,side,centre['tilt'],right['tilt'],left['tilt'],back['tilt'],flush=True)
 assert not errors,errors
 b.close()
