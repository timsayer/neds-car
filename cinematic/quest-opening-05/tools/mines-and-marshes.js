import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {releases,stagesFor} from '../src/cast-library.js'
import {actionTime} from '../src/action-time.js'
import {duel,moment} from '../src/duel.js'
import {split,fracture,staffPose,plunge} from '../src/span.js'
import {setback} from '../src/course-cues.js'
import {blink} from '../src/marsh-motion.js'
import {stages} from '../src/route.js'
import {stageHazards,detect,recoverIncident} from '../src/hazards.js'
import {step,spawn} from '../src/race.js'
import {hammerTime} from '../src/quarry.js'

const [asset,count]=releases.t35
const data=gunzipSync(readFileSync(new URL('../public/actors/'+asset+'.glb.gz',import.meta.url)))
const glb=JSON.parse(data.subarray(20,20+data.readUInt32LE(12)))
assert.equal(glb.animations.length,count)
assert.equal(glb.animations[5].name,'Overhead hammer strike')
assert.ok(stagesFor.t35.includes(13))
assert.ok(Math.abs(hammerTime(.632)-.55)<1e-5)
const lash=moment('Thunderfall','crack')
assert.ok(lash<split&&split<fracture&&fracture<moment('Snare','crack'))
assert.equal(duel(fracture).name,'Stomp')
assert.equal(fracture,moment('Stomp','plant'))
assert.ok(staffPose(split)>.999&&staffPose(split-.016)<.5)
assert.ok(actionTime(.694)<=split&&actionTime(.73)<fracture)
for(const u of [lash,split,fracture])assert.equal(plunge(u),0)
assert.ok(plunge(fracture+.014)>0)

function hold(c,mode,s,side,key,duration){
 Object.assign(c,{x:side*5.95,s,speed:19,grace:0})
 assert.equal(detect(c,key==='web'?31:23,mode)?.key,key)
 assert.equal(c.incident.sign,side)
 for(let j=1;j<=Math.round(duration/step);j++){
  recoverIncident(c,{steer:1,gas:true},mode,[c],step,0)
  assert.equal(c.s,s)
  if(j<Math.round(duration/step)){
   assert.equal(c.speed,0)
   assert.ok(c.incident)
   const back=key==='bog'&&j>=300
   assert.equal(c.x,back?0:side*5.95)
   if(key==='bog'){
    assert.equal(!!c.incident.respawned,back)
    const p=setback(c,false)
    if(j===60)assert.ok(p.y< -2.7&&p.x*side>10)
    if(j===295)assert.ok(p.y< -11)
    if(back){
     assert.equal(p.y,0)
     assert.equal(c.prevX,0)
     if([307,337].includes(j))assert.ok(!blink(c.incident))
     if([322,352].includes(j))assert.ok(blink(c.incident))
    }
   }
  }
 }
 assert.equal(c.incident,null)
 assert.ok(c.speed>0)
}
const webs=stageHazards(31)
assert.equal(webs.length,6)
for(let mode=0;mode<4;mode++){
 for(const [j,h] of webs.entries()){
  const s=(h.from+h.to)/2
  assert.equal(h.side,j%2?1:-1)
  assert.equal(detect(spawn(0,s,-5*h.side),31,mode),undefined)
  const c=spawn(0,s)
  hold(c,mode,s,h.side,'web',1.5)
  c.grace=0
  assert.equal(detect(c,31,mode),undefined)
  assert.equal(c.resets,0)
 }
 const g=stages[22]
 for(const k of [-1,1]){
  const c=spawn(0,g.start)
  for(const u of [.001,.33,.66,.999]){
   hold(c,mode,g.start+g.len*u,k,'bog',3)
   assert.equal(c.x,0)
  }
  assert.equal(c.resets,4)
  assert.ok(Math.abs(c.lost-12)<1e-6)
 }
}
console.log('T35, staff contact, footfall, 24 web catches and 32 marsh respawns passed')
