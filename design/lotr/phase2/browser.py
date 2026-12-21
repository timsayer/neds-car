"""Offline Chromium verification of the game export. No external requests or scores."""
import os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
file=Path(sys.argv[1]).resolve().as_uri()
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROME'),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':844,'height':390},has_touch=True)
    errors=[]
    page.on('pageerror',lambda e: errors.append(e.message))
    page.on('requestfailed',lambda r: errors.append(r.url[:64]))
    page.on('request',lambda r:errors.append(r.url[:64]) if r.url.startswith('http') else None)
    page.on('console',lambda m:errors.append(m.text[:256]) if m.type=='error' else None)
    page.goto(file+'?test')
    page.wait_for_function('!!window.lab')
    def start(stage,pace,control,body=0,low=True):
        page.evaluate("""async ([s,p,c,v,low])=>{
          for(const [key,value] of Object.entries({stage:s,pace:p,control:c,vehicle:v}))document.getElementById(key).selectedIndex=value;
          document.getElementById('low').checked=low
          await lab.start()
        }""",[stage,pace,control,body,low])
    def state():return page.evaluate('lab.state')
    def step(dt):return page.evaluate('(dt)=>{lab.advance(dt);return lab.state.cars[0]}',dt)
    def press(k):page.keyboard.down(k)
    def release(k):page.keyboard.up(k)
    assert page.locator('#stage option').count()==10
    start(0,0,0)
    assert step(2.8)['s']==0
    assert step(2)['s']>0
    pt=page.locator('[data-key=ArrowRight]').bounding_box()
    client=page.context.new_cdp_session(page)
    client.send('Input.dispatchTouchEvent',dict(type='touchStart',touchPoints=[dict(x=pt['x']+15,y=pt['y']+15)]))
    assert step(.25)['steer']>.4
    client.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
    page.keyboard.press('Escape')
    t=state()['clock'];step(1);assert state()['clock']==t
    page.click('#resume')
    page.keyboard.press('r');assert state()['cars'][0]['x']==0
    for mode in [2,3]:
        start(1,mode,0)
        assert step(4)['speed']==0
        press('ArrowUp');v=step(3)['speed'];release('ArrowUp')
        press('ArrowDown');assert step(.6)['speed']<v;release('ArrowDown')
        press('ArrowLeft');assert step(.2)['steer']<-.65;release('ArrowLeft')
    page.evaluate("()=>{Object.defineProperty(DeviceOrientationEvent,'requestPermission',{value:async()=>'granted'})}")
    start(0,1,1)
    def tilt(angle):page.evaluate('d=>window.dispatchEvent(new DeviceOrientationEvent("deviceorientation",{gamma:d,beta:d}))',angle)
    tilt(0);step(4);tilt(14);assert abs(step(.24)['steer'])>.2
    print('Countdown, touch, recovery, pause, manual modes, synthetic tilt passed',flush=True)
    for i in range(10):
        start(1,1,3,i)
        assert 795<step(10)['s']<870
        assert step(3)['s']>883
    print('10 bodies reached and exited ferry',flush=True)
    page.set_viewport_size(dict(width=1024,height=640))
    start(9,1,2)
    press('ArrowDown');step(5);release('ArrowDown')
    assert state()['cars'][1]['s']>state()['cars'][0]['s']
    step(25);st=state()
    assert not st['running'] and st['cars'][0]['done']>st['cars'][1]['done']>0
    print('Staggered local split-screen finish', [c['done'] for c in st['cars'][:2]],flush=True)
    for mode in [1,2]:
        start(0,mode,3,low=mode==2)
        step(3)
        gates=[]
        while state()['running'] and state()['clock']<160:
            c=step(4)
            gates.append(c['gate'])
        assert c['done'] and c['s']==4386 and c['rail']==0 and sorted(gates)==gates
        print('AI',mode,c['done'],c['gate'],flush=True)
    assert not errors,errors[:5]
    page.set_viewport_size(dict(width=844,height=390))
    page.goto(file)
    page.wait_for_selector('#start:enabled')
    page.check('#stats');page.select_option('#control',index=3);page.click('#start')
    page.wait_for_timeout(9500)
    print('Wall clock sample during start',page.inner_text('#perf'),flush=True)
    assert not errors,errors[:5]
    browser.close()
