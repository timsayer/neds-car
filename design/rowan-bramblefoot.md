# Rowan Bramblefoot — woodland sculpt v4

Original woodland festival host for Ned's Car. This revision prioritises a weathered, naturalistic look with chest-length layered copper-brown and grey beard locks continuing into fuller, face-conforming cheek hair and sideburns, smaller recessed eyes, an uneven wide felt brim, dried-leaf sprig, muted wool, weathered leather and sculpted cloth folds, an open knee-length two-panel coat, flared hollow cuffs, and a draped scarf.

V4 adds a surface-fitted mouth cavity, lip and tooth geometry, a swept moustache above the smile, beard growth beneath the chin and cheeks, a rounded waistcoat, connected clothed pelvis and longer tapered, independently articulated thigh and shin meshes. The pelvis connects both hip pivots and the torso.

## Preview

[Interactive native-renderer character lab](https://timsayer.github.io/neds-car/rowan-preview.html?v=5). Drag to rotate, pinch/scroll to zoom, and choose Idle, Wave, Dance or Skip. The preview uses the game's normal WebGL renderer and software fallback.

## Blender production pipeline

The face, smile, beard, hair, hat, clothed pelvis, thigh and shin, jacket, coat tails, lapels, waistcoat, scarf, shoulder sleeves and forearm sleeves are real editable Blender sculpt meshes with baked per-vertex pigment. Recreate them using Blender 4.x:

```sh
blender -b -P design/rowan/sculpt_rowan.py -- build/rowan
```

This creates a native .blend and two baked mesh modules, rowan-sculpt.mjs and rowan-sculpt-body.mjs, checked into docs/. It stores quantised positions, normals, RGB vertex pigments and triangle indices. No remote texture or GLTF loader required. These are vertex-coloured meshes, not photoreal PBR textures.

## Native scene integration

```js
import {spawnRowan} from './rowan-race-prop.js';
const rowan = spawnRowan(world,{x:6,y:groundY,z:12,yaw:Math.PI/4,scale:1});
rowan.animate(elapsedSeconds,'dance');
```

+Y up, +Z forward, ground origin, ~2.72 units tall. The asset is independent of race physics, scores and collisions. It has 91,902 triangles and 18 independently animated renderer batches. Use only one nearby instance initially; a reduced LOD and physical handset profiling are recommended before using several in a complex scene.

Wave now includes raised shoulder sweeps, elbow swings, wrist flicks, opposite arm gesture, leaning and bouncing. Dance includes alternate overhead/low reaches, shoulder and elbow motion, hand flick, opposite knee lift, torso twist and scarf sway. Idle and skip remain available. Two separately articulated waist panels sway and flare with each motion, rather than using a heavy cloth simulation.

## Verification

Deterministic geometry tests with the game's vendored Three.js v170 passed: triangle/batch and ground checks, finite transforms, unchanged world placement, all four animation loops, increased shoulder, elbow and wrist angular range plus independent garment motion, smile surface attachment and overlap at waist, hips, knees and ankles throughout all four animations. Offline Blender renders show the exact geometry and baked pigments from the game asset. This is a detailed stylised 3D model, not a scanned or film-quality human. Existing race scenes have not been modified.
