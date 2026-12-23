import assert from 'node:assert/strict'
import {flight} from '../src/flight.js'
import * as T from 'three'
const cam=new T.PerspectiveCamera(70,2,.1,300)
cam.position.set(224,13,-107)
cam.rotation.set(.27,-1.26,.2)
let worst=1
for(let i=0;i<999;i++){
 const pose=flight(i/1000,cam),next=flight((i+1)/1000,cam)
 const vel=next.base.sub(pose.base).normalize()
 worst=Math.min(worst,vel.dot(pose.dir))
 assert.ok(Math.abs(pose.dir.dot(pose.right))<1e-5)
}
const {base,dir}=flight(1,cam),nose=base.addScaledVector(dir,4).multiplyScalar(2)
assert.ok(nose.sub(cam.position).normalize().dot(cam.getWorldDirection(new T.Vector3()))>.999)
assert.ok(worst>.985)
console.log('Minimum forward alignment over 999 flight intervals',worst)
