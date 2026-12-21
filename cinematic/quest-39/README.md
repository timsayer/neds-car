# Ned’s Car · The Lord of the Rings · Preview 01

[Drive the complete journey](https://timsayer.github.io/neds-car/quest-39/) · [Race to Mount Doom](https://timsayer.github.io/neds-car/quest-39/?finish=33) · [Practise the Ford](https://timsayer.github.io/neds-car/quest-39/?stage=9&finish=0) · [Start at the Doors of Durin](https://timsayer.github.io/neds-car/quest-39/?stage=12) · [Practise the Anduin](https://timsayer.github.io/neds-car/quest-39/?stage=16&finish=0)

This is a standalone, single-player preview of the 39-stage route from the [master storyboard v1.5](../../design/lotr/master-storyboard.md). There is one uninterrupted race clock and 13,525 metres of track. Start at any chapter. Choose **Home** for the complete story, **Mount Doom** to finish after stage 33, or **This stage only** to practise. **Watch AI** uses the same course and physics with automatic inputs. Choose two computer opponents or solo.

## Driving

- Use landscape on phones. Choose **Drive** and allow motion if prompted. Hold the phone comfortably through the countdown. Pause to re-centre, change quality or reduce motion.
- Beginner follows the road and accelerates for you. Intermediate adds braking. Advanced and Expert give you the accelerator and brake. Expert has a faster pace and lighter centring.
- Use tilt, the on-screen arrows, A and D or the arrow keys to steer. W or up accelerates. S, down or space brakes. X reverses. C changes camera, R looks behind and Escape pauses or resumes.
- Steer on both river crossings. Aim right of the first rock and left of the second on the Anduin. The raft has more inertia and the current moves it sideways. A collision costs a little speed.
- The three ramps gently assist take-off. The racing line and order of checkpoints distinguish stacked roads, even where two karts are directly above one another.

## Implementation

The project imports the main game's kart, driver, motion handling and engine sounds from the repository's docs folder. The route and movement extend the Phase 1 station and checkpoint approach with a 120 Hz simulation. The artwork combines the Blender models from the Shire and Withywindle trials with original Three.js sets, animated rigs, terrain, lighting and particles. Buildings, ground and racing line share route coordinates. The scene manager keeps nearby chapters in memory and releases distant sets.

The scene directory is split by chapter in **first.js** (1–10), **moria.js** (11–16), **towers.js** (17–26), **king.js** (27–33) and **home.js** (34–39). Edit the stage register in **stages.js**, layout in **route.js** and driving in **race.js**. **director.js** sets the camera cues. **soundscape.js** triggers original sound effects on forward progress. There is no film footage, film soundtrack or dialogue track.

The [visual guide](../../design/lotr/visual-continuity-guide.md), [sound plan](../../design/lotr/sound-design-plan.md), [quality checklist](../../design/lotr/stage-quality-checklist.md) and [scorecard](../../design/lotr/playtest-scorecard.md) remain design and review references. The table below records measured timings. Each scene link opens practice for that chapter.

## Reproduce the preview

From this directory in a checkout of the source branch, use Node and npm. Keep the sibling game files in the same checkout. The build uses relative asset paths so the contents of dist can be served from a subdirectory.

```sh
npm ci
npm test
npm run preview -- --host 127.0.0.1
```

The test command checks every crossing, road clearance, checkpoint order, assisted jumps, all four modes, both clean raft lines, rock recovery and all 39 individual finishes. It then builds the static game. To exercise the served build in headless Chromium, run the following in a second terminal with Python and Playwright available.

```sh
python -m playwright install chromium
PREVIEW_URL=http://127.0.0.1:4173/ python tools/browser.py
```

The browser runner accepts CHROMIUM_PATH for an existing Chromium. Its test mode steps the simulation explicitly and silences audio. The normal game uses the browser clock. See [third-party notices](THIRD-PARTY-NOTICES.txt) for the rendering libraries and base head mesh. The trials also contributed Poly Haven CC0 terrain materials and an HDR sky.

## Playtest record · 21 December 2026

Chromium with software WebGL, mobile graphics, 780 × 360 viewport and two rivals. Both complete browser simulations visited the 39 chapters in order, recorded three airborne crossings, and reached Home with no rock or rail contacts for the watched kart. Camera checks tracked the kart centre. The automated road survey sampled five lanes each metre, with a separate 101-position moving check at the Ford. The two Anduin rocks are deliberate obstacles. The browser checks also covered the countdown, throttle, brake, reverse, steering, pause, camera switching, single-stage play and the stage 33 finish.

| Mode | Full race | Mount Doom | Moria | Anduin on raft |
| --- | ---: | ---: | ---: | ---: |
| Beginner | 8:33.83 | 7:27.2 | 51.8 s | 9.6 s |
| Intermediate | 7:26.46 | 6:28.6 | 45.0 s | 8.4 s |
| Advanced | 6:28.90 | 5:38.6 | 39.2 s | 7.3 s |
| Expert | 5:50.61 | 5:05.4 | 35.3 s | 6.5 s |

Times above use the simulation clock for the full run in each mode. The separate Beginner run to the stage 33 finish measured 447.225 seconds. The 24-second silent playtest reel shows selected passages from Watch AI at 14 sampled frames per second. It covers the cart, fireworks, cottage, Ford, bridge, raft, jump, cavalry and volcano. The capture rate and accelerated tests do not measure real-time performance on a phone.

### Scope still to review

The complete route is playable. The original staging is stylised, some supporting roles use the same base rig and several story moments are condensed. Check the later chapters for recognition and readability at race speed. Physical tilt, frame pacing on actual phones, real-device sound balance and independent scene approvals remain open. This preview keeps personal bests locally. It has no network racing or shared leaderboard connection. Existing maps, their records and the multiplayer service are unchanged.

## Stage timings and practice links

Times below are chapter durations in seconds, sampled at 0.15 s and 0.18 s intervals during continuous AI runs. A practice start includes acceleration from rest, so the clock can differ. The target is the nominal Beginner allocation. The last column gives a moment to look for.

| Stage | Target | Beginner | Expert | Look for |
| --- | ---: | ---: | ---: | --- |
| [01 · Hobbiton · The Shire](https://timsayer.github.io/neds-car/quest-39/?stage=1&finish=0) | 18 | 18.9 | 13.6 | Cart, hillside crossing, party fireworks and farewell |
| [02 · Brandywine River](https://timsayer.github.io/neds-car/quest-39/?stage=2&finish=0) | 10 | 10.1 | 6.8 | Change from road to ferry |
| [03 · The Old Forest](https://timsayer.github.io/neds-car/quest-39/?stage=3&finish=0) | 12 | 12.0 | 8.1 | The roots close in and help arrives |
| [04 · Tom Bombadil’s house](https://timsayer.github.io/neds-car/quest-39/?stage=4&finish=0) | 12 | 11.9 | 8.1 | Cottage sign, garden duet and brook |
| [05 · Barrow-downs](https://timsayer.github.io/neds-car/quest-39/?stage=5&finish=0) | 12 | 11.9 | 8.1 | A descent into the mound |
| [06 · Bree · The Prancing Pony](https://timsayer.github.io/neds-car/quest-39/?stage=6&finish=0) | 13 | 12.8 | 8.6 | The inn gates, dancing and the rear exit |
| [07 · Weathertop](https://timsayer.github.io/neds-car/quest-39/?stage=7&finish=0) | 10 | 10.0 | 6.9 | The ambush on the climb and the jump |
| [08 · Trollshaws](https://timsayer.github.io/neds-car/quest-39/?stage=8&finish=0) | 9 | 8.7 | 5.9 | Stone figures among the trees |
| [09 · Ford of Bruinen](https://timsayer.github.io/neds-car/quest-39/?stage=9&finish=0) | 15 | 15.0 | 10.1 | The river sweeps the mounted party downstream |
| [10 · Rivendell](https://timsayer.github.io/neds-car/quest-39/?stage=10&finish=0) | 18 | 18.1 | 12.2 | Upper terraces and a waterfall across the lane |
| [11 · Caradhras](https://timsayer.github.io/neds-car/quest-39/?stage=11&finish=0) | 12 | 12.0 | 8.1 | Snow on the mountain pass |
| [12 · Doors of Durin](https://timsayer.github.io/neds-car/quest-39/?stage=12&finish=0) | 12 | 11.8 | 8.1 | The lake and opening doors |
| [13 · Moria · Dwarrowdelf](https://timsayer.github.io/neds-car/quest-39/?stage=13&finish=0) | 18 | 18.2 | 12.4 | Pillars, tomb and elevated route |
| [14 · Bridge of Khazad-dûm](https://timsayer.github.io/neds-car/quest-39/?stage=14&finish=0) | 22 | 21.8 | 14.8 | The furnace giant and collapsing centre span |
| [15 · Lothlórien](https://timsayer.github.io/neds-car/quest-39/?stage=15&finish=0) | 11 | 11.0 | 7.4 | Gold leaves and a gift |
| [16 · Anduin · Argonath](https://timsayer.github.io/neds-car/quest-39/?stage=16&finish=0) | 18 | 18.0 | 12.2 | Steer the raft between two rocks |
| [17 · Amon Hen](https://timsayer.github.io/neds-car/quest-39/?stage=17&finish=0) | 11 | 11.1 | 7.6 | An arrow volley and a last defence |
| [18 · Emyn Muil](https://timsayer.github.io/neds-car/quest-39/?stage=18&finish=0) | 9 | 8.8 | 6.1 | A guide among the rocks |
| [19 · Fangorn Forest](https://timsayer.github.io/neds-car/quest-39/?stage=19&finish=0) | 12 | 12.0 | 8.1 | Walking trees |
| [20 · Rohan · Edoras](https://timsayer.github.io/neds-car/quest-39/?stage=20&finish=0) | 13 | 13.2 | 9.0 | Riders and the hall on the hill |
| [21 · Helm’s Deep](https://timsayer.github.io/neds-car/quest-39/?stage=21&finish=0) | 16 | 16.1 | 10.8 | The breach and the broken span |
| [22 · Isengard](https://timsayer.github.io/neds-car/quest-39/?stage=22&finish=0) | 14 | 14.2 | 9.9 | The tower orbit, rising water and flooded landing |
| [23 · Dead Marshes](https://timsayer.github.io/neds-car/quest-39/?stage=23&finish=0) | 11 | 10.6 | 7.2 | Faces and lights in the marsh |
| [24 · The Black Gate](https://timsayer.github.io/neds-car/quest-39/?stage=24&finish=0) | 12 | 12.2 | 8.3 | Marching guards and a moving gate |
| [25 · Ithilien](https://timsayer.github.io/neds-car/quest-39/?stage=25&finish=0) | 12 | 12.0 | 8.1 | The hidden waterfall passage |
| [26 · Paths of the Dead](https://timsayer.github.io/neds-car/quest-39/?stage=26&finish=0) | 11 | 10.9 | 7.4 | A green-lit underground gathering |
| [27 · Minas Tirith](https://timsayer.github.io/neds-car/quest-39/?stage=27&finish=0) | 20 | 20.1 | 14.0 | The ascending city and the white tree |
| [28 · Osgiliath](https://timsayer.github.io/neds-car/quest-39/?stage=28&finish=0) | 12 | 12.0 | 8.1 | Broken masonry on the river crossing |
| [29 · Pelennor Fields](https://timsayer.github.io/neds-car/quest-39/?stage=29&finish=0) | 16 | 16.0 | 11.0 | The mounted charge and the great beasts |
| [30 · Minas Morgul](https://timsayer.github.io/neds-car/quest-39/?stage=30&finish=0) | 12 | 12.0 | 8.1 | The approach to the green tower |
| [31 · Cirith Ungol](https://timsayer.github.io/neds-car/quest-39/?stage=31&finish=0) | 13 | 12.9 | 8.8 | The lair and the glowing phial |
| [32 · Gorgoroth · Barad-dûr](https://timsayer.github.io/neds-car/quest-39/?stage=32&finish=0) | 14 | 13.9 | 9.5 | The exhausting ascent |
| [33 · Mount Doom](https://timsayer.github.io/neds-car/quest-39/?stage=33&finish=0) | 17 | 17.1 | 12.1 | The token drops into the fire |
| [34 · The Eagles](https://timsayer.github.io/neds-car/quest-39/?stage=34&finish=0) | 10 | 9.8 | 6.7 | The rescue above the crags |
| [35 · The King returns](https://timsayer.github.io/neds-car/quest-39/?stage=35&finish=0) | 13 | 13.0 | 8.8 | The court and the bow |
| [36 · Rivendell revisited](https://timsayer.github.io/neds-car/quest-39/?stage=36&finish=0) | 10 | 9.9 | 6.7 | The valley in a different light |
| [37 · The Scouring of the Shire](https://timsayer.github.io/neds-car/quest-39/?stage=37&finish=0) | 12 | 12.0 | 8.3 | The falling post and the celebration |
| [38 · The Grey Havens](https://timsayer.github.io/neds-car/quest-39/?stage=38&finish=0) | 12 | 12.0 | 8.1 | The ship pulls away from the quay |
| [39 · Hobbiton · Home](https://timsayer.github.io/neds-car/quest-39/?stage=39&finish=0) | 10 | 9.8 | 6.6 | The greeting and chequered finish |

## Preview 01 build record

The [published build](https://github.com/timsayer/neds-car/commit/1d90164ac25ad4a049a38d21a98a547ae59bbd12) adds 42 files under docs/quest-39. All 42 HTTPS responses matched the tested files. The browser loaded the downloaded game files, completed the countdown, drove and paused in the mobile graphics preset.

The [source snapshot](https://github.com/timsayer/neds-car/commit/4bbb7c140ae99a29d9909cacb81e8d114a2f31d6) includes a copy of the built preview alongside the source. Its shared game files include later changes to London. A fresh build with those shared files also passed the browser suite. For the exact Preview 01 bundle use the earlier shared modules from [the original game snapshot](https://github.com/timsayer/neds-car/commit/178eb65bef46542cc7afd1c8bccb95416ff2d3dc). The following commands run from the repository root and leave the working tree untouched. They require both commits to be available locally.

```sh
work=$(mktemp -d)
git archive 4bbb7c140ae99a29d9909cacb81e8d114a2f31d6 cinematic/quest-39 docs/quest-39 | tar -x -C "$work"
git archive 178eb65bef46542cc7afd1c8bccb95416ff2d3dc 'docs/*.js' | tar -x -C "$work"
cd "$work/cinematic/quest-39"
npm ci
npm test
diff -qr dist ../../docs/quest-39
```
