# Ned’s Car — Original sound design and spatial cue plan
**Version 1.0 · 21 December 2026 · Phase 2 audio design / Phase 3 mix and regression · PROPOSED**

Source: [Master storyboard](master-storyboard.md); [Visual and character continuity](visual-continuity-guide.md); [QA checklist](stage-quality-checklist.md); [Playtest scorecard](playtest-scorecard.md).

## 1. Sound supports the race and the story

Tim specifically disliked the original repetitive monotone "boop" sounds pretending to be music in the Tom scene. His feedback on graphics, foreground scale and river interaction is the quality benchmark. The soundtrack should enhance the environment and important actions, not endlessly loop a synthetic melody. Engine feedback is needed for steering and racing, but should not drown out nearby meaningful effects. We do not have an approved finished score or mix yet. Do not repurpose the film soundtrack, imitate a distinctive existing tune, clone dialogue/voices or use ripped assets; use original commissioned, self-created, public-domain/appropriately licensed sound recordings and compositions with rights verified. The film/art references are visual research, not audio licenses. No new sound files are created by this specification.

**Priorities:** (1) feedback needed to drive safely and understand race progress, (2) readable local story cues and consequences, (3) environmental texture and natural space, (4) optional original score. Muted gameplay should still tell the story through animation/visual consequence. Avoid unnecessary voiceover; if short caption is truly helpful, use restrained readable text rather than simulated film quotes. Family-friendly dramatic sound, no aggressive jumpscares or distressing realistic wounds. Maintain meaningful dynamic range without abrupt painfully loud effects.

## 2. Shared sound vocabulary and bus intent

Implement using the existing audio architecture or agreed Phase 1 interface; the following are roles, not claims that a particular audio engine, buses or API are available. Review what currently exists before replacing anything. Do not introduce a separate music system for each stage.

| Logical group | Intended audible purpose | Rules |
|---|---|---|
| Vehicle & handling | Engine/road texture, acceleration, braking/contact, steering sense where already provided | Always intelligible, follows actual speed/acceleration/surface rather than independently pitching up for spectacle. Avoid making very loud revs a soundtrack substitute. Do not change controls to manipulate sound. Preserve optional user volume controls. |
| Race feedback | Existing required start/countdown/finish and genuinely useful status cues | Brief, distinct, repeatable; no invented beeps for scenery or redundant continuous alerts. Only after actual race events. Muted race still has visual cues. |
| Local ambience | Wind, birds, stream, rain, crowds, leaves, masonry echo, ash, cave air | Continuous low-level bed by region, crossfade smoothly, natural variation and distance; no identical 2s loop announcing every chapter. |
| Story actions (hero) | Footfall, wave/splash, root movement, door opening, stone impact, horse charge, phial reaction, collapse, sail departure | Spatially associated to visible actors/objects, anticipation and consequence linked to action phase. No scene sound heard long after the player can no longer observe its source. Avoid masking race feedback. |
| Distant panorama | Fortress battle roar, city/activity, rumbling mountain, waterfall, far cavalry | Background scale, attenuated/low-detail; reserve close impact for visible event. Do not play every visible NPC at full volume. |
| Original score, optional | Very sparse original motifs and music transitions, if wanted by Tim and actually authored/licensed | Environmental version first. No claim a song exists. Never recreate the film's melodies or an identifiable game/theme. If music is not ready, favour silence/ambient texture rather than synth bleeps. |
| Accessibility | Master, engine, music, effects controls where existing; reduced intense sounds; muted gameplay | Respect user settings, avoid sudden loud jump. Visuals/HUD provide all essential race/story information. Do not require audio to know what to do. |

### Mix and dynamic range
Start with engine/race feedback clearly legible at normal play volume, ambience below competing sources, the active story cue briefly present above supporting ambience but not a blast. Treat this as relative hierarchy, not universal numeric volume settings. Test actual audio levels on phone/tablet speakers and headphones at ordinary comfortable volume, both low and high in-game settings. Audio engineer may recommend measured loudness, peak/headroom and limiter thresholds after examining existing implementation; do not present invented values as a verified standard or hard-wire values that break existing controls.

- Prefer gentle ducking of *ambience/music*, if supported, during brief hero moments; do not mute or sharply notch important engine/race cues. Do not lower engine permanently solely for a single battle.
- Avoid layers stacking 20 copies of the same horse, water or crowd sound at full amplitude. Use close, mid and far/group textures with bounded maximum audible concurrency, listener-distance attenuation and consistent stereo perspective. Nearby races may have their ordinary engine cues according to actual game; do not fake competing positions with sound.
- One intentional rising cue + one impact/reaction + natural tail conveys an action better than a constant wall of bombardment. Keep quiet chapters genuinely quiet. No gratuitous continuous percussion, repeated beeps or short alarm loops in ambience.
- Smooth regional crossfades as player enters/exits portals, valleys and water. Do not abruptly restart the soundtrack at every checkpoint. The sound of a known event recedes naturally behind a vehicle, stops if it belongs to an exited locality, and does not continue while the player is far away.
- Phone speakers lose deep bass: creature scale also needs distinct mid-range wood/stone/wind/hoof texture, not a bass-only rumble. Headphones should not make wing, flood or battle sound unexpectedly intense. Limit extremes and use benign creative foley rather than distressing audio. If hearing reduced or muted, repeat acceptance using visuals only.

### Movement, locality and triggers
Use actual action state/station and physical scene position (within the creative staging) to start cues. Global shared environment and local vignette differ: a follower arriving later should hear the appropriate local action phase, not the leader's one-off soundtrack finishing while their scene starts. Phase-linked original cue onset, response and tail must be consistent with the actor movement and visible consequence at reference/fast/slow pace. Same-driver tunnel transitions in Moria must preserve fight state; echo/reverb can narrow/muffle the still-present cue then open on the second and third view; no replay of fight-start cue each exit. Reset smoothly for new lap or replay and handle recovery/reconnect without repeated stacked cues. No audio trigger changes checkpoints/progress, modifies movement, blocks input or awards bonus. If system lacks specific spatial mixing, use a simple attenuated regional layer and time cue to the local visible state; never add deceptive sound cues suggesting a different physical route than the driver is actually on.

### Asset sources and filenames (proposed)
Use neutral folders and keys such as `audio/lotr/ambience/river-bank`, `audio/lotr/foley/stone-door`, `audio/lotr/story/hero-ford-surge` and unique variant IDs. Exact paths/formats/code are engineering decisions following approved repository conventions. Record title/key, original creator or source, license/permission, modifications, allowed use, duration, loop seam, cue onset and variation, sound group, max simultaneous instances, scene IDs, effects setting/quality and test status. Original synth design can be useful for subtle supernatural cues, but it should not resemble a loop of repeated beeps and should reinforce visible behavior. Accurately credit contributors; don't use copyrighted original songs or film recordings as temporary game assets. Use safe neutral generated/recorded placeholders identified as placeholders for animatic tests. Before release remove unlicensed or unknown-source placeholders.

## 3. Signature effects implementation intent

### A. Water: streams, waterfalls, Ford and active river
- Give nearby brook a quiet looping bed with audible orientation/distance; vary bank vs close water. As the kart crosses a shallow stream, subtle wheel splash corresponds to actual motion and entry; taper on dry exit.
- A waterfall is a real source with louder falling water nearer its base, mist and less at distance/behind shelter; not a constant roaring global loop. Rivendell's exposed waterfall, gallery/council and calmer approach have contrasting intensity. Preserve dialogue-free gesture clarity and engine.
- At Ford 09, mounted pursuit cue foreshadows before reveal; growing upstream surge heard slightly before/with visible foam, strong coherent current as silhouettes shift downstream, progressively receding splash and emptied bank. No sound-only flood or abrupt blast. Separate racing shallow-water effect and scenic debris; physical progress unaffected. Each arriving driver hears the same phase appropriate to their view.
- At Argonath 16, separate wooden boarding seam creak, river bed, wheel/raft wake, current/rock foam and quieter broad canyon. Active avoidance is indicated by visible rocks and flow; sound enhances current, not hidden navigation. Use nearby raft water swish for actual neighbouring racers when audible; no scripted boat timing. Smooth transition back to tyres on exit. Confirm actual active 5–10s target and that water sound doesn't drown engine completely or suggest a forced wait.
- Differentiate ferry 02 quiet rope/wood and small wake from majestic longer active river in 16. Flood/raft effects remain readable with muted audio.

### B. Firework dragon and disappearance
- Distant launch cue, brief original rising whoosh as firework travels head-first, bank and distant burst. Follow visible direction; subtle tail as burst passes, no looping stationary dragon drone or excessive explosion. Never use borrowed film dragon sounds.
- Bilbo's Ring gesture and disappearance use a brief restrained shimmer/air accent, crowd reacts naturally, then ambient party resumes or quiets. No separate UI bleep or loud magical alarm. Visual causality clear when muted. These are separate story windows.

### C. Moria flagship
- 12: quiet lakeside, deliberate stone seam movement, subtle local glow cue, Watcher ripple/splash, door entry/stone reverb. No copied “mellon” performance (word can be presented visually per scene, not a cloned voice).
- 13: spatial echoes flag cavern scale (avoid excessively long tails masking movement); tomb pause, approaching group footfalls, heavy cave-troll step/wind-up/response. Keep voice-like ambience optional and no recognizable film dialogue.
- 14: low gathering rumble before monster appears; heavy body step, coherent fire/air movement accompanying an original sweep, Gandalf's restrained local light counter, rock strain and separate scenic bridge fracture. A quieter aftermath marks loss and flight to daylight. A/B/C driver views of one battle: for one driver, same evolving encounter phase across two tunnel passages, attenuate/reverberate rather than reset. Do not burst louder at every tunnel exit. At normal speed preserve ~10–15 seconds of cumulative visible battle in a ~22s chapter, and target whole Moria ~52s. Sounds support actual changes and don't replace wizard reaction. At late arrival, phase-consistent audio and same readable outcome for that driver.
- Distinguish troll mass (solid slow steps; nearby impact) from Balrog (deep reverberating rumble, fire and slow mass) versus Ents (wood and leafy strain). No monstrous constant howl.

### D. Ents, siege and charge
- 21 rain/exposed approach, defenders and ladder scraping/repelled response, separate muted breach/stone impact, cave dampening and dawn wind. No on-road explosion or excessive realistic war sounds.
- 22 wood creak and heavy deliberate wind-up precede each Ent strike; stone/wood break in the same view, then water released from coherent source. Three or more distinct zone sounds along continuous full orbit; no global loop repeating every zone. Scenic debris and surge stay off road. Crossover after key attacks: road/tyre transition only, subtle natural ramp assistance if engineering uses it, no spectacle power-up notification.
- 29 distant hoof rhythm grows to layered near/far cadence as riders join the same direction for actual 5–10 seconds. Stagger hoofbeat phases, coherent gait; mix closest few and broad group rather than many identical horse samples. Keep array of mounts visually moving, replace loud background with wind/engine clarity. Separate off-track giant beast footfall and wing cue in later open window; original restrained Éowyn/Witch-king reaction sound, no screams or copied horn/music.
- 17 and other battles: keep effects stylised distant contact and defensive movement; no graphic injury Foley. Quiet breathing space after evidence of action to indicate emotional state.

### E. Phial, Shelob, Ring and volcanic resolution
- Give phial handover in 15 a subtle recognizable cool, short original spatial shimmer or material sound; optional and quiet, no pitched synthetic beep. Use the same restrained timbre and continuous glow association in 31. A local steady light cue supports the recoil; no strobe, horror sting or scream.
- 31 tunnel ambience and mild scuttle precede big creature. Gollum leaves, Sam steps between Frodo and creature, phial/short sound → recoil/retreat → tunnel clears. The payoff must be visible without sound. Avoid startling sudden peak or high-frequency scratching at uncomfortable levels.
- 33 distant volcanic floor, rumble gradually grows as route climbs. The Ring falls into fissure in a specific visible action, small distinctive cue and then molten rise, plume/gravity collapse and quieter echo. Use distinct short low/high textures to mark causal order, not an unexplained generic explosion. Stable racing route; one-way finish only after story outcome; complete route continues to eagles.
- 34 large purposeful wingbeat/air, fading smoke and calmer field; distinguish from dragon's rocket/firework and threatening winged rider. 35 restored city activity; 38 ship and waves depart; 39 welcoming domestic ambience and correct race finish cue after line, not before.
- End quietly and ideally reprised original environmental feeling. If original score composed later, optional quiet thematic return; no famous film theme.

## 4. Stage cue sheet

Nominal chapter allocations match v1.5. Time cues to driver-visible windows in master, not fixed global seconds. At most a few intentional foreground cues per short chapter plus continuous environment. In the table, the **hero cue** tracks the visible action and result; listed cues are proposed audio design, not files or proof of implementation.
| ID · location | Nominal | Ambience / perspective | Hero cue · anticipation → action/response | Exit / tails and mix |
|---|---:|---|---|---|
| 01 · Hobbiton | 18s | birds, hoof/cart wheels, kitchen room tone and joyful crowd | launch whistle → rising sweep → distant burst; party hush → surprise murmur | calmer road after party, no repetitive music beep |
| 02 · Brandywine River | 10s | reeds, water lap, distant hooves | approaching hoof rhythm → wood/rope creak → water gap and receding pursuit | footstep/wood gives way to bank ambience |
| 03 · Old Forest | 12s | leaves, damp forest, distant brook | slow wood strain → Tom's arrival cue → roots relax, sound releases | brook and birds return toward cottage |
| 04 · Tom Bombadil | 12s | brook, birds, footfalls, cottage garden | two-step movement/cloth and footsteps, gentle original hummed texture only if suitable | garden ambience, no monotone boop sequence |
| 05 · Barrow-downs | 12s | wind over grass, muffled cave tone | low distant resonance → warm arrival → spectre recedes | open daylight wind, quiet |
| 06 · Bree | 13s | village, doors, stable, quiet chatter | sign creak, arch reverb, purposeful footsteps/door | darker road and distant hooves |
| 07 · Weathertop | 10s | open heath wind, low campfire | distant hoofbeats, restrained contact cue, sudden light movement | wind and hurried retreat; no injury audio |
| 08 · Trollshaws | 9s | woodland leaves, birds, stream distance | short footstep halt and pointing; distant approaching horse | growing river and hoofbeats |
| 09 · Ford of Bruinen | 15s | river flow, gravel, hooves | rising water roar → layered crest/splash → receding wash; horse motion subdued | valley river fades softer; no huge sound peak |
| 10 · Rivendell | 18s | waterfall bed, birds, gentle wind in galleries | close water mist and masonry footfalls; council quieter, original soft motif optional | open valley/panorama; perspective-dependent water volume |
| 11 · Caradhras | 12s | mountain wind, crunchy gravel/snow | wind grows → distant powder slide → group turns | wind eases, rocky low resonance toward lake |
| 12 · Doors of Durin | 12s | still lake, subdued wind | soft stone ring/shift → deep door creak → water ripple/splash | cave reverb grows, footsteps and stone |
| 13 · Dwarrowdelf | 18s | stone echoes, occasional distant footfalls | tomb quiet → approaching group rhythm → troll heavy steps/swing/callback | foreshadow rumble, no repetitive synthetic drums |
| 14 · Khazad-dûm | 22s | deep cavern, restrained embers | rising rumble, heavy steps, fiery motion, staff counter/retreat, distant fracture | tunnel muffles ongoing fight then daylight wind; no borrowed dialogue |
| 15 · Lothlórien | 11s | golden leaves, water, gentle woodland | quiet cloth/steps, delicate steady original light cue | river wash begins, no jingle spam |
| 16 · Argonath | 18s | flowing river, light wind, occasional distant birds | board wood creak → current/foam by rocks → calm magnificent span → ramp/tyres | river decreases as car climbs |
| 17 · Amon Hen | 11s | woodland, stone, breezy shore | brief non-graphic arrow rush/impact; protective action and quiet aftermath | quieter leaves/steps, emotional pause without forced stop |
| 18 · Emyn Muil | 9s | scree wind, dry stone | light scrambling footfall → group turn → directional scuttle | guiding footsteps recede toward marsh |
| 19 · Fangorn | 12s | large trees, leaves, soft wood strain | deep creaks → purposeful heavy step → gathering rustle | woodland opens toward wind |
| 20 · Edoras | 13s | wind, horses, town and hall reverb | hoof rhythm; restrained restoration cue, clothing movement and rally | open wind and distant preparations |
| 21 · Helm’s Deep | 16s | rain, wind, distant group movement | ladder scrape → fall; stone rumble/breach; defenders rally | cave dampening → dawn and hoofbeats |
| 22 · Isengard | 14s | smoky worksite wind, restrained machinery-like creaks | heavy stone lift/impact, wood strain, dam breaks, growing water | flood rush recedes, quieter aftermath |
| 23 · Dead Marshes | 11s | peat water, muted wind, sparse insect ambience | soft water ripple, scuttle and distant wing movement | dry ground / approaching valley |
| 24 · Black Gate | 12s | open ash wind, gate echo | heavy distant door grind, marching rhythm, guide gesture | cliff wind changes to sheltered greenery |
| 25 · Ithilien | 12s | green woodland, stream and waterfall | ranger footsteps stop, subtle water/cloth; group response | waterfall fade into transition |
| 26 · Paths of the Dead | 11s | underground wind, echoing space | restrained spectral rustle → leadership cue → coherent movement | echo falls away into daylight |
| 27 · Minas Tirith | 20s | city bells, footsteps, stone wind at height | gate acoustics vary; messenger/guard rally, distant warning atmosphere | wide Pelennor wind |
| 28 · Osgiliath | 12s | river, stone echoes, dust/wind | distant wing sweep, footsteps change direction | open plains and approaching horses |
| 29 · Pelennor Fields | 16s | wide wind, distant galloping starts | hoof cadence builds → sustained layered charge → heavy beast footfall → restrained clash | resolve into foothills; no borrowed horn theme |
| 30 · Minas Morgul | 12s | ravine, distant marching, cold air | growing synchronized march, wing silhouette cue, then quieter scuttle | tunnel acoustics tighten |
| 31 · Shelob | 13s | cave air, subdued scuttle | creature movement → Sam step and steady light tone → recoil retreat | footsteps towards exit, no jump scare |
| 32 · Barad-dûr | 14s | ash wind, distant low rumble | laboured but gentle footsteps, companion response | deep volcanic ambience develops |
| 33 · Mount Doom | 17s | basalt wind, deep volcanic rumble | restrained struggle, distinct fall cue → lava rumble → distant collapse | quiet release then escape air; no strobe/acoustic blast |
| 34 · The Eagles | 10s | clearing wind, smoke fading | large rhythmic wings → bank/dip → receding glide | calm air and light |
| 35 · Coronation | 13s | restored city bells, soft crowds | ceremonial movement, crowd rises/cheers, original restrained music if desired | street peace and travel |
| 36 · Return valley | 10s | waterfalls, gentle birds, evening breeze | soft footsteps, farewell response | familiar water sound recedes |
| 37 · Scouring | 12s | muted domestic sounds, wind, distant work | residents cooperate, timber gate/repair sound; activity brightens | birds and home ambience return |
| 38 · Grey Havens | 12s | coastal breeze, gentle water, distant cries of seabirds | soft footfalls/cloth, rope/wood, sail movement and receding wash | quiet inland breeze, no overpowering fanfare |
| 39 · Home | 10s | birds, gardens, village ambience | door opens, welcoming steps/cheer, finish feedback after line | reprise of original opening texture if wanted; clean loop/results |

## 5. Crossfade and continuity checks

Region transition groups reflect the race's route, not source asset bundles that must be loaded blindly:
| Transition | Desired cue |
|---|---|
| 01→02→03→04 | Party recedes into fields and pursuit; wood closes in; willow tension releases to warm brook/garden; no tune abruptly resetting on each locale. |
| 05→06→07→08→09→10 | Eerie hill-to-warm inn, exposed heath, woodland and hoofbeats, increasing river then bright valley; appropriate attenuation through door and terrain. |
| 11→12→13→14→15→16 | Snow wind fades at lake; echo in underground space, Moria phase continuity through tunnels; loss and exit quiet; calm golden forest then moving river. |
| 17→18→19→20→21→22 | Defence quiet, rock guiding, woodland/Ent gathering, rider preparation, battle and flood; story-thread change marked by environment not overbearing voiceover. |
| 23→24→25→26→27→28→29 | Peat and gate, hidden refuge, dark ghost chamber, open city streets, ruined river and broad charge; keep differing architecture acoustics/act cues. |
| 30→31→32→33→34 | March fades into narrower cave; phial payoff; exposed ash rumble, Ring fall and consequence, calm rescue wind. |
| 35→36→37→38→39 | Celebratory city, valley farewell; damaged then reclaimed Shire, harbour quiet, final welcome. Correct variant finish; no abrupt track restart mid-farewell. |

## 6. Audio QA cases

- [ ] Run each chapter at normal/fast speed, muted first to confirm action comprehension, then audio on. Note clipping, timing, abrupt starts/stops and any irrelevant or repeated cue.
- [ ] Test a slower or trailing player, including second lap or replay. No leader consumes sound event, no duplicated layers when re-entering a zone, no restart of A/B/C Balrog battle when tunnel exits.
- [ ] Enter/exit water slowly and fast, steer raft near/away from rocks, dock and ordinary engine feedback restored. Verify no roar masking steering or actual race status and no phantom splash on dry terrain.
- [ ] Run 01 dragon/disappearance, 09 Ford, 14 battle, 22 Ent attacks/flood, 29 charge, 31 phial and 33 destruction with engine and normal ambience on. Confirm hero cue supports action without masking control-important feedback, without excessively loud peaks/frequency discomfort.
- [ ] Test the Tom scene specifically: no monotonous artificial boop loop. Readable stream/steps and contextual interaction are more appropriate than fake music. User can set device/game volumes; do not categorically remove engine sound.
- [ ] Test headphones and phone/tablet speakers at the ordinary comfortable levels the player chooses. Log actual device/settings and measured clipping/headroom (if available); no imaginary numeric output reading. Test reduced effects/master/mute settings where supported, including if music disabled while engine/effects enabled.
- [ ] In stacked road tests compare view above and below, reverb/occlusion cues from real road volume, one car above another; sound cannot falsely suggest current route level or alter timing.
- [ ] Verify all music, ambience, foley, sounds and voice assets have original or documented permitted provenance. Replace unapproved placeholder sounds. No film theme, voices or extracted film effects.
- [ ] At each finish variant, ensure finish audio/results start after actual finish crossing and final story action, not early because of chapter trigger. Test reopening, replay and route loop. No cue pile-up at reconnect.
- [ ] Document mix and actual tested clip/device in [scorecard](playtest-scorecard.md). Any unacceptable sound masking steering or intense harmful peak is release blocker; missing optional original music is not.

**Review record:** stage | sound ID(s) and provenance | commit | mode/device/settings | expected trigger and observed clip time | late/replay proof | mix/clarity | defect ID | retest/disposition. All values are TBD until actual evidence. QA should prefer one normal-pace continuous pass with timestamps plus targeted fast/slow and multiplayer clips for key scenes over repetitive false passes.

**Revision history:** v1.0 — shared original audio vocabulary, water and hero-event cues, 39-stage cue sheet, phase continuity and accessibility/mix/evidence rules. No actual audio asset, code, mix or live audio test created by this document.
