"""Drive the complete stage and review the same camera from either racing line."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,sys
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),headless=True,args=['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=browser.new_page(viewport={'width':900,'height':405},has_touch=True,device_scale_factor=1,is_mobile=True)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('console',lambda m:errors.append(m.text[:500]) if m.type=='error' else None)
 page.goto(os.environ.get('PREVIEW_URL','http://127.0.0.1:8792/')+'?test=1&mobile=1')
 page.wait_for_function('window.__shire?.state.ready===true',timeout=75000)
 g='window.__shire'
 qa=page.evaluate(g+'.surfaceQA()')
 print('Contact',qa,flush=True);assert qa['misses']==qa['occluded']==0 and qa['maxError']<.01
 page.locator('#drive').tap()
 for i in [3,2,1]:
  s=page.evaluate(g+'.advance(.5)')
  assert s['s']==s['elapsed']==0 and page.locator('#countdown').inner_text()==str(i)
  page.evaluate(g+'.advance(.5)')
 assert page.locator('#countdown').inner_text()=='GO!'
 title=page.locator('#stage-cue')
 assert title.is_hidden()
 assert ' '.join(title.text_content().split())=='The House of Tom Bombadil'
 times=[]
 for mode in range(3):
  page.evaluate('(m)=>{const g=window.__shire;g.mode(m);g.restart();g.control("arrowup",true)}',mode)
  r=page.evaluate("""()=>{const g=window.__shire, phases={},trace=[],title=document.querySelector('#stage-cue');
   let s=g.state, readable=0;
   for(let i=0;i<1500&&s.state==='drive';i++){s=g.advance(.025);let {phase}=s.actors;
    if(!title.hidden&&Number(title.style.opacity)>.93)readable+=.025;
    if(!title.hidden&&(s.u<.32||s.u>.572||s.speed>12))throw Error('House name outside slow bend');
    if(!phases[phase])phases[phase]=s.elapsed;
    if(s.u>.25&&s.u<.8)trace.push([s.u,s.elapsed])
   }g.control('arrowup',false);return {s,phases,trace,readable}}""")
  s=r['s'];print('Run',mode,s['state'],round(s['elapsed'],2),s['railHits'],r['phases'],flush=True)
  assert s['state']=='finished' and s['railHits']==0 and 12<s['elapsed']<16.1
  assert list(r['phases'])==['approach','greeting','handoff','spin','farewell','brook']
  print('House title at full contrast',mode,round(r['readable'],2),flush=True)
  assert r['readable']>2
  times.append(r['trace'])
  if mode==0:
   page.locator('#again').tap()
   assert page.evaluate(g+'.state.countdown')==3
 page.evaluate('()=>{let g=window.__shire;g.mode(0);g.restart()}')
 for width,height in [(480,216),(667,375),(900,405),(864,576),(840,630)]:
  page.set_viewport_size({'width':width,'height':height})
  page.evaluate('()=>{window.dispatchEvent(new Event("resize"));window.__shire.seek(.37)}')
  assert title.is_visible()
  rect=title.bounding_box()
  metrics=page.locator('.metrics').bounding_box()
  assert rect['y']>metrics['y']+metrics['height'] and rect['x']+rect['width']<width*.49
  assert rect['y']+rect['height']<height*.47
  page.evaluate("()=>{const g=window.__shire;g.control('r',true);g.advance(0)}")
  assert title.is_hidden()
  page.evaluate("()=>{const g=window.__shire;g.control('r',false);g.advance(0)}")
  assert title.is_visible()
 page.keyboard.press('Escape')
 assert title.is_hidden()
 page.locator('#resume').tap()
 assert title.is_visible()
 page.evaluate("window.__shire.restart()")
 assert title.is_hidden()
 for size in [[900,405],[667,375],[864,576],[840,630],[480,216]]:
  page.set_viewport_size({'width':size[0],'height':size[1]})
  page.evaluate("()=>window.dispatchEvent(new Event('resize'))")
  for x in [-5.4,0,5.4]:
   data=page.evaluate("""x=>{const g=window.__shire;let r=[];
   const map=document.querySelector('#minimap').getBoundingClientRect();
   for(let k=30;k<=76;k++){g.seek(k/100,x);const {a,b,distance,name}=g.inspect();
     const width=Math.abs(name[2].x-name[0].x)*innerWidth/2;
     const allLetters=name.every(p=>p.z>0&&p.z<1&&Math.abs(p.x)<.998&&Math.abs(p.y)<.43&&!p.hidden&&(1-p.y)*innerHeight/2>map.bottom);
     const visible=p=>p.z>0&&p.z<1&&Math.abs(p.x)<.84&&p.y<.81&&p.y>-.6&&p.h>.108&&!p.hidden;
     r.push([k,visible(a),visible(b),+a.x.toFixed(2),+b.x.toFixed(2),+a.h.toFixed(2),+b.h.toFixed(2),a.hidden,b.hidden,distance,a.gazeAngle,allLetters,Math.round(width)])
   }return r}""",x)
   visible=[set(a[0] for a in data if a[j]) for j in (1,2)]
   totals=[min(sum(round(u*100) in accepted for u,t in line)*.025 for line in times) for accepted in visible]
   print('View',size,x,'seconds',totals,'key frames',[r[0:9] for r in data if r[0] in [42,51,53,62,68]],flush=True)
   # Check the whole inscription from both verges and the middle of the road.
   clear=[sample[0] for sample in data if sample[11]]
   assert all(k in clear for k in range(46,62)),(size,x,clear)
   seconds=min(sum(round(u*100) in clear for u,t in line)*.025 for line in times)
   print('Full garden name',size,x,round(seconds,2),'seconds',flush=True)
   assert seconds>=3 and min(sample[12] for sample in data if 51<=sample[0]<=60)>=min(80,size[1]*.20)
   # Both waves should be readable from the driving camera on all racing lines.
   assert all(a[10]<25 for a in data if a[0] in [34,36,38,60,63,66,69]),data
   assert all(a[9]<.2 for a in data if 51<=a[0]<=53)
   if 'shots' in sys.argv and size[0]==900:
    for k in [43,52,61,65,70]:
     page.evaluate('a=>{window.__shire.seek(...a);window.__shire.draw()}',[k/100,x])
     page.screenshot(path=f'/tmp/lily-{int(x)}-{k}.jpg',quality=93)
   assert min(totals)>=3
   assert all(51 in v and 53 in v for v in visible)
 # Touch a real arrow button, let it go, and steer back on the keyboard.
 page.set_viewport_size({'width':900,'height':405})
 for mode in range(3):
  page.evaluate('(m)=>{let g=window.__shire;g.mode(m);g.restart();g.control("arrowup",true);for(let i=0;i<53;i++)g.advance(.1)}',mode)
  start=page.evaluate(g+'.state.offset')
  button=page.locator('#right').bounding_box()
  page.mouse.move(button['x']+button['width']/2,button['y']+button['height']/2);page.mouse.down()
  def run(n):return page.evaluate("n=>Array.from({length:n},()=>{let s=window.__shire.advance(1/90);return [s.offset,s.side]})",n)
  press=run(47);page.mouse.up();release=run(41);page.keyboard.down('ArrowLeft');left=run(74);page.keyboard.up('ArrowLeft')
  assert abs(press[8][0]-start)<.21 and press[-1][0]-start>.17 and left[-1][0]<release[-1][0]
  path=[[start,0]]+press+release+left
  assert max(abs(b[0]-a[0]-b[1]/90) for a,b in zip(path,path[1:]))<.001
  page.evaluate('window.__shire.control("arrowup",false)')
  if mode==2:
   page.keyboard.down('ArrowDown');run(320);page.keyboard.up('ArrowDown')
   assert page.evaluate('window.__shire.state.speed')<.5
 assert not errors,errors
 print('PASS',flush=True);browser.close()
