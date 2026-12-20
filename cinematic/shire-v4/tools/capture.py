from playwright.sync_api import sync_playwright
import base64,os,json
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),headless=True,args=['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':960,'height':540},device_scale_factor=1)
 errors=[]
 page.on('console',lambda m:print('console',m.type,m.text[:350],flush=True) if m.type in ('error','warning') else None)
 page.on('pageerror',lambda e:errors.append(str(e)) or print('PAGEERROR',str(e),flush=True))
 page.goto('' + os.environ.get('PREVIEW_URL','http://127.0.0.1:8768/') + '?test=1&mobile=1')
 try:page.wait_for_function('window.__shire?.state.ready===true',timeout=60000)
 except: print(page.locator('body').inner_text()[:600],flush=True);raise
 info=page.evaluate('window.__shire.state');print('READY',json.dumps(info),flush=True);mark=info['marks'];end=mark['end']
 for name,s,sec in [('start',12,2.8),('village',mark['partyStart']*.45,3),('party',mark['partyStart']+28,2.7),('dragon',mark['dragon']+6,2.1),('dragon-low',mark['dragon']+24,2.8),('woods',mark['hide']-12,1.8),('river',mark['river']+8,2.7),('bree',mark['bree']+20,3),('inn',mark['inn']-16,3)]:
  a=page.evaluate(f'window.__shire.capture({s/end},{sec})')
  open(f'/tmp/shire4-{name}.jpg','wb').write(base64.b64decode(a.split(',')[1]));print('CAPTURE',name,page.evaluate('({calls:window.__shire.state.drawCalls,triangles:window.__shire.state.triangles,dragon:window.__shire.state.dragon})'),flush=True)
 # Fully hands-free beginner run, measured every second. No seeking, no input.
 page.evaluate('window.__shire.mode(0);window.__shire.restart()')
 report=page.evaluate('''()=>{const out=[];let last=0;for(let i=0;i<1600;i++){const s=window.__shire.advance(.1);if(i%100===0)out.push({time:s.elapsed,s:s.s,x:s.offset,party:s.partyTime,dragon:s.dragon,done:s.dragonDone,state:s.state,contact:s.contact});if(s.state==='finished'){out.push(s);break}}return out}''')
 print('RUN',json.dumps(report),flush=True)
 final=report[-1];assert final['state']=='finished';assert final['partyTime']>=10;assert final['maxNeutralOffset']<4.5;assert final['railHits']==0;assert not errors
 page.evaluate('window.__shire.restart();window.__shire.mode(2);window.__shire.control("arrowup",true)')
 a=page.evaluate('Array.from({length:35},()=>window.__shire.advance(.1)).at(-1)');print('ACCEL',a['speed'],flush=True);assert a['speed']>5
 page.evaluate('window.__shire.control("arrowright",true)')
 c=page.evaluate('Array.from({length:5},()=>window.__shire.advance(.1)).at(-1)');print('STEER',a['offset'],c['offset'],flush=True);assert c['offset']>a['offset']+.15
 page.evaluate('window.__shire.control("arrowright",false);window.__shire.control("arrowup",false);window.__shire.control("arrowdown",true)')
 d=page.evaluate('Array.from({length:35},()=>window.__shire.advance(.1)).at(-1)');print('BRAKE',d['speed'],flush=True);assert d['speed']<c['speed']
 b.close()
