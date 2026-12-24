import assert from 'node:assert/strict'
import {frame,stages,at,windowed} from '../src/route.js'
import {tick,spawn,step} from '../src/race.js'
import {front,swept} from '../src/current.js'
import {direct} from '../src/director.js'
for(let s=80;s<=110;s++)assert.equal(direct(frame(s)).angle,0)
for(let i=0;i<9;i++){
 assert.ok(swept(.29,i).z-swept(.36,i).z>15)
 assert.ok(Math.abs(swept(.6,i).bank)>Math.PI)
 let old=-100
 for(let j=15;j<=65;j++){
  const rider=swept(j/100,i)
  assert.ok(rider.x>=old-.01)
  old=rider.x
  if(rider.visible&&j>49)assert.ok(Math.abs(rider.x)>9||(.62-j/100)*342-rider.z>8)
 }
 assert.ok(!swept(.64,i).visible)
}
for(let mode=0;mode<4;mode++){
 const p=spawn(0),fleet=[p,spawn(1,-4,3),spawn(2,-4,-3)],times=[]
 const end=stages[9].end
 let speed=0,crest=0,away=0,council=0,rescue=0,bank=0
 for(let t=0;t<230&&!p.done;t+=step){
  const {seg:{id},u}=frame(p.s)
  if(!times[id])times[id]=+t.toFixed(3)
  if(id===1&&p.s>850&&p.s<957){
   assert.ok(p.speed>=speed-.002)
   speed=p.speed
  }
  if(id===7&&u>.34&&u<.502)rescue+=step
  if(id===9){
   if(u>.32&&u<.536)crest+=step
   if(u>.35&&u<.57&&Array.from({length:9},(_,i)=>swept(u,i)).some(r=>r.roll>.02&&r.roll<.99&&r.visible))away+=step
  }
  if(id===10&&u>.368&&u<.51)council+=step
  tick(fleet,null,mode,t,0,end)
 }
 assert.ok(p.done&&p.rail===0&&p.launches===1)
 assert.ok(speed>26&&crest>=3&&away>=2&&council>=4&&rescue>=2)
 console.log(mode,times.slice(6),p.done.toFixed(2),{speed,crest,away,council,rescue})
}
