import assert from 'node:assert/strict';
import {group} from '../docs/render.js';
import {chooseTrack,length,wrap} from '../docs/track.js';
import {fresh,pads} from '../docs/drive.js';
import {attacks,monsterStrike} from '../docs/haunts.js';
import {relativeGap} from '../docs/map.js';
import {startRun,stepRun,stepFinish,finishOrder,contact,CELEBRATION,LINE} from '../docs/race.js';

for(const a of attacks){
 let prev=22;
 for(let level=0;level<3;level++){
  const approach=x=>Object.assign(fresh(),{speed:22,s:a.gate-1,x,boost:1});
  const q=approach(a.x),hit=monsterStrike(q,level);
  assert.equal(hit.label,a.label);
  assert(hit.loss>0&&q.speed>0&&q.speed<prev);
  assert(q.side*a.side<0&&q.bounce>0&&q.drag>0&&q.boost===0);
  prev=q.speed;
  assert.equal(monsterStrike(q,level),undefined);
  assert.equal(q.speed,prev);
  const glance=approach(a.x-a.side*a.radius*.92);
  monsterStrike(glance,level);
  assert(glance.speed>q.speed&&glance.speed<22);
  const safe=approach(-3*a.side);
  assert(monsterStrike(safe,level).dodged);
  assert.equal(safe.speed,22);
  assert.equal(safe.boost,1);
 }
}
console.log('Direct, glancing, repeated and avoided Halloween contacts passed at all 15 gates on all three difficulties');
function push(side,boost){
 const a=Object.assign(fresh(),{speed:21,x:-1,side,boost});
 const b=Object.assign(fresh(),{speed:21,x:1});
 assert(contact(a,b,false));
 return b;
}
const soft=push(.2,0),hard=push(5.5,0),power=push(5.5,1);
assert(power.side>hard.side&&hard.side>soft.side);
assert(power.speed<hard.speed&&hard.speed<soft.speed);
assert(CELEBRATION>=5);
const snapshot=(r,p)=>[r.elapsed,r.lastSplit,r.place,p.dist,p.finish,...r.laps];
for(const night of [false,true]){
 chooseTrack(night);
 const items=pads(group());
 assert.equal(relativeGap({dist:length-3},{dist:length+20}),'23 m behind');
 assert.equal(relativeGap({dist:length+12},{dist:length-3}),'15 m ahead');
 assert.equal(relativeGap({dist:2*length+1},{dist:length+1}),Math.round(length)+' m ahead');
 for(const type of ['trial','race'])for(const level of [0,1,2]){
  const p=fresh(),r=startRun(p,type,level,night,items);
  while(!r.done&&r.elapsed<500)stepRun(r,1/30,0,true,false);
  assert(r.done&&r.laps.length===3);
  const flag=snapshot(r,p),start=p.s;
  stepFinish(r,.25);
  assert(p.s>start&&p.speed>0);
  stepFinish(r,CELEBRATION-.25);
  assert(p.speed===0&&p.s>LINE&&p.roll.stopped);
  for(let i=0;i<90&&r.field.some(c=>c.finish==null);i++)stepFinish(r,4);
  stepFinish(r,3);
  const order=finishOrder(r);
  assert(order.every((c,i)=>c.ms>0&&(!i||c.ms>=order[i-1].ms)));
  assert.equal(order.findIndex(c=>!c.bot)+1,r.place);
  assert.deepEqual(snapshot(r,p),flag);
  for(const car of r.field){
   assert(car.roll.stopped&&car.speed===0);
   for(const other of r.field)if(car!==other)
    assert(Math.abs(car.x-other.x)>2.12||Math.abs(car.s-other.s)>2.98);
  }
 }
 // A tightly grouped pack followed by a backmarker beyond the celebration.
 const p=fresh(),r=startRun(p,'race',0,night,items);
 r.laps=[40000,40000];r.lastSplit=80000;r.elapsed=120;
 r.field.forEach((q,i)=>{
  q.dist=r.finishLine-[.2,10,31,50,240][i];q.s=wrap(q.dist);q.speed=18;q.lap=3;
 });
 stepRun(r,.03,0,true,false);
 const count=()=>finishOrder(r).filter(c=>c.ms!=null).length;
 assert.equal(count(),1);
 const flag=snapshot(r,p);
 stepFinish(r,CELEBRATION);
 assert.equal(count(),4);
 stepFinish(r,24);
 assert.equal(count(),5);
 assert.deepEqual(snapshot(r,p),flag);
 console.log(night?'Halloween':'Sunny','map gaps, roll-out, parked positions, live and late finishers, and locked timing passed');
}
