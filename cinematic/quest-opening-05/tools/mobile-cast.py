"""Compare the same mobile scene samples between builds, including GPU completion.
Run on a served production build. Software rendering is for relative comparisons only."""
import os,statistics
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2,has_touch=True,is_mobile=True)
 page.set_default_timeout(120000)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
 page.goto(os.environ['PREVIEW_URL']+'?test=1&stage=1&finish=39&rivals=8',wait_until='domcontentloaded')
 page.wait_for_function("window.qa||!document.querySelector('#error').hidden")
 assert not page.locator('#error').is_visible()
 page.locator('#watch').tap()
 page.evaluate('qa.advance(4,false)')
 for stage,u in [(1,.024),(1,.571),(10,.845),(12,.36),(13,.502),(14,.195),(14,.455),(14,.645),(18,.532),(19,.31),(19,.651),(20,.449),(22,.265),(26,.559),(27,.779),(29,.386),(29,.598),(30,.604),(32,.222),(33,.69),(35,.449),(35,.717),(38,.64),(39,.903)]:
  result=page.evaluate("""([stage,u])=>{
   const gl=document.querySelector('#game > canvas:not([id])').getContext('webgl2')
   const pixel=new Uint8Array(4),samples=[]
   let state
   for(let i=-2;i<5;i++){
    const start=performance.now()
    state=qa.seek(stage,u+i*.00065)
    gl.readPixels(8,8,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
    if(i>=0)samples.push(performance.now()-start)
   }
   return [state.calls,state.tris,samples,gl.isContextLost()]
  }""",[stage,u])
  calls,tris,times,lost=result
  assert not lost and not errors,errors
  print(stage,u,calls,tris,round(statistics.median(times),1),flush=True)
 assert not errors,errors
 b.close()
