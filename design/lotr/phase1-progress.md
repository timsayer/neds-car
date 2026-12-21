# Phase 1 · Bellwick Run
[Play the course](https://timsayer.github.io/neds-car/phase1/?v=df4ae63) · [Watch the AI](https://timsayer.github.io/neds-car/phase1/?v=df4ae63&watch=1) · [Source](../../docs/phase1/) · [Pages deployment](https://github.com/timsayer/neds-car/actions/runs/50699790651)

**Status — playable prototype, production sign-off pending.** Reviewed on 20 December 2026 against [master storyboard v1.5](master-storyboard.md), Git blob 348266965ac780cdc0e756dba086689f4adfa358. Build [df4ae63](https://github.com/timsayer/neds-car/commit/df4ae635496d7ca1a085156400d86bf797f150e3) includes [7b6478c](https://github.com/timsayer/neds-car/commit/7b6478c5d84ce626af0d6dec2d94f5a7c701023f). All 39 replacement chapters remain proposed. No existing track, game entry point, server, saves, score submissions or results were edited.

## Producer playtest · 21 December 2026

- [x] Tim played Bellwick Run and reported that the driving dynamics worked well. He particularly liked the bridges.
- [ ] Review the finished graphics and scenery in a later pass. Device performance, online play and story visibility remain open.

**Phase 2 handover.** Use Bellwick’s handling and bridge transitions as the reference when adding scenery. Recheck the same approaches after adding detail so that the road ahead stays easy to read.

## Driving guide

Use a WebGL 2 browser in landscape. Pick a starting point and press **Start run**. Every section continues to the end. Use **II** or Esc to pause, change starting point and restart. The first two modes accelerate automatically. Hold Go or ↑ in manual modes. Expert has full steering authority. Re-centre with ↺ or R. Choose **Show test data** for frame rate, station, gates, rail contacts, rock contacts and render calls.

| Test | What to look for |
|---|---|
| [Mill](https://timsayer.github.io/neds-car/phase1/?v=df4ae63&start=65) | Follow the loaf from the baker to the basket. Find the name on the building as the road bends, then drive over your approach. |
| [Ford](https://timsayer.github.io/neds-car/phase1/?v=df4ae63&start=455) | Approach the mounted group, see the crest carry them downstream and enter the cleared shallows. |
| [Falls](https://timsayer.github.io/neds-car/phase1/?v=df4ae63&start=765) | Look for the flying kite, the segmented tail and falling water on the right. |
| [Rafts](https://timsayer.github.io/neds-car/phase1/?v=df4ae63&start=942) | Choose either side of both rocks. Compare a clean line with contact. Look for the other boats, the two surveyors and the receiving dock. |
| [Stone crossing](https://timsayer.github.io/neds-car/phase1/?v=df4ae63&start=1350) | Drive on the upper road, descend past the tree keeper and pass beneath the same road in a lit tunnel. |
| [Formation](https://timsayer.github.io/neds-car/phase1/?v=df4ae63&start=1720) | Follow the gallop, take the quarry bend and cross the gap overhead. |
| [Gatehouse](https://timsayer.github.io/neds-car/phase1/?v=df4ae63&start=2250) | Drive through the keep and watch the light repel the crystal spider. |
| [Foundry](https://timsayer.github.io/neds-car/phase1/?v=df4ae63&start=2470) | Follow the walking kiln through the spiral. Watch the shield fracture and the bell crew repel the creature. The road stays intact. |
| [Descent](https://timsayer.github.io/neds-car/phase1/?v=df4ae63&start=3290) | Watch the birds lift the basket on the way to the finish. |
| [Bridge from below](https://timsayer.github.io/neds-car/phase1/?v=df4ae63&start=2) · [above](https://timsayer.github.io/neds-car/phase1/?v=df4ae63&start=3) · [Jump from below](https://timsayer.github.io/neds-car/phase1/?v=df4ae63&start=4) · [above](https://timsayer.github.io/neds-car/phase1/?v=df4ae63&start=5) | Pair starts put the two vehicles on different levels. The lower-view starts are offset to put the other driver in view. The cars race independently. For split screen, use arrows and R for P1, WASD and F for P2. |

## Mechanism checklist

Checked means implemented and exercised in this demo. A check does not indicate chapter approval.

- [x] **Route order and geometry.** 3,600 m course, 42 gates after the start. Position uses ordered distance, then interpolated finish time. A checkpoint cannot be awarded by proximity to another road. The path is constrained to its own ribbon. Rail response, vehicle separation and recovery use the same rules on all levels.
- [x] **Orbits, wood and stone.** Timber upper return over the approach at 144 m, stone upper road at 1,474 m over the later hill passage at 1,716 m. Both have 11 m deck separation. Detailed supports, edging and distinct surfaces. The gatehouse is a second drive-through building.
- [x] **Short hop.** A 20 m prescribed arc clears an 18 m opening at 2,216 m, 11 m above the earlier approach at 1,974 m. The apex is 1.32 m above the launch. A 29 m full-width apron raises the minimum speed progressively to 25 m/s. No random boost or change to global physics. From a stop the assist is significant. Re-evaluate in production handling or substitute a supported deck if needed.
- [x] **Stacked spiral and descent.** A 630° climb around a central island, overlapping road levels and a final 27 m upper crossing over the approach at 2,538 m. A graded return reaches ground before the finish.
- [x] **Water.** Animated surface and foam, ford shelf, mounted surge, falls and pool, spray, path-following wakes, steerable personal wooden rafts, two matching rock colliders and automatic board and dock transitions. The current and mild speed loss on impact use the shared simulation. The flood is cosmetic.
- [x] **Coordinated action.** Each view samples its own distance along the route. The handover, flood, tree throw, crystal-light reaction, kiln strike, fracture and response have independent phase windows. Time only supplies secondary motion. Split screen renders the same scene from each local driver's station in turn.
- [x] **Original creature rigs.** Three-arm walking kiln with articulated legs and strike, winged firework kite, branch-limbed tree keeper, eight-legged crystal spider, galloping mounts and riders, rescue birds and a two-handed quarry brute. These are technical studies. They do not reproduce named film characters or an exact film sequence.
- [x] **Presentation.** Reused the game’s vehicle rigs and Withywindle 04 surface textures. Added an integrated mill sign, layered foliage, contact shadows, fog, moving spray, regional light change and a following camera. Synthesised wind, motor, gravel, water, hooves, bell and landing sounds. Mute, reduced effects, adaptive render resolution and test counters are available.
- [x] **Local racing.** One driver with four AI rivals or two keyboard players with three AI. Same fixed 120 Hz simulation and course. Deterministic restore is tested in memory. This is an isolated renderer and driving implementation with a separate layout ID. No connection to ranked multiplayer.
- [ ] **Production compatibility.** Adapt the route, controls, collision envelopes and viewer-relative scenes to the production client and race worker in isolation. Check actual network delay, server decisions, reconnect, lap replay, versioned leaderboards and saved records. No production data was used for this run.
- [ ] **Device and visual acceptance.** Check physical landscape phones and tablets, permission handling, tilt neutral, sustained frame pacing, audio mix, fastest and slowest approaches on both edges, and comprehension without captions. Confirm the mill handover, flood and foundry action remain visible around rivals. The foundry is an open spiral. A three-window subterranean confrontation and 10–15 seconds of measured action are still unproven.

![Measured plan and elevation](phase1-route.svg)

## Test evidence

[Simulation](phase1.test.mjs) · [Static clearance](clearance.test.mjs) · [Browser exercise](phase1.browser.cjs)

| Pace | Five AI finish times | Clean river left / right | Flight range |
|---|---|---|---|
| 28 m/s | 129.85–139.22 s | 9.287 / 9.288 s | 0.717–0.800 s |
| 34 m/s | 107.34–115.08 s | 7.649 / 7.649 s | 0.583–0.800 s |
| 41 m/s | 89.48–95.90 s | 6.343 / 6.343 s | 0.483–0.800 s |

- **18/18 Node tests passed.** Includes 15 AI finishes, six full edge runs, 27 launch runs, same-layer contact, independent recovery and ranking on four crossings plus a stacked pair and deterministic continuation at 11 stations. The static scenery check fired 18,005 rays at five offsets from −6 to +6 m. No road or structure intrusions were found above the sampled lane. It excludes dynamic actors and vehicle extremities.
- **Chromium with SwiftShader passed** at 844×390 and 1024×640. Exercised manual drive, brake, recovery, pause, resume, synthetic touch and simulated permission plus tilt, all ten vehicle bodies entering and exiting the river in reduced mode, four paired grids, a staggered split-screen finish and an AI run to gate 42 in 89.48 simulated seconds. No page errors or failed local assets. These tests advance the fixed simulation explicitly.
- **Performance remains open.** A separate real-time run of the downloadable HTML on the software renderer sampled 5 fps and 84 draws near 1,146 m. This is slow. It cannot establish a hardware phone frame rate. The public page returned HTTP 200 after deployment. The cloud browsing environment reported WebGL 2 unavailable, so full rendering was tested separately. The 24.3 s review clip uses stepped frames at 10 fps, no audio and selected edits. It precedes the final jump camera and minimap refinements.
- **Resolved during review.** Rotated bridge supports obstructed the lower lane, slab corners broke through paving, trees masked the handover, the keep obscured the spider, rock checks used the previous station and the map clipped the finish. Corrected and re-tested. The 3D scenery is still a prototype. Occlusion and timing in all traffic combinations remain unverified.

### Reproduce from the repository root

Run the Node checks, serve docs and run the Playwright script with Chromium installed. Set CHROME to an executable if needed.

```sh
node --test design/lotr/phase1.test.mjs design/lotr/clearance.test.mjs
python3 -m http.server 8219 --directory docs
# In a second shell
node design/lotr/phase1.browser.cjs
```

### Decision

Hold full five-batch production until the device, network and action-readability checks above pass. The first producer playtest is recorded above. Storyboard budgets remain 447 seconds outbound and 514 seconds for the full route, including 52 seconds for stages 12–14. No 39-stage lap time has been measured.
