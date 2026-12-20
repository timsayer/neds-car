from playwright.sync_api import sync_playwright
import base64,time,os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':960,'height':540},device_scale_factor=1)
 page.on('console',lambda m:print('console',m.type,m.text[:350],flush=True) if m.type in ('error','warning') else None)
 page.on('pageerror',lambda e:print('pageerror',str(e),flush=True))
 page.goto('http://127.0.0.1:8767/?test=1&mobile=1')
 page.wait_for_function('window.__shire?.state.ready===true',timeout=90000)
 print('ready',page.evaluate('window.__shire.state'),flush=True)
 for f in [.02,.11,.26,.41,.55,.80]:
  a=page.evaluate(f'window.__shire.capture({f})')
  open(f'/tmp/shire-{int(f*100)}.jpg','wb').write(base64.b64decode(a.split(',')[1]));print(f,'captured',len(a),flush=True)
 # assert control paths even without GPU frame timing
 page.evaluate('window.__shire.seek(0.02);window.__shire.play()')
 print('drive',page.evaluate('Array.from({length:60},()=>window.__shire.advance(.04)).at(-1)'),flush=True)
 page.keyboard.down('ArrowRight');print('steer',page.evaluate('Array.from({length:20},()=>window.__shire.advance(.04)).at(-1)'),flush=True);page.keyboard.up('ArrowRight')
 b.close()
