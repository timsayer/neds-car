"""Start the real animation loop without deterministic test flags and exercise the HUD."""
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),headless=True,args=['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=browser.new_page(viewport={'width':800,'height':450})
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('console',lambda m: print(m.text[:340],flush=True) if m.type=='error' else None)
 page.goto(os.environ.get('PREVIEW_URL','http://127.0.0.1:8785/'))
 page.wait_for_function('window.__shire?.state.ready===true',timeout=90000)
 assert '05' in page.title()
 page.locator('#drive').click(timeout=110000)
 page.wait_for_function("window.__shire.state.s>.4",timeout=110000)
 page.keyboard.press('Escape')
 assert page.evaluate('window.__shire.state.state')=='paused'
 page.locator('#quality').click(timeout=110000)
 page.locator('#resume').click(timeout=110000)
 page.wait_for_function("window.__shire.state.state==='drive' && !window.__shire.state.high",timeout=110000)
 page.locator('#camera').click(timeout=110000)
 page.locator('#pause').click(timeout=110000)
 page.locator('#homeButton').click(timeout=110000)
 assert page.evaluate('window.__shire.state.state')=='home'
 print('Real-time smoke: high, mobile, pause, camera and return home passed',errors,flush=True)
 assert not errors
 browser.close()
