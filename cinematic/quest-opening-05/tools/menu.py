"""Exercise the main app with emulated touch. Serve docs/ at GAME_URL."""
from playwright.sync_api import sync_playwright
import os
from pathlib import Path
url=os.getenv('GAME_URL','http://127.0.0.1:4210/').rstrip('/')+'/'
out=os.getenv('MENU_PICTURES')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
    page=b.new_page(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,reduced_motion='reduce')
    errors=[];page.set_default_timeout(150000)
    def error(e):
        print('ERROR',str(e)[:288])
        errors.append(str(e))
    page.on('pageerror',error)
    page.on('console',lambda m: error(m.text) if m.type=='error' else None)
    page.on('response',lambda r:error((r.status,r.url)) if r.status>=400 and r.url.startswith(url) else None)
    page.goto(url)
    loc=page.locator
    page.wait_for_function("document.querySelector('#loading').hidden")
    def pic(s):
        print(s,page.url,page.evaluate("document.body.dataset.state"))
        if out: page.screenshot(path=str(Path(out)/(s+'.jpg')))
    def tap(s):loc(s).tap()
    def active(mode):
        page.wait_for_function("document.body.dataset.state==='drive'||document.querySelector('#description').textContent.includes('could not load')||document.querySelector('#description').textContent.includes('needs WebGL')")
        if page.evaluate('document.body.dataset.state')!='drive':raise Exception(loc('#description').text_content())
        assert page.url==url+'?track=lotr' and page.evaluate('document.body.dataset.event')==mode
        assert loc('iframe').count()==0
        assert loc('#journeyScene').is_visible() and loc('#game').is_hidden()
    def quit():
        tap('#pause');tap('#homeButton')
        assert loc('#solo').is_visible() and loc('#game').is_visible() and loc('#journeyScene').count()==0
    def selected():
        assert loc('#circuit').input_value()=='49'
        assert loc('#drive').inner_text().strip().lower()=='race computer'
        assert loc('#formatChoice').is_hidden()
        assert loc('#opponents option').count()==9 and loc('#single [data-level]').count()==3
    tap('#solo')
    tap('#mapsSolo')
    tap('#mapGroups [data-group=family]')
    tap('#mapList [data-track="49"]')
    selected()
    tap('#pitClose')
    tap('#friends')
    assert loc('#hostOptions #format option').evaluate_all('es=>es.map(e=>e.value)')==['49','50']
    assert loc('#hostOptions .modes').is_visible()
    loc('#format').select_option('50')
    tap('#backOnline')
    tap('#solo')
    selected()
    page.goto(url+'?track=lotr')
    page.wait_for_function("document.querySelector('#loading').hidden")
    selected()
    page.set_viewport_size({'width':390,'height':844})
    pic('portrait')
    page.set_viewport_size({'width':844,'height':390})
    for el in ['#opponents','#trial','#practice','#drive','#lapChoice','#padsToggle','#single .modes']:
        assert loc(el).is_visible(),el
    assert loc('#formatChoice').is_hidden()
    loc('#opponents').select_option('9')
    loc('#lapChoice').select_option('3')
    pic('normal47')
    tap('#drive')
    active('race')
    assert loc('#gaps>div').count()==9 and loc('#journeyCaptions #story-beat').count()==1
    print('race',loc('#lap').inner_text(),loc('#position').inner_text(),loc('#journeyStage').inner_text())
    pic('normalrace')
    tap('#pause')
    pic('normalpause')
    tap('#restart')
    active('race')
    print('restart ok')
    quit()
    tap('#solo')
    tap('[data-level="1"]')
    tap('#padsToggle')
    tap('#trial')
    active('trial')
    assert loc('#position').is_hidden() and loc('#timing').is_visible() and loc('#gas').is_visible()
    pic('normaltrial')
    quit()
    tap('#solo');tap('[data-level="2"]')
    tap('#practice')
    active('practice')
    assert loc('#position').is_hidden() and loc('#timing').is_hidden() and loc('#reverse').is_visible()
    pic('normalpractice')
    quit()
    tap('#solo')
    loc('#circuit').select_option('20')
    assert loc('#opponents').input_value()=='9' and loc('#lapChoice').input_value()=='3'
    pic('normalpolly')
    tap('#drive')
    page.wait_for_selector('body[data-state=drive]',state='attached')
    assert loc('#journeyScene').count()==0
    print('Switched to Polly',errors)
    assert not errors
    b.close()
