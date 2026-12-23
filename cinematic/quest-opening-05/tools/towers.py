"""Drive the new leg with eight opponents, then survey the five racing lines."""
import os
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':844,'height':390},has_touch=True,is_mobile=True)
 page.set_default_timeout(150000)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
 page.goto(os.environ['PREVIEW_URL']+'?stage=18&finish=25&rivals=8&test=1',wait_until='domcontentloaded')
 page.wait_for_function("window.qa||!document.getElementById('error').hidden")
 assert not page.locator('#error').is_visible(),page.locator('#reason').text_content()
 assert [page.locator('#'+i).input_value() for i in ['start','dest','rivals']]==['18','25','8']
 page.locator('#watch').tap()
 run=page.evaluate('qa.walk(.2)')
 print(run,flush=True)
 assert run['state']=='finished' and not run['offScreen']
 assert [i[0] for i in run['times']]==list(range(18,26))
 assert run['jumps']==[21,22]
 assert 'Ithilien' in page.locator('#place').inner_text()
 assert len(page.evaluate('qa.standings()'))==9
 page.locator('#again').tap()
 page.evaluate('qa.advance(4,false)')
 for i in range(18,26):
  blocked=page.evaluate(f'qa.test({i})')
  assert not blocked,(i,blocked[:4])
  print('Clear',i,flush=True)
 for i,us in [(20,[.47]),(21,[.4,.55,.62]),(22,[.28,.53,.71,.84]),(24,[.38,.43,.49,.53])]:
  for u in us:
   blocked=page.evaluate(f'qa.test({i},{u})')
   assert not blocked,(i,u,blocked[:4])
 assert not errors,errors
 print('Replay and moving scenery passed')
 b.close()
