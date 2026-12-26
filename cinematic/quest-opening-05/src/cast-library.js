// Exact mobile exports. Stages share immutable geometry, never an animation clock.
// Last field is the number of clips verified before instantiation.
import {AnimationMixer,Group,Vector3,Quaternion,Euler,Matrix4} from 'three'
import {clone} from 'three/addons/utils/SkeletonUtils.js'
import {ease,clamp} from './route.js'

export const releases={
 t01:['t01-c018b736', 5],
 t02:['t02-2c1b3a41', 4],
 t04:['t04-488945ef', 9],
 t06:['t06-b5738a05', 7],
 t07:['t07-1661d321', 12],
 t08road:['t08road-9c2c81ac', 19],
 t08bree:['t08bree-1247a43e', 19],
 t08armour:['t08armour-545ab7e5', 19],
 t08coronation:['t08coronation-60b47a07', 19],
 t09travel:['t09travel-f2da0eda', 4],
 t09cavalry:['t09cavalry-689581d6', 4],
 t10travel:['t10travel-96da449f', 3],
 t10guard:['t10guard-0ba05ec5', 3],
 t13frail:['t13frail-11a6dc55', 3],
 t13restored:['t13restored-a2b2fe0e', 4],
 t14:['t14-9eaa2b19', 5],
 t15:['t15-8892750c', 3],
 t16:['t16-45761b35', 3],
 t17:['t17-f551647c', 5],
 t18:['t18-6e86bd58', 7],
 t19:['t19-87287d9f', 3],
 t20:['t20-25fd41f8',7],
 t14duel:['t14duel-9bd0a70f',1],
 t21:['t21-d9909da6', 6],
 t22:['t22-4b9674e1', 4],
 t23host:['t23host-bc0f5b17', 3],
 t23traveller:['t23traveller-119545bf', 3],
 t25:['t25-2692101e', 1],
 t26:['t26-3d6dee8c', 4],
 t27:['t27-11decf68', 2],
 t28:['t28-0e9e7866', 3],
 t29:['t29-647b3c0b', 5],
 t30minas:['t30minas-b2f45317', 2],
 t30rivendell:['t30rivendell-fc17a704', 2],
 t31:['t31-6eef8113', 3],
 t32:['t32-6a5b7766', 8],
 t33:['t33-24220a87', 7],
 t35:['t35-e8de2df1', 6],
 t34:['t34-a982db44', 4],
 g01:['g01-2f18b16a', 8],
 g02:['g02-3dd3f542', 8],
 g03:['g03-ef2b33e2', 8],
 g04:['g04-057a5e3d', 8],
 g05:['g05-d0a93f62', 8],
 g06:['g06-619dafd9', 8],
 g07:['g07-fa800f92', 8],
 g08:['g08-7c75d73e', 8],
 g09:['g09-8e082c6f', 8],
 g10:['g10-6c9829cf', 8],
}
const trail=[1,2,3,5,6,7,8,9,10,11,12,13,14,15,16,17]
export const stagesFor={
 t01:[...trail,18,23,24,25,30,31,32,33,34,35,37,38],
 t02:[...trail,18,23,24,25,30,31,32,33,34,35,37,38,39],
 t04:[18,23,24,25,30,31,33],t06:[10,11,13,21,35],t07:[10,11,13,21,35],
 t08road:[7,10,11,17],t08armour:[21,26,32],t08bree:[6],t08coronation:[35],
 t09travel:[...trail,19,37,38,39],t09cavalry:[28,35],
 t10travel:[...trail,19,37,38,39],t10guard:[29,35],
 t13frail:[20],t13restored:[20,28],t14:[20,28],t15:[20,21,28],
 t16:[20],t17:[22,37],t18:[25,27,29],t19:[29],
 t14duel:[28],t20:[28],t21:[31],t22:[32],t23host:[1],t23traveller:[38],
 t25:[4,39],t26:[6],t27:[8,9],t28:[10,36],t29:[15,38],t30minas:[35],
 t30rivendell:[36],t31:[26],t32:[3],t33:[5],t34:[12],t35:[13]
}
for(const id of Object.keys(releases))if(id.startsWith('g'))stagesFor[id]=[13,14]

// Metres to the crown, excluding extended equipment. Height of each export
// in its native space. The road and the Council use the same local ratios.
const proportions={
 t01:[1.2,1.358],t02:[1.21,1.438],t04:[.91,.818],t06:[1.87,1.852],
 t07:[1.3,1.389],t08:[1.89,1.014],t09:[1.19,1.103],t10:[1.18,1.165],
 t13:[1.81,1.77],t14:[1.7,1.79],t15:[1.87,1.7],t16:[1.74,1.736],
 t17:[1.9,1.85],t18:[1.84,1.811],t19:[1.79,1.854],t23:[1.17,1.221],
 t25:[1.73,1.645],t26:[1.76,1.736],t27:[1.88,1.92],t28:[1.88,1.89],
 t29:[1.84,1.816],t30:[1.8,1.766],t31:[1.92,1.92]
}
function keyFor(id,who,act){
 // These older names double as templates for dancers, children and crowds.
 if((id===1||id>=38)&&['young-traveller','gardener','fiddler','lantern-keeper'].includes(who))return
 if(id===39&&['music','keeper'].includes(who))return
 if(who==='grima'&&id===29)return 't19'
 if(who==='captain'&&[25,27,29].includes(id))return 't18'
 if(who==='lady')return ({15:'t29',35:'t30minas',36:'t30rivendell',38:'t29'})[id]
 if(who==='aragorn')return id===6?'t08bree':id===35?'t08coronation':[21,26,32].includes(id)?'t08armour':'t08road'
 if(who==='host')return id===38?'t23traveller':'t23host'
 if(who==='theoden')return id===20?'t13frail':'t13restored'
 if(who==='keeper'||who==='lantern-keeper')return [35,28].includes(id)?'t09cavalry':'t09travel'
 if(who==='music'||who==='fiddler')return [29,35].includes(id)?'t10guard':'t10travel'
 return {restored:'t13restored',bearer:'t01','young-traveller':'t01',friend:'t02',gardener:'t02',guide:'t04',
  legolas:'t06',gimli:'t07',eowyn:'t14',eomer:'t15',grima:'t16',watcher:'t17',
  butterbur:'t26',elder:'t28',oathkeeper:'t31',horseman:'t27'}[who]
}
const clean=s=>s.replace(/^(normal|departure)_/,'').replace(/[_. ]/g,'').toLowerCase()
function aliases(n){
 const s=n.slice(-1).toLowerCase(),stem=n.slice(0,-1).toLowerCase()
 return [clean(n),...(n==='Torso'?['chest','thorax','spine','spine02']:[]),
  s+stem,...({upperarm:['upper','arm','upperarm01'],forearm:['fore','lowerarm01'],
  thigh:['leg','upperleg01'],shin:['lowerleg01'],hand:['wrist']})[stem]?.map(a=>a+s)??[]]
}
// Clip time comes from the race clock or a chapter cue. Pausing, seeking
// backwards and replaying a lap therefore give the same pose.
export function performer(source,parent,size=1){
 const body=clone(source),mix=new AnimationMixer(body),bones={},rest=new Map(),actions=[]
 const common=new Map()
 parent.add(body);body.scale.setScalar(size)
 body.traverse(o=>{
  if(o.isMesh){
   o.frustumCulled=false;o.receiveShadow=true
   if(o.isSkinnedMesh){
    const root=o.skeleton.bones[0]
    if(root&&common.has(root)&&o.skeleton.bones.every((b,i)=>b===common.get(root).bones[i]))o.skeleton=common.get(root)
    else common.set(root,o.skeleton)
   }
  }
  if(o.name)bones[clean(o.name)]=o
  if(o.isBone)rest.set(o,o.quaternion.clone())
 })
 const found={}
 function bone(n){if(!(n in found))found[n]=aliases(n).map(k=>bones[k]).find(Boolean);return found[n]}
 let current
 function play(index,time,normal=false){
  const clip=source.animations[index]||source.animations[0]
  if(!clip)return
  const a=actions[index]??=mix.clipAction(clip)
  if(current!==a){current?.stop();current=a;a.play();body.userData.motion=clip.name}
  a.time=normal?Math.min(.99999,clamp(time))*clip.duration:(time%clip.duration+clip.duration)%clip.duration
  mix.update(0)
 }
 const e=new Euler(),q=new Quaternion()
 function pose(n,x,y=0,z=0,w=1){
  const b=bone(n),base=rest.get(b)
  if(!base)return
  q.setFromEuler(e.set(x,y,z,'YXZ')).premultiply(base)
  b.quaternion.slerp(q,w)
 }
 return {body,play,bone,pose}
}
// Attach riders to the moving saddle frame. Their feet must not be
// grounded independently of the horse.
export function mounted(c,r,key){
 const rescue=key==='t27',scale=rescue?1.25:1.27
 const a=performer(c.models[key],r.body,scale)
 a.body.position.set(0,1.67-(rescue?.995:key==='t13restored'?.93:.91)*scale,-.17)
 c.anim.push((u,t)=>{
  if(rescue)a.play(c.id===9?1:0,t)
  else if(key==='t13restored')a.play(3,t)
  else a.play(c.id===28?u>.44&&u<.61?2:1:u>.875&&u<.94?2:1,t)
 })
 return a
}

// Cache extreme points on each sole. Use all skin weights and the actual
// parent platform frame (which may itself be tilted or riding on a boat).
const soles=new WeakMap(),point=new Vector3(),local=new Matrix4(),toParent=new Matrix4()
function footSamples(node){
 const geo=node.geometry
 if(soles.has(geo))return soles.get(geo)
 const {skinIndex:indices,position:pos}=geo.attributes
 const points=new Set(),groups=new Map()
 const limbs=node.skeleton.bones.map(o=>/foot|toe|shin|lowerleg|ankle/i.test(o.name))
 for(let i=0;i<pos.count;i++){
  const b=indices.getX(i)
  if(!limbs[b])continue
  const list=groups.get(b)??[]
  if(!list.length)groups.set(b,list)
  list.push(i)
 }
 for(const list of groups.values())for(const pitch of [-2,-.58,0,.58,2])for(const roll of [-.22,.22]){
  let low=Infinity,idx
  for(const i of list){
   const y=pos.getY(i)+pitch*pos.getZ(i)+roll*pos.getX(i)
   if(y<low){low=y;idx=i}
  }
  points.add(idx)
 }
 soles.set(geo,[...points]);return soles.get(geo)
}
export function plant(body,hop=0){
 const p=body.parent
 body.position.y=0
 // SkinnedMesh updates its inverse bind matrix in updateMatrixWorld.
 p.updateWorldMatrix(true,false);p.updateMatrixWorld(true)
 toParent.copy(p.matrixWorld).invert()
 let low=Infinity
 body.traverse(o=>{
  if(!o.isSkinnedMesh)return
  local.multiplyMatrices(toParent,o.matrixWorld)
  for(const i of footSamples(o))low=Math.min(low,o.getVertexPosition(i,point).applyMatrix4(local).y)
 })
 body.position.y=hop-(isFinite(low)?low:0)
}
export function libraryPerson(c,who,u,x,act,scale,h,face,base){
 const id=c.id,key=keyFor(id,who,act)
 if(!key||!c.models[key]||!stagesFor[key].includes(id))return
 const code=key.slice(0,3),[height,native]=proportions[code]
 const p=base??c.site(u,x,h),unit=id===10?3.02:id===38&&base?1.77:id===17?3.48:2.8
 const size=height/native*unit
 const {body,bone,play,pose}=performer(id===10&&code==='t01'&&act==='run'?c.models.departure:c.models[key],p,size)
 body.rotation.y=face??-Math.sign(x)*.57
 body.userData.cast=key;body.userData.heightMetres=height
 const joint=n=>bone(n)??body
 const grip=new Group();joint('HandR').add(grip)
 const clips=c.models[key].animations
 const idle=Math.max(0,clips.findIndex(a=>/idle|breathe/i.test(a.name)))
 const choose=(pattern,fallback=idle)=>{const i=clips.findIndex(a=>pattern.test(a.name));return i<0?fallback:i}
 const run=choose(/\brun\b|brisk travel/i),walk=choose(/walk|march|step/i),wave=choose(/wave|greet|gesture|signal|command|counsel/i)
 const phase=(u*13.91+Math.abs(x)*.137)%2
 const lifted=code==='t04'||code==='t19'||code==='t27'||code==='t31'
 const role={p,body,pose,act,grip,joint,play,hero:true,tailored:true,custom:true,key,
  sample(name,t,normal=false){play(name==='Run'?run:name==='Walk'?walk:idle,t,normal)}}
 // The hall shares the mounted costume. Reorient each femur and shin
 // from the saddle to a standing stance while preserving the ankle frame.
 const stance=[]
 if(code==='t15'&&id===20){
  for(const side of ['L','R']){
   const thigh=joint('Thigh'+side),shin=joint('Shin'+side),foot=joint('Foot'+side)
   const ankle=thigh.quaternion.clone().multiply(shin.quaternion).multiply(foot.quaternion)
   const axis=new Vector3(0,1,0),spread=side==='L'?-.08:.08
   const aim=new Vector3(spread,-1,.08).normalize()
   const upper=new Quaternion().setFromUnitVectors(axis.clone().applyQuaternion(thigh.quaternion),aim).multiply(thigh.quaternion)
   const lower=thigh.quaternion.clone().multiply(shin.quaternion)
   const calf=new Quaternion().setFromUnitVectors(axis.clone().applyQuaternion(lower),new Vector3(spread,-1,-.08).normalize()).multiply(lower)
   stance.push([thigh,upper],[shin,upper.clone().invert().multiply(calf)],[foot,calf.clone().invert().multiply(ankle)])
  }
 }
 function stand(){for(const [b,q] of stance)b.quaternion.copy(q)}
 function bend(f){
  for(const k of ['L','R']){
   pose('Thigh'+k,-1.35*f);pose('Shin'+k,1.49*f)
   pose('Forearm'+k,-.61*f)
  }
 }
 role.council=(t,seat,rise,offer,step,turn)=>{
  play(idle,t+phase);bend(1-rise)
  pose('Torso',.14*offer+.18*Math.sin(Math.PI*rise));pose('Head',.17*step-.15*rise,turn)
  const hip=bone('ThighL')
  body.position.y=0
  const y=hip?p.worldToLocal(hip.getWorldPosition(point)).y:height*unit*.47
  role.seat=(seat+.32-y)*(1-rise)
 }
 c.anim.push((v,t,dt,cam,s)=>{
  if(!base)p.visible=Math.abs(c.g.start+u*c.g.len-s)<110
  if(!p.visible)return
  const a=role.act,time=t+phase
  let clip=a==='run'?run:a==='walk'||a==='dance'?walk:a==='wave'||a==='raise'?wave:idle
  if(code==='t04')clip=id===30?2:a==='run'?7:a==='crouch'?1:0
  if(code==='t08')clip=id===6?6:id===21?15:id===32?18:id===7?(v<.424?16:17):id===26?12:id===17&&a==='run'?7:id===35?3:clip
  if(key==='t13frail')clip=1
  if(code==='t15')clip=0
  if(code==='t16')clip=2
  if(code==='t17')clip=id===22?3:1
  if(code==='t19')clip=2
  if(code==='t23'&&id===1)clip=0
  if(code==='t26')clip=3
  if(code==='t28'&&id===10)clip=2
  if(code==='t29'&&id===15)clip=3
  if(code==='t30')clip=0
  if(code==='t31')clip=2
  if(code==='t18'&&id===25)clip=1
  if(code==='t01'&&id===10&&a!=='run')clip=4
  if(code==='t08'&&id===7&&clip===17)play(clip,ease(.424,.518,v),true)
  else if(key==='t13frail')play(clip,time)
  else if(code==='t29'&&id===15)play(clip,ease(.375,.61,v),true)
  else if(code==='t28'&&id===10)play(clip,ease(.31,.517,v),true)
  else if(code==='t01'&&clip===4)play(clip,ease(.323,.478,v),true)
  else play(clip,time)
  if(code==='t15'&&id===20)stand()
  if(a==='kneel'||a==='crouch'){
   if(!lifted){pose('Torso',.43);pose('ThighR',-1.27);pose('ThighL',-.54);pose('ShinR',1.44);pose('ShinL',1.62)}
  }else if(a==='sit'&&id!==10)bend(1)
  else if(a==='bow')pose('Torso',.33+.09*Math.cos(time*2))
  else if((a==='wave'||a==='raise')&&clip===idle){pose('UpperArmR',-2.02,0,-.34);pose('ForearmR',-.38,0,.3*Math.sin(time*5))}
 })
 ;(c.contacts??=[]).push(()=>{
  if(!p.visible||!body.visible||lifted||role.manual||id===29&&code==='t18'||act==='sit'&&id!==10)return
  if(code==='t08'&&id===17&&role.act==='kneel')pose('Head',.44)
  plant(body,role.hop||0)
  if(role.seat!=null)body.position.y=Math.max(body.position.y,role.seat)
 })
 return role
}
