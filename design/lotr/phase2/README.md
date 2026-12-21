# Phase 2 · The Valley Run

**21 December 2026 · First playable Batch 1 study**  
[Stage and dependency register](register.md) · [Master v1.5](../master-storyboard.md) · [Phase 1 handover](../phase1-progress.md) · [Art modules](../../../docs/phase2/)

The 4,386 m preview runs from 01 to a temporary finish at 10. The route uses a separate layout ID, `phase2-b1-survey-01`. It never submits scores, reads saves or joins a live lobby. No changes to the production race, main menu, public Pages deployment or Phase 1 sources are required. The playtest URL and film are provided privately to the producer.

Tim approved the Phase 1 engineering foundations after the driving demonstration. This build tests those mechanisms with new scenery. Each story and asset still needs its own review. The performers here are original festival staff, couriers, guards and surveyors. They stand in for final casting. The garden uses a new keeper and florist, an integrated cottage plaque and a large turn with a timber exit. The earlier garden preview is preserved separately.

## Play

Use a landscape WebGL 2 browser. Choose a chapter and **Start run**. Leave the first chapter selected to drive the whole course. Choose **AI test drive** to watch from the car. Beginner and Intermediate accelerate automatically. Advanced and Expert use Go or the up key. For local two-player, use arrows and WASD. Pause with Esc or II. R and F re-centre each car. Reduced effects drops live shadows and trims particles. Show test data displays frame rate, gate and contact counters.

## Build and verify

From the repository root, with Python 3 and Node 24, run the following commands. The last command additionally requires Python Playwright and Chromium. Set CHROME to override the browser executable.

```sh
python3 design/lotr/phase2/build.py
node --test design/lotr/phase2/test.mjs design/lotr/phase2/clearance.generated.mjs
node design/lotr/phase2/plan.mjs
python3 design/lotr/phase2/pack.py Valley-Run-Batch-1.html
python3 design/lotr/phase2/browser.py Valley-Run-Batch-1.html
```

Open the resulting offline file or serve the built docs directory and visit /phase2/. The preview was deployed separately with the same game modules, root-relative entry and texture paths. Hosted deployment succeeded. Gameplay checks were performed on the local build and offline export. Browser policy, sensors and GPU performance on the hosted origin still need device verification.

The temporary Python adapter selects Phase 1 source sections and substitutes the course data, art entry points and station windows at build time. It hashes upstream inputs to detect line changes before generation. It is tied to the approved revision. Replace the selections with official exports when Phase 1 publishes a course API. Do not edit generated JS, loosen the hashes without review or copy the preview into production. The source contains the original code for the five scene modules plus the adapter and tests. The kart import excludes unused alternate-world and guest-driver branches.

## Evidence

Game source [ad93d45](https://github.com/timsayer/neds-car/commit/ad93d45771b0887a4e343825fc4759800e470f93) uses the engineering on [733fbea](https://github.com/timsayer/neds-car/commit/733fbea4d394aa4160015b99f36dd965a7dda5bc). Master blob `348266965ac780cdc0e756dba086689f4adfa358`. The clock runs on Phase 1's 120 Hz simulation. No time limit or story speed cap applies.

| Pace | Five AI finish times in seconds, in grid order | Rail strikes |
|---|---|---|
| 28 m/s | 158.188 · 161.118 · 166.264 · 169.959 · 158.390 | 0 |
| 34 m/s | 130.685 · 133.150 · 137.387 · 140.406 · 130.867 | 0 |
| 41 m/s | 108.870 · 110.943 · 114.449 · 116.934 · 109.032 | 0 |

- **13 tests passed.** The five intended crossings have 11 m centreline separation. A metre-by-metre planar check found no extra encounters within 16 m outside the intended crossing zones. Opposing layers retained independent gate order, recovery and contact state. Six feedback-controlled edge runs completed. All 15 AI racers reached gate 119. Cars can contact one another normally.
- **21,935 rays passed** at five lateral positions between −6 and +6 m. The adapted Phase 1 test checks static geometry and a sample pose against heights above 0.09 m through 5.6 m. It excludes instanced mounts, water shaders, moving extremes and actual vehicle bounds. A cart at its uninitialised origin produced three initial hits. The fixture now samples its real approach pose.
- **Ferry test.** The approach originally ended its curve during boarding. The revised bend settles before the 783 m boarding transition. A solo car and side-by-side pair now traverse the straight with equal station and recovery continuity. Each kart uses the Phase 1 personal platform, wakes and boarding motion without river current or rock contacts. Inspect overlap between closely spaced decks before signing off. Reserve active current and obstacles for stage 16.
- **Browser checks.** Chromium with software WebGL at 844×390 and 1024×640 passed countdown, synthetic touch and tilt with simulated permission, brake, recovery, pause, resume, all four modes and ten vehicle bodies on the crossing. A staggered split-screen test from 10 finished in 21.73 and 19.44 s. Stepped normal and fast AI drives reached 119 in 130.685 and 108.870 s. No failed resources or page errors on the final offline run.
- **Performance remains open.** At 844×390 the software renderer sampled 3–7 fps during the first 354 m with shadows and 2–9 fps through 345 m with reduced effects. A concurrent recording run sampled 1 fps. These are too slow for real-time play on that renderer. The video samples one render per 0.1 simulation seconds. It does not demonstrate a phone frame rate. Profile a real phone and tablet, especially shadow passes, the party, ford and valley. The audio engine ran in muted headless Chromium. Listening checks are pending.
- **Unverified.** Human comprehension and controls on hardware, fast and slow sightlines on both edges, every vehicle combination, long-run heat and memory, network play, reconnect, ranked results and all stages 11–39.

## Driving-camera review

The film is a silent, edited 99-second selection from two continuous AI simulations with rivals. The times below are the beginnings of shots in the film, not course timings. The fast section begins at 74 seconds. A dash indicates no second clip. The first ten stages are still in development.

| Stage and beat | Normal clip, s | Fast clip, s | Visible change and remaining check |
|---|---:|---:|---|
| 01.1–1.6 | 0, 3 | 74 | Cart, furnished passage, winged firework and disappearing festival host. The 52 m room gives about 1.5 s at 34 m/s. Improve the two-second interior view and separate the burst from the hand cue. |
| 02.2–2.4 | 11.4 | — | Riders halt on a projecting bank as individual platforms leave. Inspect outer line wheel placement. |
| 03.3–3.5 | 17.4 | — | A lantern signal releases two couriers. Trees in the first assembly blocked the rescue. Keep the inner bank clear and test small screens. |
| 04.1–4.4 | 21.8 | 80.9 | Cottage, keeper and flower reply. The house moved behind the greeting. The pair can briefly overlap and the farewell needs a longer view. |
| 05.2–5.5 | 28.4, 33.2 | — | Spectre recedes, children escape, stone passage opens. Check the glow against the pale sky. |
| 06.2–6.4 | 35.4 | 84.7 | Sign and arch lead into the yard. The guide now walks along the porch. Verify the full three-second gesture at speed. |
| 07.3–7.4 | 43.3 | — | Camp intervention precedes the stone span. This uses the common supported option. No jump trial on this stage. |
| 08.1–8.3 | 48.5 | — | Grouped frozen sculptures, pointing traveller and mounted help. Test all three silhouettes from the outside line. |
| 09.2–9.5 | 53.4 | 89.2 | The initial crest obscured the riders. Lowering it and moving the formation forward exposes the displacement. Check whether the full wash reads for two seconds at speed. |
| 10.1–10.5 | 58.9, 61.7, 69.5 | 93.6 | Falls, compass presentation, response, upper road. Verify four seconds of council visibility and increase the waterfall reveal. |

![Course plan and road height by stage](route.svg)
