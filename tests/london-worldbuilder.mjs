import assert from 'node:assert/strict';
import {chooseTrack,length,frame} from '../docs/track.js';
import {cityWorld} from '../docs/cityworld.js';
import {group,V} from '../docs/render.js';
import {frontDistricts,rearDistricts,outerDistricts,mapTotals} from '../docs/london-footprints.js';
import {districtFeatures} from '../docs/london-worldbuilder.js';
chooseTrack(29);
assert(Math.abs(length-4884.482736741499)<1e-6,'London circuit length changed');
const root=group(null),world=cityWorld(root),map=world.mappedScenery,s=map.stats;
assert(s.mappedBuildings>2000,'The near blocks must be ready at race start');
await map.ready;
assert(s.complete,s.error);
assert.equal(s.mappedBuildings,mapTotals.coreBuildings);
assert.equal(s.loadedMeshes,mapTotals.coreMeshes);
assert.equal(s.sourceHeight+s.estimatedHeight,s.mappedBuildings);
assert.equal(s.loadedTrees,mapTotals.trees);
assert(s.mappedBuildings>=29000&&s.behind300>100000&&s.front>1000);
assert(s.sideTraffic>100);
assert(s.shops>150&&s.parks>500&&s.blocks<1100&&s.vertices<1580000);
assert.equal(world.sights.filter(a=>a.secondary).length,27);
for(const n of ['Golden Hinde','Churchill statue','Mandela statue','British Museum','Royal Opera House','Guildhall','London Transport Museum','Westminster Cathedral','Banqueting House','Former City Hall','OXO Tower Wharf','Southwark Cathedral','St James’s Palace','County Hall','Royal Exchange','22 Bishopsgate','Lloyd’s Building','Temple Church'])assert(world.sights.some(a=>a.name===n));
const districtBlocks=root.children.filter(a=>a.name==='London district');
assert.equal(districtBlocks.length,s.blocks);
for(const {data} of districtBlocks){
 const {v,idx,sphere}=data;
 assert(v.length&&idx.length);
 for(let i=0;i<v.length;i+=11){
  const p=V().fromArray(v,i);
  assert(p.distanceTo(sphere.center)<=sphere.radius+.005,'Visibility bounds must use local coordinates');
  assert(Number.isFinite(v[i+9])&&Number.isFinite(v[i+10]));
 }
 for(let i=0;i<idx.length;i++)assert(idx[i]<v.length/11)
}
root.updateWorldMatrix(true,true);
for(const obj of districtBlocks){
 const v=obj.data.v;
 for(let i=0;i<v.length;i+=11){
  if(v[i+1]>1)continue;
  assert(!world.isWater(V().fromArray(v,i).applyMatrix4(obj.matrixWorld)),'District ground vertex over the Thames')
 }
}
const traffic=root.children.filter(g=>g.name.startsWith('London side street'));
assert.equal(traffic.length,s.sideTraffic);
const initial=traffic.map(g=>g.position.clone());
for(let d=0;d<length;d+=24){
 world.update(d/54,{s:d,speed:54,observer:true});
 for(const car of traffic)assert(Number.isFinite(car.position.x)&&Number.isFinite(car.position.z))
}
assert(traffic.some((g,i)=>g.position.distanceTo(initial[i])>1),'Side-street traffic should move');
const grid=new Map();
for(let d=0;d<length;d+=1.25){
 const p=frame(d).pos,x=Math.floor(p.x/16),z=Math.floor(p.z/16);
 for(let i=x-1;i<=x+1;i++)for(let j=z-1;j<=z+1;j++){
  const k=i*10000+j;if(!grid.has(k))grid.set(k,[]);grid.get(k).push(p)
 }
}
const files=[...frontDistricts,...await Promise.all(rearDistricts.map(async load=>(await load()).default))];
const buildings=new Set(),roads=new Set();let relations=0,holes=0;
for(const file of files)for(const {id,rings,type} of districtFeatures(file)){
 assert(Number.isSafeInteger(id)&&id!==0);
 if(type===3)roads.add(id);
 if(type!==0)continue;
 buildings.add(id);
 if(id<0)relations++;if(rings.length>1)holes++;
 for(const ring of rings)for(let i=0;i<ring.length;i++){
  const a=ring[i],c=ring[(i+1)%ring.length],n=Math.max(1,Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/2));
  for(let j=0;j<n;j++){
   const x=a[0]+(c[0]-a[0])*j/n,z=a[1]+(c[1]-a[1])*j/n;
   assert(Number.isFinite(x)&&Number.isFinite(z));
   assert(!world.isWater({x,z}),'Building in Thames '+id);
   const close=grid.get(Math.floor(x/16)*10000+Math.floor(z/16))||[];
   assert(!close.some(p=>(p.x-x)**2+(p.z-z)**2<14.6**2),'Building inside road '+id)
  }
 }
}
assert.equal(buildings.size,s.mappedBuildings);
assert.equal(roads.size,s.coreWays);
let outer=0;
for(const {load} of outerDistricts){
 for(const {id,type,rings} of districtFeatures((await load()).default)){
  if(type===3)roads.add(id);
  if(type!==0)continue;
  outer++;buildings.add(id);
  assert(rings[0].length>=3&&rings.every(r=>r.length>=3));
 }
}
assert.equal(buildings.size,mapTotals.buildings);
assert(buildings.size>=100000);
assert.equal(outer+mapTotals.coreMeshes,mapTotals.meshes);
assert.equal(roads.size,mapTotals.streetWays);
await map.focus({x:-1980,z:410});
assert(!s.outerError,s.outerError);
assert(s.activeOuterMeshes>3000);
const first=root.children.filter(a=>a.name==='Outer London');
assert.equal(s.activeOuterBlocks,first.length);
await map.focus({x:730,z:-120});
assert(!s.outerError,s.outerError);
assert(s.activeOuterMeshes>3000&&first.every(a=>a.parent===null));
assert(relations>100&&holes>100);
chooseTrack(30);
assert.equal(cityWorld(group(null)).mappedScenery,undefined);
console.log('London mapped scenery passed',s,{relations,holes});
