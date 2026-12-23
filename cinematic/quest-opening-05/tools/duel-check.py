"""Check the production bundle with a touch viewport, real GLBs and Web Audio."""
import os
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':844,'height':390},has_touch=True,is_mobile=True)
 page.set_default_timeout(90000)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.add_init_script("""window.played=[];window.stopped=0
 const start=AudioBufferSourceNode.prototype.start,stop=AudioBufferSourceNode.prototype.stop
 AudioBufferSourceNode.prototype.start=function(...a){
   if(this.buffer?.duration>28)played.push([a[1],a[2],this.playbackRate.value])
   return start.apply(this,a)
 }
 AudioBufferSourceNode.prototype.stop=function(...a){
   if(this.buffer?.duration>28)stopped++
   return stop.apply(this,a)
 }""")
 page.goto(os.environ['PREVIEW_URL']+'?test=1&audioTest=1&stage=12&finish=39&rivals=8',wait_until='domcontentloaded')
 page.wait_for_function("window.qa||!document.querySelector('#error').hidden")
 assert not page.locator('#error').is_visible()
 page.locator('#watch').tap()
 page.evaluate('qa.advance(4,false);qa.seek(12,.35)')
 page.wait_for_timeout(800)
 def cast(stage,u):
  return page.evaluate(f'qa.seek({stage},{u});qa.cast()')
 for u,action,offset in [(.155,'Walk',298),(.23,'Roar',701),(.372,'Thunderfall',21),(.445,'Cleave',92),(.569,'Groundbreak',415),(.689,'Snare',573)]:
  actors=cast(14,u)
  assert ['balrog-v2',action] in actors and any(a[0]=='grey-v2' for a in actors),actors
  cues=page.evaluate('played')
  print(action,actors,cues[-1:])
  assert cues and offset/24<=cues[-1][0]<(offset+90)/24,cues
 stops=page.evaluate('stopped')
 page.locator('#sound').tap()
 assert page.evaluate('stopped')>stops
 cast(14,.70)
 assert page.evaluate('played.length')==len(cues)
 page.locator('#sound').tap()
 cast(14,.711)
 stops=page.evaluate('stopped')
 page.locator('#pause').tap()
 assert page.evaluate('stopped')>stops
 page.locator('#resume').tap()
 for stage,u in [(14,.86),(15,.5),(16,.5),(17,.5),(18,.5),(19,.11)]:
  assert not cast(stage,u),(stage,u)
 for stage,u in [(19,.684),(20,.46),(21,.942),(27,.779),(28,.492),(35,.659),(38,.64)]:
  actors=cast(stage,u)
  print(stage,actors)
  assert actors and all(a[0]=='white-v1' and a[1] for a in actors),actors
 assert not errors,errors
 b.close()
