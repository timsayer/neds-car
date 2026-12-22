import assert from 'node:assert/strict'
import {spawn,grid,tick,step,robot,order,contact} from '../src/race.js'
import {stages} from '../src/route.js'
const run=(mode,skilled)=>{
 const c=spawn(0)
 for(let t=0;t<850&&!c.done;t+=step)tick([c],skilled?robot(c,mode,[c]):{steer:0,gas:true},mode,t)
 assert.notEqual(c.done,null)
 return c
}
for(let mode=0;mode<4;mode++){
 const neutral=run(mode,false),skilled=run(mode,true)
 assert.ok(neutral.done-skilled.done>20)
 assert.ok(neutral.rail>20&&skilled.rail===0)
 assert.ok(neutral.edgeTime>1&&skilled.hits===0)
 console.log({mode,neutral:neutral.done,skilled:skilled.done,rail:neutral.rail,edgeTime:neutral.edgeTime})
 const orders=new Set()
 for(const seed of [1,2,3]){
  const cars=grid(0,8,seed)
  let last='',changes=0
  for(let i=0;i<850/step&&cars.some(c=>c.done===null);i++){
   tick(cars,robot(cars[0],mode,cars),mode,i*step)
   if(i%120===0){
    const rank=order(cars).map(c=>c.id).join('')
    if(last&&rank!==last)changes++
    last=rank
    for(const a of cars)for(const b of cars)if(a.id<b.id)assert.ok(!contact(a,b))
   }
  }
  assert.ok(cars.every(c=>c.done!==null))
  assert.ok(changes>10)
  const rank=order(cars).map(c=>c.id).join('')
  orders.add(rank)
  console.log({mode,seed,rank,changes,driver:cars[0].done,rail:cars.map(c=>c.rail)})
 }
 assert.ok(orders.size>1)
}
// Manual throttle remains required on the two harder settings, away from ramps.
for(const mode of [2,3]){
 const s=stages[7].start,c=spawn(0,s)
 for(let i=0;i<1200;i++)tick([c],{steer:0,gas:false},mode,i*step,s,stages[7].end)
 assert.equal(c.s,s)
}
