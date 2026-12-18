import assert from 'node:assert/strict';
import {MONACO,monaco,tunnel} from '../docs/monaco.js';
import {courses} from '../docs/courses.js';
import {listing} from '../docs/catalogue.js';
import {chooseTrack,length,point,bend,frame} from '../docs/track.js';
import {fresh,pads} from '../docs/drive.js';
import {startRun,stepRun,stepFinish} from '../docs/race.js';
import {grid,simulate,neutral} from '../multiplayer/race.js';
import {monacoWorld} from '../docs/monacoworld.js';
import {group,V} from '../docs/render.js';
assert.equal(courses[MONACO],monaco);
assert.equal(listing(MONACO).category.key,'city');
chooseTrack(MONACO);assert.equal(length,3337);
assert(point(0).distanceTo(point(length))<1e-5);
for(let s=0;s<length;s++)assert(Math.abs(bend(s))<.12,'excessive curvature at '+s);
const root=group();monacoWorld(root).update(5);root.updateWorldMatrix(true,true);
// Verify open carriageway, including the tunnel ceiling, by testing the
// actual rendered solid triangles at five positions across the racing line.
const a=V(),b=V(),c=V(),m=V(),objects=[];
root.traverse(o=>{if(o.data&&o.data.idx.length)objects.push({o,center:o.data.sphere.center.clone().applyMatrix4(o.matrixWorld),r:o.data.sphere.radius})});
let hazards=[];
for(let s=0;s<length;s+=8){
 const f=frame(s),points=[-5,-2.5,0,2.5,5].map(x=>f.at(x));
 let ceiling=Infinity;
 for(const {o,center,r} of objects){
  if(center.distanceTo(f.pos)>r+10)continue;
  const {v,idx}=o.data;
  for(let j=0;j<idx.length;j+=3){
   a.fromArray(v,11*idx[j]).applyMatrix4(o.matrixWorld);
   b.fromArray(v,11*idx[j+1]).applyMatrix4(o.matrixWorld).sub(a);
   c.fromArray(v,11*idx[j+2]).applyMatrix4(o.matrixWorld).sub(a);
   const d=b.x*c.z-b.z*c.x;if(Math.abs(d)<1e-6)continue;
   for(const p of points){
    const x=p.x-a.x,z=p.z-a.z,u=(x*c.z-z*c.x)/d,w=(b.x*z-b.z*x)/d;
    if(u<0||w<0||u+w>1)continue;
    const y=a.y+b.y*u+c.y*w-p.y;
    if(y>.14)ceiling=Math.min(ceiling,y);
   }
  }
 }
 if(s>tunnel[0]+20&&s<tunnel[1]-20)assert(ceiling<12,'missing tunnel roof '+s);
 if(ceiling<3.4)hazards.push([s,ceiling.toFixed(2)]);
}
console.log('Low geometry over lanes:',hazards);
assert.equal(hazards.length,0);
for(const boost of [true,false]){
 const r=startRun(fresh(),'trial',0,false,pads(null,boost),0,1);
 stepRun(r,150,0,true,false,false);
 assert(r.done&&r.laps[0]>=60000&&r.laps[0]<=105000);
 console.log('Monaco beginner',boost?'boosts':'no boosts',r.laps[0]/1000,'seconds')
}
const race=startRun(fresh(),'race',0,false,pads(null),.5,1,9);
stepRun(race,190,0,true,false,false);stepFinish(race,170);
assert.equal(race.field.length,10);assert(race.field.every(q=>q.finish));
const room=grid(['N','J'],false,0,MONACO,1,true);
simulate(room,230,room.field.map(()=>({...neutral(),auto:true})));
assert(room.field.every(q=>q.laps.length===1&&q.finish>0));
