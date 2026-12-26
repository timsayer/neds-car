// T03, approved V5.2 mobile skin. Keep one copy of the geometry for both
// Rivendell figures. Detach the weapons before merging their draw calls.
import {AnimationMixer,Euler,Quaternion,SkinnedMesh} from 'three'
import {clone} from 'three/addons/utils/SkeletonUtils.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {ease,clamp} from './route.js'
import {recoil,bow} from './amon-hen.js'
import {plantFeet} from './feet.js'

export const captainKey='boromir-v52'
const templates=new WeakMap()
function template(source,armed){
 let pair=templates.get(source)
 if(!pair){pair=[];templates.set(source,pair)}
 if(pair[+armed])return pair[+armed]
 const root=clone(source),batches=new Map(),remove=[]
 root.traverse(m=>{
  if(!m.isSkinnedMesh)return
  remove.push(m)
  const part=m.geometry.userData.part
  if(!armed&&(part==='shield'||part==='sword'))return
  if(!batches.has(m.material))batches.set(m.material,[])
  batches.get(m.material).push(m.geometry)
 })
 // The GLB has a single identity-bind skin. Keep the meshes directly
 // under the actor so the course's boot contact sampler can find them.
 for(const m of remove)m.removeFromParent()
 for(const [material,parts] of batches){
  const geo=parts.length===1?parts[0]:mergeGeometries(parts)
  const mesh=new SkinnedMesh(geo,material)
  mesh.bind(remove[0].skeleton,remove[0].bindMatrix)
  mesh.frustumCulled=false
  mesh.castShadow=mesh.receiveShadow=true
  root.add(mesh)
 }
 pair[+armed]=root
 return root
}

export function boromir(c,u,x,act,scale,h,face,base){
 const armed=c.id===17,source=c.models[captainKey]
 const body=clone(template(source,armed)),p=base??c.site(u,x,h)
 const mixer=new AnimationMixer(body),bones={},rest=[]
 let skin
 // SkeletonUtils clones once per mesh. Reuse the palette within this figure.
 body.traverse(m=>{
  if(m.isBone){bones[m.name]=m;rest.push([m,m.quaternion.clone()])}
  if(m.isSkinnedMesh){skin??=m.skeleton;m.skeleton=skin}
 })
 const actions=new Map(source.animations.map(a=>[a.name,mixer.clipAction(a)]))
 p.add(body)
 body.scale.setScalar(scale*1.46/1.87)
 body.rotation.y=face??-Math.sign(x)*.6
 const joint=name=>bones[name==='Torso'?'Chest':name]??body
 const target=new Quaternion(),angles=new Euler()
 function bend(name,amount,x,y=0,z=0){
  const q=joint(name).quaternion
  target.setFromEuler(angles.set(x,y,z,'YXZ'))
  q.slerp(target,amount)
 }
 let current
 function seek(name,time,normalised=false,guard=0){
  // Restore unmodified rotations even when seeking the same frame twice.
  for(const [bone,q] of rest)bone.quaternion.copy(q)
  const a=actions.get(name),duration=a.getClip().duration
  if(current!==a){current?.stop();current=a;a.play()}
  a.time=normalised?clamp(time)*duration:time%duration
  a.setEffectiveWeight(1-guard)
  const block=actions.get('Shield guard')
  if(guard>0){
   block.play();block.time=.36*block.getClip().duration;block.setEffectiveWeight(guard)
  }else if(a!==block&&block.isRunning())block.stop()
  mixer.update(0)
  for(const [bone,q] of rest)q.copy(bone.quaternion)
  body.userData.boromirMotion=guard===1?'Shield guard':name
 }
 function sample(name,time,normalised=false){seek(name,time,normalised)}
 function council(t,height,rise,offer,step,turn){
  sample('Idle',t)
  const seated=1-rise
  bend('Spine',1,.04+.15*offer+.12*Math.sin(Math.PI*rise))
  bend('Head',1,.19*step-.17*rise,turn)
  for(const s of ['R','L']){
   bend('Thigh'+s,seated,-1.44,0,s==='R'?-.09:.09)
   bend('Shin'+s,seated,1.44)
   bend('Foot'+s,seated,0)
   bend('Fore'+s,seated,-1.12,0,s==='R'?.28:-.28)
  }
  bend('Tunic',seated,-1.19)
  body.position.y=seated*(height+.31-(bones.Pelvis.position.y-.01)*body.scale.y)
  const seatedHeight=body.position.y
  plantFeet({body,p})
  body.position.y=Math.max(body.position.y,seatedHeight)
 }
 // Take the authored strokes through the existing three contact marks.
 // Progress is absolute, so pause, reverse and a new lap never drift.
 const cuts=['Sweep','Rising cut','Overhead']
 const yaw=[-.42,.82,.01],contact=[.522,.519,.538]
 function defend(v,marks,fall){
  const i=v<(marks[0]+marks[1])/2?0:v<(marks[1]+marks[2])/2?1:2
  const phase=clamp(.5+(v-marks[i])/(marks[1]-marks[0]))
  const guard=1-ease(marks[0]-.053,marks[0]-.023,v)+ease(marks[2]+.019,marks[2]+.039,v)
  // Linger near contact, then return to the shared ready stance.
  const beat=phase+.078*Math.sin(2*Math.PI*phase)
  seek(cuts[i],beat+(contact[i]-.5)*Math.sin(Math.PI*beat)**2,true,guard)
  const facing=yaw[0]+(yaw[1]-yaw[0])*ease(marks[0]+.012,marks[1]-.013,v)
     +(yaw[2]-yaw[1])*ease(marks[1]+.012,marks[2]-.013,v)
  const impact=recoil(v),slump=bow(v)
  body.rotation.y=facing+(1.57-facing)*fall
  if(impact){
   bend('Chest',impact,-.28,-.12,.1)
   bend('Head',impact,-.36,-.08)
   bend('UpperR',impact,-.61,0,-.84)
  }
  if(fall){
   bend('ThighR',fall,-1.51);bend('ShinR',fall,1.63)
   bend('ThighL',fall,-.36);bend('ShinL',fall,1.92)
   bend('FootR',fall,-.12);bend('FootL',fall,-1.5)
   bend('Tunic',fall,-.84);bend('Hem',fall,.79-.62*slump)
   bend('Spine',fall,.19+.32*slump);bend('Chest',fall,.06+.21*slump,0,.16*slump)
   bend('Head',fall,.12+.53*slump,.16)
   bend('UpperL',fall,-.47+.16*slump,0,.34)
   bend('ForeL',fall,-.65)
   bend('UpperR',fall,-.33,0,-.44)
   bend('ForeR',fall,-.55)
   bend('HandR',fall,-1.35,-.38,-.14)
  }
 }
 sample(act==='run'?'Run':'Idle',0)
 return {p,body,act,hero:true,joint,sample,council,defend}
}
