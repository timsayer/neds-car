import assert from 'node:assert/strict';
import {PAMPLONA,bullAt,bullCount,bullStep,bullWarning,bullLane} from '../docs/pamplona.js';
import {chooseTrack,length,separation} from '../docs/track.js';
import {fresh,pads,advance} from '../docs/drive.js';
import {grid,simulate,frame} from '../multiplayer/race.js';
import {fields} from '../docs/net.js';
import {pamplonaWorld} from '../docs/pamplonaworld.js';
import {group} from '../docs/render.js';

chooseTrack(PAMPLONA);
const dt=1/120;
assert(Math.abs(length-2134.84836)<.001,'keep the herd wrap length in sync');
const first=bullAt(0,0);
assert(first.speed>0);
const b=Object.assign(fresh(),{s:first.s-1,x:first.x-.4,speed:30,boost:.5});
assert.equal(bullStep(b,dt),'bull');
assert(b.speed>0&&b.speed<30&&!b.spin&&!b.boost&&b.side<0);
const displaced=bullAt(0,.25,{...b,railHit:.95});
assert(displaced.x>bullAt(0,.25).x+.92);
assert.equal(bullStep(b,dt),undefined);
assert.deepEqual(bullAt(0,2,{...b,railHit:0}),bullAt(0,2));
let charger;
for(let i=0;i<bullCount;i++)if(bullAt(i,6).charge){charger=i;break}
assert(Number.isInteger(charger));
const charge=bullAt(charger,6);
assert(charge.speed<0&&Math.abs(charge.turn)===1);
const q=Object.assign(fresh(),{s:charge.s-40,x:charge.x,speed:30,railTime:6});
assert.match(bullWarning(q),/Charge!/);
assert(Math.abs(bullLane(q,q.x)-q.x)>2);
q.s=charge.s-1;
assert.equal(bullStep(q,dt),'charge');
assert(q.spin>1&&q.speed<15&&q.railHit>q.spin);
const miss=Object.assign(fresh(),{s:charge.s-1,x:-charge.x,speed:30,railTime:6});
assert.equal(bullStep(miss,dt),undefined);
const wrap=bullAt(0,(length-first.s+1)/first.speed);
assert(Math.abs(wrap.s-1)<.001);
const row=grid(['Test'],false,0,PAMPLONA,1,true);
Object.assign(row.field[0],{s:first.s-1,x:first.x,speed:30});
simulate(row,dt,[{gas:true,input:0}]);
const snap=frame(row)[0].v;
assert.equal(snap[fields.indexOf('bullId')],0);
assert(snap[fields.indexOf('bullKick')]);
const root=group(),world=pamplonaWorld(root);
world.update(6.1,q);
const lapTimes=[];
for(const mode of [0,1,2]){
 const car=fresh(),items=pads(null,true);
 let bump=0,spin=0;
 for(let n=0;n<120*100&&car.lap===1;n++){
  const {effect}=advance(car,0,dt,mode,false,true,false,items);
  if(effect==='bull')bump++;
  if(effect==='charge')spin++;
 }
 assert.equal(car.lap,2);
 assert(car.railTime>52&&car.railTime<91);
 assert(bump&&spin,'encounters on each unsteered lap');
 lapTimes.push(car.railTime.toFixed(2))
}
for(let t=0;t<200;t+=.1){
 const bulls=Array.from({length:bullCount},(_,i)=>bullAt(i,t));
 for(let i=0;i<bulls.length;i++){
  const a=bulls[i];
  assert(a.s>=0&&a.s<length&&Math.abs(a.x)<6.2);
  for(let j=i+1;j<bulls.length;j++){
   const b=bulls[j];
   if(Math.abs(separation(a.s,b.s))<3.7)assert(Math.abs(a.x-b.x)>1.5,'avoid herd overlap')
  }
 }
}
console.log('Pamplona OK. Unsteered lap times',lapTimes);
