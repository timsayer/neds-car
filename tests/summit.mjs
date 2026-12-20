import assert from 'node:assert/strict';
import {SUMMIT,MOON,RING,menuIds,tourIds,tours,courses} from '../docs/courses.js';
import {length,chooseTrack,lip,frame,altitude,grade,banking} from '../docs/track.js';
import {fresh,pads,advance} from '../docs/drive.js';
import {startRun,stepRun,stepFinish,contact} from '../docs/race.js';
import {grid,simulate,frame as snapshot,neutral} from '../multiplayer/race.js';
import {fields} from '../docs/net.js';

assert.deepEqual(menuIds,[0,1,2,3,4,SUMMIT,MOON,RING,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,5,6]);
assert.equal(tours.length,5);
assert.equal(courses[tourIds[5]].name,'Summit Rush');
chooseTrack(SUMMIT);
const ramp=lip;
const stations=Array.from({length:Math.ceil(length)},(_,i)=>i);
assert(Math.max(...stations.map(altitude))>93);
assert(Math.min(...stations.map(altitude))<-17);
assert(Math.min(...stations.map(banking))<-.46&&Math.max(...stations.map(banking))>.5);
assert(Math.min(...stations.map(grade))<-.34&&Math.max(...stations.map(grade))>.34);
for(const s of stations){
 const f=frame(s);
 assert(Math.abs(f.right.dot(f.dir))<1e-5);
 assert(Math.abs(f.at(5).distanceTo(f.at(-5))-10)<1e-6);
 assert(Math.abs(f.pos.y-altitude(s))<1e-5)
}
assert(frame(length).pos.equals(frame(0).pos));
assert.equal(pads(null,true).filter(p=>p.launchPad).length,1);
const layout=pads(null);
assert.equal(layout.filter(p=>p.type==='boost').length,12);
assert.deepEqual(pads(null,false),layout.filter(p=>p.type!=='boost'));
const step=1/120;
// Run two consecutive laps on the assisted line. Both sets of strips
// should fire once per lap, and the kart should carry speed through each bend.
function hairpins(boost){
 const q=fresh(),items=pads(null,boost);
 const splits=[[Infinity,Infinity],[Infinity,Infinity]],pickups=[[],[]];
 for(let i=0;q.lap<=2&&i<240/step;i++){
  const lap=q.lap-1;
  const e=advance(q,0,step,0,false,false,false,items);
  assert(!e.hit&&!q.spin);
  if(e.effect==='boost'&&q.s>130&&q.s<400)pickups[lap].push(Math.round(q.s));
  const bend=q.s>=160&&q.s<263?0:q.s>=300&&q.s<400?1:-1;
  if(bend!==-1)splits[lap][bend]=Math.min(splits[lap][bend],q.speed)
 }
 assert.equal(q.lap,3);
 for(const pickupsThisLap of pickups){
  assert.equal(pickupsThisLap.length,boost?4:0);
  if(boost)assert(pickupsThisLap.every((s,i)=>Math.abs(s-[148,208,289,349][i])<3))
 }
 return splits.flat()
}
const assisted=hairpins(false),boosted=hairpins(true);
for(let i=0;i<4;i++){
 assert(assisted[i]>9&&assisted[i]<17.6);
 assert(boosted[i]>assisted[i]+3&&boosted[i]<27)
}
function lap(boost,level=0){
 const q=fresh(),items=pads(null,boost);
 let climb,descent,landings=0,range=0,peak=0;
 for(let t=0;q.lap===1&&t<150;t+=step){
  const wasFlying=q.air>0;
  const e=advance(q,0,step,level,false,true,false,items);
  if(q.s>=125)climb??=q.speed;
  if(q.s>=650)descent??=q.speed;
  if(q.air)peak=Math.max(q.air,peak);
  if(wasFlying&&!q.air){
   assert.equal(e.effect,'touchdown');
   assert(q.landing>0&&Math.abs(q.side)>0&&Math.abs(q.side)<2);
   assert(!q.spin&&!q.vy);
   landings++;range=q.s-lip
  }
 }
 assert.equal(q.lap,2);assert.equal(landings,1);assert.equal(q.landing,0);
 assert(range>8&&range<86);
 console.log({boost,level,climb,descent,range,peak});
 return {climb,descent,range,peak}
}
const slow=lap(false),fast=lap(true);
assert(fast.descent>fast.climb+7&&fast.peak>4&&fast.range>slow.range+8);
for(const level of [1,2])lap(true,level);
// Coasting and braking at low speed must never launch a car into the air.
const crawl=Object.assign(fresh(),{s:lip-.05,dist:lip-.05,speed:4});
advance(crawl,0,.2,2);
assert(crawl.s>lip&&!crawl.air);
const parked=fresh();
assert.equal(contact({...parked,air:3},parked,false),false);
for(const id of [0,5,6]){
 chooseTrack(id);assert.equal(lip,Infinity);
 assert(!pads(null,true).some(p=>p.launchPad))
}
chooseTrack(SUMMIT);assert.equal(lip,ramp);
const race=startRun(fresh(),'race',0,false,pads(null),0,1);
const flew=new Set();
while(!race.done&&race.elapsed<150){
 stepRun(race,.1,0,false,false);
 for(const q of race.field)if(q.air>0)flew.add(q)
}
stepFinish(race,50);
assert.equal(flew.size,5);assert(race.field.every(q=>q.finish>0));
const inputs=Array.from({length:8},(_,i)=>({...neutral(),auto:i===7}));
const room=grid(inputs.map((_,i)=>'K'+i),false,0,SUMMIT,3,true);
const other=grid(['A','B'],false,0,0,1,true);
const jumps=inputs.map(()=>0),inAir=inputs.map(()=>false);
for(let i=1;i<=1800;i++){
 simulate(other,i/4,inputs);
 simulate(room,i/4,inputs);
 snapshot(room).forEach(({v},j)=>{
  assert(v.every(Number.isFinite));
  const high=v[fields.indexOf('air')]>0;
  if(high&&!inAir[j])jumps[j]++;
  inAir[j]=high
 })
}
assert.deepEqual(jumps,inputs.map(()=>3));
for(const q of room.field){
 assert(q.finish&&q.roll.stopped);
 assert.equal(q.laps.length,3);
 assert.equal(q.laps.reduce((a,b)=>a+b),Math.round(q.finish*1000))
}
console.log('Summit Rush passed for solo, AI and eight online seats across three laps');
