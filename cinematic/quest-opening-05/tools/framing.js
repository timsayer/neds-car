// Check the two extreme lanes as well as the race line in the chase view.
// This samples projected positions. Rendered frames check for foreground occlusion.
import assert from 'node:assert/strict'
import * as T from 'three'
import {compose} from '../src/director.js'
import {at,stages} from '../src/route.js'
const vec=p=>new T.Vector3(p.x,p.y,p.z)
for(const [id,a,b,subjects] of [
 [7,.354,.474,[[.491,13.61,2.3],[.491,16.7,3.6]]],
 [8,.353,.404,[[.415,-17.1,7.9],[.462,-21,9.4],[.51,-17.8,8.7]]],
 [10,.37,.509,[[.514,-19.85,3],[.524,-20.6,4.6]]]
]){
 const g=stages[id-1],camera=new T.PerspectiveCamera(67,1.72,.13,272)
 let high=0,low=0
 for(const x of [-5.9,0,5.9])for(let u=a;u<=b;u+=.001){
  const f=at(g,u),c=Math.cos(f.yaw),s=Math.sin(f.yaw)
  const side=new T.Vector3(c,0,-s),forward=new T.Vector3(-s,0,-c)
  const target=vec(at(g,u+13/g.len,x*.77,2.31))
  camera.position.copy(vec(at(g,u-10.61/g.len,x*.84,5.62)))
  compose(camera,target,f,x,side,forward)
  camera.lookAt(target);camera.updateMatrixWorld();camera.updateProjectionMatrix()
  for(const args of subjects){
   const p=vec(at(g,...args)).project(camera)
   high=Math.max(high,Math.abs(p.x),Math.abs(p.y))
  }
  const driver=vec(at(g,u,x,1.17)).project(camera)
  low=Math.max(low,Math.abs(driver.y))
 }
 console.log('Stage',id,'worst projected offsets',high,low)
 assert.ok(high<.92 && low<.97)
}
