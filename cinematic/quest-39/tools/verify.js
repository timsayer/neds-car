import assert from 'node:assert/strict'
import {path,stages,end,frame,crossings,raft,delta} from '../src/route.js'
import {tick,step,spawn,checkpoint,order,contact,recover} from '../src/race.js'
assert.deepEqual(stages.map(s=>s.id),Array.from({length:39},(_,i)=>i+1))
assert.equal(stages.reduce((t,s)=>t+s.seconds,0),514)
assert.equal(crossings.length,15)
for(const s of crossings){
 const p=frame(s.a),q=frame(s.b)
 assert.ok(Math.hypot(p.x-q.x,p.z-q.z)<.6&&Math.abs(p.y-q.y)>11)
 const a=spawn(0,s.a),b=spawn(1,s.b)
 assert.ok(!contact(a,b)&&order([a,b])[0]===b)
 recover(b);assert.equal(b.s,s.b)
}
for(let i=0;i<end;i++){
 const a=path[i];assert.ok(Math.abs(delta(a.yaw,path[i+1].yaw))<.12,'bend '+i)
 for(let j=i+25;j<end;j+=2){
  const b=path[j]
  if(Math.abs(a.z-b.z)<17&&Math.abs(a.x-b.x)<17&&Math.hypot(a.x-b.x,a.z-b.z)<16.8)
   assert.ok(Math.abs(a.y-b.y)>8,'low clearance at '+i+'/'+j)
 }
}
for(let level=0;level<=3;level++){
 const c=spawn(0),cars=[c,spawn(1,-4,3),spawn(2,-4,-3)],times=[0];let t=0,last=0,boat=0
 for(;t<650&&!c.done;t+=step){
  tick(cars,null,level,t)
  let f=frame(c.s)
  if(f.seg.id===16&&raft(f.seg.id,f.u))boat+=step
  if(f.seg.id!==last){last=f.seg.id;times[last]=t}
  assert.equal(c.gate,checkpoint(c.s))
  assert.ok(Number.isFinite(c.x)&&Math.abs(c.x)<6.1)
 }
 assert.ok(c.done&&last===39&&t<600)
 assert.equal(c.launches,3);assert.equal(c.hits,0)
 console.log({level,total:t.toFixed(2),doom:times[34].toFixed(1),moria:(times[15]-times[12]).toFixed(1),raft:boat.toFixed(1),bumps:c.rail})
}

// Two lines between the Anduin buoys with the player's steering interface.
// The control run aims down the centre and is expected to touch both rocks.
const reach=stages[15]
for(let mode=0;mode<4;mode++){
 const times=[]
 for(let line of [2.7,4.12,0]){
  const c=spawn(0,reach.start),fleet=[c]
  for(let t=0;!c.done&&t<26;t+=step){
   const u=frame(c.s).u,target=u<.202||u>.685?0:u<.474?line:-line
   const steer=Math.min(1,Math.max(-1,.51*(target-c.x)-c.side*.07))
   tick(fleet,{gas:true,steer},mode,t,reach.start,reach.end)
  }
  assert.ok(c.done&&c.gate===checkpoint(reach.end))
  assert.equal(c.hits,line?0:2)
  assert.equal(c.rail,0)
  times.push(c.done)
 }
 assert.ok(times[0]<times[1]&&times[1]<times[2])
 console.log('Anduin, mode',mode,'tight / wide / rock contact',times.map(t=>t.toFixed(2)))
}
// Reach each ramp at walking speed and brake. Even then the assist
// must provide one clean take-off and allow stopping on the far bank.
for(const g of crossings.filter(g=>g.kind==='jump')){
 const c=spawn(0,g.b-29)
 c.speed=4
 for(let t=0;t<5;t+=step)tick([c],{brake:true},2,t,g.start,g.end)
 assert.ok(c.s>g.b+11&&c.s<g.end)
 assert.equal(c.launches,1)
 assert.equal(c.air,0)
 assert.equal(c.speed,0)
}
// Individual-stage practice cannot advance through the next chapter.
for(const g of stages){
 const c=spawn(0,g.start)
 for(let t=0;t<36&&!c.done;t+=step)tick([c],null,0,t,g.start,g.end)
 assert.ok(c.done&&c.s===g.end)
}
console.log('All 39 standalone finishes and three assisted landings passed')
