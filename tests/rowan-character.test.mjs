// Run with the vendored Three.js v170 module from the game.
import assert from 'node:assert/strict';
import {T,mesh,batch} from '../docs/render.js';
import {makeRowan,ROWAN_ANIMATIONS} from '../docs/rowan-bramblefoot.mjs';
const scene = new T.Group(), character = makeRowan(T,scene);
let tris=0,meshes=0;character.root.traverse(q=>{if(q.isMesh){tris+=(q.geometry.index?.count||q.geometry.attributes.position.count)/3;meshes++}});
assert(tris<80000);assert(meshes>50); const idleBox=new T.Box3().setFromObject(character.root);
assert(idleBox.min.y>-.08&&idleBox.max.y>2.2&&idleBox.max.y<2.7);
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
// Use the actual native batch helpers from the game.
const native=makeRowan(T,null,{mesh,batch});let batches=0,nativeTris=0;native.root.traverse(q=>{assert(!q.geo);if(q.data){batches++;nativeTris+=q.data.idx.length/3;assert(q.data.v.every(Number.isFinite))}});assert.equal(tris,nativeTris);assert(batches<=17);native.animate(1.2,'dance');
console.log(JSON.stringify({triangles:tris,meshes,nativeBatches:batches,height:idleBox.max.y-idleBox.min.y,ground:idleBox.min.y,animationLoops:ROWAN_ANIMATIONS},null,2));
