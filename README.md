# Ned’s Car

[Play Ned’s Car](https://timsayer.github.io/neds-car/) in landscape on a phone, tablet or computer. Pick a nickname, driver and vehicle in the [Garage](https://timsayer.github.io/neds-car/?garage=vehicles&v=22). Use an invented name. Names and career stats appear on the public leaderboard.

## The garage

Drag the model to turn it or press **Turn**. Tap a locked vehicle or driver to preview it and see the goal. Choose **Style** to customise the current ride. All ten vehicles have the same racing performance. Classic circuits keep their own karts.

Finish races, story stages, time trials or ranked races with friends to earn laps. Practice, retirements and unfinished races do not count. Previous ranked laps count automatically. Older solo times stay on the local leaderboard and earn no retroactive unlocks.

| Completed laps | Vehicle |
| ---: | --- |
| 1 | Clown Car |
| 5 | Fire Engine |
| 10 | Motorbike |
| 15 | Citroën 2CV |
| 20 | Ford Model T |
| 30 | Ferrari Spider |
| 50 | Formula One |

Eight new human drivers are ready to race immediately. Beat the sleigh in a solo **Race Santa** to unlock Santa. Win **Jesse’s Web City** three times against computer drivers or in ranked races with friends to unlock Spidey. Choose any difficulty. Both challenges start with version 22.

## Monaco Grand Prix

City race, 3.337 km. Race the uphill Casino Square, Fairmont hairpin, Portier, tunnel, Nouvelle Chicane, Tabac, pool complex and La Rascasse. Braking zones are kept clear of the boost strips. The kart-sized street geometry and elevations are adapted for play. [Race Monaco](https://timsayer.github.io/neds-car/?track=monaco&v=23).

## Lord of the Rings · v28

[Drive the Shire to Mount Doom](https://timsayer.github.io/neds-car/?track=lord-of-the-rings-one-way&v=28) or [race the full loop](https://timsayer.github.io/neds-car/?track=lord-of-the-rings&v=28). Find both in Family Race. The one-way journey has 33 named chapters; the loop adds six homeward chapters. From Hobbiton, the ferry, Bombadil and Bree, through Rivendell, Moria and Lothlórien, to Rohan, Gondor, Mordor and the final struggle. The story roadbook names the current and next chapter. Original stylised geometry and animated figures depict the literary landmarks; this compressed race interleaves parallel journeys rather than recreating a literal geographic route. Version 26 rebuilds the physical racing line and terrain: winding wooded trails with four layers of trees, a 40 m snowy climb at Caradhras, waterfalls across the driving line, Moria and Shelob’s enclosed caves, a route through the Golden Hall and the citadel of Minas Tirith, and the ascent into Sammath Naur. In v27 the one-way route was about 7.38 km and the loop about 9.54 km (layout 3, race server version 21). Other circuits and steering physics remain unchanged. Version 27 adds physically winding S-bends, a sustained climb through Minas Tirith and original drive-through story set pieces, including the enlarged Bag End hallway, the Prancing Pony courtyard, the Barrow passage, Bruinen flood, opening Doors of Durin, Chamber of Mazarbul, Glittering Caves, seven gates of Minas Tirith, hidden ranger refuge and the Crack of Doom. Eighteen optional glowing quest marks reward steering through the story; they are local-only and do not alter speed, race results, rankings or the server. Visual landmarks are the book-inspired, race-scale adaptation, not a film or existing game recreation. Physical-device tilt and frame rate still require a handset check.

**Version 28 — Theatrical quest.** See the [39-chapter scene storyboard](storyboard/lord-of-the-rings.md). At night, drive the enlarged 0.57 km Shire with two sweeping village circuits, through the birthday party and beneath lanterns and original dragon-shaped fireworks. Helm’s Deep has rain, staged defenders, an animated wall-side burst and dawn; Isengard has a broad driveable arc around Orthanc, attacking Ents and water surges. Additional infantry, charging cavalry and diving winged riders turn Amon Hen, Moria, Osgiliath and the Pelennor into lived-in scenes. The seven-gate route at Minas Tirith now rises approximately 30 m through winding city streets. A blue/amber/green cinematic colour grade, sound cues triggered by progress, and four optional marked lane-clearance challenges accompany the 18 quest marks. Clearance scoring does **not** cause physical collisions or affect race times, rank or multiplayer authority. This is original stylised 3D stagecraft, not film footage or photoreal film-quality recreation; the dramatic Citadel crisis is implied non-graphically. The one-way race is now approximately 7.88 km (5:17 no-boost Beginner simulation) and the full loop 10.04 km (6:33); the race server uses version 22/layout 4. Refresh both racers' browsers before joining the updated LOTR tracks. Physical phone tilt and frame-rate testing still need Tim’s handset.


## Race TV

Open [Race TV](https://timsayer.github.io/neds-car/tv/) in a TV or laptop browser. On each device, choose the TV icon on the home screen, in Race Friends, or while paused. Enter the six digits on the TV, choose a nickname and tap **Pair with TV**. Allow the request on the big screen. Only pair with a trusted display. This code is separate from the race invitation.

Start a solo, story, practice or friends race as usual. Each paired device supplies its own game camera, including computer opponents in the scene. Keep the game in the foreground on the controller. For larger buttons, tick the option in the TV panel. Audio stays on the playing device. Race TV never takes a driver slot.

- The display follows each new race in the same session for up to four hours. It returns to the pairing screen between races. A short interruption allows up to a minute for the screen to reconnect. A server restart can end the session.
- Use the arrow keys and OK, or a mouse, to open **Drivers**, select any subset or **Show all**, and change the two-view split. Select a picture to focus on one racer and select it again to return. **Fit picture** keeps the full transmitted picture visible.
- End the session on the TV, remove a single driver under **Drivers**, or use **Pause → TV → Disconnect TV** on the playing device.
- The TV receives a silent game canvas and limited race information. It does not capture your phone screen, camera or microphone. Direct WebRTC connections may expose a network address to the other device. If a direct connection cannot be established, **Lite** sends smaller, less frequent pictures via the race service. Use Lite for watching. Always check steering delay before relying on a TV.
- Test with the local worker and static server described below. Run `node tests/race-tv.cjs` for two clients and a TV or `node tests/tv-grid.cjs` for ten clients. Set `LITE=1` for the fallback. Local direct tests use the local network only. Use `LOCAL_STUN=1` only with a test STUN responder on 127.0.0.1 port 3478.

## Race friends

The host chooses a circuit, difficulty, 1, 3, 5 or 10 laps and whether boost pads appear. Share the room link or six digits privately. Up to ten drivers can enter before the start. Rooms with an older eight-seat client keep the eight-driver limit. Guests tap Ready, then the host starts. A free starting grid has no computer entries. If the host leaves the lobby another connected player can start.

Opening the menu while racing puts the kart on autopilot. A stranded kart also gets a brief recovery assist online. Leaving retires it immediately. A lost connection gets 15 seconds to reconnect. After the flag, finishers park and watch the rest of the field, with no winner-based time limit. Once everyone has finished or retired, the game fades into results. Copy results shares the final times by link when the server has saved them.

## Friends & Family — version 29

Open **Friends & rankings** from home, or **Friends & Family** from Race Friends. Save a made-up racing nickname. Copy your friend invite and share it privately; either recipient must accept (reciprocal requests also count as consent). Friends automatically appear on both boards. Family, friend and team groups are invitation-only, and you can join multiple groups. To remove a group member, use the group owner's controls; this also invalidates its old invite. The older six-digit ranked groups and teams are still accessible through **Rankings & existing teams**.

The private boards show ranked human-race points (all time, week, and month from this release), solo races, wins, trials, laps, story stars, garage rewards and personal best laps by circuit and difficulty. New solo results sync cumulatively per driver/device, so retries do not award extra progress; older locally stored personal bests are not backfilled because those records can be shared by multiple drivers on a device. Story stars and existing garage/ranked totals are included. Solo times are self-reported and never award ranked points or coins.

A visible named driver sends a heartbeat about every 40 seconds: green Online or Playing now means a heartbeat arrived in the past two minutes; amber Active recently means less than five minutes. Only accepted friends and fellow private group members see this information. Status sharing can be disabled in the hub. Race Friends shows how many accepted friends are online.

**Find online player** searches for another consenting real player for up to 60 seconds, then offers a retry. It uses an anonymous, casual, unranked two-player, one-lap Alpine Blue room at Beginner difficulty. No chat, real profile name, public directory or automatic friend connection; the host still starts once the other player is ready. Both players use short-lived private room tickets. Private friend rooms retain their existing ranked rules.

## Rankings, teams and recovery

Two or more distinct human profiles must finish. Places 1–8 score 12, 9, 7, 5, 4, 3, 2 and 1 points respectively. Ninth and tenth earn ranked lap rewards and no position points. Ties in points favour more wins and then fewer races. Local races, practice, story, time trials and retired entries earn no ranking points or ranked laps. Each ranked lap gives 10 XP and one coin. Each point also gives one coin. Special paint costs 25 coins and leaves points intact. All kart designs have the same performance. Average lap time is total race time divided by laps, across all ranked tracks.

All time and This week show everyone, or the current members of a group or team. The week starts on Monday at midnight UTC. Each driver can belong to one named group and one named team. Group and team invite numbers are separate from race numbers.

Use **Garage → Rewards → Drivers on this device** to add or switch drivers on a shared tablet. Each driver has their own unlocks, look and recovery key. Anyone with access to that browser can switch between saved drivers.

Wait for **Synced** and use **Move your driver** to copy the current driver's key somewhere private. Enter it on another device to restore the career and unlocks. Anyone with the key controls that driver. Race codes and result links never contain it. Story stars, chosen outfits, vehicle settings and solo times stay in the browser.

Solo progress saves on this device and retries after a lost connection. Each device submits cumulative totals so retries cannot award the same laps twice. Solo counts unlock cosmetic items only. The server awards competitive points, coins, XP and ranked laps independently.

## Driving

Beginner provides automatic acceleration and lane assistance. Intermediate uses GO and BRAKE with guided steering. Advanced adds spins and reverse. Tilt to turn or use the on-screen controls. If motion sensors are available you can enable Tilt pedals in the harder modes. Hold the device upright to brake, tip its top edge away from you to accelerate, and use the buttons to override it. Hold the phone in your normal driving position as the countdown reaches GO. If your grip changes, tap Pause → Re-centre steering and wait for the tick before resuming. In Advanced, tap an arrow to make small corrections or hold it to change lane. Release it to settle the kart. Clipping the barrier costs some speed, with more lost for a harder impact. Motion needs HTTPS and permission on supported devices.

On a keyboard use the arrows or WASD, X for reverse, C for chase, cockpit or overhead view and hold R to look back. P pauses solo play. The mirror button works while held.

In **Solo → Quick race**, select 1–9 computer opponents next to **Race computer**. The game remembers your selection on this device. Drivers have their own pace, braking, acceleration and overtaking preferences. The starting order and form change between races. Story keeps four rivals. Only races with friends count towards the online rankings.

Solo also offers time trials and practice. Practice is endless on circuits and ends at the destination on one-way routes. **Story** has its own five chapters. Finishing opens the next chapter. Earn one star for finishing, two for a podium and three for a win.

## Choose a map

Tap the map name on the home screen or **Maps** in Solo or Race Friends. Each of the 47 maps has an in-game preview. All are available immediately. The same numbers appear in the gallery, selector and home screen. Saved times, Story stars and old links use the original track IDs.

| Maps | Category | What to expect |
| --- | --- | --- |
| 01–10 | Themed | Ten worlds including Crash Eight and Race Santa |
| 11–12 | Classics | Sunny and Halloween keep their original karts |
| 13–18 | Race circuits | Nürburgring, Silverstone, Goodwood, Spa-Francorchamps, Monza and Suzuka |
| 19–26 | City races | London, Paris, Poznań, Rome, Budapest, New York, Pamplona and Monaco |
| 27–38 | Road trips | Eleven one-way drives including the Wild Atlantic Way, plus the North Coast 500 loop |
| 39–43 | Australia | Great Ocean Road, Nullarbor Run, Western Australia, East Coast and Red Centre |
| 44–47 | Family Race | Ned’s Yeti Peak, Polly’s Rainbow Realm, Jesse’s Web City and Lord of the Rings |

Western Australia, East Coast and Red Centre offer a choice of **Loop** or **One way**. Lord of the Rings also offers a return loop or one-way journey to Mount Doom. [Track and sound credits](docs/credits.html).

## Short races

* [Crash Eight](https://timsayer.github.io/neds-car/?track=crash-eight&v=21) starts with ten laps and nine computer rivals. A clean lap takes about 22–29 seconds. The four boosts sit just before and after the bends. Watch the lamps at the yellow box. Cars arriving on different branches can collide, bounce apart and spin twice in opposite directions. You regain control in 2.24 seconds. Keep an eye on the slower drivers as you lap them.
* [Race Santa](https://timsayer.github.io/neds-car/?track=santa&v=21) is a one-on-one Solo chase. Take the bridges and tunnels while Santa and his six reindeer fly above. Aim for all 19 boosts and hug the inside of the turns. Santa follows a fixed schedule for your difficulty, boost setting and lap count. On Beginner with boosts his one-lap target is 1:25.450. In Race Friends, only human drivers count towards positions and points.
* [Pamplona](https://timsayer.github.io/neds-car/?track=pamplona&v=21) is in City races. Follow Santo Domingo, Plaza Consistorial, Mercaderes and Estafeta to the bullring. The fictional return leg goes via Plaza del Castillo. A nudge pushes the bull aside and slows the kart. Watch for the turn and charge warning. A head-on hit sends you spinning. The herd follows a shared clock in Race Friends, with a brief local deflection for each driver who makes contact.

## Lava Mountain

[Race the eruption](https://timsayer.github.io/neds-car/?track=lava&v=21). Climb the volcanic ridge, weave through the lava tubes and cross six bridges. Watch the yellow arrow under the elevation graph. It points to the clear side of the road. Twelve runners come downhill in pairs. If you get too close, your kart brakes and recoils before contact. The thirteen lava flows change width and cancel your boost if you clip one.

## Race circuits

The three new circuits start at one lap. The distance beside the elevation graph counts down to the next corner. The tracks use real lap lengths with eased chicanes, estimated heights and original scenery. Simulated Beginner times below include boosts.

| Circuit | Lap | What to look for | Time |
| --- | --- | --- | --- |
| [Spa-Francorchamps](https://timsayer.github.io/neds-car/?track=spa&v=21) | 7.004 km | Dip through Eau Rouge, climb Raidillon and head into the Ardennes forest | 2 min 06 s |
| [Monza](https://timsayer.github.io/neds-car/?track=monza&v=21) | 5.793 km | Pass the classic cars and drive under the old banking on the run to Ascari | 2 min 03 s |
| [Suzuka](https://timsayer.github.io/neds-car/?track=suzuka&v=21) | 5.807 km | Follow the Esses, cross the figure of eight at two heights and return to the Ferris wheel | 2 min 02 s |

## City circuits

City races start at three laps and remember your last selection. Choose one, three, five or ten laps. With boosts, a simulated Beginner time trial takes about 85 seconds in London and 77–79 seconds on the other five original city courses. Earlier solo times stay on the device, separate from new records. In the chase view, the camera glances towards nearby landmarks. River crossings appear on the map where applicable. Watch the yellow warnings for a police checkpoint or a crowd on a traffic island. Follow the arrow to pass on the open side. If you get too close the kart slows and steers away from the visitors.

* [London](https://timsayer.github.io/neds-car/?track=london&v=ldn3) starts southbound at Tower Bridge. Head past HMS Belfast, the Shard, Borough Market and the Golden Hinde. Circle Shakespeare’s Globe, take Southwark Bridge onto the north bank and follow the Embankment. Cross Waterloo Bridge for the National Theatre, Royal Festival Hall and London Eye. Take Westminster Bridge towards Big Ben and lap Parliament Square anticlockwise past the Mandela and Churchill monuments and Westminster Abbey. Follow Birdcage Walk to the changing of the guard at Buckingham Palace. Circle the Victoria Memorial, head down The Mall and drive under Admiralty Arch. Return via Trafalgar Square, Fleet Street, St Paul’s, the Walkie Talkie, Leadenhall Market, the Gherkin and the two Tower of London gates. Watch for taxis, buses, deliveries, crossing pedestrians and a fruit cart. [Explore the surrounding districts](https://timsayer.github.io/neds-car/london-view.html?v=ldn3) or [read the map notes](docs/LONDON-WORLDBUILDER.md).
* [Paris](https://timsayer.github.io/neds-car/?track=paris&v=21) runs down the Champs-Élysées to Concorde, then past the Madeleine, Palais Garnier and the Louvre. Pont d’Arcole and Petit Pont take you across the two arms of the Seine via Notre-Dame. Continue to the Panthéon and Orsay, then cross Pont Royal and Pont Alexandre III for Les Invalides. Pass the Eiffel Tower, take Pont d’Iéna to the Trocadéro and return past the Arc de Triomphe. Look out for the cycling pack, the working carousel, the Ferris wheel and the fountains at the Trocadéro.
* [Poznań](https://timsayer.github.io/neds-car/?track=poznan&v=21) leaves Plac Wolności for the Old Market Square. Look up at the Town Hall for the goats. Cross the Warta and Cybina past the cathedral, then follow the miniature train and rowers around Lake Malta to the Lech brewery. Cross the Warta again for Stary Browar, the Imperial Castle, the fairgrounds and the stadium. Look out for the rail display, Palm House and cycling groups. The return runs past Lake Rusałka, the church of St Padre Pio and the brick and timber houses of Nowy Strzeszyn. Look for the cycle path, shops, square and park before heading back through Jeżyce. On the last part of the lap, the paw sign points left towards the cheering crowd in Nowy Strzeszyn. Look for balloons by the house and two illustrated Logan posters along the way.
* [Rome](https://timsayer.github.io/neds-car/?track=rome&v=21) passes the Colosseum, Trevi Fountain and Pantheon. Cross Ponte Sant’Angelo towards the castle, drive past St Peter’s and cross the Tiber again on Ponte Palatino. Watch for the tricolour flypast and drive through Porta Santo Spirito.
* [Budapest](https://timsayer.github.io/neds-car/?track=budapest&v=21) takes the Chain Bridge to Castle Hill. Return over Liberty Bridge for the opera house, Heroes’ Square and Parliament. Look for the working funicular, the observation wheel, the park balloon and a passing train.
* [New York](https://timsayer.github.io/neds-car/?track=new-york&v=21) leaves Brooklyn Heights via the Brooklyn Bridge. Follow the waterfront past One World Trade Center, pass a spraying fireboat and the flight deck of the Intrepid, then visit Times Square and the library lions. Return through Chinatown to Manhattan Bridge.

In Poznań’s chase view, Edd and Marta wave and Logan looks around before the countdown camera returns to the kart. The shorter Poznań circuit keeps the same street sequence and has its own solo records. Earlier times remain on the device. The house and its sign are a fictional stop. There is no real house number or address in the game. The characters and posters are original game models and illustrations.

The street bends, riverbanks and monuments share a local projection of latitude and longitude. Poznań gives the centre and the residential streets of Strzeszyn more space than the roads connecting them. The courses are compressed for racing, with wider lanes, rounded turns, shortcuts through pedestrian spaces and some moved buildings for sight lines. They are fictional closed circuits. Use a street map for real journeys.

## Road trips

These are compressed, hand-built scenic drives. The towns are in driving order, with invented road alignments and short distances between them. The descent into Kimberley’s Big Hole and the Rottnest Island causeway are fictional racing sections. Old solo times for longer layouts stay separate. Times below are rounded from simulated Beginner runs with boosts. Traffic, bumps and missed pads will change them.

Choose **Solo** for a time trial, practice or a race against up to nine computer drivers. Choose **Race Friends** for two to ten players.

| Route | What to look for | Approximate time |
| --- | --- | --- |
| [Land’s End to John o’ Groats](https://timsayer.github.io/neds-car/?track=lands-end&v=21) | Exeter’s quayside and twin cathedral towers, Taunton’s market and cricket ground, the Avon Gorge beneath Clifton Suspension Bridge and the Forth crossings. | 3 min 54 s |
| [Nullarbor Run](https://timsayer.github.io/neds-car/?track=nullarbor&v=21) | Start at Ceduna’s oyster, pass the Penong windmills, a giant wombat and whales at Head of Bight, then race through to Norseman. | 4 min 52 s with three stops |
| [Cape Town to Cairo](https://timsayer.github.io/neds-car/?track=cape-to-cairo&v=21) | Climb out of the Big Hole, pass the Three Dikgosi in Gaborone and cross the gorge at Victoria Falls on the way north. | 5 min 39 s |
| [Route 66](https://timsayer.github.io/neds-car/?track=route-66&v=21) | Cross the Mississippi on the bent Chain of Rocks Bridge, then look out for Tulsa’s Blue Dome and the Mojave’s Joshua trees. | 5 min 5 s |
| [Arctic Ice Road](https://timsayer.github.io/neds-car/?track=arctic&v=21) | Pass the sternwheeler in Whitehorse, the dredge near Dawson and the ice-cored hills outside Tuktoyaktuk. | 4 min 49 s |
| [Venice to the Dolomites](https://timsayer.github.io/neds-car/?track=venice&v=21) | Cross the lagoon, drive past the arcades and bell towers of the Veneto and climb through Cortina to Passo Giau. | 4 min 53 s |
| [Silk Road](https://timsayer.github.io/neds-car/?track=silk-road&v=21) | Watch the Bosphorus ferries, pass the Registan and the grape trellises at Turpan, then drive through the gate at Jiayuguan on the way to Xi’an. | 5 min 17 s |
| [Pacific Coast Highway](https://timsayer.github.io/neds-car/?track=pacific-coast&v=21) | Drive from San Francisco via the Santa Cruz boardwalk and Big Sur to the pier in Santa Monica | 2 min 42 s |
| [South Island](https://timsayer.github.io/neds-car/?track=south-island&v=21) | Leave Queenstown beside the lake, pass the Kingston Flyer and emerge from Homer Tunnel on the descent to Milford Sound | 2 min 46 s |
| [Atlantic Road & Trollstigen](https://timsayer.github.io/neds-car/?track=atlantic-road&v=21) | Cross Norway’s island bridges, drive along a ferry deck and climb past Stigfossen waterfall | 2 min 49 s |
| [Across the Andes](https://timsayer.github.io/neds-car/?track=andes&v=21) | Head west from Mendoza via Puente del Inca, the border tunnel and the switchbacks of Los Caracoles to Los Andes | 2 min 50 s |
| [Wild Atlantic Way](https://timsayer.github.io/neds-car/?track=wild-atlantic-way&v=21) | Start at Muff in Donegal. Pass Malin Head, Galway, the Cliffs of Moher, the Shannon estuary and the cable car at Dursey on the way to Kinsale. | 6 min 2 s |
| [North Coast 500](https://timsayer.github.io/neds-car/?track=north-coast-500&v=21) | Loop clockwise from Inverness Castle over Bealach na Bà to Applecross, then via Ullapool, Kylesku, Durness, John o’ Groats, Dunrobin Castle and Kessock Bridge. | 4 min 57 s |

Select **Route guide** in Solo or Race Friends to explore these two coastlines. Tap a point on the map or search the stops. The navigator follows approximate geographic waypoints while the race uses gentler bends, compressed distances and some repositioned sights. Scottish detours and offshore destinations appear as views, departure points or signs on the main course.

The Irish drive includes 284 named stops covering all 188 entries in the [printed passport](https://www.govisitinishowen.com/wp-content/uploads/2019/10/WAW-Passport-information.pdf). Look for the 15 signature points and the brown signs with a blue wave. Scotland includes 118 distinct named locations and six bridge or causeway crossings. See the [official NC500 route map](https://www.northcoast500.com/wp-content/uploads/2018/07/NC500-Official-Map.pdf).

**Nullarbor fuel strategy.** A full tank covers just under a third of the trip. Look for the fuel prompt before each of the 11 roadhouses. Steer well left before the lane divider, pass under the canopy between the pumps and follow the boost arrow out. The speed limit costs about four seconds per visit even with the exit boost. Try Nullarbor Roadhouse, Madura and Balladonia. An empty tank cuts speed in half. Beyond the last pumps a reserve lets you finish at 75% speed. Keep clear of the slow three-trailer road trains in the left lane.

## Australia

In **Maps → Australia**, pick one of the five routes. On Great Ocean Road and the three return loops, follow the blue chevrons. Only the boosts for your direction light up. Pads for returning drivers are staggered at least 48 metres from the outward ones. Two players meeting on the same stretch of tarmac each see their own arrows.

For the three drives in the table, choose the format below the course name. **Loop** uses a faster kart setting, with a turnaround checkpoint and oncoming racers on the way back. It starts at one lap. **One way** ends at the far destination. The time shown for a loop is for one full return trip.

| Drive | One way | Loop |
| --- | --- | --- |
| Western Australia • Perth to Broome | [3 min 28 s](https://timsayer.github.io/neds-car/?track=western-australia-one-way&v=21) | [5 min 1 s](https://timsayer.github.io/neds-car/?track=western-australia&v=21) |
| East Coast • Melbourne to Port Douglas | [3 min 35 s](https://timsayer.github.io/neds-car/?track=east-coast-one-way&v=21) | [5 min 7 s](https://timsayer.github.io/neds-car/?track=east-coast&v=21) |
| Red Centre • Darwin to Adelaide | [3 min 32 s](https://timsayer.github.io/neds-car/?track=red-centre-one-way&v=21) | [4 min 56 s](https://timsayer.github.io/neds-car/?track=red-centre&v=21) |

[Race the Ghan in Red Centre](https://timsayer.github.io/neds-car/?track=red-centre&v=21). Look through the windows of the dining and lounge cars. Other sights include Darwin’s lagoon, Alice Springs Telegraph Station, Uluṟu and the campfire at Manguri. On the coast, look out for the Maheno wreck in Queensland, the banana plantations at Carnarvon and the saltworks at Port Hedland.

[Great Ocean Road](https://timsayer.github.io/neds-car/?track=great-ocean-road&v=21) remains a lap race. Keep left on the shared road out to the Twelve Apostles, pass the roundabout checkpoint and return on the same stretch. Opposing drivers can collide. The imaginary glass span has open sides. Going over the edge costs three seconds before the kart returns to the road. A round trip takes about two minutes on Beginner.

[Try the ten-kart grid](https://timsayer.github.io/neds-car/?track=great-ocean-road&opponents=9) or set the opponent selector to nine if you have a saved preference. The map puts outbound badges above the route and returning drivers below. Amber highlights show who is approaching from the opposite direction. Look for kangaroos near Eastern View, koalas at Kennett River and in the Otways, dolphins, humpbacks and low-flying gulls. Wildlife is decorative.

### Scenery references

* Pamplona — [city council’s guide to the encierro](https://www.pamplona.es/en/turismo/recorridodelencierro).
* The expanded London route uses [St James’s Park monuments](https://www.royalparks.org.uk/visit/parks/st-jamess-park/monuments), [Shakespeare’s Globe](https://www.shakespearesglobe.com/discover/about-us/globe-theatre/), [the National Theatre](https://southbank.london/see-and-do/national-theatre) and [20 Fenchurch Street](https://www.cityoflondon.gov.uk/things-to-do/architecture/modern-architecture/20-fenchurch-street).
* Other city additions include [Jardins du Trocadéro](https://www.paris.fr/lieux/jardins-du-trocadero-1789), [the Mausoleum of Augustus](https://www.turismoroma.it/en/places/mausoleum-augustus), [BalloonFly](https://ligetbudapest.hu/en/the-project/balloonfly), [the John J. Harvey](https://hudsonriverpark.org/activities/john-j-harvey/), [Jane’s Carousel](https://brooklynbridgepark.org/places-to-see/janes-carousel/) and [the Malta regatta course](https://posir.poznan.pl/obiekty/malta/tor-regatowy-malta).

The scenery uses original models. These links give some of the architectural, landscape and wildlife references behind the routes.

* London — [central London map](https://content.tfl.gov.uk/central-london-cycleways-map-a3.pdf), [Tower Bridge](https://www.towerbridge.org.uk/stories/top-facts-of-tower-bridge), [Parliament’s towers](https://www.parliament.uk/about/living-heritage/building/palace/architecture/palacestructure/towers-of-parliament/), [Tower of London](https://www.hrp.org.uk/tower-of-london/history-and-stories/50-facts-about-the-tower-of-london/), [the Shard](https://www.the-shard.com/about/vision/).
* Poznań — [city map](https://visitpoznan.pl/storage/editor/plot-mapa-pl-uk-wydzierana-2025-ok.pdf), [Town Hall](https://cyryl.poznan.pl/kolekcja/ratusz-mkz/), [cathedral](https://archpoznan.pl/pl/katedra-poznanska), [Maltanka railway](https://www.mpk.poznan.pl/strefa-pasazera/turystyka/maltanka/), [trams](https://www.mpk.poznan.pl/tabor/moderus-gamma-lf04-ac-bd/), [Imperial Castle](https://ckzamek.pl/podstrony/3-siedziba/), [stadium](https://visitpoznan.pl/en/enea-stadion-venue), [parish](https://pio.archpoznan.pl/o-parafii), [Nowy Strzeszyn](https://architektura.muratorplus.pl/biblioteka/nowy-strzeszyn-poznan-aa-sKiS-NFAV-oEjL.html) and [street plan](https://bip.poznan.pl/public/bip/attachments.att?co=show&id=163383&instance=1097&lang=pl&parent=66180).
* Paris — [bridges](https://www.paris.fr/pages/a-la-decouverte-des-ponts-parisiens-les-plus-romantiques-18806), [Eiffel Tower](https://www.toureiffel.paris/en/the-monument/key-figures), [Louvre Pyramid](https://www.louvre.fr/en/explore/the-palace/a-pyramid-for-a-symbol), [Notre-Dame](https://www.notredamedeparis.fr/en/understand/architecture/plans/), [Seine booksellers](https://www.paris.fr/pages/les-bouquinistes-et-paris-histoire-d-amour-en-majuscules-7886).
* Silk Road — [Bukhara](https://whc.unesco.org/en/list/603/), [Margilan crafts](https://uzbekistan.travel/en/o/margilan-craft-centers/), [Silk Roads](https://whc.unesco.org/en/list/1442/), [Mogao Caves](https://whc.unesco.org/en/list/440/).
* Australian rail and coasts — [the Ghan at Manguri](https://www.journeybeyondrail.com.au/the-ghan/ghan-experience/off-train-experiences-the-ghan/ghan-manguri/), [Maheno](https://www.queensland.com/au/en/things-to-do/attractions/p-56b25e91d5f1565045da1460-maheno-shipwreck), [Carnarvon](https://www.carnarvon.org.au/about-the-region/seasonal/local-producemarkets.aspx).
* Circuits — [Silverstone Wing](https://populous.com/showcases/silverstone-circuit), [Goodwood Motor Circuit](https://www.goodwood.com/contentassets/917359557cb6472694cba7a5fdc110e4/1722671080-revival-2025---simplified-map-accessibility-v4.pdf).
* Britain — [Exeter Custom House](https://exetercustomhouse.co.uk/your-visit/), [Exeter Cathedral](https://www.exeter-cathedral.org.uk/how-old-exeter-cathedral/), [Taunton heritage trail](https://www.visitsomerset.co.uk/getmedia/3b61207b-e70e-4d99-b7f8-2d564a24ae56/4763-Heritage-Trail-A4-updated-Oct16.pdf.aspx), [Bristol landmarks](https://visitbristol.co.uk/things-to-do/sightseeing-and-tours/landmarks/).
* Africa — [The Big Hole](https://www.thebighole.co.za/index_htm.html), [Three Dikgosi Monument](https://gaborone.com/destinations/three-dikgosi-monument/), [Victoria Falls Bridge](https://www.asce.org/about-civil-engineering/history-and-heritage/historic-landmarks/victoria-falls-bridge/).
* Australia — [Penong Windmill Museum](https://southaustralia.com/products/eyre-peninsula/attraction/penong-windmill-museum), [Head of Bight](https://www.headofbight.com.au/whale-watching), [Nullarbor Links](https://www.nullarborlinks.com/downloads/CTS-2024-Itinerary.pdf), [Norseman’s tin camels](https://www.dundas.wa.gov.au/tourism/visiting-dundas/attractions/tin-camels.aspx).
* North America — [Chain of Rocks Bridge](https://www.nps.gov/places/chain-of-rocks-bridge.htm), [Carmacks](https://www.travelyukon.com/en/discover-yukon/regions-communities/carmacks), [Dredge No. 4](https://parks.canada.ca/lhn-nhs/yt/klondike/culture/lhn-nhs-drague4-dredge4), [Pingo Canadian Landmark](https://parks.canada.ca/lhn-nhs/nt/pingo/visit/roadtrip).

## Family circuits

Open a link, then choose Solo → Practice for a test drive or Race Friends to set up a room.

* [Ned’s Yeti Peak](https://timsayer.github.io/neds-car/?track=ned) climbs 150 metres before the lake jump. Keep your speed up to clear the 86-metre gap. Follow the left and right warnings to dodge the three Yetis. Falling in or getting squashed puts you back on the approach. Look both ways at the figure eight and try the cockpit camera in the full loop.
* [Polly’s Rainbow Realm](https://timsayer.github.io/neds-car/?track=polly) starts among the horses, dives into a mermaid lagoon, then takes off with winged unicorns. The bubble helmet and rainbow jets switch on automatically. Try the chase camera to see them.
* [Jesse’s Web City](https://timsayer.github.io/neds-car/?track=jesse&v=21) opens with Spidey, Spin, Ghost-Spider and TRACE-E swinging over the grid. Choose the standard chase camera for this sequence. On the bridges, watch Hulk leap and Iron Man fire up his jets.

**Follow the blue webs.** The heroes mark eight blue spider shields per lap. Steer through one to absorb a single hit within 5.6 seconds. A chime comes from the side where the shield lands. The orange rings mark danger. The yellow name badge points towards a gap and turns blue while protected.

Dodge Black Cat’s pounce, Green Goblin’s pumpkin, Rhino’s charge and Electro’s lightning. Look for Lizard’s potion, Doc Ock’s claws, Sandman’s giant fist and Zola’s spinning leap on the return. Villain positions, shields and collisions are shared by the solo and online race simulations.

## Lunar Leap

[Race on the Moon](https://timsayer.github.io/neds-car/?track=moon&v=21). On both run-ups steer left for one pad, keep straight for two or hold right through all three pink pads. Each pickup adds speed before take-off. Watch the distance counter as you fly over the crater. Without boosts the ramps still work. The green pools are only eight metres long down the centre and 35 metres long at the sides. Watch for saucers flying alongside both jumps, tractor beams lifting moon rocks, rockets and meteors. The flight paths are visual effects. They leave the launch lanes and low gravity unchanged.

## Nürburgring

[Race the Nordschleife](https://timsayer.github.io/neds-car/?track=ring). Start with one lap. Even at the higher kart speeds, the 20.832 km lap takes roughly five minutes in Beginner with boosts. There are 95 boost pads, a live section readout and two wall rides. The Karussell banks to 82° and the Mini-Karussell to 77° in this game.

The route uses [OpenStreetMap](https://www.openstreetmap.org/relation/38566) and Rhineland-Palatinate terrain data. See the [source notes, attribution and licences](docs/credits.html#track) and [adapted circuit data](docs/nordschleife.js). Road width, scenery and banking are stylised for the game.

## Summit Rush

[Select Summit Rush](https://timsayer.github.io/neds-car/?track=summit) and choose Solo → Practice for unlimited laps, or choose Race Friends to host a race. Watch the yellow dot on the elevation profile. The route climbs 94 metres past the cable cars, winds around two banked hairpins and drops down a suspension bridge. Gravity changes your speed, and banking helps you hold the bends.

Aim at the wide blue arrows on the way into each hairpin. Stay towards the inside for another boost partway round. Two more strips help on the climb to the summit and the last uphill bend.

Keep the kart straight through the blue gates. The wide boost pad gives every lane a run at the ramp. With boosts off you can still jump at speed, and a slower kart can simply drive over the lip. The display shows clearance while airborne. The tyres slide briefly as they hit the road again.

## Hosting and development

GitHub Pages serves docs from main. Cloudflare builds the race server from the separate private timsayer/neds-car-racing repository. Publish shared physics to both repositories. Each race runs in a Durable Object. Its simulation accepts controls, computes progress, resolves contact and owns the race clock. Active rooms are temporary and can end on a Worker restart. A separate object in the same binding keeps persistent SQLite race results, weekly and all-time totals, memberships and cosmetic purchases. Results are written once per race in a transaction. The legacy Google Apps Script archive handles old links and compatible classic races only. Its MATCH_KEY stays in encrypted Worker settings.

Use Node 22.13 or later. Version 30 uses the native ES module entry point (game.js) while the optional minified client bundle is not regenerated. To restore the bundled entry, run the following build and change the script entry in docs/index.html to grid.js with a fresh query version.

```sh
npx esbuild docs/game.js --bundle --format=esm --external:./three.js --minify --outfile=docs/grid.js
node --test tests/*.mjs
```

Run `npx wrangler@4 dev --local --port 8877` and `python3 -m http.server 8080 --directory docs` in separate terminals. With ws and Playwright available, point CHROME at Chromium and run the following locally. The portraits script regenerates the garage thumbnails from the character meshes. To regenerate the gallery from the in-game cameras run `node tests/tracks.cjs`.

```sh
node tests/league.cjs
LONG=1 node tests/friends.cjs
SUMMIT=1 LONG=1 node tests/friends.cjs
CIRCUIT=moon LONG=1 node tests/friends.cjs
CIRCUIT=ring node tests/friends.cjs
CIRCUIT=london node tests/friends.cjs
CIRCUIT=paris node tests/friends.cjs
CIRCUIT=poznan node tests/friends.cjs
node tests/welcome.cjs
GPU=1 node tests/welcome.cjs
CIRCUIT=lava node tests/friends.cjs
CIRCUIT=suzuka node tests/friends.cjs
CIRCUIT=budapest node tests/friends.cjs
CIRCUIT=andes node tests/friends.cjs
CIRCUIT=great-ocean-road node tests/friends.cjs
CIRCUIT=nullarbor node tests/friends.cjs
CIRCUIT=cape-to-cairo node tests/friends.cjs
CIRCUIT=ned node tests/friends.cjs
CIRCUIT=polly node tests/friends.cjs
CIRCUIT=jesse node tests/friends.cjs
CIRCUIT=western-australia-one-way node tests/friends.cjs
CIRCUIT=western-australia node tests/friends.cjs
CIRCUIT=east-coast node tests/friends.cjs
CIRCUIT=red-centre node tests/friends.cjs
node tests/pages.cjs
node tests/garage.cjs
node tests/portraits.cjs
```

