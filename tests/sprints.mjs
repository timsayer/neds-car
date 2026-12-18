import assert from 'node:assert/strict';
import {chooseTrack,length,frame,bend,separation} from '../docs/track.js';
import {EIGHT,eight} from '../docs/eight.js';
import {SANTA} from '../docs/santa.js';
import {fresh,pads,advance} from '../docs/drive.js';
import {startRun,stepRun,contact,stepFinish,finishOrder} from '../docs/race.js';
import {grid,simulate,frame as snapshot} from '../multiplayer/race.js';
import {fields} from '../docs/net.js';
import {eightWorld} from '../docs/eightworld.js';
import {santaWorld} from '../docs/santaworld.js';
import {group} from '../docs/render.js';

chooseTrack(EIGHT);
const road=eightWorld(group()),items=pads(null,true);
assert.equal(items.length,4);
assert.equal(pads(null,false).length,0);
for(let s of eight.cross){
 assert(frame(s).pos.length()<.35);
 const apex=s+length/4;
 for(const sign of [-1,1]){
  assert(items.some(p=>p.type==='boost'&&Math.abs(separation(apex,p.s)-94*sign)<.1));
 }
}
for(let mode=0;mode<=2;mode++){
 const trial=startRun(fresh(),'trial',mode,false,items,1,1);
 stepRun(trial,34,0,true,false);
 assert(trial.done&&trial.laps[0]>20000&&trial.laps[0]<30000);
}
const racers=eight.cross.map(s=>Object.assign(fresh(),{s:s-1.55,dist:s-1.55,speed:34,boost:1}));
const [a,b]=racers;
const spacing=()=>frame(a.s).at(a.x).distanceTo(frame(b.s).at(b.x));
assert(!contact(a,{...b,s:b.s+13},false));
assert(!contact(a,b,false,true));
const atImpact=spacing();
assert(contact(a,b,false));
assert(!contact(a,b,false));
assert.equal(a.spinDir,-b.spinDir);
for(const q of racers){
 assert(q.speed<0&&!q.boost&&q.spin>2);
 advance(q,0,.35);
 assert(q.spin>1.8)
}
assert(spacing()>atImpact+3);
for(const q of racers){
 advance(q,0,1.97);
 assert(!q.spin&&q.spinLock);
 advance(q,0,2);
 assert(q.speed>22)
}
// The server must check the X even though the karts are half a lap apart.
const room=grid(['RED','JET'],false,0,EIGHT,10);
room.field.forEach((q,i)=>Object.assign(q,{s:eight.cross[i]-2,dist:eight.cross[i]-2,speed:35,x:0}));
simulate(room,.03,[{gas:true,input:0},{gas:true,input:0}]);
const snap=snapshot(room);
assert(snap.every(c=>c.v[fields.indexOf('spin')]>2));
assert.equal(snap[0].v[fields.indexOf('spinDir')],-snap[1].v[fields.indexOf('spinDir')]);
const full=startRun(fresh(),'race',0,false,items,.23,10,9);
road.update(0,full.field[0],false,false,true,null,full);
stepRun(full,440,0,true,false);
const order=full.place;
assert.equal(full.laps.length,10);
stepFinish(full,150);
assert.equal(full.place,order);
assert(full.field.every(c=>c.finish>0));
console.log('Crash Eight, 10 finishers. Player laps in ms',full.laps.join(' '));

chooseTrack(SANTA);
const snow=santaWorld(group());
for(const level of [0,1,2])for(const boosts of [false,true]){
 const strips=pads(null,boosts);
 for(const clean of [false,true]){
  const q=fresh(),run=startRun(q,'race',level,false,strips,.23,1,9);
  assert.equal(run.field.length,2);
  assert.equal(run.santa,run.field[1]);
  snow.update(0,q,false,false,true,null,run);
  // Reproduce a real drive with ordinary steering updates at 20 Hz.
  // Use an inside line with gentle corrections to collect every arrow.
  let previous=run.santa.dist;
  while(!run.done&&run.elapsed<115){
   const next=strips.find(a=>a.s>q.s-1&&a.s-q.s<64);
   let aim=Math.sign(bend(q.s+15))*3;
   if(next&&Math.abs(next.x-aim)>1.88)aim=next.x*.81;
   const steer=clean?Math.max(-1,Math.min(1,(aim-q.x)*.58)):0;
   stepRun(run,.05,steer,true,false);
   assert(run.santa.dist>=previous);previous=run.santa.dist
  }
  assert(run.done);
  assert.equal(run.place,clean?1:2);
  stepFinish(run,4);
  assert.equal(run.santa.target,run.santa.finish);
  const times=finishOrder(run);
  assert(times.every(p=>p.ms>0));
  assert.equal(times[clean?1:0].bot.name,'Santa');
  assert(times[1].ms>times[0].ms);
  if(clean)assert(times[1].ms-times[0].ms<1450);
  console.log('Santa',level,boosts,clean,run.santa.target,q.finish.toFixed(3))
 }
}
const longer=startRun(fresh(),'race',0,false,pads(null,true),1,3);
stepRun(longer,305,0,true,false);
assert(longer.done&&longer.laps.length===3&&longer.santa.finish>240&&longer.place===2);
