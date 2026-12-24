import * as T from 'three'
import {rig} from './approved.js'
import {group,rod,ball,cone,box,merge,ring,glow,halo} from './kit.js'
import {lock,form} from './sculpt.js'
import {ease,at,windowed,PI} from './route.js'
const {sin,cos,abs}=Math
const parts={'axe-v2':[21],'bow-v1':[21],'shield-v1':[20,28],'regent-iron':[28],strider:[6,7,10,11,17,25,26,27,29,32,35],scout:[18,23,24,25,30,31,33],elderwood:[19,22],darklord:[32],river:[30],court:[35]}
// Stream each sculpture once, before its first appearance. No extra fetch on
// the opening grid. The old figures cover an unavailable optional file.
export function workshops(loader,models){
 const loads=new Map()
 return (id,end)=>{
  const jobs=[]
  for(const [key,ids] of Object.entries(parts)){
   if(!ids.some(x=>x>=id&&x<=end))continue
   if(!loads.has(key))loads.set(key,rig(loader,key,0).then(asset=>{
    models[key]=asset.scene
   }).catch(err=>{console.warn('Using reserve cast for',key,err);loads.delete(key)}))
   jobs.push(loads.get(key))
  }
  return Promise.all(jobs)
 }
}
const skins=new WeakMap()
// Bone pivots are in normalised bind space. Use two joint weights through
// each bend, with explicit regions for the mace, forward sleeve and beard.
function skeleton(source,def,bind){
 const root=group(),bones=[],joints={}
 for(const [name,parent,x,y,z] of def){
  const joint=new T.Bone()
  joint.name=name;joints[name]=joint;bones.push(joint)
  const base=parent?joints[parent]:root
  joint.position.set(x,y,z).sub(base.getWorldPosition(new T.Vector3()))
  base.add(joint)
 }
 root.updateMatrixWorld(true)
 const skeleton=new T.Skeleton(bones)
 const slots=Object.fromEntries(bones.map((b,i)=>[b.name,i]))
 let part=0
 source.traverse(o=>{
  if(!o.isMesh)return
  if(!skins.has(o.geometry)){
   const geom=o.geometry.clone(),v=geom.attributes.position
   const ix=new Uint16Array(v.count*4),w=new Float32Array(v.count*4)
   for(let i=0;i<v.count;i++){
    const [a,b=a,f=0]=bind(v.getX(i),v.getY(i),v.getZ(i),part)
    ix[4*i]=slots[a];ix[4*i+1]=slots[b];w[4*i]=1-f;w[4*i+1]=f
   }
   geom.setAttribute('skinIndex',new T.BufferAttribute(ix,4))
   geom.setAttribute('skinWeight',new T.BufferAttribute(w,4))
   skins.set(o.geometry,geom)
  }
  const m=new T.SkinnedMesh(skins.get(o.geometry),o.material)
  m.bind(skeleton,new T.Matrix4());m.frustumCulled=false;m.castShadow=m.receiveShadow=true
  root.add(m);part++
 })
 root.userData.workshop=source.userData.workshop
 return {root,joints}
}
export function ranger(c,u,x,act,scale,h,face,base){
 const def=[['Pelvis',null,0,0,0],['Torso','Pelvis',0,.476,0],['Head','Torso',0,.839,.005]]
 for(const k of [-1,1]){
  const s=k<0?'R':'L'
  def.push(['UpperArm'+s,'Torso',.107*k,.785,0],['Forearm'+s,'UpperArm'+s,.237*k,.682,0],['Hand'+s,'Forearm'+s,.344*k,.566,0],['Thigh'+s,'Pelvis',.068*k,.463,0],['Shin'+s,'Thigh'+s,.083*k,.249,.009])
 }
 const {root:body,joints}=skeleton(c.models.strider,def,(x,y,z,i)=>{
  const s=x<0?'R':'L',r=abs(x)
  if(i===0||i===5)return ['Torso','Head',ease(.819,.861,y)]
  if(y<.482){
   if(y<.285)return ['Shin'+s,'Thigh'+s,ease(.221,.285,y)]
   return ['Thigh'+s,'Pelvis',ease(.393,.482,y)]
  }
  if(y>.494&&r>.098&&i!==1){
   if(r>.31)return ['Forearm'+s,'Hand'+s,ease(.312,.358,r)]
   if(r>.177)return ['UpperArm'+s,'Forearm'+s,ease(.197,.252,r)]
   return ['Torso','UpperArm'+s,ease(.096,.159,r)]
  }
  return ['Torso']
 })
 const p=base||c.site(u,x,h);p.add(body)
 body.scale.setScalar(scale*(c.id===35?1.52:1.46));body.rotation.y=face??-Math.sign(x)*.6
 const grip=group(joints.HandR),joint=n=>joints[n]||body
 function pose(n,a,b=0,d=0){
  if(!joints[n])return
  const hand=n.endsWith('R')?1:-1
  joints[n].rotation.set(a,b,d+(n.startsWith('UpperArm')?.65*hand:0),'YXZ')
 }
 const fig={p,body,act,grip,joint,pose,hero:true}
 c.anim.push((v,t)=>{
  if(!base)p.visible=abs(v-u)*c.g.len<113
  const run=fig.act==='run',wave=fig.act==='wave'
  pose('Head',.075*sin(t*2.1),.22*cos(t*1.66));pose('Torso',run?.151:fig.act==='kneel'?.48:.023*sin(t*2.7))
  for(const s of ['R','L']){
   const k=s==='R'?1:-1,leg=run?k*sin(t*7.61):0
   pose('UpperArm'+s,.52*leg-.151-(wave&&k>0?1.83:0),0,-k*(wave&&k>0?.55:.14))
   pose('Forearm'+s,run?-.86:-.38,0,.11*k)
   pose('Thigh'+s,-.61*leg);pose('Shin'+s,run?.74*Math.max(0,k*cos(t*7.61)):0)
  }
  body.position.y=run?.18*abs(sin(t*7.61)):0
 })
 return fig
}
export function blade(hand){
 const p=group(hand)
 rod(p,0x67452e,[0,-.109,0],[0,.09,0],.017)
 ball(p,0xeeb863,0,-.118,0,.029,.031,.027)
 box(p,0xeaba67,0,.094,0,.244,.026,.036)
 cone(p,0xd5edff,0,.405,0,.039,.007,.608,5)
 merge(p);return p
}
export function guideFace(c,head){
 const o=c.models.scout.clone(true);head.add(o)
 o.scale.setScalar(.437);o.position.set(0,-.095,-.073)
 const mesh=o.children.find(x=>x.isMesh)||o.getObjectByProperty('isMesh',true)
 // A local eyelid morph keeps the sculpt's eyes in their original sockets.
 const geo=mesh.geometry
 if(!geo.morphAttributes.position){
  const a=geo.attributes.position,b=a.clone()
  for(let i=0;i<a.count;i++){
   const x=abs(a.getX(i)),y=a.getY(i),z=a.getZ(i)
   const w=ease(.112,.066,abs(x-.15))*ease(.095,.042,abs(y-.624))*ease(.234,.32,z)
   b.setY(i,y+(.624-y)*w*.96)
  }
  geo.morphAttributes.position=[b]
 }
 mesh.updateMorphTargets()
 mesh.material.emissiveMap=mesh.material.map;mesh.material.emissive.setHex(0x545250)
 c.anim.push((v,t)=>{mesh.morphTargetInfluences[0]=windowed(t%3.7,1.65,1.68,.079)})
}
export function ancient(c,u,x,scale){
 const forest=c.id===19,k=Math.sign(x)
 const def=[['Roots',null,0,0,0],['Trunk','Roots',0,.45,0],['Crown','Trunk',-.049,.694,.073],['Reach','Trunk',-.132,.688,0],['Elbow','Reach',-.195,.44,.064],['Bough','Trunk',.112,.726,.025]]
 const {root,joints:j}=skeleton(c.models.elderwood,def,(x,y,z)=>{
  if(x<-.127&&y>.287&&y<.79)return ['Trunk','Reach',ease(.127,.207,-x)*ease(.287,.434,y)*ease(.78,.671,y)]
  if(x>.109&&y>.519&&y<.79)return ['Trunk','Bough',ease(.1,.18,x)*ease(.79,.71,y)]
  if(y>.673)return ['Trunk','Crown',ease(.673,.803,y)]
  return ['Roots','Trunk',ease(.29,.602,y)]
 })
 const p=c.site(u,x,-.49);p.add(root);root.scale.setScalar(scale*13.3)
 if(forest&&u<.34){
  const rim=new T.PointLight(0xffdb87,84,21,1.46)
  c.site(u-.019,x*.636,11.51).add(rim)
 }
 const ground=c.set(u,x)
 ball(ground,forest?0x586031:0x594237,0,-3.8,0,7.51,3.57,6.428,12)
 for(let i=0;i<15;i++){
  const a=i*2.4
  ball(ground,i%3?0x626045:0x474e28,4.44*sin(a),-.829-.41*cos(i),4.6*cos(a),1.21,.81,1.51,7)
 }
 const leaves=group(j.Crown),r=c.rand
 // Forked branches with hanging lichen and clusters of small tapered leaves.
 for(const s of [-1,1])for(let i=0;i<6;i++){
  const a=i*1.76+s,dx=s*(.168+.032*i),y=.171+.16*sin(a)*sin(a),dz=.196*cos(a)-.078
  lock(leaves,0x583e2b,[[.058*s,.097,-.08,.035],[dx*.74,y*.64,dz*.51,.017],[dx,y,dz,.009],[dx+.036*s,y+.052,dz+.028,.001]])
  for(let n=0;n<16;n++){
   const b=n*2.4,x1=dx+.083*sin(b),y1=y+.05*cos(5*b)
   ball(leaves,[0x47572b,0x7e872c,0x456437,0x909345][n%4],x1,y1,dz+.056*cos(b),.027,.011,.046,5).rotation.set(.63*sin(b),b,b*.42)
  }
  for(let n=0;n<4;n++){
   const l=dx+.014*n
   lock(leaves,n%2?0x776d38:0x626537,[[l,y,dz,.009],[l-.017,y-.064,dz,.006],[l+.013,y-r(.097,.241),dz+.02,.001]],4)
  }
 }
 merge(leaves)
 const boulder=group(j.Elbow,-.01,-.15,.063)
 ball(boulder,0x70635a,0,0,0,.113,.098,.092,7)
 const shot=c.site(u,x),rock=ball(shot,0x716459,0,0,0,1.61,1.49,1.55,7)
 const start=at(c.g,u,x+k*2.46,8.47),end=forest?start:{...c.g.centre,y:c.g.centre.y+29+6*sin(u*15)}
 c.anim.push((v,t)=>{
  const near=(v-u)*c.g.len
  p.visible=near> -100&&near<17
  const raise=ease(-102,-48,near),release=ease(-49,-21,near),lift=raise-release,turn=ease(-71,-13,near)
  p.rotation.y=at(c.g,u).yaw-k*(.49+.66*turn)
  j.Crown.rotation.set(.11+.25*turn+.026*sin(1.4*t),-.22*k+.31*sin(t*.94),.032*sin(t))
  j.Trunk.rotation.x=.032*sin(1.6*t)+(forest?.105*turn:.22-.36*raise+.46*release)
  j.Reach.rotation.x=forest?-.38*raise:-1.13*lift+.44*release
  j.Elbow.rotation.x=(forest?-.42*raise:-1.14*lift)+.087*sin(2*t)
  j.Bough.rotation.z=.099*sin(1.5*t)+.18*lift
  boulder.visible=!forest&&near< -48
  if(!forest&&near< -48){
   boulder.updateWorldMatrix(true,false)
   const e=boulder.matrixWorld.elements
   start.x=e[12];start.y=e[13];start.z=e[14]
  }
  shot.visible=!forest&&near>=-48&&near< -17
  if(shot.visible){
   const q=ease(-48,-17,near)
   shot.position.set(start.x+(end.x-start.x)*q,start.y+(end.y-start.y)*q+10.41*sin(q*PI),start.z+(end.z-start.z)*q)
   rock.rotation.x=q*6
  }
 })
 return p
}
export function armour(c,p){
 const {root,joints:j}=skeleton(c.models.darklord,[['Core',null,0,0,0],['Neck','Core',0,.73,0],['Shoulder','Core',-.112,.666,-.053],['Elbow','Shoulder',-.192,.551,-.116],['Grip','Elbow',-.207,.436,-.052]],(x,y,z,i)=>{
  // The mantle and weapon share a draw call. Weight the weapon rigidly
  // along its oblique shaft, leaving the hanging cloth with the torso.
  if(!i)return x<-.15&&Math.abs(y-(.423-.25*z))<.056?['Grip']:['Core']
  if(x<-.108&&y>.35&&y<.728){
   if(y<.492)return ['Grip','Elbow',ease(.45,.492,y)]
   if(y<.608)return ['Elbow','Shoulder',ease(.514,.591,y)]
   return ['Core','Shoulder',ease(.108,.156,-x)]
  }
  return ['Core','Neck',ease(.72,.79,y)]
 })
 p.add(root);root.scale.setScalar(10)
 return j
}
