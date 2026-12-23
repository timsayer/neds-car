"""Run against a served Vite production build with Python Playwright."""
import os,re
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

base=os.getenv('PREVIEW_URL','http://127.0.0.1:4173/').rstrip('/')+'/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':393,'height':716},has_touch=True,is_mobile=True)
 page.set_default_timeout(150000)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 mode='offline'
 counts={'reserve':0,'jpg':0}
 def disrupt(route):
  path=urlsplit(route.request.url).path
  reserve=path.endswith('.bin')
  if reserve:counts['reserve']+=1
  image=path.endswith('/stone-color.jpg')
  if image:counts['jpg']+=1
  if mode=='offline' and (image or reserve):return route.abort()
  if mode=='backup' and (image or path.endswith(('/sky.hdr','/rowan.glb'))):return route.abort()
  if mode=='single' and image and counts['jpg']==1:return route.abort()
  return route.continue_()
 page.route(re.compile(r'/(tex/|models/|assets/scenery-)'),disrupt)
 def check_menu():
  page.wait_for_function("window.qa?.state.state==='home'||!document.getElementById('error').hidden")
  assert not page.locator('#error').is_visible(),page.locator('#reason').text_content()
  assert page.locator('#drive').is_visible()
  assert page.locator('#watch').is_visible()
  print('Menu ready',mode,counts,flush=True)
 def tap(id):
  btn=page.locator('#'+id)
  assert btn.evaluate('(b)=>{const r=b.getBoundingClientRect();return b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}'),id
  btn.tap()
 page.goto(base+'?test=1&stage=6&finish=10',wait_until='domcontentloaded')
 page.locator('#retry').wait_for(state='visible')
 assert page.locator('#reason').inner_text().strip()
 print('Recovery shown',page.locator('#reason').inner_text(),flush=True)
 assert counts=={'reserve':1,'jpg':2},counts
 page.locator('#start').select_option('7')
 mode='backup'
 tap('retry')
 page.wait_for_url('**/*retry=*')
 check_menu()
 assert counts['reserve']==2 and page.locator('#start').input_value()=='7'
 assert page.locator('#dest').input_value()=='10'
 page.locator('#rivals').select_option('8');tap('drive')
 assert page.evaluate('qa.standings().length')==9
 page.wait_for_function("qa.live().state==='drive'&&!qa.live().watch")
 assert page.evaluate('qa.advance(1,false);qa.live().countdown')==3
 page.set_viewport_size({'width':844,'height':390})
 page.locator('#rotate').wait_for(state='hidden')
 assert page.evaluate('qa.advance(4.1,false);qa.live().speed')>0
 print('Portrait Drive, rotation and acceleration passed',flush=True)
 mode='single';counts={'reserve':0,'jpg':0}
 page.goto(base+'?test=1&stage=6&finish=10',wait_until='domcontentloaded')
 check_menu()
 assert counts=={'reserve':0,'jpg':2}
 tap('watch')
 assert page.evaluate('qa.advance(4.3,false);qa.live().watch && qa.live().speed>0')
 print('Landscape Watch AI passed',flush=True)
 mode='normal'
 page.goto(base+'?test=1&stage=11&finish=17&rivals=8',wait_until='domcontentloaded')
 check_menu()
 assert [page.locator('#'+i).input_value() for i in ['start','dest','rivals']]==['11','17','8']
 tap('watch')
 run=page.evaluate('qa.walk(.2)')
 print('Fellowship finale',run,flush=True)
 assert run['state']=='finished' and not run['offScreen']
 assert [i[0] for i in run['times']]==list(range(11,18))
 assert 'Amon Hen' in page.locator('#place').inner_text()
 assert not errors,errors
 b.close()
