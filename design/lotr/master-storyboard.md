# Ned’s Car — Tim’s Lord of the Rings | Master cinematic storyboard
**Version 1.0 · 20 December 2026 · DESIGN ONLY · Tim / storytelling workstream**

This is the authoritative **proposed** creative brief for the cinematic rebuild, not an assertion that these scenes already exist. The 39 chapter IDs are inherited from the current playable low-poly map; don't renumber them. New numbered sub-scenes are explicit micro-stories or supporting beats. No playable files have been modified by this document. Engineering remains a separate workstream; the directions below are requirements and prompts, not implementation.

**Navigation:** [39-stage index](#stage-register) · [Detailed stage cards](#stage-cards) · [Hero sequence briefs](#hero-sequence-briefs) · [Narrative audit](#narrative-audit) · [Race and visual design contract](#race-and-visual-design-contract) · [Visual reference board](#visual-reference-board) · [Acceptance and handoff](#acceptance-and-handoff)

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
- Proposed nominal stage budgets total 8m15s–11m17s for full loop, 7m08s–9m43s for outbound, 2m09s–2m56s for first ten. These are creative pacing estimates for a continuous drive at reference speed, not measured times or forced waits. Tune after a real-device playthrough.

## Stage register
Status of every card: **design proposed; baseline location is in existing coded route; individual visuals and actions must be tested or created**.

| Stage | Existing chapter | Approx. scene time | Hero sequence |
|---:|---|---:|---|
| [01](#stage-01-hobbiton) | Hobbiton · The Shire | 18–24 s | Wizard/cart; party; dragon flight; Bilbo vanishes |
| [02](#stage-02-ferry) | Brandywine River | 10–15 s | Ferry pursuit and escape |
| [03](#stage-03-oldforest) | The Old Forest | 12–16 s | Willow traps and rescue |
| [04](#stage-04-bombadil) | Tom Bombadil’s house | 12–16 s | Tom and Goldberry hairpin welcome |
| [05](#stage-05-barrows) | Barrow-downs | 12–16 s | Barrow-wight and rescue |
| [06](#stage-06-bree) | Bree · The Prancing Pony | 13–18 s | Through inn court; Strider |
| [07](#stage-07-weathertop) | Weathertop | 10–14 s | Frodo wounded; Strider intervenes |
| [08](#stage-08-trolls) | Trollshaws | 9–13 s | Three stone trolls |
| [09](#stage-09-ford) | Ford of Bruinen | 15–20 s | Riders swept away by flood |
| [10](#stage-10-rivendell) | Rivendell | 18–24 s | Council circuit and waterfall |
| [11](#stage-11-caradhras) | Caradhras | 12–16 s | Snowstorm and retreat |
| [12](#stage-12-westgate) | Doors of Durin | 11–15 s | Door opens; Watcher |
| [13](#stage-13-moria) | Moria · Dwarrowdelf | 13–18 s | Tomb, troll and escape |
| [14](#stage-14-balrog) | Bridge of Khazad-dûm | 13–17 s | Wizard vs Balrog |
| [15](#stage-15-lorien) | Lothlórien | 11–15 s | Phial setup |
| [16](#stage-16-argonath) | Anduin · Argonath | 14–20 s | Raft between kings |
| [17](#stage-17-amonhen) | Amon Hen | 11–15 s | Boromir’s defence, separation |
| [18](#stage-18-emyn) | Emyn Muil | 9–13 s | Gollum encounter |
| [19](#stage-19-fangorn) | Fangorn Forest | 12–16 s | Treebeard and Ent gathering |
| [20](#stage-20-edoras) | Rohan · Edoras | 13–18 s | Restoration and Golden Hall |
| [21](#stage-21-helmsdeep) | Helm’s Deep | 16–22 s | Fortress defended; wall and caves |
| [22](#stage-22-isengard) | Isengard | 14–19 s | Orthanc orbit, Ent attacks and flood |
| [23](#stage-23-marsh) | Dead Marshes | 11–15 s | Gollum leads; spectral marsh |
| [24](#stage-24-blackgate) | The Black Gate | 12–16 s | Gate opens; hidden path |
| [25](#stage-25-ithilien) | Ithilien | 12–16 s | Waterfall refuge, Faramir and Gollum |
| [26](#stage-26-dead) | Paths of the Dead | 11–15 s | Oathbreakers gather |
| [27](#stage-27-minas) | Minas Tirith | 20–27 s | Seven gates, Citadel and White Tree |
| [28](#stage-28-osgiliath) | Osgiliath | 12–16 s | Ruined river city |
| [29](#stage-29-pelennor) | Pelennor Fields | 16–22 s | Ride WITH cavalry, huge beasts |
| [30](#stage-30-morgul) | Minas Morgul | 12–16 s | Army departs; Gollum guides |
| [31](#stage-31-shelob) | Cirith Ungol | 13–18 s | Sam, phial and Shelob |
| [32](#stage-32-baraddur) | Gorgoroth · Barad-dûr | 14–19 s | Ash plain, distant tower and volcano |
| [33](#stage-33-doom) | Mount Doom | 17–23 s | Ring falls, eruption and escape |
| [34](#stage-34-eagles) | The Eagles | 10–14 s | Rescue |
| [35](#stage-35-coronation) | The King returns | 13–18 s | Coronation |
| [36](#stage-36-returnvalley) | Rivendell revisited | 10–14 s | Farewell to valley |
| [37](#stage-37-scouring) | The Scouring of the Shire | 12–16 s | Reclaim Shire |
| [38](#stage-38-havens) | The Grey Havens | 12–17 s | Ship departs |
| [39](#stage-39-home) | Hobbiton · Home | 10–15 s | Restored home and finish |

## Stage cards
Each card is independently addressable. For engineering tickets name the stage + sub-beat (e.g. 09.4); final storyboard sign-off requires moving-game footage, not just still images.

### Stage 01 hobbiton
**Hobbiton · The Shire · 18–24 seconds (proposed)**

- **Story:** Shire, Bag End and the birthday celebration; the Ring passes to Frodo. Do not present the birthday and departure as literally the same evening.
- **Scene direction / graphics:** Start at sun-warmed rolling farmland, distant round doors and hedgerows; lived-in gardens, market carts, flower beds. Evening builds gradually at the Party Tree, warm hanging lamps, stalls, tables, dancing guests and a separate speech platform.
- **Road blocking / player viewpoint:** 3-2-1 countdown in countryside; broad bend reveals approaching wizard and cart (not at spawn), then a downhill village lane past Bag End; loop around party field, traverse grass/cobble, bend alongside speech platform; exit via rural lane. Two-lane width at entry/exit, road edge marked by hedges. Slow zone through party by surface and tight geometry, not teleportation.
- **Numbered micro-stories and supporting beats:** 1.1 Gandalf cart approaches in distance; 1.2 village and Bag End; 1.3 party host waves; 1.4 dragon firework streaks INTO frame, banks/swoops overhead, exits head-first in flight direction and bursts beyond field (one continuous 3–4 s arc, tail follows head; no hovering or reversing); 1.5 Bilbo visibly raises ring, slips it on, vanishes with a brief subtle shimmer and guests react; 1.6 depart in quieter later-time light.
- **Audio:** Birdsong, wheels, distant party chatter and original acoustic music, single rocket whoosh and soft sparkle; avoid familiar score.
- **Pass criteria:** Show initial countdown then Gandalf's cart after brief anticipation, not at spawn; dragon flies into and out of framing at speed with believable forward motion; Bilbo's hand-ring-disappearance-guest reaction reads as cause/effect; each hero framed ≥3 s across approach/action/tail; no flash or stolen control.
- **References:** [R01 English cottage materials / domestic scale](https://commons.wikimedia.org/wiki/File:Thatched_cottage,_Stretton_on_Fosse.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 02 ferry
**Brandywine River · 10–15 seconds (proposed)**

- **Story:** The hobbits evade the pursuing Riders and cross to Buckland; acknowledge the journey via fields and Crickhollow as compressed lead-in.
- **Scene direction / graphics:** Farmland narrows into reed-lined dark river; lantern at timber landing, ferry rope, rippling water, silhouettes on opposite bank.
- **Road blocking / player viewpoint:** S-bend through crops with a first rider reveal; downhill to dock ramp; cross on moving visual ferry decking using canonical centreline with continuous progress. Curved ramp off, sheltered dirt track toward Crickhollow/forest. No shared queue or launch timing.
- **Numbered micro-stories and supporting beats:** 2.1 field escape; 2.2 distant mounted shadows; 2.3 individual ferry/short crossing, riders halt on far bank; 2.4 extract to Buckland, optional farmhouse sign as transition.
- **Audio:** Distant hoofbeats, rope creak, wood rattle, water lapping; intensity subsides after landing.
- **Pass criteria:** Player can see horses while crossing; docking seam smooth at all speeds; ferry cannot be skipped or cause collision/position loss. Farm and Crickhollow are sub-beats to explicitly distinguish from the existing old route.
- **References:** [R01 English cottage materials / domestic scale](https://commons.wikimedia.org/wiki/File:Thatched_cottage,_Stretton_on_Fosse.jpg) · [R07 Danube Iron Gate gorge / reference for river scale](https://commons.wikimedia.org/wiki/File:IronGate.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 03 oldforest
**The Old Forest · 12–16 seconds (proposed)**

- **Story:** The travellers become lost among sentient-looking trees; Old Man Willow traps them and a rescue is foreshadowed.
- **Scene direction / graphics:** Deep green canopy, leaning oak trunks, thick roots, mossy pools, spot shafts of light, damp earth; gradually reveal a huge willow distinct from all other trees.
- **Road blocking / player viewpoint:** Descending meander with roots safely beside lane; one broad horseshoe around a riverbank willow at close range, then a curved exit through root arch, maintaining sightlines to original stylised figures.
- **Numbered micro-stories and supporting beats:** 3.1 entry beneath trees; 3.2 disturbing movement in branches; 3.3 hobbits by willow, roots creep theatrically outside road; 3.4 Tom approaches, the tree relaxes; 3.5 warm light beckons.
- **Audio:** Rustling leaves, creak, distant stream, gentle original flute-like cue signalling relief.
- **Pass criteria:** Large willow unmistakable for ≥3 s; wide trunk never blocks roadway; visual recovery clearly leads into next chapter, no player punished for missing cue.
- **References:** [R02 Ancient oak, moss and twisted branches](https://commons.wikimedia.org/wiki/File:Oak_tree_in_Wistman%27s_wood._-_geograph.org.uk_-_567706.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 04 bombadil
**Tom Bombadil’s house · 12–16 seconds (proposed)**

- **Story:** A warm respite by the Withywindle; Tom and Goldberry meet the travellers after the forest.
- **Scene direction / graphics:** Bright sunlit clearing contrasts with forest; cottage with low thatch, garden path, floral clusters, little stone wall and stream. Create Tom/Goldberry as original stylised figures, not adapted film likenesses.
- **Road blocking / player viewpoint:** Entry follows stream; garden hairpin (155–180° sweep with long enough radius for two karts) around central cottage garden. Tom on the inside island close enough to read while player turns; exit past Goldberry, cross shallow brook and rise toward misty hills. No literal closed circle or shortcut.
- **Numbered micro-stories and supporting beats:** 4.1 distant cottage reveal; 4.2 Tom sings/dances/waves in clearing, visually readable approach and apex; 4.3 Goldberry among flowers by water; 4.4 farewell from garden gate, light dims.
- **Audio:** Birds, brook, cheerful original hummed/instrumental cue (no borrowed lyrics), footsteps.
- **Pass criteria:** Required hairpin; both figures readable for ≥3 s in landscape viewport; no camera yaw beyond assistance; screen-space target and line-of-sight validated interior/exterior lanes.
- **References:** [R01 English cottage materials / domestic scale](https://commons.wikimedia.org/wiki/File:Thatched_cottage,_Stretton_on_Fosse.jpg) · [R02 Ancient oak, moss and twisted branches](https://commons.wikimedia.org/wiki/File:Oak_tree_in_Wistman%27s_wood._-_geograph.org.uk_-_567706.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 05 barrows
**Barrow-downs · 12–16 seconds (proposed)**

- **Story:** The travellers become disoriented in fog, encounter Barrow-wights and escape with Tom's help. Distinct book scene before Bree.
- **Scene direction / graphics:** Pale grass, rolling burial mounds, weathered standing stones, low layered fog and blue-grey stone burial chamber with glint of old treasure.
- **Road blocking / player viewpoint:** Broad ridge S-bends revealing mounds; descend through a widened, genuinely enclosed stone entrance and chamber; loop around central burial bier with ghost silhouette beyond barrier and climb through second doorway. Low tunnel retains forward clearance.
- **Numbered micro-stories and supporting beats:** 5.1 eerie mounds; 5.2 enter burial passage; 5.3 ghostly wight rises/recedes outside lane; 5.4 Tom's rescue gesture and warm light; 5.5 reveal open road.
- **Audio:** Whistling wind, stone echo, soft spectral swell, relief birdsong.
- **Pass criteria:** Barrow-wight clearly visible and non-graphic; actual under-mound route, two unambiguous portals, road remains readable in fog; exit shows Bree in distance.
- **References:** [R03 West Kennet burial mound entrance](https://commons.wikimedia.org/wiki/File:West_Kennet_Long_Barrow.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 06 bree
**Bree · The Prancing Pony · 13–18 seconds (proposed)**

- **Story:** The travellers reach Bree, encounter Strider at the inn; danger remains outside the refuge.
- **Scene direction / graphics:** Rain-darkened medieval timber buildings, warm inn lanterns, gutters, stable yard, stacked barrels, horses and villagers; distinctive inn sign and gallery, original architecture.
- **Road blocking / player viewpoint:** Through village gate, narrow cobbled bends; arch INTO the Prancing Pony courtyard (not merely roadside), broad U around a courtyard island facing inn and stable; through rear arch and along wet village road. Barriers integrated into walls, no corner cutting.
- **Numbered micro-stories and supporting beats:** 6.1 village gate reveal; 6.2 approach hanging inn sign; 6.3 courtyard traversal with visible Barliman and Strider near doorway, optional sheltered window view; 6.4 mounts and shadow beyond exit. Inn interior glimpse from covered passage, not full race through occupied tavern.
- **Audio:** Rain on cobbles, stable ambience, timber creaks, muted original tavern sound through arch.
- **Pass criteria:** Required entry and exit portals and U-turn; Strider visible in hood and lit silhouette ≥3 s before departure; courtyard works with side-by-side karts, no parking or obstruction.
- **References:** [R04 Galleried inn and timber courtyard](https://commons.wikimedia.org/wiki/File:The_George_Inn_(7327440906).jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 07 weathertop
**Weathertop · 10–14 seconds (proposed)**

- **Story:** Strider leads the company onward; the attack on Amon Sûl is threatening, not graphic. Compress marsh travel into approach if retained.
- **Scene direction / graphics:** Moonlit heath, fog in hollows, broken watchtower silhouette; warm campfire and cold stone ring contrast with black-cloaked Riders.
- **Road blocking / player viewpoint:** Climb into ruins by a switchback, orbit broken stone circle 120–150°; attack staged within centre island. Downhill exit towards rocky wooded country. No fall hazard inside race lane.
- **Numbered micro-stories and supporting beats:** 7.1 marsh/heath approach; 7.2 ruins crest reveal; 7.3 Riders close in on Frodo at camp; a blade silhouette touches his shoulder, Frodo recoils and drops to one knee, Strider rushes in to drive them back (non-graphic, no wound closeup); 7.4 companions help him retreat toward Trollshaws.
- **Audio:** Wind, distant hoofbeats, low original menace cue and crackling fire; no graphic sounds.
- **Pass criteria:** At summit see approach, single clear non-graphic strike/recoil, then rescue; use stone curve to keep the action in view and visual contrast. No harm to player or rank.
- **References:** [R03 West Kennet burial mound entrance](https://commons.wikimedia.org/wiki/File:West_Kennet_Long_Barrow.jpg) · [R06 Furka mountain road and switchbacks](https://commons.wikimedia.org/wiki/File:Furka_44.JPG)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 08 trolls
**Trollshaws · 9–13 seconds (proposed)**

- **Story:** The company passes the three stone trolls; the pursuit toward the Ford builds. Represent the literary recognition as scenery, not a new live attack.
- **Scene direction / graphics:** Rocky wooded valley, crags, moss on three distinct troll statues, shielded shelter/cave, dawn light.
- **Road blocking / player viewpoint:** Weave around boulder groups; broad half-circle at grouped trolls under a tall rocky overhang; exit opens into distant rushing river. Keep stone figures outside collision envelope.
- **Numbered micro-stories and supporting beats:** 8.1 distant rock silhouettes become three trolls; 8.2 close pass under larger stone figure/rock shelter; 8.3 mounted rescuer and pursuing riders foreshadow ford.
- **Audio:** Birdsong interrupted by hoofbeat echoes, rock/wind ambience.
- **Pass criteria:** All three readable as stone at one viewpoint; don't imply live trolls; single intentional route to ford with no off-road shortcuts.
- **References:** [R02 Ancient oak, moss and twisted branches](https://commons.wikimedia.org/wiki/File:Oak_tree_in_Wistman%27s_wood._-_geograph.org.uk_-_567706.jpg) · [R06 Furka mountain road and switchbacks](https://commons.wikimedia.org/wiki/File:Furka_44.JPG)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 09 ford
**Ford of Bruinen · 15–20 seconds (proposed)**

- **Story:** The pursued Ring-bearer reaches the Ford; flood sweeps the pursuing Nazgûl away. Book uses Glorfindel and Frodo, film uses Arwen; choose a clearly labelled hybrid presentation during asset review, preserve original Glorfindel baseline.
- **Scene direction / graphics:** River gorge with recognisable upstream bend, wet gravel bars, foam, distant Riders in silhouette. Opposite bank visible from approach. Light after dark forest to emphasize salvation; horse-shaped whitecaps are stylised water effects, not literal solid horses.
- **Road blocking / player viewpoint:** Fast forest descent then banked approach bend and wet-gravel braking section. A broad shallow crossing or raised submerged causeway remains continuously drivable; align the racing camera upstream obliquely so wash travels across the visible river ahead of kart. Bend on exit follows flow briefly then climbs. Never trigger a physical barrier; no stopping queue.
- **Numbered micro-stories and supporting beats:** 9.1 rider escape visible in advance; 9.2 players see mounted Nazgûl enter far-side shallow area; 9.3 as kart reaches approach window, upstream surge becomes visible; 9.4 white-crested wave sweeps rider silhouettes downstream in front/offset from player, leaving clean highlighted drive corridor; 9.5 cross splash, receding foam and empty bank; 9.6 green valley opens. Detailed beat chart below.
- **Audio:** Hooves approaching, low river rumble, expanding rush, spray and brief quiet after wash; no borrowed dialogue.
- **Pass criteria:** At top legal speed, whole surge is visible for ≥3 s and rider washaway presents ≥2 s readable action, not a one-frame blink. Near and far views maintain lane contrast. Cue is deterministic per car/local theatrical layer; no speed, position or clock penalty from flood.
- **References:** [R05 Alpine waterfall and vertical valley](https://commons.wikimedia.org/wiki/File:Lauterbrunnen_Waterfall.jpg) · [R07 Danube Iron Gate gorge / reference for river scale](https://commons.wikimedia.org/wiki/File:IronGate.jpg) · [R14 whitewater](https://commons.wikimedia.org/wiki/File:River-bugging-rapids.JPG)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 10 rivendell
**Rivendell · 18–24 seconds (proposed)**

- **Story:** Healing valley and Council of Elrond; Fellowship assembles and departs. This deserves a destination, not a roadside cameo.
- **Scene direction / graphics:** Wide alpine reveal, layered mist, waterfalls, pale carved original colonnades, planted terraces, high bridge, golden trees and curved council courtyard. Character group has distinct silhouettes, costumes and colours with no actor likenesses.
- **Road blocking / player viewpoint:** Enter valley via high bridge, descend beside/through shallow waterfall veil, enter covered Elven gallery. Sweeping 180–240° C-shaped circuit around Council island (not a loop that intersects itself). Lane radius negotiated by all difficulties. Pass through second arch under gallery then climb to mountain vista.
- **Numbered micro-stories and supporting beats:** 10.1 waterfall vista; 10.2 bridge and galleries; 10.3 Council platform, Elrond clearly presiding, assembled delegates/Frodo and symbolic ring on low plinth; 10.4 Fellowship preparing by exit; 10.5 panoramic ridge leaving valley.
- **Audio:** Waterfalls, gentle birds, original delicate strings/harp texture, silence around council except subtle ambient murmurs.
- **Pass criteria:** Council and Elrond recognisable ≥4 s with no signs covering faces; arc is mandatory and visible to both steering lanes; peak waterfall does not obscure course; transition to Caradhras seamless.
- **References:** [R05 Alpine waterfall and vertical valley](https://commons.wikimedia.org/wiki/File:Lauterbrunnen_Waterfall.jpg) · [R09 Tiered fortification and ramparts, reference for layered terraces](https://commons.wikimedia.org/wiki/File:Ramparts_(fortifications)_around_Mont_Saint-Michel,_one_of_France%27s_most_recognisable_landmarks_(32880858366).jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 11 caradhras
**Caradhras · 12–16 seconds (proposed)**

- **Story:** Fellowship attempts the mountain pass before retreating to Moria.
- **Scene direction / graphics:** Layered alpine ridges, ice shelf, blowing snow, cold light; weather worsens gradually rather than sudden whiteout.
- **Road blocking / player viewpoint:** Uphill zigzag, wide shelf with rock wall and guarded drop, two distinct bends and snowy top crest; return via curved descent on separate alignment to the lake. Snow grip tuned uniformly if used; otherwise visual only.
- **Numbered micro-stories and supporting beats:** 11.1 mountain reveal; 11.2 company struggling against snow; 11.3 harmless snow plume falls in background; 11.4 turn downhill toward lake.
- **Audio:** Wind, crunch, distant rumble; original low motif.
- **Pass criteria:** See elevation and storm; edge remains visible; downhill transition cannot launch kart; no invisible ice penalties.
- **References:** [R06 Furka mountain road and switchbacks](https://commons.wikimedia.org/wiki/File:Furka_44.JPG)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 12 westgate
**Doors of Durin · 11–15 seconds (proposed)**

- **Story:** The company finds the West-gate and escapes the Watcher into Moria.
- **Scene direction / graphics:** Quiet black lake, pale moon, original flowing engraved arch and rough stone, reflected glimmer, rising tentacle shapes in water.
- **Road blocking / player viewpoint:** Banked lake edge S-bend runs obliquely toward enormous actual gate; threshold width for two lanes; climb under arch into intact tunnel. Door opens visually before arrival, no physical gate queue.
- **Numbered micro-stories and supporting beats:** 12.1 lake panorama; 12.2 wizard and companions at the doors; 12.3 door illuminates, parts; 12.4 Watcher splashes and reaches far outside track, then passage closes behind in cosmetic vignette.
- **Audio:** Water lapping, deep creak, stone movement, sudden splash, cave reverb.
- **Pass criteria:** Route through doorway, never beside it; readable Watcher movement without obstruction or gore; gate open at all race arrivals.
- **References:** [R05 Alpine waterfall and vertical valley](https://commons.wikimedia.org/wiki/File:Lauterbrunnen_Waterfall.jpg) · [R08 Rock-cut columnar architecture / monumental interior](https://commons.wikimedia.org/wiki/File:Pillars_of_the_great_Chaitya_cave_at_Karli.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 13 moria
**Moria · Dwarrowdelf · 13–18 seconds (proposed)**

- **Story:** Underground journey, discovery of Balin's tomb and attack in the chamber.
- **Scene direction / graphics:** Immense original carved pillars on multiple depth layers, vaulted hall, warm torch pools against cold stone; litter and debris off lane, bright tomb chamber focal pool.
- **Road blocking / player viewpoint:** Broad grand hall gives scale; narrow entry past pillar rows into chamber; loop 120° around raised tomb island, then descending passage to bridge. Pillars spaced for unobstructed sight and turning.
- **Numbered micro-stories and supporting beats:** 13.1 monumental columns; 13.2 chamber reveal and Balin's tomb; 13.3 troll and Orcs threaten company across island behind clearance; 13.4 flee through stone arch.
- **Audio:** Footstep reverb, drum-like original percussion, stone groan; faint voice-like ambience without dialogue.
- **Pass criteria:** Player genuinely enters chamber, tomb and troll distinct and visible; no forced combat; road remains readable throughout darkness.
- **References:** [R08 Rock-cut columnar architecture / monumental interior](https://commons.wikimedia.org/wiki/File:Pillars_of_the_great_Chaitya_cave_at_Karli.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 14 balrog
**Bridge of Khazad-dûm · 13–17 seconds (proposed)**

- **Story:** Gandalf confronts the Balrog; surviving Fellowship escapes.
- **Scene direction / graphics:** Fiery chasm, immense cavern depth, original stone bridge and silhouette of winged fiery threat; heat glow but muted roadway.
- **Road blocking / player viewpoint:** Slope down to protected bridge then climb, with offset side platform staging wizard and Balrog ahead almost centred. Route curves after bridge, revealing apparent collapse behind on separate decorative span.
- **Numbered micro-stories and supporting beats:** 14.1 inferno reveal; 14.2 Balrog advances and raises fiery weapon outside corridor; 14.3 Gandalf stands on offset platform; 14.4 decorative bridge segment collapses, Gandalf falls implied with silhouette; 14.5 daylight escape.
- **Audio:** Crackle, low roar, bridge rumble, restrained original dramatic percussion; sound limit.
- **Pass criteria:** Wizard versus creature visible as distinct silhouettes for ≥3 s; bridge remains solid on race line for every player; no real fall, abrupt stop or flash.
- **References:** [R08 Rock-cut columnar architecture / monumental interior](https://commons.wikimedia.org/wiki/File:Pillars_of_the_great_Chaitya_cave_at_Karli.jpg) · [R13 Lava field terrain, jagged volcanic rock](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 15 lorien
**Lothlórien · 11–15 seconds (proposed)**

- **Story:** Refuge among golden trees; Galadriel and an echo of the Mirror scene before the river journey.
- **Scene direction / graphics:** Massive golden canopy, luminous stairs and treetop platforms, softly lit glade and shallow reflective basin.
- **Road blocking / player viewpoint:** Gentle woodland S bends with elevated bridges overhead; sweeping half-orbit around Galadriel and basin, followed by gradual descent beneath golden arches toward boats.
- **Numbered micro-stories and supporting beats:** 15.1 golden canopy and platforms; 15.2 Galadriel beside reflective basin; 15.3 she presents Frodo with a small luminous phial, he receives it (later payoff stage 31); 15.4 boats prepared at river landing.
- **Audio:** Leaves, water trickle, airy original tones; respite.
- **Pass criteria:** Basin and Galadriel read clearly while kart moves; platforms genuinely overhead; transition reveals river and boats, no sudden palette swap.
- **References:** [R02 Ancient oak, moss and twisted branches](https://commons.wikimedia.org/wiki/File:Oak_tree_in_Wistman%27s_wood._-_geograph.org.uk_-_567706.jpg) · [R05 Alpine waterfall and vertical valley](https://commons.wikimedia.org/wiki/File:Lauterbrunnen_Waterfall.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 16 argonath
**Anduin · Argonath · 14–20 seconds (proposed)**

- **Story:** The company travels down the Anduin between the monumental kings. Raft traversal is an original gameplay interpretation of the river journey.
- **Scene direction / graphics:** Broad river canyon, steep layered cliffs, two huge scale-separated stone kings, visible full silhouettes and reflections. Boat/raft dock, wake, reed clusters and far shore.
- **Road blocking / player viewpoint:** S-bend approach reveals river; merge-free individual dock ramps, one visual raft per kart. Auto-align to curved river centreline and move continuously for a fixed shared transport profile, minimum 3–5 s ride proposed (two seconds only if scale and visibility tests pass). Two statues flank river; holding camera points along flow, then ramp docks at downstream opposite shore; return to steering.
- **Numbered micro-stories and supporting beats:** 16.1 statues visible in distance; 16.2 drive onto own raft with smooth latch; 16.3 drift between kings, first one then both visible, wake and companion boats off track; 16.4 downstream bend and docking; 16.5 accelerate back onto land toward Amon Hen. Detailed state machine below.
- **Audio:** Water wash, wooden raft creak, birds and gentle orchestral-style original ambience (no film melody).
- **Pass criteria:** No shared capacity / queues; everyone traverses same duration and progress law, no overtakes caused by a cinematic; preserve order and gaps across paired timing gates, uninterrupted race clock, spectators see distinct rafts. Both statues fully readable for ≥3 s.
- **References:** [R07 Danube Iron Gate gorge / reference for river scale](https://commons.wikimedia.org/wiki/File:IronGate.jpg) · [R10 Colossal statues, reference for human-to-monument scale](https://commons.wikimedia.org/wiki/File:Abu_simbel.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 17 amonhen
**Amon Hen · 11–15 seconds (proposed)**

- **Story:** The Fellowship breaks, Boromir protects Merry/Pippin, Frodo and Sam set off independently.
- **Scene direction / graphics:** Steep woodland ridge, ancient ruined seat, open clearing and water visible behind. Non-graphic conflict with clear figure grouping.
- **Road blocking / player viewpoint:** Climb stone stairs represented by graded stone ramp, arc around ruins; optional lane clearance hint for animated troop crossing in safe alternate visual lane, exit downhill through opening.
- **Numbered micro-stories and supporting beats:** 17.1 ruined seat; 17.2 Boromir standing between Uruk-hai and the hobbits; stylised arrows arc to shield/body in distant silhouette, he staggers, returns to defend, finally kneels; 17.3 attackers move away with captives while Aragorn reaches him; 17.4 quieter visual of separation as Frodo/Sam depart.
- **Audio:** Footsteps, arrow-like non-impact swishes and original percussion, then quiet.
- **Pass criteria:** Slow naturally over rocky stone on sweeping bend; discern Boromir, human armour and attacking Uruk-hai as different silhouettes; ordered defend → arrows → fall → farewell, no blood/close-ups. Keep ≥3 s action window and steering corridor clear.
- **References:** [R02 Ancient oak, moss and twisted branches](https://commons.wikimedia.org/wiki/File:Oak_tree_in_Wistman%27s_wood._-_geograph.org.uk_-_567706.jpg) · [R03 West Kennet burial mound entrance](https://commons.wikimedia.org/wiki/File:West_Kennet_Long_Barrow.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 18 emyn
**Emyn Muil · 9–13 seconds (proposed)**

- **Story:** Frodo and Sam meet Gollum and accept him as guide.
- **Scene direction / graphics:** Jagged grey rock maze, weathered gullies, pale clouds and sparse grasses; Gollum's crouched original silhouette.
- **Road blocking / player viewpoint:** Tight but two-lane capable descending hairpin between crags; foreground figures in ledge clearing, then a switchback toward an open saddle.
- **Numbered micro-stories and supporting beats:** 18.1 rocky maze; 18.2 Gollum stalks Frodo and Sam from high rock, they turn and confront him; 18.3 he shifts from suspicious crouch to begrudging guide, gestures onward and leads ahead.
- **Audio:** Wind, pebble skitter, light ominous plucked sound.
- **Pass criteria:** Gollum's distinctive gait, long silhouette and expressive posture read across 3+ seconds; establish a recurring design, never just a static name tag; slope/turn safe.
- **References:** [R06 Furka mountain road and switchbacks](https://commons.wikimedia.org/wiki/File:Furka_44.JPG)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 19 fangorn
**Fangorn Forest · 12–16 seconds (proposed)**

- **Story:** Merry and Pippin encounter Treebeard; Ents gather.
- **Scene direction / graphics:** Ancient forest with huge varied trunks, layered canopy, root buttresses and muted shafts of sunlight; Treebeard distinctly larger than other figures.
- **Road blocking / player viewpoint:** Follow serpentine root corridor beneath overhanging canopy; wide circle segment around Ent gathering clearing with clear inside island; exit between giant trees into plains.
- **Numbered micro-stories and supporting beats:** 19.1 small hobbits appear near looming trunk; 19.2 Treebeard unfolds and turns toward riders; 19.3 Ent gathering moves and gestures; 19.4 broad landscape reveal.
- **Audio:** Tree creaks, restrained deep vocal-like rumble, forest ambience.
- **Pass criteria:** Treebeard readable ≥3 s before apex; animated arms stay in safe envelope; Ents clearly different from static trees.
- **References:** [R02 Ancient oak, moss and twisted branches](https://commons.wikimedia.org/wiki/File:Oak_tree_in_Wistman%27s_wood._-_geograph.org.uk_-_567706.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 20 edoras
**Rohan · Edoras · 13–18 seconds (proposed)**

- **Story:** Return of Gandalf the White and Théoden's restoration; riders prepare for defence. Book/film strands compressed.
- **Scene direction / graphics:** Expansive grassland, hill fort, waving original banners, stepped village streets, timber Golden Hall with warm carved beam detail.
- **Road blocking / player viewpoint:** Fast open plains and uphill switchback into gate, wide ramp into Golden Hall passage; C-shaped circuit around central throne/court area then exit downhill through second gate.
- **Numbered micro-stories and supporting beats:** 20.1 riders gallop parallel; 20.2 white-robed wizard reveal; 20.3 Théoden and Éowyn at hall, posture/lighting conveys restoration; 20.4 villagers and horses prepare, optional distant warg threat beat on departure if desired, not falsely treated as already built.
- **Audio:** Wind, hoofbeats, wood hall echo, low horn-like original cue.
- **Pass criteria:** Golden Hall actually entered; Théoden and wizard stand apart in lighting; horses run outside road without clipping, doorway clear, no fighting mechanic.
- **References:** [R06 Furka mountain road and switchbacks](https://commons.wikimedia.org/wiki/File:Furka_44.JPG) · [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 21 helmsdeep
**Helm’s Deep · 16–22 seconds (proposed)**

- **Story:** Siege of the Hornburg and eventual relief; show action and dawn, not a static fortress.
- **Scene direction / graphics:** Brooding mountains, rain, dense stone ramparts, torches, defenders on parapets, dense approaching forces with stylised shields, cave glow inside.
- **Road blocking / player viewpoint:** Approach via broad causeway, pass through fortified main gate; curve down inner wall corridor, pass visually exploding culvert from reinforced safe route, enter Glittering Caves passage through second portal, emerge on sunrise ramp. No route split with unequal time.
- **Numbered micro-stories and supporting beats:** 21.1 fortress silhouette and approaching ranks; 21.2 defenders ready bows and shields as siege advances; 21.3 defenders repel siege ladders, attack falls away from safe racing lane; 21.4 wall burst and defenders regroup; 21.5 relief inside stronghold; 21.6 caves and sunrise riders.
- **Audio:** Rain, boots, original drums, distant battle ambience, muffled cave reverb, resolved light cue.
- **Pass criteria:** At least two distinct defended-wall cause/effect beats; scale of original army visible, defenders/Uruk-hai identifiable by gear/colour/silhouette without labels; two drive-through portals, no traffic blockers.
- **References:** [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg) · [R08 Rock-cut columnar architecture / monumental interior](https://commons.wikimedia.org/wiki/File:Pillars_of_the_great_Chaitya_cave_at_Karli.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 22 isengard
**Isengard · 14–19 seconds (proposed)**

- **Story:** Ents attack Orthanc and flood the industrial works; Saruman remains visible high above.
- **Scene direction / graphics:** Dark singular tower in broad ring wall, stripped earth, smoky pits, timber scaffolds and industrial wheels; green Ents contrasted with dark stone and flood foam.
- **Road blocking / player viewpoint:** Enter through ruined ring gate and compulsory 270–330° near-full orbit of Orthanc on a gradually changing spiral-like radius so entrance and exit never intersect. At least three visible attack viewpoints along orbit. Pass flooded works via continuous elevated stone/timber road then exit through separate gate.
- **Numbered micro-stories and supporting beats:** 22.1 Orthanc reveals all the way from gate; 22.2 first Ent strikes wall, stone breaks away; 22.3 around tower, a second Ent lifts and throws a stone into decorative works, then another pulls structure down; 22.4 on far side water surges and wreckage breaks; 22.5 Saruman visible above overlooking devastation, exit.
- **Audio:** Wood cracking, stone rumble, water rush, original low original instrument rhythm.
- **Pass criteria:** Compulsory near-full 270–330° circuit on a non-self-intersecting spiral route, distinct attacks on multiple sides. Ents use visible wind-up/throw/impact, not random wandering. Tower scale dominates and does not repeat. No flying debris in playable lane.
- **References:** [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg) · [R07 Danube Iron Gate gorge / reference for river scale](https://commons.wikimedia.org/wiki/File:IronGate.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 23 marsh
**Dead Marshes · 11–15 seconds (proposed)**

- **Story:** Return to the Ring-bearer story strand; Gollum guides them through haunting wetlands.
- **Scene direction / graphics:** Blue-green stagnant water, shallow reed beds, thin mist, spectral faces suggested abstractly under translucent water; wide sky with flying shadow.
- **Road blocking / player viewpoint:** Low winding causeway with clearly edged lane; bends follow water channels, wet ground visually distinct; offer optional advisory lane to glimpse water safely.
- **Numbered micro-stories and supporting beats:** 23.1 Gollum actively guides Frodo and Sam along raised path; 23.2 beckons them away from eerie submerged lights, they follow; 23.3 distant winged shadow makes trio crouch or hurry; 23.4 Gollum points ahead toward dark mountains.
- **Audio:** Reeds, wet splashes, eerie wind and distant wing call.
- **Pass criteria:** Gollum visibly acts as guide and reacts to danger; no gore, no masked causeway. Clearly announce story strand switch after Isengard.
- **References:** [R07 Danube Iron Gate gorge / reference for river scale](https://commons.wikimedia.org/wiki/File:IronGate.jpg) · [R13 Lava field terrain, jagged volcanic rock](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 24 blackgate
**The Black Gate · 12–16 seconds (proposed)**

- **Story:** The Ring-bearers observe the guarded Morannon and seek another way. The race concept traverses a passage symbolically, not claiming Frodo enters the Black Gate here.
- **Scene direction / graphics:** Two enormous dark towers, heavy moving leaves, rock walls, ash haze, ordered Orc ranks; distant mountains create scale.
- **Road blocking / player viewpoint:** Approach on long embanked road, slow bend to front gate vista, pass under a visually opening gateway along symbolic original race corridor, curve away along hidden approach; gate opening begins far ahead with all lanes clear.
- **Numbered micro-stories and supporting beats:** 24.1 dominant gate reveal; 24.2 castle doors move and ranks stream beside road; 24.3 safe through-gate race moment; 24.4 route leaves toward Ithilien (the story's characters avoid trying the gate).
- **Audio:** Low iron groan, wind, distant marching drums.
- **Pass criteria:** Architecture visible on both sides while crossing; physical race corridor never closed, no false implication of actual entry in canonical story; finale at Black Gate later is distinct if added as 32.x flashback/parallel beat.
- **References:** [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg) · [R13 Lava field terrain, jagged volcanic rock](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 25 ithilien
**Ithilien · 12–16 seconds (proposed)**

- **Story:** Faramir and rangers meet the travellers at hidden refuge, Henneth Annûn.
- **Scene direction / graphics:** Green forest, sun flecks, rock gorge and a beautiful waterfall behind which refuge is concealed; torches in cave and ranger camp.
- **Road blocking / player viewpoint:** Curved forest approach, shallow water crossing beneath translucent waterfall curtain, elbow into hidden grotto with a horseshoe around ranger camp, second waterfall and ramp out.
- **Numbered micro-stories and supporting beats:** 25.1 rangers emerge and stop travellers; 25.2 waterfall entry; 25.3 Faramir questions Frodo and Sam in lit refuge; 25.4 Gollum crouches by forbidden pool, rangers discover him, Frodo intervenes in non-graphic scenic beat; 25.5 exit behind waterfall.
- **Audio:** Waterfalls, forest birds, echoes and original brief suspense-to-relief cue.
- **Pass criteria:** Faramir + travellers visible at slow bend; Gollum reappears distinct from rangers, pool beat clearly shows reveal and reaction; actual grotto.
- **References:** [R05 Alpine waterfall and vertical valley](https://commons.wikimedia.org/wiki/File:Lauterbrunnen_Waterfall.jpg) · [R08 Rock-cut columnar architecture / monumental interior](https://commons.wikimedia.org/wiki/File:Pillars_of_the_great_Chaitya_cave_at_Karli.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 26 dead
**Paths of the Dead · 11–15 seconds (proposed)**

- **Story:** Aragorn calls the oathbreakers; spectral army joins him.
- **Scene direction / graphics:** Narrow monumental cave threshold, uneven weathered columns, cold green/blue ghost light, multiple receding halls, silhouettes rather than horror gore.
- **Road blocking / player viewpoint:** Steep approach between cliffs, tunnel descent, 120° sweep around cavern floor where Aragorn stands with the dead; incline out through a separate arch into South Gondor vista.
- **Numbered micro-stories and supporting beats:** 26.1 mountain doorway; 26.2 spectral procession appears beside path; 26.3 Aragorn raises blade/addresses oathbreakers; 26.4 spirits follow and fade into distant light.
- **Audio:** Deep echo, airy non-verbal swell, stone creak.
- **Pass criteria:** All spectral effects avoid translucent clutter in lane; visible central figure, genuine tunnel exit; no shock effects or lost control.
- **References:** [R08 Rock-cut columnar architecture / monumental interior](https://commons.wikimedia.org/wiki/File:Pillars_of_the_great_Chaitya_cave_at_Karli.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 27 minas
**Minas Tirith · 20–27 seconds (proposed)**

- **Story:** The White City prepares for war; Gandalf and Pippin arrive, Denethor's crisis implied safely. Seven levels and citadel are a major destination.
- **Scene direction / graphics:** Layered white stone city climbs rock spur, distinct terraces, gates, arches and windows; far horizon with beacon hills, banners, White Tree against sky; streets become increasingly ceremonial.
- **Road blocking / player viewpoint:** Extended staggered switchback climbs through seven functional gate portals at seven increasing elevations; no crossing/intersections; each terrace curves through buildings, culminating in court around White Tree/citadel island. Separate descending road out toward Osgiliath; grades blended to preserve traction.
- **Numbered micro-stories and supporting beats:** 27.1 panorama of tiered city; 27.2 actual ascending gates 1–3; 27.3 gates 4–6, city streets and distant lit beacons (compressed earlier event, contextual cue); 27.4 gate 7 and Citadel/White Tree; 27.5 Gandalf, Pippin and crisis implied via empty ceremonial area/smoke, no self-harm; 27.6 high panorama of Pelennor then descend.
- **Audio:** City bells, footsteps, stone hoofbeats, wind at height, warning horn-like original cue, soft relief.
- **Pass criteria:** Gate checkpoints 1–7 physically traversed in ascending order; no shortcuts; White Tree/court visible ≥3 s; minimum clear sight ahead at every ramp; city skyline prominent independent of HUD.
- **References:** [R09 Tiered fortification and ramparts, reference for layered terraces](https://commons.wikimedia.org/wiki/File:Ramparts_(fortifications)_around_Mont_Saint-Michel,_one_of_France%27s_most_recognisable_landmarks_(32880858366).jpg) · [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 28 osgiliath
**Osgiliath · 12–16 seconds (proposed)**

- **Story:** Ruined river city contested by Gondor; Faramir and defenders retreat.
- **Scene direction / graphics:** Broken stone arches, shattered bridge piers, river glints, smoke from distant walls, battle soot; warm light spots in otherwise grey city.
- **Road blocking / player viewpoint:** Descend into broken streets; weave under remaining arches, cross stable bridge deck above river, follow fractured embankment and exit through ruined gate. Stone debris is decorative outside driveable envelope.
- **Numbered micro-stories and supporting beats:** 28.1 distant ruined skyline; 28.2 defender movement alongside road; 28.3 winged shadow bank overhead with buffer, Faramir visible; 28.4 open fields emerge.
- **Audio:** Water, distant battle, wind, wing rush; no distressing cries.
- **Pass criteria:** Actual river crossing and arches; Faramir/readable silhouettes not obscured by smoke; no unsafe rubble on route.
- **References:** [R07 Danube Iron Gate gorge / reference for river scale](https://commons.wikimedia.org/wiki/File:IronGate.jpg) · [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 29 pelennor
**Pelennor Fields · 16–22 seconds (proposed)**

- **Story:** Rohirrim charge, mûmakil and Witch-king confrontation; civil battle shown as large-scale spectacle, family-friendly.
- **Scene direction / graphics:** Wide dawn field and city distant behind; contrasting cavalry formations, enormous elephant-like beasts with original howdahs, infantry ranks and distant fires.
- **Road blocking / player viewpoint:** Fast long downhill start into open field, banked curves through safe gaps in moving formations, broad sweep around large beast and confrontation staging area, exit via foothills. No interactive attack or rank-altering NPC obstacles.
- **Numbered micro-stories and supporting beats:** 29.1 Rohirrim gather and surge forward; 29.2 player rides WITH galloping ranks for a continuous 5–10 s shared direction, riders alongside at comparable visual speed; 29.3 beasts loom and turn in off-road battle; 29.4 winged rider swoops and banks; 29.5 Éowyn stands against Witch-king, he recoils in non-graphic defeat; 29.6 field opens.
- **Audio:** Rhythmic galloping, wind, distant original horns and percussion; volume controlled.
- **Pass criteria:** Sustained cavalry charge alongside driver for 5–10 s, not static roadside horses. Distinct cavalry, Orc, human and beast silhouettes; visible Éowyn beat without injury closeup; no collision or rank penalty.
- **References:** [R10 Colossal statues, reference for human-to-monument scale](https://commons.wikimedia.org/wiki/File:Abu_simbel.jpg) · [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 30 morgul
**Minas Morgul · 12–16 seconds (proposed)**

- **Story:** Back to the Ring-bearers: haunted city and the army departing; preserve awareness of parallel chronology.
- **Scene direction / graphics:** Dark valley, oppressive green light behind towers, winding narrow stairs visible on side cliffs, soldiers in silhouettes.
- **Road blocking / player viewpoint:** Approach along river/valley bend, slow to reveal fortress frontage; go through an original symbolic side arch/road, curve around marching column outside lane and climb toward stair. Race path is not literal entry by Frodo.
- **Numbered micro-stories and supporting beats:** 30.1 valley fortress; 30.2 army emerges as Witch-king flies above; 30.3 Frodo and Sam shrink back by stair; Gollum gestures to hidden route and leads them upward, glancing back with suspicious expression; 30.4 escape toward pass.
- **Audio:** Layered wind, distant marching, low green-lit ambience, flutter of wings.
- **Pass criteria:** Show Gollum's shift from helpful guide to ambiguous intent, army marching and winged figure clearly contrasted; no playable obstruction.
- **References:** [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg) · [R13 Lava field terrain, jagged volcanic rock](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 31 shelob
**Cirith Ungol · 13–18 seconds (proposed)**

- **Story:** Frodo and Sam climb, meet Shelob and pass through the perilous tower/pass. Keep suspense suitable for children.
- **Scene direction / graphics:** Rock stair, narrowing tunnel, silvery webs, bluish cave, large original spider silhouette and tower gate beyond.
- **Road blocking / player viewpoint:** Switchback ascent on ramp resembling stair, tunnel under suspended webs with matte highlights, curved chamber allowing spider reveal ahead and side; escape through secondary portal toward tower gate and ash land.
- **Numbered micro-stories and supporting beats:** 31.1 steep stair ascent with Gollum leading Frodo onward; 31.2 Gollum vanishes into shadows as webs thicken; 31.3 Shelob emerges; Frodo collapses/implied incapacitation off lane; 31.4 Sam confronts spider, raises Galadriel's phial (small intense steady light, not full-frame flash); Shelob recoils from illumination then retreats as Sam defends Frodo using a non-graphic sword silhouette; 31.5 Sam recovers/continues toward tower gate.
- **Audio:** Dry clicking, cave ambience, soft rustle, sudden but volume-limited sting.
- **Pass criteria:** Two or more distinct micro-stories, Gollum departure and Shelob/Sam/phial encounter; visible light cause → spider recoil → clear passage; no gore, strobe or actual NPC collision; minimum 3 s presentation.
- **References:** [R08 Rock-cut columnar architecture / monumental interior](https://commons.wikimedia.org/wiki/File:Pillars_of_the_great_Chaitya_cave_at_Karli.jpg) · [R13 Lava field terrain, jagged volcanic rock](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 32 baraddur
**Gorgoroth · Barad-dûr · 14–19 seconds (proposed)**

- **Story:** Ring-bearers cross ash plain toward Mount Doom; Dark Tower looms. A cutaway to the final confrontation at the Black Gate may be represented as distant parallel action, not a literal detour to the tower.
- **Scene direction / graphics:** Black volcanic rubble, sharp cliffs, iron bridge, orange cracks, oppressive ash sky; huge original dark tower dominates remote horizon, distinct scale from earlier towers.
- **Road blocking / player viewpoint:** Long rolling ash plain brings tower into view, sweeping bend on stable elevated iron bridge, narrow volcanic canyon curves toward cone. Optional theatrical foreground troops outside lane; no actual visit to tower claimed in story.
- **Numbered micro-stories and supporting beats:** 32.1 ash plain and distant tower; 32.2 Gollum absent, Frodo/Sam trudge and Sam visibly steadies Frodo; 32.3 distant parallel Black Gate distraction, distinct from 24; 32.4 Mount Doom fills view.
- **Audio:** Wind, far metal clang, low original rumble, grit and ember ambience.
- **Pass criteria:** Tower landmark unmistakable and then volcano dominates; optional final battle is visually separated as parallel event; no copied film tower design or runtime hazard.
- **References:** [R07 Danube Iron Gate gorge / reference for river scale](https://commons.wikimedia.org/wiki/File:IronGate.jpg) · [R13 Lava field terrain, jagged volcanic rock](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 33 doom
**Mount Doom · 17–23 seconds (proposed)**

- **Story:** The ascent, Ring destroyed, tower and threat collapse. End of one-way version; loop continues to rescue.
- **Scene direction / graphics:** Volcano revealed from base; black rock switchbacks, glowing lava channels, cavern with high ceiling and distant fissure, bright gold flare and falling dust; contrast readable road.
- **Road blocking / player viewpoint:** Climb extended winding slope with stable road separate from lava; tuck into true cavern, C-bend around elevated fissure set, then continue past a safe exit or finish gate. No shared stop or mandatory collision. Decorative rock collapse off road only.
- **Numbered micro-stories and supporting beats:** 33.1 volcanic ascent; 33.2 actual cavern entrance; 33.3 Frodo hesitates with ring, Gollum rushes in and struggles in silhouette; 33.4 show distinct gold ring separating and falling into luminous fissure (not an intentional throw by Frodo in book/film; player can see it clearly go in); 33.5 advancing molten flare and multiple distant eruptions / tower collapse, dust travels away from road; 33.6 safe timed finish or escape/Ring narrative resolution.
- **Audio:** Rumbling, crackling, deep theatrical original hit, falling-away sound and moment of quiet.
- **Pass criteria:** Ring readable as an object before and during fall for ≥2 s; visible cause-and-effect after impact: light swell, volcanic plume and distant tower collapse. No flash blindness, death or forced pause. One-way finish after event; loop continues.
- **References:** [R13 Lava field terrain, jagged volcanic rock](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 34 eagles
**The Eagles · 10–14 seconds (proposed)**

- **Story:** Rescue from volcanic ruin; visual narrative moves from threat to hope.
- **Scene direction / graphics:** Smoking rocks, pale warm sky, large original eagles contrasting against ash; distant rays through cloud.
- **Road blocking / player viewpoint:** Descending broad curves with view up at birds; optional bridge above fissure, then sweeping bend into bright opening. No flying kart or interruption unless separately approved.
- **Numbered micro-stories and supporting beats:** 34.1 eagles approach from ahead overhead; 34.2 silhouettes of Frodo and Sam at safe far rock, birds bank near them to imply rescue; 34.3 birds soar away, smoke clears.
- **Audio:** Wing beats, wind, gentle original uplifting cue.
- **Pass criteria:** Eagles visible from horizon to pass, rescue readable without cinematic lock; stable descent and lighting transition.
- **References:** [R13 Lava field terrain, jagged volcanic rock](https://commons.wikimedia.org/wiki/File:%C3%8D_Stampahrauni_1.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 35 coronation
**The King returns · 13–18 seconds (proposed)**

- **Story:** Aragorn crowned, celebration and fellowship reunion in restored city.
- **Scene direction / graphics:** Bright White City, festive white/gold banners, flowers and crowd, rebuilt gates, soft illumination of White Tree court.
- **Road blocking / player viewpoint:** Revisit lower gate approach in reverse-inspired but non-overlapping original route; climb to ceremonial court and curve 180° around dais then descend. Avoid replicating all seven gates to retain variety.
- **Numbered micro-stories and supporting beats:** 35.1 return to city in sun; 35.2 procession/crowd waves; 35.3 crowned Aragorn and Arwen at dais; 35.4 small company reunion/bows; leave among cheering citizens.
- **Audio:** Bells, crowd ambience, original celebratory fanfare.
- **Pass criteria:** Ceremony at distinct slow curved viewpoint, not same wartime dress; preserve rank. Original route permits a full finish sequence only after 39.
- **References:** [R09 Tiered fortification and ramparts, reference for layered terraces](https://commons.wikimedia.org/wiki/File:Ramparts_(fortifications)_around_Mont_Saint-Michel,_one_of_France%27s_most_recognisable_landmarks_(32880858366).jpg) · [R11 Fortified city entrance, actual gate depth and walls](https://commons.wikimedia.org/wiki/File:One_of_the_entrances_to_the_Fortified_City_of_Carcassone.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 36 returnvalley
**Rivendell revisited · 10–14 seconds (proposed)**

- **Story:** The travellers visit the Elven sanctuary on the road home.
- **Scene direction / graphics:** Same landmark DNA as 10 but dusk/soft gold, fewer figures, waterfalls and garden terraces calmer; route direction and framing differ.
- **Road blocking / player viewpoint:** Enter via quiet hillside terrace, loop around garden rather than Council courtyard, traverse a short gallery and bridge then exit through warm meadow.
- **Numbered micro-stories and supporting beats:** 36.1 waterfall recall; 36.2 Elrond and companions wave farewell by garden; 36.3 depart under arch toward Shire.
- **Audio:** Water, soft ambience, original gentle motif variation.
- **Pass criteria:** Looks recognisably Rivendell but not identical lap; no duplicate council; readable farewell and natural transition.
- **References:** [R05 Alpine waterfall and vertical valley](https://commons.wikimedia.org/wiki/File:Lauterbrunnen_Waterfall.jpg) · [R09 Tiered fortification and ramparts, reference for layered terraces](https://commons.wikimedia.org/wiki/File:Ramparts_(fortifications)_around_Mont_Saint-Michel,_one_of_France%27s_most_recognisable_landmarks_(32880858366).jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 37 scouring
**The Scouring of the Shire · 12–16 seconds (proposed)**

- **Story:** Book-only return: the hobbits find the Shire altered and reclaim it; no graphic violence.
- **Scene direction / graphics:** Damaged fence, grim wheelworks/chimneys, bare-tree patches, Hobbit doors with boarded sections; gradation toward restored garden as road progresses. Saruman/ruffians optionally implied with silhouettes.
- **Road blocking / player viewpoint:** Enter through rough gate, weave along rough-surfaced village street. Sweep around central recovered lane and onward through reopened garden gate; speed variety via surface/geometry, all lanes equivalent.
- **Numbered micro-stories and supporting beats:** 37.1 homecoming initially bleak; 37.2 four hobbits stand against intimidation; 37.3 villagers reclaim town, damaged works in distance; 37.4 brighter signs of rebuilding and repaired grass.
- **Audio:** Woodwork, hammering, footsteps, music-like original hopeful ambience.
- **Pass criteria:** Recognisably a changed Shire, not another Bree; no graphic threat; distinct recovery reveal. Explain book-only event in story register.
- **References:** [R01 English cottage materials / domestic scale](https://commons.wikimedia.org/wiki/File:Thatched_cottage,_Stretton_on_Fosse.jpg) · [R04 Galleried inn and timber courtyard](https://commons.wikimedia.org/wiki/File:The_George_Inn_(7327440906).jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 38 havens
**The Grey Havens · 12–17 seconds (proposed)**

- **Story:** Frodo, Bilbo, Gandalf and Elves depart west; farewell for Sam and companions.
- **Scene direction / graphics:** Quiet silver-blue harbour at sunset, tall white-sailed vessels, stone quay with arched galleries, distant sea horizon and reflections.
- **Road blocking / player viewpoint:** Enter harbour through stone arch, long curve following waterfront and sweeping around farewell island adjacent to ship gangway. Dock itself not driveable; depart via elevated seaside promenade with sight back toward departing vessel.
- **Numbered micro-stories and supporting beats:** 38.1 harbour and sails reveal; 38.2 farewell party readable at bend; 38.3 ship cast-off animation mirrors player departure, no shared global event; 38.4 last sea vista then countryside.
- **Audio:** Gulls, water and rigging, restrained original bittersweet cue.
- **Pass criteria:** Player sees farewell group and ship depart ≥3 s, road clear of dock; no forced stop; narrative returns focus to Sam's home.
- **References:** [R07 Danube Iron Gate gorge / reference for river scale](https://commons.wikimedia.org/wiki/File:IronGate.jpg) · [R12 Historical harbour and sail silhouettes](https://commons.wikimedia.org/wiki/File:Sailing_ships_Fremantle_Harbour.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.

### Stage 39 home
**Hobbiton · Home · 10–15 seconds (proposed)**

- **Story:** Sam returns to a restored Shire; the adventure and race conclude, with loop repeat only when mode requires.
- **Scene direction / graphics:** Green dawn and gardens, flowers and rebuilt homes; warm family gathering; same visual geography cues as stage 01, different time and atmosphere.
- **Road blocking / player viewpoint:** Follow rolling countryside, pass through garden lane over a little bridge and final bend onto finish straight. Seamless joining to stage 01 for multi-lap mode, dedicated finish celebration after completion.
- **Numbered micro-stories and supporting beats:** 39.1 green hills reveal; 39.2 restored homes and returning traveller welcomed; 39.3 final finish line, cheering characters and results after crossing; no premature control lock.
- **Audio:** Birds, brook, original home melody variation, race completion sound.
- **Pass criteria:** Finish rank calculated at real line; final stage visibly concludes story, no forced delay before timing; repeat resets only appropriate per-lap events and no duplicate reward.
- **References:** [R01 English cottage materials / domestic scale](https://commons.wikimedia.org/wiki/File:Thatched_cottage,_Stretton_on_Fosse.jpg)
- **Art/animation handoff prompt:** Create a three-panel original concept board showing arrival silhouette, key action in driver-eye perspective, and exit/consequence. Include a miniature top-down route sketch, eye line, two racing lanes, scene clearances, foreground/midground/background, materials and lighting. Match the scene direction above, not any specific film frame; show characters performing the beat, not standing idle. Review board before modelling.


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

### B. Anduin – individual rafts and Argonath (16)
Goal: racing on water for long enough to appreciate both statues. No shared launch or dock queue, no rank loss due to story, preserve time gaps even while steering is temporarily guided. A proposed 3–5-second glide is preferable to a two-second blink; begin with a 2-second minimum trial and extend if the statues cannot be read. Entry and exit remain part of the race.

```mermaid
flowchart LR
  A[Land reveal of both kings] --> B[Equal dock ramp]
  B --> C[Personal raft visually latches]
  C --> D[Curved downstream glide between kings]
  D --> E[Personal dock release]
  E --> F[Land acceleration toward Amon Hen]
  L[Left giant statue] -. framed .-> D
  R[Right giant statue] -. framed .-> D
```
| Beat | Design requirement |
|---|---|
| Reveal | Show the approaching canyon and raised arms/monument scale before latch, not after |
| Board | All karts get personal platforms; parallel visuals, shared progress definition, no capacity constraint |
| River | The underlying travel follows the river curve. Camera continues forward; a mild upward framing reveals two kings and reflections; wake makes speed legible |
| Land | Downstream dock on opposite bank; align exit with road; return full steering immediately and smoothly |
| Fairness | A fixed entry-to-exit time profile for every kart, preserving entry order and elapsed gaps (race clock continues). Do not merge lanes in a way that causes crashes; no speed boosts, rank penalty or free overtake from cinematic alone |

Prompt: original concept storyboard from dock to open canyon to tiny raft between towering statues, monumental geometry and waterline reference R07/R10; build small player karts to read relative scale. A human-scale platform must feel like carrying the car, not magically freezing it. If synchronized visual rafting cannot satisfy the fairness contract, fallback to a stable river-following ride visually dressed as a floating deck until engineering resolves it.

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
| 22 Orthanc | Tower ahead, Ents gather | Circle the tower almost completely; Ents swing/throw stones at separate structures; visible impact and debris safely offset | Flooded works and Saruman overlooking ruin |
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
- Race position is earned by driving. Every scenic transport segment has identical progress/time profile, no queue, no resource capacity, no NPC collision, no storyline-induced overtake. The clock remains continuous; preserve entry gaps on exit. Player-controlled approach and exit remain competitive.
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
| Route integrity | Every planned portal, hairpin/orbit, climb and bank follows agreed checkpoint order; no shortcuts, intersecting centreline, sudden jumps or scenery clipping. |
| Race integrity | Two or more humans/AI enter at different times/positions; cinematic transports preserve timing/order, no shared queue, no scene-dependent rank anomalies; clock and results match actual path. |
| Visibility & accessibility | Test night, storm, fog, bright water, fireworks, lava and creature swoops; lane visible, no harmful strobing, input unchanged. |
| Narrative | Check event order and distinct parallel thread labels, recurring Gollum continuity, setup/payoff of phial, book-only Tom and Scouring, one-way/complete-loop distinction. |
| Devices | Test on landscape phone/tablet, tilt and manual controls. Assess performance at sparse/peak crowds and water particles; original art retains recognisable composition at reduced graphics settings. |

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

**Changelog:** v1.0 — initial detailed 39-stage design, 171 numbered beats (including supporting beats), micro-story rhythm, detailed Ford & raft briefs, Tim's newest visual/story feedback, imagery references and race/visual acceptance contract. No gameplay changes.
