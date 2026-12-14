import assert from 'node:assert/strict';
import {grid,simulate,frame,neutral,order} from '../multiplayer/race.js';
import {fields} from '../docs/net.js';
const race=(night,level,n=4)=>grid(['AAA','BBB','CCC','DDD'].slice(0,n),night,level);
const inputs=Array.from({length:4},(_,i)=>({...neutral(),gas:true,input:(i-1.5)*.15}));
for(let level=0;level<3;level++){
 const a=race(true,level),b=race(false,level);
 for(let t=1;t<270;t++){
  simulate(a,t,inputs);simulate(b,t,inputs);
 }
 for(const g of [a,b]){
  const copy=race(g.night,level);
  simulate(copy,269,inputs);assert.deepEqual(frame(g),frame(copy));
  for(const c of frame(g)){
   assert(c.v.length===fields.length&&c.v.every(Number.isFinite));
   assert(c.dnf||c.finish>0);
   if(c.finish)assert.equal(c.laps.reduce((s,x)=>s+x,0),Math.round(1000*c.finish));
  }
  assert(order(g)[0].finish>0);
  assert.deepEqual(frame(g).map(c=>c.pos).sort(),[1,2,3,4]);
  console.log(g.night?'Halloween':'Sunny','level',level,order(g).map(q=>q.ms));
 }
}
const wait=race(false,2,2);simulate(wait,230,[neutral(),{...neutral(),gas:true}]);
assert(!wait.field[0].dnf&&wait.field[0].finish==null);assert.equal(order(wait)[0].name,'BBB');
console.log('Cross-circuit room isolation, server laps, placements and unlimited finish wait passed.');
