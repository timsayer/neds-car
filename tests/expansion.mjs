import assert from 'node:assert/strict';
import {tourIds,MOON,RING,SILVERSTONE,GOODWOOD,GREAT_OCEAN} from '../docs/courses.js';
import {chooseTrack,frame,length,banking,altitude,ramps,nearestRamp,slime,pools} from '../docs/track.js';
import {fresh,pads,advance} from '../docs/drive.js';
import {startRun,stepRun,stepFinish} from '../docs/race.js';
import {grid,neutral,simulate,frame as snapshot} from '../multiplayer/race.js';
import {fields} from '../docs/net.js';
assert.deepEqual(tourIds,[0,1,2,3,4,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50]);
chooseTrack(MOON);
assert.equal(ramps.length,2);
for(const jump of ramps){
 const items=pads(null).filter(p=>p.jump===jump);
 assert.deepEqual([0,1,2].map(l=>items.filter(p=>p.lane===l).length),[1,2,3])
}
for(const start of pools){
 assert.equal(slime(start-1,4),0);
 assert(slime(start,0)>0&&slime(start,0)<slime(start,-4));
 assert.equal(slime(start+8,0),0);
 for(const x of [-4,4]){
  assert.equal(slime(start+34,x),1);
  assert.equal(slime(start+35,x),0)
 }
 const crossing=x=>{
  const q=Object.assign(fresh(),{s:start,dist:start,x,speed:20});
  let t=0;
  while(q.s<start+35&&t<15){
   q.x=x;q.yaw=q.side=0; // Hold the chosen line on the curved approach.
   advance(q,0,1/120,2,false,true,false,[]);
   t+=1/120
  }
  return t
 };
 assert(crossing(4)>crossing(0)*1.6)
}
function lap(level,lane,boosts=true){
 const q=fresh(),items=pads(null,boosts),flights=[];
 let t=0,high=0,air=0,charge=0;
 for(;t<500&&q.lap===1;t+=1/120){
  const d=nearestRamp(q.s)-q.s;
  const e=advance(q,d>0&&d<150?lane:0,1/120,level,false,true,false,items);
  if(level===0)assert(!e.hit&&!e.crash);
  high=Math.max(high,q.speed);
  if(q.air){air+=1/120;charge=Math.max(charge,q.charge)}
  if(e.effect==='touchdown'){
   assert(q.landing>0&&!q.air&&!q.vy);
   assert.equal(charge,boosts?lane+2:0);
   flights.push({duration:air,distance:q.s-nearestRamp(q.s)});
   air=charge=0
  }
 }
 assert.equal(q.lap,2);assert.equal(flights.length,ramps.length);
 return {t,high,flights}
}
for(let level=0;level<3;level++){
 const lanes=[lap(level,0,false),...[-1,0,1].map(l=>lap(level,l))];
 for(let jump=0;jump<2;jump++){
  const distances=lanes.map(l=>l.flights[jump].distance);
  assert(distances.every((d,i)=>d>65&&d<240&&(!i||d>distances[i-1]+5)));
  assert(lanes[3].flights[jump].duration>5)
 }
 console.log('Moon, level',level,lanes.map(l=>l.flights.map(f=>Math.round(f.distance))))
}
chooseTrack(RING);
assert.equal(length,20832);
assert.deepEqual(frame(length).pos,frame(0).pos);
assert(banking(12101)>1.42&&banking(17012)>1.33);
const heights=Array.from({length:length/4},(_,i)=>altitude(i*4));
assert(Math.max(...heights)-Math.min(...heights)>280);
for(let s=0;s<length;s+=4){
 const f=frame(s);
 assert(Math.abs(f.right.dot(f.dir))<1e-5);
 assert(Math.abs(banking(s)-banking(s+1))<.06)
}
assert.equal(pads(null,false).length,0);
const fast=lap(0,0),plain=lap(0,0,false);
assert(fast.t<plain.t*.9&&fast.t<320&&fast.high>80);
console.log('Nordschleife, pads',pads(null).length,'boosted and standard seconds',fast.t,plain.t);
for(const [id,expected] of [[SILVERSTONE,5891],[GOODWOOD,3800]]){
 chooseTrack(id);
 assert.equal(length,expected);
 assert.deepEqual(frame(length).pos,frame(0).pos);
 assert(pads(null).length>0);
 assert(Number.isFinite(altitude(length*.37)));
}
chooseTrack(GREAT_OCEAN);
assert.equal(length,6144);
assert.deepEqual(frame(length).pos,frame(0).pos);
for(const id of [MOON,RING]){
 chooseTrack(id);
 const run=startRun(fresh(),'race',0,false,pads(null),0,1);
 stepRun(run,600,0,false,false);
 stepFinish(run,180);
 assert(run.done&&run.field.every(q=>q.finish>0&&q.roll.stopped))
}
// Interleave eight-seat rooms so that cached curves and ramps switch on
// the server as they do in production. Include an autopilot kart in both.
const inputs=Array.from({length:8},(_,i)=>({...neutral(),auto:i===7}));
const rooms=[MOON,RING].map(id=>grid(inputs.map((_,i)=>'K'+i),false,0,id,1,true));
const count=inputs.map(()=>0),up=inputs.map(()=>false);
for(let t=.5;t<=600;t+=.5){
 for(const room of rooms){
  if(room.field.every(q=>q.roll?.stopped))continue;
  simulate(room,t,inputs);
  snapshot(room).forEach(({v},i)=>{
   assert(v.every(Number.isFinite));
   if(room.track===MOON){
    const air=v[fields.indexOf('air')]>0;
    if(air&&!up[i])count[i]++;
    up[i]=air
   }
  })
 }
}
assert.deepEqual(count,inputs.map(()=>2));
for(const room of rooms)for(const q of room.field){
 assert(q.finish&&q.roll.stopped);
 assert.deepEqual(q.laps,[Math.round(q.finish*1000)])
}
console.log('Both new circuits passed solo, computer and eight-player checks.');
