// Regression coverage for the literary scenery, and its separation from race physics.
import assert from 'node:assert/strict';
import {RINGS,RINGS_JOURNEY,ringsRoutes,ringsStops,ringsChapters} from '../docs/rings.js';
import {chooseTrack,frame,length} from '../docs/track.js';
import {pads} from '../docs/drive.js';
import {group,box} from '../docs/render.js';
import {ringsWorld} from '../docs/ringsworld.js';
import {sealScene} from '../docs/ringsscenes.js';
import {sign} from '../docs/roadsigns.js';
const outbound='hobbiton ferry oldforest bombadil barrows bree weathertop trolls ford rivendell caradhras westgate moria balrog lorien argonath amonhen emyn fangorn edoras helmsdeep isengard marsh blackgate ithilien dead minas osgiliath pelennor morgul shelob baraddur doom'.split(' ');
const home='eagles coronation returnvalley scouring havens home'.split(' ');
const legacyLength=6820.940241286654;
const legacyStops=[0,716.1987253350986,1486.9649726004905,2169.0589967291558,2987.5718256835544,3758.338072948947,4570.029961662059,5347.617149168736,6111.562456192842];
// Preserve already-batched 3D text when merging the rest of the scenery.
const parent=group(null,8,2,1),inner=group(parent,4,3,2);
const label=sign(inner,'BAG END',6,1);
box(parent,0x894425,0,0,0,1,1,1);
parent.updateWorldMatrix(true,true);
const original=label.matrixWorld.clone();
sealScene(parent);parent.updateWorldMatrix(true,true);
assert.equal(label.parent,parent);
assert(label.data.idx.length>0);
assert(label.matrixWorld.elements.every((v,i)=>Math.abs(v-original.elements[i])<1e-8));
for(const id of [RINGS,RINGS_JOURNEY]){
 chooseTrack(id);
 const loop=id===RINGS,chapters=ringsChapters(id);
 assert.equal(length,ringsRoutes[id].length);
 assert.equal(length,loop?8937.099789594608:legacyLength);
 assert.deepEqual(chapters.map(c=>c.key),loop?[...outbound,...home]:outbound);
 assert(chapters.every((c,i)=>c.detail&&c.name&&c.realm&&(i===0||c.s>chapters[i-1].s)&&c.s<length));
 assert.deepEqual(ringsStops(id).map(c=>c.s),loop?[...legacyStops,legacyLength+95]:legacyStops);
 const expected=ringsStops(id).flatMap(({s},i)=>[78,274,462].map((offset,j)=>({s:s+offset,x:j===1?(i%2?1.3:-1.3):0,type:'boost',lanes:2,span:3.15})).filter(v=>v.s<length-45));
 assert.deepEqual(pads(null),expected);
 assert.deepEqual(pads(null,false),[]);
 const root=group(null),world=ringsWorld(root,id);
 root.updateWorldMatrix(true,true);
 let batches=0,vertices=0,movers=0;
 root.traverse(q=>{
  if(q.moving)movers++;
  if(!q.data)return;
  batches++;vertices+=q.data.v.length/11;
  assert(q.data.v.length%11===0);
  assert(q.data.idx.length%3===0);
  assert(Number.isFinite(q.data.sphere.radius));
  // Full finite-value regression, including meshes and character ribs.
  assert(q.data.v.every(Number.isFinite));
  assert(q.data.idx.every(i=>i<q.data.v.length/11));
 });
 assert(batches>chapters.length*10&&movers>chapters.length);
 for(const [i,c] of chapters.entries()){
  const end=chapters[i+1]?.s??length;
  for(const s of [c.s,(c.s+end)*.5,end-.01]){
   const view=world.vista(s),sky=world.sky(s).sky;
   assert(Number.isFinite(view.pan)&&Math.abs(view.pan)<=1);
   assert(sky.flat().every(x=>Number.isFinite(x)&&x>=0&&x<=255));
   world.update(3.4,{s,railTime:3.4},false);
  }
 }
 console.log(id,chapters.length,'chapters,',batches,'scenery batches,',vertices,'vertices,',movers,'animated groups');
}
