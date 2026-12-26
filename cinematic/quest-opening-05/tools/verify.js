import {bridgeView} from '../src/director.js'
import {junctions} from '../src/heritage/route.js'
import {door,back,mergeAt,gap,table,clearanceX,clearanceZ,inn,rearGate,party as onGreen,deckHalfLength,deckHalfWidth,limit} from '../src/opening.js'
import assert from 'node:assert/strict'
import {path,stages,end,frame,crossings,raft,delta} from '../src/route.js'
import {tick,step,grid,spawn,checkpoint,order,contact,recover} from '../src/race.js'
assert.deepEqual(stages.map(s=>s.id),Array.from({length:39},(_,i)=>i+1))
assert.equal(stages.reduce((t,s)=>t+s.seconds,0),601)
assert.equal(crossings.length,11)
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
   assert.ok(Math.abs(a.y-b.y)>8||junctions.some(([s,t])=>Math.abs(i-s)<18&&Math.abs(j-t)<18),'low clearance at '+i+'/'+j)
 }
}
for(let level=0;level<=3;level++){
 const c=spawn(0),cars=[c,spawn(1,-4,3),spawn(2,-4,-3)],times=[0];let t=0,last=0,boat=0
 for(;t<670&&!c.done;t+=step){
  tick(cars,null,level,t)
  let f=frame(c.s)
  if(f.seg.id===16&&raft(f.seg.id,f.u))boat+=step
  if(f.seg.id!==last){last=f.seg.id;times[last]=t}
  assert.equal(c.gate,checkpoint(c.s))
  assert.ok(Number.isFinite(c.x)&&Math.abs(c.x)<=limit(c.s)+.0001)
 }
 assert.ok(c.done&&last===39&&t<660)
 assert.equal(c.launches,3);assert.equal(c.hits,0)
 console.log({level,total:t.toFixed(2),doom:times[34].toFixed(1),moria:(times[15]-times[12]).toFixed(1),raft:boat.toFixed(1),bumps:c.rail})
}

// Two lines between the Anduin buoys with the player's steering interface.
// The control run aims down the centre and is expected to touch all four rocks.
const reach=stages[15]
for(let mode=0;mode<4;mode++){
 const times=[]
 for(let line of [2.7,4.12,0]){
  const c=spawn(0,reach.start),fleet=[c]
  for(let t=0;!c.done&&t<46;t+=step){
   const u=frame(c.s).u,target=u<.195||u>.774?0:u<.337?line:u<.484?-line:u<.598?line:-line
   const steer=Math.min(1,Math.max(-1,.51*(target-c.x)-c.side*.07))
   tick(fleet,{gas:true,steer},mode,t,reach.start,reach.end)
  }
  assert.ok(c.done&&c.gate===checkpoint(reach.end))
  assert.equal(c.hits,line?0:4)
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
 for(let t=0;t<g.seconds+({17:13,20:10,28:19,29:15}[g.id]??6)&&!c.done;t+=step)tick([c],null,0,t,g.start,g.end)
 assert.ok(c.done&&c.s===g.end,"Stage "+g.id+" timed out")
}
console.log('All 39 standalone finishes and three assisted landings passed')

// Validate each stage in the opening as an uninterrupted race. The assist
// must be able to follow all of the new turns, including both inn doors.
for(let mode=0;mode<4;mode++){
 const c=spawn(0),cars=[c,spawn(1,-4,3),spawn(2,-4,-3)],times=[],where=[]
 const last=stages[5].end
 let party=0,ferry=0,inn=0
 for(let t=0;!c.done&&t<150;t+=step){
  const f=frame(c.s),id=f.seg.id
  if(where.at(-1)!==id){times.push(+t.toFixed(2));where.push(id)}
  if(id===1&&onGreen(c.s)>.5)party+=step
  if(id===2&&raft(id,f.u))ferry+=step
  if(id===6&&c.s>inn&&c.s<rearGate)inn+=step
  tick(cars,null,mode,t,0,last)
 }
 assert.ok(c.done&&c.s===last)
 assert.deepEqual(where,[1,2,3,4,5,6])
 assert.equal(c.rail,0)
 assert.ok(party>10&&ferry>3&&inn>3)
 console.log('Bree finish',mode,times,[party,ferry,inn,c.done].map(t=>+t.toFixed(2)))
}
const startCar=spawn(0)
for(let t=0;t<150&&!startCar.done;t+=step)tick([startCar],{steer:0},0,t,0,stages[5].end)
assert.ok(!startCar.done&&startCar.rail>0&&startCar.wedged)
const stopped=startCar.s
for(let j=0;j<180;j++)tick([startCar],{steer:-Math.sign(startCar.x)},0,150+j*step)
assert.ok(startCar.s>stopped+2&&!startCar.wedged)
const manual=spawn(0)
manual.speed=15
tick([manual],{steer:1,gas:true},2,0)
assert.ok(manual.x>0&&manual.x<.01&&manual.steer<.1)
for(let j=0;j<46;j++)tick([manual],{steer:1,gas:true},2,j*step)
assert.ok(manual.x>.6&&manual.x<3.1)

const handover=frame(stages[6].start)
assert.ok(Math.hypot(handover.x-1128.9,handover.y+12,handover.z+173)<.01)
assert.ok(Math.abs(delta(handover.yaw,-Math.PI/2))<.01)

for(const [a,b] of junctions){
 const A=frame(a),B=frame(b)
 assert.ok(Math.hypot(A.x-B.x,A.y-B.y,A.z-B.z)<1)
 assert.ok(Math.abs(Math.cos(A.yaw-B.yaw))<.1)
 assert.ok(!contact(spawn(0,a),spawn(1,b)))
}
for(let level=0;level<4;level++){
 for(let lead=0;lead<3;lead++){
  const cars=[0,1,2].map(id=>spawn(id,door-17-(3+id)*(id!==lead),id-1))
  cars.forEach(c=>c.speed=12)
  const a=cars[lead]
  for(let i=0;i<1200&&a.s<back+3;i++){
   tick(cars,null,level,i*step)
   const row=order(cars)
   assert.equal(row[0],a)
   if(row[2].s>mergeAt){
    for(let j=1;j<3;j++)assert.ok(row[j-1].s-row[j].s>gap-.01)
   }
   for(let car of row)if(car.s>door&&car.s<back)assert.ok(Math.abs(car.x)<.66)
  }
  assert.ok(a.s>back)
 }
 // A central impact must bounce once and still leave a way through.
 for(let side of [-1,1]){
  const car=spawn(0,table-9,.15*side)
  car.speed=13
  let bounced=false
  for(let j=0;j<660;j++){
   const prev=car.s
   tick([car],{gas:true,steer:0},level,j*step)
   if(car.s<prev&&car.speed<1)bounced=true
   if(Math.abs(car.s-table)<clearanceZ)assert.ok(Math.abs(car.x)>=clearanceX-1e-7)
  }
  assert.ok(bounced&&car.s>table+9)
  assert.equal(car.tableHits,1)
 }
}
assert.ok(deckHalfLength<8&&deckHalfWidth<6)
const water=stages[1]
for(let s=water.start;s<water.end;s+=.25)if(raft(2,(s-water.start)/water.len))assert.ok(limit(s)>=6.6&&deckHalfWidth>1.45&&deckHalfWidth<2.2)
console.log('Both return crossings, all three lead orders, single-file passage, ferry and table rebounds passed')

// Race the full opening with each grid on every handling preset.
for(let level=0;level<4;level++)for(const size of [0,2,4,6,8]){
 const last=stages[9].end,cars=grid(0,size),driver=cars[0]
 let summit=0
 assert.equal(cars.length,size+1)
 for(let t=0;t<220&&cars.some(c=>c.done===null);t+=step){
  const f=frame(driver.s)
  if(f.seg.id===7&&f.u>.34&&f.u<.502)summit+=step
  for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++)assert.ok(!contact(cars[i],cars[j]))
  tick(cars,null,level,t,0,last)
 }
 assert.ok(cars.every(c=>c.done&&c.s===last))
 // Driver-relative chase distance is intentionally not a pass criterion.
 assert.ok(summit>3&&driver.launches===1)
 assert.ok(order(cars).every((c,i,all)=>!i||c.done>=all[i-1].done))
}
console.log('20 grid and driving mode combinations finished through Rivendell')

// Check the playable Fellowship ending from the new direct start.
for(let level=0;level<4;level++)for(const size of [0,2,4,6,8]){
 const first=stages[10].start,last=stages[16].end,cars=grid(first,size),driver=cars[0]
 let moria=0,river=0,duel=0
 const reached=new Set()
 for(let t=0;t<150&&cars.some(c=>c.done===null);t+=step){
  if(driver.done===null){
   const {seg:{id},u}=frame(driver.s)
   reached.add(id)
   if(id>=12&&id<=14)moria+=step
   if(id===14&&bridgeView(u)>.5)duel+=step
   if(raft(id,u))river+=step
  }
  tick(cars,null,level,t,first,last)
 }
 assert.deepEqual([...reached],[11,12,13,14,15,16,17])
 assert.ok(cars.every(c=>c.done&&c.s===last))
 if(level===0)assert.ok(moria>49&&moria<61)
 assert.ok(duel>10&&duel<17)
 assert.ok(river>7.3&&river<14.8)
 if(level===0&&size===0)assert.ok(river>11.3&&river<12.5)
}
console.log('All 20 fields finished Caradhras to Amon Hen with timed bridge and river sections')
await import('./ensemble.js')

await import('./boromir.js')
await import('./home-and-duel.js')

await import('./mines-and-marshes.js')
