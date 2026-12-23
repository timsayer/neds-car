// Gandalf by piquer, CC BY 4.0. Full attribution and modifications in the GLB.
import {clone} from 'three/addons/utils/SkeletonUtils.js'
import {staffLight} from './gandalf-light.js'
import {AnimationMixer} from 'three'

// The generic actor compiler flattens colour-only props. Keep this skin and
// atlas intact, sharing GPU resources between independent animated instances.
export function gandalf(source){
 const body=clone(source),mixer=new AnimationMixer(body)
 body.traverse(mesh=>{
  if(!mesh.isSkinnedMesh)return
  mesh.castShadow=mesh.receiveShadow=mesh.name!=='Staff_light'
  if(!mesh.geometry.boundingSphere)mesh.geometry.computeBoundingSphere()
  mesh.boundingSphere=mesh.geometry.boundingSphere.clone()
  mesh.boundingSphere.radius+=2.2
 })
 let shine
 const snapshot=[]
 body.traverse(node=>{if(node.isBone)snapshot.push([node,node.quaternion.clone()])})
 const actions=new Map(source.animations.map(c=>[c.name,mixer.clipAction(c)]))
 let current
 // Evaluate at an absolute time so a race restart or seek is deterministic.
 function sample(clip,seconds,normalised=false,clock=seconds){
  // Scene-specific head turns are additive. Start from the previous animation
  // pose when two adjacent samples are identical, including at a restart.
  if(current)for(const [node,rotation] of snapshot)node.quaternion.copy(rotation)
  const action=actions.get(clip)
  if(current!==action){current?.stop();action.play();current=action}
  const length=action.getClip().duration
  action.time=(normalised?seconds*length:seconds)%length
  mixer.update(0)
  for(const [node,rotation] of snapshot)rotation.copy(node.quaternion)
  const active=clip==='StaffRaise'||clip==='Bridge'
  if(active&&!shine)shine=staffLight(body)
  shine?.(clock,action.time/length,active)
  body.userData.gandalfMotion=clip
 }
 return {body,sample}
}
