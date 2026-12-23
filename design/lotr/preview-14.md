# Ned’s Car · Journey 14

Based on the integrated Solo map at a0d1ec5e. All 39 stops are in the same order. One route supplies the normal game, the external stage picker and the separate race entry. The main menu still offers the usual three driving levels, lap count, boosts, opponents, time trial and practice.

## What to try

| Stage | What changed | How to check |
| --- | --- | --- |
| 1 | Removed doorway guides. A two-wide arrival can briefly jam the entrance. | Take a rival to the threshold. Both lose speed and restart in single file. |
| 2 | Four cable rafts. A new boat is available once its predecessor crosses one third of the river. | Pick a berth, wait at a busy one or miss between them. A miss returns the kart ten metres. The far cottage is scenery. |
| 10, 17 | Red mantle, horn and shield on the ranger skeleton. The road sweeps round a clearing. | Recognise Boromir at the Council. Watch the defenders, the shield hits, the last arrow and the kneel from the bend. |
| 12–13, 30 | Alternating reaches, timbered mine, ore carts, stair flights, a hammer and ten climber silhouettes. | Drive left, right, left and then clear the hammer on the right. Check the hands, feet and armour on both sets of pillars. |
| 14 | Cleared the short obstruction at the old bridge. The new layout is confined to the trial build. | In the main game the original crossing remains. In the trial look for two covered hairpins and the strike on the closest crossing. |
| 20 | Slower pass at the dais. The king straightens and loses his long grey beard as the spell breaks. | Look for the staff, the flash and the change before leaving the hall. |
| 22, 33 | Race-seeded falling stones roll towards the field. The lip stays exposed during the summit scene. | Change race seed and watch the landing shadow. Contact on the inside edge costs about five seconds at the summit. |
| 25, 27, 29 | Faramir wears green with a quiver. The river uses one water level under the crossing. The broken parapet allows falls. | Look from the approach under the upper road. Follow Faramir from Ithilien past the fire. |
| 28, 38 | Pelennor opens to 43.88 m between steering limits. Riders obstruct alternative lines. A quay edge is exposed. | Take both outer lines on grass and find the road again beyond the banners. Test the harbour reset. |

## Trial builds and recovery

Run npm test, npm run test:map and npm run build:lab from cinematic/quest-opening-05. Publish the regular dist entries, dist-map/assets/map47.js and the separate dist-lab/index.html under the name lab.html, with the corresponding hashed bundles. The lab build alone includes the three-crossing route and firework plumes. Use lab.html?stage=14&finish=0&rivals=0 or lab.html?scene=dragon&rivals=0 and choose Watch scene or Drive. The supplied screenshots informed the original staging. No film frames are used as textures.

Older public preview addresses now forward to the current course with their query intact. In each retired preview directory archive.html retains its original entry. The previous independent builds remain recoverable. Branch updates preserve each parent, unrelated maps and existing room layouts.

## Verification

The four single-driver steering simulations finished with no rail or incident events in 607.37, 529.12, 462.14 and 418.02 seconds. In the same order the neutral controls stopped at 177.94, 166.69, 164.35 and 163.66 metres. The steered test samples and quantises a simulated driver. It does not measure human tilt.

All 39 isolated finishes passed. The external eight-rival test with seed 1 finished in 607.817 seconds with the kart on screen at all 3,818 camera samples. The new encounter tests include ten simulated drivers boarding and disembarking in every mode, recovery from a missed slip, a contested doorway, three exposed verges and avoidance versus impacts over 32 seeds at both rock locations. Full field tests use three seeds in each difficulty. The Solo suite covers 1–9 opponents, one and three laps, pedals, boosts, trial, practice and post-finish timing.

Phone views use Chromium touch emulation and software WebGL. Real device temperature, frame rate and accelerometer feel remain unmeasured. The two-client checks cover the existing room protocol for tracks 49 and 50. The network server still uses those two older layouts. The ferry tests simulate ten entrants in one race, not ten network clients.
