from playwright.sync_api import sync_playwright
import base64
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':960,'height':540},device_scale_factor=1)
 page.on('console',lambda m:print('console',m.type,m.text[:240],flush=True) if m.type in ('error','warning') else None)
 page.on('pageerror',lambda e:print('PAGEERROR',str(e),flush=True))
 page.goto('http://127.0.0.1:8767/?test=1&mobile=1')
 try:page.wait_for_function('window.__shire?.state.ready===true',timeout=30000)
 except: print(page.locator('body').inner_text()[:500],flush=True);raise
 print('READY',page.evaluate('window.__shire.state'),flush=True)
 for f,sec in[(.035,2.3),(.224,2.6),(.285,2.4),(.36,2.8)]:
  a=page.evaluate(f'window.__shire.capture({f},{sec})')
  open(f'/tmp/shire2-{int(f*1000)}.jpg','wb').write(base64.b64decode(a.split(',')[1]));print('capture',f,page.evaluate('window.__shire.state'),flush=True)
 for k in [0,1,2]:
  a=page.evaluate(f'window.__shire.hero({k})');open(f'/tmp/shire2-hero{k}.jpg','wb').write(base64.b64decode(a.split(',')[1]));print('hero',k,flush=True)
 page.evaluate('window.__shire.seek(.02);window.__shire.play();window.__shire.mode(0)')
 a=page.evaluate('Array.from({length:60},()=>window.__shire.advance(.04)).at(-1)'); print('BEGINNER',a,flush=True); assert a['speed']>5
 page.evaluate('window.__shire.mode(2);window.__shire.control("arrowup",true)')
 a=page.evaluate('Array.from({length:50},()=>window.__shire.advance(.04)).at(-1)'); print('ACCEL',a,flush=True); assert a['speed']>5
 page.evaluate('window.__shire.control("arrowright",true)')
 c=page.evaluate('Array.from({length:15},()=>window.__shire.advance(.04)).at(-1)');print('STEER',c,flush=True);assert c['offset']>a['offset']+.2
 page.evaluate('window.__shire.control("arrowright",false);window.__shire.control("arrowup",false);window.__shire.control("arrowdown",true)')
 d=page.evaluate('Array.from({length:60},()=>window.__shire.advance(.04)).at(-1)');print('BRAKE',d,flush=True);assert d['speed']<c['speed']
 b.close()
