# London World Builder v0.3

[Race London](./?track=london&v=ldn3) or [explore the 3D districts](london-view.html?v=ldn3). The pause menu also links to the viewer. Choose a place, drag to rotate at street or rooftop height, or drag in Aerial to move across the map. The reset arrow takes you back to the selected place.

## Circuit

This is a closed arcade course. Each lap follows a 4,884-unit centreline. The Globe and Parliament Square have compulsory anticlockwise circuits. The Tower section runs through two imagined race gates and around the White Tower. The simulation advances along the measured line and has no branch from an entrance straight to its exit. Boosts cannot override the approach speeds. London uses course layout 3, record layout 6 and race server version 23. Earlier records remain separate.

Look for the Pearly King and Queen outside Borough Market, the Golden Hinde at the dock, and HMS Belfast on the Thames. In the Tower grounds, four Yeoman Warders stand beside the gateways and seven ravens move around the ward. Parliament Square has two static bronze monuments with nameplates. The six new cultural buildings are the British Museum, Guildhall, the Royal Opera House, London Transport Museum, Banqueting House and Westminster Cathedral. Some sit several streets back, with dedicated views in the explorer.

Parked taxis, a double-decker, a bakery van, a fruit cart, two zebra crossings and one police control each occupy one side of the carriageway. Walkers move within the affected half. All racers yield on that side even if their local animation clocks differ.

## Coverage

The route uses 34.1% of ground distance. The mapped area extends approximately 4.13 km from the centreline in source coordinates. The widened road, Thames banks, statue garden, the dock, gates and nearby buildings have been adjusted for visibility or clearance. The layout is unsuitable for navigation. Side streets are scenery.

The December 2026 bake has **118,577 distinct OSM building features** in 118,664 polygon meshes. OSM relations can have multiple parts. Of 119,960 source buildings, 32 receive bespoke models, 841 lie under the widened road or other reserved areas, 164 have excluded tags and 346 were too small or narrow to survive clipping. 48,467 features have a height or level count on the outline or a building part. The other 70,110 use consistent estimates. Storey heights, awnings, roofs, signs, traffic and materials are stylised.

There are 29,760 buildings in the core race area and 88,817 in the surrounding districts. The two sets use the same renderer. At any one time only a subset is visible. Camera movement loads nearby outer blocks and drops those left behind. The map also contains 32,198 roads and paths, 2,876 green-space polygons, 83 water polygons and 2,789 sampled tree locations. Traffic on side streets is decorative.

## Download and reuse

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), via [Geofabrik Greater London](https://download.geofabrik.de/europe/united-kingdom/england/greater-london.html), extract dated 19 December 2026. The adapted map database is available under the [Open Database Licence 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Download the [index](london-footprints.js) and [all district modules](https://github.com/timsayer/neds-car/tree/main/docs/london-blocks). Individual downloads are also linked in the [track credits](credits.html#london-worldbuilder). The independent renderer, models and gameplay code are separate from the database.

## Rebuild and verify

Use Node.js 24, Python 3.12, osmium 4.4, Shapely 2.2 and NumPy. Obtain the Geofabrik Greater London OSM PBF file. A more recent source will produce different counts and shapes. From the project root run

```sh
python tools/extract-london.py /path/to/greater-london.osm.pbf /tmp/london.jsonl
python tools/build-london-footprints.py /tmp/london.jsonl
node tests/london-route.mjs
node tests/london-worldbuilder.mjs
node tests/capitals.mjs
node tests/steering.mjs
```

The first script assembles multipolygons with their courtyards. The second calls the game's survey helper to get the road, river and oriented landmark reservations. It projects the outlines, clips the reserved areas, simplifies geometry by distance and snaps coordinates to a 0.1-unit grid. Check the credit links and coverage totals when updating the bake.

## Data layout

Each module exports a Base64 string. The decoded byte stream contains unsigned 7-bit continuation integers with zigzag encoding for signed values. Each record contains type, signed source ID, height in decimetres, flags and ring count. Each ring begins with a point count, followed by signed delta pairs in tenths of a game unit. Deltas start at zero for each record and continue across the rings. A negative area ID indicates an OSM relation. The first ring is the exterior, subsequent rings are holes.

Types 0 to 4 identify buildings, green spaces, water, streets and trees. Building flag bits 0–1 encode wall style, then commercial, house, small structure, pitched roof, height available and clipped. Street flags encode path or carriageway width. The exported districtFeatures generator decodes the stream. Three foreground modules load with the game. Selecting London loads ten more core modules progressively. An additional 88 district files are available on demand. No map service is called during a race.

The WebGL renderer draws a window pattern on the actual wall triangles. The software fallback uses simpler coloured walls. The geometry tests verify district bounds in local coordinates, finite values, indices, the road and river clearances, independent source IDs and the render budget. A physical handset benchmark is still needed.
