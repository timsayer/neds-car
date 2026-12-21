# Rowan Bramblefoot — woodland sculpt v2

Original woodland festival host for Ned's Car. This revision prioritises a weathered, naturalistic look with chest-length layered copper-brown and grey beard locks, smaller recessed eyes, an uneven wide felt brim, dried-leaf sprig, muted wool, weathered leather and sculpted cloth folds.

## Preview

[Interactive native-renderer character lab](https://timsayer.github.io/neds-car/rowan-preview.html?v=3). Drag to rotate, pinch/scroll to zoom, and choose Idle, Wave, Dance or Skip. The preview uses the game's normal WebGL renderer and software fallback.

## Blender production pipeline

The face, beard, hair, hat, jacket, shoulder sleeves and forearm sleeves are real editable Blender sculpt meshes with baked per-vertex pigment. Recreate them using Blender 4.x:

```sh
blender -b -P design/rowan/sculpt_rowan.py -- build/rowan
```

This creates a native .blend and rowan-sculpt.mjs. The checked-in export is docs/rowan-sculpt.mjs. It stores quantised positions, normals, RGB vertex pigments and triangle indices. No remote texture or GLTF loader required. These are vertex-coloured meshes, not photoreal PBR textures.

## Native scene integration

```js
import {spawnRowan} from './rowan-race-prop.js';
const rowan = spawnRowan(world,{x:6,y:groundY,z:12,yaw:Math.PI/4,scale:1});
rowan.animate(elapsedSeconds,'dance');
```

+Y up, +Z forward, ground origin, ~2.6 units tall. The asset is independent of race physics, scores and collisions. It has 62,262 triangles and 15 independently animated renderer batches. Use only one nearby instance initially; a reduced LOD and physical handset profiling are recommended before using several in a complex scene.

Wave now includes raised shoulder sweeps, elbow swings, wrist flicks, opposite arm gesture, leaning and bouncing. Dance includes alternate overhead/low reaches, shoulder and elbow motion, hand flick, opposite knee lift, torso twist and scarf sway. Idle and skip remain available.

## Verification

Deterministic geometry tests with the game's vendored Three.js v170 passed: triangle/batch and ground checks, finite transforms, unchanged world placement, all four animation loops, and increased shoulder, elbow and wrist angular range. Offline Blender renders show the exact geometry and baked pigments from the game asset. This is a detailed stylised 3D model, not a scanned or film-quality human. Existing race scenes have not been modified.
