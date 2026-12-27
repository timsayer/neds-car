# Ned’s Car · Hobbiton to Home

[Open map 47 in Ned’s Car](https://timsayer.github.io/neds-car/?track=lotr) or choose **Solo → Maps → Family Race → Lord of the Rings**. Select difficulty, laps, boosts and opponents on Quick race. **Race computer** starts the countdown in the game. A single lap covers all 39 stages and takes about ten minutes on Beginner. Choosing more laps repeats the whole route.

**Time trial** starts timing at the line. **Practice** is untimed and repeats until you exit. Both run without opponents. Beginner accelerates automatically, Intermediate uses pedals with steering assistance and Advanced includes reverse. The main game owns the kart, tilt input, pause menu, lap times, finish, records and garage progress.

## Preview 23 · Team Play

[Start Team Play on Map 47](https://timsayer.github.io/neds-car/?track=lotr&v=38-journey23#team) or [drive solo](https://timsayer.github.io/neds-car/?track=lotr&v=38-journey23). Choose **Hobbiton to Home · 39 stages** for two to ten human drivers. Select the lap count, create a room and share the invite. When all guests are ready, the host can start. The one-way race to Mount Doom remains available separately.

Each driver sees the story on approach. The race server controls the shared hazards, ferry places, contacts, laps and finish order. The circuit includes a new forest approach, both river monuments and the assembled tower. The [stage selector](https://timsayer.github.io/neds-car/quest-opening-05/race.html?v=38-journey23) can start nearer a scene. See the [scenery credits](https://timsayer.github.io/neds-car/quest-opening-05/credits.html?v=38-journey23).

## Preview 22 · Home straight

[Race the full circuit](https://timsayer.github.io/neds-car/?track=lotr&v=37-journey22). On repeat laps the road through the home gate leads back into the Shire. On the last lap, keep racing through the reunion. After you cross, the camera turns back towards the finish. The cars line up in pairs in finishing order while the remaining drivers race for their places.

* [Bucklebury](https://timsayer.github.io/neds-car/quest-opening-05/?stage=2&finish=0) has four shorter ferries. Unused boats carry the remaining runners on smaller grids. Willow can catch rivals in traffic.
* [Moria](https://timsayer.github.io/neds-car/quest-opening-05/?stage=13&finish=0) has glancing wall contacts and a two-handed hammer strike. A direct hit flattens the kart and resets it ten metres back.
* From the river to the tower, look for the carved sentinels, a longer rescue run, five distinct walking trees, a vaulted forest canopy and the flood sweeping under the jump.
* The later stages revise the scout’s crawl, the runners on the parapet, the release in Ithilien, the oath and the rescue at the pyre.

## Preview 21 · Beneath the Dead Marshes

Drive off either bank in [stage 23](https://timsayer.github.io/neds-car/quest-opening-05/?stage=23&finish=0). The camera follows the kart over the edge for half a second and down through the water for two seconds. The kart flashes back on the road for half a second before driving resumes. Reduced motion keeps the road view and skips the flashes. No distance is gained or lost during recovery.

## Preview 20 · The broken span

[The Barrow-downs](https://timsayer.github.io/neds-car/quest-opening-05/?stage=5&finish=0) has a single lunge and torch-driven retreat. [Moria](https://timsayer.github.io/neds-car/quest-opening-05/?stage=13&finish=14) uses the approved V4 troll, smaller groups of goblins and three two-kart crossings. The wizard plants his staff to open the cracks. The Balrog's next footfall releases the blocks.

[The Dead Marshes](https://timsayer.github.io/neds-car/quest-opening-05/?stage=23&finish=0) have two exposed banks. A kart returns to a clear lane at the same distance after three seconds. In [Shelob’s Lair](https://timsayer.github.io/neds-car/quest-opening-05/?stage=31&finish=0) six traps alternate sides. Silk wraps the kart over half a second and holds it for another second. A caught kart remains ghosted while the field passes.

Run `node tools/mines-and-marshes.js` for the animation timings, both banks and all six webs. `node tools/replay.js` checks the driving widths, sightlines and collapse.

## Preview 19 · The return home

[Sam’s family](https://timsayer.github.io/neds-car/quest-opening-05/?stage=39&finish=0) use the same metres-to-road scale as the other hobbits. The homecoming outfits and gestures adapt T25, T09 and T10 on individual skeletons, leaving the original performances intact.

[The landing](https://timsayer.github.io/neds-car/quest-opening-05/?stage=28&finish=0) carries T20 from the saddle into the paired duel. At [Amon Hen](https://timsayer.github.io/neds-car/quest-opening-05/?stage=17&finish=0), the three cuts start on approach. The camera stays with the captain through the arrow hit, kneel and final bow.

Run `node tools/home-and-duel.js` to check heights, ground contact, rider continuity, seeking and the time after impact at all four driving speeds. The race checks run this and the weapon contact checks automatically.

## Preview 18 · Character performances

The game map and stage selector share the same chapter code. The cast list in `src/cast-library.js` maps each performance to a versioned mobile export, a clip count and its stage numbers. `src/workshop.js` loads the next stages and releases older rigs. A missing optional asset falls back to the earlier cast. The grey and white wizard, bridge creature and woodland host use their existing game sources. The approved T35 V4 mobile export uses the shared two-handed grip from its overhead strike clip.

Run `node tools/character-library.js` to check the shipped files, moving platforms and boulder release. Run `node tools/boromir.js` for the three sword contacts and shield guard. Check the race camera at Rivendell, Moria, Amon Hen, Edoras, Helm’s Deep, Isengard and the Pelennor Fields. The missile and masonry effects are visual and do not alter collision results.

## Release and checks

Run `npm ci`, `npm test`, `node tools/garage-check.js` and `npm run test:map` here. The map build shares the standalone scenery and produces `dist-map/assets/map47.js`. Copy it and any new hashed assets into `docs/quest-opening-05/assets/`. Keep existing previews and credits. Bump the import URL in `docs/game.js` and its cache version in `docs/index.html` when releasing changes.

Serve `docs/` locally and run `python tools/menu.py` with `GAME_URL` pointing at the server. Set `CHROMIUM_PATH` for an installed Chromium and `MENU_PICTURES` to an existing directory for screenshots. These are emulated touch tests. The [stage audit](../../design/lotr/task4-audit.md) covers the earlier preview.

## Earlier preview notes

### Preview 05 · Hobbiton to Rivendell

[Full preview](https://timsayer.github.io/neds-car/quest-opening-05/) · [Start in Bree](https://timsayer.github.io/neds-car/quest-opening-05/?stage=6&finish=10) · [Start after Bree](https://timsayer.github.io/neds-car/quest-opening-05/?stage=7&finish=10) · [Preview 04](https://timsayer.github.io/neds-car/quest-opening-04/) · [Storyboard](../../design/lotr/master-storyboard.md)

Choose **Drive** to race or **Watch AI** to follow the action with two opponents. The default race covers 3,731 metres and finishes at the far end of Rivendell. The finish menu retains Bree, Mount Doom, Home and single-stage runs. Earlier previews have independent links and times.

## Playtest

The times below start at GO in a continuous Beginner race with two computer rivals. Starts from later stages include an initial acceleration from rest.

| Time | Stage | What to look for |
| --- | --- | --- |
| 0:00 | [Hobbiton](https://timsayer.github.io/neds-car/quest-opening-05/?stage=1&finish=0) | The camera straightens as the cart passes. Circle the duck pond, cross the lane into the hallway and race around the oak. The kart accelerates through the party exit. |
| 0:54 | Brandywine | Two riders cross ahead. Watch the last horse rear as the cable ferry leaves. |
| 1:07 | Old Forest | The willow curls its branches around two travellers. |
| 1:21 | Withywindle | Follow the stream round the cottage garden. |
| 1:36 | Barrow-downs | The wight rises from the stones. |
| 1:50 | [Bree](https://timsayer.github.io/neds-car/quest-opening-05/?stage=6&finish=10) | Choose either side of the dancers’ table and race past the stable into the heath. |
| 2:02 | [Weathertop](https://timsayer.github.io/neds-car/quest-opening-05/?stage=7&finish=0) | Climb beneath the return path. The ruined arches frame the camp, the attack and the torchlit intervention on a level terrace. The assisted jump comes after the rescue. |
| 2:16 | [Trollshaws](https://timsayer.github.io/neds-car/quest-opening-05/?stage=8&finish=0) | A stone overhang opens onto a group of three petrified figures. Follow the mounted scout towards the water. |
| 2:26 | [Ford of Bruinen](https://timsayer.github.io/neds-car/quest-opening-05/?stage=9&finish=0) | The foam front and nine riders share a downstream current. Follow the marked shallows through the spray. The wave cannot stop a kart or change its rank. |
| 2:43 | [Rivendell](https://timsayer.github.io/neds-car/quest-opening-05/?stage=10&finish=0) | Pass beneath the higher road and through the gallery. Circle the Council as the ring is offered and the company rises. Cross the upper span and follow the waterfalls and travellers towards the mountain pass. |
| 3:05 | Finish | Select Home as the finishing stage for all 39 stages. |

The chase camera provides the story views. Reduced Motion, high view, cockpit and rear view preserve the driver's chosen perspective. The [short firework replay](https://timsayer.github.io/neds-car/quest-opening-05/?scene=dragon) is still available.

## Local checks

Run `npm ci` and `npm test` here in a full checkout. The build uses the existing game's driving, kart and audio modules from the repository's docs directory. Use `npm run preview` to serve dist. In a second terminal with Python Playwright and Chromium, run `python tools/browser.py`, `python tools/phone.py` and `python tools/rotate.py`. Set CHROMIUM_PATH for a custom executable and PREVIEW_URL for a different port.

The simulations include the party exit speed profile, all four driving levels, lane separation, the order through the hallway, table rebounds, 39 individual finishes, flood and Council timings, camera projections in three lanes and dragon orientation. The browser survey distinguishes later scenery from the lanes occupied at each instant of the flood. Device events are synthetic. Check sensor response, frame rate and sound balance on a physical phone as well.

The static release is in docs/quest-opening-05.
