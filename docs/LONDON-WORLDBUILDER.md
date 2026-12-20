# London World Builder v0.1

The adapter generates original game-native 3D buildings and green spaces from mapped real-world shapes around the existing London race (track 29). Existing landmark models, route, bridges, camera, controls, and physics are unchanged. The resulting scene is an arcade adaptation, not a survey-grade model.

## Map data and licence

Building and green-space geometries: © OpenStreetMap contributors, retrieved 20 December 2026 via the OpenStreetMap API v0.6. The adapted database [london-footprints.js](london-footprints.js) is available under the [Open Database Licence 1.0](https://opendatacommons.org/licenses/odbl/1-0/). See [OpenStreetMap copyright and attribution](https://www.openstreetmap.org/copyright). The game provides attribution and a database download in [track credits](credits.html#london-worldbuilder).

The database is distinct from the independently authored renderer and game code. Only mapped building ways and green-space ways are included in v0.1. The projection, clipping, selection and data format are game-specific. Buildings without height or level tags receive deterministic estimated heights; windows, roof details, tree placement and materials without tags are generated, not surveyed. The data is baked locally and no map API is called during play.

## Rebuild

Use Node.js and Python 3 with Shapely 2. Save each of the following OSM API extracts as `name.osm` in a local input directory, using west,south,east,north coordinates. Extracts fetched on another date may differ.

| Name | Bounding box |
| --- | --- |
| tower_bridge | -0.0809,51.5035,-0.0715,51.5103 |
| city | -0.0890,51.5095,-0.0777,51.5155 |
| borough | -0.0970,51.5037,-0.0823,51.5087 |
| st_pauls | -0.1077,51.5090,-0.0930,51.5152 |
| strand | -0.1197,51.5077,-0.1058,51.5147 |
| south_bank | -0.1235,51.5012,-0.1135,51.5083 |
| westminster | -0.1308,51.4976,-0.1190,51.5045 |
| trafalgar | -0.1330,51.5038,-0.1220,51.5111 |
| royal | -0.1428,51.4990,-0.1300,51.5065 |

Official endpoint: `https://api.openstreetmap.org/api/0.6/map?bbox=west,south,east,north`. The small extracts are suitable for this one-off bake; use a regional extract and local spatial filtering for larger cities or repeated builds.

Run from the project root:

```sh
python tools/build-london-footprints.py /path/to/osm-extracts
node tests/london-worldbuilder.mjs
node tests/capitals.mjs
```

The builder projects coordinates into the existing London race, repairs/simplifies polygons, subtracts the road envelope, retains route-adjacent candidates by sector, and serialises quantised rings plus feature tags. The renderer protects reserved landmarks, water and sightlines, batches geometry spatially, and uses the old procedural street dressing as fallback. Buildings remain outside the drivable pavement; no new collision logic or dependencies are introduced at runtime.
