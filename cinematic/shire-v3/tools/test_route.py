from playwright.sync_api import sync_playwright
import json,os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),headless=True,args=['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':960,'height':540},device_scale_factor=1)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto('' + os.environ.get('PREVIEW_URL','http://127.0.0.1:8767/') + '?test=1&mobile=1')
 page.wait_for_function('window.__shire?.state.ready===true',timeout=60000)
 surface=page.evaluate('window.__shire.surfaceQA()'); print('SURFACE',surface,flush=True); assert surface['misses']==0 and surface['occluded']==0 and surface['maxError']<.01
 for mode in [0,1]:
  r=page.evaluate('''(mode)=>{let g=window.__shire;g.mode(mode);g.restart();let dragon=false;for(let i=0;i<1000;i++){let s=g.state;let hazards=s.hazards.filter(x=>x.kind==='cross');let first=s.s>hazards[0].station-40&&s.s<hazards[0].station+12,second=s.s>hazards[1].station-40&&s.s<hazards[1].station+12;g.control('arrowleft',first);g.control('arrowright',second);s=g.advance(.1);if(s.dragon){dragon=true;if(s.s<s.marks.partyStart)throw Error('early dragon')}if(s.state==='finished')return {...s,dragonOccurred:dragon};}return g.state}''',mode)
  print('DODGE',mode,json.dumps(r),flush=True);assert r['state']=='finished' and r['partyTime']>=10 and r['dragonOccurred'] and r['railHits']==0 and r['riderHits']==0 and not errors
 b.close()
