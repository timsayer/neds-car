# Phase 2 · Stage and dependency register

21 December 2026 · Branch `phase2/batch-01` · Base [733fbea](https://github.com/timsayer/neds-car/commit/733fbea4d394aa4160015b99f36dd965a7dda5bc) · [Master storyboard v1.5](../master-storyboard.md) · [Phase 1 evidence](../phase1-progress.md)

**Engineering decision · 21 December 2026.** Tim approved the Phase 1 engineering foundations after the AI demonstration. Batch 1 reuses these components through the isolated [Batch 1 build](build.py). This decision authorises reuse. Physical phone and tablet performance, production network compatibility, story comprehension, art and final stage approvals remain open.

**01–10 are in development. 11–39 are proposed. No stages have final approval.** The first ten are an isolated route and performance study with original stand-ins. The chapter names below identify the target briefs. An animated stand-in still needs final character and story review. The preview finish at 10 is temporary.

| Route | Nominal driving time | Release condition |
|---|---:|---|
| First ten | 129 s | Prove the route, performances and visibility before promoting assets. |
| Outbound 01–33 | 447 s | Finish after the eruption and escape. |
| Return 34–39 | 67 s | Reach the restored home before the final line. |
| Full 01–39 | 514 s | Aim for a continuous 5–10 minute drive. Keep 52 s for 12–14, split 12 / 18 / 22. |

These are planning allocations. Measure actual driving times with steering and the clock active. Improve staging and shorten empty travel first if an action misses its window.

[Playable build notes and test results](README.md) · [Route and heights](route.svg)

## Progress by discipline

**P** Proposed → **D** In development → **A** Asset-ready → **R** Dependency-ready → **I** Integrated → **T** Tested → **Y** Approved.

Each cell tracks work on the replacement stage. **Land** covers landscape and scenery. **Build** covers architecture and landmarks. **Cast** covers models, **Motion** their animation and **Story** the implemented cause and consequence. **FX** covers water and other effects. **P1** tracks dependency integration work. **Join** tracks integration into the intended race. **Perf** requires performance evidence, **Play** requires playtesting, and **Sign** records Tim’s final approval. The overall stage stays at D while a required asset or dependency is outstanding. P in a testing column means its acceptance pass is pending, including when a narrower engineering check exists.

### Batch 1 · 01–10 · 129 s

| Stage and source card | s | Overall | Route | Land | Build | Cast | Motion | Story | FX | P1 | Join | Perf | Play | Sign |
|---|---:|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [01 · Hobbiton · The Shire](../master-storyboard.md#stage-01-hobbiton) | 18 | D | D | D | D | D | D | D | D | D | D | D | D | P |
| [02 · Brandywine River](../master-storyboard.md#stage-02-ferry) | 10 | D | D | D | D | D | D | D | D | D | D | D | D | P |
| [03 · The Old Forest](../master-storyboard.md#stage-03-oldforest) | 12 | D | D | D | P | D | D | D | D | D | D | D | D | P |
| [04 · Tom Bombadil’s house](../master-storyboard.md#stage-04-bombadil) | 12 | D | D | D | D | D | D | D | D | D | D | D | D | P |
| [05 · Barrow-downs](../master-storyboard.md#stage-05-barrows) | 12 | D | D | D | D | D | D | D | D | D | D | D | D | P |
| [06 · Bree · The Prancing Pony](../master-storyboard.md#stage-06-bree) | 13 | D | D | D | D | D | D | D | D | D | D | D | D | P |
| [07 · Weathertop](../master-storyboard.md#stage-07-weathertop) | 10 | D | D | D | D | D | D | D | D | D | D | D | D | P |
| [08 · Trollshaws](../master-storyboard.md#stage-08-trolls) | 9 | D | D | D | P | D | D | D | D | D | D | D | D | P |
| [09 · Ford of Bruinen](../master-storyboard.md#stage-09-ford) | 15 | D | D | D | D | D | D | D | D | D | D | D | D | P |
| [10 · Rivendell](../master-storyboard.md#stage-10-rivendell) | 18 | D | D | D | D | D | D | D | D | D | D | D | D | P |

### Batch 2 · 11–17 · 104 s

| Stage and source card | s | Overall | Route | Land | Build | Cast | Motion | Story | FX | P1 | Join | Perf | Play | Sign |
|---|---:|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [11 · Caradhras](../master-storyboard.md#stage-11-caradhras) | 12 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [12 · Doors of Durin](../master-storyboard.md#stage-12-westgate) | 12 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [13 · Moria · Dwarrowdelf](../master-storyboard.md#stage-13-moria) | 18 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [14 · Bridge of Khazad-dûm](../master-storyboard.md#stage-14-balrog) | 22 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [15 · Lothlórien](../master-storyboard.md#stage-15-lorien) | 11 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [16 · Anduin · Argonath](../master-storyboard.md#stage-16-argonath) | 18 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [17 · Amon Hen](../master-storyboard.md#stage-17-amonhen) | 11 | P | P | P | P | P | P | P | P | P | P | P | P | P |

### Batch 3 · 18–25 · 99 s

| Stage and source card | s | Overall | Route | Land | Build | Cast | Motion | Story | FX | P1 | Join | Perf | Play | Sign |
|---|---:|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [18 · Emyn Muil](../master-storyboard.md#stage-18-emyn) | 9 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [19 · Fangorn Forest](../master-storyboard.md#stage-19-fangorn) | 12 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [20 · Rohan · Edoras](../master-storyboard.md#stage-20-edoras) | 13 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [21 · Helm’s Deep](../master-storyboard.md#stage-21-helmsdeep) | 16 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [22 · Isengard](../master-storyboard.md#stage-22-isengard) | 14 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [23 · Dead Marshes](../master-storyboard.md#stage-23-marsh) | 11 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [24 · The Black Gate](../master-storyboard.md#stage-24-blackgate) | 12 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [25 · Ithilien](../master-storyboard.md#stage-25-ithilien) | 12 | P | P | P | P | P | P | P | P | P | P | P | P | P |

### Batch 4 · 26–33 · 115 s

| Stage and source card | s | Overall | Route | Land | Build | Cast | Motion | Story | FX | P1 | Join | Perf | Play | Sign |
|---|---:|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [26 · Paths of the Dead](../master-storyboard.md#stage-26-dead) | 11 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [27 · Minas Tirith](../master-storyboard.md#stage-27-minas) | 20 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [28 · Osgiliath](../master-storyboard.md#stage-28-osgiliath) | 12 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [29 · Pelennor Fields](../master-storyboard.md#stage-29-pelennor) | 16 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [30 · Minas Morgul](../master-storyboard.md#stage-30-morgul) | 12 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [31 · Cirith Ungol](../master-storyboard.md#stage-31-shelob) | 13 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [32 · Gorgoroth · Barad-dûr](../master-storyboard.md#stage-32-baraddur) | 14 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [33 · Mount Doom](../master-storyboard.md#stage-33-doom) | 17 | P | P | P | P | P | P | P | P | P | P | P | P | P |

### Batch 5 · 34–39 · 67 s

| Stage and source card | s | Overall | Route | Land | Build | Cast | Motion | Story | FX | P1 | Join | Perf | Play | Sign |
|---|---:|---|---|---|---|---|---|---|---|---|---|---|---|---|
| [34 · The Eagles](../master-storyboard.md#stage-34-eagles) | 10 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [35 · The King returns](../master-storyboard.md#stage-35-coronation) | 13 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [36 · Rivendell revisited](../master-storyboard.md#stage-36-returnvalley) | 10 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [37 · The Scouring of the Shire](../master-storyboard.md#stage-37-scouring) | 12 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [38 · The Grey Havens](../master-storyboard.md#stage-38-havens) | 12 | P | P | P | P | P | P | P | P | P | P | P | P | P |
| [39 · Hobbiton · Home](../master-storyboard.md#stage-39-home) | 10 | P | P | P | P | P | P | P | P | P | P | P | P | P |

### Batch 1 crossing measurements

The first layout, `phase2-b1-survey-01`, spans 4,386 m. In the generated route, the following pairs of centreline samples coincide in plan within 1 mm. Heights differ by 11 m for each pair. These measurements describe the ordered path only. Camera, support, vehicle and traffic clearance require separate checks.

| Stage | Earlier station (m) | Later station (m) | Earlier height → later height (m) | Implementation |
|---|---:|---:|---|---|
| 01 | 130 | 385.07 | 11 → 0 | X-U furnished dwelling |
| 04 | 1,442 | 1,697.07 | 0 → 11 | X-B garden bridge |
| 05 | 1,850 | 2,105.07 | 11 → 0 | X-U stone passage |
| 07 | 2,684 | 2,912.22 | 0 → 11 | X-B supported fallback for X-J |
| 10 | 3,990 | 4,325.62 | 0 → 11 | X-B high gallery |

## Phase 1 dependency register

[Phase 1 implementation](../../../docs/phase1/) · [Prototype tests](../phase1.test.mjs) · [Camera and input exercises](../phase1.browser.cjs) · [Clearance checks](../clearance.test.mjs)

**Tested** means exercised in the Bellwick prototype only. **Ready** means available to consume, with verification on this course still due. **In development** identifies a partial mechanism. **Blocked** means no verified implementation is available for the required use. Each row below applies to every stage carrying its code in the next table. A passing Bellwick check cannot promote a stage by itself.

| Code | Mechanism and scope | Status | Interface or temporary approach | Required integration check |
|---|---|---|---|---|
| Q | Ordered route, controls and local AI, all 39 | Tested | Phase 1 route frame, gate order, race step and recovery | Check both lane edges, every gate, respawn, finish interpolation and AI rank on the new layout. |
| C | Viewer-relative action, all 39 | Tested | Sample local distance for each view. Time drives secondary motion. Use original stand-ins for initial poses. | Stagger two drivers, pause and replay. Both see establishment, anticipation, action, reaction and consequence independently. |
| V | Follow camera, lighting and sound, all 39 | Tested | Phase 1 presentation and environmental mix with local scenery cues | Capture landscape phone and tablet, control modes, reduced effects, quiet and busy scenes. Keep the steering line and HUD clear. |
| N | Production client, server, saves and rankings, all 39 | Blocked | Use isolated local play with a separate layout identity. No live submissions. | Validate client and server agreement, latency, reconnect, lap reset, leaderboard separation and single finish awards. |
| B | Supported road over an earlier road | Tested | X-B timber or masonry variant with open sides | Compare paired upper/lower runs, deck supports, camera headroom, contacts, shortcuts and independent recovery. |
| U | Earlier road above a later passage | Tested | X-U stone passage or enlarged room under the road | Verify physical roof and two openings with tall vehicles, both lines, darkness and simultaneous upper traffic. |
| H | Enclosed landmarks without a required crossover | Tested | Reuse portal and follow camera geometry | Drive through both thresholds, check shoulders and roof clearance, preserve overtaking room. |
| J | Short hop and safe fallback | In development | X-J launch works in the lab. Stage 07 uses the supported X-B fallback. Use one layout for everyone. | Test very slow manual entry, maximum pace, tilt and recovery before permitting flight. Keep a supported span if any approach fails. |
| S | Stacked climb and controlled descent | Tested | X-S spiral and supported X-D slopes | Verify ordered gates across stacked layers, safe descent, forward visibility and alignment on recovery. |
| W | Animated water, shallows, spray and falls | Tested | Local visual water and foam. The flood cannot change race state. | Verify flow direction, visible dry or submerged racing shelf, calm aftermath, low effects and no extra contacts. |
| F | Short personal ferry seam | In development | Phase 1 personal platform, boarding, wake and landing on a straight. No competitive current or shared queue. | Matched straight-line stations passed. Verify edge wheel alignment, overlapping platforms in close traffic and staggered human arrivals. |
| R | Active river steering | Tested | Personal Phase 1 raft with two obstacle choices and continuous progress | Check both lines, 5–10 s of control, fair recoverable contacts, AI and different boarding times. Only alignment seams can guide steering. |
| M | Mounted figures and formation | Tested | Phase 1 articulated riders | Ensure forward gait, no road contact, continuous driver-relative movement and consistent scale. |
| G | Large articulated figures and flight | Tested | Phase 1 creature and wing rigs supply movement studies | Verify silhouette, joint travel, reactions and clearances throughout each performance. |
| L | Continuous confrontation across separated views | In development | Bellwick has an open spiral. Reserve three viewpoints onto a single theatrical span. | Prove 10–15 s cumulative action through intervening tunnels, one continuous performance per viewer and an intact race route. |

### Stage dependencies, independent work and next checks

Every stage inherits **Q, C, V and N**. The table lists additional dependencies. The third column is work that can proceed independently. The last column sets the next acceptance test, with no implied pass. Crossings 01, 04, 05, 07, 10, 13, 20, 21, 22, 24, 27, 28, 30, 31 and 33 make up the 15-location target. Water crossings alone do not count. Count the 12–14 complex once at 13.

| Stage | Extra codes | Independent work or current placeholder | Required evidence |
|---|---|---|---|
| 01 | U, G | Cart lane, furnished home, festive clearing, original host and winged kite study | Countdown without cart, visible room for about 2 s, continuous forward flight for 3–4 s, separate raised-hand action and crowd response. |
| 02 | F, W, M | Crop bends, reeds, piles and rope. Individual visual platforms follow each kart. | Pursuers halt in the forward view as the gap widens. Compare arrival gaps and wheel placement at both seams. |
| 03 | — | Dark canopy, articulated roots, raised rescue bank | Show the trap, gesture and escape in order with the willow visible for at least 3 s. |
| 04 | B, W | Cottage, planted garden, stream and paired greeting | Compare both lines around the mandatory garden orbit. Hold the performers for at least 3 s and show farewell before the span. |
| 05 | U | Mounds, recessed chamber, warm rescue light, separate race passage | See the retreat before the mouth of the tunnel, then emerge in daylight with both edges clear. |
| 06 | H | Timber inn, swinging sign, protected court, two arches | Drive in, round the yard and leave by the rear arch. Hold the shelter gesture for at least 3 s. |
| 07 | J, B | Summit ring and fire-lit terrace. Supported span for this build. | Read approach, recoil, intervention and aid before crossing. Verify lower traffic cannot change rank by contact. |
| 08 | M | Three different frozen stone poses, woodland gap and distant helper | Identify all three at once from both lanes. Only travellers and the approaching helper should move. |
| 09 | W, M | Gorge, upstream bend, two water depths and clear gravel shelf | At maximum pace show at least 3 s of surge and 2 s of downstream displacement, then an empty bank. Check a trailing car. |
| 10 | B, H, W | Waterfall vista, terraces, assembly island and two galleries | Separate the falls from the decision. Keep the assembly legible for at least 4 s and confirm the high exit crosses the arrival road. |
| 11 | S | Snow shelf, guarded hairpin, retreat and valley reveal | Preserve edge contrast and tyre contact on descent. No hidden ice penalty. |
| 12 | H, W, G | Door relief, approach lake and two-lane portal | Read the opening before the lake response. The gate stays traversable for every arrival. |
| 13 | B, U, H, S, G | Pillar spacing, hall elevations, tunnel views and tomb interior | Traverse the lower hall, upper crossing, actual chamber and retreat. Keep traffic visible through openings. |
| 14 | L, G, H | Three sightlines, connecting tunnels and independent breakaway set | Measure cumulative visibility, continuity and effects at all three views. No collapse affects the racing lane. |
| 15 | — | Basin, raised platforms and cool-white gift prop shared with 31 | Read the handover and reaction before the river reveal. Confirm prop continuity with 31. |
| 16 | R, W | Paired monuments, channel banks, rock gaps and receiving ramp | Steer through two choices separated by a calm panorama. Verify boarding, active gains and docking with two racers. |
| 17 | — | Rocky terrace, defence silhouettes and a single onward path | Hold the defence for at least 3 s before the farewell and party separation. |
| 18 | — | Ledge, safe slalom, recurring guide poses | Sustain a legible change of intent for at least 3 s. Match gait at 23, 25, 30, 31 and 33. |
| 19 | G | Root corridor and open glade | Recognise the awakening at least 3 s before the apex. Keep every moving limb clear. |
| 20 | B, H, M | Hill market, bridge, golden hall interior and parade ground | Settle after the crossing, drive through the hall, then see restoration and mobilisation. |
| 21 | J, B, S, H | Gatehouse, wall, breach, rampart, cave and dawn palette | Read ladder and breach separately. Prove both portals, the supported descent and the common fallback before flight. |
| 22 | J, B, G, W | Single tower, full orbit, quadrant markers and separate industrial works | Require all quadrants and three ordered attacks before the crossing. Keep debris and flood clear of both layers. |
| 23 | W, G | Raised causeway, low mist, spectral pool and dry acting bank | Signal the strand change. Verify guidance and wing shadow without obscuring the causeway at reduced settings. |
| 24 | B, H | Outer barbican, separate inner doors, high lookout and side path | Show the travellers turn aside. Keep the outer route continuously open over the earlier entrance. |
| 25 | W, H | Waterfall, refuge terrace, pool and grotto | Drive through the grotto with the intervention and response visible past the spray. |
| 26 | H | Carved passage, curved reveal and ranks off the lane | Show the leader turn and followers respond, then a visible exit without translucent clutter. |
| 27 | B, S, H | Seven ascending gates, summit court, tree and dedicated descent | Count seven mandatory passages, verify layered recovery and sustain the summit view for at least 3 s. |
| 28 | B, H, W | River street, intact span and buttressed upper connector | Show retreat before ascent. Distinguish the river crossing from the separate street overpass. |
| 29 | M, G | Open parallel formation strips and separate beast and confrontation spaces | Sustain the cavalry beside the kart for 5–10 s at reference pace. Test the fast outside line and trailing view. |
| 30 | B, G | Lit cliff crossing, marching column, distinct stair and road | Read the guide’s changing intent, the army and the flying silhouette from the ascending route. |
| 31 | U, H, G | Ridge, tunnel mouth, separate action shelves and 15’s light | Pass under the ridge before the encounter. Read departure, light, recoil and withdrawal over at least 3 s. |
| 32 | — | Tower, ash plain and volcano skyline shared with 33 | Shift focus from tower to summit. Keep any parallel battle separate and the road contrast stable. |
| 33 | B, S, H | Supported spiral, fissure, scenic collapse, separate escape | Show an accidental fall for at least 2 s, then eruption and collapse. Only the outbound variant finishes here. |
| 34 | G, S | Descent, smoky ridge, shelf and clearing sky | See approach, lift and vacated ledge without clipping the lane or interrupting control. |
| 35 | H | Restored city from 27, ceremonial gate and court arc | Prove the changed approach, ceremony and crowd response while timing continues. |
| 36 | W, H | Revisit the valley from 10 by an upper gallery at dusk | Show farewell in place of the earlier assembly and a clear departure. Reserve any extra crossing. |
| 37 | — | Book-only return, damaged village, off-road clearing and restored plots | Distinguish the damaged and repaired views around the hedge. Verify all work parties reset on replay. |
| 38 | W | Quay, sail, farewell group and widening wake | Keep the widening gap visible for at least 3 s at fast pace before turning inland. |
| 39 | — | Restored garden from 01 and 37, reunion and timing line | Show reunion before the line. Check rank, a trailing driver, practice reset and exactly one finish reward. |

## Promotion and handoff

Keep this file on the Phase 2 branch. Link each changed stage to its numbered storyboard beat, build commit and evidence in the PR. Record any proposed creative change against the master before adopting it. Keep temporary geometry and casting documented until replaced.

For each promotion, record the date, stage and beat, tested commit, normal and fast driver-view clips, plan and elevation, device and control mode, observed action duration, lane and traffic coverage, frame pacing, defects and reviewer decision. A simulated viewport cannot close physical-device testing. Tim alone records final creative approval after seeing the moving build.
