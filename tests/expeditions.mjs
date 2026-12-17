import assert from 'node:assert/strict';
import {chooseTrack,length,openRoad,frame} from '../docs/track.js';
import {menuIds,trackId} from '../docs/courses.js';
import {fresh,pads} from '../docs/drive.js';
import {startRun,stepRun,stepFinish,contact} from '../docs/race.js';
import {grid,simulate,neutral} from '../multiplayer/race.js';
import {expeditions,LEG,HALF,REFLECT,ROUND,tideLine,sandDrag} from '../docs/expeditions.js';
import {railSections,trainPast,ghanStep,ghanWarning} from '../docs/ghan.js';

assert.equal(Object.keys(expeditions).length,6);
assert.equal(new Set(Object.values(expeditions).map(t=>t.slug)).size,6);
for(const trip of Object.values(expeditions)){
 const {id,journey}=trip;
 assert.equal(trackId(id),id);
 assert.equal(menuIds.includes(id),!journey);
 chooseTrack(id);
 assert.equal(openRoad,journey);
 assert.equal(length,journey?LEG:ROUND);
 assert.ok(trip.stops.every((stop,i,list)=>!i||stop.s>list[i-1].s));
 if(!journey){
  for(let s=7;s<LEG-4;s+=17){
   const a=frame(s),b=frame(REFLECT-s);
   assert.ok(a.at(4).distanceTo(b.at(-4))<.05,'Opposing lanes at '+s);
   assert.ok(a.dir.dot(b.dir)<-.999)
  }
  const a={...fresh(),s:3460,speed:42,x:2},b={...fresh(),s:REFLECT-3460,speed:38,x:-2};
  assert.ok(contact(a,b,false));
  assert.ok(a.speed<30&&b.speed<25&&a.side*b.side>0);
  const cut=fresh(),cheat=startRun(cut,'trial',0,false,[],0,1);
  cut.dist=length+13;cut.s=13;cut.speed=45;
  stepRun(cheat,.1,0,true,false,false);
  assert.equal(cheat.laps.length,0);
  assert.ok(!cheat.done);
  assert.equal(trip.stops.find(t=>t.s===HALF).name,trip.to+' turn')
 }
 const q=fresh(),run=startRun(q,'trial',0,false,pads(null),1.3,journey?3:1);
 assert.equal(run.count,1);
 while(!run.done&&run.elapsed<365)stepRun(run,.1,0,true,false,false);
 assert.ok(run.done&&(journey?run.elapsed>=180&&run.elapsed<235:run.elapsed>=275&&run.elapsed<335),trip.slug+' trial '+run.elapsed);
 assert.equal(run.laps.length,1);assert.equal(q.checkpoint,journey?0:1);
 const room=grid(['Driver','Co-driver'],false,0,id,journey?5:1,true);
 assert.equal(room.count,1);
 simulate(room,550,[neutral(),{...neutral(),auto:true}]);
 for(const car of room.field){
  assert.equal(car.laps.length,1);
  assert.ok(car.finish>0&&car.roll.stopped);
  assert.equal(car.checkpoint,journey?0:1)
 }
 console.log(trip.slug,'Beginner trial',run.elapsed.toFixed(1),'s')
}

for(let s=4510;s<4880;s+=7){
 const x=tideLine(s);
 assert.equal(sandDrag(s,x),0);
 assert.equal(sandDrag(REFLECT-s,-x),0);
 assert.ok(sandDrag(s,6)>0&&sandDrag(s,-6)>0);
 assert.equal(sandDrag(REFLECT-s,5),sandDrag(s,-5))
}
assert.equal(sandDrag(4400,-5),0);
assert.equal(railSections.flatMap(section=>section.crossings).length,8);
for(const section of railSections)for(const s of section.crossings)for(const pos of [s,REFLECT-s]){
 const {first,velocity,gap}=section;
 const time=(s-first)/velocity+(32+10*gap)/Math.abs(velocity);
 const q={...fresh(),s:pos,dist:pos,speed:40,boost:1,railTime:time,level:1};
 assert.ok(Math.abs(trainPast(section,s,time)-32)<.001);
 assert.match(ghanWarning(q),/Train/);
 assert.equal(ghanStep(q,1/120,time,1),'train');
 assert.ok(q.speed<20&&q.shock>0&&q.boost===0);
 assert.equal(ghanStep(q,1/120,time+.01,1),null);
 assert.equal(ghanStep({...fresh(),s:pos},1/120,time+gap/Math.abs(velocity)/2,1),null)
}
chooseTrack(23);
const race=startRun(fresh(),'race',0,false,pads(null),1.3,1,9);
while(!race.done&&race.elapsed<390)stepRun(race,.1,0,true,false,false);
assert.ok(race.done);stepFinish(race,120);
assert.equal(race.field.length,10);
assert.ok(race.field.every(c=>c.finish>0&&c.checkpoint===1));
