# Ned's Car — Shire cinematic trial 03

An isolated playable 1.50 km native-scale story race from Hobbiton to the Prancing Pony. Existing Ned's Car kart, HUD, MPH, audio, control modes, native advance/frame/pose and motion calibration are retained. The route is a one-way excerpt of a native closed track, with a finish before the unused return. Beginner and Intermediate add gentle road-following and scenic speed zones; Advanced retains manual throttle, braking, and steering. Visual roads and vehicle positions are evaluated from the same frame; the terrain is carved below the road. No existing game files, previous preview or multiplayer infrastructure are changed.

## Build
From cinematic/shire-v3 inside the Ned's Car repository: npm ci && npm run build. Vite imports the legacy modules from ../../docs (or ../neds-car-dev/docs in the original development workspace). Launch using npm run preview; copy dist/ to a standalone static-host directory. No external runtime APIs.

The prebuilt assets are included. Blender 4.3, glTF Transform Meshopt, Three.js r170 and EZ-Tree are used. To regenerate characters, obtain the MakeHuman CC0 base.obj from https://github.com/makehumancommunity/makehuman (makehuman/data/3dobjs/base.obj) and store it at tools/assets/makehuman-base.obj. Run blender -b --python tools/build_characters.py; then use glTF Transform weld, simplify and meshopt. Blender -b --python tools/build_models.py regenerates original scenery models; python tools/fetch_textures.py obtains CC0 scenery textures.

## Scenes
- Outer village loop with hill homes and gardens, followed by a separate party lane through tents, lanterns and the large tree. Original articulated dancers and named story cues. Fireworks culminate in a descending winged firework triggered only after the village loop.
- Frodo, Sam, Merry and Pippin hiding in the woods; a mounted rider searches nearby. Two mounted crossing encounters have real lane-based collisions.
- River landing and a drivable wooden bridge (not a moving ferry), then a winding cobbled street through Bree, the inn, and the finish.
- Dusk, party night, dawn and overcast village lighting; mobile/high graphics settings, static geometry batching and instanced vegetation.
- Original stylised character designs and assets, rather than exact film faces, costumes or footage.

## Provenance
MakeHuman base head mesh CC0 (Data Collection AB, Joel Palmius, Jonas Hauquier, 2020; original asset header). Original authored head modifications, costumes, scenery and choreography. Poly Haven CC0 textures: leafy_grass, park_dirt, rough_wood, mossy_stone_wall, belfast_sunset_puresky. EZ-Tree MIT (Daniel Greenheck), Three.js MIT, glTF Transform/Meshopt MIT and postprocessing zlib. See THIRD-PARTY-NOTICES.txt. Existing Ned's Car HUD, stock kart, audio and native drive modules reused from this project.

## Validation
Chromium software-WebGL: full hands-free Beginner run, party timing, late dragon trigger, view captures, manual acceleration/steering/braking. 345 raycast comparisons at centre and left/right lanes found no missing road, no terrain occlusion, and maximum frame-to-mesh height error of 0.00098 scene units. A hands-free Beginner run finished in 71.3 s with 13.92 s in the party zone and zero barrier hits. Two guided dodge runs: Beginner 70.3 s, Intermediate 65.0 s, both avoiding both crossing riders without hitting barriers. Test scripts expose local deterministic QA via ?test=1, not analytics. Physical handset tilt, hardware frame rate and multiplayer remain unverified. No claim of film-quality asset fidelity.
