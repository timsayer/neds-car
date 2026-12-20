# London World Builder v0.2

[Race London](./?track=london&v=ldn2) or [explore the 3D districts](london-view.html). Both use the same street geometry, bridges, buildings and landmark models. The viewer offers a street camera, a rooftop camera and an aerial camera. Drag to rotate the view.

## Coverage

This is the visible district around track 29. The original central London route is compressed to 34.1% of ground distance. We include building outlines within 560 game units (approximately 1.64 km on the source map) of the centreline, including the blocks on the other bank of the Thames. At that distance most geometry is already hidden by haze. Draw distance depends on the block size and the camera. The circuit remains the drivable road. Side streets and pavements are scenery.

The December 2026 bake includes 25,931 distinct mapped building features in 25,984 separate meshes. A single mapping relation can have several wings or be split by the race road. Of the 26,771 source features in the area, 26 have dedicated models, 685 are covered by the widened road, river or protected landmark envelopes, 65 carry non-standing or excluded tags, and 64 were too narrow to survive simplification and clipping. The previous 30-building sector limit has been removed.

There are 11,789 mapped features with height or level information, including estimates from building parts. The other 14,142 receive deterministic estimates. Storey heights, scale, materials, awnings, signs, traffic and shapes of the roofs are stylised. A nearby building on a landmark approach may be stepped down to leave the skyline visible. Some landmark models have been moved to clear the raceway, other landmarks or the game riverbank. The city's 54 named models include 19 additions in this release.

The bake includes 7,212 road and path ways up to 246 game units from the route, 625 green-space polygons, 30 water polygons, and 2,501 sampled tree locations. Street lines become non-drivable ribbons. Traffic on selected side streets approaches the junction and waits. It cannot change the kart's racing line or multiplayer simulation.

## Download and reuse

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), via [Geofabrik Greater London](https://download.geofabrik.de/europe/united-kingdom/england/greater-london.html), extract dated 19 December 2026. The adapted map database is available under the [Open Database Licence 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Download the [index](london-footprints.js) and [all district modules](https://github.com/timsayer/neds-car/tree/main/docs/london-blocks). Individual downloads are also linked in the [track credits](credits.html#london-worldbuilder). The independent renderer, models and gameplay code are separate from the database.

## Rebuild and verify

Use Node.js 24, Python 3.12, osmium 4.4, Shapely 2.2 and NumPy. Obtain the Geofabrik Greater London OSM PBF file. A more recent source will produce different counts and shapes. From the project root run

```sh
python tools/extract-london.py /path/to/greater-london.osm.pbf /tmp/london.jsonl
python tools/build-london-footprints.py /tmp/london.jsonl
node tests/london-worldbuilder.mjs
node tests/capitals.mjs
node tests/steering.mjs
```

The first script assembles multipolygons with their courtyards. The second calls the game's survey helper to get the road, river and oriented landmark reservations. It projects the outlines, clips the reserved areas, simplifies geometry by distance and snaps coordinates to a 0.1-unit grid. Check the credit links and coverage totals when updating the bake.

## Data layout

Each module exports a Base64 string. The decoded byte stream contains unsigned 7-bit continuation integers with zigzag encoding for signed values. Each record contains type, signed source ID, height in decimetres, flags and ring count. Each ring begins with a point count, followed by signed delta pairs in tenths of a game unit. Deltas start at zero for each record and continue across the rings. A negative area ID indicates an OSM relation. The first ring is the exterior, subsequent rings are holes.

Types 0 to 4 identify buildings, green spaces, water, streets and trees. Building flag bits 0–1 encode wall style, then commercial, house, small structure, pitched roof, height available and clipped. Street flags encode path or carriageway width. The exported districtFeatures generator decodes the stream. The two foreground modules load with the game. Selecting London loads seven background modules from the same site in stages. No map service is called during a race.

The WebGL renderer draws a window pattern on the actual wall triangles. The software fallback uses simpler coloured walls. The geometry tests verify district bounds in local coordinates, finite values, indices, the road and river clearances, independent source IDs and the render budget. A physical handset benchmark is still needed.
