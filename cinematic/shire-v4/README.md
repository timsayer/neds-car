# Ned's Car — Hobbiton to Bree, cinematic trial 04

Standalone single-player preview for comparing Trial 04 with Trial 03. Publish only the contents of dist/ to docs/shire-preview-04/. The main game and previous previews remain independent.

## Build and checks

From cinematic/shire-v4 in the Ned's Car repository run npm ci, then npm run build. Vite resolves the native kart, drive, track, motion, camera and audio modules from ../../docs, or from ../neds-car-dev/docs in the development workspace. Prebuilt models and textures are included. Use python -m http.server 8768 --directory dist for local tests. After installing Python Playwright and Chromium, run python tools/test_route.py shots for driving checks and phone-aspect screenshots. Run python tools/smoke.py for the normal game loop and graphics toggle. PREVIEW_URL can point to another static server and CHROMIUM_PATH can specify a Chromium binary. Trial diagnostics are local to the tab, with deterministic animation stepping available under ?test=1.

## Route and controls

- A 1.343 km timed race starts beside a moving pony cart with a firework load. A hillside lane passes Bag End, cottage gardens, a working mill wheel, a pond and ducks. Five home plots have distinct doorways, palettes, roof proportions and garden uses.
- The first firework display is progress-triggered. The longer party lane passes among guests, tents and lanterns. A separate late dragon effect descends after entering the party. The river escape and the two crossing rider hazards remain driveable.
- A street plan combines 27 shop and house plots, including jettied upper floors, turrets, projecting signs, open galleries, dormers, stalls and workshops. A straight final approach takes the kart underneath the painted pony sign, through a vaulted carriage entrance and into the enclosed inn yard. The final stretch is paced for a clear view of the sign.
- Beginner and Intermediate apply bend assistance through the steering input. All tyre movement comes from the existing game's steering integrator. Advanced keeps manual steering, throttle and braking. The road, bridge, lane limits and kart all use native frames.
- Animated character meshes share geometry and use one skinned draw per figure. Static batches expand quantised positions before applying world transforms. Mobile and High graphics remain selectable.

## Test scope

Chromium software-WebGL checks cover normal startup, on-screen steering, keyboard reversal, braking, neutral road-following, party duration, dragon sequencing, road mesh height at 312 points, and both crossing riders. A no-input Beginner run reaches the finish despite two rider penalties. Both can be dodged with steering. Physical tilt and real handset performance need device testing. This is a standalone timed preview, with no multiplayer or leaderboard writes.

## Assets and references

Original stylised models and choreography. No film footage or soundtrack. The inn uses a gallery and carriage arch inspired by historic English coaching inns, including the George Inn in Southwark and the Blue Boar Hotel. See https://www.nationaltrust.org.uk/visit/london/george-inn/index and https://historicengland.org.uk/listing/heritage-gateway/results/record/47e876d1-227a-40b9-af73-135787c45ed2/MEX24801.

To regenerate the character meshes, obtain MakeHuman's CC0 base.obj from https://github.com/makehumancommunity/makehuman (makehuman/data/3dobjs/base.obj) and place at tools/assets/makehuman-base.obj. Use Blender 4.3 in background mode with tools/build_characters.py and tools/build_models.py and the glTF Transform optimisation script. Prebuilt assets do not require these steps.

MakeHuman base head mesh CC0 (Data Collection AB, Joel Palmius, Jonas Hauquier, 2020). Poly Haven CC0 textures include leafy_grass, park_dirt, rough_wood, mossy_stone_wall, belfast_sunset_puresky. EZ-Tree MIT (Daniel Greenheck), Three.js MIT, glTF Transform/Meshopt MIT, postprocessing zlib. See THIRD-PARTY-NOTICES.txt.
