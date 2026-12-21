# Ned’s Car · Opening Preview 04

[Drive or watch Hobbiton to Bree](https://timsayer.github.io/neds-car/quest-opening-04/) · [Compare Preview 03](https://timsayer.github.io/neds-car/quest-opening-03/) · [Storyboard](../../design/lotr/master-storyboard.md)

Select **Watch AI** to see the route with two computer rivals, or **Drive** to race. The default race finishes at the back of the Prancing Pony. Turning on Reduced Motion skips the camera flourishes. Use the chase camera with motion enabled for the look back from the ferry.

## Preview 04

- Start in portrait and turn either way into landscape. Keep the phone in the natural driving position during the lights. The clock waits in portrait and a fresh motion sample sets the centre when the screen turns.
- Rivals take wider lines on the approach to the pond. Try steering into one to check the rebound. The track picks up speed past the door, then slows through the ruts and shallow potholes on the far bank.
- [Watch the dragon launch in isolation](https://timsayer.github.io/neds-car/quest-opening-04/?scene=dragon) with **Watch AI**. The short race starts at the party entrance. Watch for the launch, banked fly-by, retreat, final dive and shower of sparks. Use the chase camera.
- Look for the riders’ moving cloaks, the last horse rearing and the pack pony opposite the hooded traveller beyond the dancers’ table. The party guests wear everyday clothes and the inn regulars raise wooden tankards.
- For the later chapter titles select the full journey, or start at [Emyn Muil](https://timsayer.github.io/neds-car/quest-opening-04/?stage=18&finish=0) or [Paths of the Dead](https://timsayer.github.io/neds-car/quest-opening-04/?stage=26&finish=0). Reduced Motion disables title zoom.

## What to check

Times are measured from GO on Beginner with two computer rivals. The default route is 2,325 metres.

| Start | Stage | Driving and visual checks |
| --- | --- | --- |
| 0:00 | [Hobbiton](https://timsayer.github.io/neds-car/quest-opening-04/?stage=1&finish=0) | Watch for the cart and spinning sparks, then the green door on the left. Follow the softer track past the mill and ducks. Cross the lane again for the front door at 0:26. The 36 metre hallway takes about 3.2 seconds. Cars queue through two bends, then make a full circuit around the party oak. |
| 0:58 | [Brandywine River](https://timsayer.github.io/neds-car/quest-opening-04/?stage=2&finish=0) | Two horsemen cut across the lane. The last rider stops at the jetty. The cable ferry has a 14.3 by 11.16 metre deck. The crossing lasts 5.25 seconds. |
| 1:11 | [Old Forest](https://timsayer.github.io/neds-car/quest-opening-04/?stage=3&finish=0) | The camera turns towards branches curling around two travellers beneath the willow. |
| 1:25 | [Withywindle](https://timsayer.github.io/neds-car/quest-opening-04/?stage=4&finish=0) | The road bends around the cottage garden. The dancers exchange flowers on level ground. Splash across the stream and leave through the trees. |
| 1:40 | [Barrow-downs](https://timsayer.github.io/neds-car/quest-opening-04/?stage=5&finish=0) | A crowned wight rises from the stones, moves into the road and retreats from the light. |
| 1:54 | [Bree](https://timsayer.github.io/neds-car/quest-opening-04/?stage=6&finish=0) | The street has shrunk from 350 to 229 metres. Steer either side of the dancers’ table or hit it to test the bounce. The finish is at about 2:07. |

The arrows at the two level junctions show the current route. The dry spur leads to a gate. There is one compulsory racing line around the pond. Riders, roots and the wight are visual encounters. The single-file hall and table affect race position. Cars too far from the player’s ferry to share the deck use their own flotation platforms.

## Local checks

From this folder in the full repository, run `npm ci` and `npm test`. The build resolves the existing game’s kart, motion and audio modules from the repository’s docs folder. Use `npm run preview` to serve dist on port 4173. In a second terminal with Python Playwright and Chromium available, run `python tools/browser.py`, `python tools/phone.py` and `python tools/rotate.py`. Set CHROMIUM_PATH for a custom Chromium executable and PREVIEW_URL for another port.

The simulation tests cover kart rebounds in traffic, flight direction, the two level crossings, twelve separated crossings, three possible leaders in the hall, table rebounds on either side, all four speed settings and all 39 individual finishes. Browser checks use the mobile graphics preset and synthetic sensor events. Physical device feel and audio balance still need a listening and driving check on a phone.

The static preview is in docs/quest-opening-04. The earlier previews and the main game have separate entry points.
