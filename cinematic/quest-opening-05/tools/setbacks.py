"""Exercise the shipped entry point and the same build's deterministic incident views."""
import os, time, statistics
from pathlib import Path
from playwright.sync_api import sync_playwright

base=os.getenv('PREVIEW_URL','http://127.0.0.1:4173/').rstrip('/')+'/'
frames=os.getenv('RACE_FRAMES')
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),
        args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
    page=browser.new_page(viewport={'width':844,'height':390},has_touch=True,is_mobile=True)
    page.set_default_timeout(180000)
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
    start=time.monotonic()
    page.goto(base+'?stage=1&finish=39&rivals=8')
    page.wait_for_function("document.querySelector('#loading').classList.contains('done')||!document.querySelector('#error').hidden")
    assert page.locator('#error').is_hidden()
    assert page.evaluate("typeof window.qa==='undefined'")
    assert [page.locator('#'+i).input_value() for i in ['start','dest','rivals']]==['1','39','8']
    print('Boot to ready in seconds',round(time.monotonic()-start,1),flush=True)
    page.locator('#drive').tap()
    page.wait_for_function("document.body.dataset.state==='drive'")
    fps=page.evaluate("""async()=>{
      let first=performance.now()
      for(let i=0;i<12;i++)await new Promise(requestAnimationFrame)
      return 12000/(performance.now()-first)
    }""")
    print('12-frame start, software WebGL frames/s',round(fps,2),flush=True)
    page.goto(base+'?stage=1&finish=39&rivals=0&test=1&mobile=1&audioTest=1')
    page.wait_for_function("window.qa?.state.state==='home'")
    page.locator('#drive').tap()
    for key in 'pond door rider root snow reach rock0 rock1 bog rubble horse0 horse1 horse2 web rim'.split():
        page.evaluate('key=>qa.hazard(key)',key)
        tag=page.locator('#race-alert')
        if not key.startswith('horse'):
            assert tag.is_visible() and tag.inner_text(),key
        assert page.evaluate('key=>qa.hazard(key,true)',key)==key
        page.evaluate('dt=>qa.advance(dt)',.73 if key in ('pond','rim','bog') else .4)
        assert tag.is_visible() and 'impact' in tag.get_attribute('class')
        if frames:
            Path(frames).mkdir(parents=True,exist_ok=True)
            page.screenshot(path=str(Path(frames)/(key+'.jpg')),quality=88)
        result=page.evaluate("()=>{qa.advance(5.1,false);return qa.stats()}")
        assert not result.get('active') and result['events']==1,(key,result)
        assert result['resets']==int(key in ('pond','web','rim','bog')),(key,result)
        print(key,tag.inner_text(),round(result['held'],2),flush=True)
    assert not errors,errors
    browser.close()
