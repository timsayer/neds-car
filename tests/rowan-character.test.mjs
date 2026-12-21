// Run with the vendored Three.js v170 module from the game.
import assert from 'node:assert/strict';
import {T,mesh,batch} from '../docs/render.js';
import {makeRowan,ROWAN_ANIMATIONS} from '../docs/rowan-bramblefoot.mjs';
const scene = new T.Group(), character = makeRowan(T,scene);
let tris=0,meshes=0;character.root.traverse(q=>{if(q.isMesh){tris+=(q.geometry.index?.count||q.geometry.attributes.position.count)/3;meshes++}});
assert(tris<26000);assert(meshes>50); const idleBox=new T.Box3().setFromObject(character.root);
assert(idleBox.min.y>-.08&&idleBox.max.y>2.2&&idleBox.max.y<2.7);
character.root.position.set(10,4,-7);
const snap=()=>{const a=[];character.root.traverse(q=>a.push(...q.matrixWorld.elements));return a};
for(const action of ROWAN_ANIMATIONS){character.animate(.123,action);const p=snap();character.animate(.495,action);const q=snap();assert(q.every(Number.isFinite));assert(p.some((n,i)=>Math.abs(q[i]-n)>1e-5));assert.deepEqual(character.root.position.toArray(),[10,4,-7]);}
// Use the actual native batch helpers from the game.
const native=makeRowan(T,null,{mesh,batch});let batches=0,nativeTris=0;native.root.traverse(q=>{assert(!q.geo);if(q.data){batches++;nativeTris+=q.data.idx.length/3;assert(q.data.v.every(Number.isFinite))}});assert.equal(tris,nativeTris);assert(batches<=15);native.animate(1.2,'dance');
console.log(JSON.stringify({triangles:tris,meshes,nativeBatches:batches,height:idleBox.max.y-idleBox.min.y,ground:idleBox.min.y,animationLoops:ROWAN_ANIMATIONS},null,2));
