"""Check for pitched notes in the real build using a complete mobile drive."""
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),headless=True,args=['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage'])
 page=browser.new_page(viewport={'width':480,'height':216},has_touch=True,is_mobile=True)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.add_init_script("""{
   const notes=window.notes=[], samples=window.samples=[];
   const osc=AudioContext.prototype.createOscillator;
   AudioContext.prototype.createOscillator=function(...args){
    notes.push(window.__shire?.state.elapsed??0);
    return osc.apply(this,args)
   };
   const start=AudioBufferSourceNode.prototype.start;
   AudioBufferSourceNode.prototype.start=function(...args){
    if(this.loop)samples.push(this.buffer?.numberOfChannels);
    return start.apply(this,args)
   }
 }""")
 page.goto(os.environ.get('PREVIEW_URL','http://127.0.0.1:8792/'))
 page.wait_for_function('window.__shire?.state.ready===true',timeout=90000)
 page.locator('#drive').tap(timeout=90000)
 page.wait_for_function("window.__shire.state.state==='finished'",timeout=240000)
 notes,samples=page.evaluate('[window.notes,window.samples]')
 print('Audio – countdown notes',len(notes),'last cue',max(notes,default=None),'loops',len(samples),'errors',errors,flush=True)
 assert not errors and notes and max(notes)<.2 and len(samples)>=3
 browser.close()
