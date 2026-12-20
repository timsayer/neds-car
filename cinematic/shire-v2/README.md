# Ned's Car — Shire cinematic trial 02

An isolated playable art and effects pilot. It retains the production game's original drive.advance/fresh/newMotion, stock kart, family-camera logic, original HUD styles, MPH, beginner/intermediate/advanced modes and original audio. Only the local test track is substituted: a short approx. 495 m native-scale loop. No production game, service worker, matchmaking or other course is changed. The driving modes and calibration are native; a landscape mobile device must still be tested.

## Build
From cinematic/shire-v2 inside the Ned's Car repository: npm ci && npm run build. Vite imports the legacy modules from ../../docs (or ../neds-car-dev/docs in the original development workspace). Launch using npm run preview. Copy dist/ to a separate static-host directory. No external runtime APIs.
The prebuilt assets are included. Blender 4.3, glTF Transform Meshopt, Three.js r170 and EZ-Tree are used. To regenerate characters, obtain the MakeHuman CC0 base.obj from https://github.com/makehumancommunity/makehuman (makehuman/data/3dobjs/base.obj) and store it at tools/assets/makehuman-base.obj. Run blender -b --python tools/build_characters.py; then use glTF Transform weld, simplify and meshopt. Blender -b --python tools/build_models.py regenerates the original scenery models; python tools/fetch_textures.py obtains the CC0 scenery textures.

## Art
- Eight grass-roof homes, irregularly spaced branching trees and vegetation, stone walls and a winding road, lanterns, a central festival tree, party tents, tables, stage and bunting.
- Six distinct original fantasy characters with anatomical head meshes, hair, clothing and joint animation; 17 visible NPC instances. Speeches, waves, claps, dancing and staff gestures. Names are story cues; characters are original designs rather than exact movie costumes, faces or reused footage.
- Fireworks with launch streaks, multi-colour trails, smoke, light flashes and original winged firework choreography; dusk-to-night lighting across the party stretch; mobile and high graphics modes.

## Provenance
MakeHuman base head mesh CC0 (Data Collection AB, Joel Palmius, Jonas Hauquier, 2020; original asset header). Original authored head modifications, costumes, scenery and choreography. Poly Haven CC0 textures: leafy_grass, park_dirt, rough_wood, mossy_stone_wall, belfast_sunset_puresky. EZ-Tree MIT (Daniel Greenheck), Three.js MIT, glTF Transform/Meshopt MIT and postprocessing zlib. See THIRD-PARTY-NOTICES.txt. Existing Ned's Car HUD, stock kart, audio and native drive modules are reused from this project.

## Scope and validation
A standalone trial, not a release of the full fantasy route. Chromium software-WebGL test for loading, multiple captures, keyboard beginner acceleration/advanced manual acceleration, steering and braking. Hardware frame rate, physical tilt and multiplayer not yet validated. Source capture script uses test=1 for deterministic rendering and offers local diagnostics. It is intended for QA, not game telemetry.
