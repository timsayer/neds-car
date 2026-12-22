"""Release check. Serve the whole docs/ tree, including race.html, on localhost."""
from playwright.sync_api import sync_playwright
import os
from pathlib import Path

root=os.getenv('GAME_URL','http://127.0.0.1:4182/').rstrip('/')+'/'
pictures=os.getenv('MENU_PICTURES')
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),
        args=['--enable-webgl','--use-gl=angle','--use-angle=swiftshader',
              '--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
    page=browser.new_page(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,
        reduced_motion='reduce')
    page.set_default_timeout(180000)
    errors=[]
    def error(item):
        print('error',str(item)[:200])
        errors.append(str(item))
    page.on('pageerror',error)
    page.on('response',lambda r:error(str(r.status)+' '+r.url) if r.status>=400 and r.url.startswith(root) else None)
    def pic(name):
        print(name,page.url,page.title())
        if pictures: page.screenshot(path=str(Path(pictures)/(name+'.jpg')))
    loc=page.locator
    tap=lambda css:loc(css).tap()
    def menu():
        page.wait_for_function("document.querySelector('#pit') && !document.querySelector('#drive').disabled && document.querySelector('#loading').hidden")
    def selected():
        assert loc('#format').input_value()=='journey'
        assert loc('#single').is_visible() and loc('#drive').is_visible()
        for el in ['#trial','#practice','#opponents','#hint','#lapChoice','#single .modes']:
            assert not loc(el).is_visible(),el
    page.goto(root)
    menu()
    tap('#solo')
    tap('#mapsSolo')
    tap('#mapGroups [data-group=family]')
    pic('family')
    tap('#mapList [data-track="49"]')
    selected()
    pic('selected')
    for val in ['49','50']:
        loc('#format').select_option(val)
        assert loc('#format').input_value()==val
        assert loc('#trial').is_visible() and loc('#opponents').is_visible()
    loc('#circuit').select_option('0')
    assert loc('#formatChoice').is_hidden() and loc('#practice').is_visible()
    loc('#circuit').select_option('49')
    selected()
    tap('#pitClose')
    tap('#friends')
    assert loc('#hostOptions #format option').evaluate_all('es=>es.map(e=>e.value)')==['49','50']
    assert loc('#hostOptions .modes').is_visible()
    pic('friends')
    page.goto(root+'?track=lotr')
    menu()
    selected()
    tap('#drive')
    page.wait_for_url('**/quest-opening-05/race.html*')
    page.wait_for_function("document.querySelector('#loading.done')")
    assert loc('#error').is_hidden()
    assert 'Preview' not in page.title()
    assert loc('#start').input_value()=='1' and loc('#dest').input_value()=='39'
    assert loc('#rivals').input_value()=='8' and loc('[data-level]').count()==4
    pic('entry')
    page.set_viewport_size({'width':390,'height':844})
    pic('upright')
    page.set_viewport_size({'width':844,'height':390})
    print('starting race')
    tap('#drive')
    page.wait_for_selector('body[data-state=drive]',state='attached')
    pic('race')
    tap('#pause')
    page.wait_for_selector('body[data-state=paused]',state='attached')
    pic('pause')
    tap('#overlay .menuLink')
    menu()
    assert 'track=lord-of-the-rings' in page.url and loc('#solo').is_visible()
    pic('home')
    assert not errors,errors
    browser.close()
    print('Passed catalogue, classic modes, room options, direct selection, phone race, pause and main menu')
