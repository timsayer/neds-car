# Ned’s Car · Hobbiton to Bree · Opening Preview 02

[Drive the opening](https://timsayer.github.io/neds-car/quest-opening-02/) · [Watch the previous build for comparison](https://timsayer.github.io/neds-car/quest-39/) · [Storyboard](../../design/lotr/master-storyboard.md)

The first phase covers six stages. **Drive** starts a continuous 2,089 metre race with two computer rivals. **Watch AI** lets the car take the same course for you. The default finish is beyond the back gate of the Prancing Pony. To keep driving after Bree, choose Mount Doom or Home before the countdown. The selected route and settings have their own best times. This is a single-player preview separate from the main game.

## The first drive

Times below start at GO in Beginner with two rivals. They are measured on the game clock. Each numbered link opens that stage on its own.

| Stage | Arrival | What to watch for |
| --- | --- | --- |
| [01 · Hobbiton and Bilbo’s party](https://timsayer.github.io/neds-car/quest-opening-02/?stage=1&finish=0) | 0:00 | Meet Gandalf’s cart. Wind past Bag End and four other hillside homes. Look across the duck pond at the turning mill wheel. Grass slows the cars as the lane turns under the party oak. Gandalf lights the display. The dragon rises, banks back and bursts towards the driver. Bilbo waves, slips on the ring and vanishes. |
| [02 · Brandywine River](https://timsayer.github.io/neds-car/quest-opening-02/?stage=2&finish=0) | 0:38 | Spot the four hiding under the roots as the riders close from the left. Cross the timber jetty, board the cable ferry at Bucklebury and steer off the far end. |
| [03 · The Old Forest](https://timsayer.github.io/neds-car/quest-opening-02/?stage=3&finish=0) | 0:51 | Enter the high canopy and look right at the willow. Two friends reach down as the roots close and release their companions. |
| [04 · Tom Bombadil’s house](https://timsayer.github.io/neds-car/quest-opening-02/?stage=4&finish=0) | 1:03 | Come under the timber bridge, circle the cottage and see Tom and Goldberry exchange flowers. The house name is on the window box. Splash through the Withywindle and climb the ramp onto the bridge above the earlier approach. |
| [05 · Barrow-downs](https://timsayer.github.io/neds-car/quest-opening-02/?stage=5&finish=0) | 1:15 | Take the high road past the burial stones, spiral down under the mound and come out between the raised light and a retreating wight. |
| [06 · Bree and the Prancing Pony](https://timsayer.github.io/neds-car/quest-opening-02/?stage=6&finish=0) | 1:27 | Pass the smithy and the turning street of timbered shops. Aim for the pony sign. The doors open onto an inn yard, where four hobbits dance on a table. Pass the stable and slip out of the back gate. Finish at about 1:45. |

The party lasts 17.1 seconds on Beginner, including the turn around the oak. Look for the launch at 0:21, the burst around 0:26 and Bilbo’s farewell from 0:29 to 0:34. The ferry crossing takes 5.3 seconds. Allow about 6 seconds between the gates at the inn. The sightlines are designed for the standard chase camera. The other views and reduced motion omit its turns.

## How to drive

Use landscape on a phone. Hold it comfortably during the countdown. Permit motion if prompted, or use the on-screen arrows. Pause to re-centre the phone, change graphics or reduce motion. The roads steer through their own bends. Your input changes the racing line.

| Setting | Pedals | Measured AI finish |
| --- | --- | --- |
| Beginner | Automatic | 1:44.94 |
| Intermediate | Automatic with brake | 1:31.28 |
| Advanced | Manual | 1:19.62 |
| Expert | Manual with less centring | 1:11.69 |

On a keyboard use the arrows or WASD, space for the brake, X for reverse, C for camera, R for rear view and Escape to pause. The ferry carries you forward even while braking. You can move across its deck. Rivals outside the main ferry’s span use their own small rafts. This is a racing approximation of a crossing.

## Recommended eight phases

Treat the six completed opening stages as the reference when revisiting the rest of the course. The following groups keep each continuous chase, climb or battle together. The later groups still have their Preview 01 scenes.

| Phase | Stages | Focus of the next drive |
| --- | --- | --- |
| 1 | 01–06 | Hobbiton to leaving the Prancing Pony |
| 2 | 07–10 | Weathertop, Trollshaws, the Ford of Bruinen and Rivendell. Time the rider chase and flood so the rescue is visible ahead of the kart. |
| 3 | 11–16 | Caradhras, the Doors of Durin, Moria, the bridge, Lothlórien and the Anduin. Keep the descent underground and the return to daylight continuous. |
| 4 | 17–22 | Amon Hen, Emyn Muil, Fangorn, Edoras, Helm’s Deep and Isengard. Build the pursuit into the battle and the flood. |
| 5 | 23–26 | The Dead Marshes, Black Gate, Ithilien and Paths of the Dead. Alternate exposed roads with tight, hidden paths. |
| 6 | 27–29 | Minas Tirith, Osgiliath and Pelennor Fields. Make the multi-level city and cavalry crossing one sequence. |
| 7 | 30–33 | Minas Morgul, Cirith Ungol, Gorgoroth and Mount Doom. Keep the final ascent and outbound finish together. |
| 8 | 34–39 | Eagles, coronation, return to Rivendell, the Scouring, Grey Havens and home. Echo the opening landmarks on the last drive. |

## What to preserve

- The five distinct plots, earth banks, mill and inn are adapted from Shire Trial 05. The route and scenery share the same measured lane. The Shire’s earlier abstract overpass has given way to the winding village route. There are now 14 stacked crossings across the full game. The ramp at Tom’s house, the underpass at the barrow and the later three jumps remain.
- The garden, named window box and flower exchange come from the earlier cottage trial. Only the cottage scene uses Tom in this opening. The inn guests and willow rescue use separate rigs.
- The revised route meets the previous start of Weathertop at the original height, position and heading. All 11,656 metre samples from stage 7 to stage 39 have been compared with Preview 01. The largest numerical difference was below one billionth of a metre.
- Keep the main game’s kart, driver, motion input and engine sound. The scene models were authored in Blender. Three.js handles animation, lights, water, particles and geometry at runtime. The race simulation runs at 120 Hz independently of rendering.
- Source files for the revised opening are in src/heritage, src/celebration.js, src/faces.js, src/ferry.js, src/woodland.js, src/first.js and src/fireworks.js. Camera and sound cues live in src/director.js and src/soundscape.js. The scene manager loads nearby sections as the car moves.

## Reproducing this preview

The branch contains the source under cinematic/quest-39 and the tested static files under docs/quest-opening-02. The public site change adds only that new folder. The earlier snapshot of the main game supplies the shared JavaScript modules used for this test. For an exact rebuild from the root of the source branch use a clean temporary directory.

```sh
work=$(mktemp -d)
git archive HEAD cinematic/quest-39 docs/quest-opening-02 | tar -x -C "$work"
git archive 178eb65bef46542cc7afd1c8bccb95416ff2d3dc 'docs/*.js' | tar -x -C "$work"
cd "$work/cinematic/quest-39"
npm ci
npm test
diff -qr dist ../../docs/quest-opening-02
npm run preview -- --host 127.0.0.1
```

In a second terminal, use the same project directory and a Python environment with Playwright and Chromium. CHROMIUM_PATH can point to an existing Chromium installation.

```sh
PREVIEW_URL=http://127.0.0.1:4173/ python tools/browser.py
PREVIEW_URL=http://127.0.0.1:4173/ python tools/phone.py
```

The road checks sample five lanes at one-metre intervals. Extra moving checks cover the cart, ferry, both gate approaches and the Ford. The automated tests also cover the four driving settings, individual finishes, three assisted jumps, the short and long routes, pause, reversing, cameras, touch buttons and simulated motion. The browser test advances the simulation clock explicitly and silences audio. These checks do not measure real phone frame rates or physical tilt.

See the [third-party notices](THIRD-PARTY-NOTICES.txt) for the rendering libraries and base head mesh. The earlier trials also contributed public-domain Poly Haven ground materials and HDR sky lighting.
