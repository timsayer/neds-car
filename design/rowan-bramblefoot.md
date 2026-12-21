# Rowan Bramblefoot — original woodland festival host

An independently designed friendly roadside NPC for Ned's Car, with a moss-green beret, oak sprig, short copper beard, teal embroidered travelling jacket, plum scarf and ochre-striped boot cuffs. Design deliberately stands apart from existing fantasy characters and illustrations.

## Preview

Open [rowan-preview.html](https://timsayer.github.io/neds-car/rowan-preview.html) after Pages deploys. Drag to rotate, pinch or scroll to zoom, choose idle, wave, dance or skip. Auto-turn and reset controls are included.

## Native scene integration

```js
import {spawnRowan} from './rowan-race-prop.js';
const rowan = spawnRowan(world,{x:6,y:groundY,z:12,yaw:Math.PI/4,scale:1});
// Existing animation loop; use elapsed seconds, not frame count:
rowan.animate(elapsedSeconds,'dance');
```

+Y up, +Z forward, ground-level origin, ~2.6 units tall. The NPC does not modify race physics, lane placement, collision data, scoring, tracks, or multiplayer. Use in an original woodland scene; select a clear roadside stage and face the approach camera.

The procedural mesh uses 19,910 triangles, 13 rigid native batches and no texture images or external model loader. Four deterministic animation loops are separately callable; the motion is independent of scene placement. Retain at most one close-up character per woodland scene on low-end hardware until handset profiling is complete.

## Verification

Local Node checks used the game's vendored Three.js v170: triangle and batch counts, ground bounds, all four animated poses, finite world matrices and unchanged placement across animations. An offline Blender render used vertices exported from the actual procedural game mesh, rather than the concept illustration. Full handset frame-rate and Pages playback still need testing. The character lab is additive; no existing race scenes have been altered.
