"""Trial 04. Run after npm run build with dist served locally. No physical sensor required."""
from playwright.sync_api import sync_playwright
import os,json,sys
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),headless=True,args=['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':915,'height':412},device_scale_factor=1,has_touch=True,is_mobile=True)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)) or print('error',e,flush=True));page.on('console',lambda m:print(m.type,m.text[:300],flush=True) if m.type=='error' else None)
 page.goto(os.environ.get('PREVIEW_URL','http://127.0.0.1:8768/')+'?test=1&mobile=1')
 try:page.wait_for_function('window.__shire?.state.ready===true',timeout=60000)
 except:print(page.locator('body').inner_text()[:700],flush=True);raise
 m=page.evaluate('window.__shire.state.marks')
 surface=page.evaluate('window.__shire.surfaceQA()');print('surface',surface,flush=True)
 assert surface['misses']==0 and surface['occluded']==0 and surface['maxError']<.01
 page.locator('#drive').tap()
 page.evaluate('window.__shire.restart()')
 def show(n):
  page.evaluate('window.__shire.draw()')
  page.wait_for_timeout(320)
  page.screenshot(path='/tmp/s4-ui-'+n+'.jpg',quality=93)
 visits=[('cart',29),('bag',m['home0']-23),('wizard',m['wizard']-15),('mill',m['pond']+4),('party',m['partyStart']+29),('oak',m['partyStart']+55),('dragon',m['dragon']+31),('staff',m['partyWizard']-12),('approach',m['inn']-42),('yard',m['end']-20)]
 if 'shots' not in sys.argv:visits=[]
 def travel(s):
  return page.evaluate("""end=>{const a=window.__shire;let t=a.state;
  for(let i=0;i<1800&&t.state==='drive'&&t.s<end;i++){
   t=a.advance(.05);if(t.dragon&&t.s<t.marks.dragon-.01)throw Error('Early dragon')
   if(t.firstLit&&!window.firstLit)window.firstLit=t.elapsed;
   if(t.dragon&&!window.dragon)window.dragon=t.elapsed;
   if(t.s>=t.marks.partyStart&&!window.entrance)window.entrance=t.elapsed;
   if(t.s>=t.marks.innFront&&!window.innFront)window.innFront=t.elapsed;
  }return t}""",s)
 for name,s in visits:
  r=travel(s);show(name);print(name,round(r['elapsed'],2),r['particles'],r['dragon'],flush=True)
 r=travel(m['end']+1)
 print('hands-free',{k:r[k] for k in ('mode','elapsed','partyTime','railHits','riderHits','maxNeutralOffset','firstLit','lastLit','dragonDone','state')},page.evaluate('[window.firstLit,window.entrance,window.dragon,window.innFront]'),flush=True)
 assert r['state']=='finished' and r['partyTime']>16 and r['maxNeutralOffset']<.8 and r['railHits']==0 and r['firstLit'] and r['lastLit'] and r['dragonDone']
 for mode in [0,1]:
  r=page.evaluate("""(mode)=>{const g=window.__shire;g.mode(mode);g.restart();let dragon=false;for(let i=0;i<1000;i++){let s=g.state;const h=s.hazards.filter(x=>x.kind==='cross');g.control('arrowleft',s.s>h[0].station-40&&s.s<h[0].station+12);g.control('arrowright',s.s>h[1].station-40&&s.s<h[1].station+12);s=g.advance(.1);if(s.dragon){dragon=true;if(s.s<s.marks.partyStart)throw Error('early dragon')}if(s.state==='finished')return {...s,dragonOccurred:dragon};}return g.state}""",mode)
  print('dodge',mode,r['elapsed'],r['railHits'],r['riderHits'],flush=True)
  assert r['state']=='finished' and r['partyTime']>16 and r['dragonOccurred'] and r['railHits']==0 and r['riderHits']==0
 for mode in [0,1,2]:
  page.evaluate('m=>{const g=window.__shire;g.mode(m);g.restart();g.control("arrowup",true);for(let i=0;i<30;i++)g.advance(.1)}',mode)
  start=page.evaluate('window.__shire.state')
  assert start['speed']>6
  # Press the actual on-screen button, then release it. Guard against any
  # horizontal teleport during steering, reversal or lift-off.
  button=page.locator('#right').bounding_box();page.mouse.move(button['x']+button['width']/2,button['y']+button['height']/2);page.mouse.down()
  def run(frames):return page.evaluate('n=>Array.from({length:n},()=>{let s=window.__shire.advance(1/90);return [s.offset,s.side,s.yaw]})',frames)
  pressed=run(47);page.mouse.up();released=run(45);page.keyboard.down('ArrowLeft');left=run(60);page.keyboard.up('ArrowLeft');coast=run(35)
  path=[[start['offset'],start['side'],start['yaw']]]+pressed+released+left+coast
  err=max(abs(t[0]-old[0]-t[1]/90) for t,old in zip(path[1:],path))
  dx=pressed[8][0]-start['offset'];turn=pressed[-1][0]-start['offset']
  print('mode',mode,'displacement after 100ms',round(dx,4),'after hold',round(turn,3),'max integration error',err,flush=True)
  assert abs(dx)<.21 and turn>.17 and left[-1][0]<released[-1][0] and err<.001
  if mode==2:
   page.evaluate('window.__shire.control("arrowup",false);window.__shire.control("arrowdown",true)')
   stop=run(380);assert page.evaluate('window.__shire.state.speed')<.5
 assert not errors,errors
 print('PASS',flush=True);b.close()
