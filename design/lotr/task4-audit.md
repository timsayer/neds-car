# Ned’s Car · Task 4 · Preview 13

[Play stages 1–39 with eight opponents](https://timsayer.github.io/neds-car/quest-opening-05/?stage=1&finish=39&rivals=8&build=846f1e10) · [Replay Preview 12](https://timsayer.github.io/neds-car/quest-opening-05/preview-12.html?stage=1&finish=39&rivals=8&build=12658a43)

## Audit and priorities

Baseline 12658a43 included the vent refinement. The old solo neutral test completed Beginner in 599.31 s without touching a rail, Intermediate in 521.40 s and Advanced in 455.39 s with the accelerator held. Fixed sideways kicks, player-relative pace, edge clamping and automatic centring hid steering errors. The raft had a forward speed floor even against rock.

I inspected two chase renders per stage on the original compiled build in 720 × 336 software WebGL, followed by extra views of the hall, battle, coronation and other reported issues. The percentages identify sampled positions along each stage. I also checked the driving code and ran complete fixed-step races. A repeated spray overlay on later seeks came from retained test state and was cleared between samples. Still views cannot certify every pose or sightline in motion.

P0 covers steering, hazards and recovery. P1 covers specific readability or racing issues. P2 identifies details to preserve or revisit in daylight on a physical phone. The last column gives a repeatable acceptance target. Phone judgements remain open.

| Stage | Priority | Preview 12 samples | Evidence | Change or recommendation | Acceptance test |
|---|---|---|---|---|---|
| 01 Hobbiton · The Shire | P0 | 29%, 44% | Wide grass at pond, doorway pulls karts in silently. | Slope and narrow the lane, mark the doorposts. | A centred kart clears both. Pond sends it 6 m back. Door rebounds once. |
| 02 Brandywine River | P1 | 16%, 49% | Riders pass on the left before the ferry deck fills the view. | Give the near rider a left-side shove and leave the ferry clear. | Right line stays clean, one strike on left, nine karts exit. |
| 03 The Old Forest | P1 | 49%, 60% | Roots end on grass to the right. | Bring the tips to the road and extend their reach at low speed. | Centre stays safe and a slow right-side kart gets caught. |
| 04 Tom Bombadil’s house | P2 | 38%, 58% | Garden dancers and flowers read well, spray fills the later ford. | Keep the terrace and river. Check foot contact during turns. | Feet stay on the terrace, spray clears after the crossing. |
| 05 Barrow-downs | P1 | 60%, 45% | The green figure blends with the distant bank and repeated stones. | Try a local rim light if still indistinct on handset. | Recognise the figure before the turn without losing road contrast. |
| 06 Bree · The Prancing Pony | P1 | 69%, 82.8% | Centre table and dancer can fill the lens around 83%. | Raise the chase camera as it passes the table. | Both sides stay open, centre rebounds and the exit remains visible. |
| 07 Weathertop | P0 | 42%, 63% | Right-hand fire action leaves the rear wheels outside the frame. | Fit the rear contact patch on steep grades. | Visible wheels, controllable launch and clean landing. |
| 08 Trollshaws | P2 | 36%, 70% | Three troll silhouettes are distinct, scout fades towards hazy exit. | Keep composition, review haze in daylight. | All three figures distinct, no rock intrusion. |
| 09 Ford of Bruinen | P1 | 46%, 60% | White horses blend with the wave, dark crossing markers remain visible. | Preserve the wave and test occupied lanes over time. | No mesh hit in 101 moving windows. |
| 10 Rivendell | P1 | 42%, 80% | Council orbit reads cleanly. A canopy crossed the right line at 219–221 m in the first survey. | Increase canopy setback. | Five clear lanes, waterfall and Council still legible. |
| 11 Caradhras | P1 | 47%, 30% | Crest loses contrast where pale snow and track merge. | Add left snowbank and approach arrows. | Snow only on the marked left line, clear pass on right. |
| 12 Doors of Durin | P0 | 51%, 29% | Right tentacles were outside play and the caption outlasted the encounter. | Bring the sweep in at the threshold. | One short shove on right, no reset and no hit in the middle. |
| 13 Moria · Dwarrowdelf | P1 | 57%, 41% | Ranked shields beside the tomb suggest a parade. | Replace the ranks with climbing packs on pillars. | Check alternating limbs at 68%, retain the tomb and troll. |
| 14 Bridge of Khazad-dûm | P1 | 41%, 69% | Fire dwarfs the distant bridge duel, silhouette still distinctive. | Preserve the bridge camera, timing and entrance. | Moria takes 49–54 s on Beginner. All bridge views remain. |
| 15 Lothlórien | P2 | 49%, 29% | Mirror composition cut the back of the kart. | Keep the reflected scene and fit the wheels. | Both wheels visible during the mirror view. |
| 16 Anduin · Argonath | P0 | 33.8%, 60% | Stone crowns were cropped on approach. Boulders merged with the water. | Rework the original sculptures and framing. Add foam and recoverable grounding. | Both statues read before rock one. Test two clean lines, reverse, hard steering and timed rescue. |
| 17 Amon Hen | P1 | 49%, 37% | The high arrows vanished on arrival and the shield was distant. | Anchor arrows to the shield and slow the defence and fall. | Three shield strikes then a collapse, hobbits visible, no racing hit. |
| 18 Emyn Muil | P1 | 48%, 57% | Close view at 48% cropped the kart beside an angular ledge. | Fit the kart while keeping the shelf visible. | Helmet and rear patch fit with no actor in the lane. |
| 19 Fangorn Forest | P2 | 57%, 29% | Trees read well at 29%, far rider fades into haze. | Keep depth and revisit contrast on handset. | Rider legible before the forest exit. |
| 20 Rohan · Edoras | P1 | 44.7%, 54% | Low ceiling and pillars hid the spell breaking beyond the right verge. | Expose the roof ridge and dais, add a continuous runner and slow the action. | See the staff, shadow and king in one pass, five lanes clear. |
| 21 Helm’s Deep | P1 | 56%, 37% | Repeated defenders line the rail but breach debris is distinct. | Retain the breach and check the jump against rail contact. | All nine land without a forced hit. |
| 22 Isengard | P1 | 74%, 29% | The approach showed a dark tunnel before the tower was identifiable. | Frame the full tower and nearby Ents on approach. Keep the later fall. | Tower crown visible from 6%, then return to the ramp before the turn. |
| 23 Dead Marshes | P0 | 53%, 69% | Continuous rail separated the kart from low spectral faces. | Break the left rail, bring faces near the waterline and make the kart sink. | Right line clean, left sinks once, returns 7 m behind. |
| 24 The Black Gate | P1 | 37%, 53% | Repeating troops flank a dark ramp with luminous gate detail. | Retain the gate and review shadow separation. | Pillars remain clear of the orbit. |
| 25 Ithilien | P2 | 48%, 73% | Pool and left chamber figures read well, cropped wheels at the turn. | Keep the light and correct lower framing. | Clear cave with both wheels in view. |
| 26 Paths of the Dead | P2 | 54%, 79% | Luminous figures stand out in a clear dark corridor. | Preserve contrast and avoid crowding the exit. | No lane obstruction or washed-out exit. |
| 27 Osgiliath | P1 | 46%, 38% | Ruined arches had little context and rubble sat outside the race. | Name the ruined city early, mark the retreat and expose right-side masonry. | Osgiliath appears before the retreat, centre and left remain clear. |
| 28 Pelennor Fields | P1 | 73.1%, 86% | Long straight, no space between cavalry and road. A generic guard carried the final duel. | Widen the field with three mounted obstacles, slow the fall and duel and reuse the Edoras rig. | Pass on either side, see the animal fold and the final strike. |
| 29 Minas Tirith | P0 | 52.6%, 83.4% | Bright terrace walls, cropped wheels, brief pyre in the last corridor. | Hold the final shot, identify the death and rescue. Preserve all six hairpins. | Neutral stops, sampled steering clears, flames visible before rescue. |
| 30 Minas Morgul | P1 | 58%, 33% | Green beacon flanked by a spear formation. | Send climbers up the spires and remove formation. | Irregular unarmed pack, clear approach to the stairs. |
| 31 Shelob’s Lair | P0 | 54%, 71% | Lunge and lighting work well, web strands stayed outside the line. | Keep the lunge and extend the capture to the right. | Visible wrap, 10 m setback, no repeat on release. |
| 32 Battle of the Black Gate | P1 | 68%, 47% | Eye reads clearly above smaller actors under a passing wing. | Keep skyline and review distant action on a small screen. | Wing clears the main action before the turn. |
| 33 Mount Doom | P0 | 71.4%, 32.2% | Strong bank and eruption, shelf prevented real falls. | Keep the vents and climb. Mark the left lip and allow a fall. | Safe return 9 m back after a serious error, intact ring and eruption. |
| 34 The Eagles | P2 | 46%, 56% | Birds small at 46%, overhead at 56% with strong sunrise. | Preserve the rescue path and release. | No penalty through rescue. Check flight continuity. |
| 35 The King returns | P1 | 69.5%, 51% | Wizard dominates the court and the dress is oversized. | Match the ranger, wizard and bride, refine hem, hair and sleeves and pull back the camera. | Crown and all three faces clear of the rear-view control. |
| 36 Rivendell revisited | P1 | 45%, 62% | Return party and waterfall flank a nearly straight run. | Add alternating bends around the return view. | Continuous entry and exit, no new tree collisions. |
| 37 The Scouring of the Shire | P1 | 42.2%, 63% | Tiny figures and broken sign on a long soft bend. | Add stronger direction changes through the lane. | Manual modes need corrections. Village remains visible. |
| 38 The Grey Havens | P1 | 61%, 36% | Sails and farewell read well, rear wheels cropped at 61%. | Curve the approach, ease out before the ship and fit the kart. | Shoreline remains aligned and ship visible. |
| 39 Hobbiton · Home | P1 | 51%, 81% | House, sign and crowd are recognisable but the approach was straight. | Add bends then settle onto the final straight. | Finish all 39 stages in order and lock rank at the line. |

## Handover · 22 December 2026

Release 846f1e10853e0151a4c913e86d9bb553f0c2e946. The shipped page uses index-CkNRixxa.js and index-CDRfmTiC.css. The previous index is retained verbatim as preview-12.html alongside all its assets. The race is still under cinematic/quest-opening-05. The storyboard, existing actor files, legacy controls, other maps and server are unchanged. The game uses its own sculptures. No film meshes were imported.

Steering uses station, slip angle and lateral velocity at 120 Hz. The chase camera follows the route. Beginner has residual centring, manual modes require pedal input. A hard stop needs steering away or reverse. Single-file guidance and assisted jumps remain. Local pace acts on all racers. The open sections outside the main story windows recover the time spent on the longer shots. Rival steering uses local visibility, traffic, skill, bend and seed. All stock karts have equal mass. The contact solver also tests unequal masses.

### Release checks

| Mode | Neutral distance before stop, m | Independent pilot time, s | Barrier contacts / incidents / resets |
|---|---:|---:|---|
| Beginner |177.94|599.86|0 / 0 / 0|
| Intermediate |166.69|520.63|0 / 0 / 0|
| Advanced |164.35|462.94|0 / 0 / 0|
| Expert |163.66|420.48|0 / 0 / 0|

The independent pilot in tools/lines.js reads geometry and marked obstacles, samples at 10 Hz with a one-sample delay, and brakes in manual modes. The final route is 14,313 m. The neutral test runs 90 s with gas, then checks that turning away restores movement. Beginner also stopped at isolated starts on 22, 29, 31 and 33. Some gentle sections can still be driven straight. The automatic full browser walks finished in 599.008 and 406.592 s on modes 0 and 3 with correct stage order, three jumps and zero off-screen samples. Walks advance simulation and camera without rasterising every frame.

- All 60 individual incident and recovery cases and 12 side contacts into pond, marsh and rim passed. Timings compare a hit and a clear line to a point 25 m beyond entry. Beginner lost 2.41 s at the pond, 0.92 at the door, 2.49 in the marsh, 2.93 in the web and 4.90 at the rim. Corresponding setbacks are 6, 0, 7, 10 and 9 m. Advanced rafts can steer hard or reverse with a finite fallback after a disconnected control. A brief protected interval prevents repeat hits.
- Three seeds in each mode yielded 108 finishers in 12 fields. The test checks active contact every tick and counts pairwise order reversals once per second. Range 57–109. Of 41 rival incidents, 34 involved boulders, 3 pond, 2 web, 1 rubble and 1 door. Beginner seed 3 saw kart 3 go from second to ninth at the pond. Intermediate seed 3 saw kart 1 fall from first to third at the web. These are rank samples after clearing the incident by 12 m. No per-kart failure is scheduled.
- Browser surveys check five lanes through all 39 stages. The separate expected.py check constrains deliberate snow, tentacle and masonry intersections to specific materials, lanes and stations. All 39 standalone finishes passed. Touch, simulated motion, pause on portrait, recalibration on return to landscape, asset retry and both partial race legs passed. At 854 × 393, synthetic 0°, 2°, 8°, −8°, 0° produced approximately 0, 0, 0.277, −0.277, 0. No physical phone, tablet, thermal, sustained GPU or speaker test. The 844 × 390 software renderer took 10.2 s to become ready and 0.28 frames/s over 12 initial frames under concurrent load. This is unsuitable for assessing handset performance.
- The preview races local opponents. The separate base-game tests passed for 51 layouts, network race, two local clients, shared frames, stale layout rejection, social room, finish timing and steering. No live online preview match was conducted.

### Reproduction

In cinematic/quest-opening-05, install the locked dependencies, run npm run build and serve dist. Run node tools/verify.js, competitive.js, lines.js, impact.js, reach.js, flight.js, framing.js and finale.js from the same tools directory. Set PREVIEW_URL to the served root and CHROMIUM_PATH to Chromium. Run the Playwright scripts browser.py, king.py, towers.py, setbacks.py, startup.py, phone.py and rotate.py in tools. The test entry accepts test=1 and mobile=1. qa.seek(stage,fraction) renders an audit sample. qa.hazard(key,true) exercises a strike. Use Drive for real steering. Watch AI is the explicit spectator option.

Next review on hardware should prioritise phone frame pacing on the crowded field and the Orthanc approach, the camera transition on the first crossing, tilt through six hairpins, small-screen captions, and the balance of raft incidents against other hazards. Keep the ten-minute Beginner target and preserve the eruption, vents and rescue.
