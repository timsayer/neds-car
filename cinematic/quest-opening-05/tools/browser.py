"""Exercise a served build with the mobile graphics preset in headless Chromium."""
import json
import os
from expected import check_verge
from playwright.sync_api import sync_playwright

url = os.getenv("PREVIEW_URL", "http://localhost:4173/").rstrip("/") + "/"
args = ["--enable-webgl", "--use-gl=angle", "--use-angle=swiftshader",
        "--disable-dev-shm-usage", "--enable-unsafe-swiftshader"]

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),
                                headless=True, args=args)
    page = browser.new_page(viewport={"width": 780, "height": 360},
                            has_touch=True, is_mobile=True)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    page.set_default_timeout(180000)
    page.goto(url + "?test=1&mobile=1&finish=10")
    page.wait_for_function("window.qa?.state.state === 'home'", timeout=180000)
    for stage in range(1, 40):
        hits = page.evaluate("n => qa.test(n)", stage)
        if stage in (1,2,6):
            # The closed entrance and the centre table are physical objects.
            # Test the doors again with the actual approach animation running.
            if stage == 6:
                assert hits and all(143 <= h[0] <= 146 or 177 <= h[0] <= 189 and h[1] == 0 for h in hits), hits[:12]
            else:
                assert not hits, (stage, hits[:10])
            points={1:[.045,.08,.112,.2,.225,.421,.45,.462,.465,.48,.498,.503,.544,.86],
                    2:[j/100 for j in range(0,51,2)]+[.371,.412,.648,.709,.736],
                    6:[.582,.621,.629,.643,.67,.754,.799,.837,.92,.936,.948]}[stage]
            for u in points:
                live=page.evaluate("([n,v])=>qa.test(n,v)", [stage,u])
                assert all(stage==6 and 177<=h[0]<=189 and h[1]==0 for h in live), (stage,u,live[:12])
            print("Occupied lanes",stage,"clear except for table",flush=True)
        elif stage in (7,8,10):
            assert not hits, (stage,hits[:6])
            for u in range(28,62,3):
                live=page.evaluate("([n,v])=>qa.test(n,v)", [stage,u/100])
                assert not live,(stage,u,live[:5])
        elif stage == 9:
            # During the approach, the crest crosses the *future* route.
            # Check the occupied lanes for the entire encounter instead.
            print("Ford at 45% of approach, samples under foam ahead", len(hits))
            assert hits and all(157 <= h[0] <= 229 for h in hits), hits[:5]
            live = page.evaluate("""() => {
                const issues=[]
                for(let j=0;j<=100;j++){
                    const u=j/100
                    for(const hit of qa.test(9,u))issues.push([u,hit])
                }
                return issues
            }""")
            print("Occupied Ford lanes", len(live), flush=True)
            assert not live, live[:10]
        elif stage in (11,12,27):
            check_verge(stage,hits)
        elif stage == 16:
            # Four buoys mark alternate lines. The ray through the centre
            # can graze a rock that projects just over the racing line.
            rocks = [(134, -3), (202, 3), (249, -3), (313, 3)]
            for mark, lane in rocks:
                assert any(abs(s - mark) <= 3 and x == lane for s,x,*_ in hits), hits
            assert all(any(abs(s - mark) <= 3 and x in (lane, 0)
                           for mark, lane in rocks) for s,x,*_ in hits), hits
        else:
            assert not hits, (stage, hits[:10])
    print("39 stage surveys complete", flush=True)
    page.locator("#watch").tap()
    assert page.locator("#dest").input_value() == "10"
    run = page.evaluate("qa.walk(.12)")
    print("Opening",json.dumps(run),flush=True)
    assert run["state"] == "finished" and not (run["rails"] or run["offScreen"] or run["rocks"])
    assert [pair[0] for pair in run["times"]] == list(range(1,11))
    assert "Rivendell" in page.locator("#place").inner_text()
    page.locator("#finish-home").tap()
    page.select_option("#start", "6")
    page.locator("#watch").tap()
    east = page.evaluate("qa.walk(.11)")
    assert east["state"] == "finished" and not (east["rails"] or east["offScreen"]), east
    assert [p[0] for p in east["times"]] == list(range(6,11)), east
    print("Bree to Rivendell",east["elapsed"])
    page.locator("#finish-home").tap()
    page.select_option("#start", "1")
    page.select_option("#dest", "39")
    page.locator("#watch").tap()
    for level, interval in [(0, .15), (3, .18)]:
        if level:
            page.evaluate("level => { qa.forceMode(level); qa.init(true) }", level)
        run = page.evaluate("dt => qa.walk(dt)", interval)
        print(json.dumps(run), flush=True)
        assert run["state"] == "finished"
        assert [pair[0] for pair in run["times"]] == list(range(1, 40))
        assert not (run["offScreen"] or run["rocks"] or run["rails"])
        assert run["jumps"] == [7, 21, 22]
    page.locator("#finish-home").tap()
    page.select_option("#start", "9")
    page.select_option("#dest", "0")
    page.locator('button[data-level="2"]').tap()
    page.locator("#drive").tap()
    states = page.evaluate("""()=>{
        const states=[]
        const step=(k,dt)=>{qa.raw(k,true);qa.advance(dt,false);states.push(qa.live());qa.raw(k,false)}
        step('unused',3.25)
        step('arrowup',2)
        step('arrowright',.125)
        step('arrowright',.375)
        step('arrowleft',.5)
        step(' ',1.4)
        step('x',.42)
        return states
    }""")
    assert states[0]["speed"] == 0 and states[1]["speed"] > 0
    assert 0 < states[2]["steer"] < .75
    assert states[3]["side"] > 0 > states[4]["side"]
    assert states[5]["speed"] == 0 and states[6]["speed"] < 0
    page.locator("#pause").tap()
    assert page.evaluate("qa.advance(3,false).state") == "paused"
    page.locator("#reduce").tap()
    page.locator("#resume").tap()
    for _ in range(3):
        page.locator("#camera").tap()
    page.evaluate("() => {qa.raw('arrowup',true);qa.advance(28)}")
    assert page.evaluate("qa.state.state") == "finished"
    page.locator("#finish-home").tap()
    page.select_option("#start", "1")
    page.select_option("#dest", "33")
    page.locator('button[data-level="0"]').tap()
    page.locator("#watch").tap()
    short = page.evaluate("qa.walk(.16)")
    assert short["state"] == "finished" and [t[0] for t in short["times"]] == list(range(1,34)), short
    assert page.evaluate("qa.state.stage") == 33
    assert "Mount Doom" in page.locator("#place").inner_text()
    print("Mount Doom", short["elapsed"])
    assert not errors, errors
    print("Passed controls, pause, one stage, all finishes and browser exceptions")
    browser.close()
