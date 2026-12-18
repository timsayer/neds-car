import assert from 'node:assert/strict';
import {frame,chooseTrack} from '../docs/track.js';
import {coastalWorld} from '../docs/coastalworld.js';
import {north} from '../docs/northern.js';
import {journeyWorld} from '../docs/journeyworld.js';
import {group,V} from '../docs/render.js';
import {journeys,CAPE_CAIRO,journeyList} from '../docs/journeys.js';
import {ANGLE,ARC,LAKE,RIM} from '../docs/kimberley.js';

chooseTrack(CAPE_CAIRO);
const centre=journeys[CAPE_CAIRO].stops.find(t=>t.name==='Kimberley').s;
const yawChange=frame(centre-ARC).yaw-frame(centre+ARC).yaw;
assert(Math.abs(yawChange-ANGLE*2)<.05&&yawChange>Math.PI);
for(const side of [-1,1]){
 assert(Math.abs(frame(centre+side*223).pos.y-RIM)<.1);
 let last=Infinity;
 for(let d=218;d>=0;d-=2){
  const road=frame(centre+side*d);
  assert(road.at(7.5).y>LAKE,'Keep the inside lane clear of the lake');
  assert(road.pos.y<=last+.01,'Continuous descent to the water');
  last=road.pos.y
 }
}
assert(frame(centre).pos.y<LAKE+2.5);
console.log('Kimberley descends from the rim, rounds the pool and climbs back out.');

// Project triangles from the actual batched scenery, including streamed verges,
// onto five driving lines. This catches occlusions missed by centreline tests,
// e.g. a distant bank across the approach or a lantern just inside the kerb.
const tile=(x,z)=>x+z*100000,cell=x=>Math.floor(x/5);
function checkBatch(q,grid,middle,name){
 if(!q.data)return;
 const {v,idx,sphere}=q.data,m=q.matrixWorld;
 if(sphere.center.clone().applyMatrix4(m).distanceTo(middle)>130+sphere.radius*m.getMaxScaleOnAxis())return;
 const coords=[];
 for(let j=0;j<v.length;j+=11)coords.push(V().fromArray(v,j).applyMatrix4(m));
 for(let j=0;j<idx.length;j+=3){
  const a=coords[idx[j]],b=coords[idx[j+1]],c=coords[idx[j+2]];
  const det=(b.z-c.z)*(a.x-c.x)+(c.x-b.x)*(a.z-c.z);
  if(Math.abs(det)<1e-10)continue;
  const x0=cell(Math.min(a.x,b.x,c.x)),x1=cell(Math.max(a.x,b.x,c.x));
  const z0=cell(Math.min(a.z,b.z,c.z)),z1=cell(Math.max(a.z,b.z,c.z));
  for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
   const row=grid.get(tile(x,z));
   if(!row)continue;
   for(const {p,s,lane} of row){
    const u=((b.z-c.z)*(p.x-c.x)+(c.x-b.x)*(p.z-c.z))/det;
    if(u<0||u>1)continue;
    const w=((c.z-a.z)*(p.x-c.x)+(a.x-c.x)*(p.z-c.z))/det;
    if(w<0||w+u>1)continue;
    const y=a.y*u+b.y*w+c.y*(1-u-w)-p.y;
    if(y>.34&&y<4.42)assert.fail(name+' obstruction at '+s+' m, lane '+lane+', height '+y.toFixed(2))
   }
  }
 }
}
for(const {id,length,name} of [...journeyList,north]){
 chooseTrack(id);
 const root=group(null),world=id===north.id?coastalWorld(root):journeyWorld(root);
 for(let start=0;start<length;start+=240){
  const middle=start+120,grid=new Map();
  world.update(2,{s:middle,railTime:10000});
  root.updateWorldMatrix(true,true);
  const origin=frame(middle).pos;
  for(let s=start;s<start+240&&s<=length+14;s+=2){
   const f=frame(s);
   for(const lane of [-7,-3,0,3,7]){
    const p=f.at(lane),k=tile(cell(p.x),cell(p.z));
    if(!grid.has(k))grid.set(k,[]);
    grid.get(k).push({s,p,lane})
   }
  }
  root.traverseVisible(q=>checkBatch(q,grid,origin,name))
 }
 console.log(name+' scenery clear at five lateral offsets every two metres.')
}
