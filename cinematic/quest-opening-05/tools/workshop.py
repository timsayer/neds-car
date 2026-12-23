"""Check streamed cast placement and controls on an emulated landscape screen."""
import os
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':852,'height':393},has_touch=True,is_mobile=True,device_scale_factor=1.5)
 page.set_default_timeout(150000)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('console',lambda m:errors.append(m.text[:360]) if m.type=='error' or 'reserve cast' in m.text else None)
 page.goto(os.environ['PREVIEW_URL']+'?test=1&stage=1&rivals=8',wait_until='domcontentloaded')
 page.wait_for_function("window.qa||!document.getElementById('error').hidden")
 assert not page.locator('#error').is_visible()
 assert page.locator('#dest').input_value()=='39'
 page.locator('#drive').tap()
 page.evaluate('qa.advance(4,false)')
 for i,u,key in [(7,.439,'strider'),(18,.536,'scout'),(19,.309,'elderwood'),(20,.49,'white-v1'),(21,.917,'white-v1'),(22,.241,'elderwood'),(26,.536,'strider'),(28,.587,''),(28,.69,''),(29,.877,'white-v1'),(30,.601,'river'),(31,.542,''),(32,.216,'darklord'),(33,.68,'scout'),(35,.48,'court'),(35,.739,'strider'),(38,.651,'white-v1'),(39,.608,'')]:
  result=page.evaluate("""([i,u])=>{
   let state=qa.seek(i,u)
   const gl=document.querySelector('#game > canvas:not([id])').getContext('webgl2')
   const pixel=new Uint8Array(4)
   gl.readPixels(10,10,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
   const a=document.querySelector('#story-beat').getBoundingClientRect()
   const intersect=['#rear','#timepiece','#left','#right','#pause','#preview-name'].filter(sel=>{
    const b=document.querySelector(sel)?.getBoundingClientRect()
    return b?.width&&a.width&&a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top
   })
   return [state.calls,state.tris,qa.cast().map(x=>x[0]),gl.isContextLost(),intersect]
  }""",[i,u])
  print(i,u,result,errors,flush=True)
  assert (not key or key in result[2]) and not result[3] and not result[4] and not errors
  
 b.close()
