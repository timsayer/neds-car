import assert from 'node:assert/strict'
import {frame,at,stages,quake} from '../src/route.js'
import {tick,step,grid} from '../src/race.js'
const mount=stages[32],rescue=stages[33]
assert.ok(mount.side===-1&&mount.len>600)
const rim=at(mount,.724),centre=mount.centre
const radius=f=>Math.hypot(f.x-centre.x,f.z-centre.z)
assert.ok(radius(at(mount,.25))>radius(rim)+16)
assert.ok(radius(at(mount,.724,-11))>=17)
assert.ok(radius(at(mount,.724,-21))<10)
for(let u of [.1,.31,.52,.68,.72,.81,.93]){
 const lane=at(mount,u),cross=at(mount,u,6).y-at(mount,u,-6).y
 assert.ok(Math.abs(cross-12*Math.tan(lane.bank))<.0001)
}
assert.ok(at(mount,.31).bank>.4&&rim.bank===0)
assert.equal(quake(at(mount,.72)),0)
assert.equal(quake(at(mount,.78)),1)
assert.equal(quake(at(mount,.999)),quake(at(rescue,0)))
assert.equal(quake(at(rescue,.65)),0)
for(let mode=0;mode<4;mode++){
 const cars=grid(mount.start,8)
 let t=0,drop=0
 while(!cars[0].done&&t<45){
  const f=frame(cars[0].s)
  if(f.seg.id===33&&f.u>=.696&&f.u<.723)drop+=step
  tick(cars,null,mode,t,mount.start,rescue.end)
  t+=step
 }
 assert.ok(cars[0].done&&drop>.84)
 console.log('Eight rivals, level',mode,'ring descent',drop.toFixed(2),'s')
}
