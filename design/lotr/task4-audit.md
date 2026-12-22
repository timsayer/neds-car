# Task 4 — source/physics audit and handover (22 December 2026)

Baseline: main commit 12658a43edaba03ba4b46dd31660f0b4b5f198b6, vent refinement. Live URL returned HTTP 200 and page title Preview 12, but menu said Preview 10 and renderer failed with WebGL 2 unavailable (retry same result). Direct git clone failed certificate verification. Source text was retrieved through the authorised GitHub connector, with Three.js 0.170.0 installed from local npm cache. No full assets checkout, rendered walkthrough, physical tilt test or build deployment. The table is a **source/geometry audit**, not evidence of observed visual defects. Visual acceptance checks remain open. Existing scenery and storyboard content untouched.

## Findings and priorities

- P0: trajectory is expressed in centreline station and lateral offset; neutral was intentionally supported (verify.js). Baseline solo neutral/gas-on finished mode 0 in 599.31s with zero rail hits, mode 1 in 521.40s with zero, mode 2 in 455.39s with zero, mode 3 in 414.63s with 10. Existing speed logic steered the race pack relative to the driver and near-story position; remove this, retain common local pace.
- P0: edge is a hard clamp; contact is a lateral penetration correction plus fixed 5.75 shove even without approaching momentum. No water/crater checkpoint fall state. Hall recentres without clip penalty. Existing Anduin rocks cost only about 0.16s on beginner; floor speed prevents stuck/reverse.
- P1: existing metadata, cinematic scene timings, routes and accepted assets should not be replaced. Prioritise rendering verification and source-aligned hazards instead of guessed coordinates.
- P0/P1: candidate changes residual curvature response (not a free world-space heading solver), reduces automatic recentring by mode, adds edge cooldown and measurable time penalty, makes side impulse depend on closing speed, and uses bounded longitudinal fallback for congested multi-kart separation. Removes all player-relative pace matching. Seeded AI lane/pace differences require no pre-scripted falls.

## Local candidate evidence

| Mode | Neutral throttle on, s | Skilled controller, s | Neutral edge penalty count | Neutral edge time, s |
|---|---:|---:|---:|---:|
| Beginner |632.47|599.43|71|3.82|
| Intermediate |571.84|520.46|158|13.64|
| Advanced |512.09|452.86|205|24.98|
| Expert |471.06|407.96|229|31.74|

Skilled controller is explicit generated input (not physical human); zero edge hits and rock hits in all four solo runs. 12 full nine-kart fields (seeds 1–3, modes 0–3) all finish; 34–79 sampled order changes per race, every mode has different final orders by seed, and nonzero AI edge penalties. No overlaps in one-second samples; existing opening and fellowship tests also exercise per-tick contact checks. Advanced/expert gas required on flat standing start. Verify.js, impact.js, flight.js, reach.js, framing.js, finale.js and competitive.js all completed locally. Legacy tests requiring zero neutral-input penalties, bounded pack gap and no scripted passing in slow zones were revised because those conflicted with the brief; geometry, timing, collision, jump, stage and rank constraints retained. No physical device or graphical verification.

## 39-stage punch list

K = maximum absolute curvature per metre; curved m = metres where |curvature| exceeds .012/m; pitch is maximum absolute degrees. These are numerical route measurements, not screenshots. P0 before hazard rollout, P1 important, P2 refinement after visual evidence.

| Stage | Priority | Geometry (K; curved m; pitch) | Source evidence or audit focus | Proposed acceptance |
|---|---|---|---|---|
| 01 Hobbiton · The Shire | P0 | 0.093; 441m; 10.5° | Pond survey: inner rail x=5.4 is still outside visible water; model bank and narrowing together. Door hall silently recentres. | Check both approaches, inside/outside line, clipped entrance vs clean passage and safe fallback. |
| 02 Brandywine River | P1 | 0.024; 32m; 6.9° | Ferry width 3.5m lateral limit; eight-kart congestion surfaced an overlap in candidate. | Inspect ferry decks, rider visibility and side contact; two abreast must resolve or queue. |
| 03 The Old Forest | P1 | 0.014; 62m; 5.8° | Root articulation exists in first.js; no corresponding physical strike in race.js. | Align an avoidable edge root reach to its animated sweep; clean centre run unaffected. |
| 04 Tom Bombadil’s house | P2 | 0.047; 193m; 11.4° | Horseshoe path and 11.4° max grade; source stages duet and cottage. | Verify foot planting and cottage terrain alignment; no gratuitous collision. |
| 05 Barrow-downs | P1 | 0.036; 92m; 4.4° | Winding approach and existing wight beat but no hazard state. | Check stone/wight silhouettes; test optional edge slowdown and clear lane. |
| 06 Bree · The Prancing Pony | P1 | 0.056; 76m; 1.3° | Existing table obstruction and rear entrance; actual central rebound already exists. | Retain table avoidance, inspect courtyard scale and dancer feet; no forced rebound. |
| 07 Weathertop | P0 | 0.067; 117m; 19.3° | 19.3° grade, orbit and assisted jump; camera and rail matter. | Test manual bend entry and landing; inspect mounted encounter framing and fair avoidance. |
| 08 Trollshaws | P2 | 0.008; 0m; 5.5° | Low curvature stretch; stone overhang and figures staged. | Check silhouettes, material depth, overhang clearance and no floating props. |
| 09 Ford of Bruinen | P1 | 0.014; 4m; 11.6° | Spray drag and visual wave; no rider contact event. | Check lateral passage through safe shallows and readable wave cues; preserve downstream effects. |
| 10 Rivendell | P1 | 0.046; 145m; 14.4° | Multi-level orbit and Council, waterfall and gallery. | Check bridge approaches, character feet, road support and visible water direction. |
| 11 Caradhras | P1 | 0.016; 86m; 19.9° | 19.9° grade; no snow-specific traction model. | Test clear traction cues and braking/slope challenge without reducing cinematic view. |
| 12 Doors of Durin | P0 | 0.014; 12m; 5.6° | Watcher caption exists; no tentacle collision in race.js. | Match physical short shove to rendered reach; centre route safe and cooldown guaranteed. |
| 13 Moria · Dwarrowdelf | P1 | 0.045; 149m; 6.6° | Stacked crossing and background action. | Confirm roof/column clearance and reachable clean turn; inspect character scale. |
| 14 Bridge of Khazad-dûm | P1 | 0.012; 256m; 12.0° | Three-gallery path and fixed bridge beat. | Keep bridge sequence and 49–54s beginner Moria; inspect silhouette and staging. |
| 15 Lothlórien | P2 | 0.012; 24m; 7.0° | Small curvature and mirror scene. | Inspect tree depth, reflections and poses; no new penalty unless geometry warrants. |
| 16 Anduin · Argonath | P0 | 0.007; 0m; 4.2° | Two rocks already deflect at 70% speed but wet floor is 16m/s; reverse unavailable in wet floor. | Test clean line, recoverable stuck state, reverse by difficulty, readable boulder geometry. |
| 17 Amon Hen | P2 | 0.006; 0m; 7.7° | Low-curvature run; character staging. | Inspect character contact with ground and sightline, keep pacing. |
| 18 Emyn Muil | P1 | 0.019; 102m; 11.1° | 102m curved section and raised shelf in journey.js. | Verify ledge supports and edge feedback; avoid clipping through actors. |
| 19 Fangorn Forest | P2 | 0.012; 0m; 5.8° | Forest animation and set-piece pacing. | Check tree depth, actor movement and sightline without blocking road. |
| 20 Rohan · Edoras | P1 | 0.057; 125m; 7.1° | Orbit and hall pillars. | Inspect rising terrace alignment; test safe pass around any genuinely intruding object. |
| 21 Helm’s Deep | P1 | 0.047; 144m; 6.6° | Orbital route and assisted jump. | Check assault effects and landing; ensure optional debris is genuinely avoidable. |
| 22 Isengard | P1 | 0.069; 267m; 9.8° | 267m high-curvature section and flood spray. | Check water/road alignment; test optional visible water/debris penalty without forced impact. |
| 23 Dead Marshes | P0 | 0.005; 0m; 6.7° | Marsh has shelf scenery; race border clamps x, no sinking state. | Survey water side, add recoverable falls and clear edge markings, safe checkpoint behind. |
| 24 The Black Gate | P1 | 0.063; 120m; 7.4° | Orbit/gate turn with no special collision. | Check gates and underpass support; consider narrowing only if render matches. |
| 25 Ithilien | P2 | 0.012; 28m; 7.8° | Refuge passage and shelf. | Inspect cave clearance and figures; preserve lighting and pacing. |
| 26 Paths of the Dead | P2 | 0.008; 0m; 8.4° | Straight corridor with scene cues. | Inspect depth, foot planting and contrast; keep route readable. |
| 27 Osgiliath | P1 | 0.063; 120m; 7.0° | Orbit and city scene. | Check rubble alignments; test avoidable debris only after physical clearance survey. |
| 28 Pelennor Fields | P1 | 0.001; 0m; 1.1° | 664m very straight stage and battle staging. | Check depth and sightlines; optional clear obstacle route, no arbitrary forced hits. |
| 29 Minas Tirith | P0 | 0.058; 340m; 12.8° | 340m of high curvature, six hairpins and 12.8° maximum grade. | Test tilt through all terraces, no snapping; inspect road supports and city density. |
| 30 Minas Morgul | P1 | 0.063; 120m; 8.8° | Orbit/ledge scene. | Check ledge alignment, edge consequences and clearance at stair approach. |
| 31 Shelob’s Lair | P0 | 0.104; 184m; 8.8° | Peak curvature .104/m, existing web scenery but no capture in race.js. | Inspect leg motion/readable lunge; test exposed lane contact and safe checkpoint respawn. |
| 32 Battle of the Black Gate | P1 | 0.010; 0m; 6.5° | Long mostly straight battle scene. | Check character movement clarity; optional edge pressure must not obstruct cinematic event. |
| 33 Mount Doom | P0 | 0.034; 409m; 7.2° | Bank up to .43 rad, 409m high curvature. Crater is beyond rail; existing effect revisions untouched. | Test outer climb and rim steering; survey actual crater edge before fall/respawn and preserve eruption. |
| 34 The Eagles | P2 | 0.006; 0m; 13.4° | 13.4° pitch and rescue animation. | Verify rescue timing/actor alignment; no penalty through rescue. |
| 35 The King returns | P2 | 0.017; 4m; 14.0° | 14° peak slope and court sequence. | Inspect character scale, hands and feet; retain accepted coronation. |
| 36 Rivendell revisited | P2 | 0.005; 0m; 8.5° | Return route with water effects. | Check scenery transitions and grade; preserve completed beats. |
| 37 The Scouring of the Shire | P2 | 0.012; 0m; 4.2° | Return village scenery and gentle bends. | Inspect houses, props, ground alignment and closure. |
| 38 The Grey Havens | P2 | 0.005; 0m; 6.2° | Water scene with gentle curves. | Inspect shore/water alignment and ship silhouette; no forced hazard. |
| 39 Hobbiton · Home | P2 | 0.007; 0m; 5.0° | Final gentle route and finish. | Check arrival, finish timer and rank ordering; no respawn beyond finish. |

## Next increment / release gate

1. Keep this branch separate from main and its static release. Obtain complete checkout with binary assets and local WebGL software-rendering or a physical device. Inspect each stage at entry, action and exit in at least two lanes, annotate evidence and refine observed defects only.
2. Build shared hazard state and safe respawn rules before adding scene-specific triggers. Survey actual water/crater boundaries and visible obstacles; avoid invisible collisions. Implement pond, doorway, roots, riders, Watcher, both raft boulders, marsh, lair, rim, and one optional debris hazard. Add telegraphs, cooldowns, safe position selection, difficulty tuning, audio and visual feedback. Test zero-input and competent steering, near-edge bump into hazards, no unavoidable penalty, no shortcut.
3. Calibrate real device tilt and wheel alignment, consider explicit residual heading if needed. Test portrait/landscape and mobile performance, multiplayer regression if integrated. Build using verified baseline assets, deploy next preview only after rendered and automated checks. Preserve previous static asset paths.
