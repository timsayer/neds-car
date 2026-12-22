"""Drive the new leg with eight opponents, then survey the five racing lines."""
import os
from expected import check_verge
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':844,'height':390},has_touch=True,is_mobile=True)
 page.set_default_timeout(150000)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
 page.goto(os.environ['PREVIEW_URL']+'?stage=26&finish=39&rivals=8&test=1',wait_until='domcontentloaded')
 page.wait_for_function("window.qa||!document.getElementById('error').hidden")
 assert not page.locator('#error').is_visible(),page.locator('#reason').text_content()
 assert [page.locator('#'+i).input_value() for i in ['start','dest','rivals']]==['26','39','8']
 page.locator('#watch').tap()
 run=page.evaluate('qa.walk(.2)')
 print(run,flush=True)
 assert run['state']=='finished' and not run['offScreen']
 assert [i[0] for i in run['times']]==list(range(26,40))
 assert run['jumps']==[]
 assert 'Home' in page.locator('#place').inner_text()
 assert len(page.evaluate('qa.standings()'))==9
 page.locator('#again').tap()
 page.evaluate('qa.advance(4,false)')
 for i in range(26,40):
  blocked=page.evaluate(f'qa.test({i})')
  if i==27:check_verge(i,blocked)
  else:assert not blocked,(i,blocked[:4])
  print('Clear',i,flush=True)
 for i,us in [(26,[.37,.61,.78]),(28,[.53,.61,.715,.845]),(29,[.52,.56,.847,.9]),(30,[.62]),(31,[.14,.19,.22,.25,.517,.55,.566,.58,.60,.73,.76,.775,.79,.81]),(32,[.211,.59,.646,.701]),(33,[.667,.69,.713,.861,.896]),(34,[.435,.46,.49,.53,.58]),(35,[.3,.49,.69,.764]),(38,[.644]),(39,[.96])]:
  for u in us:
   blocked=page.evaluate(f'qa.test({i},{u})')
   assert not blocked,(i,u,blocked[:4])
 assert not errors,errors
 print('Replay and moving scenery passed')
 b.close()
