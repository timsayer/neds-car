# Ned’s Car · Opening Preview 03

[Drive or watch Hobbiton to Bree](https://timsayer.github.io/neds-car/quest-opening-03/) · [Compare Preview 02](https://timsayer.github.io/neds-car/quest-opening-02/) · [Storyboard](../../design/lotr/master-storyboard.md)

Select **Watch AI** to see the route with two computer rivals, or **Drive** to race. The default race finishes at the back of the Prancing Pony. Turning on Reduced Motion skips the camera flourishes. Use the chase camera with motion enabled for the look back from the ferry.

## What to check

Times are measured from GO on Beginner with two computer rivals. The default route is 2,325 metres.

| Start | Stage | Driving and visual checks |
| --- | --- | --- |
| 0:00 | [Hobbiton](https://timsayer.github.io/neds-car/quest-opening-03/?stage=1&finish=0) | Watch for the cart and spinning sparks, then the green door on the left. Follow the softer track past the mill and ducks. Cross the lane again for the front door at 0:25. The 36 metre hallway takes about 3.2 seconds. Cars queue through two bends, then make a full circuit around the party oak. |
| 0:59 | [Brandywine River](https://timsayer.github.io/neds-car/quest-opening-03/?stage=2&finish=0) | Two horsemen cut across the lane. The last rider stops at the jetty. The cable ferry has a 14.3 by 11.16 metre deck. The crossing lasts 5.25 seconds. |
| 1:12 | [Old Forest](https://timsayer.github.io/neds-car/quest-opening-03/?stage=3&finish=0) | The camera turns towards branches curling around two travellers beneath the willow. |
| 1:25 | [Withywindle](https://timsayer.github.io/neds-car/quest-opening-03/?stage=4&finish=0) | The road bends around the cottage garden. The dancers exchange flowers on level ground. Splash across the stream and leave through the trees. |
| 1:41 | [Barrow-downs](https://timsayer.github.io/neds-car/quest-opening-03/?stage=5&finish=0) | A crowned wight rises from the stones, moves into the road and retreats from the light. |
| 1:55 | [Bree](https://timsayer.github.io/neds-car/quest-opening-03/?stage=6&finish=0) | The street has shrunk from 350 to 229 metres. Steer either side of the dancers’ table or hit it to test the bounce. The finish is at about 2:07. |

The arrows at the two level junctions show the current route. The dry spur leads to a gate. There is one compulsory racing line around the pond. Riders, roots and the wight are visual encounters. The single-file hall and table affect race position. Cars too far from the player’s ferry to share the deck use their own flotation platforms.

## Local checks

From this folder in the full repository, run `npm ci` and `npm test`. The build resolves the existing game’s kart, motion and audio modules from the repository’s docs folder. Use `npm run preview` to serve dist on port 4173. In a second terminal with Python Playwright and Chromium available, run `python tools/browser.py` and `python tools/phone.py`. Set CHROMIUM_PATH for a custom Chromium executable and PREVIEW_URL for another port.

The simulation tests cover the two level crossings, twelve separated crossings, three possible leaders in the hall, table rebounds on either side, all four speed settings and all 39 individual finishes. Browser checks use the mobile graphics preset and synthetic sensor events. Physical device feel and audio balance still need a listening and driving check on a phone.

The static preview is in docs/quest-opening-03. The earlier previews and the main game have separate entry points.
