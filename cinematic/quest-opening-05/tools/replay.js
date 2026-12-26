// Shared rendering / driving invariants for the mountain and field sections.
import assert from 'node:assert/strict'
import {door,mergeAt,limit,halfKart} from '../src/opening.js'
import {at,stages} from '../src/route.js'
import {step,spawn,tick,hesitation} from '../src/race.js'
import {fieldState,sampleField,stepField,giantHit,giantU,fieldLine} from '../src/field.js'
import {actionTime} from '../src/action-time.js'
import {deckY,blockDrop,fracture,plunge} from '../src/span.js'
import {bridgeView} from '../src/director.js'
const station=(id,u)=>at(stages[id-1],u).s
assert.ok(Math.abs(door-mergeAt-halfKart-5)<.001)
for(const [id,points] of [[13,[.082,.277,.75,.913]],[14,[.043,.293,.552,.888]]]){
 for(const u of points){
  const width=2*limit(station(id,u))
  // The width here is available to centres of karts.
  assert.ok(width>=2.26&&width<4.52)
 }
 if(id===13)assert.ok(limit(station(id,.49))>5.9)
 else for(const u of [.15,.416,.704]){
  const half=limit(station(id,u))
  assert.ok(half>limit(station(id,.293))&&half*2<4.52)
 }
}
assert.ok(deckY(-11.6)>deckY(53)+4&&deckY(-11.6)>deckY(-76)+4)
let seen=0,last=false
for(let i=0;i<=1000;i++){
 const u=i/1000,v=actionTime(u),live=bridgeView(u)>.95
 if(!last&&live)seen++
 if(i)assert.ok(v>actionTime(u-.001))
 last=live
 if(Math.abs(v-fracture)<.009)assert.ok(live)
}
assert.equal(seen,3)
for(const atTime of [fracture-.00001,fracture,fracture+.00001,fracture+.01,fracture+.12]){
 for(const i of [-3,-2]){
  const drop=deckY(i*4.64)-blockDrop(atTime,i).height
  assert.equal(drop>0,atTime>fracture)
  assert.ok(Math.abs(drop-plunge(atTime))<.02*drop+1e-7)
 }
}
const speedAt=(id,u)=>{
 const c=spawn(0,station(id,u)-14)
 c.speed=11.12
 for(let i=0;i<180&&c.s<station(id,u);i++)tick([c],null,0,i*step)
 return c.speed
}
const tom=speedAt(4,.358)
for(const speed of [speedAt(28,.842),speedAt(29,.889)])assert.ok(Math.abs(tom-speed)<.85)
for(let mode=0;mode<4;mode++){
 const state=sampleField(fieldState(),1,mode)
 const before=state.riders.map(r=>r.s)
 sampleField(state,1.5,mode)
 for(const [i,r] of state.riders.entries()){
  if(r.live&&before[i]>=stages[27].start)assert.ok(r.s-before[i]>8&&r.s-before[i]<23&&r.speed>16)
 }
 for(let t=0;t<28;t+=.35){
  sampleField(state,t,mode)
  const speeds=state.riders.filter(r=>r.live).map(r=>r.speed)
  assert.ok(Math.max(...speeds)>29&&Math.min(...speeds)<.7*Math.max(...speeds))
  for(let s=27;s<333;s+=8){
   const cluster=state.riders.filter(r=>r.live&&Math.abs(r.s-stages[27].start-s)<15)
   assert.ok(cluster.length>=7&&cluster.some(r=>Math.abs(r.x)<3.75)&&cluster.some(r=>r.x>15)&&cluster.some(r=>r.x< -15))
  }
 }
}
// Holding the centre now meets a rider in every mode. The charge must
// leave usable gaps and a safe interval to steer after contact.
for(let mode=0;mode<4;mode++){
 const g=stages[27],driver=spawn(0,g.start),cars=[driver]
 let last=-10,n=0
 for(let t=0;t<36&&driver.s<g.start+g.len*.53;t+=step){
  tick(cars,{steer:0,gas:true},mode,t,g.start,g.end)
  if(driver.events!==n){
   assert.ok(driver.lastEvent.startsWith('horse')&&t-last>2.45)
   last=t;n=driver.events
  }
 }
 assert.ok(n>0&&driver.s>=g.start+g.len*.53)
}
const start=stages[27].start,gate=station(28,giantU)
const front=spawn(2,start),back=spawn(0,start),cars=[back,front]
stepField(cars,1,0)
front.s=gate+8;back.s=gate-74
stepField(cars,14,0)
assert.equal(front.battle,back.battle)
assert.equal(front.battle.fell,undefined)
assert.ok(!giantHit(0,0)&&giantHit(4.27,0)&&!giantHit(10,0))
front.s=gate+10
stepField(cars,14.1,0)
back.s=gate-23
stepField(cars,16,0)
assert.equal(back.battle.fell,14.1)
assert.equal(back.battle.down,1)
const detour=fieldLine(back,0)
assert.ok(giantHit(0,1)&&detour<0&&!giantHit(detour,1)&&Math.abs(detour)<limit(back.s))
front.lap=2;front.s=start
stepField(cars,20,0)
assert.notEqual(back.battle,front.battle)
assert.equal(front.battle.down,0)
const late=at(stages[32],.135)
let misses=0
for(let seed=1;seed<=128;seed++){
 const c={seed,id:1,skill:.61,lap:1}
 const lift=hesitation(c,late,0)
 assert.equal(lift,hesitation({...c},late,0))
 assert.equal(0,hesitation({...c,id:0},late,0))
 assert.ok(lift>=hesitation(c,late,3))
 if(lift>0)misses++
}
assert.ok(misses>12&&misses<70)
console.log('Merge, eight pinches, bridge timing, scene speeds, gallop, shared collapse, lap reset and rival variation passed')

// A blend along a chord through a hairpin can put the lens in the kart.
// Measure the full return arc at the centre line and on each racing line.
import {Vector3} from 'three'
import {compose} from '../src/director.js'
for(const edge of [-1,0,1]){
 let previous
 for(let n=0;n<=2000;n++){
  const f=at(stages[13],n/2000),x=limit(f.s)*edge
  const right=new Vector3(Math.cos(f.yaw),0,-Math.sin(f.yaw))
  const front=new Vector3(-Math.sin(f.yaw),0,-Math.cos(f.yaw))
  const kart=new Vector3(f.x,f.y,f.z).addScaledVector(right,x)
  const cam={position:kart.clone().addScaledVector(front,-9),fov:68}
  const target=kart.clone().addScaledVector(front,12)
  cam.position.y+=4.5;target.y+=2.3
  compose(cam,target,f,x,right,front)
  const v=kart.clone().sub(cam.position);v.y=0
  assert.ok(v.length()>8.99&&Number.isFinite(cam.fov+target.y))
  if(previous)assert.ok(v.angleTo(previous)<.132)
  previous=v
 }
}
