# Ned’s Car — Stage quality checklist and acceptance gates
**Version 1.0 · 21 December 2026 · Phase 2 construction / Phase 3 integration · DESIGN & TEST PLAN, NOT TEST RESULTS**

Authoritative creative source: [Master storyboard v1.5](master-storyboard.md), 39 fixed stage IDs. Companion guides: [Visual and character continuity](visual-continuity-guide.md) · [Audio](sound-design-plan.md) · [Playtest scorecard](playtest-scorecard.md).

Tim has approved the Phase 1 engineering demonstration as a foundation; this is not equivalent to passing the integrated race or final art. Reuse the tested foundations. Phase 2 is building the race; Phase 3 evaluates and polishes it. All checks below start **unverified**; do not mark them passed based on concept art, static assets or the previous low-poly map. Actual Phase 2/3 evidence takes priority. Latest master direction governs route and story. The current 5–10-minute full-race objective, 514-second planning allocation for 39 stages (447 seconds to Mount Doom; 67 seconds epilogue), 52-second Moria cluster and fifteen crossover destination targets are nominal planning assumptions, not measured times.

## 1. How to use this checklist

For each stage, use this file as the acceptance contract and the storyboard card for detailed production direction. Check the actual movement, not whether a model exists. Record commit and branch, device or emulator, mode, quality setting, race variant, viewing pace, status, observed seconds, clip link/timestamp and defect/retest. Link the relevant stage key and beat numbers to an engineering ticket. If one scene's art or route is changed, check adjacent stages and any shared assets.

| Status | Meaning |
|---|---|
| Proposed | Brief exists; no verified build. |
| Greybox | Route, elevation, gesture or animation mock-up visible; no finished art implied. |
| Asset-ready | Original asset/animation verified against [visual continuity guide](visual-continuity-guide.md), but not necessarily integrated. |
| Integrated | Route, performance, animation and all required dependencies present in playable build. |
| Tested | Relevant checks passed or explicit unresolved defects identified; link evidence and list exceptions. |
| Approved | Tim has seen actual playable evidence and accepted the milestone; retain specific open non-blocking items. |

Never silently mark a difficult check N/A. Explain why and what equivalent proof is proposed. Do not infer approval from a positive opinion about a different prototype. Phase 1 approval is for foundations only, and the original playable race is retained as rollback where practical. Prefer separate branches and verified merging; no arbitrary code duplication per stage.

## 2. Universal per-stage gates (apply to all 39)

Copy these checkboxes into every stage ticket, in addition to section 3. Mark each individually; if a requirement is conditional, write the condition and actual evidence.

- [ ] **U01 Identity.** Location is identifiable by architecture, terrain, character/landmark action and environment-integrated signage where helpful, not a large unrelated floating label. The intended location is distinguishable from neighbours and earlier visits.
- [ ] **U02 Through-route.** Entry and exit are physically traversed; storyboard portal/court/tunnel, orbit or bridge actually exists and is driveable where specified. Route direction and next turn visible from both legal race lines; no false entrances.
- [ ] **U03 Race position.** Stable unique stage/checkpoint ordering, continuous timing and route progress, no at-grade shortcut, incorrect layer assignment, collision with theatrical props, unplanned free boost, involuntary stall or arbitrary story-induced gain/loss. Recovery/replay/lap/reconnect should return to the correct segment when supported.
- [ ] **U04 Story action.** Establish → deliberate action → readable response/consequence. Actual actor movement and consequence visible; a landmark, prop, speaker icon, particle effect or standing NPC alone is not proof. Prioritise the action over background density.
- [ ] **U05 Driver-view viability.** Record normal and fastest supported driving; also slow arrival, two representative lane positions, trailing/nearby competitor and another lap when possible. Camera stays player-controlled/road-following, lane and HUD readable; no mandatory backwards look, camera cut or forced waiting. A simple action is typically ~2s with surrounding recognition/aftermath; aim ~3s useful full-view recognition; sustained sequences must meet the scene-specific duration target. Review any miss rather than forcing a temporal cap.
- [ ] **U06 Cast continuity.** Recurring character ID and costume/state, prop (Ring/phial/staff), mount and enemy type match earlier/later uses; body silhouette, gait and interaction are clear in actual mobile frame. Original art only; record provenance/licenses for assets and audio.
- [ ] **U07 Place and scale.** Foreground lane + midground authorship + background geography/depth; distinct textures/architecture and scale, no repeated bare expanses, copypaste crowds, implausible suspended structures, intersection or camera clipping. Returning scenery visibly changes state.
- [ ] **U08 Light and motion.** Clear route at all tested quality settings; particles/lighting do not blind or strobe, dark-on-dark performers visible, footsteps/wheels/flights translate coherently, cloth/fire/water obey motion direction. Story-only destruction stays decorative, never changes a racer’s road.
- [ ] **U09 Sound.** Environment and cue motivate the visible effect, approach/aftermath audible without masking engine/race feedback; no repetitive synthetic beeps, copied film music/dialogue or overbearing volume peak. Essential story comprehensible muted; reduced-effects route remains readable.
- [ ] **U10 Pace.** Time measured entry-to-exit during actual drive, compared with nominal individual budget and full-race objective, not a forced pause. Remove empty travel before extending a chapter. Note any planned deviation and cumulative impact.
- [ ] **U11 Asset and performance.** Confirm actual device/quality/viewport capture; steady responsive controls, no unacceptable sustained hitching, missing assets, memory crash, camera or effect overflow. Report baseline and observed frame pacing, device and settings; do not claim a hard FPS result without measured evidence. Optimise background before focal action.
- [ ] **U12 Evidence.** Stage route sketch/elevation if relevant, moving clip with steering HUD, action onset/result timestamps, two control modes where feasible and documented deviations; attach to stage ID. Static screenshot alone fails.

**Hard gate:** Any U03 race-progression or shared collision bug, missing story action in specified fast/trailing view, missing mandatory traversal, unreadable steering or harmful flash, wrong finish/score, crash or copied/unlicensed production asset cannot be scored away. Fix before release/approval. Other visual polish gaps can be triaged and scheduled with actual evidence; they are not automatically approval-blocking if Tim explicitly accepts the exception.

### Evidence recipe

1. In low-detail geometry, verify route, portal depths, stacked elevation and sightline station windows before expensive art.
2. In an original animatic, test action cause and effect from the follow camera at reference and faster pace. Record duration; if another racer can occlude the scene or consumes the effect for others, reproduce and fix.
3. At integrated art pass, compare a bright view and lowest intended effects quality; check visuals, physics, narrative and audio together.
4. Enter the stage from the previous one and leave to the next (no cherry-picked stationary camera). Test at least one slow/fast and inside/outside line, plus replay/late arrival across priority action scenes.
5. For crossings/personal rafting, film one racer ahead and one behind with actual route progress, including simultaneous horizontal position on two levels when feasible. Confirm no shared queues or layer snap.
6. Save result to [scorecard](playtest-scorecard.md). Do not report unsupported device/control or multiplayer coverage as tested.

## 3. Stage-specific minimum checks

Each card includes the stage key and current nominal seconds from master v1.5. These are **additional** to U01–U12. The quoted beat list in the master may contain optional ambience variants; the required action below defines acceptance, not a mandate to recreate a film shot.

### 01 Hobbiton — 18s nominal
[Storyboard card](master-storyboard.md#stage-01-hobbiton)
- [ ] **Story proof:** Gandalf/cart approaches after countdown; actual Bag End interior; dragon travels head-first in ~3–4 s arc; Bilbo raises Ring, vanishes, guests react.
- [ ] **Route / cinematography proof:** Trace hill circuit and X-U beneath earlier road; room exit clear; party platform not blocked by props; separate action windows and no firework obscuring steering.
- [ ] **Viewer comprehension (muted, no explanation):** Can you see both the dragon fly and Bilbo vanish, as distinct actions?
- [ ] **Sound choice and continuity:** launch whistle → rising sweep → distant burst; party hush → surprise murmur. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 02 Brandywine River — 10s nominal
[Storyboard card](master-storyboard.md#stage-02-ferry)
- [ ] **Story proof:** Field escape; recurring mounted pursuers visible; individual ferry moves away and riders halt; sheltered new bank.
- [ ] **Route / cinematography proof:** Check continuous entry/exit, own deck, no queue or consumed animation; clear ramp seam and stable shallow-water effects.
- [ ] **Viewer comprehension (muted, no explanation):** Did you see the ferry escape and pursuit stop?
- [ ] **Sound choice and continuity:** approaching hoof rhythm → wood/rope creak → water gap and receding pursuit. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 03 Old Forest — 12s nominal
[Storyboard card](master-storyboard.md#stage-03-oldforest)
- [ ] **Story proof:** Willow roots curl around figures; Tom arrives/gestures; roots release; travellers freed.
- [ ] **Route / cinematography proof:** Root movement off track; positive change visible through foliage, route edges stay clear.
- [ ] **Viewer comprehension (muted, no explanation):** Did the tree trap the hobbits and did somebody free them?
- [ ] **Sound choice and continuity:** slow wood strain → Tom's arrival cue → roots relax, sound releases. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 04 Tom Bombadil — 12s nominal
[Storyboard card](master-storyboard.md#stage-04-bombadil)
- [ ] **Story proof:** Tom greets/dances and Goldberry responds; house recognisable; house sign as part of property.
- [ ] **Route / cinematography proof:** Garden orbit/X-B if viable; house name placed beside house at slow viewing section, not fleeting early road sign; verify warm interaction and stream.
- [ ] **Viewer comprehension (muted, no explanation):** Did you recognise Tom's house and see both characters interact?
- [ ] **Sound choice and continuity:** two-step movement/cloth and footsteps, gentle original hummed texture only if suitable. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 05 Barrow-downs — 12s nominal
[Storyboard card](master-storyboard.md#stage-05-barrows)
- [ ] **Story proof:** Mound entrance, wight appears; Tom intervenes; figures rise and escape.
- [ ] **Route / cinematography proof:** X-U beneath upper hill road; passage separate from tomb action; fog does not obscure lane; rescue visible before/through opening.
- [ ] **Viewer comprehension (muted, no explanation):** Did you see the barrow threat and rescue rather than just fog?
- [ ] **Sound choice and continuity:** low distant resonance → warm arrival → spectre recedes. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 06 Bree — 13s nominal
[Storyboard card](master-storyboard.md#stage-06-bree)
- [ ] **Story proof:** Prancing Pony sign, actual arch/court; Barliman directs travellers; Strider beckons; watcher outside.
- [ ] **Route / cinematography proof:** Traverse entry and rear courtyard exit; sign read at intended pace; no collision with furnishings, roof or guests.
- [ ] **Viewer comprehension (muted, no explanation):** Did you actually enter the Prancing Pony yard and notice Strider?
- [ ] **Sound choice and continuity:** sign creak, arch reverb, purposeful footsteps/door. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 07 Weathertop — 10s nominal
[Storyboard card](master-storyboard.md#stage-07-weathertop)
- [ ] **Story proof:** Riders close on camp; single non-graphic contact/recoil; Strider interposes; companions assist Frodo.
- [ ] **Route / cinematography proof:** X-J candidate after action, solid span fallback; no flight during wound; show rescue before departure, no surprise obstacle.
- [ ] **Viewer comprehension (muted, no explanation):** Was the attack on Frodo and Strider's intervention clear?
- [ ] **Sound choice and continuity:** distant hoofbeats, restrained contact cue, sudden light movement. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 08 Trollshaws — 9s nominal
[Storyboard card](master-storyboard.md#stage-08-trolls)
- [ ] **Story proof:** Three distinct petrified trolls, gesture of recognition, party approaches mounted aid.
- [ ] **Route / cinematography proof:** Pass scenic stones on safe path; no live troll animation here; preserve mounted rescuer continuity to ford.
- [ ] **Viewer comprehension (muted, no explanation):** Could you distinguish the three stone trolls from scenery?
- [ ] **Sound choice and continuity:** short footstep halt and pointing; distant approaching horse. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 09 Ford of Bruinen — 15s nominal
[Storyboard card](master-storyboard.md#stage-09-ford)
- [ ] **Story proof:** Mounted pursuit approaches; visible upstream wave carries silhouettes downstream; empty bank.
- [ ] **Route / cinematography proof:** Approach, surge, safe shallows, visible road under spray; horses/Riders shift with current, not instant despawn; test each arrival; no cinematic rank loss; retain documented rescuer choice.
- [ ] **Viewer comprehension (muted, no explanation):** Did you actually watch the riders get swept away before crossing?
- [ ] **Sound choice and continuity:** rising water roar → layered crest/splash → receding wash; horse motion subdued. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 10 Rivendell — 18s nominal
[Storyboard card](master-storyboard.md#stage-10-rivendell)
- [ ] **Story proof:** Waterfall vista, actual architectural traversal; council gestures and gathering to depart; Ring presentation readable via response.
- [ ] **Route / cinematography proof:** Court loop and X-B after decision; posts do not hide performers; realistic waterfall flow/splash and clearance; avoid decorative façade-only council.
- [ ] **Viewer comprehension (muted, no explanation):** Did you see the council as well as the waterfall and buildings?
- [ ] **Sound choice and continuity:** close water mist and masonry footfalls; council quieter, original soft motif optional. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 11 Caradhras — 12s nominal
[Storyboard card](master-storyboard.md#stage-11-caradhras)
- [ ] **Story proof:** Mountain reveal, travellers brace, off-route snow surge, retreat.
- [ ] **Route / cinematography proof:** Safe switchbacks; clear surface under snow; no avalanche hit or forced reverse; preserve coherent wind.
- [ ] **Viewer comprehension (muted, no explanation):** Was it apparent that the company could not continue through the pass?
- [ ] **Sound choice and continuity:** wind grows → distant powder slide → group turns. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 12 Doors of Durin — 12s nominal
[Storyboard card](master-storyboard.md#stage-12-westgate)
- [ ] **Story proof:** Wizard solves door (mellon), gesture, luminous stone parts; Watcher splashes; party enters.
- [ ] **Route / cinematography proof:** Physical portal and actual tunnel; decorative gate cannot close on race; visible creature on separate cove; preserve story progression.
- [ ] **Viewer comprehension (muted, no explanation):** Did the door open because of Gandalf, then did the group escape the water threat?
- [ ] **Sound choice and continuity:** soft stone ring/shift → deep door creak → water ripple/splash. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 13 Dwarrowdelf — 18s nominal
[Storyboard card](master-storyboard.md#stage-13-moria)
- [ ] **Story proof:** Genuine vast hall, moving Orcs, Balin's tomb, cave-troll breach/swing/defence; party retreats.
- [ ] **Route / cinematography proof:** Linked lower and upper bridge/tunnel views, X-B; safe span separate from stage14 collapse; tomb visible, attack off lane, no duplicate bridge progress.
- [ ] **Viewer comprehension (muted, no explanation):** Did the hall feel multi-level and did you witness the tomb battle?
- [ ] **Sound choice and continuity:** tomb quiet → approaching group rhythm → troll heavy steps/swing/callback. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 14 Khazad-dûm — 22s nominal
[Storyboard card](master-storyboard.md#stage-14-balrog)
- [ ] **Story proof:** One original Balrog and Gandalf, A/B/C views, ~10–15 s aggregate useful combat; visible falling/retreat outcome.
- [ ] **Route / cinematography proof:** Real safe bridges/tunnels at different levels; consistent actor phase through tunnels; scenic collapse does not alter road; verify 22 s planned chapter at reference pace.
- [ ] **Viewer comprehension (muted, no explanation):** Was the same confrontation advancing from each angle, with a clear outcome?
- [ ] **Sound choice and continuity:** rising rumble, heavy steps, fiery motion, staff counter/retreat, distant fracture. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 15 Lothlórien — 11s nominal
[Storyboard card](master-storyboard.md#stage-15-lorien)
- [ ] **Story proof:** Galadriel presents phial, Frodo receives it; companions prepare departure.
- [ ] **Route / cinematography proof:** Clear glade sightline and matching phial design for 31; warm light but readable lane.
- [ ] **Viewer comprehension (muted, no explanation):** Did you see the gift being given and received?
- [ ] **Sound choice and continuity:** quiet cloth/steps, delicate steady original light cue. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 16 Argonath — 18s nominal
[Storyboard card](master-storyboard.md#stage-16-argonath)
- [ ] **Story proof:** Drive onto personal raft; actively steer around visible safe rock choices/current for ~5–10 s; both kings visible; dock and climb.
- [ ] **Route / cinematography proof:** Independent rafts, same progress/rules; legitimate line earns gap; no queue, no forced glide, stable camera; rocks not hidden; docking every speed.
- [ ] **Viewer comprehension (muted, no explanation):** Did you feel in control on the river and see both statues?
- [ ] **Sound choice and continuity:** board wood creak → current/foam by rocks → calm magnificent span → ramp/tyres. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 17 Amon Hen — 11s nominal
[Storyboard card](master-storyboard.md#stage-17-amonhen)
- [ ] **Story proof:** Boromir protects hobbits, stylised arrow impacts/recoil, attackers take captives; Aragorn reaches him; Frodo/Sam depart.
- [ ] **Route / cinematography proof:** Distinct defensive action and consequence, no graphic wounds, clear lane; recurring cloak colours identify split party.
- [ ] **Viewer comprehension (muted, no explanation):** Did you see Boromir defend the hobbits and the Fellowship separate?
- [ ] **Sound choice and continuity:** brief non-graphic arrow rush/impact; protective action and quiet aftermath. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 18 Emyn Muil — 9s nominal
[Storyboard card](master-storyboard.md#stage-18-emyn)
- [ ] **Story proof:** Gollum creeps, confrontation, changes to grudging guide.
- [ ] **Route / cinematography proof:** Same recurring silhouette and gait, leads off-lane, safe gully; no generic standing NPC.
- [ ] **Viewer comprehension (muted, no explanation):** Was Gollum clearly the suspicious creature who became a guide?
- [ ] **Sound choice and continuity:** light scrambling footfall → group turn → directional scuttle. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 19 Fangorn — 12s nominal
[Storyboard card](master-storyboard.md#stage-19-fangorn)
- [ ] **Story proof:** Treebeard unfolds and responds to hobbits; other Ents gather.
- [ ] **Route / cinematography proof:** Distinguish moving Ent from static tree; no arms/branches over steering; retain scale later.
- [ ] **Viewer comprehension (muted, no explanation):** Was it clear that the tree was alive and gathering others?
- [ ] **Sound choice and continuity:** deep creaks → purposeful heavy step → gathering rustle. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 20 Edoras — 13s nominal
[Storyboard card](master-storyboard.md#stage-20-edoras)
- [ ] **Story proof:** White wizard returns, king straightens, response and rider preparations.
- [ ] **Route / cinematography proof:** X-B Hill approach and actual hall traversal; stable road, no obstructing horses; distinct wizard states.
- [ ] **Viewer comprehension (muted, no explanation):** Did you see the king’s restoration and preparations, not merely a hall?
- [ ] **Sound choice and continuity:** hoof rhythm; restrained restoration cue, clothing movement and rally. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 21 Helm’s Deep — 16s nominal
[Storyboard card](master-storyboard.md#stage-21-helmsdeep)
- [ ] **Story proof:** Defenders repel ladder; separate breach, regroup; ramparts and relief/dawn.
- [ ] **Route / cinematography proof:** Lower entrance, rampart climb, X-J trial after story (stable bridge fallback), controlled descent, real cave passage; debris outside actual road.
- [ ] **Viewer comprehension (muted, no explanation):** Did you enter the fortress, see defenders act and experience its height?
- [ ] **Sound choice and continuity:** ladder scrape → fall; stone rumble/breach; defenders rally. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 22 Isengard — 14s nominal
[Storyboard card](master-storyboard.md#stage-22-isengard)
- [ ] **Story proof:** Complete orbit, several distinct Ent attacks and environmental changes; coherent flood, tower remains.
- [ ] **Route / cinematography proof:** X-J trial only after attacks, stable bridge fallback; full orbit mandatory; no flooded playable road; visible wind-up/contact/aftermath on each side.
- [ ] **Viewer comprehension (muted, no explanation):** Were the Ents actively attacking, and did you see the results around Orthanc?
- [ ] **Sound choice and continuity:** heavy stone lift/impact, wood strain, dam breaks, growing water. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 23 Dead Marshes — 11s nominal
[Storyboard card](master-storyboard.md#stage-23-marsh)
- [ ] **Story proof:** Gollum warns and directs; party responds; wing shadow makes trio react.
- [ ] **Route / cinematography proof:** Raised solid causeway, no fog blindness; reflections non-graphic, guide visible; road unlike water.
- [ ] **Viewer comprehension (muted, no explanation):** Was the group actively following Gollum's warning?
- [ ] **Sound choice and continuity:** soft water ripple, scuttle and distant wing movement. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 24 Black Gate — 12s nominal
[Storyboard card](master-storyboard.md#stage-24-blackgate)
- [ ] **Story proof:** Monument and genuine outer passage; troops move; trio turns away toward alternative path.
- [ ] **Route / cinematography proof:** X-B fortification overpass; physical race-only outer portal vs narrative main gate clearly separate; stable gates on legal road.
- [ ] **Viewer comprehension (muted, no explanation):** Did you pass through a substantial gateway while seeing the travellers choose another way?
- [ ] **Sound choice and continuity:** heavy distant door grind, marching rhythm, guide gesture. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 25 Ithilien — 12s nominal
[Storyboard card](master-storyboard.md#stage-25-ithilien)
- [ ] **Story proof:** Rangers stop group; refuge/waterfall; Faramir, pool discovery, Frodo mediates with Gollum.
- [ ] **Route / cinematography proof:** Physical shelter/turn, falling water doesn't hide scene; guide mistrust progression clear; no random hostility.
- [ ] **Viewer comprehension (muted, no explanation):** Did the ranger encounter and Frodo's mediation read clearly?
- [ ] **Sound choice and continuity:** ranger footsteps stop, subtle water/cloth; group response. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 26 Paths of the Dead — 11s nominal
[Storyboard card](master-storyboard.md#stage-26-dead)
- [ ] **Story proof:** Aragorn signals, spectral ranks turn to follow.
- [ ] **Route / cinematography proof:** Real mountain opening, coherent direction change; no dense ghost layer hiding lane; no clipping.
- [ ] **Viewer comprehension (muted, no explanation):** Did the ghost army change from waiting to following Aragorn?
- [ ] **Sound choice and continuity:** restrained spectral rustle → leadership cue → coherent movement. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 27 Minas Tirith — 20s nominal
[Storyboard card](master-storyboard.md#stage-27-minas)
- [ ] **Story proof:** All seven gates ascended; Citadel and White Tree; messenger/guards rally, city crisis implied.
- [ ] **Route / cinematography proof:** X-B upper over lower, seven unique traversals/checkpoints and true elevation, separate descent; no copies or confusion.
- [ ] **Viewer comprehension (muted, no explanation):** Did you feel you climbed a seven-level city, and see the White Tree?
- [ ] **Sound choice and continuity:** gate acoustics vary; messenger/guard rally, distant warning atmosphere. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 28 Osgiliath — 12s nominal
[Storyboard card](master-storyboard.md#stage-28-osgiliath)
- [ ] **Story proof:** Ruined city, defenders move/retreat after wing threat, intact bridge.
- [ ] **Route / cinematography proof:** X-B over earlier riverbank; no rubble blocker or broken bridge fall; distinct from previous White City.
- [ ] **Viewer comprehension (muted, no explanation):** Was the defenders' retreat visible inside the ruins?
- [ ] **Sound choice and continuity:** distant wing sweep, footsteps change direction. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 29 Pelennor Fields — 16s nominal
[Storyboard card](master-storyboard.md#stage-29-pelennor)
- [ ] **Story proof:** Riders gather and charge alongside player 5–10 s; beasts loom; winged threat and Éowyn's stand/recoil.
- [ ] **Route / cinematography proof:** Continuous parallel formations not simple crossing; horse pacing variably and no NPC collision; hold vistas; no compulsory jump distracting charge.
- [ ] **Viewer comprehension (muted, no explanation):** Did you actually ride WITH the Rohirrim for several seconds?
- [ ] **Sound choice and continuity:** hoof cadence builds → sustained layered charge → heavy beast footfall → restrained clash. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 30 Minas Morgul — 12s nominal
[Storyboard card](master-storyboard.md#stage-30-morgul)
- [ ] **Story proof:** Distinct eerie vertical fortress; marching army, trio hides; Gollum leads up stair.
- [ ] **Route / cinematography proof:** X-B cliff crossing; separated stair, army/racing path; green lighting remains readable; transition to lair.
- [ ] **Viewer comprehension (muted, no explanation):** Did you see the army depart and the travellers hide then climb?
- [ ] **Sound choice and continuity:** growing synchronized march, wing silhouette cue, then quieter scuttle. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 31 Shelob — 13s nominal
[Storyboard card](master-storyboard.md#stage-31-shelob)
- [ ] **Story proof:** Gollum disappears, creature emerges, Frodo collapses non-graphically, Sam raises matching phial, creature recoils/retreats.
- [ ] **Route / cinematography proof:** X-U actual ridge-to-lair under earlier road; wide camera-safe chamber; no jump during action; no opaque webs or whole-screen white flash.
- [ ] **Viewer comprehension (muted, no explanation):** Did the light from the earlier gift visibly drive Shelob back?
- [ ] **Sound choice and continuity:** creature movement → Sam step and steady light tone → recoil retreat. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 32 Barad-dûr — 14s nominal
[Storyboard card](master-storyboard.md#stage-32-baraddur)
- [ ] **Story proof:** Distant tower and volcano; Frodo falters, Sam helps, distant distraction optional.
- [ ] **Route / cinematography proof:** No dead flat ash stretch; scene physically separate from Black Gate revisit; route progress toward volcano.
- [ ] **Viewer comprehension (muted, no explanation):** Did Sam help an exhausted Frodo and did the volcano grow nearer?
- [ ] **Sound choice and continuity:** laboured but gentle footsteps, companion response. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 33 Mount Doom — 17s nominal
[Storyboard card](master-storyboard.md#stage-33-doom)
- [ ] **Story proof:** Spiral climb, actual cavern, struggle, Ring separates/falls, molten surge then tower collapse/plume; safe escape.
- [ ] **Route / cinematography proof:** X-B/X-S stacked ascent, clear drop and consequence before one-way finish; no lava collision or race path collapse; full loop continues.
- [ ] **Viewer comprehension (muted, no explanation):** Did you see the Ring fall before the eruption/collapse?
- [ ] **Sound choice and continuity:** restrained struggle, distinct fall cue → lava rumble → distant collapse. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 34 The Eagles — 10s nominal
[Storyboard card](master-storyboard.md#stage-34-eagles)
- [ ] **Story proof:** Approaching birds dip, take travellers, depart; shelf empty/sky clears.
- [ ] **Route / cinematography proof:** Clear whole rescue motion, no forced overhead camera, no wing collision; descent stays safe.
- [ ] **Viewer comprehension (muted, no explanation):** Did the eagles really rescue the travellers or merely fly overhead?
- [ ] **Sound choice and continuity:** large rhythmic wings → bank/dip → receding glide. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 35 Coronation — 13s nominal
[Storyboard card](master-storyboard.md#stage-35-coronation)
- [ ] **Story proof:** Crown placed, king rises, crowd responds, hobbits acknowledged.
- [ ] **Route / cinematography proof:** Distinct restored city approach/court, not reused battle lighting; optional bridge not required; ceremony off road.
- [ ] **Viewer comprehension (muted, no explanation):** Did you see an actual coronation and celebratory response?
- [ ] **Sound choice and continuity:** ceremonial movement, crowd rises/cheers, original restrained music if desired. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 36 Return valley — 10s nominal
[Storyboard card](master-storyboard.md#stage-36-returnvalley)
- [ ] **Story proof:** Different approach to recognisable valley; farewell and separate departure.
- [ ] **Route / cinematography proof:** Distinct light, route angle vs 10; crossing reserve, not counted; visible gesture.
- [ ] **Viewer comprehension (muted, no explanation):** Did Rivendell feel familiar but different and was there a farewell?
- [ ] **Sound choice and continuity:** soft footsteps, farewell response. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 37 Scouring — 12s nominal
[Storyboard card](master-storyboard.md#stage-37-scouring)
- [ ] **Story proof:** Damaged Shire recognisable, hobbits rally residents, barrier cleared, repaired environment transition.
- [ ] **Route / cinematography proof:** Original restored/damaged state; all actions off actual racing corridor; compressed time signalled naturally.
- [ ] **Viewer comprehension (muted, no explanation):** Did you understand the Shire was damaged and reclaimed?
- [ ] **Sound choice and continuity:** residents cooperate, timber gate/repair sound; activity brightens. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 38 Grey Havens — 12s nominal
[Storyboard card](master-storyboard.md#stage-38-havens)
- [ ] **Story proof:** Farewell gesture; actual sail moves away and gap widens; Sam turns inland.
- [ ] **Route / cinematography proof:** Quay turn keeps departure in view; no behind-camera sail, no global departure consumed by leader.
- [ ] **Viewer comprehension (muted, no explanation):** Did you actually see the ship depart after the farewell?
- [ ] **Sound choice and continuity:** soft footfalls/cloth, rope/wood, sail movement and receding wash. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

### 39 Home — 10s nominal
[Storyboard card](master-storyboard.md#stage-39-home)
- [ ] **Story proof:** Family welcomes traveller; familiar restored home, timed finish after reunion.
- [ ] **Route / cinematography proof:** Correct full-route finish after action, clock/controls/leaderboard and practice loop; no premature results overlay.
- [ ] **Viewer comprehension (muted, no explanation):** Did you see the homecoming before the race ended?
- [ ] **Sound choice and continuity:** door opens, welcoming steps/cheer, finish feedback after line. See [audio cues](sound-design-plan.md#4-stage-cue-sheet).
- [ ] **Evidence and status recorded:** clip / observed time / defect IDs / reviewed commit / disposition: `TBD`.

## 4. High-risk feature and dependency test matrix

The supporting architecture is Phase 1’s foundation; use approved integration interfaces after obtaining the actual revision/commit. Never certify simply because it appeared in Bellwick prototype. Phase 2 must prove scene-specific usage; Phase 3 reruns tests across complete race.

| ID | Test focus | Reproduce / pass requirement |
|---|---|---|
| F01 | Countdown and timing | Fresh race, first input, time starts on correct launch, camera stays active, first hero after approach rather than at spawn. Finish one-way after 33 outcome and full after 39 reunion; no early UI. |
| F02 | Crossing order | Enter lower and later upper route at same top-down coordinates. Check ordered stations and collision volumes; cannot skip required orbit. Confirm minimap/AI/finish count follows path distance, not shortest projection. |
| F03 | Short jump | 07/21/22 trial only. Slow, normal and fastest, control modes, large/small profiles, near other car, correct landing/visibility. Reject if landing uncertain; same supported bridge fallback for everyone on that layout. A small subtle full-width aid only if physically needed and tested; no giant blue arrows or hidden catch-up. |
| F04 | Underpass camera | 01, 05, 31 actual roof/tunnel and separate upper road; enough vehicle and camera clearance, interior lights and transition. Test both layers, respawn and collision. |
| F05 | Ford | See riders enter and upstream surge, water carries them ahead/oblique while lane safe; wave sequentially recedes, not instant hiding. Test arrivals at varied speeds and opponents. |
| F06 | Active raft | Same driving intent, 5–10s target, own platform, obvious rocks and alternate viable lines, calm statue view, safe dock. Faster line may earn time; no arbitrary queue or timing changes, no fixed passive final ride. |
| F07 | Moria | Stages 12–14 connected, 52s target (12+18+22), actual door; hall crossing/tomb battle; three views of same evolving Balrog, 10–15s useful action where practical, distinct decorative collapse. Verify no repeated reset, same arena, other racers on different elevations. |
| F08 | Orbit | 22 approximately 360° Orthanc with attack zones, distinct effects plus flood, supported cross-over or proven hop. 04/07 and other required concepts from master: coherent garden/ruin route; no duplicate scenery simply filling the orbit. |
| F09 | City ascent | 27 seven real gates, checkpoints in correct order and true elevation, summit court and safe descent; no repeated arch trick or blocked lane. |
| F10 | Sustained cavalry | 29 5–10s of riding alongside galloping Rohirrim; no frozen or single cross-path animation. No horse collisions/rank penalty. Test fastest/smallest viewport. |
| F11 | Prop payoff | 01 ring/firework; 10 symbolic ring; 15 phial given; 31 same phial raised and creature reacts; 33 distinguish ring drop before eruption. No disconnected asset variants. |
| F12 | Multi-thread continuity | Distinct strands and transitions at major switches; no misleading entry of travellers at Black Gate 24; no fiction of continuous simultaneous same-day party/departure; returning city/valley/Shire distinct; phial and Gollum continuity. |
| F13 | Accessibility and safety | No strobe, gore, hostile jump-scare audio, screen-obscuring dust or forced look; reduced effects and muted audio remain traceable; route visible in night/fog/water. |
| F14 | Timing and race fairness | Unbroken clock, score and ranks reflect driving. Guided seams same conditions, active water can change gaps through skill. No NPC collisions, cinematic waits, arbitrary physical destruction, surprise hidden recovery switch. |
| F15 | Full replay | One-way and full journey, practice looping or race laps where available, every key event visible after reset/reconnect. Race finish before presentation. Validate all key effects for trailing drivers; no exhausted animation. |
| F16 | Rendering | Full rig/effects, reduced setting and ordinary phone/tablet landscape; performance evidence with actual device resolution/quality. Crowds/water/particles do not starve steering. Record frame-pacing percentile or observable hitches where instrumentation available; do not invent measurements. |
| F17 | Branch, source, rollout | Preserve stable old build, version any revised geometry/leaderboard layout; test integration commit on preview before release. Record asset license/provenance, actual demo link and date. |

### Fifteen crossover destinations — release evidence register

Each target needs at least one verified grade-separated overlap, not simply a bridge over water. Moria can include additional crossings as a cluster but counts once as a destination. Bridge fallbacks replace unproven jumps; document deviations from 15 target and actual final count.
- [ ] 01 X-U — Bag End beneath earlier road, visible interior and separate exit. Cross-section / upper-lower clip / actual tests: TBD.
- [ ] 04 X-B — Garden/stream orbit across earlier approach or documented compact fallback. Cross-section / upper-lower clip / actual tests: TBD.
- [ ] 05 X-U — Barrow hill passage below prior road. Cross-section / upper-lower clip / actual tests: TBD.
- [ ] 07 X-J or X-B — Ruins; after rescue, above earlier approach. Cross-section / upper-lower clip / actual tests: TBD.
- [ ] 10 X-B — Council court departure above lower valley road. Cross-section / upper-lower clip / actual tests: TBD.
- [ ] 13 X-B/X-U — Moria cluster 12–14: lower bridge/upper gallery and arena viewpoints. Cross-section / upper-lower clip / actual tests: TBD.
- [ ] 20 X-B — Rohan hillside road below town bridge. Cross-section / upper-lower clip / actual tests: TBD.
- [ ] 21 X-J or X-B — Rampart above gate approach; controlled descent. Cross-section / upper-lower clip / actual tests: TBD.
- [ ] 22 X-J or X-B — Full Orthanc orbit above radial entrance. Cross-section / upper-lower clip / actual tests: TBD.
- [ ] 24 X-B — Fortified outer passage below outlook. Cross-section / upper-lower clip / actual tests: TBD.
- [ ] 27 X-B/X-S — Upper White City tier crosses lower street. Cross-section / upper-lower clip / actual tests: TBD.
- [ ] 28 X-B — Supported upper connector above riverbank street. Cross-section / upper-lower clip / actual tests: TBD.
- [ ] 30 X-B — Cliff span over valley approach. Cross-section / upper-lower clip / actual tests: TBD.
- [ ] 31 X-U — Shelob cave below prior ridge road. Cross-section / upper-lower clip / actual tests: TBD.
- [ ] 33 X-B/X-S — Supported crossing above lower spiral climb. Cross-section / upper-lower clip / actual tests: TBD.

## 5. Phase gates and sign-off

**Phase 2 batch exit:** integrated route and original hero assets for each stage, dependency register checked, no hard blockers, individual action/event visibility demonstrated. Call out interim placeholders and missing shared systems. Tim can review a batch with known minor polish items; cannot claim the entire track approved.

**Phase 3 release candidate:**All 39 stage results, full-route timed drives and both variants, fast and slow arrival on all critical animations, multi-car/AI crossover/raft cases including late arrival, actual device performance and audio tests, regression of existing controls and modes, leaderboard isolation where route changed. Quality score does not override defects. Ship only after evidence and Tim's explicit review; retain rollback and the exact tested version. Minor exceptions must be disclosed and recorded.

**Per batch:** 01–10 / 11–17 / 18–25 / 26–33 / 34–39. Present one-page summary, integrated preview, timed clips and outstanding decisions. Tim's role is playtester/executive producer rather than daily approvals. Only escalate major story deviations, architecture safety/fairness blockers and actual significant exposure; resolve ordinary fixes autonomously. No developer is instructed to change deployed game by this document itself.

**Revision log:** v1.0 — 39 stage checks; 12 universal gates; 17 feature/regression tests; 15 crossing targets; evidence, release and rollback requirements. No tests have been run or stage acceptance granted by authoring this document.
