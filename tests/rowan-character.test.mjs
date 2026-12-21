// Run with the vendored Three.js v170 module from the game.
import assert from 'node:assert/strict';
import {T,mesh,batch} from '../docs/render.js';
import {makeRowan,ROWAN_ANIMATIONS} from '../docs/rowan-bramblefoot.mjs';
const scene = new T.Group(), character = makeRowan(T,scene);
let tris=0,meshes=0;character.root.traverse(q=>{if(q.isMesh){tris+=(q.geometry.index?.count||q.geometry.attributes.position.count)/3;meshes++}});
assert(tris<99000);assert(meshes>50); const idleBox=new T.Box3().setFromObject(character.root);
assert(idleBox.min.y>-.08&&idleBox.max.y>2.2&&idleBox.max.y<2.9);
character.root.position.set(10,4,-7);
const snap=()=>{const a=[];character.root.traverse(q=>a.push(...q.matrixWorld.elements));return a};
for(const action of ROWAN_ANIMATIONS){character.animate(.123,action);const p=snap();character.animate(.495,action);const q=snap();assert(q.every(Number.isFinite));assert(p.some((n,i)=>Math.abs(q[i]-n)>1e-5));assert.deepEqual(character.root.position.toArray(),[10,4,-7]);}
// Assert that both shoulders and the greeting wrist actually move through a generous range.
function amplitude(mode,name,axis){
 const q=character.root.getObjectByName(name);assert(q);let min=Infinity,max=-Infinity;
 for(let i=0;i<120;i++){character.animate(i/30,mode);const v=q.rotation[axis];min=Math.min(min,v);max=Math.max(max,v)}
 return max-min
}
assert(amplitude('wave','Forearm.R','z')>1.0);
assert(amplitude('wave','Wrist.R','z')>.6);
assert(amplitude('dance','CoatTail.R','x')>.12);assert(amplitude('dance','CoatTail.L','z')>.06);
for(const s of ['R','L']){assert(amplitude('dance','UpperArm.'+s,'x')>1.0);assert(amplitude('dance','UpperArm.'+s,'z')>1.0)}

// A connected clothed waist and hips, with overlap at each animated joint.
const hips=character.root.getObjectByName('Pelvis');assert(hips);
const skin=character.root.getObjectByName('Sculpt.face'),smile=character.root.getObjectByName('Sculpt.smile');assert(skin&&smile);
const faceMesh=new T.Mesh(skin.geometry,new T.MeshBasicMaterial({side:T.DoubleSide}));
faceMesh.updateMatrixWorld(true);
const ray=new T.Raycaster(),pt=new T.Vector3(),pos=smile.geometry.attributes.position;
let error=0,checked=0;
for(let i=0;i<pos.count;i+=7){
 pt.fromBufferAttribute(pos,i);
 ray.set(new T.Vector3(pt.x,pt.y,1),new T.Vector3(0,0,-1));
 const hit=ray.intersectObject(faceMesh)[0];assert(hit);error=Math.max(error,Math.abs(hit.point.z-pt.z));checked++;
}
assert(checked>100);assert(error<.037,'Smile follows the facial surface');
const boxOf=name=>new T.Box3().setFromObject(name);
const pelvisMesh=character.root.getObjectByName('Sculpt.pelvis');
assert(pelvisMesh);const pelvisBox=boxOf(pelvisMesh);assert(pelvisBox.max.x-pelvisBox.min.x>.50);
for(const action of ROWAN_ANIMATIONS)for(let i=0;i<25;i++){
 character.animate(i/12,action);
 const pb=boxOf(pelvisMesh);
 assert(pb.intersectsBox(boxOf(character.root.getObjectByName('Sculpt.coat'))));
 for(const side of ['R','L']){
  const leg=character.root.getObjectByName('Thigh.'+side),knee=character.root.getObjectByName('Knee.'+side),ankle=character.root.getObjectByName('Ankle.'+side);
  assert(leg.parent===hips);assert(knee.parent===leg);assert(ankle.parent===knee);
  const thigh=leg.getObjectByName('Sculpt.thigh'),shin=knee.getObjectByName('Sculpt.shin'),bootleg=knee.getObjectByName('Sculpt.bootleg');
  assert(pb.intersectsBox(boxOf(thigh)));
  assert(boxOf(thigh).intersectsBox(boxOf(shin)));
  assert(boxOf(bootleg).intersectsBox(boxOf(ankle)));
 }
}

// Use the actual native batch helpers from the game.
const native=makeRowan(T,null,{mesh,batch});let batches=0,nativeTris=0;native.root.traverse(q=>{assert(!q.geo);if(q.data){batches++;nativeTris+=q.data.idx.length/3;assert(q.data.v.every(Number.isFinite))}});assert.equal(tris,nativeTris);assert(batches<=18);native.animate(1.2,'dance');
console.log(JSON.stringify({triangles:tris,meshes,nativeBatches:batches,height:idleBox.max.y-idleBox.min.y,ground:idleBox.min.y,animationLoops:ROWAN_ANIMATIONS},null,2));

