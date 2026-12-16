# Ned’s Car

[Play Ned’s Car](https://timsayer.github.io/neds-car/) in landscape on a phone, tablet or computer. Pick a nickname, driver and kart in Garage. Use an invented name. Names and career stats appear on the public leaderboard.

## Race friends

The host chooses a circuit, difficulty, 1, 3, 5 or 10 laps and whether boost pads appear. Share the room link or six digits privately. Up to eight drivers can enter before the start. Guests tap Ready, then the host starts. A free starting grid has no computer entries. If the host leaves the lobby another connected player can start.

Opening the menu while racing puts the kart on autopilot. A stranded kart also gets a brief recovery assist online. Leaving retires it immediately. A lost connection gets 15 seconds to reconnect. After the flag, finishers park and watch the rest of the field, with no winner-based time limit. Once everyone has finished or retired, the game fades into results. Copy results shares the final times by link when the server has saved them.

## Rankings, teams and recovery

Two or more distinct human profiles must finish. Places 1–8 score 12, 9, 7, 5, 4, 3, 2 and 1 points respectively. Ties in points favour more wins and then fewer races. Local races, practice, story, time trials and retired entries earn nothing and add no laps. Each ranked lap gives 10 XP and one coin. Each point also gives one coin. Special paint costs 25 coins and leaves points intact. All kart designs have the same performance. Average lap time is total race time divided by laps, across all ranked tracks.

All time and This week show everyone, or the current members of a group or team. The week starts on Monday at midnight UTC. Each driver can belong to one named group and one named team. Group and team invite numbers are separate from race numbers.

One browser profile holds one online driver key. After the first ranked result or club membership, use Garage → Rewards → Move your driver to copy the key somewhere private before changing devices. Anyone with that key controls the career. Race codes and result links never contain it. Story stars, garage choices and solo records stay in the browser.

## Driving

Beginner provides automatic acceleration and lane assistance. Intermediate uses GO and BRAKE with guided steering. Advanced adds spins and reverse. Tilt to turn or use the on-screen controls. If motion sensors are available you can enable Tilt pedals in the harder modes. Hold the device upright to brake, tip its top edge away from you to accelerate, and use the buttons to override it. Steering is calibrated during the countdown. Motion needs HTTPS and permission on supported devices.

On a keyboard use the arrows or WASD, X for reverse, C for chase, cockpit or overhead view and hold R to look back. P pauses solo play. The mirror button works while held.

Solo offers computer races, time trials and endless practice. Story awards one star for finishing, two for a podium and three for a win. A finish opens the next chapter. All 20 courses are open immediately for quick races and friends. Story keeps the original five chapters. Classics keeps Sunny and Halloween with their original karts. [Track and sound credits](docs/credits.html).

## Family circuits

Open a link, then choose Solo → Practice for a test drive or Race Friends to set up a room.

* [Ned’s Yeti Peak](https://timsayer.github.io/neds-car/?track=ned) climbs 150 metres before the lake jump. Keep your speed up to clear the 86-metre gap. Follow the left and right warnings to dodge the three Yetis. Falling in or getting squashed puts you back on the approach. Look both ways at the figure eight and try the cockpit camera in the full loop.
* [Polly’s Rainbow Realm](https://timsayer.github.io/neds-car/?track=polly) starts among the horses, dives into a mermaid lagoon, then takes off with winged unicorns. The bubble helmet and rainbow jets switch on automatically. Try the chase camera to see them.
* [Jesse’s Web City](https://timsayer.github.io/neds-car/?track=jesse) takes you across rooftops and harbour bridges with three original web-swinging heroes. Look for the warning signs and steer around the five rogue robots to keep your speed.

## Lunar Leap

[Race on the Moon](https://timsayer.github.io/neds-car/?track=moon). On both run-ups steer left for one pad, keep straight for two or hold right through all three pink pads. Each pickup adds speed before take-off. Watch the distance counter as you fly over the crater. Without boosts the ramps still work. The green pools are only eight metres long down the centre and 35 metres long at the sides. Look out for the aliens, crystal tunnel and station hangar.

## Nürburgring

[Race the Nordschleife](https://timsayer.github.io/neds-car/?track=ring). Start with one lap. Even at the higher kart speeds, the 20.832 km lap takes roughly five minutes in Beginner with boosts. There are 95 boost pads, a live section readout and two wall rides. The Karussell banks to 82° and the Mini-Karussell to 77° in this game.

The route uses [OpenStreetMap](https://www.openstreetmap.org/relation/38566) and Rhineland-Palatinate terrain data. See the [source notes, attribution and licences](docs/credits.html#track) and [adapted circuit data](docs/nordschleife.js). Road width, scenery and banking are stylised for the game.

## Summit Rush

[Select Summit Rush](https://timsayer.github.io/neds-car/?track=summit) and choose Solo → Practice for unlimited laps, or choose Race Friends to host a race. Watch the yellow dot on the elevation profile. The route climbs 94 metres past the cable cars, winds around two banked hairpins and drops down a suspension bridge. Gravity changes your speed, and banking helps you hold the bends.

Aim at the wide blue arrows on the way into each hairpin. Stay towards the inside for another boost partway round. Two more strips help on the climb to the summit and the last uphill bend.

Keep the kart straight through the blue gates. The wide boost pad gives every lane a run at the ramp. With boosts off you can still jump at speed, and a slower kart can simply drive over the lip. The display shows clearance while airborne. The tyres slide briefly as they hit the road again.

## Hosting and development

GitHub Pages serves docs from main. Cloudflare builds the race server from the separate private timsayer/neds-car-racing repository. Publish shared physics to both repositories. Each race runs in a Durable Object. Its simulation accepts controls, computes progress, resolves contact and owns the race clock. Active rooms are temporary and can end on a Worker restart. A separate object in the same binding keeps persistent SQLite race results, weekly and all-time totals, memberships and cosmetic purchases. Results are written once per race in a transaction. The legacy Google Apps Script archive handles old links and compatible classic races only. Its MATCH_KEY stays in encrypted Worker settings.

Use Node 22.13 or later. Regenerate the client bundle after source edits and change its query version in docs/index.html for each release.

```sh
npx esbuild docs/game.js --bundle --format=esm --external:./three.js --outfile=docs/grid.js
node tests/test.mjs
node tests/race.test.mjs
node tests/finish.test.mjs
node tests/network.mjs
node tests/scores.mjs
node tests/tour.mjs
node tests/summit.mjs
node tests/expansion.mjs
node tests/family.mjs
```

Run `npx wrangler@4 dev --local --port 8877` and `python3 -m http.server 8080 --directory docs` in separate terminals. With ws and Playwright available, point CHROME at Chromium and run the following locally. The portraits script regenerates the garage thumbnails from the actual character meshes.

```sh
node tests/league.cjs
LONG=1 node tests/friends.cjs
SUMMIT=1 LONG=1 node tests/friends.cjs
CIRCUIT=moon LONG=1 node tests/friends.cjs
CIRCUIT=ring node tests/friends.cjs
CIRCUIT=ned node tests/friends.cjs
CIRCUIT=polly node tests/friends.cjs
CIRCUIT=jesse node tests/friends.cjs
node tests/pages.cjs
node tests/portraits.cjs
```
