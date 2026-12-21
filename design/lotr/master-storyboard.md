# Ned’s Car — Tim’s Lord of the Rings | Master cinematic storyboard
**Version 1.5 · 20 December 2026 · DESIGN ONLY · Tim / storytelling workstream**

This is the authoritative **proposed** creative brief for the cinematic rebuild, not an assertion that these scenes already exist. The 39 chapter IDs are inherited from the playable route reviewed for v1.0; don't renumber them. New numbered sub-scenes are explicit micro-stories or supporting beats. No playable files have been modified by this document. Version 1.5 establishes a five-to-ten-minute full-lap objective, an 8m34s nominal full-route allocation, and 52s Moria allocation. Version 1.4 elevates the three Moria chapters into a flagship multi-level race with sustained Balrog confrontation. Version 1.3 added active steerable Anduin rafting, fifteen selected grade-separated crossover locations and subtle ramp-entry assistance. Version 1.2 introduced the full-orbit design system and 39 director's treatments. Use the newest revision in case of conflicts; all distances and times remain untested design estimates. Engineering remains a separate workstream; the directions below are requirements and prompts, not implementation.

**Navigation:** [Production quality pack](#production-quality-pack--phase-2-and-phase-3-21-december-2026) · [V1.5 lap pacing](#v15--lap-pacing-target-and-moria-budget) · [V1.4 Moria flagship and Balrog](#v14--moria-flagship-sequence-doors-dwarven-halls-tomb-and-balrog) · [V1.3 active river and 15 crossings](#v13--active-river-racing-fifteen-route-crossovers-and-natural-acceleration-cues) · [V1.2 crossing system](#v12--full-circuit-and-grade-separated-crossing-design) · [Director camera and production language](#v12--directors-camera-and-production-language) · [V1.1 creative review](#v11-creative-direction-review--production-decisions) · [39-stage index](#stage-register) · [Detailed stage cards](#stage-cards) · [Hero sequence briefs](#hero-sequence-briefs) · [Narrative audit](#narrative-audit) · [Race and visual design contract](#race-and-visual-design-contract) · [Visual reference board](#visual-reference-board) · [Acceptance and handoff](#acceptance-and-handoff)

## Production quality pack — Phase 2 and Phase 3 (21 December 2026)

Four companion specifications were added alongside this storyboard. **Read these with the relevant stage cards**, rather than treating the storyboard as a standalone build instruction. The creative route, 39 stage IDs, pacing decisions and active river/Moria/crossover designs in v1.5 are unchanged.

| Companion | Use |
|---|---|
| [Stage quality checklist](stage-quality-checklist.md) | 39 individual story/route/sound/evidence checks, universal acceptance gates, prototype/feature regressions and fifteen crossover targets. Phase 2 uses them before moving a stage from integrated to tested; Phase 3 reruns them across the full journey. |
| [Visual and character continuity guide](visual-continuity-guide.md) | Original art and palette vocabulary, recurring cast/creature/prop identity and state, scene scale, signs, lighting, graphics and performance priorities. |
| [Sound design plan](sound-design-plan.md) | Original scene-specific audio cue sheet, water/firework/Balrog/cavalry/other signature sounds, quiet transitions, mixing/accessibility and audio validation. |
| [Playtest scorecard](playtest-scorecard.md) | Tim's short optional review form, engineering evidence/defect template, all 39 nominal timeline windows, severity, optional scoring and release gates. |

Tim approved the Phase 1 AI driving/engineering demonstration, with art still requiring Phase 2 improvements. This is approval of the foundations, not verification of this race. Phase 2 should reuse the approved engineering, author original world/actor assets and show actual gameplay clips; Phase 3 should independently verify full integration, responsive control, timing and both route variants. Maintain real commit/device/clip evidence rather than attributing approvals to untested builds. All four companion documents contain proposed specifications and unpopulated test criteria, not test outcomes. No gameplay code or assets are changed by this addendum.

## Creative north star
A race inside a living fantasy story, rather than a race past scenery. Roughly **every 10 seconds, a readable 2-second micro-story**: establish a person or threat in advance, show a deliberate action, then show what changed. A two-second *action* is surrounded by preview and aftermath; do not compress recognition into two seconds. A major charge or chase may sustain action 5–10 seconds. Never let a player miss an important scene because they race well.

Use original art direction, character silhouettes, costume designs, maps, animation, audio and dialogue-free staging. Literary names and events are references; do not duplicate film shot compositions, actor likenesses, music, film/game meshes, textures or proprietary level designs. The reference photographs are for general landscape, structural materials and scale only, not production textures or assets. Confirm rights before any public release using third-party IP.

## Source and status
- Existing brief: [storyboard/lord-of-the-rings.md](../../storyboard/lord-of-the-rings.md)
- Authoritative existing chapter keys, one-way and loop variants: [docs/rings.js](../../docs/rings.js)
- Existing scenery and set pieces: [ringsscenes.js](../../docs/ringsscenes.js), [ringsquest.js](../../docs/ringsquest.js), [ringssetpieces.js](../../docs/ringssetpieces.js), [ringstheatre.js](../../docs/ringstheatre.js)
- Existing distance-linked lighting, challenge cues and audio: [ringscinema.js](../../docs/ringscinema.js), [ringsworld.js](../../docs/ringsworld.js), [ringsmarks.js](../../docs/ringsmarks.js).
- Baseline source was reviewed on 20 Dec. Chapter definitions and parts of scene code were inspected, but not all existing assets were exhaustively verified in a full live run. The proposed details below are not build-completion claims.
- Two variants: chapters 01–33 form outbound one-way; 01–39 form complete round trip returning home. Preserve both. Distinct layout/score version must be considered if timing or geometry changes.
- V1.0–V1.2 nominal stage budgets total 8m15s–11m17s (historical estimate, not recalculated for the V1.3 active raft and crossover route or V1.4 extended Moria cluster) for full loop, 7m08s–9m43s for outbound, 2m09s–2m56s for first ten. These are creative pacing estimates for a continuous drive at reference speed, not measured times or forced waits. Tune after a real-device playthrough.

## V1.1 creative direction review — production decisions

**Purpose:** turn the broad storyboard into a coding-platform-ready creative brief. The baseline chapter order, map keys, original reference board and numbered sub-scenes are retained. The stage-specific production blocking below supersedes the former identical art-prompt line; where it resolves an ambiguity in another section, use this update. No route, animation or game code is changed.

| Weakness in v1.0 | Correction / production expectation |
|---|---|
| All 39 handoff prompts were identical, even for very different action. | Replace with 39 bespoke driver-eye blocking briefs, priority, reveal/action/result windows, and scene-specific rejection criteria. |
| Scenery and 171 numbered beats could be misread as 171 fully acted stories. | Count only a perceptible change in narrative state as a micro-story; vistas, approach and transitions support that change. One meaningful action roughly every ten seconds, not arbitrary quota. |
| Good scene on a concept image can be invisible at race speed. | Design action from the phone driving camera, not from a detached or movie-style camera. Test earliest/latest arrival, both racing lines and fastest attainable pace. |
| Overloaded chapters squeeze several actions into one narrow sightline. | Separate focal moments with turns, sound and light. Extend the route for important scenes when required; never silently trade a story away to satisfy old timing estimates. |
| Location accuracy was stronger than continuity of performances. | Use recurring actor, prop, state and gesture continuity; phial at Lórien pays off in Shelob, Gollum evolves over five chapters, wizard changes visibly. |
| Mixed book and film references can cause contradictory logic. | Use original literary-based art and choreography; keep existing chapter sequence as interleaved threads. Chapter 24 stage is a symbolic kart passage; the travellers turn away from the actual gate. Ring falls in 33, not an intentional toss. |
| Fairness statement didn't define onset/arrival gaps or replay expectations tightly enough. | Specify causal, station-local visual staging with robust per-racer visibility; guided transit is equal and continuous, no story-based gain or loss. |
| Visual richness could mean merely more copies of scenery/characters. | Prioritise authored hero action, distinct silhouettes and depth, with motion and prop budgets allocated to the visible focal event first. |
| Acceptance was broad, without clear production proof. | Require route sketch, player-eye animatic, fastest-speed capture, event visibility checks and scene-specific reject conditions for every stage; hold integration until passing. |

### Use this brief in a coding platform
- **P0** = principal story landmark/quality gate; build and review its art direction and moving prototype before bulk scenery work. **P1** = equally required, but supports the journey; not optional or a lower acceptance standard. P0 does not imply a separate release. Start prototypes at 09 (water), 16 (transport), 01 (multiple beats), 22 (orbit), 29 (sustained moving formation), 31 (actor/prop payoff), 33 (cause and effect). Then build surrounding chapters in route order.
- **Station windows:** in every stage, u=0 at its entry and u=1 at its exit, measured along the driving route. Decimal ranges are proposed placement windows, not input commands or timings hard-wired to the old track. Inside a range, give the player enough anticipation before the main action and enough view afterwards to understand what changed. Road distance and pace determine seconds, not a global timeline. The 2-second action rule applies to a simple hero action; the dragon flight, flood, raft, charge and complex fights can take longer.
- **Three panel board for every card:** top-down route and player sightline; low driving camera opening/action/result panels (at least three, more for multibeat stages); literal actor and prop placement, road and collision boundary, material/light/colour samples, foreground/midground/background scale. Use original design, never reconstruct a film still or copy another game asset. Where a panel cannot be seen from the real driving camera, redesign it before expensive asset creation.
- **Shot discipline:** no mandatory cutscene, snap zoom, forced sideways camera or stop. Use forward and forward-oblique theatre placement; aim to hold the important action in the natural view for at least 3 seconds including recognition and aftermath, with the causal action itself usually ~2 seconds. As a first-pass phone readability heuristic, a human-scale focal actor performing a gesture should occupy approximately 10% of screen height or more where practical (test actual phone video); very small objects such as the Ring should be read through clear motion, light and surrounding characters' reaction, not a UI zoom. Avoid loading the focal area with tall barriers/trees/crowds; never shrink road visibility for spectacle.
- **Activation and continuity:** give each effect enough visual pre-roll based on expected arrival speed; stage it close to the appropriate station and ensure late, slow, fast and trailing racers see its cause and outcome. Cosmetic action can be player-relative; gameplay state is shared and cannot be affected by local visuals. For back-to-back racers, avoid obvious popping/resetting in view, shared actor collisions or one leader consuming the event for everybody. Replay the sequence on later laps; distinguish physical road state from cosmetic destruction. If reproducible local animation is impractical, use a visible continuous environmental cycle or an agreed fallback, not a one-frame animation.
- **Natural pacing:** a curve, elevation, textured road, approach and exit create observation time while maintaining steering. Do not force artificial speed caps, use a cinematic as a catch-up mechanic, or penalise drivers who choose a faster line. In multiplayer, raft/ferry entry and exit are raceable; any truly guided seam or short ferry motion is identical with no queuing/collision/camera confusion. The active Argonath river reach is competitive; preserve fairness of rules, not fixed entry-to-exit elapsed gaps. AI follows the same rule.
- **Keep budget honest:** the existing 8m15s–11m17s reference estimate is provisional. Test full-speed device runs before assigning final target. Provisional stretch candidates if visibility fails (not approved durations or compulsory waits): 01 to ~30–40s, 21 to ~24–30s, 22 to ~24–32s, 27 to ~30–40s, 29 to ~24–30s, 31 to ~20–25s, 33 to ~25–32s. Do not sum the stretch values into a new promise: resulting lap duration, route length and leaderboard implications require confirmation. First remove duplicate dead space, then add character-action observation length as needed. Preserve 01–33 one-way and 01–39 extended variant.

### Creative continuity and asset direction
| Recurring element | Continuity note |
|---|---|
| Grey wizard → white wizard | One recognisable body shape, staff, gait and gestures; warmer travel palette in 01, deliberate silhouette in 14, luminous clothing and transformed posture in 20. Distinct character state, not an unrelated replacement. |
| Hobbit company | Assign each small traveller a distinct cloak palette, build, gait and silhouette. Retain those identifiers through scene lighting, split threads, injuries, fatigue and homecoming. Sam should become visibly protective after 31. |
| Ring | Original small warm-metal circle; cue its lift/readable disappearance in 01, presentation/response in 10, drop in 33. Show the surrounding reaction to indicate narrative importance even where jewellery is too small to read. |
| Phial | A distinct compact cool-white light/object; transfer in 15, same physical shape/light colour in 31. No substitute generic fireball; light causes creature withdrawal. |
| Gollum | Same lanky hunched silhouette, distinctive irregular gait, hand gestures; encounter → reluctant guiding → mistrust → concealed motives → absence and final confrontation. Prioritise 18, 23, 25, 30, 31, 33. |
| Riders and opposing forces | Give pursuit figures a continuous outline and mount gait in 02/07/09. Differentiate defenders vs attackers using armour volume, posture, shield silhouettes and palette—not only colours. Winged adversaries and rescue eagles must read as different original species/patterns of movement. |
| Ents | Match Treebeard and Ent silhouettes across Fangorn/Isengard. Distinct wind-up, mass, purposeful directional movements and tangible environmental consequences; no identical background swaying. |
| Architecture | Preserve visual identity when returning to valley, Minas Tirith and Shire, but change approach, light, state and activity to show time has passed. Separate fortress identities by materials, vertical massing, light and gates. |

### Environmental composition
Design in three depths: readable lane and sparse near props, authored active scene in midground, distant skyline/terrain giving scale. Choose one dominant hero silhouette per action window and use directed light, framing and audio to guide attention rather than text. Ambient NPCs perform meaningful simple tasks outside the focal window. Where a crowd, forest, city or army repeats, vary posture, gait, scale, grouping and off-axis movement. Keep performance budget for the focal character/water/spectacle; reduce background density first. A simple, readable moving actor beats hundred static meshes; use original lighting and sound transitions to distinguish successive regions without gratuitous effects.

## V1.2 — full-circuit and grade-separated crossing design

**Tim's new direction (20 December 2026):** the player should be able to circle a landmark completely and come back across the earlier road without ever meeting traffic at the same elevation. The later road can be a bridge, a short jump, an underpass through a building or terrain, or a controlled descending ramp. Other racers may be visible travelling on the crossing road beneath/above the player. Use the same underlying route concept in different scenic settings, not the same visible prefabricated ramp repeatedly. This revision changes the proposed route brief; it does not implement the mechanic. The new director's treatments inside the 39 stage cards take precedence over conflicting earlier descriptive geometry and durations.

### 1. Core route shape: the landmark orbit

Start with a complete or nearly complete turn around an island containing the landmark and active micro-stories. The approach is a real road. As the orbit reaches the projected intersection with the earlier approach, the two road segments are grade-separated rather than forming a four-way junction. Every participant follows the same ordered route; one road is earlier in the race and one road is later, even where they coincide in a top-down view. Use an actual traversable structure/landing rather than invisible magic. Make the orbit fit the terrain instead of forcing a mathematically perfect circle. The scenic path can swell outward for an expansive architecture view and tighten where an actor is near the verge, subject to the real handling envelope.

```text
                 far side of landmark
                       <-------
                  /             \
                 /  active scenes \
                |     LANDMARK     |
                 \                /
                  \____ later ___/ 
                        |
      earlier road =====╪======> entry to orbit
                        |
             later route above OR below early road
                        v
                  onward destination
```

This schematic is a conceptual plan, not literal road coordinates or a bidirectional crossing. The upper/lower roads share horizontal location only. An elevation sketch, not just a top-down map, is required to establish which route is above. Passing cars seen on another level are separate progress points along one ordered course.

### 2. Reusable crossover types

| ID | Type | What the driver experiences | Natural settings |
|---|---|---|---|
| X-B | **Solid bridge/overpass** | Smoothly climbs, crosses the visible road below, then returns down; continuous tyre contact and full steering. | Isengard stone/industrial span; Weathertop hill bridge; Minas Tirith masonry street bridge; Rivendell airy arch; Edoras timber bridge. |
| X-J | **Short airborne hop** | A gently banked approach rises to a short launch, the lower road remains visible, then a broad predictable landing; airborne only briefly. | Isengard outer orbit candidate, a deliberately engineered Helms Deep wall-top crossover candidate. Only implement if slow and fast speed, all control modes and vehicles pass; solid bridge fallback. |
| X-U | **Underpass / drive-through tunnel** | Descends below earlier road inside an authored passage, then rises smoothly into daylight. | Hobbiton's Bag End, natural rock or underground passages, fortified architecture. |
| X-D | **Controlled descending terrace** | A high road returns to lower level via a visible slope, stone ramp or supported connection; visual feeling of gracefully dropping without a large uncontrolled fall. | Helm's Deep wall walk, Minas Tirith descent, Mount Doom escape. |
| X-S | **Climbing spiral / stacked ramp** | Sustained elevation gain yields alternating vistas and views of earlier roads below; plan intersections, if any, use X-B or X-U. | Mount Doom, Minas Tirith, potentially Weathertop. |
| X-W | **Water crossing / active river racing** | Personal guided ferry seam or active steerable raft on river corridor; not necessarily a crossing of the road alignment. | 02 Brandywine brief ferry; 16 Argonath active river racing (V1.3); 09 Ford drive-through shallow race path, not a raft. |

A crossing type specifies the driver experience and production geometry, not a new public-facing feature name or gameplay mode. Reuse the same proven underpinning but design locally appropriate edges, materials, supports and entrances. A hobbit home's earthen roof, an Isengard industrial bridge, and a White City stone viaduct should not look like the same ramp kit.

### 3. Elevation profiles and short-hop decision

```text
X-B: bridge, continuous drive
 later road              ____________
                     ___/            \___
 earlier road  ============   =============   (lower route, separate)
                        clearance

X-J: brief hop (candidate only)
 later road       ____/ launch  . . .  landing \____
 earlier road  =========== lower road ===============
                       clear span / no conflict
 fallback: replace dotted path with supported continuous deck.

X-U: underpass
 earlier road       ============= roof / ground =============
 later road             \___ interior / tunnel ___/
                         entry                     exit
```

The user imagined only a few metres of flight, roughly enough to cross the road below. Treat that as the intended **brief feeling**, not a predetermined physical dimension. The actual span is governed by existing track width, vehicle envelope, camera clearance, launch/landing margins and all driving modes. Never change global gravity or acceleration simply to make an isolated cinematic hop work. Actual bridge height, grade, radius, vertical curves, and launch/landing envelope must be derived using the real game scale and measured handling, then captured in a mock-up before committing. If a two-to-three metre visual hop is too short to clear the real lower road safely, use a solid bridge instead; do not enlarge the stunt into prolonged flight just to reach its landing.

For a hop, the player sees a coherent take-off, a short apparent weightless moment where appropriate, and smooth touchdown onto a visible road, not an abrupt fall or surprise blind landing. The launch approach should be settled, predictable and not require a precision action in tilt control. A rapid driver cannot overshoot the supported landing; a slow driver cannot drop onto earlier traffic or stall halfway through. A lower racer receives no debris, shadows masking steering or physical contact from the upper route. The jump must not provide a random boost, free shortcut, unearned overtake, collision penalty or branch-based timing difference. V1.3 permits modest, tested, full-width ramp-entry assistance for all racers if needed to ensure safe consistent traversal; use natural cues rather than arcade arrows. If these properties cannot all be met with consistent geometry and physics, the uninterrupted bridge/deck is the preferred fallback and same route for everybody.

### 4. Crossover race and camera acceptance

- **Route continuity:** use sequential mandatory stations around the landmark, then the crossover and departure. Both road layers need visually unmistakable entrances/exits. A driver cannot skip the orbit by driving down an embankment, onto the lower road, through a support or by respawning across the crossover. Any existing map matching, progress and checkpoint behavior needs specific validation for stacked paths; no nearest-road assumption may make a higher car jump to the lower progress index.
- **Complete traversal:** test entry, first quarter, far side, third quarter, return alignment, crossover, landing/descent and exit. The top-down sketch records order, while a vertical profile records the height/under-road clearance. No crossing curve or banking is selected purely from a 2D overhead view.
- **Two levels living together:** in a representative multiplayer/AI test, deliberately place one kart on the earlier path and one later overhead/below. Capture the upper driver approaching and crossing, then a separate lower driver looking ahead naturally underneath the same structure. No forced racer encounter is necessary; the other car is a delightful emergent moment when timings align. Avoid scripting a particular opponent's position to manufacture it. No physics contact or rank jump if their map projections coincide.
- **Camera:** maintain the established steering-follow view and a clear forward horizon. A short pitch adjustment following slope is normal; use restrained smoothing, not a cut or dramatic detached angle. The road under the crossing should enter in a natural forward-lower quadrant if practical, with clear parapet/sight gaps that never compromise real lane edges. Lower road/traffic view is extra, not a required micro-story. Focus on what the driver can see without looking away from the path or changing steering. Where upper structures occupy the top of screen, maintain sufficient follow-camera clearance and occlusion behavior.
- **Fairness and recovery:** both upper and lower tracks have stable surfaces or equivalent planned transit; AI and humans follow the same ordered path. Test recovery on each layer independently, slow approaches, fastest attainable arrivals, manual acceleration, tilt correction, wide/tall vehicles, opposing lane positions and multiplayer replays. If race layout changes significantly, retain old results or version leaderboards; the new time is not directly comparable until engineering confirms.
- **Failure plan:** a bridge is the default robust crossing; if an airborne hop causes failure at any supported pace, replace the flight with a solid supported deck and preserve route/sightline. If bridge scale obscures the narrative, move crossover outside the hero-action zone or use an underpass. If underpass causes clipped or dark camera, enlarge the actual room/portal or reroute into a clearly lit supported passage. Document the chosen fallback rather than silently changing the requested story.

### 5. Crossover placement decision register

Superseded by the 15 explicit preferred crossover sites in [V1.3](#v13--active-river-racing-fifteen-route-crossovers-and-natural-acceleration-cues). The shared X-B, X-J, X-U, X-D, X-S and X-W types remain valid, but X-W now distinguishes active river racing from short guided ferry seam. The 15-target design takes precedence over formerly optional/general candidate placement; reserve alternatives are recorded there. Actual grade separation, supported fallback and timing must be validated in the game.

### 6. Production sample set and handoff

Prototype 16 (active river corridor), 22 (full orbit with grade separation), 01 (underside/roof and house interior), 31 (ridge-to-lair underpass), 21 (rampart and controlled descent), 27 (stacked streets) and 33 (spiral), first with placeholder geometry rather than expensive graphics. One shared engineering design can support multiple local structures; individual stages still specify traversal, visual theme, bounds and focal moment. Confirm physical scale and clearance before making final concept art; a top-down map alone hides conflicts. Use small moving proof captures that include HUD and the real follow camera. Tim should be able to identify the road above or below and point to where they traversed it earlier without a caption.

For each proposed crossing provide a design card: stage and type; reason to include; route station/order; entry/exit driving directions; upper/lower relationship; vertical envelope and surface; scene view; whether flight is necessary; alternate supported structure; race consistency/recovery verification; complete route capture; actual speed/mode tests; date/commit and reported deviation. It is acceptable for an author to choose the supported solution instead of a jump if the short flight cannot meet robust fairness. It is not acceptable to remove the full orbit or required narrative viewpoint without showing why and recording that change.

## V1.2 — director's camera and production language

A movie director can choose where to put the camera, cut to a close-up and hold an actor for as long as desired. Our camera is attached to a moving race car, so the **road is the dolly track**. The scene must make sense in a continuous, controllable player view. Design a hero action like a tiny outdoor theatre beside that track, then design the road to introduce it, reveal the main performance and give the player a chance to see the consequence. The following approach is used by the new treatments for every stage.

### Camera composition and duration

**Opening view.** For a major location, reveal its skyline or silhouette beyond near terrain before introducing the fine detail. A slight crest, arch, doorway, hedge gap, cliff opening or bend acts as a natural frame. Establish scale using multiple depths, not detached aerial footage. Then give the player steering information early: the lane direction and road edges remain readable even if looking briefly at a landmark.

**Performance view.** Place the action in the forward third to half of the screen or natural forward-side region where drivers can glance while maintaining their racing line. As a blockout heuristic, aim for a principal action actor in the forward-oblique direction, often around 15–35 degrees from travel rather than perpendicular/behind. This is not a required camera yaw value or pixel-perfect mandate: verify with actual field of view, vehicle follow settings and aspect ratio. Place the performer slightly nearer if necessary, with negative space around the gesture and enough light/contrast. Reaction does not depend on reading a tiny face or object. If a curve is naturally slow, put action on its inner open side and adjust placement so the angle stays visible across the curve. Avoid making every landmark sit on the exact inside apex; vary vista, side and elevation to avoid visual repetition.

**Aftermath view.** Show the environmental or bodily change in the same composition or the next immediately adjacent sightline: an empty bank after flood, opened roots, recoiling crowd, departing ship, destroyed works, or calm sunrise. Do not reset world-state animation while it remains prominent in one driver's view. Keep the transition forward; the driver should never need to look back after passing the event. A few seconds of anticipation plus action plus aftermath often means four to seven total seconds of useful observation for a ~2-second micro-story, especially at high race speed. Sustained movement such as the cavalry, raft, dragon and eagles takes longer. The action intervals in earlier station-window cards remain initial placement guides rather than final absolute seconds. Actual moving evidence takes priority over duplicated time estimates.

**Cinematic devices that respect the race.** Environmental parallax, sweeping curves, height changes, real portals, purposeful actor movement, lighting contrast, subtle sound cues, clear approaches and generous sightline gaps are our tools. Never require a cinematic snap zoom, fixed sideways view, slow-motion race penalty or forced spectator camera. The player may incidentally see another kart on a lower road. Blocking must not assume that another competitor will be in exactly the right place, or that it should be artificially moved for the scene. HUD, tilt handling and input remain visible/responsive. All camera/composition guidelines are design heuristics and should be prototyped against the existing controls rather than implemented as global camera changes.

### What the producer needs from each stage

1. **Art intent:** mood, dominant palette, time-of-day progression, materials, original landmark forms, recurring silhouettes. Retain prior real-world reference links and use them for material/landscape principles only. No copied film images, meshes, actor faces, distinctive soundtrack or specific shot replica.
2. **Road diagram:** entry/exit, mandatory station order, overtaking room, elevation profile and crossing type if present; mark approach and departure sightlines from both racing lines. Show the road as a path through the world, not only a decorative ribbon. Draw the actual drive-through portal width/height, interior route and overhead camera envelope.
3. **Shot storyboard:** build thumbnails based on the game's actual follow camera, not an impossible movie angle. At minimum an arrival, action and consequence panel, with arrows indicating route/actor motion. For landmarks such as Bag End add actual interior and exit panels. For multi-part stages like Isengard and Minas Tirith, show each quadrant/gate; for the cavalry share a sustained clip rather than a single still. All action panels should establish who acts, what changes and why the next scene matters.
4. **Set construction:** foreground lane and props, midground actor performance zones, background landforms and skyline. Separate driveable structure versus theatrical destructible scenery. Author a few distinctive details in visible areas rather than spend assets on invisible backside complexity.
5. **Animation and sound staging:** stationary roles only where meaningful, clear direction and momentum, anticipatory pose, action and reaction. Maintain original actor and prop continuity. Sound provides early awareness, never the only evidence for the action; avoid overpowering race feedback.
6. **Moving animatic, then art:** placeholder route/actors prove camera blocking, relative scale and traversal first. Capture the fastest practical and slower arrival, opposing lane positions, nearby competitors, replay, device aspect and reduced effects. Only refine detailed graphics after the relevant scene is seen in actual motion. Show Tim the driver-eye clip and route sketch; keep open questions in the story document, not implicit in code.
7. **Budget and prioritisation:** the most expensive assets should serve the hero view. In quiet scenes, one strong animated gesture beats a crowd of procedurally scattered figures. For dense cities and armies, reserve detail and animation quality for the immediate line of sight, vary distant modules, and test actual phone performance. Do not increase scenery density simply for a count, add extended dead road to fit a duration, or construct a canonical-looking film set rather than the desired original scenic game.

### Revision status

The 39 additional director's treatments cover the same stage IDs and story beats as v1.1, but extend the route, camera-facing sequence, art, motion, sound and review instructions. The full-circuit and crossover register is a proposed direction; actual design/engineering feasibility and duration must be validated with the playable track. The existing one-way and full journey variants remain intact in intent. No game files are altered by this storyboard. No new actor/landscape images are represented as finished assets; references remain inspiration. The engineering chat should use the new chapter-specific treatment plus these shared rules and record technical deviations before integration.


## V1.3 — active river racing, fifteen route crossovers and natural acceleration cues

**Tim's updated direction:** expand the Anduin from a short passive scenic transfer into an active, steerable river-racing chapter. Board an individual wooden vehicle raft on one shore, race downstream for roughly five to ten seconds, steer around rocks and through visible whitewater, approach and pass between the Argonath, then dock on the other bank and continue up the road. The race remains live throughout. Select roughly fifteen genuinely grade-separated encounters on the full route, sharing the same underlying track/progress/recovery design but locally different bridges, brief jumps and tunnels. Give ramps subtle acceleration assistance only if it is needed; avoid bright blue arcade arrows. V1.3 replaces conflicting passive-raft and optional-only crossover language in earlier briefs. It does not implement or test gameplay.

### Active raft mode — make the river part of the race

**Concept and duration:** use a broad wooden raft suited to the car-sized vehicle. A shallow platform with visible timber planks, simple cross-bracing, ropes and a small raised lip is more believable for a car than a narrow passenger canoe. Wheels sit firmly aboard; raft and kart visually travel as a unit without a distracting separate passenger character. The current provides continuous downstream travel, but the same familiar steering intent used on land lets drivers choose their line. Target five to ten seconds of active play from boarding to disembarking, preferably nearer the upper end if the actual phone-camera footage needs it; approach, panoramic reveal, dock and departure add additional scene time. This replaces the old 2–5-second ride concept. No forced pause, movie-style camera or bespoke raft joystick.

**Route:** a gently descending bank reveals both immense king monuments across a widening canyon before the vehicle reaches its personal launch ramp. Use a visible ramp, boarding seam and personal raft. A short safe entry zone allows the steering/traction transition, then natural downstream curves and a small number of widely spaced emergent stones create line choices. Alternate simple water flow around the stones and two or three visually different patches of ripples/whitewater, with the best monument sightline deliberately lying along a valid racing route. The raft should still be easy to steer. After the monumental pass, the channel bends progressively towards the downstream opposite bank. Bring the receiving ramp clearly into the forward view, allow a gentle automatic alignment only during the short boarding/docking seam, then restore normal land handling before the next turn. Climb on a road that affords another angle of the statues if practical.

**Short action plan for the river itself (nominal ~8 seconds; not hard-coded):**
| Relative window | What the player sees and does |
|---|---|
| 0–1 s | Roll from ramp onto personal raft; feel current pick up. Clear forward water line and both distant kings; steering remains meaningful. |
| 1–3 s | First rock split. Choose the near or far stream lane, avoid a visible rounded boulder and follow a short patch of foam along either viable line. |
| 3–5 s | First monument base and raised arm loom. Steer with the river curve; use a clear, sweeping water corridor to appreciate scale. No difficult obstacle right at the hero reveal. |
| 5–7 s | Second rock/whitewater section; choose a line while both monuments or successive opposing forms remain distinct. Another raft in view is welcome but not required. |
| 7–8+ s | River widens into a calmer receiving bank. Dock ramp visible well before it arrives; align/release smoothly and regain land controls. Continue racing uphill. |

**Handling and fairness:** preserve familiar steering mappings and safe sensitivity across beginner, intermediate, advanced/expert and manual acceleration where relevant. Currents should be predictable and visible from ripples, flow direction and rock-shaped gaps, not random drift; use modest grip/acceleration adjustments only if necessary and explain them implicitly through feel/wake. Active line choice can change race gaps legitimately: a driver following a better line can gain time, and striking a rock may result in a mild, recoverable loss, under the same published rules for human and AI racers. This supersedes the former fixed transit time requirement specifically for the active portion of Argonath; the old no-position-loss promise was about *cinematic or arbitrary* delays, not earned racing differences. No punitive forced spin, involuntary long stop, reset to the other bank, hidden unfair current effect, network-order-dependent raft launch or ship collision. If a contact/slowdown is introduced, it must be predictable, gentle, consistent and testable; start with steering around clearly readable obstacles before adding any hazard penalties.

**Water as track, not a shared object:** each car has its own personal raft presentation with no shared departure queue or boarding capacity. Treat river position/checkpoint order as continuous with land, with identical course, inputs and timing rules for all. A fixed-duration seam or alignment, if necessary, should be short and identical, not a means of taking control across the entire reach. AI also steers around obstacles; the other racers are genuinely connected to the same route, not scripted actors. Keep normal race clock, result order, recovery/reconnect and replay coherent. Obstacle shapes, gaps and collision margins must be identical for all. Validate raft-to-road transition at slow/fast boarding, both edges of approach and differing vehicle sizes. The design can use existing road dynamics on a continuous river-shaped driveable representation beneath the float visuals rather than a new physically unstable floating-body system; this is the preferred low-risk prototype route if it provides the intended feel.

**Art, camera and animation:** waterline close to the wooden deck, convincing broken reflections, coherent downstream wake, restrained foam around visible stones and separate foam patches along current. Road-like guidance comes from riverbanks, rock spacing, gentle whitewater streamlines, water colour/depth gradient and the natural downstream vanishing point; avoid painted road lanes, floating arrows, excessive obstacles, or scenery which looks like driving on wet asphalt. Keep the kart wheels and deck visible. Frame the first statue against cliffs and sky, then reveal the opposing figure as the raft flows between the masses. Vary the foreground waterfall, reeds, cliffs, mist and shapes of scattered rocks without covering the king silhouettes. Use monumental original sculpture, with raised arms and weathering, not film-specific replica assets. The camera follows the player's heading and incline, with gentle smoothing only. Separate the safest open appreciation moment from the greater obstacle density, so looking at the monuments does not disadvantage a driver. The arrival/docking sound changes from loud rushing current to gentle water and wood/tyres on the bank; no cloned film score.

**Acceptance and fallback:** the first moving prototype must make the raft respond recognisably to steering; play an avoid-the-rock line at three pace/control settings, show an alternate equally viable line, and verify successful return to land with no waiting or geometry mismatch. Time actual visible monuments and active travel; 5–10 seconds is a target, not a forced finish timer. Show two racers entering apart and racing under the same rules; confirm earned differences arise from actual control, never the launch animation or arbitrary current. Capture both king monuments in the real landscape camera, boarding, two meaningful steering opportunities, a calm shared panorama and docking. A purely passive 2-second transit is not an acceptable final interpretation. If buoyancy physics is unreliable, retain active steerable river-road proxy under the visible wooden platform; only use a fixed gentle guided transfer temporarily for testing and mark it as incomplete.

### Fifteen selected crossover locations (full 39-stage journey)

Aim for fifteen grade-separated route encounters in fifteen named stages as the **first design target**, with 12–15 technically viable final encounters if genuine terrain/handling constraints require removing one or more. Count the encounter once where the later route crosses an earlier route in the same horizontal area; a normal bridge over water alone does not count. Multiple distinct city streets crossing at valid heights are optional additions, not artificial inflation of this total. The other racers are naturally visible when progress gaps align. Do not add loops to Pelennor at the expense of cavalry or to the Anduin at the expense of its active river route. The first crossing specification for each below is the preferred type; alternate types are contingency designs. Three underpasses, nine supported bridge/ramp crossings, and three short-jump candidates (supported deck fallback) provide variation without three separate incompatible physics systems.

| # | Stage | Preferred design | Crossing and purpose |
|---:|---|---|---|
| 1 | 01 Hobbiton | Underpass X-U | Loop toward Bag End, earlier road runs over the carved Hill; later route descends into the furnished hobbit home and exits toward party. |
| 2 | 04 Tom Bombadil | Rustic timber or small stone bridge X-B | Earlier stream bank approach remains below; turn around cottage garden, take the higher crossing on the way out after the greeting. |
| 3 | 05 Barrow-downs | Earth/stone underpass X-U | Drive around burial mound on the upper track; descend around it and pass through a rock-lined passage beneath prior alignment, adjacent to open rescue site, then emerge. |
| 4 | 07 Weathertop | Brief hop X-J candidate | Circle up the ruin, see the attack and rescue on safe terrace; cross earlier approach on a raised stone span/short hop **after** the story, with solid stone bridge fallback. |
| 5 | 10 Rivendell | Elegant stone/wood overpass X-B | Valley approach below; orbit council court and leave via supported gallery spanning earlier lower route. |
| 6 | 13 Moria (flagship cluster spans 12–14) | Supported multi-level spans X-B/X-U | V1.4: lower hall route, ascending gallery over earlier hall, connected tunnels and further upper/lower race bridge viewpoints around separate Balrog arena. Moving racers seen below through wide openings; theatrical bridge in 14 remains separate. |
| 7 | 20 Edoras | Timber hill-town bridge X-B | Lower market lane, climb through hill town and cross above earlier road toward Golden Hall, with clear craftsmanship. |
| 8 | 21 Helm's Deep | Short-hop X-J candidate | From lower gate and siege-view road climb rampart, cross lower approach before supported/controlled descent toward caves; fallback continuous stone span with same view. |
| 9 | 22 Isengard | Short-hop X-J candidate | Mandatory full Orthanc orbit and Ent attacks; rise over early radial entrance road and land on the onward route, fallback bridge. |
| 10 | 24 Black Gate | Fortification overpass X-B | Enter an original race-only outer barbican, curve to raised outlook/stone bridge over earlier approach, then go toward alternate path; travellers do not enter the actual main gate. |
| 11 | 27 Minas Tirith | Supported tier-to-tier bridge X-B | Real seven-level elevation; upper district road crosses lower street, later Citadel descent provides skyline/traffic perspective. |
| 12 | 28 Osgiliath | Intact stone overpass X-B | Riverbank street below; climb through ruined masonry to a supported connector over the earlier street, separated from scenic rubble or dangerous gaps. |
| 13 | 30 Minas Morgul | Cliff-supported overpass X-B | Lower fortress causeway, then climb alongside Gollum's ledge and cross above approach before the pass. |
| 14 | 31 Cirith Ungol / Shelob | Mountain underpass X-U | Drive the outer rising ridge first, curl down the other side, see earlier road overhead as the actual lair entrance leads underneath it; action inside, onward exit separate. |
| 15 | 33 Mount Doom | Spiral supported crossing X-B / X-S | Spiral the volcano's flank, cross over a lower lap of the climb on integrated stone/rock support, then enter fissure cavern and escape. |

Do not count Argonath, Brandywine or Ford as grade-separated road encounters merely because they cross water. User's suggestion of racers jumping overhead or passing under is now intentional in each of the fifteen route plans; the encounter must remain satisfying solo as well. Earlier additional suggestions at Caradhras, Fangorn, return valley and similar locations are parked as **reserves**, not included in the fifteen. A target of 15 is the design direction, not a promise that every structure is feasible in the current engine. Select final cross-sections, support clearance, checkpoint ordering, grade, curvature and landing dimensions from real handling tests. If a short hop fails, replace it by the supported bridge at the same encounter (rather than deleting a whole circle); if no grade separation is feasible, retain the story orbit and document why the count differs. If different vehicle envelopes require a common bridge fallback, use the same race layout for all.

### Natural ramp assistance and visual cues

Tim wants speed-ups to be unobtrusive and consistent with scenery. Treat these as **local, modest, predictable ramp-entry drive assistance**, not bright blue boost pads or broad arcade power-ups. First attempt natural momentum with the downhill approach, banking and surface continuity; the game should not artificially add speed at every bridge. For the three X-J candidates, test the existing speed range, slow manual acceleration, entry turning, maximum fast approach and recovery. If the chosen small hop needs help, a subtle full-width support zone before launch may provide a gentle bump toward a tested safe take-off envelope without an abrupt jump in velocity, steering change, or dramatic screen effect. Actual strength, length and speed limits are engine decisions based on results; do not prescribe invented physics numbers. Give a smooth transition out on or before the landing. If it cannot guarantee both slow and fast landings, use the continuous bridge fallback; do not use exaggerated launch speed to solve undersized geometry.

The cue need not be a painted marker or overt instruction. Interpret it as a locally smoother, straighter stretch of compact earth, worn paving, timber boarding, pale gravel or natural downhill approach that gives the driver a sense of momentum. Optional subtle tyre/wind/engine response is enough, if needed. No glowing arrows, pulsing blue lane, speed rings, collectible turbo, forced zoom/blur or conspicuous text. Keep the intention fair: all legal racing lines and all racers crossing the same ramp support zone receive the same behaviour; do not hide a secret narrow “magic” optimal racing line or grant catch-up assistance based on position. The player may not consciously notice it, but the approach and landing must be intelligible. Any ordinary gains caused by skill and chosen racing line remain earned. Boost does not automatically apply to every supported bridge or water transfer; only test it where the route requires it.

**Prototype sequence:** active river corridor (16), full orbit and bridge/short-hop alternative (22), Bag End underpass (01), mountain ridge-to-lair underpass (31), rampart height transition (21), then expand the proven system to the fifteen targets. In each crossing clip demonstrate an upper/lower pair of racers at coinciding horizontal position, correct distinct progress and no contact, visible fair approach/exit, actual story view and replay/respawn behaviour. In solo play the focal action and landscape must still work with no other racer in sight. No code or tested dimensions are supplied by this creative revision.

## V1.4 — Moria flagship sequence: doors, dwarven halls, tomb and Balrog

**Tim's updated direction (20 December 2026):** make Moria one of the most memorable and technically inventive stretches of the entire race. Keep the existing chapter IDs 12 (West-gate), 13 (Moria) and 14 (Khazad-dûm/Balrog), but direct them as one connected subterranean world. Weave through multiple genuine tunnels, balconies and bridges, returning repeatedly to views of the same enormous underground volume at new heights. A racer on an earlier lower bridge or later upper span may be visible in the same scene. The Balrog is a headline original hero creature requiring a bespoke concept, animation, lighting and multi-angle performance, not a small stationary background prop. This brief supersedes earlier short single-view Moria/Balrog staging and general optional-only bridge descriptions. It is design, not implemented or playtested geometry.

### Story fidelity and staging priorities

- **12: door and discovery.** The Doors of Durin are the West-gate. The group studies the inscription and Gandalf understands that the word *mellon* means friend; his gesture/realisation leads to the door opening. Convey the puzzle through visible behaviour and luminous stone detail without stopping the race to solve it. Keep the Watcher in the Water, the rush into the entrance and the dark passage ahead. The gate is actually traversed by the car.
- **13: Dwarrowdelf and the tomb.** Give the first enormous pillar hall a genuine reveal. Show the buried history of Moria, then discovery of **Balin's tomb** in the Chamber of Mazarbul (not Durin's tomb; Durin lends his name to the doors). A single beam of light picks out the tomb, the dwarf grieves, the group investigates records, distant approaching Orcs become a clear threat and attack. A large cave-troll appears and defenders protect one another; the company escapes the chamber. Use the film-inspired troll encounter as an acknowledged condensed literary/film interpretation rather than inventing a separate chapter.
- **14: bridge of Khazad-dûm.** The Balrog approaches from depth, Gandalf interposes himself, the confrontation escalates across successive viewpoints, the decorative story bridge breaks, and the company escapes after Gandalf's loss is apparent. Use suspenseful non-graphic silhouette storytelling. The race is never on the story span that breaks. Multiple views are a creative spatial compression of the confrontation, not a claim that the original canonical bridge encounter lasted the same number of seconds.
- Source check: [Doors of Durin](https://tolkiengateway.net/wiki/Doors_of_Durin), [Balin's Tomb](https://tolkiengateway.net/wiki/Tomb_of_Balin), [Chamber of Mazarbul](https://tolkiengateway.net/wiki/Chamber_of_Mazarbul). The film reference and production galleries below are for viewing and research, not copying models or performances.

### One underground racetrack, several genuinely different levels

**Route concept:** keep the car's focus through a continuous forward follow camera but make the architecture itself feel immense; no flat network of passages connecting separate boxes. Share one visual great hall, one defined burial chamber and one separate deep Balrog arena. Tunnels and bridge paths are connected by ramps, galleries and curves engineered within one coherent world. The road forms a braided, stacked course in plan, while remaining a single unambiguous sequence in travel. A bridge can run across the same horizontal position as an earlier tunnel or balcony; clearance and race order remain independent. Aim for three or four compelling underground upper/lower overlap views across the connected chapters, instead of only one provisional crossing in stage 13. Treat Moria as a flagship crossover **cluster** within the fifteen selected stage locations; its extra crossings add real play depth without falsely increasing the count of fifteen different destination stages. Confirm exact count and feasibility in a greybox.

```text
WEST-GATE → passage → FIRST HALL REVEAL
                         │
                         ▼
LOWER GALLERY ── supported lower bridge ── through-rock tunnel
                                                   │
                                           rising curved ramp
                                                   ▼
UPPER GALLERY ── bridge over lower route ── tomb chamber loop
                                                   │
                              escape tunnel → chasm reveal
                                                   ▼
FIGHT VIEW A  → curved rock balcony → short internal tunnel
                                                   │
                                             lower opening
                                                   ▼
FIGHT VIEW B  → stable race bridge over earlier corridor
                                                   │
                                       offset tunnel/switchback
                                                   ▼
FIGHT VIEW C  → climb / stable upper escape span → daylight

Story-only narrow bridge and Gandalf/Balrog arena lie beside
and across the viewpoints, not in the actual racing lane.
```

**Representative cross-section (not final dimensions):**
```text
       cavern roof, deep shadows and columns
  upper road  ==================  viewing balcony
                  ↑ visible gap
   middle road       ================== bridge
                   ↓ safe clearance
  lower road  ==================  earlier gallery
            permanent pillars / rock supports
  deep gorge        ~ glow / smoke below ~
```

Use real supporting masonry and rock, not magically floating ramps. Model the rooms with sufficient camera height, bridge rails and clear turning radius. Between tunnel portals there should be visible geometry explaining where the vehicle has emerged and which way it is travelling. Make the lower bridge distinct from upper gallery (e.g. pale ash-dusted stone paving on lower path, carved balustrade and warm practical lights on upper), yet recognisable as the same dwarven construction. A racer crossing beneath is extra fun and must never be required to understand the plot. Moria is not an ideal place for a blind dramatic airborne launch; favour smooth bridges, banked gallery ramps and real tunnels where a player can enjoy other racer crossings without losing steering.

**Build priority:** first create a route-only moving blockout with placeholder shapes at all three levels. Prove that repeated views of the same volume are recognisable, that the route crosses in plan at different heights, and that it cannot accidentally skip or reset progress. Then add the story chamber and separate fight arena. If a two-dimensional track system currently cannot represent stacked geometry, call out the blocker to the engineering workstream before authoring elaborate scene assets; supported clearances and route matching must first work. Do not substitute multiple flat road intersections with painted bridges.

### Full Moria sequence pacing (V1.5 decision; nominal, not forced)

| Chapter | Proposed duration at reference speed | Story/race rhythm |
|---|---:|---|
| 12 · Doors of Durin | 12 s | Lake discovery, word/door opening, Watcher reveal, real entry. |
| 13 · Dwarrowdelf and tomb | 18 s | First chamber reveal, lower/upper path crossings, tomb discovery, Orc/troll action and retreat. |
| 14 · Khazad-dûm | 22 s | Approach and three distinct angles of one confrontation; short tunnels between looks; collapse, loss, escape. |
| **Connected Moria target** | **52 s** | V1.5 lower-end allocation, not measured gameplay and not a required race slowdown. |

For the Gandalf–Balrog interaction aim for roughly **10–15 seconds of cumulative useful visible action** across three or more views, with short hidden tunnel intervals between them. The overall continuous fight may last longer than the visible time because of those intervals. Test at normal and fastest supported speeds; use efficient blocking and redistribute road distance within the 52s Moria allocation if viewers only get a 1–2 second glimpse. Do not silently extend the entire underground sequence. Do not achieve the duration by forcing cars into a cutscene or freezing steering. If crossing geometry distracts the driver at an action beat, move the crossing to the consequence or transition, not beneath an attack. Full-route pacing and leaderboard/version effects will need engineering review; prior nominal duration totals are not updated or claimed as live timings.

### Cinematography: three connected views of one confrontation

Create a single shared creative performance **with a beginning, middle and end**. The Balrog and Gandalf inhabit one stable, identifiable arena spanning a high narrow theatrical stone bridge and a dramatic deep chasm, with the race corridor winding separately around its perimeter. Each camera reveal shows the same structure and original characters from a new height. The main action is stationed forward-oblique, so turning the driving camera away from the road is unnecessary. A sustained shot strip is a first-class engineering deliverable.

| View | Player route & natural camera | Action the driver sees | Proposed visibility |
|---|---|---|---:|
| Setup | Shadowed approach and rising rock mouth; front-oriented view of chasm | Orange-grey glow grows, huge figure strides or lumbers out of depth; smaller travellers retreat and wizard moves between them and threat. | 2–3 s |
| A · first balcony | Near-midground three-quarter arena view from curved upper-ish shelf; chasm beyond | Creature advances purposefully, silhouette opens, wizard sets his stance and raises staff. Contrast their sizes clearly before any bright effects. | 3–4 s |
| Tunnel A | Short rock passage, still hear the dramatic cue; camera follows road | Battle advances while hidden; do not teleport or reset on exit, keep audio reverberation and fire bounce suggesting same location. | ~1–2 s transition |
| B · middle bridge | Safe racing bridge or lower shelf across a different span, forward-oblique view through a clear gap | Creature leans in, makes a broad sweeping fiery motion across **its own** scenic envelope, wizard counters with clear staff gesture and small cool-white light. Body and limb motions register as anticipation → clash → recoil, not constant particle flicker. | 4–5 s |
| Tunnel B | Ordered curving tunnel/switchback gains height, glimpse earlier road when exiting | Rising rumble and light change; fight remains in progress with no duplicate actor. | ~1–2 s transition |
| C · final balcony | Stable upper exit span frames story bridge and depth below; exit directs forward | Wizard stands as threat presses forward, theatrical bridge segment gives way into chasm. Creature drops and wizard is drawn toward the brink/loss implied by disappearing silhouette; companions recoil/escape. Hold the empty span/retreat consequence in the natural view before daylight. | 3–5 s |
| Resolution | Clear upward route towards east exit | Chasm sound recedes, surviving figures move away, cold dark mine gives way to daylight. | 2–3 s |

All listed intervals are shot/blocking hypotheses rather than script timestamps or forced velocities. The three key views A/B/C total about ten to fourteen seconds of useful visibility if the prototype can deliver them; setup and resolution are additional support. It is preferable to see several real, comprehensible motions than watch one still pose for fifteen seconds. In the second view, the fight is visibly further along than when entered; if a view reappears after tunnel, the world pose should progress rather than replay the identical onset. The scene must remain understandable to a first-time player regardless of prior knowledge of film or book.

### Balrog hero asset — creative brief for an original model

**Visual concept.** Ancient creature of flame and shadow. The player should recognise the literary archetype immediately through its tremendous scale, humanoid monstrous mass, dark heat-scarred body, blazing contours and primal threat; not through a replica of the film's proprietary model. Aim for a stylised, richly articulated coal-dark rock/soot figure with irregular broad shoulders, distinct head silhouette, heavy long-limbed stance and layered flame/smoke ribbons. Give it an original silhouette study with a different head/horn arrangement, surface patterns, shoulder profile, weapon morphology and shadow shapes; explore several alternatives early. The shadow mass may spread like vast wing-like shapes across the cavern air as it turns, but should not turn into a hovering dragon repeating the firework motion. The authoring team must not trace film screenshots or reuse film/game character meshes, textures or costumes. Use dramatic relative scale, atmosphere, motion and heat as the reference lessons.

**Three originality/scale studies to request (not approved models):**
1. Broad mountainous body, mostly charcoal silhouette with open heat fissures and asymmetrical crest, smoke spreading in abstract fanlike flares; communicates age, weight and power.
2. Taller, leaner shadow-and-ember figure with heavy arm silhouette, irregular mineral armour contours and a low rolling flame mantle; allows readable sweeping motion from multiple angles.
3. Deep rock-shadow mass, prominent original shoulder and head shape, glow concentrated along edges and joints while fuller silhouette remains dark; prioritises legibility on low-end phone graphics. All studies use Gandalf and human-scale retreating travellers as relative size references rather than exact measured cinema proportions.

Select the version with the strongest recognisable silhouette from front, side and three-quarter driver-height views. The giant figure should usually read materially larger than nearby characters and stone bridge, with wizard sufficiently large in foreground/midground to perceive a staff movement and recoil. A proposed blockout test might begin with creature occupying roughly one-quarter to one-half of useful scene height at primary view B, wizard about 8–12% where feasible; actual phone framing takes precedence. Don't enlarge the figure so much that its arms/face disappear above screen or that steering road and wizard cannot be seen together. No face closeup is required; choose a clear outline and weight.

**Surface/material direction.** Build dark stone-like masses layered with scorched matte or semi-matte textures, warm emissive seams concentrated sparingly around moving joints, chest and face, flame volumes/strips that flow upward and trail behind movement, and darker smoke lobes with clear gaps. Use a bounded bright-core layer and translucent warm outer glow so creature anatomy survives even without complex effects. Avoid huge flat orange glowing surfaces (will read as fireball rather than a being), identical lava cracks repeated everywhere, flames covering both figures, opaque smoke swallowing the road, or strobing effects. Keep the surrounding stone mostly cool greys and brown-black, with warmed faces near the creature's moving flame light. Gandalf's cool-white contrast and known grey silhouette anchor the eye. The cavern itself tells scale through deep negative space, large spanning structures, distant pillar outlines and particles falling into the abyss. Test low settings with reduced flame/shadow cost and use original art, not extracted or traced texture images.

**Movement and body mechanics.** A towering adversary must feel heavy: an anticipatory weight shift, planted step, shoulders rolling, arms following intent, a slower mass settle. Animate hips, torso, head, arms and shadow/fire trailing coherently; use different silhouette and tempo from Ents and troll. Plan a single original broad fiery sweep, body recoil/advance in response to wizard's defensive gesture, a weight-bearing reach or step on the *theatrical* span, then a coherent descent/disappearing silhouette when that fictional bridge breaks. Avoid treadmill feet, rigid model sliding across surface, random independent wing flaps, constant idle flame animation passed off as combat, or repeated identical attack every time a tunnel reopens. Gandalf has a clear original pose: walks purposefully into the space between threat and travellers, braces, raises staff, reacts to the threatening movement, defends and is lost; the same wizard design as previously seen with cart and Doors of Durin. The original spell/light is a concentrated restrained motion, not a full-frame flash. Family-friendly conflict; no gore or graphic fall closeup, no copied film dialogue, actor likeness or exact shot reproduction.

**Fight stage geometry.** Draw the decorative span, performer anchors, creature footprint and broad movement envelope, wand/staff gesture envelope, safe route bridge/rail, camera sightline at A/B/C, and fall/recession space beneath. Keep all dramatic fracture/debris effects in a separate scenic plane that does not collide with racers. Preserve the stable race spans even after the visible story bridge collapses. The wizard and creature must not appear to teleport between separate nearby chambers; choose one recognisable column, chasm mouth, span and landing as spatial anchors visible from different directions. The tunnels between views are the player's displacement, not a reset of the action scene.

**Lighting and sound choreography.** First glow precedes the creature; use dynamic warm bounce on nearby rock shapes and slower original low roar/rumble for anticipation. Keep a distinct readable wizard cool glow and quiet contrast in the first stance. During the clash, a short concentrated light exchange and a heavy impact sound support the body reaction; no monotone repeated beeping, borrowed music or exact sound effects. Tunnel portions muffle/reverberate the ongoing sound; upon emergence the sound opens again with a demonstrably changed phase of the confrontation. At the collapse, emphasize stone strain and distant rumble, then reduce pressure to quiet wind and escape to daylight. User's wider feedback on engine and artificial music: prefer scene-appropriate environmental sound, no looped synthetic 'boop' cues, no engine volume/spatial changes that remove gameplay feedback. Avoid aggressive continuous camera shake or sound peaks; audio enhances but does not replace visual clarity.

### Multiplayer continuity and activation

The actual race has one unbroken progress sequence through all bridges, tunnels and ramps. Scenic fight is non-colliding; different arrival times can have staged local visual progression where architecture hides the reset, while the real world road remains persistent and all vehicles share the same progress definition. Do not have the leader consume one global one-time animation before trailing racers see it. Also do not trigger the same initial animation at each of A/B/C for the same driver. Design the battle as a coherent per-journey sequence based on the driver's progress through the three observation windows, with animation phase updated across tunnel transitions. Actual implementation choices (local cosmetic state, render strategy, interpolation) belong to the engineering team; the output requirement is credible continuity for a fast, slow, trailing or replaying driver. If another racer is visible in the arena, keep them moving on their own legitimate race path, not acting in the fight. The temporary scenic collapse cannot cause a lower or upper road to disappear. No rank delta from cinematics; true steering differences decide position. Repeat and recovery testing must include different bridges occupying the same top-down coordinates and a player rejoining after recovery, so wrong-layer snap or skipped chapters cannot occur.

### Reference collection — watch/look, do not import into game

**Film references (external viewing links to published clips and still illustration):**
| ID | Reference | What to study |
|---|---|---|
| M01 | [HBO Max — Gandalf confronts the Balrog](https://www.youtube.com/watch?v=1tNWTJxLMXs) | Relative scale, contrast of shadow and flame, escalating tension, visual clarity of wizard versus large opponent. |
| M02 | [Movieclips — Fellowship bridge scene](https://www.youtube.com/watch?v=3bReJswiMGM) | Dramatic beginning/middle/end and loss, how lit silhouettes remain distinct against cavern darkness. |
| M03 | [GamesRadar+ — film moments article (includes the bridge still)](https://www.gamesradar.com/entertainment/movies/the-32-greatest-lord-of-the-rings-movie-moments/) · [Published still link](https://cdn.mos.cms.futurecdn.net/88cWfXmUWKJLvwjSTmbnPS.png) | Reference photograph/still for macro-scale and scene contrast only; page is external and still may be updated or moved. |
| M04 | [JoBlo published cave-troll scene clip](https://www.youtube.com/watch?v=QAxC0pbsj40) | How the tomb becomes a focal stage and the difference in mass between smaller figures and cave-troll. Cast/shot design not to be copied. |
| M05 | [Wētā Workshop — Balrog demon of shadow and flame gallery](https://www.wetanz.com/us/the-balrog-demon-of-shadow-and-flame) | Study general mass, depth, soot/flame contrast and scale; the product gallery is not a production asset catalogue. |
| M06 | [Wētā Workshop — Balrog bust gallery](https://www.wetanz.com/au/artists/jamie-beswarick/balrog-bust) | How a combination of dark material and luminous edges can read with and without illumination; request distinct original head silhouette. |
| M07 | [Wētā Workshop — classic Balrog gallery](https://www.wetanz.com/uk/artists/victor-gully/the-balrog) | Multiple views for understanding sculpture volume, not for matching the commercial sculpt. |
| M08 | [Existing R08 rock-cut columnar architecture material reference](https://commons.wikimedia.org/wiki/File:Pillars_of_the_great_Chaitya_cave_at_Karli.jpg) and [R13 basalt/lava reference](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg) | Stone forms, surface wear and volcanic texture as inspiration for original environment. |

These are curated links to external film/art/reference galleries and one published still, not downloaded screenshots or embedded game textures. Rights remain with respective publishers/rightsholders. Use them only for broad creative understanding, not directly copying character appearance, costumes, shot compositions, models, music, voice, designed architecture or level layouts. Build original silhouette/pose and environment concept sheets from the literary descriptions and our bespoke track; do not rehost copyrighted frames or incorporate them into the game. Existing real-world reference board remains a separate library of materials. Archive link availability/credits if the team references them; no new image asset has been commissioned or generated by this document.

### Moria production package and sign-off

Prototype in this order: (1) multilayer greybox and three genuine views with clear race gates, (2) 2–3 silhouette concepts for hero creature beside wizard and bridge, (3) low-detail pose and camera performance animatic through all three views, (4) stage12 actual gate opening and Watcher, stage13 tomb/Orc/troll performance, (5) integrated lighting, animation and sound, (6) real phone playtest. Establish that a new player can identify the door opening, tomb discovery, threatening army, massive troll, escalating Balrog battle and loss without reading external captions. All three chapter identities and race timing order remain intact; the Moria cluster has additional crossings inside the existing fifteen-target map, no renumbering.

Request these deliverables before detailed coding/art: top-down route diagram plus longitudinal/elevation cross-section with independent route layers, three camera cones over same arena, actor/bridge movement envelope, landmark sketches marking upper/lower spans, test footage with HUD and steering active, 3-view original creature model sheet (front/side/three-quarter), lighting-on/off material study, six to eight original animation key poses and motion-video pass, separate decorative fracture effect, actual phone reference-speed and fastest runs, and multiplayer run showing vehicles above/below without rank/progress discontinuity. Use status proposed → greybox → moving action approved → art pass → implemented → playtested; do not mark final until Tim sees continuous gameplay.

**Reject the build if:** Moria is flat or repetitive with bridges that are decorative rather than traversed; the gate doesn't open visibly before proper passage; tomb is missed or mislabeled; Orcs/troll are static indistinct sprites; the Balrog appears only as a distant orange glow, copied cinema model, idle giant or duplicated character each time; wizard has no readable defence or reaction; only one angle shows the battle; fight order visibly resets on tunnel exit; dramatic collapse breaks the real race path; camera loses road, geometry or actor behind columns; no competing car can be genuinely visible at stacked levels; fast drivers miss the key action; visible timing/rank changes are caused by scenic animation. The playable approach should preserve the original project controls, fairness and device comfort. If something cannot fit, revise the route/clearance and shot windows before cutting the storytelling.


## V1.5 — lap pacing target and Moria budget

**Tim's decision:** a full lap or one-way story race should take roughly **5–10 minutes**, not 20 minutes. Moria is important, but adopt the lower end of the former 52–72s exploratory range: **52 seconds nominal total** for stages 12–14. Do not extrapolate a flagship scene's length across every landmark. All targets refer to a representative continuous drive, not mandatory timers, stops, speed restrictions or race results.

| Route / budget | Nominal allocation |
|---|---:|
| Outbound one-way, stages 01–33 | 447s (7m27s) |
| Epilogue, stages 34–39 | 67s (1m07s) |
| **Full route, stages 01–39** | **514s (8m34s)** |
| Maximum intended reference drive (full route) | 600s (10m00s) |
| Headroom from nominal to upper target | 86s; not an entitlement to extend stages |

These estimates are the arithmetic sum of the lower endpoints of the existing stage-register design ranges, including the active river and Moria revisions. The stage register now lists these lower-end nominal targets individually. These are design allocations, not measured track times. A fast player may be nearer five minutes, a reference player nearer eight to nine, and actual times vary with mode, route length, driving and race conditions; verify in real-device playtests rather than promise exact lap time. Prior chapter-card upper-end estimates are historical/illustrative options, not current budgets. If crossover or combat blocks require extra distance, first reclaim empty straights, excessive transitions or redundant geometry elsewhere; use the 86-second headroom sparingly only when substantially improving narrative legibility. If a cumulative reference test exceeds ten minutes, shorten dead travel and review spacing while preserving all 39 landmarks, mandatory traversals, 15 proposed crossing encounters and story action. Avoid cutting the actual narrative or adding speed boosts simply to meet a timing number.

Moria allocation: Doors of Durin **12s**, Dwarrowdelf and Balin's Tomb **18s**, Gandalf–Balrog and escape **22s**. The three-view fight remains a priority, with roughly 10–15s cumulative visible action (aim nearer 10–12 if necessary within the 22s chapter); tunnels are brief and used for changing perspective. Shorten low-interest approach, transition and aftermath distance; no full minute-and-a-half underground. If the 52s target demonstrably hides a required action, rework blocking before proposing additional time. Any material extension of the chapter or revised overall target needs Tim's review, not automatic expansion.

## Stage register
Status of every card: **design proposed; baseline location is in existing coded route; individual visuals and actions must be tested or created**.

| Stage | Existing chapter | V1.5 nominal time | Hero sequence |
|---:|---|---:|---|
| [01](#stage-01-hobbiton) | Hobbiton · The Shire | 18 s | Wizard/cart; Bag End underpass interior; party; dragon flight; Bilbo vanishes |
| [02](#stage-02-ferry) | Brandywine River | 10 s | Ferry pursuit and escape |
| [03](#stage-03-oldforest) | The Old Forest | 12 s | Willow traps and rescue |
| [04](#stage-04-bombadil) | Tom Bombadil’s house | 12 s | Tom and Goldberry garden orbit / hairpin welcome |
| [05](#stage-05-barrows) | Barrow-downs | 12 s | Barrow-wight and rescue |
| [06](#stage-06-bree) | Bree · The Prancing Pony | 13 s | Through inn court; Strider |
| [07](#stage-07-weathertop) | Weathertop | 10 s | Frodo wounded; Strider intervenes |
| [08](#stage-08-trolls) | Trollshaws | 9 s | Three stone trolls |
| [09](#stage-09-ford) | Ford of Bruinen | 15 s | Riders swept away by flood |
| [10](#stage-10-rivendell) | Rivendell | 18 s | Council circuit and waterfall |
| [11](#stage-11-caradhras) | Caradhras | 12 s | Snowstorm and retreat |
| [12](#stage-12-westgate) | Doors of Durin | 12 s | Mellon door opening; Watcher; true entry portal |
| [13](#stage-13-moria) | Moria · Dwarrowdelf | 18 s | Multi-level bridges/tunnels; Balin's tomb, Orcs and cave-troll |
| [14](#stage-14-balrog) | Bridge of Khazad-dûm | 22 s | Sustained Balrog–Gandalf confrontation from three views, bridge collapse and escape |
| [15](#stage-15-lorien) | Lothlórien | 11 s | Phial setup |
| [16](#stage-16-argonath) | Anduin · Argonath | 18 s | Active 5–10 s personal raft racing between kings; rocks, whitewater, dock |
| [17](#stage-17-amonhen) | Amon Hen | 11 s | Boromir’s defence, separation |
| [18](#stage-18-emyn) | Emyn Muil | 9 s | Gollum encounter |
| [19](#stage-19-fangorn) | Fangorn Forest | 12 s | Treebeard and Ent gathering |
| [20](#stage-20-edoras) | Rohan · Edoras | 13 s | Restoration and Golden Hall |
| [21](#stage-21-helmsdeep) | Helm’s Deep | 16 s | Fortress defended; wall-top circuit, crossover and caves |
| [22](#stage-22-isengard) | Isengard | 14 s | Full Orthanc orbit, upper/lower crossing, Ent attacks and flood |
| [23](#stage-23-marsh) | Dead Marshes | 11 s | Gollum leads; spectral marsh |
| [24](#stage-24-blackgate) | The Black Gate | 12 s | Gate opens; hidden path |
| [25](#stage-25-ithilien) | Ithilien | 12 s | Waterfall refuge, Faramir and Gollum |
| [26](#stage-26-dead) | Paths of the Dead | 11 s | Oathbreakers gather |
| [27](#stage-27-minas) | Minas Tirith | 20 s | Seven gates, Citadel and White Tree |
| [28](#stage-28-osgiliath) | Osgiliath | 12 s | Ruined river city |
| [29](#stage-29-pelennor) | Pelennor Fields | 16 s | Ride WITH cavalry, huge beasts |
| [30](#stage-30-morgul) | Minas Morgul | 12 s | Army departs; Gollum guides |
| [31](#stage-31-shelob) | Cirith Ungol | 13 s | Sam, phial and Shelob |
| [32](#stage-32-baraddur) | Gorgoroth · Barad-dûr | 14 s | Ash plain, distant tower and volcano |
| [33](#stage-33-doom) | Mount Doom | 17 s | Spiral ascent; Ring falls, eruption and escape |
| [34](#stage-34-eagles) | The Eagles | 10 s | Rescue |
| [35](#stage-35-coronation) | The King returns | 13 s | Coronation |
| [36](#stage-36-returnvalley) | Rivendell revisited | 10 s | Farewell to valley |
| [37](#stage-37-scouring) | The Scouring of the Shire | 12 s | Reclaim Shire |
| [38](#stage-38-havens) | The Grey Havens | 12 s | Ship departs |
| [39](#stage-39-home) | Hobbiton · Home | 10 s | Restored home and finish |

## Stage cards
Each card is independently addressable. For engineering tickets name the stage + sub-beat (e.g. 09.4); final storyboard sign-off requires moving-game footage, not just still images.

### Stage 01 hobbiton
**Hobbiton · The Shire · 18–24 seconds (proposed)**

- **Story:** Shire, Bag End and the birthday celebration; the Ring passes to Frodo. Do not present the birthday and departure as literally the same evening.
- **Scene direction / graphics:** Start at sun-warmed rolling farmland, distant round doors and hedgerows; lived-in gardens, market carts, flower beds. Evening builds gradually at the Party Tree, warm hanging lamps, stalls, tables, dancing guests and a separate speech platform.
- **Road blocking / player viewpoint:** 3-2-1 countdown in countryside; broad bend reveals approaching wizard and cart (not at spawn), then a village loop around the Hill, descend through the widened Bag End underpass beneath the earlier road and emerge into the party field; loop around party field, traverse grass/cobble, bend alongside speech platform; exit via rural lane. Two-lane width at entry/exit, road edge marked by hedges. Slow zone through party by surface and tight geometry, not teleportation.
- **Numbered micro-stories and supporting beats:** 1.1 Gandalf cart approaches in distance; 1.2 village and Bag End; 1.3 party host waves; 1.4 dragon firework streaks INTO frame, banks/swoops overhead, exits head-first in flight direction and bursts beyond field (one continuous 3–4 s arc, tail follows head; no hovering or reversing); 1.5 Bilbo visibly raises ring, slips it on, vanishes with a brief subtle shimmer and guests react; 1.6 depart in quieter later-time light.
- **Audio:** Birdsong, wheels, distant party chatter and original acoustic music, single rocket whoosh and soft sparkle; avoid familiar score.
- **Pass criteria:** Show initial countdown then Gandalf's cart after brief anticipation, not at spawn; dragon flies into and out of framing at speed with believable forward motion; Bilbo's hand-ring-disappearance-guest reaction reads as cause/effect; each hero framed ≥3 s across approach/action/tail; no flash or stolen control.
- **References:** [R01 English cottage materials / domestic scale](https://commons.wikimedia.org/wiki/File:Thatched_cottage,_Stretton_on_Fosse.jpg)
- **V1.1 production blocking — P0 · 01 hobbiton:** Station windows (u=0–1): 0.12–0.30 cart; 0.40–0.62 dragon; 0.70–0.90 ring. Put the cart on a converging verge, not head-on in the lane: approaching profile, wheel motion, wizard turns towards the party. Open the field around an inside bend and launch the dragon diagonally from distant stalls into a rising bank across the driver's view; continuous forward momentum, head leads articulated tail, then a distant bright burst. At the next slow arc place Bilbo on a low, lit, near-side platform; ring-hand rises, vanishes, nearest guests recoil. Keep dragon and ring separated by a road turn so neither draws the eye from the other.
- **Scene-specific review / rejection gate:** No cart at countdown, no dragon hovering/backing away, no disappearing figure obscured by tables. Approve three separate cause-and-effect clips; extend the party loop if all three fail at full speed.

**Director’s treatment — Bag End underpass, cart, birthday and fireworks**

**Route storyboard.** Adopt Tim's grade-separated Hobbiton loop as the preferred new blockout. From an open pasture start, curve past a low ridge with the cart coming along a parallel farm lane, then enter the village along a rising lane bordered by earth-covered round-door homes. A broad loop around the Hill returns above the original approach alignment. Instead of an at-grade crossing, descend into a widened, fictional Bag End passage whose roof carries the earlier road. The kart traverses the dwelling for roughly two seconds of clear interior viewing at reference pace, not a dark loading tunnel. Exit through a garden opening at lower elevation, follow a short lane to the Party Tree, and sweep around two different sides of the field before leaving. This is a compressed scenic route through a recognisable literary home, not a reproduction of a film set. The new routing supersedes the earlier exterior-only Bag End description.

**What the camera sees.** Frame the cart about one quarter of a screen inward from the verge, starting as a small but moving silhouette against the bright hedge, then revealing its wheels, rider, parcels and motion. For Bag End the door must occupy the middle of the forward view; gradually descend so the circular door and thick earth lintel lead the eye inside. In the room use an open, broad passage with warm pools of light: shelves of crockery, coat hooks, a round window, books, wood grain, a fireplace glow and a set table outside the road clearance. Make Bilbo briefly turn from the desk or doorway, without confusing this earlier domestic glimpse with the later party act. The kart sees interior then sunshine from a second distinct threshold; retain visible kart and lane throughout. The connecting over/under crossing is structurally evident from outside; a trailing kart glimpsed on the upper road is a bonus, never needed to tell the story.

**Party shot list.** First reveal the tree, festive lights and crowd gathering. At a separate corner, a launch glow and rising firework lead into the dragon's forward-moving swoop, a shallow bank across open sky and an outward burst. Next bring the speech platform into the forward three-quarter view, with the audience low enough that the figure's raised ring-hand and disappearance can be seen. Guests turn and recoil around the empty platform; retain a clear exit in their direction. Reserve a palette transition from afternoon to early evening at the party and quieter light afterward, not a sudden night switch in the middle of the house.

**Producer's asset and evidence call.** Design the house interior as a deliberately scaled drive-through set: door tunnel, furnished room, opposite exit, roof/terrain cross-section, independent roads and no ceiling camera clipping. The welcoming house and busy party should feel authored rather than procedural. Approve an interior-moving capture as well as all three outdoor micro-stories; record whether the new loop actually provides time to perceive the room. If needed, stretch the chapter rather than reduce interiors to an unlit straight pipe.

**X-U** | **V1.3 crossing lock:** the upper road is the initial Hill loop; the later lower route enters the actual round-door dwelling and emerges through a separate garden opening before the birthday field. Make a clear, visible cross-section above the interior, and use a short approach view to show the upper road or a passing trailing kart. The house interior remains a roughly two-second scenic drive-through, not the river's longer control activity.

### Stage 02 ferry
**Brandywine River · 10–15 seconds (proposed)**

- **Story:** The hobbits evade the pursuing Riders and cross to Buckland; acknowledge the journey via fields and Crickhollow as compressed lead-in.
- **Scene direction / graphics:** Farmland narrows into reed-lined dark river; lantern at timber landing, ferry rope, rippling water, silhouettes on opposite bank.
- **Road blocking / player viewpoint:** S-bend through crops with a first rider reveal; downhill to dock ramp; cross on moving visual ferry decking using canonical centreline with continuous progress. Curved ramp off, sheltered dirt track toward Crickhollow/forest. No shared queue or launch timing.
- **Numbered micro-stories and supporting beats:** 2.1 field escape; 2.2 distant mounted shadows; 2.3 individual ferry/short crossing, riders halt on far bank; 2.4 extract to Buckland, optional farmhouse sign as transition.
- **Audio:** Distant hoofbeats, rope creak, wood rattle, water lapping; intensity subsides after landing.
- **Pass criteria:** Player can see horses while crossing; docking seam smooth at all speeds; ferry cannot be skipped or cause collision/position loss. Farm and Crickhollow are sub-beats to explicitly distinguish from the existing old route.
- **References:** [R01 English cottage materials / domestic scale](https://commons.wikimedia.org/wiki/File:Thatched_cottage,_Stretton_on_Fosse.jpg) · [R07 Danube Iron Gate gorge / reference for river scale](https://commons.wikimedia.org/wiki/File:IronGate.jpg)
- **V1.1 production blocking — P1 · 02 ferry:** Station windows (u=0–1): 0.20–0.45 chase; 0.52–0.85 crossing. Reveal the rider silhouettes above a hedge as the lane descends; align the landing to keep the pursuit in the forward/side quadrant. Once the player reaches the opposite bank, show rider(s) stop abruptly at the distant landing while the ferry rope/wake stretches between shores. Distinguish this short, tense escape from the vast tranquil Argonath raft later.
- **Scene-specific review / rejection gate:** Crossing must not become a loading wait, shared queue or camera cut; the halted pursuit has to be visible before the road curves inland.

**Director’s treatment — a pursuit reaching a boundary**

**Route storyboard.** Begin with crops and hedgerows echoing Hobbiton, but exchange open sunny pastures for increasingly enclosed field lanes. Run the road along a slight descent, with a shallow S-turn revealing approaching mounted figures on a separate distant path. Their path leads towards the ferry landing while ours approaches a safe timber ramp. Give the dock a genuine riverbank edge, supporting piles, mooring posts, ramp joints and visible water flowing past; no abrupt terrain-to-water cut. Use a short individual platform crossing or continuous deck illusion, then climb the opposite bank via a bend with tall grass that closes the old pursuit sightline. The opposite landing is sheltered, with a distant farmhouse hinting at the next journey.

**Camera and action.** At the first hedge gap use a diagonal moving silhouette crossing the distance rather than filling the lane with a hostile horse. At the second gap, the same figure is visibly closer, with hoofbeat rhythm and the dark cloak trailing in its direction of travel. The ferry is revealed in a natural forward frame early enough the driver can anticipate the surface. During transfer keep the old bank in the front-side quadrant: the dark riders reach and stop at the landing while the boat continues away. That widening water gap is the visual resolution. No need to stage an impressive water explosion here; its small, tense movement should be distinct from both the later ford and monumental Argonath.

**Set dressing and sound.** Timber planks with different tones, sturdy rope, reeds, bank mud and ripples around piles; use clear road edge contrast rather than forced lighting arrows. The distant chase sound diminishes gradually as water and creaking timber replace it. A small group of travellers may be glimpsed settling on the far bank, but the focus is escape, not another complex dialogue.

**Production note.** Show a side elevation of boarding and docking, including the transition of the kart's wheels across seams. The driver may steer freely through the approach and exit; any guided drift is brief and identical between racers. Compare two karts entering seconds apart and verify that their spatial/story playback does not depend on a shared ferry asset. When racing an AI car, a striking view of it farther ahead on the opposite bank adds depth without changing physics. A still image of the dock cannot prove this sequence.

### Stage 03 oldforest
**The Old Forest · 12–16 seconds (proposed)**

- **Story:** The travellers become lost among sentient-looking trees; Old Man Willow traps them and a rescue is foreshadowed.
- **Scene direction / graphics:** Deep green canopy, leaning oak trunks, thick roots, mossy pools, spot shafts of light, damp earth; gradually reveal a huge willow distinct from all other trees.
- **Road blocking / player viewpoint:** Descending meander with roots safely beside lane; one broad horseshoe around a riverbank willow at close range, then a curved exit through root arch, maintaining sightlines to original stylised figures.
- **Numbered micro-stories and supporting beats:** 3.1 entry beneath trees; 3.2 disturbing movement in branches; 3.3 hobbits by willow, roots creep theatrically outside road; 3.4 Tom approaches, the tree relaxes; 3.5 warm light beckons.
- **Audio:** Rustling leaves, creak, distant stream, gentle original flute-like cue signalling relief.
- **Pass criteria:** Large willow unmistakable for ≥3 s; wide trunk never blocks roadway; visual recovery clearly leads into next chapter, no player punished for missing cue.
- **References:** [R02 Ancient oak, moss and twisted branches](https://commons.wikimedia.org/wiki/File:Oak_tree_in_Wistman%27s_wood._-_geograph.org.uk_-_567706.jpg)
- **V1.1 production blocking — P1 · 03 oldforest:** Station windows (u=0–1): 0.28–0.73 willow rescue. Use a blind, moss-lined curve opening onto a gnarled tree whose roots curl around two small figures off-track. A bright, animated traveller enters from an adjacent clearing, gestures and roots slowly release; hobbits scramble free. Focus on the silhouette gap opening, not fine facial detail; root tips never enter the drivable lane.
- **Scene-specific review / rejection gate:** Read the trap before the release; no generic static tree plus standing character. Keep the cottage introduction for next chapter.

**Director’s treatment — the forest becomes a character**

**Route storyboard.** The track passes from farmland into an increasingly enclosed woodland. Place the first leaning trunks in staggered depth so the rider sees a clear, twisting dirt path instead of a wall of models. A pair of low root ridges on the shoulders suggests the road is alive; the drivable centre remains stable. A brief darker bend leads into a surprisingly open spot with the old willow on a separate bank or island, viewed obliquely from the track. The track curves gently around the willow's exposed root system, then straightens towards a rising bright clearing. Avoid unnecessary bridge/jump here: the distinctive terrain movement is the forest closing and opening.

**Framing sequence.** The player first sees the tree as an exceptional silhouette: a trunk wider than surrounding trees, low dragging branches, roots like overlapping fingers, a gap between those roots where the captives are visible. Reveal the two smaller figures before any movement; one presses away from a root and the other reaches out. A root slowly flexes and closes slightly, then the bright figure of Tom comes into view from a side clearing and responds. Use a broad animated gesture, then show the root arch rise, a dark gap appear and the hobbits scramble out. Place them above the low undergrowth with a clean colour value behind their outline. As the kart leaves, companions head toward the same brighter clearing.

**Environment direction.** Use ancient mossy trunks, twisted shapes, shelf fungi, leaf litter, damp soil and overhead breaks with angled light. Do not model every tree as a separately detailed character. A few carefully chosen trunk and root variations carry the scene. Shift the overhead light towards cool green without reducing lane visibility, then warm the horizon where Tom arrives. Introduce his distinct colour silhouette and melodic original cue before the cottage stage; this makes the later welcome feel like a continuation, not a chance encounter.

**Producer's test.** Show full-speed capture down the actual forest bend, with the tree's root movement visible through foreground foliage. No branches obscure both the action and the turning road. The rescue is the action; a swaying tree and a static Tom fail. Confirm the same actors and proportions are used in chapter 04 and 05. Set dressing must frame rather than block the group.

### Stage 04 bombadil
**Tom Bombadil’s house · 12–16 seconds (proposed)**

- **Story:** A warm respite by the Withywindle; Tom and Goldberry meet the travellers after the forest.
- **Scene direction / graphics:** Bright sunlit clearing contrasts with forest; cottage with low thatch, garden path, floral clusters, little stone wall and stream. Create Tom/Goldberry as original stylised figures, not adapted film likenesses.
- **Road blocking / player viewpoint:** Entry follows stream; preferred substantial garden orbit with a rustic grade-separated crossing if supported; 155–180° hairpin is the compact fallback (radius for two karts) around central cottage garden. Tom on the inside island close enough to read while player turns; exit past Goldberry, cross shallow brook and rise toward misty hills. No at-grade crossing, disconnected closed lap, or shortcut. A full orbit with different-level crossover is the preferred concept to study.
- **Numbered micro-stories and supporting beats:** 4.1 distant cottage reveal; 4.2 Tom sings/dances/waves in clearing, visually readable approach and apex; 4.3 Goldberry among flowers by water; 4.4 farewell from garden gate, light dims.
- **Audio:** Birds, brook, cheerful original hummed/instrumental cue (no borrowed lyrics), footsteps.
- **Pass criteria:** Required scenic garden orbit (or approved compact hairpin fallback); both figures readable for ≥3 s in landscape viewport; no camera yaw beyond assistance; screen-space target and line-of-sight validated interior/exterior lanes.
- **References:** [R01 English cottage materials / domestic scale](https://commons.wikimedia.org/wiki/File:Thatched_cottage,_Stretton_on_Fosse.jpg) · [R02 Ancient oak, moss and twisted branches](https://commons.wikimedia.org/wiki/File:Oak_tree_in_Wistman%27s_wood._-_geograph.org.uk_-_567706.jpg)
- **V1.1 production blocking — P0 · 04 bombadil:** Station windows (u=0–1): 0.27–0.82 welcome orbit/hairpin. Approach Tom's bright cottage along a stream, then use an inside-island orbit or compact fallback hairpin around a clearing with Tom on a slightly raised, central verge. He steps out, performs a buoyant two-step and sweeping greeting, Goldberry emerges near the cottage and responds, and both remain in front/side view as the player rounds the bend. Stage motion across the clearing rather than tiny idle wave loops.
- **Scene-specific review / rejection gate:** Require the turn for all karts; no collision or clipping; Tom's distinct silhouette reads from both racing lines. The bend must reveal, not hide, the cottage and farewell.

**Director’s treatment — Tom’s cottage as a circular theatre**

**Route storyboard.** The house should be one of the friendliest and closest landmarks of the journey. Enter along the sunlit stream, glimpse the cottage roof and garden through a gap in trees, and approach an open meadow. Preferred design study: a roughly three-quarter to full circle around Tom's garden, then cross the approach by a small rustic bridge or quiet lower garden passage if the geography supports it. Keep the garden path compact enough that Tom stays recognisable. A 155–180-degree hairpin remains the fallback if a whole circle makes the house feel distant or adds unearned duration. The crossing should be natural to the stream valley; do not introduce a conspicuous racing stunt in this peaceful scene. Draw upper and lower roads independently with clear paths to both.

**Driver-eye direction.** The clearing appears in a warm wedge of sunlight. First frame Tom coming out from the cottage, walking with a jaunty bounce toward the open garden; place his bright silhouette against green grass and the shaded wall. As the player curves nearer, he performs a small dance, a full readable sweeping greeting and turns towards the passing travellers. The road wraps around, changing the angle so the player sees Goldberry near the stream and cottage garden, her gesture answering his. A brief second look at Tom as he steps back towards the cottage closes the visit. Never make the player turn their head or rely on a forced sideways camera to see a face.

**Set design and art.** Small stone or plaster cottage, broad low thatch, planted flowers in front of rather than across the lane, little stepping stones along the stream, hanging garden tools, open windows, water sparkles and small birds. Leave a clean low clearing by Tom, with no tall flowers blocking his legs during the dance. Original costume silhouette: contrasting bright travel coat, sturdy boots, broad hat, lively arm movement; Goldberry's light flowing shape complements rather than duplicates him. Warm acoustics and a gentle original tune follow the stream.

**Production and fairness.** Show a route plan contrasting the suggested full circuit/crossing and the existing hairpin. Approve the option that preserves the greeting and farewell visibly, not necessarily the longer one. Stage04 is a calm visual reward: no enormous launch ramp, artificial stop or repetitive cheering loop. If a bridge is used, trailing cars may naturally pass beneath, but the view of Tom is always the priority.

**X-B** | **V1.3 crossing target:** take the lower approach along the brook, sweep around the garden while Tom acts, then climb a short supported stone or timber bridge across the earlier road on the departure. A low parapet gap provides a natural glimpse of lower traffic ahead of the crossing; do not make the bridge obscure Goldberry's farewell. Use the compact orbit/hairpin contingency only if a full circuit cannot retain the welcome and geometry.

### Stage 05 barrows
**Barrow-downs · 12–16 seconds (proposed)**

- **Story:** The travellers become disoriented in fog, encounter Barrow-wights and escape with Tom's help. Distinct book scene before Bree.
- **Scene direction / graphics:** Pale grass, rolling burial mounds, weathered standing stones, low layered fog and blue-grey stone burial chamber with glint of old treasure.
- **Road blocking / player viewpoint:** Broad ridge S-bends revealing mounds; descend through a widened, genuinely enclosed stone entrance and chamber; loop around central burial bier with ghost silhouette beyond barrier and climb through second doorway. Low tunnel retains forward clearance.
- **Numbered micro-stories and supporting beats:** 5.1 eerie mounds; 5.2 enter burial passage; 5.3 ghostly wight rises/recedes outside lane; 5.4 Tom's rescue gesture and warm light; 5.5 reveal open road.
- **Audio:** Whistling wind, stone echo, soft spectral swell, relief birdsong.
- **Pass criteria:** Barrow-wight clearly visible and non-graphic; actual under-mound route, two unambiguous portals, road remains readable in fog; exit shows Bree in distance.
- **References:** [R03 West Kennet burial mound entrance](https://commons.wikimedia.org/wiki/File:West_Kennet_Long_Barrow.jpg)
- **V1.1 production blocking — P1 · 05 barrows:** Station windows (u=0–1): 0.30–0.76 rescue. A pale figure appears in the opening of a stone barrow, with one hobbit crouched and another reaching out. As the driver passes a deliberately exposed apron, Tom's warm presence causes the spectral shape to retreat into the entrance; hobbits get up and move into daylight. Use opposing cold and warm pools of light rather than gore or jump scares.
- **Scene-specific review / rejection gate:** The retreat and rescued figures must be visible; no decorative ghost looping forever or abrupt fade before the approach.

**Director’s treatment — the barrow encirclement**

**Route storyboard.** Leave the cottage across a low rise; light cools, grass becomes pale and isolated earthen mounds punctuate a rolling downs landscape. Set one impressive burial mound as the scene's anchor, with layered stones and a clearly visible entrance. Instead of a straight line past its façade, use a crescent around the mound, sweeping from exposed heath into a stone-lined shallow cutting and back into light. A full circuit is a secondary option: use a slight overpass on an earthen bank or a short entry/exit underpass if the route naturally returns to its approach. The crossing must not reduce the view of the barrow's mouth; no jump in fog or hidden underground junction. Establish the path as an optional scenic-grade study; one crescent with a clear rescue beats a long fog loop.

**Camera and action.** See the mound in silhouette before entering fog; its door cutout should be readable as a real recess rather than a black texture. As the driver rounds the bend, a spectral figure emerges just inside the lit opening; two small travellers are gathered low on the stone apron. Contrast pale mist and dark stones, keep the ghost a translucent but solid silhouette. Tom arrives from the side, his familiar bright outfit immediately identifiable. Show a deliberate gesture, the spectre shrinking away into the opening and the hobbits rising and stepping into a patch of daylight. The exit rises over the landscape from which the next town becomes a welcome distant sign of shelter.

**Audio and light.** Muffled wind, low original resonance at the barrow, quieter footsteps; no startling screams. Ground fog stays below the lane and above deep grass in carefully restrained patches. Warm light returning to the figures is motivated by the clearing, not an all-screen colour flash. Through the road, use textured gravel and stone borders that guide the turn without bright arcade barriers.

**Acceptance.** Make a top-down sketch of the mound, entrance, rescue actors, road arc and optional crossing; confirm the rescue is not behind a wall as the camera passes. The ghost is explicitly a threat removed by Tom, not a decorative haunted landscape. Use child-friendly supernatural imagery and no injury closeup. If the chapter is extended, fill only the additional observation space, not a large empty descent.

**X-U** | **V1.3 crossing target:** first drive along the upper bank around the burial mound, then curl down into a wide stone-lined passage beneath the prior route. Frame the open rescue site before entering; the earth/stone structure briefly surrounds the kart, and the exit opens into daylight. Do not confuse the safe race passage with the actual sealed barrow chamber; make architectural layers obvious with clear lamp/road edges. No launch boost.

### Stage 06 bree
**Bree · The Prancing Pony · 13–18 seconds (proposed)**

- **Story:** The travellers reach Bree, encounter Strider at the inn; danger remains outside the refuge.
- **Scene direction / graphics:** Rain-darkened medieval timber buildings, warm inn lanterns, gutters, stable yard, stacked barrels, horses and villagers; distinctive inn sign and gallery, original architecture.
- **Road blocking / player viewpoint:** Through village gate, narrow cobbled bends; arch INTO the Prancing Pony courtyard (not merely roadside), broad U around a courtyard island facing inn and stable; through rear arch and along wet village road. Barriers integrated into walls, no corner cutting.
- **Numbered micro-stories and supporting beats:** 6.1 village gate reveal; 6.2 approach hanging inn sign; 6.3 courtyard traversal with visible Barliman and Strider near doorway, optional sheltered window view; 6.4 mounts and shadow beyond exit. Inn interior glimpse from covered passage, not full race through occupied tavern.
- **Audio:** Rain on cobbles, stable ambience, timber creaks, muted original tavern sound through arch.
- **Pass criteria:** Required entry and exit portals and U-turn; Strider visible in hood and lit silhouette ≥3 s before departure; courtyard works with side-by-side karts, no parking or obstruction.
- **References:** [R04 Galleried inn and timber courtyard](https://commons.wikimedia.org/wiki/File:The_George_Inn_(7327440906).jpg)
- **V1.1 production blocking — P0 · 06 bree:** Station windows (u=0–1): 0.18–0.40 inn arrival; 0.45–0.82 refuge. Road MUST pass beneath a broad, functioning-looking inn arch into a lantern-lit courtyard; the hanging pony sign swings above. The innkeeper hurriedly points the company towards shelter; hooded Strider beckons from a clearly lit alcove, and the hobbits step toward him as a watcher briefly crosses a distant street. Curve around the courtyard before exiting the rear arch; the viewer should see interior architecture and movement beyond the entry facade.
- **Scene-specific review / rejection gate:** Arch and courtyard are actual route volumes, not painted scenery. Strider is first read by gesture and protective placement; no unearned giant label or road-blocking furniture.

**Director’s treatment — enter the Prancing Pony, not merely past it**

**Route storyboard.** Approach Bree from a rough village road with gates and clustered, varied stone-and-timber buildings. A market lane curves towards the hanging pony sign and a wide arch under the inn's outer building. Pass through that arch into a real enclosed yard, with stable doors, barrels, stairways, balconies, planters and open windows on both sides. Follow a gently banked cobbled curve around the court's centre and depart through a different rear threshold. If the team wants an enclosed interior glimpse, a wide covered stable or inn passage can frame the action, but avoid making the kart race over dining tables. This is the genuine through-building experience Tim wants and not a photograph pasted on a facade.

**Camera and action.** First, the outer lane reveals the inn sign swinging against muted twilight; lanterns lead the driver's eye under the arch. Once inside, the innkeeper on one near-side terrace gestures urgently to the small group of travellers, then steps towards an open door. At the next arc a hooded Strider is recognisable by his posture, travel gear and deliberately protective stance in a recessed but lit alcove. He beckons and the hobbits move toward him instead of standing motionless. A watcher crosses a distant archway and vanishes, giving the small decision a reason. End on a glance through the rear portal toward dark upland hills.

**Environment and performance.** Include low original stable detail such as a tether rail, hay bundles, hanging saddle-shaped objects, warm window glows and a small animated attendant off-track. Balance the dark street and bright courtyard without bloom hiding the steering line. Vary timber joints, roof forms and cobblestone sizes; there should be a real overhead arch with sufficient height for every vehicle and the follow camera. Use rain-damp stones or occasional puddles along the edge, not a racing penalty introduced only for some vehicles.

**Producer's proof.** Film the complete drive-through, pausing the replay (not the game) at entry arch, interior court action and exit. The location should feel local and lived-in, the refuge decision readable. No collision with porch roofs, furniture or NPCs. For an alternate route crossing, an undercroft is only worthwhile if naturally supported by the inn geometry; the mandatory courtyard visits both focal actors regardless of any shortcut-looking passage.

### Stage 07 weathertop
**Weathertop · 10–14 seconds (proposed)**

- **Story:** Strider leads the company onward; the attack on Amon Sûl is threatening, not graphic. Compress marsh travel into approach if retained.
- **Scene direction / graphics:** Moonlit heath, fog in hollows, broken watchtower silhouette; warm campfire and cold stone ring contrast with black-cloaked Riders.
- **Road blocking / player viewpoint:** Climb into ruins by a switchback, study a larger 240–360° orbit of the hill with a supported overpass if the return crosses the approach; compact C-arc fallback prioritises view. Attack staged within a separate open centre terrace. Downhill exit towards rocky wooded country. No fall hazard inside race lane.
- **Numbered micro-stories and supporting beats:** 7.1 marsh/heath approach; 7.2 ruins crest reveal; 7.3 Riders close in on Frodo at camp; a blade silhouette touches his shoulder, Frodo recoils and drops to one knee, Strider rushes in to drive them back (non-graphic, no wound closeup); 7.4 companions help him retreat toward Trollshaws.
- **Audio:** Wind, distant hoofbeats, low original menace cue and crackling fire; no graphic sounds.
- **Pass criteria:** At summit see approach, single clear non-graphic strike/recoil, then rescue; use stone curve to keep the action in view and visual contrast. No harm to player or rank.
- **References:** [R03 West Kennet burial mound entrance](https://commons.wikimedia.org/wiki/File:West_Kennet_Long_Barrow.jpg) · [R06 Furka mountain road and switchbacks](https://commons.wikimedia.org/wiki/File:Furka_44.JPG)
- **V1.1 production blocking — P0 · 07 weathertop:** Station windows (u=0–1): 0.24–0.72 attack; 0.72–0.90 aid. First crest establishes ruined ring walls, small hobbits and closing Riders. Use a slow, curving approach with the action on a lower open terrace; a distinct dark Rider reaches towards Frodo, a brief stylised shoulder-contact gesture produces an unmistakable recoil, then Strider rushes between them with light and companions gather around Frodo. Keep family-friendly silhouettes, not gore; don't hide the rescue behind the kart.
- **Scene-specific review / rejection gate:** Frame the approach, recoil and intervention from normal driving camera. A forest of static cloaks or a distant tiny fight fails; give the action a clear backdrop.

**Director’s treatment — orbit around the ruined summit**

**Route storyboard.** Lead from a rising grassy heath to a rocky shoulder, with the ruined watchtower ring first seen at the horizon. Instead of a brief pass, give the driver a substantial orbit around the mound; preferred study is a 240–360-degree rising loop around the ruined crown, with a stone bridge carrying the later higher segment across the earlier approach if the layout genuinely crosses. Use the radius that keeps the safety margins and the story terrace readable; a smaller C-shaped radius remains acceptable if a full circuit hides the action. The approach never intersects at the same height; visual edges and grading distinguish the lower and upper paths. A downhill exit faces the wooded refuge.

**Framing action.** Begin with a wide foreground sightline to the silhouette of the ruined summit, broken walls on the skyline. Ascend the outer path through a gap; reveal the dark-robed pursuers closing on a small campfire circle on a lower open side of the summit. As the kart approaches its natural slowing turn, let one Rider advance towards Frodo; a brief non-graphic blade gesture and unmistakable recoil occur against pale stone. Show the smaller figure sink to a knee; moments later Strider's silhouette arrives and moves between him and the Riders, with light separating the opposing figures. Friends hurry to his side. A curve continuing around the terrace allows a second angle on the aid, but the viewer should see the complete cause-and-effect on the first approach even if other cars obscure the later glance.

**Staging and art.** Carve actual openings in ruined walls, with low broken parapets where the view must stay clean; taller shattered pillars can frame the sequence outside the sightline. Put the camp at an understandable level above or below the road, not on the track. Use cold blue-grey stone, subdued grass, warm campfire contrast and simple wind motion. The Rider costumes should read consistently with the pursuit and ford; avoid detailed or upsetting wounds. Low directional sound signals the threat before it comes into view.

**Production evidence.** Draw the ruin island, orbital checkpoint order and crossing elevation; show the view cone at the start, wound/recoil and rescue. Reject a layout if a jump pitches the camera up during the confrontation. Prefer a solid bridge with dramatic elevation and maintain room for two cars; a later short hop is optional only after the story. No jump mandatory for drivers to witness the key action.

**X-J** | **V1.3 crossing target:** climb around Weathertop and witness Frodo's recoil and Strider's rescue while still driving on a stable curve; only after their action, the higher departure crosses the lower climb on a short-hop candidate over the road. Test unobtrusive, full-width approach assistance only if needed; use a stone bridge at the same point if hop distances are unreliable. The first view of the lower lane must occur on a settled approach, not during the action.

### Stage 08 trolls
**Trollshaws · 9–13 seconds (proposed)**

- **Story:** The company passes the three stone trolls; the pursuit toward the Ford builds. Represent the literary recognition as scenery, not a new live attack.
- **Scene direction / graphics:** Rocky wooded valley, crags, moss on three distinct troll statues, shielded shelter/cave, dawn light.
- **Road blocking / player viewpoint:** Weave around boulder groups; broad half-circle at grouped trolls under a tall rocky overhang; exit opens into distant rushing river. Keep stone figures outside collision envelope.
- **Numbered micro-stories and supporting beats:** 8.1 distant rock silhouettes become three trolls; 8.2 close pass under larger stone figure/rock shelter; 8.3 mounted rescuer and pursuing riders foreshadow ford.
- **Audio:** Birdsong interrupted by hoofbeat echoes, rock/wind ambience.
- **Pass criteria:** All three readable as stone at one viewpoint; don't imply live trolls; single intentional route to ford with no off-road shortcuts.
- **References:** [R02 Ancient oak, moss and twisted branches](https://commons.wikimedia.org/wiki/File:Oak_tree_in_Wistman%27s_wood._-_geograph.org.uk_-_567706.jpg) · [R06 Furka mountain road and switchbacks](https://commons.wikimedia.org/wiki/File:Furka_44.JPG)
- **V1.1 production blocking — P1 · 08 trolls:** Station windows (u=0–1): 0.25–0.76 discovery. Rounded bend reveals three DIFFERENT stone troll postures in a single composition: hunched, upright and leaning, identifiable as frozen stone by texture, moss and no breathing. A traveller points and the group pauses briefly in recognition; a rider appears further along, making the route feel like a new chance of aid. Use the outside verge to retain sightline.
- **Scene-specific review / rejection gate:** No animated stone trolls in this beat; no duplicate statue instances with only scale changes. Clarity of discovery is the micro-story.

**Director’s treatment — the quiet stone trolls and a change of pace**

**Route storyboard.** Drop gently away from the exposed ruined hill into deeper valley woodland and broad rock outcrops. A turn through a low natural stone gap introduces the troll clearing. Use a graceful S-bend between the outer edges of three separated stone figures so they appear one after another, then together in a broad forward-side tableau. The track should retain its full width; no tiny gap between legs or pinch point dictated by decorative sculptures. At the far edge, a clearer path toward the river valley opens and an approaching mounted helper can foreshadow escape. This is a relatively short scenic interval between two tense dramatic set pieces, so resist adding an unnecessary full loop.

**Camera and action.** The first stone figure is visible before entering the clearing, misread briefly as a boulder. The second, angled across the first and distinctly human-like, reveals the scale; the third leaning posture completes a recognisable trio. Place the action on a safe meadow platform: travellers stop, one gestures towards the stone shapes and another follows the pointed gaze. One supports the wounded Frodo while the party looks towards the emerging rider at the outer woodland path. Keep the troll shapes genuinely petrified, with no walking, eye blinking or breathing. The change in the story is discovery and a growing hope of assistance, not a new attack.

**Art and atmosphere.** Work original rock textures and moss along shoulders of the figures, deep cracks, lichen and soft fern clusters where bases meet ground. All three figures must have differently articulated stances, contour and scale; avoid copy-pasting the same crouching mesh. Warm late light on the new path contrasts with shadowy rock. Small falling leaves and bird calls soften the transition away from the attack, followed by distant river sound and approaching hoofbeats.

**Producer's check.** From both lanes verify the three silhouettes make sense as characters transformed to stone rather than random scenery. The group should be seen briefly but legibly, with the visual reference to Frodo's injury maintained through body language. Confirm the mounted helper is not simultaneously depicted as two incompatible characters. No extra crossings needed if the S-bend gives enough viewing time; reserve the showpiece water crossing for the next stage.

### Stage 09 ford
**Ford of Bruinen · 15–20 seconds (proposed)**

- **Story:** The pursued Ring-bearer reaches the Ford; flood sweeps the pursuing Nazgûl away. Book uses Glorfindel and Frodo, film uses Arwen; choose a clearly labelled hybrid presentation during asset review, preserve original Glorfindel baseline.
- **Scene direction / graphics:** River gorge with recognisable upstream bend, wet gravel bars, foam, distant Riders in silhouette. Opposite bank visible from approach. Light after dark forest to emphasize salvation; horse-shaped whitecaps are stylised water effects, not literal solid horses.
- **Road blocking / player viewpoint:** Fast forest descent then banked approach bend and wet-gravel braking section. A broad shallow crossing or raised submerged causeway remains continuously drivable; align the racing camera upstream obliquely so wash travels across the visible river ahead of kart. Bend on exit follows flow briefly then climbs. Never trigger a physical barrier; no stopping queue.
- **Numbered micro-stories and supporting beats:** 9.1 rider escape visible in advance; 9.2 players see mounted Nazgûl enter far-side shallow area; 9.3 as kart reaches approach window, upstream surge becomes visible; 9.4 white-crested wave sweeps rider silhouettes downstream in front/offset from player, leaving clean highlighted drive corridor; 9.5 cross splash, receding foam and empty bank; 9.6 green valley opens. Detailed beat chart below.
- **Audio:** Hooves approaching, low river rumble, expanding rush, spray and brief quiet after wash; no borrowed dialogue.
- **Pass criteria:** At top legal speed, whole surge is visible for ≥3 s and rider washaway presents ≥2 s readable action, not a one-frame blink. Near and far views maintain lane contrast. Cue is deterministic per car/local theatrical layer; no speed, position or clock penalty from flood.
- **References:** [R05 Alpine waterfall and vertical valley](https://commons.wikimedia.org/wiki/File:Lauterbrunnen_Waterfall.jpg) · [R07 Danube Iron Gate gorge / reference for river scale](https://commons.wikimedia.org/wiki/File:IronGate.jpg) · [R14 whitewater](https://commons.wikimedia.org/wiki/File:River-bugging-rapids.JPG)
- **V1.1 production blocking — P0 · 09 ford:** Station windows (u=0–1): 0.12–0.35 riders approach; 0.36–0.80 flood; 0.80–0.95 clear bank. Build a descending curve with open, unobstructed sight down and across the river. Dark horse/rider profiles cross the far shallows; a bright upstream foam front enters the same visible river plane, grows rapidly, then sweeps **across the player's forward view**, displacing horse-and-rider silhouettes downstream together. The car crosses an adjacent shallow, visibly marked racing shelf; spray straddles the safe line, never masks it. Empty bank and calmer water explicitly confirm escape. Keep the pursuing figures in front/oblique rather than disappearing behind the camera.
- **Scene-specific review / rejection gate:** No instant despawn, wave behind the driver, underwater obscurity or forced stop. Validate the entire effect from both lanes, at fast/slow arrivals, and with another kart nearby. Treat this as a prototype before full production.

**Director’s treatment — Bruinen as an in-game water spectacle**

**Route storyboard.** Approach through tightening trees with increasing hoofbeats, descend towards an open river canyon, then bank along a wet gravel shelf that slowly brings the current into view. The crossing must not be a conventional bridge: race across a shallow, clearly visible, firm section of the ford while the dramatic deeper channel runs ahead and then obliquely across the visual field. Position the turn so the Rider action is visible in advance of the wet section, not on its far bank after the car has already passed. Use the exit climb to reveal the valley beyond. If a preceding route needs a separate elevated crossing, place it well before the water scene; the ford itself is the hero mechanic.

**Driver-eye shot sequence.** Frame 1: far bank and dark mounted silhouettes approaching through shallow water; the water and their movement are readable. Frame 2: the player's road bends toward the river and an advancing bright foam line appears upstream, contrasting with dark riders. Frame 3: while the kart approaches and races through the mapped safe ford, the surge moves across its forward/oblique view; multiple horse-and-rider shapes are carried downstream by the same moving current, not simply faded away. Use layered crests, dark silhouettes, directional spray and a clearly-visible wake; avoid an opaque particle wall. Frame 4: a quieter downstream ribbon of water and visibly empty bank signal that the threat is removed. The road remains navigable and the driver is still racing, not watching a detached cutscene.

**Environment.** Build a convincing riverbed with two current depths, round boulders, exposed gravel, pale foam and clear markers along the safe path. Make the source and downstream direction spatially coherent: water does not move uphill or reverse around the kart. Use softened lighting ahead toward Rivendell and shadowed trees around the pursuers. The cue is the roar before the wave, followed by receding water and a lighter atmosphere. Retain original fantastical water shapes; no borrowed movie frame or identical animation.

**Producer's sequence proof.** Before heavy effects work, run a low-detail three-dimensional animatic with arrows for flow, horse/rider forms and lane plane. Establish whether every racer sees the key event from two lanes including closely following traffic. Play the clip at full speed, then assess at individual frames; reject a surge occurring out of frame, too late, or under the kart. Never introduce water collision, arbitrary slowing, loss of position or visibility that requires knowing the story in advance.

### Stage 10 rivendell
**Rivendell · 18–24 seconds (proposed)**

- **Story:** Healing valley and Council of Elrond; Fellowship assembles and departs. This deserves a destination, not a roadside cameo.
- **Scene direction / graphics:** Wide alpine reveal, layered mist, waterfalls, pale carved original colonnades, planted terraces, high bridge, golden trees and curved council courtyard. Character group has distinct silhouettes, costumes and colours with no actor likenesses.
- **Road blocking / player viewpoint:** Enter valley via high bridge, descend beside/through shallow waterfall veil, enter covered Elven gallery. Sweeping 180–240° C-shaped circuit around Council island (not a loop that intersects itself). Lane radius negotiated by all difficulties. Pass through second arch under gallery then climb to mountain vista.
- **Numbered micro-stories and supporting beats:** 10.1 waterfall vista; 10.2 bridge and galleries; 10.3 Council platform, Elrond clearly presiding, assembled delegates/Frodo and symbolic ring on low plinth; 10.4 Fellowship preparing by exit; 10.5 panoramic ridge leaving valley.
- **Audio:** Waterfalls, gentle birds, original delicate strings/harp texture, silence around council except subtle ambient murmurs.
- **Pass criteria:** Council and Elrond recognisable ≥4 s with no signs covering faces; arc is mandatory and visible to both steering lanes; peak waterfall does not obscure course; transition to Caradhras seamless.
- **References:** [R05 Alpine waterfall and vertical valley](https://commons.wikimedia.org/wiki/File:Lauterbrunnen_Waterfall.jpg) · [R09 Tiered fortification and ramparts, reference for layered terraces](https://commons.wikimedia.org/wiki/File:Ramparts_(fortifications)_around_Mont_Saint-Michel,_one_of_France%27s_most_recognisable_landmarks_(32880858366).jpg)
- **V1.1 production blocking — P0 · 10 rivendell:** Station windows (u=0–1): 0.14–0.35 bridge/waterfall; 0.42–0.82 council. Show layered valley architecture and waterfall before crossing a bridge; then route through a covered passage into an open council court, around an elevated meeting island. Elrond's composed figure gestures toward the central small object; a hobbit presents it on a visible, contrasting surface; assembled companions lean/turn/react, then stand and gather for departure. Use low railings, opening between pillars and side lighting; do not substitute portraits or a statue.
- **Scene-specific review / rejection gate:** The player must see the assembly and decision-taking body language, not just buildings. Scale the ring gesture to its surrounding reaction; no need to identify a tiny object during fast driving.

**Director’s treatment — Rivendell arrival, council and departure**

**Route storyboard.** Start above a green valley where an elegant terraced settlement is seen across the water, then gently descend along a cliff road. A bridge leads into a layered valley complex with water courses, arcades, branching paths and open courts. Enter through an actual covered arch and emerge into the council courtyard; use a near-circular or elongated U-shaped sweep around the central meeting island so important participants stay in the forward side view. The exit passes through another covered gallery and takes a higher boardwalk or stone bridge over the lower arrival route if the architecture supports it. Such a crossover showcases the multiple levels of valley architecture, but must not turn Rivendell into a stunt course. Keep the waterfall reveal distinct from the meeting.

**Driver-eye cinematography.** First view is a broad vista framed by rock and trees with water falling from a great height, settlement visible as elaborate layers rather than one enormous building. The bridge creates a changing parallax foreground: balustrades sweep past while distant towers remain almost still. Open the courtyard before any important action. Elrond sits or stands in a distinctive central position against a calm backdrop; a small traveller steps toward a contrasting surface with the Ring, Elrond makes a composed gesture, surrounding companions turn and react, and then the group gathers for departure. The route sweeps past a second opening in the columns so the camera can see the assembly as a coherent group, not a row of tiny backs. Avoid a perspective where pillars occlude the principal gesture.

**Production design.** Original slender arches, carved geometric ornament, a mix of woods and pale stone, staircases, water basins, lattice screens, suspended walkways, moss at rock bases and warmly lit occupied rooms. Use cool silver-green valley shadows and warm light on the court. Layer foliage where scenery needs depth but keep overhead coverage sparse at the focal action. The members of the company should have clearly different body types, travel kits and stable silhouettes across later stages. Give the waterfall a readable fall line and pool rather than a floating white texture; its sound diminishes at the council and returns at the exit.

**Evidence.** A pre-asset courtyard sketch must show the through-portal, road circle, council actor locations, two camera sightline openings and any grade-separated bridge. The playable council needs a coherent decision/response, not literal dialogue; no giant text or film replication. Capture full-speed arrival, visible Ring presentation/reaction, departure and panorama on exit. If the architecture is too compressed, make the route longer before adding dense detail.

**X-B** | **V1.3 crossing target:** the initial valley road is low; the route crosses a higher, original supported arch/gallery after the council's decision. Use a clear open-sided span so racers above/below can glimpse one another naturally. Do not position tall balustrades between the driver's eyes and council performers. Quiet stone decking, no artificial speed-up required.

### Stage 11 caradhras
**Caradhras · 12–16 seconds (proposed)**

- **Story:** Fellowship attempts the mountain pass before retreating to Moria.
- **Scene direction / graphics:** Layered alpine ridges, ice shelf, blowing snow, cold light; weather worsens gradually rather than sudden whiteout.
- **Road blocking / player viewpoint:** Uphill zigzag, wide shelf with rock wall and guarded drop, two distinct bends and snowy top crest; return via curved descent on separate alignment to the lake. Snow grip tuned uniformly if used; otherwise visual only.
- **Numbered micro-stories and supporting beats:** 11.1 mountain reveal; 11.2 company struggling against snow; 11.3 harmless snow plume falls in background; 11.4 turn downhill toward lake.
- **Audio:** Wind, crunch, distant rumble; original low motif.
- **Pass criteria:** See elevation and storm; edge remains visible; downhill transition cannot launch kart; no invisible ice penalties.
- **References:** [R06 Furka mountain road and switchbacks](https://commons.wikimedia.org/wiki/File:Furka_44.JPG)
- **V1.1 production blocking — P1 · 11 caradhras:** Station windows (u=0–1): 0.30–0.76 turn back. Reveal an uphill pass disappearing into dense wind-driven snow. Travellers brace and turn around as a powder surge covers an off-route path. The actual race line follows a hairpin along safe lower rock, visually explaining why the party abandons the pass; subsequent descent exposes a darker cliff entrance.
- **Scene-specific review / rejection gate:** Snow must not erase track bounds; a dead end must be scenery, not a wrong-turn trap. At no point require the driver to reverse.

**Director’s treatment — the mountain path fails**

**Route storyboard.** The soft valley palette gives way to high scree and alpine snow. The road ascends in a series of open, banked mountain turns with a visible rising pass beyond; use one higher turn that looks down upon the earlier section if geography permits. No mandatory jump, steep drop or hidden hairpin. Near the pass a distant off-route shelf becomes buried by a stylised snow surge; our route naturally curls back to a lower safe ledge, then descends toward dark rock and a hidden entrance. If the road crosses its earlier alignment, it may do so on a solid stone-supported shelf or short tunnel with visible separate levels, not a precarious airborne crossing in snow.

**Shot design.** The opening should offer a clear skyline and the route direction. As height increases, wisps of snow animate across the far ground before increasing density; distant travellers struggle against wind, leaning and bracing rather than standing upright. Frame the group beside the abandoned pass beyond the apex, with a small stream of snow and tumbling powder obscuring the off-route way. One traveller gestures back, others follow and retreat. As the kart turns down, let the player see the original high path still white and inaccessible while their own safe return direction is revealed. This is a narrative setback, not a punishment for driving the wrong way.

**Art and sound.** Bright snow only where it makes the terrain legible; use warm grey rock, dark exposed treads and visible edge markers on the driving surface. Keep snow mostly in depth and on adjoining terrain; particles must not fill the camera so densely that it becomes impossible to steer. Small ribbons of cloth and animal-free traveller silhouettes indicate wind direction; keep drift motion coherent rather than random. Use an original increasing wind layer, then a subtle deep rocky ambience on descent.

**Producer check.** Build a top-down elevation sketch with turn backs, upper abandoned pass, downhill exit and any grade separation. Lay out enough anticipation distance to identify the upcoming turn even at maximum speed. Test the same curve in each steering mode; no ice mechanic implied unless separately approved for the race. The travel party physically turns back before the exit; a snow mountain with a decorative texture is not enough.

### Stage 12 westgate
**Doors of Durin · 12 seconds (V1.5 nominal target)**

- **Story:** The company finds the West-gate, Gandalf understands the word mellon, opens the door and the group escapes the Watcher into Moria.
- **Scene direction / graphics:** Quiet black lake, pale moon, original flowing engraved arch and rough stone, reflected glimmer, rising tentacle shapes in water.
- **Road blocking / player viewpoint:** Banked lake edge S-bend runs obliquely toward enormous actual gate; threshold width for two lanes; climb under arch into intact tunnel. Door opens visually before arrival, no physical gate queue.
- **Numbered micro-stories and supporting beats:** 12.1 lake panorama; 12.2 wizard and companions at the doors; 12.3 door illuminates, parts; 12.4 Watcher splashes and reaches far outside track, then passage closes behind in cosmetic vignette.
- **Audio:** Water lapping, deep creak, stone movement, sudden splash, cave reverb.
- **Pass criteria:** Route through doorway, never beside it; readable Watcher movement without obstruction or gore; gate open at all race arrivals.
- **References:** [R05 Alpine waterfall and vertical valley](https://commons.wikimedia.org/wiki/File:Lauterbrunnen_Waterfall.jpg) · [R08 Rock-cut columnar architecture / monumental interior](https://commons.wikimedia.org/wiki/File:Pillars_of_the_great_Chaitya_cave_at_Karli.jpg)
- **V1.1 production blocking — P0 · 12 westgate:** Station windows (u=0–1): 0.16–0.42 opening; 0.50–0.79 Watcher. In twilight, position the door on the road's sight axis; faint pattern brightens and an opening appears, then the perspective bends beside the pool. Tentacles rise from dark water toward figures safely beyond the lane; opening remains clear and party rushes into the passage. Keep water creature distinct from the dragon and Balrog.
- **Scene-specific review / rejection gate:** No moving gate closes on another racer, and no tentacle blocks the track. The opening, threat and group's escape must be distinct.

**Director’s treatment — hidden door and lake threat**

**Route storyboard.** Descend through dark scree to a narrow lakeside approach with a broad view of the cliff face. First see an arch concealed within stone geometry, then follow a slow curve that brings the actual entrance directly ahead. The player drives under a widened functional opening into the rock, with a distinct side cove where the creature's tentacles emerge. The lake and theatrical creature remain separate from the safe path; build the gate as a physical portal with enough clearance for high vehicles and camera. Do not close its passable collision boundary based on the animation. The exit naturally darkens into Moria instead of abruptly loading the next look.

**Shot blocking.** At the first approach, face the faint incised door designs on a darker plane. A figure near it gestures and the patterns brighten; opposing stone edges appear to shift open with a readable seam. Around the next curve the opening remains in front, while dark water on one side ripples, then tentacles arc upward and reach towards off-track travellers. The group rushes into the entrance. Frame the last door view as refuge: the kart crosses the threshold and light changes, with the threat disappearing behind solid rock only after its cause and outcome are visible. Avoid a cinematic gate falling in front of one racer or raising for another, which would falsely imply race timing matters.

**Original production art.** Use broad stylised stone geometry and fine geometric engraving that reads in dark light, not detailed copied iconography. Distinct slick rock, shallow pebbled water, low mist and reflections that register the creature movement. Differentiate the Watcher from later Shelob by its fluid submerged movement and multi-armed silhouette. Place practical light on path edges under the arch and near the safe water boundary. Audio layers: muffled water movement, stone grinding, splashes, then reverberation in the tunnel.

**Testing.** Run at normal and fast pace with gate-open collision and independent cosmetic states. Verify player follows an intuitive route from lake to underground without steering into fake openings. Make a moving capture from first glow through opening/creature action and threshold. If the creature covers the door or road, move its action deeper into the cove; if its attack happens after entering, shift trigger and location earlier. The gate opening should be visible on subsequent laps without altering shared geometry.

**V1.4 flagship direction — solve the door while racing.** On the lakeside approach, give the player a long enough view of a mostly dark stone door and a nearby group who have stopped in uncertainty. Gandalf examines the faint markings, pauses, recognises the answer (*mellon*, meaning friend), and gives a clear, purposeful gesture toward the door; the original carved shapes brighten and the stone panels visibly move apart. The word can be conveyed by a small optional caption or readable environmental inscription where appropriate, not an added puzzle or forced stop, and not copied film dialogue or exact door art. Place the wizard and companions off-lane at a scale where their change from puzzled to resolved is visible rather than a tiny face. Stage the Watcher's ripple, tentacle reach and traveller rush as a separate clear action on the forward-side of the road before entering the actual portal. Along the lake use reflected light, distinct floating shapes, shadowed tree branches and restrained water splash; the gate collision is consistently open for racing while scenic movement tells the story. On crossing the threshold, shift from open cold night to a warm low-lit rock passage with visible steering edges and a glimpse of the first hall's tall opening. No queue or gate slamming on racers. The doorway, the solved problem and visible safe entry are essential, not optional. V1.5 scene budget 12 seconds; test at actual reference and fastest pace.

### Stage 13 moria
**Moria · Dwarrowdelf · 18 seconds (V1.5 nominal target)**

- **Story:** Underground journey, discovery of Balin's tomb and attack in the chamber.
- **Scene direction / graphics:** Immense original carved pillars on multiple depth layers, vaulted hall, warm torch pools against cold stone; litter and debris off lane, bright tomb chamber focal pool.
- **Road blocking / player viewpoint:** Broad grand hall gives scale; narrow entry past pillar rows into chamber; loop 120° around raised tomb island, then descending passage to bridge. Pillars spaced for unobstructed sight and turning.
- **Numbered micro-stories and supporting beats:** 13.1 monumental columns; 13.2 chamber reveal and Balin's tomb; 13.3 troll and Orcs threaten company across island behind clearance; 13.4 flee through stone arch.
- **Audio:** Footstep reverb, drum-like original percussion, stone groan; faint voice-like ambience without dialogue.
- **Pass criteria:** Player genuinely enters chamber; multiple levels of real bridges and tunnels; tomb, moving Orc threat and troll distinctly visible; no forced combat; road remains readable throughout darkness.
- **References:** [R08 Rock-cut columnar architecture / monumental interior](https://commons.wikimedia.org/wiki/File:Pillars_of_the_great_Chaitya_cave_at_Karli.jpg)
- **V1.1 production blocking — P0 · 13 moria:** Station windows (u=0–1): 0.33–0.78 tomb and troll. Let columns and sparks introduce the underground scale, then angle through a hall with an open-sided tomb alcove. A broad, heavy troll breaches the background doorway, swings towards a defender's shield, defenders retreat through a lit escape arch. Separate silhouettes using a light patch behind the troll, not dark-on-dark action.
- **Scene-specific review / rejection gate:** No entire combat composed of distant stationary figures. Keep the troll's heavy gait and one clear swing; track remains lit.

**Director’s treatment — the halls beneath the mountain**

**Route storyboard.** Enter a low rock tunnel and emerge into a vast columned space, where the scale change registers in the first reveal. The road follows an old stone corridor between a few monumental bays rather than weaving through a forest of obstructive columns. On an open side terrace, a burial chamber leads to a well-lit doorway behind which the troll movement is staged. Route around a low wall and across a threshold into a second hall, then angle toward the growing depth of the chasm. If using an architectural overpass, make the ascent and crossing visible in the grand hall and maintain enough ceiling clearance; avoid a random “jump ramp” under a low roof.

**Driver-eye view.** Use the tunnel mouth as a framing device: after darkness, a line of receding illuminated pillars creates perspective. The tomb chamber is revealed through a broad opening just beyond a bend. Smaller defenders look towards the rear doorway before the bulky troll enters with a heavy gait. As it moves toward them, a defender braces with a shield, the troll swings, and the defenders retreat towards an adjacent exit. The motion is clearly against a lit background; no graphic injury or weapon closeup. Hold the outcome long enough for the player to perceive it before taking the next turn.

**Art direction.** Design a family of original stone supports with varying bases, lintels, inset details and broken forms; not a massive flat floor with rows of cloned pillars. Near road edges, carve drainage lines and stone wear; far depth uses silhouette and reduced detail. Tomb uses distinct low carved form with cloth and scattered tools beyond the safe road. The troll has different proportions, weight and gait from later Ents and opposing humanoids. Pools of warm torchlight guide attention without making the whole hall orange; dark heights and cooler stone provide depth.

**Producer's proof.** Model the camera-height cross-section, specifically overhead clearance at columns and bridge if present. The player follows a defined road even if the surrounding building is enormous. Capture the arrival scale, tomb confrontation and retreat with no detached camera. A big troll should feel heavy through wind-up, stride and contact reaction; stationary models, excessive dark armour and a random particle effect do not illustrate a fight. Avoid echoing the bridge story until the next chapter.

**X-B** | **V1.3 crossing target:** enter the lower great hall, gain height on a wide masonry gallery ramp, then carry the later driveable span over the earlier corridor. A clear opening between massive columns reveals the lower roadway and occasional karts. This engineered stable crossing is expressly separate from the dramatic fictional bridge collapse in stage14; no animated structure affects its supports or road.

**V1.4 flagship direction — a real dwarven city and tomb battle.** The lower tunnel should open to genuinely huge depth: close carved pillar bases and far lines of supports, stable bridge stretching ahead across a lower gully, then through a substantial side tunnel and onto a rising gallery. Use one lower crossing, then a meaningful upper supported crossing over the earlier corridor and a clear opening onto the same great hall. Nearby racers on the previous route may appear below. Populate the volume with small groups of moving Orcs well off the race line: distant silhouettes emerge along opposite galleries, move in coherent direction, and converge towards the company; on the way into the tomb, use a closer purposeful group to foreshadow the breach. Do not make these clones frozen in rows, or conflate their mass and motion with the individual troll. The Chamber of Mazarbul is a real room traversed by an adapted side corridor and curve, with a central off-road tomb catching a beam of pale light. Balin's name is the correct story reference. A dwarf moves toward the tomb and grieves; other travellers investigate records, look up and react to the impending threat. Orc figures advance from a scenic distant door, the cave-troll strides through with visibly massive shoulder and planted steps, a defender braces, troll sweeps, companions respond and retreat out a distinct exit. Stage separate reveal and defence gestures so they remain legible at driving pace. The player drives through the chapter and leaves through a tunnel, rather than stopping inside to watch. A growing glow and low rumble foreshadow the Balrog, not a small background Balrog appearing before its own chapter. Route cross-section and moving driver-camera footage must prove lower/upper weaving and real chamber action. V1.5 scene budget 18 seconds, nominal.

### Stage 14 balrog
**Bridge of Khazad-dûm · 22 seconds (V1.5 nominal target; 10–15 s useful active confrontation across views)**

- **Story:** Gandalf confronts the Balrog; surviving Fellowship escapes.
- **Scene direction / graphics:** Fiery chasm, immense cavern depth, original stone bridge and silhouette of winged fiery threat; heat glow but muted roadway.
- **Road blocking / player viewpoint:** Slope down to protected bridge then climb, with offset side platform staging wizard and Balrog ahead almost centred. Route curves after bridge, revealing apparent collapse behind on separate decorative span.
- **Numbered micro-stories and supporting beats:** 14.1 inferno reveal; 14.2 Balrog advances and raises fiery weapon outside corridor; 14.3 Gandalf stands on offset platform; 14.4 decorative bridge segment collapses, Gandalf falls implied with silhouette; 14.5 daylight escape.
- **Audio:** Crackle, low roar, bridge rumble, restrained original dramatic percussion; sound limit.
- **Pass criteria:** Wizard versus creature visible as distinct silhouettes for about 10–15 s cumulative useful action across multiple views (V1.4); stable race bridges remain solid for every player, no real fall, abrupt stop or flash.
- **References:** [R08 Rock-cut columnar architecture / monumental interior](https://commons.wikimedia.org/wiki/File:Pillars_of_the_great_Chaitya_cave_at_Karli.jpg) · [R13 Lava field terrain, jagged volcanic rock](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg)
- **V1.1 production blocking — P0 · 14 balrog:** Station windows (u=0–1): 0.24–0.80 confrontation. Long shadowed approach opens to fire-lit depth. The wizard stands clear on the separate story bridge; the immense fire-shadow creature advances, confronts and reacts as the same scene continues over three distinct viewpoints (V1.4). Bridge fringe breaks and the creature and wizard disappear into the depth as the company moves away. Keep playable bridges structurally intact and use clear oblique gaps for dramatic depth.
- **Scene-specific review / rejection gate:** Show retreat and outcome ahead/oblique, never with a mandatory camera reversal. No copied film pose or visual design; a static fire monster in the distance does not pass.

**Director’s treatment — the chasm and confrontation**

**Route storyboard.** Bring the racing lane along a rock shelf overlooking dramatic depth. At the revealing bend, place a narrow ceremonial bridge on a separate scenic spur below or beside the actual safe road. The racing bridge crosses a different, well-supported gap; it may be an elegant overpass above a lower corridor, but never shares a destructible surface. Maintain a stable road and medium-radius curve that keeps the wizard and fiery creature ahead or diagonally to the front. Exit through rock passageways opening into distant daylight; give the company’s escape time to register before the next palette transition.

**Camera choreography.** Introduce a glow growing through the dark arch, then frame a large creature silhouette above fire-lit stone. A small familiar wizard stands between it and the distant travellers. As the car turns, the wizard raises his staff and the creature advances. A visible structural change unfolds along the scenic bridge, the creature drops into the shadowed depth and the wizard disappears with the collapse in the broader tableau, while the company moves to safety. Do not reproduce a specific film shot, quote or actor likeness. Make the contrasting scales—small steadfast figure versus enormous shadow and fire—the visual point. The scene should occur before the camera looks towards the exit, not behind the kart where the collapse cannot be seen.

**Set and lighting.** Establish separately modelled stable and decorative structures, separate shadow from steering plane, populate far chasm depth with abstract rock shelves and embers. Use original creature anatomy and animation weight: shoulders, limbs and flame trails respond to its motion rather than a sprite hovering. Warm highlights reveal its outline from smoke but never overpower the lane or create a strobe. Sparse rock falls in distant visual space and deep reverberation convey scale; avoid repeated explosions.

**Evidence to request.** A scene sketch includes the safe bridge, scenic bridge, expected player eye, blocking and exit. Fast and slow clips must show anticipation, confrontation and a visible drop/retreat result. If a solid overpass naturally fits, it may offer a glimpse of cars below only after the key moment; never compete with the action. Confirm no collision or sudden loss of track for any racer, and the departure feels like a meaningful loss before entering Lórien.

**V1.4 flagship direction — continuous three-view Gandalf versus Balrog sequence.** Replace the brief single-look confrontation with the multi-angle arena detailed in the V1.4 section. Set the same original hero Balrog (hero silhouette, articulated weight, bounded glow, convincing flame and shadow) and recognizable Gandalf on distinct scenic landings/bridge beside a deep cavern. The race takes the upper rock balcony for view A (approach, wizard braces), then a short through-rock tunnel and distinct supported race bridge for view B (creature motion, Gandalf's response, clash and recoil), then an offset tunnel/switchback and stable higher bridge for view C (story bridge fails; threat and wizard are lost in non-graphic silhouette, company flees). Natural gaps in pillar/parapet geometry frame each view. Allow approximately 10–15 seconds cumulative useful visible fight action plus hidden tunnel intervals, not a single timed cutscene. Advance choreography continuously while unseen; three frames of a fireball in the same distance do not pass. One original creature remains the same across angles, with a strong size contrast and wizard visible in the actual phone camera. Bridge failure is theatrical only; all race spans and checkpoint layers stay stable. Use deep volcanic-looking heat bounce, dark rock, cool staff contrast and clear steering road; no constant noisy synthetic melody or uncontrolled shake. In the final vista reveal the changed outcome ahead of the kart, then lift gradually toward the east exit and daylight. A valid multi-racer video can show other racers earlier beneath or later above the fight views, but their positions are actual race progress. V1.5 scene budget 22 seconds, nominal. Prioritize animatic and three independently readable shots before asset polish; reject if creature's body does not animate, fight resets at tunnel emergence, or the race is blocked.

### Stage 15 lorien
**Lothlórien · 11–15 seconds (proposed)**

- **Story:** Refuge among golden trees; Galadriel and an echo of the Mirror scene before the river journey.
- **Scene direction / graphics:** Massive golden canopy, luminous stairs and treetop platforms, softly lit glade and shallow reflective basin.
- **Road blocking / player viewpoint:** Gentle woodland S bends with elevated bridges overhead; sweeping half-orbit around Galadriel and basin, followed by gradual descent beneath golden arches toward boats.
- **Numbered micro-stories and supporting beats:** 15.1 golden canopy and platforms; 15.2 Galadriel beside reflective basin; 15.3 she presents Frodo with a small luminous phial, he receives it (later payoff stage 31); 15.4 boats prepared at river landing.
- **Audio:** Leaves, water trickle, airy original tones; respite.
- **Pass criteria:** Basin and Galadriel read clearly while kart moves; platforms genuinely overhead; transition reveals river and boats, no sudden palette swap.
- **References:** [R02 Ancient oak, moss and twisted branches](https://commons.wikimedia.org/wiki/File:Oak_tree_in_Wistman%27s_wood._-_geograph.org.uk_-_567706.jpg) · [R05 Alpine waterfall and vertical valley](https://commons.wikimedia.org/wiki/File:Lauterbrunnen_Waterfall.jpg)
- **V1.1 production blocking — P1 · 15 lorien:** Station windows (u=0–1): 0.30–0.76 gift. After silver woodland opening, curve by a glade where Galadriel in a distinct pale silhouette presents the bright phial to Frodo, who cups it and turns towards the departing companions. A one-second gentle glow on their hands and clothing is enough; preserve the same colour and object shape for Sam's later payoff.
- **Scene-specific review / rejection gate:** Light must be recognisable, not mistaken for a random sparkly prop. Show transfer and possession without using an intrusive overlay.

**Director’s treatment — gift of light in Lórien**

**Route storyboard.** Emerge from darkness into a soft luminous woodland. Follow a raised but low timber/stone path winding between large original tree forms, with occasional glimpses of elevated dwellings in the distance. An open glade curves around a low meeting island where the phial transfer happens. Make the route gently climb and descend to reveal shapes at different depths, not a high stunt jump. If a curved tree bridge crosses the lower path, design it as an airy, quiet solid overpass with visible railings and natural supports, only if it adds a meaningful reveal. Exit along a more open bank toward the Anduin.

**What must be seen.** The first composition should feel calm compared with the mine, with warm golden leaves and suspended light rather than harsh brightness. At the glade, set the pale figure of Galadriel apart from other travellers against warm foliage. Frodo approaches, she extends a distinct compact object emitting restrained cool-white light, he receives it with both hands and takes a step toward companions. The phial remains visibly associated with him as the group departs. Gesture size and silhouette must communicate transfer even where the object alone is too small. A nearby companion turns toward the gift to guide the viewer's eye without labels.

**Art and sound.** Original elegant leaf-inspired architecture and small carved details, not elaborate copied set design. Use a quiet palette of warm bark, golden foliage, pale light and shadowed green understory; balanced tonal contrast on the road. Have a few animated leaves move through layered space away from the road; a gentle original musical phrase and water sound introduce a quiet moment after peril. The precise prop colour and geometry become locked continuity references for chapter 31; no unrelated lighting colour substitutes.

**Producer's visual bible.** Provide a simple close-up asset turntable of the phial (original shape), then a player-view shot of how the object and receiving gesture read at mobile size. Both are required: beautifully-rendered detail irrelevant to the driver should not consume the focal budget. Test the scene in wide and narrow phone aspect ratios. Store a matching prop/lighting reference to use in Shelob; any later visual redesign should update both stages, not break the setup-and-payoff.

### Stage 16 argonath
**Anduin · Argonath · 18–28 seconds (proposed full chapter; ~5–10 seconds of active raft racing within it)**

- **Story:** The company travels downstream between the monumental kings. A steerable car-sized raft, current and modest rock/whitewater challenge are original racing interpretations of the journey. A sense of awe grows as the player approaches the statues, not just on passing them.
- **Scene direction / graphics:** Broad river canyon, layered cliffs, original monumental stone kings, visible full silhouettes and broken reflections; personal simple wooden rafts, shallow docking ramps, wake, small rounded visible boulders, whitewater around obstacles, reeds and clear far shore.
- **Road blocking / player viewpoint:** Descend along one bank, reveal both statues in distance, board individual raft, race through a curved downstream water corridor with two or three readable obstacle choices and open viewing stretches, then land on opposite downstream bank and climb away. Steering remains active except possibly a brief smooth alignment at the seam. No shared launch, no narrow passenger canoe carrying a car, no forced wait or passive fixed ride for the entire river.
- **Numbered micro-stories and supporting beats:** 16.1 valley opens to show the two monumental kings; 16.2 drive onto wooden raft and continue seamlessly; 16.3 steer around first boulder and ride foam/current downstream toward monument bases; 16.4 flow between both kings, sustained appreciation with clear road-like water line; 16.5 steer around second clearly visible rock/whitewater feature; 16.6 arrive at far bank, return to land and climb past a fresh angle of the monumental gorge. These new supporting beats extend the former passive story version, not additional chapters.
- **Audio:** Downstream rush, wooden creak, little splashes from rocks, gentle original atmosphere; calm water near landing, tyre-on-ramp sound.
- **Pass criteria:** Steerable active transit approximately 5–10 seconds at reference pace, at least two distinct readable choices and a calm view of the Argonath. Same inputs/course/obstacle rules and timing for AI/humans; skilled lines can yield legitimate gain/loss; no arbitrary cinematic rank changes, queue or involuntary stop. Both statues remain identifiable; safe boarding/docking and recovery at all tested speeds/modes.
- **References:** [R07 Danube Iron Gate gorge / reference for river scale](https://commons.wikimedia.org/wiki/File:IronGate.jpg) · [R10 Colossal statues, reference for human-to-monument scale](https://commons.wikimedia.org/wiki/File:Abu_simbel.jpg) · [R14 river foam and whitewater flow](https://commons.wikimedia.org/wiki/File:River-bugging-rapids.JPG)
- **V1.3 production blocking — P0 · 16 argonath:** Station windows (u=0–1): 0.10–0.25 anticipatory canyon; 0.25–0.36 board; 0.36–0.78 actively steer downstream; 0.78–0.90 dock; 0.90–1.00 climb/last view. Adapt distances to actual pace, allowing the raft section about 5–10 seconds. Lay out the first rock choice before the monumental pass, preserve broad clear mid-river vista, and add the second choice downstream without putting a hazard across statue appreciation.
- **Scene-specific review / rejection gate:** No full-ride autopilot; no rock appears without warning, impossible gap or long forced penalty. Do not lose the wider view to dense whitewater or severe camera bob. Verify visible control of a raft in both normal and fastest supported runs and correct overall race order.

**Director’s treatment — actively race between the Argonath**

**Route storyboard.** From the woodland road, curve along the shoreline and descend toward an angled launch where both king monuments grow in the distance. Board a personal, visibly wooden rectangular raft with the width, bracing and flat floor to support a vehicle. The current carries it forward and the familiar land steering control lets the player steer around exposed stone shapes and choose water lines. Use a wider initial straight, a first gentle obstacle split with visible flow ribbons, a relatively calm curved section between the monuments, then another downstream whitewater sweep and an obvious landing on the opposite bank. The road continues uphill where another angle on the statues confirms the distance travelled. This is active racing rather than transport; do not flatten the river into a road with blue decorative textures.

**Camera design.** Before boarding arrange a long forward vista and parallax of the cliff walls: raised arms against sky, distant statue bases at waterline. The car remains visible in the follow view as its wheels enter the raft. At the first obstacle the round rock, its flow line and both open sides are visible with enough anticipation to choose. As the raft descends into the broad curve, bring the near statue into the natural forward-oblique composition against the sky, with a second statue looming on the opposite bank; both become momentarily visible or distinct in successive forward view. Avoid requiring steering corrections in the clearest panorama. Later whitewater and rock split create another meaningful simple choice; use wake direction and stable horizon to communicate speed. The dock appears ahead early and the raft approaches at a gentle heading that connects naturally to uphill road. Other moving rafts near or ahead reinforce scale without collision traps or manufactured order.

**Art direction.** Create original weathered monumental sculptures with distinct silhouettes and stone forms; varying reflection and water markings from base to cliff, small shrubs or distant birds for scale. Water must have identifiable downstream motion, white foam at stones, current streaks, whitewater accent patches and a calmer seam around the dock. Keep obstacle geometry clearly separate from scenic rocks at the bank. Use restrained splashes, wooden planks and ropes on the personal platform; no oversized canoe with an awkward car balancing in it. Reuse existing river reference imagery as inspiration for natural flow and materials, not as production textures. Keep camera wobble modest and avoid reducing steering visibility.

**Production evidence.** First build a simple active river proxy using the normal racing steering intent, continuous route progress and visual float platform. Prove two legitimate lines can both reach the downstream dock; test a safer longer line and a nearer quicker one if the terrain supports it. Record representative slow/fast arrivals, different driving modes and vehicle envelopes, two or more competitors alongside or separated by time, and repeat attempts. Compare progress and race clocks: active race differences are valid; artificial launch, docking or animation differences are not. A reliable steerable water corridor with a visible raft is preferable to complex buoyancy producing unpredictable drift or loss of control. The design spec in the V1.3 chapter is the acceptance source for the active portion and overrides previous fixed-time glide rules.

### Stage 17 amonhen
**Amon Hen · 11–15 seconds (proposed)**

- **Story:** The Fellowship breaks, Boromir protects Merry/Pippin, Frodo and Sam set off independently.
- **Scene direction / graphics:** Steep woodland ridge, ancient ruined seat, open clearing and water visible behind. Non-graphic conflict with clear figure grouping.
- **Road blocking / player viewpoint:** Climb stone stairs represented by graded stone ramp, arc around ruins; optional lane clearance hint for animated troop crossing in safe alternate visual lane, exit downhill through opening.
- **Numbered micro-stories and supporting beats:** 17.1 ruined seat; 17.2 Boromir standing between Uruk-hai and the hobbits; stylised arrows arc to shield/body in distant silhouette, he staggers, returns to defend, finally kneels; 17.3 attackers move away with captives while Aragorn reaches him; 17.4 quieter visual of separation as Frodo/Sam depart.
- **Audio:** Footsteps, arrow-like non-impact swishes and original percussion, then quiet.
- **Pass criteria:** Slow naturally over rocky stone on sweeping bend; discern Boromir, human armour and attacking Uruk-hai as different silhouettes; ordered defend → arrows → fall → farewell, no blood/close-ups. Keep ≥3 s action window and steering corridor clear.
- **References:** [R02 Ancient oak, moss and twisted branches](https://commons.wikimedia.org/wiki/File:Oak_tree_in_Wistman%27s_wood._-_geograph.org.uk_-_567706.jpg) · [R03 West Kennet burial mound entrance](https://commons.wikimedia.org/wiki/File:West_Kennet_Long_Barrow.jpg)
- **V1.1 production blocking — P0 · 17 amonhen:** Station windows (u=0–1): 0.22–0.62 defence; 0.63–0.86 aftermath. Use a rough but fair curved terrace beside ruins as Boromir deliberately shields two hobbits. Directional arrows arrive from distant attackers; he absorbs successive non-graphic impacts, staggers, keeps defending and finally sinks to one knee. Hobbits are led away in far midground; Aragorn reaches Boromir. Keep the defender silhouetted against daylight and attacker group distinct.
- **Scene-specific review / rejection gate:** The player observes his bravery and fall, not graphic wounds. Don't make lane hazards from arrows or a compulsory stop; ensure both key actions are visible before exit.

**Director’s treatment — Amon Hen and the broken fellowship**

**Route storyboard.** From the river landing, climb through a lightly wooded hillside to ruins above the shore. A worn stone path climbs a short crest, opening a terrace on which Boromir and the hobbits are clearly positioned. Use a curved, slightly rough but predictable road surface to create viewing time. A smaller second bend opens the view of the separate capture location and the arriving Aragorn. The path descends towards an open fork in the surrounding landscape, visually signalling the companions taking different paths; only one line is playable so the race remains clear. No compulsory stunt during the central emotional beat; a little elevation makes the ruins feel sculpted into the hill.

**Action shot strip.** Open on Boromir placing himself in front of the smaller travellers as approaching enemy silhouettes emerge from a line of trees. Give the defender a clean background and readable arm/shield movements that frame the protective gesture. Several stylised arrows travel into the broad silhouette; he recoils, steadies and keeps defending, eventually losing strength and kneeling. The depiction is brave and sad, without visible blood, closeups of wounds or graphic injury. As the first curve reveals a second side of the scene, show the captured hobbits being led away by opposing figures well beyond lane clearance. Aragorn arrives at the kneeling defender and his posture changes from urgency to solemnity. The vehicle continues towards the next story thread without a forced pause.

**Environment and sound.** Original stone ruins with broken columns, constructed stair remnants and low vegetation; broad afternoon light filtered through leaves gives contrast for silhouettes. Separate the defenders and attackers through armour mass, movement, outline and restrained colour difference. Avoid any stray arrow particles in the car's driving corridor or camera path. Move from distant alarm and rhythmic footsteps to a brief quiet soundscape at the aftermath, back to natural wind on descent.

**Producer's test.** A reviewer needs to see protection, multiple stylised impacts and result in their actual order plus the party split. The fast-road solution is more sightline and a longer arc, not escalating the level of injury detail. Test the event from the racing camera at both sides of the route; ensure trees and columns cannot shield Boromir exactly when he acts. Maintain the same hobbit clothing and silhouettes before and after separation. This is an essential narrative turning point, not a generic arrow battle.

### Stage 18 emyn
**Emyn Muil · 9–13 seconds (proposed)**

- **Story:** Frodo and Sam meet Gollum and accept him as guide.
- **Scene direction / graphics:** Jagged grey rock maze, weathered gullies, pale clouds and sparse grasses; Gollum's crouched original silhouette.
- **Road blocking / player viewpoint:** Tight but two-lane capable descending hairpin between crags; foreground figures in ledge clearing, then a switchback toward an open saddle.
- **Numbered micro-stories and supporting beats:** 18.1 rocky maze; 18.2 Gollum stalks Frodo and Sam from high rock, they turn and confront him; 18.3 he shifts from suspicious crouch to begrudging guide, gestures onward and leads ahead.
- **Audio:** Wind, pebble skitter, light ominous plucked sound.
- **Pass criteria:** Gollum's distinctive gait, long silhouette and expressive posture read across 3+ seconds; establish a recurring design, never just a static name tag; slope/turn safe.
- **References:** [R06 Furka mountain road and switchbacks](https://commons.wikimedia.org/wiki/File:Furka_44.JPG)
- **V1.1 production blocking — P0 · 18 emyn:** Station windows (u=0–1): 0.27–0.78 conflict to guide. Use a zigzag rock gully; Gollum creeps along a ledge into foreground/midground by crawling low with uneven gait. Frodo and Sam turn and confront him; the small figure changes from tense crouch to pointing and scampers toward an apparent path. Their movement follows the indicated direction.
- **Scene-specific review / rejection gate:** Gollum is a recurring individual, not a generic goblin. Establish a distinctive hunched movement profile and warm/cold expression contrast for later appearances.

**Director’s treatment — Gollum becomes a reluctant guide**

**Route storyboard.** Break from wooded slopes into layered rocky ridges and irregular gullies. Use a compact slalom across naturally contoured grey slabs, with ledges that reveal and conceal adjoining little routes. Set the meeting in a wide gap after a tight bend, so the player sees the traveller silhouettes across the gully. The recurring Gollum figure enters on a higher ledge then descends to a lower off-track shelf. The working road continues in the indicated direction, turning along an adjacent rock wall toward the marsh. A grade-separated natural rock cut is only appropriate if it reveals the ledge without camera obstructions. The sharp signature here is zigzagging rocky corridors, not spectacle gymnastics.

**Camera blocking.** At the first opening the contrast is between upright travellers and a low, lanky moving silhouette on stone; Gollum's distinctive irregular movement is visible before the interaction. Reveal him creeping closer, then Frodo and Sam turn, briefly confront him and separate into recognisable postures. Gollum appears to reconsider; he points toward the exit route and scuttles ahead. The others step in his direction, with Sam hanging back protectively. It is important the driving camera captures the shift from uncertain threat to uneasy guide. Do not force a narrow look-down angle or represent the encounter as tiny abstract shapes in a giant landscape.

**Art and continuity.** Build the character as an original slender hunched figure, with long limbs, cautious weight shifts, expressive hands and a consistent restrained palette. Recurring gait and body proportion are more important than exact face detail; the character must remain recognisable in marsh fog, Ithilien greenery, Minas Morgul shadow and near Mount Doom. Use weathered layered stone and sparse scrub, with light catching edges and faces of the slabs. Distinct footfall textures, an unsettled breath-like original ambient sound and the wind through gully support the scene without spoken exposition.

**Producer proof.** Create a reusable original motion study of creeping, crouching, pointing, retreating, leading and disappearing poses. Test the first encounter as a simple near-midground silhouette sequence before spending on surface detail. Every later Gollum vignette should evolve these same movements rather than swap to an unrelated model. The kart should not cross the ledge occupied by the figures; outer racing lines retain the same reveal and do not skip the encounter.

### Stage 19 fangorn
**Fangorn Forest · 12–16 seconds (proposed)**

- **Story:** Merry and Pippin encounter Treebeard; Ents gather.
- **Scene direction / graphics:** Ancient forest with huge varied trunks, layered canopy, root buttresses and muted shafts of sunlight; Treebeard distinctly larger than other figures.
- **Road blocking / player viewpoint:** Follow serpentine root corridor beneath overhanging canopy; wide circle segment around Ent gathering clearing with clear inside island; exit between giant trees into plains.
- **Numbered micro-stories and supporting beats:** 19.1 small hobbits appear near looming trunk; 19.2 Treebeard unfolds and turns toward riders; 19.3 Ent gathering moves and gestures; 19.4 broad landscape reveal.
- **Audio:** Tree creaks, restrained deep vocal-like rumble, forest ambience.
- **Pass criteria:** Treebeard readable ≥3 s before apex; animated arms stay in safe envelope; Ents clearly different from static trees.
- **References:** [R02 Ancient oak, moss and twisted branches](https://commons.wikimedia.org/wiki/File:Oak_tree_in_Wistman%27s_wood._-_geograph.org.uk_-_567706.jpg)
- **V1.1 production blocking — P1 · 19 fangorn:** Station windows (u=0–1): 0.26–0.80 awakening. Treebeard first blends into trunks, then unfolds: limbs articulate, head turns towards hobbits, who beckon; other Ents turn in a readable gathering motion. Frame from a clear forest opening at an inside bend, with branch movements away from lane. Make scale contrast with hobbits deliberate.
- **Scene-specific review / rejection gate:** Don't fill the frame with static tree meshes; recognition comes from coherent body motion and the group turning. Reserve destructive attack for Orthanc.

**Director’s treatment — Fangorn awakens**

**Route storyboard.** Move from exposed rock into deep woodland whose trunks increase in scale. The track wraps around one broad rooted giant in a partially open glade, then crosses a small brook and reveals additional forest silhouettes in the middle distance. A gently elevated root-like wooden bridge above a lower shrub-lined path is a design option, but only if the passage is natural and the view of Treebeard remains uncluttered. Prefer a broad, organic bend with visible floor rather than forcing every landmark into a complete circuit. Exit through tall trees spaced to open a sightline toward Rohan.

**Camera sequence.** First frame makes the immense character ambiguous: a tree shape among other trunks, bark-like arms folded against it and smaller hobbits gathered at the base. On approach, the trunk turns, head rises and one long branch-like limb uncurls; small figures look up and beckon. The camera's natural travel and foreground parallax reinforce scale. As the road curves further, show other Ents in the far clearing turning and shifting purposefully in response, one stepping with a distinct slow, weight-bearing motion. Their assembly becomes the action; avoid showing violent attacks here prematurely. Retain at least one clear reaction from the small figures.

**Art and performance.** Original tree silhouettes vary trunk width, bark pattern, branch silhouette and foliage placement. Treebeard must be recognisable later in Isengard through a stable silhouette and movement, distinct from unmoving scenery. Animated limbs need believable joints with slow wind-up and settle; leaves and smaller branches gently follow the mass. Use cool green depth, carefully selected sun shafts and small mushrooms/moss around the road, rather than impenetrable forest darkness. Soft wood creaks and a rising rustle signal awakening, separate from the sound of stone destruction later.

**Producer gate.** Mark static tree masses and animated performers on the layout sketch; keep actor swing envelopes clear of the track and camera. Use a moving player view to establish that a character genuinely “awakens,” not that a tree is wobbling randomly. Review Treebeard's silhouette against the future Isengard counterpart. Preserve racing flow: the root bridge, if built, is a navigable stable structure rather than an uneven physics hazard, with predictable traction and clear exit well before the next turn.

### Stage 20 edoras
**Rohan · Edoras · 13–18 seconds (proposed)**

- **Story:** Return of Gandalf the White and Théoden's restoration; riders prepare for defence. Book/film strands compressed.
- **Scene direction / graphics:** Expansive grassland, hill fort, waving original banners, stepped village streets, timber Golden Hall with warm carved beam detail.
- **Road blocking / player viewpoint:** Fast open plains and uphill switchback into gate, wide ramp into Golden Hall passage; C-shaped circuit around central throne/court area then exit downhill through second gate.
- **Numbered micro-stories and supporting beats:** 20.1 riders gallop parallel; 20.2 white-robed wizard reveal; 20.3 Théoden and Éowyn at hall, posture/lighting conveys restoration; 20.4 villagers and horses prepare, optional distant warg threat beat on departure if desired, not falsely treated as already built.
- **Audio:** Wind, hoofbeats, wood hall echo, low horn-like original cue.
- **Pass criteria:** Golden Hall actually entered; Théoden and wizard stand apart in lighting; horses run outside road without clipping, doorway clear, no fighting mechanic.
- **References:** [R06 Furka mountain road and switchbacks](https://commons.wikimedia.org/wiki/File:Furka_44.JPG) · [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg)
- **V1.1 production blocking — P1 · 20 edoras:** Station windows (u=0–1): 0.28–0.64 restoration; 0.65–0.88 mobilisation. Climb past a hill town towards Golden Hall; route through sufficiently open hall/courtyard entrance to reveal a slumped king, the now-white wizard gesturing, then the king straightening and reaching for support. On exit, banners rise and riders gather. Same wizard silhouette as earlier with clearly altered light clothing.
- **Scene-specific review / rejection gate:** Avoid relying on complexion swaps or tiny expressions; use posture and response. Show hall as a space entered and exited, not simply passed in the background.

**Director’s treatment — approach and traverse Edoras**

**Route storyboard.** Reveal the hill settlement in open rolling plains, with the Golden Hall crowning its ridge. Climb a winding village lane across the hillside, gradually gaining height as buildings and horse paddocks grow below. At a natural midpoint the road can pass underneath a higher ramp or through a timber gate, revealing the real elevation difference; avoid an exaggerated jump in a populated town. Near the summit, enter a wide hall gateway or open-sided forecourt with columns framing the ceremony. Sweep around the central platform and exit through a separate arch toward a high viewpoint and rallying horse groups. The hall must be architecturally traversed, not only seen in the distance.

**Driver-eye shot list.** The open plain gives an expansive vista; approach highlights the ridge and golden roof against sky before the curving climb carries the player among buildings. At the hall, a group gathers around a seated or bowed king, whose posture is unmistakable from the road. The familiar wizard, now dressed in brighter white, steps forward and gestures calmly. The king straightens, steadies, stands or raises his hand; those around him respond with renewed posture. As the kart leaves, guards and riders gather, banners lift and preparations begin. The sequence has a readable before and after; don't require speech or tiny facial expressions at race speed.

**Original art and sound.** Use warm wooden beams, geometric carved trim, thatch or shingle roof varieties, sturdy stone retaining walls, training yards, fabric banners, hay stores and stable fences. Make the populace more active than static decorative meshes: a figure opening a stable door, a handler leading a horse or a banner unfurling as the camera passes, all fully off-road. The wizard's outfit changes but proportions, staff silhouette and mannerism remain consistent with earlier encounters. Through the hall, use warm interior lighting against cooler open sky so the threshold reads. Sound shifts from wind and hooves to hall reverberation then mobilisation.

**Producer check.** Plan the approach and summit gates with actual vertical levels and a broad camera-safe interior. Do not combine king's restoration and cavalry closeups into a confused crowded tableau: the reaction at the hall is primary, preparations on the exit are secondary. Test a longer climb only if it improves landmark scale and scene readiness; avoid generic village repetition. Preserve room for overtaking before and after the entrance and do not block progress with gates, crowds or horses.

**X-B** | **V1.3 crossing target:** the lower lane threads village buildings; as the route climbs it crosses the initial lane via a sturdy wooden/stone hillside bridge near but before the hall. Give an open side vista of the lower houses and possible trailing racers; settle the vehicle on the forecourt before the king's restoration scene. No conspicuous boost arrows or difficult jumps in town.

### Stage 21 helmsdeep
**Helm’s Deep · 16–22 seconds (proposed)**

- **Story:** Siege of the Hornburg and eventual relief; show action and dawn, not a static fortress.
- **Scene direction / graphics:** Brooding mountains, rain, dense stone ramparts, torches, defenders on parapets, dense approaching forces with stylised shields, cave glow inside.
- **Road blocking / player viewpoint:** Approach via broad causeway, pass through fortified main gate; curve down inner wall corridor, pass off-road wall breach from reinforced safe route, ascend to a widened rampart path and cross earlier lower approach on a supported span (short-hop design option), descend by safe supported ramp and enter Glittering Caves passage through second portal, emerge on sunrise ramp. No route split with unequal time.
- **Numbered micro-stories and supporting beats:** 21.1 fortress silhouette and approaching ranks; 21.2 defenders ready bows and shields as siege advances; 21.3 defenders repel siege ladders, attack falls away from safe racing lane; 21.4 wall burst and defenders regroup; 21.5 relief inside stronghold; 21.6 caves and sunrise riders.
- **Audio:** Rain, boots, original drums, distant battle ambience, muffled cave reverb, resolved light cue.
- **Pass criteria:** At least two distinct defended-wall cause/effect beats; scale of original army visible, defenders/Uruk-hai identifiable by gear/colour/silhouette without labels; two drive-through portals, no traffic blockers.
- **References:** [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg) · [R08 Rock-cut columnar architecture / monumental interior](https://commons.wikimedia.org/wiki/File:Pillars_of_the_great_Chaitya_cave_at_Karli.jpg)
- **V1.1 production blocking — P0 · 21 helmsdeep:** Station windows (u=0–1): 0.12–0.35 siege; 0.38–0.65 defence; 0.70–0.90 breach/dawn. Approach the wall through an exposed valley with distinct attacking ranks. Curve along the foot of the wall where defenders visibly push one ladder back and attackers reel; then the outside line reveals a separated wall breach with dust and rubble billowing away from the route. Travel via defended inner path/cave exit into warm dawn; defenders regroup and move onward. Use layered attacker/defender motion, not uniform random loops.
- **Scene-specific review / rejection gate:** Do not stage ladder action, breach, caves and sunrise simultaneously; retain clear track after blast. Stretch the chapter if the battle becomes a blur.

**Director’s treatment — Helm’s Deep as a multi-level fortress race**

**Route storyboard.** Adopt the user’s new concept as the preferred design study. Approach the Hornburg across the valley at lower elevation; pass through a meaningful fortress entrance with a deep gatehouse and curve into the inner grounds. Follow the base of the defended wall, watching a ladder repelled and a separate breach effect. A continuous broad ramp then climbs a masonry terrace onto a widened defensible rampart walkway (adapted for the fictional race). Follow a wall-top arc with a high panorama of the besieging formations below, and cross the earlier lower road from above on a solid stone span or carefully designed short hop. Then descend a supported, graded ramp behind the wall toward the cave entry and sunrise exit. Interpret “jump off the wall” as a brief, controlled downhill transition onto a continuous visible landing, not a large plunge. If the chosen mode cannot reliably make the hop, use a graceful stone ramp for everyone. The earlier wall corridor and cave portals remain required. The upper/lower path geometry, not a painted crossing, creates the full fortress experience.

**Camera and narrative blocking.** Valley view: dark rainy sky, fortress high ahead, defenders' torchlines and opposing forces readable in layers. As the driver enters the gate, use an aperture that reveals figures in the courtyard rather than a blank tunnel. The first inside bend gives a clear upward-forward view of defenders pushing a ladder away and attackers falling back in a non-graphic distant silhouette. A second view across the grounds shows the off-course breach with dust moving away from the route, defenders regrouping behind intact masonry. Begin the climb only once these actions are readable. From the wall, expose the landscape across the valley; lower road and trailing cars briefly visible beneath a parapet opening, with no required look downward. At the descent, maintain horizon stability and a clear landing; follow through the cave portal and emerge into dawn, with relief and gathering riders as the new emotional state.

**Production design.** Model separate real layers: lower curtain wall, gatehouse arch and roof, inner yard, stone climbing ramp, widened rampart, lower-road crossing, safe descent, cave threshold and rock-supported exit. Provide actual railings, low parapet openings at the hero view, and camera-clear overhead spans. Distinguish defenders by geometric shields and bright human garment silhouettes, attackers by heavier darker angular profiles and deliberate marching motion. Rain and smoke remain in background layers. A single spectacular breach must not alter collision, falling geometry or road width.

**Producer and race proof.** Create the top-down plan plus cutaway of entry road underneath wall crossing, climb gradient and landing envelope. Record fast and slow karts, all control modes and closely spaced arrivals. Test that the elevated portion actually feels like driving atop the fortress, and that a trailing car may pass under safely. A clean, raceable wall-top panorama matters more than a long airborne jump. Review actual climb-to-descent footage with Tim before expensive fortress asset build. This is a major chapter; allow more time if the ladder, breach, rampart and cave exit otherwise compete.

**X-J** | **V1.3 crossing target:** entrance through low gate and wall-side battle view precedes climb to rampart. After ladder and breach, use a short, gentle launch over the earlier road from the upper stone rampart (supported span fallback), then broad downhill supported landing and controlled descent to cave. No prolonged fall. Subtle full-width ramp aid is a contingency. The player sees the road below, but never loses the forward landing path.

### Stage 22 isengard
**Isengard · 14–19 seconds (proposed)**

- **Story:** Ents attack Orthanc and flood the industrial works; Saruman remains visible high above.
- **Scene direction / graphics:** Dark singular tower in broad ring wall, stripped earth, smoky pits, timber scaffolds and industrial wheels; green Ents contrasted with dark stone and flood foam.
- **Road blocking / player viewpoint:** Enter through ruined ring gate and compulsory approximately 360° full orbit of Orthanc, return above the earlier radial approach on a grade-separated solid bridge or validated brief hop. Distinct entry and departure paths at the crossover. At least three visible attack viewpoints along orbit. Pass flooded works via continuous elevated stone/timber road then exit through separate gate.
- **Numbered micro-stories and supporting beats:** 22.1 Orthanc reveals all the way from gate; 22.2 first Ent strikes wall, stone breaks away; 22.3 around tower, a second Ent lifts and throws a stone into decorative works, then another pulls structure down; 22.4 on far side water surges and wreckage breaks; 22.5 Saruman visible above overlooking devastation, exit.
- **Audio:** Wood cracking, stone rumble, water rush, original low original instrument rhythm.
- **Pass criteria:** Compulsory approximately 360° circuit with grade-separated crossover; no at-grade self-intersection, distinct attacks on multiple sides. Ents use visible wind-up/throw/impact, not random wandering. Tower scale dominates and does not repeat. No flying debris in playable lane.
- **References:** [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg) · [R07 Danube Iron Gate gorge / reference for river scale](https://commons.wikimedia.org/wiki/File:IronGate.jpg)
- **V1.1 production blocking — P0 · 22 isengard:** Station windows (u=0–1): 0.10–0.28 arrival; 0.28–0.85 continuous orbit; 0.85–0.97 aftermath. Require an approximately 360° grade-separated orbit around Orthanc, returning above the radial entry via supported bridge or validated short hop: successive sightlines show Ent A lifting and hurling a boulder into a separate industrial structure (visible impact), Ent B pushing over a scaffold, Ent C breaking a waterwork/dam; water floods lower works as tower remains standing. Tower is a fixed orientation anchor, different action zones spaced around it. Saruman's small silhouette on an elevated balcony is optional, not the focal event.
- **Scene-specific review / rejection gate:** Each action must begin before it leaves the forward side-view as car turns. Ents must physically change the environment; no walking loops. No debris/water crossing playable path, no orbit shortcut. Lengthen the orbit if necessary.

**Director’s treatment — complete circuit of Orthanc with crossover**

**Route storyboard.** Tim's preferred new topology supersedes the earlier 270–330-degree open spiral as the primary design option: enter the damaged perimeter gate on a lower radial road, follow a broad approximately 360-degree orbit of the tower and its industrial ring, then on approaching the original entry alignment climb a modest bank. Cross directly above the earlier road on a short bridge or brief designed jump, then descend onto a separate outward road leaving the flooded works. Position the crossover outside the tower's immediate footprint so the complete circuit is mandatory and the nearby earlier route is never a usable shortcut. The grade-separated design is an authored figure-eight-like route with two different elevations, not a track self-intersection. Keep the lower road structurally supported and protect it from off-track flood effects. Use bridge as the reliable default, with short-hop alternative subject to all vehicle tests.

**Four moving shots.** First quarter of lap: ring gate and tall singular tower open against smoky sky; first Ent winds up and pushes a crumbling wall, showing movement, impact and pieces falling into theatrical ground. Second quarter: industrial structures appear near a clean sightline; a different Ent lifts a heavy stone, turns, throws and a distant scaffold buckles. Third quarter: another Ent pulls at a dam or works; the obstruction gives way, water spreads from a recognisable source and lower industrial machinery becomes submerged. No damage intersects the drivable road. Last quarter: raise the kart onto the gentle crossover ramp, tower to one forward side and ruined works below; allow a natural glimpse of other cars passing underneath as the player traverses the narrow earlier alignment. At the descent, a quieter view of flood and still-standing tower closes the action. The balcony figure is an optional small narrative detail and only worthwhile if distinctly visible.

**Composition.** The tower remains visible across the ring as the orientation anchor but avoid locking the camera on it. Each quadrant offers a different scale: full tower silhouette, closer moving Ent, water channels, high outer terrain. Use original dark stone, industrial timber structures, waterwheels, smoke pockets, cut rock and broken equipment; the lane runs on clearly supported terrain. Ent motions are purposeful and heavy, not randomly wandering. Layer low water foam and debris only in scenic pockets, with a clear gap to bridge supports and under-road envelope. Original audio moves from wood/stone impacts to sustained water and wind.

**Engineer/producer proof.** Supply orbital plan with checkpoints around four quadrants, a longitudinal profile and cross-section at the overpass, identifying both roads, independent progress stations, supports, railings and camera clearance. The full circuit must still be worthwhile without other cars; they are opportunistic scenery. Test video shows at least three purposeful acts and a usable view on the crossover without steering loss, shortcut, collision, bouncing or out-of-road recovery. If the short hop cannot be guaranteed at slow and fast entry speeds, ship the permanent bridge instead. First validate orbit and sightlines in placeholder geometry; only then commission Ent animation and surroundings.

**X-J** | **V1.3 crossing target:** make the complete Orthanc ring end at a modest bank across the earlier radial entrance. Prototype a brief jump with clear lower-road glimpse and engineered supported landing, test consistent unobtrusive approach assistance as needed, fall back to solid bridge without sacrificing full circuit. Place crossing after the three principal Ent attacks, with tower and aftermath on the oblique horizon. Never allow hopping into flood or lowering checkpoint progress.

### Stage 23 marsh
**Dead Marshes · 11–15 seconds (proposed)**

- **Story:** Return to the Ring-bearer story strand; Gollum guides them through haunting wetlands.
- **Scene direction / graphics:** Blue-green stagnant water, shallow reed beds, thin mist, spectral faces suggested abstractly under translucent water; wide sky with flying shadow.
- **Road blocking / player viewpoint:** Low winding causeway with clearly edged lane; bends follow water channels, wet ground visually distinct; offer optional advisory lane to glimpse water safely.
- **Numbered micro-stories and supporting beats:** 23.1 Gollum actively guides Frodo and Sam along raised path; 23.2 beckons them away from eerie submerged lights, they follow; 23.3 distant winged shadow makes trio crouch or hurry; 23.4 Gollum points ahead toward dark mountains.
- **Audio:** Reeds, wet splashes, eerie wind and distant wing call.
- **Pass criteria:** Gollum visibly acts as guide and reacts to danger; no gore, no masked causeway. Clearly announce story strand switch after Isengard.
- **References:** [R07 Danube Iron Gate gorge / reference for river scale](https://commons.wikimedia.org/wiki/File:IronGate.jpg) · [R13 Lava field terrain, jagged volcanic rock](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg)
- **V1.1 production blocking — P1 · 23 marsh:** Station windows (u=0–1): 0.28–0.75 warning and guidance. Narrow but readable raised causeway serpentines over dark pools; Gollum leads, wheels suddenly away from a pale reflection, beckons the travellers to follow the dry bank; as a distant wing silhouette passes, all crouch or recoil. Guide retains same shape/gait from 18, while ghostly reflections stay subdued.
- **Scene-specific review / rejection gate:** The safe road should look unquestionably solid. Reflection is atmosphere, guidance and reaction are plot; avoid horror close-ups.

**Director’s treatment — the Dead Marshes guided passage**

**Route storyboard.** Descend out of the previous story thread into a low, wide, waterlogged plain by an obvious transition of light and terrain. Provide a raised continuous causeway, narrow-looking but with sufficient safe racing width and readable edges. It follows winding embankments separating still pools, with low stepping-bank scenery and occasional supportive timber spans above drainage water. No airborne crossover in fog; if the route loops close to itself, move it onto solid raised banks or clearly separated sections. The landscape beyond is visually broad but the car's path is unambiguous. A final elevation change towards cliffs prepares the Black Gate.

**Camera and action.** First reveal Gollum moving along a separate hummock or parallel ledge with the two travellers trailing. At a reachable midground pool he recoils from a pale reflection, points towards the dry route and moves onward; the others alter course in response. Keep the movement readable against open muddy ground or pale fog, not hidden in reeds. A distant wing silhouette appears above the horizon; travellers crouch or freeze briefly and then follow the guide. Subtle water reflections suggest the uncanny nature of the marsh; do not use frightening close-up imagery or make every pool a competing animation.

**Art.** Dark peat, reflected sky, sparse yellow grasses, irregular shallow water edges and low haze create a distinct muted palette. Use reflections and ripples that preserve depth and do not render the driving lane as water. A few pale wisps in controlled midground moments rather than repeating glowing sprites everywhere. Reuse the established Gollum silhouette but demonstrate a changed, purposeful behaviour: pointing, glancing, choosing where to step. Distinguish wing adversaries from eagles through silhouette and less graceful motion. Use low wind, water and a restrained distant sound cue.

**Producer check.** Run the full chapter at fastest reference pace in fog and reduced graphics. Validate the dry route reads as raised and firm, off-track pools as scenic, the guide's warning precedes the group changing direction, and the wing threat does not obscure steering. Avoid gratuitous dead road: each bend presents a new angle on the pool/raised landscape or the story. The quiet danger of this scene differs materially from Isengard's excitement; allow visual breathing room without excessive emptiness.

### Stage 24 blackgate
**The Black Gate · 12–16 seconds (proposed)**

- **Story:** The Ring-bearers observe the guarded Morannon and seek another way. The race concept traverses a passage symbolically, not claiming Frodo enters the Black Gate here.
- **Scene direction / graphics:** Two enormous dark towers, heavy moving leaves, rock walls, ash haze, ordered Orc ranks; distant mountains create scale.
- **Road blocking / player viewpoint:** Approach on long embanked road, slow bend to front gate vista, pass under a visually opening gateway along symbolic original race corridor, curve away along hidden approach; gate opening begins far ahead with all lanes clear.
- **Numbered micro-stories and supporting beats:** 24.1 dominant gate reveal; 24.2 castle doors move and ranks stream beside road; 24.3 safe through-gate race moment; 24.4 route leaves toward Ithilien (the story's characters avoid trying the gate).
- **Audio:** Low iron groan, wind, distant marching drums.
- **Pass criteria:** Architecture visible on both sides while crossing; physical race corridor never closed, no false implication of actual entry in canonical story; finale at Black Gate later is distinct if added as 32.x flashback/parallel beat.
- **References:** [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg) · [R13 Lava field terrain, jagged volcanic rock](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg)
- **V1.1 production blocking — P0 · 24 blackgate:** Station windows (u=0–1): 0.20–0.50 gates; 0.52–0.86 turn away. Open ash valley toward towering twin gate structures; heavy doors open sufficiently to reveal marching shapes and scale. Route through a monumental outer barbican or adjacent racing-only passage, clearly distinct from the main Mordor entrance. In a visible overlook the ring-bearers stop; Gollum signals and leads them toward an alternate ledge. Stage the kart's symbolic tour separately from the travellers' canonical decision not to enter here.
- **Scene-specific review / rejection gate:** Near-side gate framing and a genuine pass-under structure are essential; do not imply company successfully enters Mordor through the Black Gate now. Confirm route geometry with Tim before replacing current crossing.

**Director’s treatment — monumental Black Gate, alternate way**

**Route storyboard.** Enter an increasingly open ash-grey valley, revealing towers on either side of the actual heavily fortified gate. Drive through a genuine outer fortress passage or adapted race-only barbican opening with deep masonry overhead, preserving the impressive physical portal Tim wants without suggesting Frodo and Sam enter through the closed world gate. The main entrance is clearly a different adjacent plane. Use an exterior sweep from a raised outer ramp that may cross its lower approach via a solid buttressed bridge if this improves the views. At the raised outlook, the gate opens enough theatrically to show distant movement, but the story figures turn toward an alternative cliff path. The race road exits adjacent terrain in that direction. Avoid any two-dimensional flat facade or lane whose progress depends on decorative door timing.

**Driver-eye arrangement.** From a distance the two masses and gate crossbar provide strong horizon orientation, growing in size as the driver approaches. The race passage should become clear before the turn and have genuine depth with a roof/structural span; avoid disorienting look-alike doors. Following the drive-through, frame the main gate on the front diagonal so its theatrical panels open to a dense, moving, distant formation. Stage Gollum, Frodo and Sam on an elevated clean overlook: they stop, appear daunted by the gate, Gollum points or gestures sideways and the group turns away. As the player leaves, a rock ledge or worn trail visibly continues in the alternate direction. Do not imply a successful entry into Mordor at this point.

**Original design.** Dark rock and irregular angular fortification volumes, immense timber/metal-like door surfaces, guard silhouettes in recesses, small near-ground dry scrub and long sparse shadows for scale. Distinct layers of structure rather than repetitive flat wall texture. Keep large animated doors decorative, away from the race passage and support clearance. Footfall rhythms and low gate movement echo until the cliff path opens to greener terrain. Later Mordor/Barad-dûr should have a different palette and silhouette.

**Evidence.** Producer sketches identify true main gate, drive-through outer portal, overlook action block, alternate route and optional grade-separated road. Test the camera sees the immense gateway while inside it and also reads the rejected path afterward. Tim's preferred physical passage takes precedence over a façade-only view; however preserve the narrative distinction. Any change requiring actual completion of a new route variant, or differing leaderboard lengths, must be reported before implementation.

**X-B** | **V1.3 crossing target:** the earlier lower road traverses an original race-only outer barbican; after circling to the lookout, a supported fortress bridge crosses above that entrance road. Show the actual dark gate and traveller decision in distinct sightlines. The kart remains on the symbolic outer route; the narrative trio turns away. The bridge should feel like part of fortifications, not a standalone stunt structure.

### Stage 25 ithilien
**Ithilien · 12–16 seconds (proposed)**

- **Story:** Faramir and rangers meet the travellers at hidden refuge, Henneth Annûn.
- **Scene direction / graphics:** Green forest, sun flecks, rock gorge and a beautiful waterfall behind which refuge is concealed; torches in cave and ranger camp.
- **Road blocking / player viewpoint:** Curved forest approach, shallow water crossing beneath translucent waterfall curtain, elbow into hidden grotto with a horseshoe around ranger camp, second waterfall and ramp out.
- **Numbered micro-stories and supporting beats:** 25.1 rangers emerge and stop travellers; 25.2 waterfall entry; 25.3 Faramir questions Frodo and Sam in lit refuge; 25.4 Gollum crouches by forbidden pool, rangers discover him, Frodo intervenes in non-graphic scenic beat; 25.5 exit behind waterfall.
- **Audio:** Waterfalls, forest birds, echoes and original brief suspense-to-relief cue.
- **Pass criteria:** Faramir + travellers visible at slow bend; Gollum reappears distinct from rangers, pool beat clearly shows reveal and reaction; actual grotto.
- **References:** [R05 Alpine waterfall and vertical valley](https://commons.wikimedia.org/wiki/File:Lauterbrunnen_Waterfall.jpg) · [R08 Rock-cut columnar architecture / monumental interior](https://commons.wikimedia.org/wiki/File:Pillars_of_the_great_Chaitya_cave_at_Karli.jpg)
- **V1.1 production blocking — P1 · 25 ithilien:** Station windows (u=0–1): 0.28–0.80 hidden pool. Juxtapose green woodland/light waterfall with rangers taking cover. At a visible off-track pool Gollum reaches for food; a ranger steps into the open, Frodo places himself between them or gestures for restraint, and Gollum recoils then follows. Keep the watering place revealed by a curve, not a scene behind water spray.
- **Scene-specific review / rejection gate:** Gollum shows mistrust through retreating posture; Frodo's mediation, not merely ranger presence, is the key action. No clutter of indistinct similar characters.

**Director’s treatment — Ithilien's hidden refuge**

**Route storyboard.** Depart dry dark rock into a surprisingly green woodland with warm shafts of light. A narrow-looking but comfortably raceable road climbs gently alongside a stream, then passes under a rocky arch into a hidden valley. The waterfall and pool are revealed on an oblique sweep around the refuge rather than appearing as a flat wall directly in front. An optional short rock-supported overpass above a lower approach can create a scenic view of both levels, but the important plot action must not be blocked by waterfall spray or rocks. Exit via a higher sheltered path whose mood shifts gradually toward the next strand.

**Player-eye choreography.** First glimpse the cascade framed through foliage; the road turns toward the edge of a pool with a distinct dry bank on the far side. Rangers earlier visible in separate bushes move into view, stopping before the figures. Gollum crouches near water searching for food, a ranger notices and steps outward; Frodo enters the space between them and gestures for restraint. Gollum recoils, then grudgingly moves in the group's direction. Compose on a low sunny terrace with a clean darker backdrop and arrange performers so their gestures can be perceived from two different racing lines. Sam remains visibly protective, but neither the rangers nor the small travellers stand in the lane.

**Set direction.** The refuge should reward a driver visually after the ash and marsh scenes. Use layered trees, mossy outcrops, a clear pool with subtle reflections and rocks, a sheltered waterfall opening, small camp elements such as canvas/cooking props placed off-course. Rangers have original distinct travel clothing, soft colour contrast and purposeful cautious movement. Reuse Gollum proportions and gait from stage18, changing his posture to communicate reluctance; this is not another identical pointing animation. Sound moves from birds and waterfall to subtle human motion, then back to water at the exit.

**Producer evidence.** A top-down miniature shows waterfall, dry bank performer zones, road, safe clearances and any physical shelter passage. Film the moving scene with enough time to identify who interrupts whom and that Frodo intervenes. Avoid an exaggerated camera zoom or action occurring behind the cascade. Test waterfall transparency and noise in the HUD/road view. Add a crossing only if the raised lookout contributes a distinct visual change; this scene's intimate plot should be stronger than its scenery.

### Stage 26 dead
**Paths of the Dead · 11–15 seconds (proposed)**

- **Story:** Aragorn calls the oathbreakers; spectral army joins him.
- **Scene direction / graphics:** Narrow monumental cave threshold, uneven weathered columns, cold green/blue ghost light, multiple receding halls, silhouettes rather than horror gore.
- **Road blocking / player viewpoint:** Steep approach between cliffs, tunnel descent, 120° sweep around cavern floor where Aragorn stands with the dead; incline out through a separate arch into South Gondor vista.
- **Numbered micro-stories and supporting beats:** 26.1 mountain doorway; 26.2 spectral procession appears beside path; 26.3 Aragorn raises blade/addresses oathbreakers; 26.4 spirits follow and fade into distant light.
- **Audio:** Deep echo, airy non-verbal swell, stone creak.
- **Pass criteria:** All spectral effects avoid translucent clutter in lane; visible central figure, genuine tunnel exit; no shock effects or lost control.
- **References:** [R08 Rock-cut columnar architecture / monumental interior](https://commons.wikimedia.org/wiki/File:Pillars_of_the_great_Chaitya_cave_at_Karli.jpg)
- **V1.1 production blocking — P1 · 26 dead:** Station windows (u=0–1): 0.25–0.79 allegiance. Route around an eerie underground council space; Aragorn steps forward and raises a distinct banner or sword silhouette in a beam of light, spectral ranks gradually cease obstructive poses, then turn and follow. Use motion propagated down ranks, restrained translucency and dark rock behind.
- **Scene-specific review / rejection gate:** No ghost army clipping through karts or overwhelming track contrast. Show acceptance of allegiance, not a generic green mist.

**Director’s treatment — the oathbreakers**

**Route storyboard.** A transition subtitle or environmental cue establishes the switch to Aragorn's strand. Enter a dark mountain passage through a real carved threshold, follow a widening interior cavern path with deep recesses and a low hollow at the side, then emerge around the ceremonial space. Use a broad C-shaped turn around an elevated gathering platform with enough height to see spectral ranks beyond. A lower tunnel may pass below an earlier shelf if it creates convincing rock structure, but do not insert a jump or disorienting repeated dark corridor. The exit rises through a narrow-looking portal toward open light, giving the story a direction.

**Shot sequence.** The carved entrance gives context and scale; inside, rows of pale shapes gradually become recognisable as a gathering rather than random mist. On the clear terrace, Aragorn steps into a contrasting shaft of light, raising a distinct original symbol of leadership. First ranks turn towards him, hesitate, then change posture and pivot into a coherent following movement. The camera sees this transition propagate from near-midground to background. The spectral group should not physically surround or cross the kart; place the action on separate rock levels and let a path of ghost silhouettes appear to follow the travellers as the vehicle exits.

**Art and effects.** Use translucent silhouettes with enough opacity and edge contrast to remain legible on mobile, while maintaining unique original armour volume and posture for the ghost ranks. Rock surfaces are cold greys and muted greens, with practical road illumination that does not rely on the ghosts to light the route. Distant forms soften through depth rather than dense fog filling the camera. Introduce an original echoing cue that resolves as the group accepts Aragorn's call. Avoid horror closeups, screaming and harmful flashes.

**Production proof.** Lit blockout must show stable player route and separate spectral actor layer. With a phone view, test what a new player sees: the figures initially resist or await, then visibly agree to follow. A simple series of separate idle ghost loops does not pass. Ensure the spectral motion never suggests the racer must stop or wait, and that both close and far foreground volumes have enough overhead camera clearance. If a tunnel crossing is included, make both route planes immediately legible in daylight or carefully lit geometry.

### Stage 27 minas
**Minas Tirith · 20–27 seconds (proposed)**

- **Story:** The White City prepares for war; Gandalf and Pippin arrive, Denethor's crisis implied safely. Seven levels and citadel are a major destination.
- **Scene direction / graphics:** Layered white stone city climbs rock spur, distinct terraces, gates, arches and windows; far horizon with beacon hills, banners, White Tree against sky; streets become increasingly ceremonial.
- **Road blocking / player viewpoint:** Extended staggered switchbacks and stacked terrace ramps climb through seven functional gate portals at seven increasing elevations; supported bridges/underpasses at different elevations where routes cross in plan, no at-grade intersections; each terrace curves through buildings, culminating in court around White Tree/citadel island. Separate descending road out toward Osgiliath; grades blended to preserve traction.
- **Numbered micro-stories and supporting beats:** 27.1 panorama of tiered city; 27.2 actual ascending gates 1–3; 27.3 gates 4–6, city streets and distant lit beacons (compressed earlier event, contextual cue); 27.4 gate 7 and Citadel/White Tree; 27.5 Gandalf, Pippin and crisis implied via empty ceremonial area/smoke, no self-harm; 27.6 high panorama of Pelennor then descend.
- **Audio:** City bells, footsteps, stone hoofbeats, wind at height, warning horn-like original cue, soft relief.
- **Pass criteria:** Gate checkpoints 1–7 physically traversed in ascending order; no shortcuts; White Tree/court visible ≥3 s; minimum clear sight ahead at every ramp; city skyline prominent independent of HUD.
- **References:** [R09 Tiered fortification and ramparts, reference for layered terraces](https://commons.wikimedia.org/wiki/File:Ramparts_(fortifications)_around_Mont_Saint-Michel,_one_of_France%27s_most_recognisable_landmarks_(32880858366).jpg) · [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg)
- **V1.1 production blocking — P0 · 27 minas:** Station windows (u=0–1): 0.08–0.68 ascent; 0.72–0.90 Citadel. Give each of seven gate thresholds a different visual job: outer massive defensive arch, busy lower ring, stone workshops, terraces, winding gardens, formal upper guard court, high Citadel. The elevation climbs monotonically between gates, with glimpses down to earlier rings. At the summit reveal White Tree and guards; a messenger comes through and guards rally, linking city crisis to next battle. Prioritise architectural journey over dense extras.
- **Scene-specific review / rejection gate:** Seven physical portal/checkpoint moments and meaningful elevation, no flat repeated arch corridor; show Citadel from an open arc. Allow significantly more road time if thresholds cannot be read.

**Director’s treatment — seven levels of the White City**

**Route storyboard.** This is an urban mountain journey, not a flat architectural backdrop. Begin on the open plain below Minas Tirith, with seven visible ascending terraces and the high Citadel distinct against the white spur. Drive through all seven real gate thresholds in increasing cumulative elevation. The preferred plan winds around the city tiers with staggered semicircular ramps and compact switchbacks; where a rising upper district crosses the earlier lower street, use real masonry bridges, arches or underpasses at distinct elevations. Multiple such crossings are visually appropriate here, but avoid jumps across densely occupied streets. At each gate mark a unique arrival vista, portal depth and exit sightline. The final circuit around the White Tree court reveals the highest lookout before a separate supported descending route heads toward Osgiliath. The descent may show earlier streets below with other racers travelling on them, without reversing onto the same lane.

**Seven location beats.** Gate 1: fortified outer arch and long view up, active guards and gathering townsfolk. Gate 2: lower residential lane, windows, workshops and cart-like props well outside the road. Gate 3: broader market terrace, stonework or water trough and varied building bays, slight ramp to see the city wall beneath. Gate 4: elevated defensive overlook and a glimpse of countryside; messenger moves upwards. Gate 5: garden/quiet terrace creates breath and contrast; pale stone parapets frame a look across the earlier levels. Gate 6: ceremonial upper gate with guard movement, banners and clearer open sky. Gate 7: widen the road as the Citadel and White Tree become the dominant clean focal points. Every gate is physically traversed and individually recognisable; repeated identical arches with different names are not sufficient.

**Camera and plot.** On arrival give the player time to understand how the city climbs the mountain. Each turn changes perspective between close architecture, deeper terraces and distant plains. At the summit, Gandalf and Pippin are recognisable, a messenger arrives and guards rally; the city shifts into readiness. Frame the White Tree in a clean court with low surroundings so it is recognisable even on wide phone screens. Imply the city's crisis through reactions, smoke and hurried movement, not explicit self-harm imagery. On descent deliver a panorama towards Pelennor, with the high road overlooking the ground route for a natural crossing-of-racers moment. No stunt leap that steals the city vista.

**Art and production.** Original varied masonry, distinct gate profiles, terraces with visible retaining supports, stone stairs, parapets, shaded passage roofs, inhabited window bays, and practical light. Use white stone with enough tonal variation for depth and contrast against pavement. Adjust vertical scale deliberately; an endless corridor with identical geometric modules fails. Submit a plan and side elevation marking seven checkpoints, heights and crossing clearances, plus a moving clip demonstrating each gate and summit. Longer time budget is likely warranted; final distance requires full-route testing. All gates are raceable at every supported mode, never shared animated barriers.

**X-B** | **V1.3 crossing target:** one clearly planned upper district span crosses an earlier lower city street between the mandatory ascending gates. An open parapet or arch view gives a glimpse of real traffic below. Maintain seven ascending gates and dedicated summit descent; additional stacked city crossings are optional, not counted as required separate stages. No precarious drops in city streets.

### Stage 28 osgiliath
**Osgiliath · 12–16 seconds (proposed)**

- **Story:** Ruined river city contested by Gondor; Faramir and defenders retreat.
- **Scene direction / graphics:** Broken stone arches, shattered bridge piers, river glints, smoke from distant walls, battle soot; warm light spots in otherwise grey city.
- **Road blocking / player viewpoint:** Descend into broken streets; weave under remaining arches, cross stable bridge deck above river, follow fractured embankment and exit through ruined gate. Stone debris is decorative outside driveable envelope.
- **Numbered micro-stories and supporting beats:** 28.1 distant ruined skyline; 28.2 defender movement alongside road; 28.3 winged shadow bank overhead with buffer, Faramir visible; 28.4 open fields emerge.
- **Audio:** Water, distant battle, wind, wing rush; no distressing cries.
- **Pass criteria:** Actual river crossing and arches; Faramir/readable silhouettes not obscured by smoke; no unsafe rubble on route.
- **References:** [R07 Danube Iron Gate gorge / reference for river scale](https://commons.wikimedia.org/wiki/File:IronGate.jpg) · [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg)
- **V1.1 production blocking — P1 · 28 osgiliath:** Station windows (u=0–1): 0.27–0.78 retreat. Enter fractured riverside stone streets through an off-centre arch. Armoured defenders move from a barricade to an intact bridge-side position as a dark wing shadow passes over them; masonry dust clears to reveal the safe exit. Composition layers ruined skyline, bridge span and close moving defenders.
- **Scene-specific review / rejection gate:** No trapped driver within rubble, no identical city scenery to Minas Tirith. The defended retreat must be visible, in advance of open fields.

**Director’s treatment — ruined Osgiliath**

**Route storyboard.** Descend from the organised white-city terraces into a fractured river settlement, with uneven rooflines, broken towers and rubble in separate scenic spaces. Enter beneath a partial arch and traverse a series of short, readable bends among substantial ruined stone masses. At the river, cross a true intact bridge span with remnants of a damaged adjacent bridge visible; a later elevated connector can pass over an earlier riverbank street if it creates genuine contrast in levels. No unguided jump across dangerous water or rubble gap. The safe road continues along the embankment and emerges toward the expansive fields.

**Camera sequencing.** The first vista reveals city ruins across water, visually different from the intact tiered Minas Tirith. On approach to an open barricade, defenders move into position, then react to a passing wing-shaped shadow. A second bend exposes their retreat from a collapsed structure toward a safer bridge-side position. Frame broad readable body language and directional group motion against a pale broken wall. Do not make all NPCs run in random directions. At the bridge, water perspective provides a clear stable race line and a distant glimpse of the city and army movement. The exit opens the horizon progressively to create anticipation for Pelennor's open-field charge.

**Original art.** Rough pale masonry with broken edges, exposed timber, irregular collapsed forms, weathered steps to the river and dark water. Geometry is separated into intact playable structures versus ruined scenery: each supported road must look safe despite the surrounding devastation. Small animated dust and banner motion remain off-lane; place actual drivable edges with deliberate materials or rails. Maintain continuity of human defenders, with different battle-ready postures rather than cloned sprites. Sound from water, echoing footsteps and distant wings; the expansive field ahead introduces wider atmosphere.

**Producer check.** Submit a crossing cutaway for the bridge and riverbank road, including stable surfaces and a clear forward camera. Capture safe approaches and the defender retreat; no blocked road that looks like it should be driveable. Distinguish this location from Minas Tirith in both art and camera; reuse individual stone materials where appropriate, not intact-city layout. Do not let the spectacle of a bridge replace the required micro-story of defenders reacting and withdrawing.

**X-B** | **V1.3 crossing target:** the route races first through a ruined riverbank street at lower height, then climbs a surviving buttressed stone connector over the earlier street. It remains genuinely supported, with decorative broken arches and rubble away from the drivable corridor. Reveal retreating defenders before the climb or from a broad opening; no airborne gap across water.

### Stage 29 pelennor
**Pelennor Fields · 16–22 seconds (proposed)**

- **Story:** Rohirrim charge, mûmakil and Witch-king confrontation; civil battle shown as large-scale spectacle, family-friendly.
- **Scene direction / graphics:** Wide dawn field and city distant behind; contrasting cavalry formations, enormous elephant-like beasts with original howdahs, infantry ranks and distant fires.
- **Road blocking / player viewpoint:** Fast long downhill start into open field, banked curves through safe gaps in moving formations, broad sweep around large beast and confrontation staging area, exit via foothills. No interactive attack or rank-altering NPC obstacles.
- **Numbered micro-stories and supporting beats:** 29.1 Rohirrim gather and surge forward; 29.2 player rides WITH galloping ranks for a continuous 5–10 s shared direction, riders alongside at comparable visual speed; 29.3 beasts loom and turn in off-road battle; 29.4 winged rider swoops and banks; 29.5 Éowyn stands against Witch-king, he recoils in non-graphic defeat; 29.6 field opens.
- **Audio:** Rhythmic galloping, wind, distant original horns and percussion; volume controlled.
- **Pass criteria:** Sustained cavalry charge alongside driver for 5–10 s, not static roadside horses. Distinct cavalry, Orc, human and beast silhouettes; visible Éowyn beat without injury closeup; no collision or rank penalty.
- **References:** [R10 Colossal statues, reference for human-to-monument scale](https://commons.wikimedia.org/wiki/File:Abu_simbel.jpg) · [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg)
- **V1.1 production blocking — P0 · 29 pelennor:** Station windows (u=0–1): 0.10–0.28 gather; 0.28–0.68 charge; 0.72–0.92 confrontation. Start at a crest with riders in a long visible formation; horses accelerate down the slope beside the car for a continuous 5–10 seconds at reference speed, moving in the same direction/speed range; lines of hooves, banners and flowing motion keep the player within the charge. Reveal enormous beasts on separate terrain, then a distinct wide clearing where Éowyn's stand and the threatening rider's fall are readable. Prioritise charge over decorative enemy count.
- **Scene-specific review / rejection gate:** Never just watch riders cross once; match pacing to player progress without blocking racing line. Distinguish human cavalry and foes from silhouettes; avoid forced camera tracking or cinematic boosts.

**Director’s treatment — riding inside the Rohirrim charge**

**Route storyboard.** Give the field a dramatic opening: ascend a shallow shoulder where the camera reveals assembled horses and riders cresting a ridge against dawn. Descend along a broad flowing route in the same direction as the cavalry to create an extended shared charge. The visual race corridor is flanked by moving horse formations on separately authored, non-colliding parallel bands, one near-midground and another deeper in the field. Maintain at least five to ten seconds of continuous recognizable alongside movement; investigate ten to twelve if the existing chapter can support it, rather than stretching with empty landscape. A large gentle banked sweep changes perspective, revealing enormous beasts on separated ground, then frames Éowyn’s confrontation from an open safe curve. Exit toward the darker foothills. Prefer sustained momentum here rather than a full loop or repeated jumps; a small natural crest provides a look across the field, not a break in the shared charge.

**Camera as a participant.** Crest shot: broad horizon with rows of riders and fluttering banners beginning to move together. As the car descends, a few near-side riders accelerate into the forward/side frame, remaining recognisable for several seconds; horse legs and bodies visibly gallop, not slide. Farther formation bands move with coherent direction and varied spacing, and the ground races under the viewer. The nearest horses are always seen ahead or just to the side; the road curves sufficiently that the player can see more of their silhouettes without turning the camera. Avoid a single transversal herd crossing that lasts one second. The charge resolves into a vista of huge elephant-like beasts lumbering on separate terrain; hold their size against tiny riders. Farther ahead a winged adversary sweeps away into a separate dramatic clearing, where Éowyn's stand and defeat of the threat occur in stylised readable silhouette. These are different focal windows, not a pile of effects competing simultaneously.

**Art and motion.** Original horse, rider, tack and banner designs; believable gait cycle, asynchronous phase offsets, varied formations and stance. Near riders need intentional readable anatomy and movement first; distant formations can be lighter assets. Distinguish allied human cavalry from hostile opposing shapes with outlines, colour, movement and equipment silhouettes, not text. Use sunrise backlighting on banners, grasses and long dust trails that remain away from the lane. Large beasts are heavy and lumbering, not rigid drifting models; wing adversary differs clearly from rescue eagles. Ground materials remain visible, with restrained sound and rhythmic hoofbeats aligned to the sense of speed.

**Producer and fairness.** Build the charge reference as a continuous moving phone-camera animatic with three speed envelopes (slower driver, normal, fastest plausible). Motion bands may visually stage around individual drivers but cannot physically block the race or alter speed. Test the real duration of alongside visibility; if too short, extend the shared section before adding beasts or confrontation effects. Show trailing cars racing amid the same overall panorama, without dependence on any one car triggering the cavalry. The resulting impression should be that the racer joins the charge, not watches a distant animation cycle.

### Stage 30 morgul
**Minas Morgul · 12–16 seconds (proposed)**

- **Story:** Back to the Ring-bearers: haunted city and the army departing; preserve awareness of parallel chronology.
- **Scene direction / graphics:** Dark valley, oppressive green light behind towers, winding narrow stairs visible on side cliffs, soldiers in silhouettes.
- **Road blocking / player viewpoint:** Approach along river/valley bend, slow to reveal fortress frontage; go through an original symbolic side arch/road, curve around marching column outside lane and climb toward stair. Race path is not literal entry by Frodo.
- **Numbered micro-stories and supporting beats:** 30.1 valley fortress; 30.2 army emerges as Witch-king flies above; 30.3 Frodo and Sam shrink back by stair; Gollum gestures to hidden route and leads them upward, glancing back with suspicious expression; 30.4 escape toward pass.
- **Audio:** Layered wind, distant marching, low green-lit ambience, flutter of wings.
- **Pass criteria:** Show Gollum's shift from helpful guide to ambiguous intent, army marching and winged figure clearly contrasted; no playable obstruction.
- **References:** [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg) · [R13 Lava field terrain, jagged volcanic rock](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg)
- **V1.1 production blocking — P1 · 30 morgul:** Station windows (u=0–1): 0.22–0.58 army; 0.63–0.88 stair. Use sickly green fortress light and an immense arch opening onto marching troops moving laterally well away from lane. In a separate lit recess, Gollum motions the travellers to hide, then leads them onto a stair-like ledge climbing beside the racing road. A progressively narrower tunnel entry frames his departure.
- **Scene-specific review / rejection gate:** Avoid confusing Morgul with the Black Gate: vertical glow, stair climb, narrow contours, not a broad two-tower pass. Army movement never becomes traffic.

**Director’s treatment — Minas Morgul's marching night**

**Route storyboard.** Transition from warm open fields to enclosed cold ravines and shadowed cliffs, signalling a return to the Ring-bearer strand. Ahead, reveal the fortress as tall vertical mass and distinctive eerie green illumination, not a second Black Gate with interchangeable towers. The road curves near an actual fortified portal or outer terrace, then climbs a stair-like winding ramp beside rather than across the marching army. A grade-separated rock-supported outer bridge over an earlier approach is a plausible option if it preserves the upward vista, but do not launch the car into threatening darkness. The higher route becomes narrower-looking and slopes toward the tunnel of Cirith Ungol.

**Camera choreography.** The opening should show the fortress rising from a deep valley, its illumination reflected on surrounding ground. As the driver approaches, reveal a wide dark gateway releasing a coherent directional line of troops across a distant plain or separate lower causeway. Set the story figures on a lit side recess with a clear backdrop: Gollum gestures for Frodo and Sam to hide; they crouch; when the formation passes, Gollum points toward the high path and leads them away. Keep the army moving across the viewer's depth, not against the racing line. On the rising route, glimpse the travellers climbing the separate stairs before Gollum's silhouette slips into deeper shadow. The player’s route should feel like an adjacent race through the same story world, not a literal assault through troops.

**Art, lighting, sound.** Original narrow towering forms, layered pointed stone and contrasting sharp silhouettes; light green undertones with pale neutral road edges. Avoid flooding the entire road with saturated green or rendering enemies indistinguishable. March rhythms ripple through the background with distant low sound; then taper as the slope and tunnel approach become more intimate. Sparse torches and steps give scale; varied wall levels create a genuinely vertical destination. Distinguish the marching forces from the defending characters in earlier city battles.

**Evidence.** Plan separate army path, travellers' stair, drivable ramp and any crossover. Test that the driver understands the army is departing, the group is hiding, then following Gollum upward. A static green castle may be pretty but omits the plot; an animated army without readable concealed group also fails. All raised sections are predictable and have illuminated landing and exit paths. Preserve chapter continuity with Gollum's later disappearance and ensure the ramp does not create an unexpected at-grade crossing.

**X-B** | **V1.3 crossing target:** the fortress approach is at valley level; climb an authentic rock-supported route beside, not on, the travellers' stairs and cross over early road on a lit stone span. From above reveal the passing column in the depth and possible lower-road racers separately. Then align toward Cirith Ungol rather than diving unseen into the dark.

### Stage 31 shelob
**Cirith Ungol · 13–18 seconds (proposed)**

- **Story:** Frodo and Sam climb, meet Shelob and pass through the perilous tower/pass. Keep suspense suitable for children.
- **Scene direction / graphics:** Rock stair, narrowing tunnel, silvery webs, bluish cave, large original spider silhouette and tower gate beyond.
- **Road blocking / player viewpoint:** Switchback ascent on ramp resembling stair, tunnel under suspended webs with matte highlights, curved chamber allowing spider reveal ahead and side; escape through secondary portal toward tower gate and ash land.
- **Numbered micro-stories and supporting beats:** 31.1 steep stair ascent with Gollum leading Frodo onward; 31.2 Gollum vanishes into shadows as webs thicken; 31.3 Shelob emerges; Frodo collapses/implied incapacitation off lane; 31.4 Sam confronts spider, raises Galadriel's phial (small intense steady light, not full-frame flash); Shelob recoils from illumination then retreats as Sam defends Frodo using a non-graphic sword silhouette; 31.5 Sam recovers/continues toward tower gate.
- **Audio:** Dry clicking, cave ambience, soft rustle, sudden but volume-limited sting.
- **Pass criteria:** Two or more distinct micro-stories, Gollum departure and Shelob/Sam/phial encounter; visible light cause → spider recoil → clear passage; no gore, strobe or actual NPC collision; minimum 3 s presentation.
- **References:** [R08 Rock-cut columnar architecture / monumental interior](https://commons.wikimedia.org/wiki/File:Pillars_of_the_great_Chaitya_cave_at_Karli.jpg) · [R13 Lava field terrain, jagged volcanic rock](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg)
- **V1.1 production blocking — P0 · 31 shelob:** Station windows (u=0–1): 0.22–0.48 threat; 0.50–0.85 defence. Web-lined but navigable winding tunnel reveals Gollum's disappearing silhouette first. A many-legged silhouette emerges over a separate shelf, Frodo collapses non-graphically, Sam enters between him and creature and raises the phial established in 15. Its focused light washes over the creature; it recoils, Sam advances in defensive silhouette and it withdraws into shadow. On exit show Sam moving to Frodo/rescue direction.
- **Scene-specific review / rejection gate:** Keep eight-leg silhouette and creature scale readably distinct; light causes a visible retreat, not a random flash. No arachnid in track hitbox, no strobing. Separate threat and defence into adjacent sightlines if needed.

**Director’s treatment — Sam and the light against Shelob**

**Route storyboard.** Enter through a genuine rocky tunnel with web-like scenic forms overhead but well outside vehicle and camera clearance. Use a winding dark passage, then a broader chamber whose safe road skirts an elevated or sunken action shelf. The creature is never on the playable lane. As the kart rounds the chamber, a second sightline opens to another section of the shelf, enabling a sequential encounter rather than a single instant. Follow a well-lit safe exit toward rocky terrain. Do not include a hop, tight camera tunnel or shadow-hidden crossing in the moment of confrontation; the driver needs a stable view and steering.

**Camera sequence.** First reveal Gollum moving toward a separate crevice, slipping away from Frodo and Sam; establish the web-covered space and threat before the creature emerges. On the next bend, a broad original many-legged silhouette crawls out of a dark recess, separated from Frodo's smaller form by enough negative space to convey a threat. Frodo collapses in non-graphic silhouette. As the camera approaches the broadest opening, Sam steps between Frodo and the creature, raises the familiar phial with cool-white light, and the light travels visibly onto the creature. It recoils, Sam advances protectively and the creature retreats back into shadow. Show Sam turn to Frodo on exit; the outcome is rescue or continued care, not merely a flash in a tunnel. The phial's shape/colour and glow must be consistent with chapter15, so the payoff is immediately understandable.

**Art.** Original spider-like body with separate leg articulation, weight-bearing gait, readable frontal outline and staggered recoil; web shapes used in depth only, not across the HUD or track. Make the chamber tall enough for a clear camera follow, with uneven rocky surfaces and restrained directional light. A focused light cone or pool from the phial changes the creature's silhouette; no full-screen white burst. Use quiet, textured footsteps, distant scuttling and a restrained original resolving cue. This is a family game, so avoid graphic injury and sudden horror effects.

**Producer check.** Create an early low-poly action animatic with three actor shapes, fixed road, light volume and clear shadow recess; show threat, Frodo's fall, phial gesture, reaction and retreat in order. If needed expand the chamber or split two adjacent viewpoints without hiding the action behind a bend. Test at fast speed and reduced settings: the lighting payoff should still read without expensive shadows or particles. The creature must never clip the car or change the actual road. Approve visible causality before final art polish.

**X-U** | **V1.3 crossing lock:** first climb the outer rocky ridge across the top of the mountain, with the perspective of the valley below; curl around the flank and descend into a visible portal below that earlier ridge roadway. The entry frames the upper road and possible following cars across the opening before the roof hides them. Drive through a real wide rock-lined Shelob chamber beneath the earlier track; give Gollum, Frodo, Sam and spider separate theatrical shelves. Show Sam's light and Shelob's retreat from stable, clear road, then exit another opening towards the tower/ash plain. A later car above and an earlier car beneath can coexist without interaction. Do not add a jump inside the cave. This supersedes the earlier instruction to avoid a crossing in the chapter: avoid it *during* the confrontation, but the actual tunnel-under-ridge passage is now preferred.

### Stage 32 baraddur
**Gorgoroth · Barad-dûr · 14–19 seconds (proposed)**

- **Story:** Ring-bearers cross ash plain toward Mount Doom; Dark Tower looms. A cutaway to the final confrontation at the Black Gate may be represented as distant parallel action, not a literal detour to the tower.
- **Scene direction / graphics:** Black volcanic rubble, sharp cliffs, iron bridge, orange cracks, oppressive ash sky; huge original dark tower dominates remote horizon, distinct scale from earlier towers.
- **Road blocking / player viewpoint:** Long rolling ash plain brings tower into view, sweeping bend on stable elevated iron bridge, narrow volcanic canyon curves toward cone. Optional theatrical foreground troops outside lane; no actual visit to tower claimed in story.
- **Numbered micro-stories and supporting beats:** 32.1 ash plain and distant tower; 32.2 Gollum absent, Frodo/Sam trudge and Sam visibly steadies Frodo; 32.3 distant parallel Black Gate distraction, distinct from 24; 32.4 Mount Doom fills view.
- **Audio:** Wind, far metal clang, low original rumble, grit and ember ambience.
- **Pass criteria:** Tower landmark unmistakable and then volcano dominates; optional final battle is visually separated as parallel event; no copied film tower design or runtime hazard.
- **References:** [R07 Danube Iron Gate gorge / reference for river scale](https://commons.wikimedia.org/wiki/File:IronGate.jpg) · [R13 Lava field terrain, jagged volcanic rock](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg)
- **V1.1 production blocking — P1 · 32 baraddur:** Station windows (u=0–1): 0.22–0.79 renewed resolve. Ash plain unveils tower on a sustained high horizon, with glowing volcano further ahead. In a shoulder-side rock shelter Frodo falters, Sam takes position alongside and helps him onwards; brighten path just enough for both silhouettes. The distant tower watches over their climb; use a separate horizon cut for any later Black Gate diversion, not a compulsory detour.
- **Scene-specific review / rejection gate:** Don't make 10+ seconds of bare ash/road. Emphasise two travellers' exhausting movement, not another static tower panorama; no physical revisit to stage 24 unless explicitly approved.

**Director’s treatment — the ash plain and renewed resolve**

**Route storyboard.** Come out of the tunnel into a vast dry plain, using the contrast of openness and dark volcanic dust. The road follows broken but intact ridges with occasional sheltered passes and a visible distant tower, then gradually aligns toward the volcano. An elevated shelf or small supported bridge crossing a lower depression may provide a welcome panoramic view, but avoid making a random stunt the main event. The route is not a literal full tour of Barad-dûr; distant monumental structure and mountain orient the driver, while small near-side scenes carry the exhausted travellers onward.

**Camera choreography.** Start with tower silhouette framed through rock walls, then the plain opens to reveal its size and distant volcanic profile. The foreground road rises towards a shallow shelter beside a dark rock bank. Frodo visibly falters, Sam steps to him and supports him to stand, and the two begin moving together toward the mountain. A following bend brings the volcano more central, reinforcing their destination. The tower's distant presence should feel continuous through depth, not pop in and out with repetitive asset placement. The driver's path transitions from flat exposed ash to sloping rock and warm horizon glow before chapter33.

**Art and atmosphere.** Basalt-like angular rock, fine ash textures with subdued ground variation, earth-toned ridges and occasional distant glow; use original tower geometry with a distinctive silhouette that is clearly different from Orthanc and Minas Morgul. Layer environmental movement sparingly: ash trails along the far ground in a consistent wind direction; bits of cloth and heavy traveller posture add emotional context. Near the figures use controlled contrast so small silhouettes remain readable. Sound gradually becomes deep volcanic rumble; the landscape does not need constant battle ambience. Preserve human-sized gestures amid monumental scale.

**Producer proof.** Test whether tower, traveller resolve and volcano transition are each visible without a long empty stretch. Add winding topographic structure and meaningful landmarks rather than clone rocks endlessly. If a bridge/crossover is used, give it stable road materials against the ash and ensure the panorama occurs from the natural driving view. Keep Gollum's final reappearance for Mount Doom; earlier cues may imply following without confusing the immediate moment. The emotional beat is exhaustion and continued friendship, not just a tour of a tower.

### Stage 33 doom
**Mount Doom · 17–23 seconds (proposed)**

- **Story:** The ascent, Ring destroyed, tower and threat collapse. End of one-way version; loop continues to rescue.
- **Scene direction / graphics:** Volcano revealed from base; black rock switchbacks, glowing lava channels, cavern with high ceiling and distant fissure, bright gold flare and falling dust; contrast readable road.
- **Road blocking / player viewpoint:** Climb extended spiral or linked winding mountain switchbacks on stable road separate from lava, with supported grade-separated crossings where required; tuck into true cavern, C-bend around elevated fissure set, then continue past a safe exit or finish gate. No shared stop or mandatory collision. Decorative rock collapse off road only.
- **Numbered micro-stories and supporting beats:** 33.1 volcanic ascent; 33.2 actual cavern entrance; 33.3 Frodo hesitates with ring, Gollum rushes in and struggles in silhouette; 33.4 show distinct gold ring separating and falling into luminous fissure (not an intentional throw by Frodo in book/film; player can see it clearly go in); 33.5 advancing molten flare and multiple distant eruptions / tower collapse, dust travels away from road; 33.6 safe timed finish or escape/Ring narrative resolution.
- **Audio:** Rumbling, crackling, deep theatrical original hit, falling-away sound and moment of quiet.
- **Pass criteria:** Ring readable as an object before and during fall for ≥2 s; visible cause-and-effect after impact: light swell, volcanic plume and distant tower collapse. No flash blindness, death or forced pause. One-way finish after event; loop continues.
- **References:** [R13 Lava field terrain, jagged volcanic rock](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg)
- **V1.1 production blocking — P0 · 33 doom:** Station windows (u=0–1): 0.18–0.40 climb; 0.44–0.68 ring falls; 0.70–0.94 eruption. Run steep but safe volcanic climb into a cavern whose open side shelf frames the small struggle between Gollum and Frodo. A brief bright ring silhouette separates from their hands and drops unmistakably down towards the fissure; then lava surges, rumble grows, distant tower collapses and a volcanic plume expands on the escape vista. Do not visually imply Frodo calmly throws it. Keep car on a safe downhill outward path; timed one-way finish is AFTER the consequence.
- **Scene-specific review / rejection gate:** No instant explosion unrelated to the ring, no flash-only substitute, no collapse on racing lane. Show fall then causal aftermath in order, with extra space if needed; full loop continues to the rescue.

**Director’s treatment — spiral Mount Doom, Ring destruction and escape**

**Route storyboard.** Adopt Tim's suggestion of circling up the mountain: reveal the volcano from the ash plain, then follow a continuous climbing spiral or a series of linked ascending broad switchbacks around different flanks. Show an earlier lower section from a higher shelf so racers can glimpse one another across elevations; if the spiral crosses in plan, use a fully supported rock arch or bridge, not a gap above lava. Each rise should offer a new vista—first the volcano looming, next running lava glimpsed off-road, then a distant Barad-dûr silhouette, then the cavern opening. The ascent never requires a perilous unassisted jump. Enter the cavern through a real widened rock threshold. Inside, a slow, broad C-shaped course frames the action shelf and fissure, with a continuous safe road on separate ground. Exit via a graded descent and an open escape vista. One-way timed finish comes only after the Ring's fate and aftermath; the full journey continues towards the eagles. The outward climb and descending route may cross at different elevations via an integral rock passage, but no fall into lava.

**Driver-eye shot strip.** First establishing view: a dark massive mountain with restrained glowing channels and road cut into its flank. Next, an ascending turn opens the landscape below, adding real scale and changing camera height. At cavern entry, frame the fissure ahead on a separate shelf against warm contrasting light; Frodo and Gollum have a brief readable confrontation over the Ring using motion and original silhouettes. The viewer sees the small warm-metal circle separate in a distinct downward arc toward the luminous fissure; a controlled highlight of its movement and a clear surrounding reaction make the object legible. The consequence follows in spatial order: lava brightness and motion increase, distant rumble, a growing plume visible on the outward vista and a distant tower collapse establishing the threat's end. The Ring falls during the struggle rather than being deliberately thrown by Frodo. The player should understand the connection, not just see an indiscriminate explosion.

**Environment/animation.** Build stable basalt-like terraced road, cracks and distant lava channels that flow downhill consistently; strong separation between rocky drivable surface and molten terrain. Cave architecture is natural huge stone, openings and shadowed shelves with sufficient camera height; no strobe, opaque smoke or random rocks over the lane. Use original ring geometry, Gollum actor and traveller outfits matching earlier stages. Show volcanic plume expanding over time, far-off collapse with gravitational movement and dust that remains across scenic landscape. Sound grows from low rumble to one dignified dramatic resolution then clears enough that the escape can be understood.

**Producer gate.** Submit spiral plan and elevation profile, marking all prior-path crossing areas and stable road transitions, with the cavern actor shelf, ring drop path and exit panorama. Create a moving animatic showing the fall before the eruption and tower consequence; if the fall is tiny/offscreen, revise scale and blocking rather than adding a caption. Do not pitch camera upward during a jump, as that could erase causality. Verify the one-way finish is placed after the visible resolution and complete route continues on the correct path. More time is justified for the climb and aftermath; real duration, geometry and leaderboard version are later engineering decisions.

**X-B/X-S** | **V1.3 crossing target:** spiral around Mount Doom, use supported high stone/rock span where later spiral crosses an earlier lower climb. Offer glimpse of earlier road and cars below while looking toward volcano. Do not put a jump on the fissure approach or after Ring fall. Continue to actual cavern and supported descent, retaining the causal ring destruction, eruption and finish/epilogue transition.

### Stage 34 eagles
**The Eagles · 10–14 seconds (proposed)**

- **Story:** Rescue from volcanic ruin; visual narrative moves from threat to hope.
- **Scene direction / graphics:** Smoking rocks, pale warm sky, large original eagles contrasting against ash; distant rays through cloud.
- **Road blocking / player viewpoint:** Descending broad curves with view up at birds; optional bridge above fissure, then sweeping bend into bright opening. No flying kart or interruption unless separately approved.
- **Numbered micro-stories and supporting beats:** 34.1 eagles approach from ahead overhead; 34.2 silhouettes of Frodo and Sam at safe far rock, birds bank near them to imply rescue; 34.3 birds soar away, smoke clears.
- **Audio:** Wing beats, wind, gentle original uplifting cue.
- **Pass criteria:** Eagles visible from horizon to pass, rescue readable without cinematic lock; stable descent and lighting transition.
- **References:** [R13 Lava field terrain, jagged volcanic rock](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg)
- **V1.1 production blocking — P0 · 34 eagles:** Station windows (u=0–1): 0.25–0.80 rescue. Smoke and ridge frame the trapped figures on a side ledge. Great eagles approach from depth in coherent forward flight, bank toward them, briefly dip and lift away with the small silhouettes visibly carried or clearly leaving the ledge, then turn toward an open sky. Keep motion forward like the dragon but calm and powerful.
- **Scene-specific review / rejection gate:** The rescue cannot merely be an eagle circling overhead; show departure with travellers while the driver still sees it. No forced overhead camera or wing clipping.

**Director’s treatment — the eagles and rescue**

**Route storyboard.** Continue along an evacuation route from the volcano with a clear graded descent, then a brief comparatively open ridge outlook. The road curves around a scenic rocky shelf where the travellers are stranded well beyond the safe lane. It then travels below or alongside an open canyon wall into a calmer valley. A low, supported bridge over a lower escape route may create a final natural glimpse of other racers on staggered elevations, but no large airborne stunt that competes with the eagles. This is the start of a gentler epilogue, not a new combat stage.

**Camera choreography.** Begin with the two small travellers perched on a distant shelf against smoke clearing from the sky. Give a readable silhouette of approaching large birds flying forward from depth; their wingbeats, banks and glides have purposeful paths. One dips toward the figures, the small silhouettes move into the rescue motion and leave the shelf with the eagles, then the group climbs away toward clear sky. It should be obvious an actual rescue has happened, rather than a bird circling over an empty hillside. The driver's natural turn keeps the approach and lift in the forward side region. A brightening ridge horizon and empty shelf convey the consequence. No forced camera looks vertically into the sky or hides the road.

**Art direction.** Design the eagles as original large naturalistic avian silhouettes, with measured wing movement, clear banking and strong glide, very different from firework dragon and winged adversaries. Use distinct feather mass, calm purposeful movement and weathered brow geometry without copying a film creature. Smoke remains far and thin; gradually brighten from volcanic amber to blue daylight and green distant terrain. Keep roadway contrast clear along the ridge. The sound of wing movement and soft wind replaces eruption rumble, signalling safety.

**Producer proof.** Block eagles' world-space approach, dip, lift and exit in a side elevation as well as the driver-eye moving clip; check that wings do not clip camera or track and that the departing figures remain recognisable in silhouette. The visual rescue may use symbolic distant staging rather than close physical contact, but the shelf occupancy must visibly change. Keep pace natural and allow a short quiet after the departure. The scene's dramatic movement is the rescue, not a kart jumping off the ridge.

### Stage 35 coronation
**The King returns · 13–18 seconds (proposed)**

- **Story:** Aragorn crowned, celebration and fellowship reunion in restored city.
- **Scene direction / graphics:** Bright White City, festive white/gold banners, flowers and crowd, rebuilt gates, soft illumination of White Tree court.
- **Road blocking / player viewpoint:** Revisit lower gate approach in reverse-inspired but non-overlapping original route; climb to ceremonial court and curve 180° around dais then descend. Avoid replicating all seven gates to retain variety.
- **Numbered micro-stories and supporting beats:** 35.1 return to city in sun; 35.2 procession/crowd waves; 35.3 crowned Aragorn and Arwen at dais; 35.4 small company reunion/bows; leave among cheering citizens.
- **Audio:** Bells, crowd ambience, original celebratory fanfare.
- **Pass criteria:** Ceremony at distinct slow curved viewpoint, not same wartime dress; preserve rank. Original route permits a full finish sequence only after 39.
- **References:** [R09 Tiered fortification and ramparts, reference for layered terraces](https://commons.wikimedia.org/wiki/File:Ramparts_(fortifications)_around_Mont_Saint-Michel,_one_of_France%27s_most_recognisable_landmarks_(32880858366).jpg) · [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg)
- **V1.1 production blocking — P1 · 35 coronation:** Station windows (u=0–1): 0.28–0.76 crown. Re-enter recognisably restored white-city architecture from a new sunlit approach, angled around ceremony court. Crown is lowered in a clear gesture, king rises, crowd bows/raises banners in a wave, hobbits are acknowledged through visible turn and response. Road arcs respectfully around outside rather than through the gathering.
- **Scene-specific review / rejection gate:** Do not reuse crisis-era identical lighting/crowds; change blocking, colours and narrative state. Keep one distinct ceremonial action.

**Director’s treatment — the restored White City and coronation**

**Route storyboard.** Re-enter Minas Tirith from a different approach than chapter27, with a warm open vista of familiar layered walls. Use a ceremonial ascending street or separate upper terrace route, perhaps crossing over the previously seen lower architecture through a solid masonry arch. Drive beneath a meaningful formal entrance and around the outside of a raised court, then exit via a broad sunlit passage. Do not make the player repeat all seven gate thresholds if the narrative only needs a celebratory return; reuse architectural identity while changing orientation, lighting and activity. A real elevated passage can make the city feel lived-in rather than a repeated track, but avoid stunt jumps in the ceremony.

**Driver-eye arrangement.** On arrival familiar towers are lit warmly, with repaired or dressed surroundings and banners. A broad forecourt opens ahead, platform slightly raised and visible over low crowd silhouettes. The crown is lowered in a clear ceremonial gesture, the king rises, the crowd bows or raises banners in a coherent wave. Smaller travellers are visibly acknowledged through a turn or gesture; their posture and the surrounding reaction communicate honour without requiring reading dialogue. Follow the court arc just long enough for the outcome to be perceived, then turn toward an open street where the new state of peace is obvious. Make the ceremony the sole focal action rather than mixing fighting crowds or fireworks into this moment.

**Art.** Preserve original white stone materials and recognisable architecture, with rich but restrained ceremonial fabric, flowers, open windows and varied crowd silhouettes. Design original regal clothing and crown shapes suited to the game's stylised actors, not film-specific costume. Use low foreground people and clean sunlight on the principal figure; dynamic but small banner movement remains off-track. Sound features a subtle original celebratory atmosphere, bells and cheerful footfalls, contrasting with the urgent alarm of chapter27.

**Producer check.** Show a comparison of both city approaches and palettes, plus actual in-motion footage of the court arc and crown/result. The courtyard must feel like a newly restored state, not duplicated city meshes under a colour filter. If a high crossing is proposed, place it before or after the ceremony so it frames skyline and identifies the new route without stealing attention. Keep all NPC and ceremony state separate from path geometry. Preserve the emotional shift from peril to recovery without pausing the race.

### Stage 36 returnvalley
**Rivendell revisited · 10–14 seconds (proposed)**

- **Story:** The travellers visit the Elven sanctuary on the road home.
- **Scene direction / graphics:** Same landmark DNA as 10 but dusk/soft gold, fewer figures, waterfalls and garden terraces calmer; route direction and framing differ.
- **Road blocking / player viewpoint:** Enter via quiet hillside terrace, loop around garden rather than Council courtyard, traverse a short gallery and bridge then exit through warm meadow.
- **Numbered micro-stories and supporting beats:** 36.1 waterfall recall; 36.2 Elrond and companions wave farewell by garden; 36.3 depart under arch toward Shire.
- **Audio:** Water, soft ambience, original gentle motif variation.
- **Pass criteria:** Looks recognisably Rivendell but not identical lap; no duplicate council; readable farewell and natural transition.
- **References:** [R05 Alpine waterfall and vertical valley](https://commons.wikimedia.org/wiki/File:Lauterbrunnen_Waterfall.jpg) · [R09 Tiered fortification and ramparts, reference for layered terraces](https://commons.wikimedia.org/wiki/File:Ramparts_(fortifications)_around_Mont_Saint-Michel,_one_of_France%27s_most_recognisable_landmarks_(32880858366).jpg)
- **V1.1 production blocking — P1 · 36 returnvalley:** Station windows (u=0–1): 0.25–0.76 farewell. Revisit valley architecture from a different descending route or shifted entrance; calmer sunset, reduced crowds. Friends stop at a bridge-side glade, exchange a gesture, turn separately toward departure while a traveller waves. Make this a closure beat, not another council/static crowd.
- **Scene-specific review / rejection gate:** Reuse established architectural assets intentionally but not the same camera angles/pacing. Record visual distinction from entry chapter.

**Director’s treatment — farewell to the valley**

**Route storyboard.** Return to the valley's recognisable original bridges, pale architecture, water and trees, but approach along an alternate descending ridge or upper gallery. The road can pass over an earlier lower valley path via an elegant bridge or traverse a covered arcade before entering a small departure court. Follow a calm bend along water, exit beneath a smaller threshold and descend away from the settlement. Do not repeat the exact council route with the same actors arranged identically. The visual story is leaving a familiar destination changed by the journey.

**Camera sequence.** First, look down towards the waterfall and terraced buildings from a higher perspective than the initial arrival. As the kart descends, the rail or arches provide foreground motion and distant valley scale. The departure group is visible at an open bridge-side glade; two figures stop, exchange a brief gesture, turn separately or wave. Allow a second angle on the familiar valley as the road leaves them, but keep their farewell action ahead/oblique, not behind the camera. End on widening landscape heading towards home. A slow dramatic goodbye need not steal control; natural curves and mild road texture hold the view long enough.

**Original visual assets.** Use the same valley architecture identity, material vocabulary and waterfall motion from chapter10, with calmer sun angle and lower activity. Distinct cloth arrangement, subtle foliage colour and quieter pools of light convey the later time. Maintain character outfits where narrative continuity calls for them and visibly changed travel condition where appropriate. Use a gentle original sound reprise in instrumentation rather than borrowing existing music. Background townsfolk perform departure-related tasks in small distant groups, not a duplicate council assembly.

**Producer proof.** Compare entry and return in a two-column concept sheet showing geography, light and actor states. Reuse assets when appropriate for performance, but prove a new driving view and action. Verify actual bridge crossing if used: clear approach, support, lower-road gap and smooth descent with optional traffic glimpse. A decorative copy of the earlier arrival fails, as does a long empty valley fly-through. Keep the chapter compact while giving the farewell clear beginning and end.

### Stage 37 scouring
**The Scouring of the Shire · 12–16 seconds (proposed)**

- **Story:** Book-only return: the hobbits find the Shire altered and reclaim it; no graphic violence.
- **Scene direction / graphics:** Damaged fence, grim wheelworks/chimneys, bare-tree patches, Hobbit doors with boarded sections; gradation toward restored garden as road progresses. Saruman/ruffians optionally implied with silhouettes.
- **Road blocking / player viewpoint:** Enter through rough gate, weave along rough-surfaced village street. Sweep around central recovered lane and onward through reopened garden gate; speed variety via surface/geometry, all lanes equivalent.
- **Numbered micro-stories and supporting beats:** 37.1 homecoming initially bleak; 37.2 four hobbits stand against intimidation; 37.3 villagers reclaim town, damaged works in distance; 37.4 brighter signs of rebuilding and repaired grass.
- **Audio:** Woodwork, hammering, footsteps, music-like original hopeful ambience.
- **Pass criteria:** Recognisably a changed Shire, not another Bree; no graphic threat; distinct recovery reveal. Explain book-only event in story register.
- **References:** [R01 English cottage materials / domestic scale](https://commons.wikimedia.org/wiki/File:Thatched_cottage,_Stretton_on_Fosse.jpg) · [R04 Galleried inn and timber courtyard](https://commons.wikimedia.org/wiki/File:The_George_Inn_(7327440906).jpg)
- **V1.1 production blocking — P1 · 37 scouring:** Station windows (u=0–1): 0.18–0.47 damaged home; 0.50–0.85 reclamation. Shire shapes reappear behind damaged fences and dark industrial clutter. Returning hobbits rally residents at an off-track barricade; inhabitants pull/open a gate and clear a separate obstruction together, then visible repaired greenery emerges on exit. Mark compressed passage of time through environment transition, not a magic wipe.
- **Scene-specific review / rejection gate:** Show a change caused by the returning characters, not just an ugly generic village. Keep gate and debris away from course despite narrative obstruction.

**Director’s treatment — the Scouring and reclaimed home**

**Route storyboard.** Re-enter familiar Shire landscape but show initial alterations: rough fences, damaged gardens and intrusive industrial-looking clutter off-track. Use a different lane through small clustered homes, not the same birthday field with a dark filter. Drive through a broad village entrance or adapted underpass with visible route edges; a gentle loop around an open common brings the reclamation action into view. The group clears a village obstruction off-course, after which the player's always-open route leads towards a calmer, repaired section. Avoid a literal shared gate that must change every race lap. A short visual transition through hedged curves indicates time compression rather than homes magically rebuilding in one instant.

**Camera choreography.** First view is an unmistakably familiar shape of a round-door dwelling, but its garden is neglected and darker timber fences cross the scenery. As the kart rounds the common, returning hobbits gather residents; one signals toward an off-track barrier and others cooperate to open it or remove clutter. A cluster of residents visibly moves forward into the cleared space. The road follows a separate edge, then as the next bend opens, repaired gardens, freshly painted doors and occupied homes appear in a compressed restoration transition. The player understands that the travellers' return caused a change in the community. Avoid suggesting that the car itself bulldozes the gate.

**Art design.** Use original forms of fences, small workshops, rubble in marked scenic areas and domestic objects recognizable from the opening. Contrast industrial grey and muted earth with later warmth, fresh plants, renewed window trims and visible daily activity. Actor silhouettes should be consistent with the returning travellers; residents of varied shapes participate in meaningful simple motions, not a random crowd loop. Keep this literary epilogue distinct from the party and from siege battles: cooperative restoration rather than spectacle destruction. Use work sounds, small hammering and original cheerful ambience as palette brightens.

**Producer gate.** Capture the damaged-to-reclaimed journey in one moving clip; show cause and clear result even if the repair transition is intentionally compressed over time. Mark route furniture and decorative changes as non-colliding and resettable. If a crossing is planned in the village, ensure the lower/upper routes are independent and don't duplicate Bag End; a quiet supported bridge rather than airborne leap is suitable. Do not over-expand this emotional chapter just to include a stunt.

### Stage 38 havens
**The Grey Havens · 12–17 seconds (proposed)**

- **Story:** Frodo, Bilbo, Gandalf and Elves depart west; farewell for Sam and companions.
- **Scene direction / graphics:** Quiet silver-blue harbour at sunset, tall white-sailed vessels, stone quay with arched galleries, distant sea horizon and reflections.
- **Road blocking / player viewpoint:** Enter harbour through stone arch, long curve following waterfront and sweeping around farewell island adjacent to ship gangway. Dock itself not driveable; depart via elevated seaside promenade with sight back toward departing vessel.
- **Numbered micro-stories and supporting beats:** 38.1 harbour and sails reveal; 38.2 farewell party readable at bend; 38.3 ship cast-off animation mirrors player departure, no shared global event; 38.4 last sea vista then countryside.
- **Audio:** Gulls, water and rigging, restrained original bittersweet cue.
- **Pass criteria:** Player sees farewell group and ship depart ≥3 s, road clear of dock; no forced stop; narrative returns focus to Sam's home.
- **References:** [R07 Danube Iron Gate gorge / reference for river scale](https://commons.wikimedia.org/wiki/File:IronGate.jpg) · [R12 Historical harbour and sail silhouettes](https://commons.wikimedia.org/wiki/File:Sailing_ships_Fremantle_Harbour.jpg)
- **V1.1 production blocking — P0 · 38 havens:** Station windows (u=0–1): 0.24–0.49 farewell; 0.50–0.86 sail away. Road follows a sweeping harbour quay toward a white sail and farewell group. Close unobstructed angle shows embrace/wave; a departing ship pulls away across the forward/side bay with sail swelling and widening water gap. Bend inland only after departure is clear; Sam turns toward the home road.
- **Scene-specific review / rejection gate:** Ship must actually move and become distant, not float in place or depart behind camera. Keep this a quiet scene after spectacle; no forced wait.

**Director’s treatment — Grey Havens, the long goodbye**

**Route storyboard.** Leave familiar green hills towards a coastal harbour where the water opens to a pale horizon. Follow a gently descending headland road with a broad sweep along a quay; route physically through a harbour-side gate or passage if supported by the site's original architecture, then around an open bay outlook. Preserve a clear view of the moored ship, farewell party and departing vessel in the direction of travel. At the last bend, turn inland only after the ship's widening distance is visible. A short bridge over a harbour inlet can reinforce the route's coastal geography, but a compulsory jump would undercut the tone.

**Camera and action.** First reveal tall pale sails against a quiet sea horizon, with quay stonework foreground and smaller figures along the waterfront. On the approach, show the farewell group exchange a clear embrace or wave; some members step toward the ship while others remain on shore. As the kart follows the low seawall, the ship begins moving away under a visibly filled sail and leaves a wake; the distance between ship and quay grows across the front-side view. The remaining figure turns toward the inland road. This progression must be visible to the player before the camera turns away; the boat should not be a stationary prop disappearing behind a building.

**Art and sound.** Original ship silhouette, rigging suggestions, weathered harbour masonry, timber piles, sea mist, waves and distant gull-like shapes. Use pale silvery sunlight, restrained highlights and muted greens, with a quiet original soundscape of gentle water and footsteps. Make sails and mast movement follow a coherent wind direction. The ship detail and wake should read from the player's actual approach rather than needing a cinematic closeup. Keep the vehicle's road protected by a clear edge/wall without blocking the sightline to the shore party.

**Producer proof.** Mark the ship's start, trajectory and visible end position, and the shore scene in the road plan. Record how long a fast racer can see the expanding water gap and farewell. Local decorative movement may be staged for each driver, but avoid obvious popping/reset on subsequent arrivals. Verify no crossing at the same elevation, no ship obstructs racing and no need for a forced halt. Quiet movement and a clear goodbye are the spectacle.

### Stage 39 home
**Hobbiton · Home · 10–15 seconds (proposed)**

- **Story:** Sam returns to a restored Shire; the adventure and race conclude, with loop repeat only when mode requires.
- **Scene direction / graphics:** Green dawn and gardens, flowers and rebuilt homes; warm family gathering; same visual geography cues as stage 01, different time and atmosphere.
- **Road blocking / player viewpoint:** Follow rolling countryside, pass through garden lane over a little bridge and final bend onto finish straight. Seamless joining to stage 01 for multi-lap mode, dedicated finish celebration after completion.
- **Numbered micro-stories and supporting beats:** 39.1 green hills reveal; 39.2 restored homes and returning traveller welcomed; 39.3 final finish line, cheering characters and results after crossing; no premature control lock.
- **Audio:** Birds, brook, original home melody variation, race completion sound.
- **Pass criteria:** Finish rank calculated at real line; final stage visibly concludes story, no forced delay before timing; repeat resets only appropriate per-lap events and no duplicate reward.
- **References:** [R01 English cottage materials / domestic scale](https://commons.wikimedia.org/wiki/File:Thatched_cottage,_Stretton_on_Fosse.jpg)
- **V1.1 production blocking — P1 · 39 home:** Station windows (u=0–1): 0.20–0.76 reunion. Return through the repaired hedgerows and familiar round-door forms with bright gardens, children/family welcoming a traveller on the side of a gentle bend. He steps toward them, door opens and family gathers, echoing chapter 01 in gentler motion. Place finish line after this last visible reaction and maintain clear acceleration lane.
- **Scene-specific review / rejection gate:** Do not cut to results before reunion; celebrate after race finish, not during competitive input. No duplicate party field fireworks or recycled combat props.

**Director’s treatment — homecoming and race finish**

**Route storyboard.** Return to rolling Shire landscape along a recognisably different path, with restored hedgerows, maintained homes and familiar pastures from chapter01 seen in warm later light. A gentle last curve frames a round-doored home and its welcoming family on a garden verge. If the route reaches the original start alignment for looping practice, join only at the defined loop/finish seam, with no accidental at-grade crossing elsewhere. A quiet garden underpass or lane around the Hill may echo the Bag End structure, but do not duplicate the interior party route for a mere extension. The timing line is beyond the reunion, on a clear, wide straight with safe continuing space. Finish presentation happens after crossing it, not before.

**Driver-eye framing.** Reveal the familiar domestic scale after the harbour: low gardens, rounded homes, busy but gentle inhabitants and a visible warm doorway. The returning traveller approaches, the door opens and family emerges or moves toward him; a small embrace/welcoming gesture conveys safe homecoming. Stage them against the house with no tall fence or foliage hiding them. On the exit curve the viewer sees the group together, then the finish straight becomes visually dominant. The road, rather than the cinematic, communicates where the race ends. Preserve the player's steering through the finish and keep the post-race celebration outside competitive timing.

**Art and sound.** Reuse the opening's language of timber, stone, painted circular door forms and lived-in planting, now visibly repaired after chapter37. Small household tasks and quiet animal/bird-like motion add life. Use warm sunlight and an original gentle musical reprise; no compulsory fireworks here, because the return is intimate rather than party spectacle. The landscape should communicate completion rather than offer another escalation. The finish environment may use original game branding and clear route signals distinct from the story set.

**Producer proof.** Capture both final variants: outbound chapter33 ends after resolution, extended chapter39 finishes after the homecoming. Test timed finish and practice looping, route seam, racer ranks and continued control. No results overlay should obscure the final family action. In multiplayer capture at least one trailing racer reaching the same moment after the leader has finished. Check the restored Shire visually echoes chapter01 yet shows the changed state of the journey; avoid recycling the identical opening sequence.


## Hero sequence briefs
These are the scenes Tim explicitly wants improved; they are creative timing sketches to be refined with the engineering team.

### A. Bruinen – flood and the Riders (09)
Goal: the driver sees the Riders enter water, a flood surge, and their silhouettes carried downstream **in front of them**, before racing through a splash-lined safe crossing. A moving wall must not stop the player. Design the driver-eye composition first.

| Relative scene window | What the driver sees | Player experience |
|---|---|---|
| Early reveal | River is heard before seen; far-bank Riders approach and enter shallows | Brake naturally via wet gravel bend; still competing |
| Anticipation | Upstream foam line grows; silhouettes are clearly in its path | Steering line stays brightly defined; no mandatory stop |
| Action (2–3s) | Stylised white horse-like crests sweep across the ford, silhouettes and horses are carried away downstream | Driver crosses a safe submerged shelf, water sprays beside and ahead |
| Consequence | Water subsides, far bank empty, valley brightens | Exit at same fair pace into Rivendell |

```mermaid
flowchart LR
  A[Forest pursuit] --> B[Curved approach with river sightline]
  B --> C[Wet gravel slowdown]
  C --> D[Shallow race crossing]
  D --> E[Climb to Rivendell]
  U[Visible upstream wave] --> W[Off-lane Riders swept downstream]
  W --> F[Clear bank and spray]
  C -. view .-> W
  D -. view .-> F
```
Prompt: landscape driver-height concept sequence, original canyon and water animation, readable foam crests and dark mounted silhouettes, light contrasting splash with near-lane surface. Use real references R05/R07/R14. For story fidelity choose Glorfindel with Frodo or the film-inspired Arwen rescue variation explicitly, not inconsistent simultaneous riders. Do not reproduce a film frame; show non-graphic magical water displacement.

### B. Anduin – active raft racing and Argonath (16)
Goal: five to ten seconds of meaningful, continuous water racing between the kings rather than a passive sightseeing ride. Natural current, visible stones and manageable whitewater give each competitor choices while framing the great monuments. The race remains continuous and skilled steering can legitimately change positions; no launch queues or story-induced delay.

```mermaid
flowchart LR
  A[Land reveal of both kings] --> B[Personal boarding ramp]
  B --> C[Be on individual wooden raft]
  C --> D[Steer around first boulder]
  D --> E[Open curve between both kings]
  E --> F[Second rock or whitewater line]
  F --> G[Far-bank dock and climb]
  L[Left monument] -. framed .-> E
  R[Right monument] -. framed .-> E
```
| Beat | Design requirement |
|---|---|
| Reveal | Approach from bank; show canyon, both monument silhouettes and visible destination before boarding. |
| Board | Roll onto one wooden car-sized platform per kart, no shared boat/timer, short alignment seam at most. |
| River | Existing steering intent, curved flowing corridor, 2–3 visually readable obstacles, open monumental vista, actual racing line choices. |
| Whitewater | Foam and visible current suggest flow; predictable and non-punitive behaviour, minor recoverable hazard only if validated. |
| Land | Far-bank landing visible early; smooth alignment, immediately return normal handling and climb off the bank. |
| Fairness | Same course, obstacles and progress rules, active control may legitimately change elapsed gaps. Only short guided seam motion (if needed) is identical. No random delay or forced cinematic advantage. |

Prompt: original driver-eye concept storyboard from bank to wooden raft, through rounded rocks and natural foam, between monumental original statues and up the opposite shore. Use material and river references R07/R10/R14. The raft can be visual dressing over a continuous steerable river corridor if actual floating physics would sacrifice reliability. Do not approve a passive glide as finished.

### C. Signature micro-stories – creative blocking
| Stage | Establish | Visible action | Consequence |
|---|---|---|---|
| 01 Dragon | Launch from party area, glow approaches visibly at speed | Original dragon-firework dives / banks overhead, head leading tail, continuous trajectory | Exits onward and bursts high beyond the field; never reverse out of frame or flutter in place |
| 01 Bilbo | Host waves from clearly lit platform | Hand raises ring and puts it on | Figure visibly vanishes; surrounding guests react |
| 04 Tom | Cottage and garden open ahead | Tom dances or waves as kart arcs around central clearing | Goldberry and cottage farewell in exit framing |
| 06 Inn | Gate and sign lead to courtyard | Actual crossing through inn arch and around yard, Strider watches | Leave by rear arch |
| 07 Weathertop | Riders close on Frodo | Brief non-graphic blade contact in distant silhouette; he recoils | Strider rushes in; friends support him |
| 10 Council | Valley/bridge then platform revealed | Elrond presides and assembled company reacts | Fellowship visibly gathers for departure |
| 14 Bridge | Fire and Balrog emerge ahead | Wizard confronts it, bridge-fringe dramatic event | Company escapes via intact lane |
| 15 Phial | Galadriel at glade | She gives a small glowing phial | Ring-bearer leaves with gift; payoff in 31 |
| 17 Boromir | Hero protects hobbits | Arrows fly; he staggers and keeps defending, finally kneels, no graphic injury | Aragorn arrives; party separates |
| 18 Gollum | Creeping silhouette | Frodo and Sam confront him, he gestures onward | Gollum becomes guide |
| 21 Helm’s Deep | Troops approach, defenders brace | Ladders repelled, battle at walls, wall breach off-road | Defenders regroup; caves and sunrise |
| 22 Orthanc | Tower ahead, Ents gather | Circle the tower completely with a grade-separated return over the earlier approach; Ents swing/throw stones at separate structures; visible impact and debris safely offset | Flooded works and Saruman overlooking ruin |
| 23 Gollum | Guide leads causeway | Points away from ghost lights and reacts to winged shadow | Frodo/Sam follow |
| 25 Gollum | Hidden pool and refuge | Rangers notice Gollum; Frodo intervenes | Gollum follows reluctantly |
| 29 Charge | Riders line up ahead | Charge along with cavalry for 5–10 s; horse formation flows parallel to car | Beasts and Winged Rider in next sequence; Éowyn confronts Witch-king |
| 30 Gollum | Fortress army emerges | Hides/gestures toward stair; leads travellers | Gollum disappears into tunnel shadows |
| 31 Shelob | Webs and spider reveal | Sam raises Galadriel’s light; spider recoils, Sam defends Frodo with silhouette action | Shelob withdraws; Sam survives and goes onwards |
| 33 Ring | Cavern fissure, Ring visible | Ring falls into fissure after struggle (not deliberate throw by Frodo) | Lava swell, plume/eruption and distant tower collapse |
| 34 Eagles | Wings approach smoky ridgeline | Eagles swoop near stranded travellers | Rescue implied and sky clears |
| 38 Farewell | Ships and farewell party in view | White sail moves away offshore | Sam turns home |

## Narrative audit
Treat the game as **one scenic route interleaving separate story strands**, not an exact geographic map of Tolkien's world or an adaptation of a particular film cut. Permanent numeric chapter IDs identify the original stage block even if a new sub-beat is added. Label strand changes subtly in chapter titles or a small transition subtitle. Stage 23 occurring after 22 is a switch back to the Ring-bearers; Stage 30 switches back again. No need to force chronological repositioning now.

| Story detail / missing element | Creative treatment |
|---|---|
| Birthday versus departure gap | Stage 01 uses a visual time transition, not an assertion that Frodo leaves immediately. |
| Farmer Maggot, Buckland, Crickhollow | Stage 02 approach and departure sub-beats. If scope demands more, create explicit 01.x/02.x scenes without renumbering baseline. |
| Old Forest, Tom and Barrow-wights | Stages 03–05 before Bree, intentionally literary, not in original film trilogy. Tom's two rescues are different beats. |
| Midgewater Marshes | Stage 07 approach as short transitional wet heath; distinct from Dead Marshes. |
| Ford | Book: Glorfindel and Frodo; film adaptation uses Arwen. Pick one clearly when directing the scene; original baseline had Glorfindel. |
| Council | Stage 10 compulsory orbit, Fellowship made legible. |
| Galadriel’s phial | Stage 15 story setup, Stage 31 light payoff. |
| Gandalf the White, Théoden | Stage 20 restoration vignette; stage 19/20 transition can signal Gandalf's return. |
| Wargs | Optional brief 20.4 atmospheric pursuit—an addition only after approval. |
| Dead Marshes, Black Gate, Ithilien | Stages 23–25 present book IV thread after the Rohan branch; visually communicate switching stories. The Ring-bearers do not enter Mordor via Black Gate at stage 24. |
| Beacons | Stage 27 sight of distant beacons is a compressed parallel event, not exact chronological claim. |
| Black Gate final confrontation | Separate proposed 32.3 distant parallel event, not repeat of earlier encounter or forced additional stage. |
| Tower of Cirith Ungol and rescue | Stage 31.5 as short escape beat; if readability demands longer, approve dedicated sub-stage, preserving ID. |
| Ring destruction | Gollum and ring fall; avoid rewriting as Frodo successfully throwing ring of his own free will. |
| Homeward chapters | 34–39 retained. Show Scouring as book-only and distinguish it from film-style coronation. The Grey Havens departure occurs after rebuilding, then Sam returns. |
| Full ending | Mount Doom is stage 33 but NOT the full-loop finish. The final race ends at Hobbiton stage 39. |

Reading references for narrative checks (secondary reference, not source for copied text): [Old Forest](https://tolkiengateway.net/wiki/The_Old_Forest), [Bombadil](https://tolkiengateway.net/wiki/In_the_House_of_Tom_Bombadil), [Two Towers chapter index](https://tolkiengateway.net/wiki/Template:Ttchapters), [Scouring of the Shire](https://tolkiengateway.net/wiki/The_Scouring_of_the_Shire), [Grey Havens](https://tolkiengateway.net/wiki/The_Grey_Havens_(chapter)). Canonical review against the books should be performed before final narrative sign-off.

## Race and visual design contract
**Priority order: readable track and fair competition first; readable narrative second; spectacular detail third.** The point is not to sacrifice racing for a sequence of non-interactive films.

### Timing and route direction
- Every scene card is a map segment with unique start/end gates, mandatory traversal (no side shortcuts), reveal sightline, slow/fast flow, and authored exit. Long stages can have multiple 2s actions.
- Establish character or landmark in the distance before moving it. Stage the action in a forward/oblique sightline near the apex of a natural bend, followed by consequence on exit. Show whole body/gesture before close pass. Target ≥3s useful visibility at reference pace, measure fastest supported pace too; extend span or slow uniformly via design if necessary.
- Prioritise curvature, surface and landmark placement: wider low-grip gravel or cobbles, gentle uphill, switchbacks, hairpins, C/spiral arcs, safe bridge approach. A slowdown must be physically intelligible and consistent across modes and drivers; no arbitrary teleport or score penalty.
- Through means **through**. For inn, ford, Moria, Edoras, Helm's Deep, Minas Tirith, hidden refuge and Mount Doom, document arrival portal and exit portal on the route plan; test kart drives through them. No façade-only substitute.
- Curves must be feasible in Beginner, Intermediate, Advanced and Expert; representative inside & outside racing lines should remain safe and allow overtaking. Never add a forced camera turn or severe steering restriction to capture a landmark.
- Start countdown mandatory. Keep hero event activation away from spawn. Finish/celebration after the actual finish line, results trustworthy.

### Fairness, multiplayer and accessibility
- Race position is earned by driving. Truly guided cinematic seam/short ferry transport has identical progress/time profile, no queue, no resource capacity or storyline-induced overtake. Active Argonath raft steering and land approaches/exits are competitive; earned gains/losses allowed under the same course and handling rules. Clock and checkpoints remain continuous; don't preserve active gaps artificially.
- Cosmetic elements may be distance-triggered per driver, including wave, ring, fireworks and ship depart. Avoid globally triggered animation that only the leader sees; in multiplayer distinguish cosmetic local vignette vs shared world event. Shared vehicles or event state must be agreed by the engineers before any gameplay implications.
- For all route-altering features require equal accepted checkpoint order, versioned layout, server/client agreement, AI parity, finish times, leaderboard version isolation, reconnect behavior and lap replay. These are acceptance needs, not an implementation prescription.
- Optional lane-choice cues can reward optional local scenic activity but must not deny any driver seeing key action. No arbitrary storyline slowing applied to just one competitor; no collision with performers.
- Reduced flash/motion option; no screen obscuration, aggressive zooms, camera shake that impairs steering, excessive noise or jump scares. Fictional battles conveyed in original non-graphic silhouette choreography, no wounds/gore. Read road at mobile landscape size even in night/fog/smoke.

### Original graphic direction and asset briefs
| Asset family | Design requirement |
|---|---|
| Characters | Unique readable silhouettes at racing camera distance: wizard cart/hat and staff; elderly birthday host; bright-costumed Tom; Elrond with elegant original costume; original cloaked Rider with distinctive outline; human guards vs Uruk-hai distinguish by armour geometry, posture and colour plus weapon silhouette; different body proportion for Gollum, never rely on nameplate; Sam/Frodo matching clothes across scenes. |
| Hero creature | Ent: branch-like limbs, visible wind-up, stone lift and follow-through; Shelob: broad spider silhouette, independent leg motion, recoil from light; Balrog: original fiery silhouette with sustained motion; large eagle and winged adversary flight styles must differ. |
| Animation | Establish/anticipate/act/react/recover. Feet and wheels travel in direction of motion. Dragon accelerates head-first and banks into arc; no hovering or reversing. Rider charge gallops and maintains forward trajectory. Preview in driver camera at representative speeds. |
| Architecture | Original scale studies, handcrafted landmarks with foreground dressing, midground architecture, far silhouettes, readable portals with columns and clearance; repeating kit pieces varied with authored hero focal point. |
| Roads/terrain | Continuous, readable material transitions: earth→grass→cobble; ford gravel/water; forest roots; snow shelf; stone mine; stable river deck; city streets; ash/lava contrast; so slowdown has visual logic. |
| Lighting / effects | Gradual palette shifts from warm Shire to haunted forest, silver Rivendell, blue snow, dark mines, gold Lórien, rainy fortress, dawn field, green Morgul, ember Mordor, bright home. Water particles and fire not over road/HUD; preserve visibility and limit screen flicker. |
| Sound | Original environmental loops and subtle location/approach cues. No borrowed music, dialogue or film effects. Quiet moments and dynamic range communicate transitions. |

## Visual reference board
Reference images are independently sourced real-world material/scale inspiration; no film/game imagery. Each photo links to its source page with creator and license. The embedded previews use remote thumbnail links and may not always render in GitHub; the linked source is the durable fallback. Do not treat these pictures as production assets. Use original visual designs. Images unmodified apart from displaying a resized thumbnail.

### R01 — English cottage materials / domestic scale
[![English cottage materials / domestic scale](https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Thatched_cottage%2C_Stretton_on_Fosse.jpg/330px-Thatched_cottage%2C_Stretton_on_Fosse.jpg)](https://commons.wikimedia.org/wiki/File:Thatched_cottage,_Stretton_on_Fosse.jpg)

[Photo reference / source](https://commons.wikimedia.org/wiki/File:Thatched_cottage,_Stretton_on_Fosse.jpg) · Peter K Burian, CC BY-SA 4.0. [Licence](https://creativecommons.org/licenses/by-sa/4.0/)

### R02 — Ancient oak, moss and twisted branches
[Photo reference / source](https://commons.wikimedia.org/wiki/File:Oak_tree_in_Wistman%27s_wood._-_geograph.org.uk_-_567706.jpg) · David Ayres / Geograph, CC BY-SA 2.0. [Licence](https://creativecommons.org/licenses/by-sa/2.0/)

### R03 — West Kennet burial mound entrance
[Photo reference / source](https://commons.wikimedia.org/wiki/File:West_Kennet_Long_Barrow.jpg) · Gazimoff; license options on file page. 

### R04 — Galleried inn and timber courtyard
[![Galleried inn and timber courtyard](https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/The_George_Inn_%287327440906%29.jpg/330px-The_George_Inn_%287327440906%29.jpg)](https://commons.wikimedia.org/wiki/File:The_George_Inn_(7327440906).jpg)

[Photo reference / source](https://commons.wikimedia.org/wiki/File:The_George_Inn_(7327440906).jpg) · Reading Tom, CC BY 2.0. [Licence](https://creativecommons.org/licenses/by/2.0/)

### R05 — Alpine waterfall and vertical valley
[![Alpine waterfall and vertical valley](https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Lauterbrunnen_Waterfall.jpg/250px-Lauterbrunnen_Waterfall.jpg)](https://commons.wikimedia.org/wiki/File:Lauterbrunnen_Waterfall.jpg)

[Photo reference / source](https://commons.wikimedia.org/wiki/File:Lauterbrunnen_Waterfall.jpg) · Dghosal, CC BY-SA 4.0. [Licence](https://creativecommons.org/licenses/by-sa/4.0/)

### R06 — Furka mountain road and switchbacks
[Photo reference / source](https://commons.wikimedia.org/wiki/File:Furka_44.JPG) · Norbert Aepli, CC BY 2.5. [Licence](https://creativecommons.org/licenses/by/2.5/)

### R07 — Danube Iron Gate gorge / reference for river scale
[![Danube Iron Gate gorge / reference for river scale](https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/IronGate.jpg/330px-IronGate.jpg)](https://commons.wikimedia.org/wiki/File:IronGate.jpg)

[Photo reference / source](https://commons.wikimedia.org/wiki/File:IronGate.jpg) · Frans van Nes, public domain. 

### R08 — Rock-cut columnar architecture / monumental interior
[Photo reference / source](https://commons.wikimedia.org/wiki/File:Pillars_of_the_great_Chaitya_cave_at_Karli.jpg) · James Fergusson, 1845, public domain. 

### R09 — Tiered fortification and ramparts, reference for layered terraces
[Photo reference / source](https://commons.wikimedia.org/wiki/File:Ramparts_(fortifications)_around_Mont_Saint-Michel,_one_of_France%27s_most_recognisable_landmarks_(32880858366).jpg) · Jorge Láscar, CC BY 2.0. [Licence](https://creativecommons.org/licenses/by/2.0/)

### R10 — Colossal statues, reference for human-to-monument scale
[![Colossal statues, reference for human-to-monument scale](https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Abu_simbel.jpg/250px-Abu_simbel.jpg)](https://commons.wikimedia.org/wiki/File:Abu_simbel.jpg)

[Photo reference / source](https://commons.wikimedia.org/wiki/File:Abu_simbel.jpg) · Nermine sami, CC BY-SA 4.0. [Licence](https://creativecommons.org/licenses/by-sa/4.0/)

### R11 — Fortified city entrance, actual gate depth and walls
[Photo reference / source](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg) · Hammondtravels; see file license. 

### R12 — Historical harbour and sail silhouettes
[Photo reference / source](https://commons.wikimedia.org/wiki/File:Sailing_ships_Fremantle_Harbour.jpg) · Nixon & Merrilees / State Library of Western Australia, public domain. 

### R13 — Lava field terrain, jagged volcanic rock
[![Lava field terrain, jagged volcanic rock](https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/%C3%8D_Stampahrauni_1.jpg/330px-%C3%8D_Stampahrauni_1.jpg)](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg)

[Photo reference / source](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg) · Hornstrandir1, CC BY-SA 4.0. [Licence](https://creativecommons.org/licenses/by-sa/4.0/)

### R14 — Whitewater reference for foam and fast current
[Photo reference / source](https://commons.wikimedia.org/wiki/File:River-bugging-rapids.JPG) · Marky12356; see file license. 

## Acceptance and handoff
**Creative deliverables per stage:** micro-story shot strip (arrive/action/result), original visual reference/concept board, top-down road sketch, sections/elevation, asset and animation list, sound cues, player-view video at normal and fastest practical speed, and test note.

**Suggested review order:** 01–10 cinematic trial first (including five pre-Bree chapters), then 11–17 including raft prototype, then 18–25, 26–33, 34–39. Prioritise stage 09 and 16 as design test cases before changing the full route. Preserve original playable map until replacements pass; review independently with Tim.

**Stage status vocabulary:** proposed → concept reviewed → route blockout reviewed → animation pass → integrated → phone playtested → approved. Initialise all 39 as proposed for the rebuild, while baseline route remains playable. Do not assert approval without evidence.

| Test | Acceptance |
|---|---|
| Hero visibility | Record phone landscape approach, action and consequence for all 39; verify ≥2 s key action and roughly one every 10 s, with ≥3s useful recognition window, long charge sustained 5–10 s. If target not met, change geometry/placement/timing before marking approved. |
| Character readability | Show test still with no labels: reviewer identifies wizard, hobbits, Rider, Gollum, Uruk-hai vs human, Ent, Shelob and opposing mounts; iterate costume/scale where not distinguishable. |
| Route integrity | Every planned portal, hairpin/orbit, climb and bank follows agreed checkpoint order; no shortcuts, at-grade intersecting centreline, unplanned elevation discontinuities or scenery clipping. |
| Race integrity | Two or more humans/AI enter at different times/positions; guided cinematic seams preserve timing/order; active river reach permits earned differences by steering/obstacles under equal rules. No shared queue or scene-dependent rank anomalies; clock and results match actual path. |
| Visibility & accessibility | Test night, storm, fog, bright water, fireworks, lava and creature swoops; lane visible, no harmful strobing, input unchanged. |
| Narrative | Check event order and distinct parallel thread labels, recurring Gollum continuity, setup/payoff of phial, book-only Tom and Scouring, one-way/complete-loop distinction. |
| Devices | Test on landscape phone/tablet, tilt and manual controls. Assess performance at sparse/peak crowds and water particles; original art retains recognisable composition at reduced graphics settings. |

### V1.1 production gate — definition of done
For each chapter, put the evidence with the stage ID in its ticket/PR (not just a screenshot of the landmark). Design-only stages cannot be marked integrated or approved.
1. **Pre-asset blockout:** top-down sketch with mandatory checkpoint/portals, early reveal, aim of curve, actor/prop positions, sightline cone, clear road margin, exit; show how the player sees the action before passing it. For a reused location show a distinct later state.
2. **Animatic:** player-eye moving capture at expected fastest and slowest arrival; demonstrate anticipation, action and consequence and mark their elapsed times. Confirm P0 before committing large scenery budgets. Low-detail placeholder shapes are sufficient for this initial proof.
3. **Art pass:** supply original character silhouettes (including recurring cast/props), visual reference IDs, palettes, lighting, landmark scale, individual animation poses and movement path, essential vs optional effects, sound cues. Any extra asset must aid readability or depth; no film/game asset recreation.
4. **Integration evidence:** record landscape phone/tablet gameplay, not a cinematic render, with HUD and steering active. Capture both sides of the lane, fastest supported driving condition, and a slower/late arrival; include at least one trailing racer/AI scenario and replay. Verify no key animation is consumed by the leader, hidden by nearby cars or missed on a later lap. Testing can share a continuous full-track capture with timestamped stage markers.
5. **Story comprehension check:** show unlabeled clips to Tim or a fresh reviewer. Ask what happened and whether they recognise the principal participants; a beautiful backdrop does not pass if the action is misunderstood. If a micro-story cannot be understood, revise camera-relative blocking and staging before adding detail.
6. **Race safety check:** same mandatory route order, no story-only collision, no arbitrary race-position change, no forced camera, fair transit timing and accessible lane visibility. Record any geometry or duration deviations and their leaderboard/layout implications. Test performance and steering on the intended devices; record actual results rather than promise a target frame rate.
7. **Per-stage sign-off record:** stage ID | build/commit | normal & fast clip | route/visibility proof | micro-story understood? | fair path verified? | outstanding defects | decision. Tim approves after moving gameplay proof. Document all deviations in this master; do not draft an alternative master per engineering agent.

### Ticket / prompt format for the engineering workstream
- **Scene:** stage ID + beat ID(s), title, baseline source key.
- **Story:** one sentence explaining what changes; cast and established setup/payoff.
- **Visual:** original design board + real-world reference IDs; driver-height opening/action/result and approximate duration.
- **Route:** mandatory entry → focal turn / crossing → exit; geometry and safe area requested, not code.
- **Race:** continuous progress, sightline at normal/fast speeds, fairness and no invisible penalties.
- **Motion:** blocking and cause/effect, clear performance; ambient versus triggered, original sound.
- **Evidence:** short playthrough clip, route sketch and tests; note unresolved choices and differences from brief.
- **Review:** Tim's approval only after seeing the moving scene. Engineering work is handled in separate chat.

### Revision policy
Keep this master in the repository. Link all scene tickets to their stage ID and commit, and record proposed changes here before engineering adopts them. Baseline IDs 01–39 remain stable; add e.g. 07.1a rather than renumbering. Maintain a changelog at top or bottom. No arbitrary target of 80 stages: the checklist is driven by storytelling completeness and readability.

**Changelog:** v1.5 — Tim's 5–10-minute lap target; lower-end 39-stage nominal allocations sum to 8m34s full route and 7m27s outbound. Moria target 52s (12+18+22), preserving multiple viewpoints and roughly 10–15s visible fight. Prior upper durations are historical exploration, not permission to lengthen track. No game-code changes or measured duration claims.

**Historical changelog:** v1.4 — flagship three-chapter Moria upgrade: linked multi-level hall/bridge/tunnel route; Doors of Durin word and Watcher; correct Balin's tomb, Orcs and cave-troll action; 10–15 seconds of visible continuous Gandalf–Balrog confrontation over three changing views; original hero creature concept and movement directions, external film/photo/sculpture reference links, race/animation continuity gates. New route and timings are provisional; no game-code changes.

**Historical changelog:** v1.3 — active 5–10-second steerable Anduin rafting instead of passive glide; fifteen selected crossover stages (three underpasses, nine supported spans and three short-hop trials); mountain-top to Shelob cave underpass, same-course/earned race position rules and subtle tested full-width ramp-assistance design without arcade arrows. Supersedes former fixed transit time requirement for Argonath. No game-code changes; technical feasibility and revised overall elapsed time not yet verified.

**Historical changelog:** v1.2 — Tim's complete-circuit grade-separated crossover concept; supported bridge, optional short hop, underpass, controlled descent, spiral and water transfer design language; updated preferred routes for Bag End, Tom, Weathertop, Helm’s Deep, Isengard, Minas Tirith and Mount Doom; 39 new director’s treatments with detailed driving-camera shot sequences, original set/motion direction, crossing and race acceptance evidence. No game-code changes.

**Historical changelog:** v1.1 — creative-direction audit; 39 unique station-window action blocking briefs and individual rejection gates, scene priority, actor/prop continuity, specific prototype order, player-eye production gates, fairness clarification and provisional stretch recommendations. No game code changes.

**Historical changelog:** v1.0 — initial detailed 39-stage design, 171 numbered beats (including supporting beats), micro-story rhythm, detailed Ford & raft briefs, Tim's newest visual/story feedback, imagery references and race/visual acceptance contract. No gameplay changes.
