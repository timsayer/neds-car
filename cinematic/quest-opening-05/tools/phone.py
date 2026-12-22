"""Check on-screen controls and synthetic sensor input in the served preview."""
import os
from playwright.sync_api import sync_playwright

url = os.environ.get("PREVIEW_URL", "http://127.0.0.1:4173/").rstrip("/") + "/"
with sync_playwright() as runtime:
    browser = runtime.chromium.launch(
        executable_path=os.getenv("CHROMIUM_PATH"),
        args=["--enable-webgl", "--use-gl=angle", "--use-angle=swiftshader",
              "--disable-dev-shm-usage", "--enable-unsafe-swiftshader"])
    page = browser.new_page(viewport={"width": 854, "height": 393},
                            has_touch=True, is_mobile=True)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
    page.context.grant_permissions(["accelerometer", "gyroscope", "magnetometer"], origin=url.split("/",3)[0]+"//"+url.split("/")[2])
    page.set_default_timeout(180000)
    page.goto(url + "?test=1&mobile=1")
    page.wait_for_function("window.qa?.state.state === 'home'")
    assert page.locator("#start").input_value() == "1"
    assert page.locator("#dest").input_value() == "39"
    page.locator("#drive").tap()
    assert page.locator("#countdown").inner_text() == "3"
    for expected in ["2", "1", "GO!"]:
        page.evaluate("qa.advance(1.02)")
        assert page.locator("#countdown").inner_text() == expected
    page.evaluate("qa.advance(4.0)")
    cdp = page.context.new_cdp_session(page)
    def hold(button, dt):
        rect = page.locator("#" + button).bounding_box()
        point = dict(x=rect["x"]+rect["width"]/2, y=rect["y"]+rect["height"]/2)
        cdp.send("Input.dispatchTouchEvent", {"type":"touchStart","touchPoints":[point]})
        result = page.evaluate("dt=>{qa.advance(dt,false);return qa.live()}", dt)
        cdp.send("Input.dispatchTouchEvent", {"type":"touchEnd","touchPoints":[]})
        return result
    tap = hold("right", .112)
    assert 0 < tap["steer"] < .65 and 0 < tap["side"] < 3.8, tap
    page.evaluate("qa.advance(.58,false)")
    counter = hold("left", .26)
    assert counter["steer"] < 0 and counter["side"] < 0, counter
    print("Touch", tap["steer"], counter["steer"], flush=True)
    page.locator("#pause").tap()
    page.locator("#motion").tap()
    page.wait_for_function("document.getElementById('motion').textContent !== 'Tilt steering'")
    assert "Disable tilt" in page.locator("#motion").text_content(), page.locator("#notice").text_content()
    page.locator("#resume").tap()
    sensor = """async angle=>{
      const f=angle*Math.PI/180;
      for(let j=0;j<24;j++){
        const move=new Event('devicemotion')
        Object.defineProperty(move,'accelerationIncludingGravity',
          {value:{x:-9.81*Math.sin(f),y:9.81*Math.cos(f),z:0}})
        window.dispatchEvent(move)
        await new Promise(r=>setTimeout(r,21))
      }
      qa.advance(.32,false);return qa.live()
    }"""
    values = [page.evaluate(sensor, n) for n in [0, 2, 8, -8, 0]]
    print("Synthetic tilt", [v["tilt"] for v in values], flush=True)
    assert values[0]["tilt"] == values[1]["tilt"] == 0
    assert .14 < values[2]["tilt"] < .36 and values[2]["side"] > 0, values
    assert -.36 < values[3]["tilt"] < -.14 and values[3]["side"] < 0, values
    assert abs(values[4]["tilt"]) < .04
    page.locator("#pause").tap()
    page.locator("#motion").tap()
    page.locator("#homeButton").tap()
    page.select_option("#start", "6")
    page.select_option("#dest", "0")
    page.locator("#drive").tap()
    final = page.evaluate("qa.walk(.18)")
    assert final["state"] == "finished" and final["rails"] == 0
    assert [s[0] for s in final["times"]] == [6]
    assert not errors, errors
    print("Touch, synthetic motion and Bree single-stage finish passed")
    browser.close()
