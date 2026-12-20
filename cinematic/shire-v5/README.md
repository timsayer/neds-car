# Ned’s Car • Hobbiton to Rivendell

Cinematic Trial 05 is a standalone single-player test for the Ned’s Car family race. The playable build is in docs/shire-preview-05. The existing game, online races and previous previews remain separate. See [STORYBOARD.md](STORYBOARD.md) for the timed route.

## Building

From cinematic/shire-v5 run `npm ci` and `npm run build`. Vite resolves the kart, drive, track, tilt, camera and sound modules from ../../docs in the repository or ../neds-car-dev/docs in the development workspace. The prebuilt meshes and textures are included. To serve the build locally, run `python -m http.server 8785 --directory dist`. Only the contents of dist go into the preview directory.

## Controls and route

Beginner follows the centre line with automatic acceleration. Intermediate supports braking and a higher top speed. Advanced uses manual acceleration and braking. Turn with tilt, the arrow buttons or the keyboard. The arrow keys or WASD control the kart, C cycles the cameras and Escape pauses. The clock starts after three full seconds. Restart repeats the countdown.

The route, tyres, terrain, speed zones and camera share the native road frame. The grass, stone, wooden deck and shallow ford all occupy the driving surface. Two pairs of gates use distance to the kart, with enough clearance for passing before the kart reaches them. Four crossing Riders impose speed penalties. Riders on the verges set the pace of the chase. The native steering integrator handles lateral displacement.

## Verification

With Python Playwright and Chromium installed, run `python tools/test_route.py` for the deterministic driving tests and `python tools/smoke.py` for a real-time start, pause, camera, graphics change and return home. Use `python tools/test_route.py shots` to capture the landscape view, or append shot names such as `ring yard climb chase falls` to select frames. PREVIEW_URL and CHROMIUM_PATH override the web server and Chromium executable. Testing mode uses the query string ?test=1.

The route tests check 645 surface samples, acceleration after the countdown, cart delay, party grass, Bilbo’s ring and disappearance, dragon timing, shop signs, gate clearance, elapsed time beyond Bree, hands-free driving, dodging in both assisted modes and steering input in all three modes. Physical tilt calibration and frame rates on mobile hardware require a device run.

## Assets and references

Original stylised models and choreography. No film footage or soundtrack. The inn uses a gallery and carriage arch inspired by historic English coaching inns, including the George Inn in Southwark and the Blue Boar Hotel. See https://www.nationaltrust.org.uk/visit/london/george-inn/index and https://historicengland.org.uk/listing/heritage-gateway/results/record/47e876d1-227a-40b9-af73-135787c45ed2/MEX24801.

To regenerate the character meshes, obtain MakeHuman's CC0 base.obj from https://github.com/makehumancommunity/makehuman (makehuman/data/3dobjs/base.obj) and place at tools/assets/makehuman-base.obj. Use Blender 4.3 in background mode with tools/build_characters.py and tools/build_models.py and the glTF Transform optimisation script. Prebuilt assets do not require these steps.

MakeHuman base head mesh CC0 (Data Collection AB, Joel Palmius, Jonas Hauquier, 2020). Poly Haven CC0 textures include leafy_grass, park_dirt, rough_wood, mossy_stone_wall, belfast_sunset_puresky. EZ-Tree MIT (Daniel Greenheck), Three.js MIT, glTF Transform/Meshopt MIT, postprocessing zlib. See THIRD-PARTY-NOTICES.txt.
