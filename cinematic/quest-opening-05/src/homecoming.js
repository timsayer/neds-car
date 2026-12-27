// The family use the existing mobile wardrobes. Changes belong to these
// instances only, including when the next lap still has a copy in memory.
import {Quaternion,Vector3,CircleGeometry,Float32BufferAttribute,Mesh,MeshBasicMaterial} from 'three'
import {at,ease,PI,clamp} from './route.js'
import {group,ball,bake} from './kit.js'
import {performer,plant} from './cast-library.js'
const {sin,cos}=Math
const dress={
 teal:0x92364a,tealLight:0xbf5961,sage:0x673547,thread:0xf3c484,linen:0xffe7c4,
 linenWarm:0xeac89c,linenDark:0xc48b66,flowerLight:0xff988e,
 hair0:0x422016,hair1:0x6e3621,hair2:0x8e4429,hair3:0x58291b,hair4:0xab6039
}
function costume(body,role){
 body.traverse(o=>{
  if(!o.isMesh)return
  const name=o.material.name
  let colour
  if(role==='rosie')colour=dress[name]
  else if(role==='elder'){
   if(/pack straps|faded canvas|waxed bark|bound edge/.test(name))o.visible=false
   if(/travel jacket/.test(name))colour=0xa7652d
   if(/jacket lapel/.test(name))colour=0x663823
   if(/waistcoat/.test(name))colour=0xb2ada0
  }else{
   if(/Purse|Travelling mantle|Mantle piping|Folded hood/.test(name))o.visible=false
   if(/Coat sleeves|Split coat|Lapels/.test(name))colour=0x86c9fc
   if(/Woven wrap/.test(name))colour=0xffac65
  }
  if(colour!==undefined){
   o.material=o.material.clone()
   o.material.color.set(colour)
  }
 })
}

// Solve the direction of each arm segment in the figure's own frame.
// This preserves the twist of the wrists and the original finger rig.
function arm(actor,side){
 const shoulder=actor.bone('UpperArm'+side),elbow=actor.bone('Forearm'+side),hand=actor.bone('Hand'+side)
 function rotation(b){
  const q=new Quaternion()
  for(;b!==actor.body;b=b.parent)q.premultiply(b.quaternion)
  return q
 }
 const parent=rotation(shoulder.parent).invert(),upper=rotation(shoulder),lower=rotation(elbow)
 const a=elbow.position.clone().normalize().applyQuaternion(upper)
 const b=hand.position.clone().normalize().applyQuaternion(lower)
 const reach=new Vector3(),turn=new Quaternion(),q=new Quaternion()
 return (x,y,z,dx,dy,dz)=>{
  turn.setFromUnitVectors(a,reach.set(x,y,z).normalize()).multiply(upper)
  shoulder.quaternion.copy(parent).multiply(turn)
  q.setFromUnitVectors(b,reach.set(dx,dy,dz).normalize()).multiply(lower)
  elbow.quaternion.copy(turn).invert().multiply(q)
 }
}

function welcome(actor){
 const head=actor.bone('Head'),flower=group(head,-.089,.068,.054)
 for(let i=0;i<6;i++){
  const a=i*PI/3
  ball(flower,i%2?0xffcdb0:0xff8a83,.019*sin(a),.019*cos(a),0,.015,.023,.011).rotation.z=-a
 }
 ball(flower,0xffc75b,0,0,.01,.014,.014,.012)
 bake(flower)
 const left=arm(actor,'L'),right=arm(actor,'R')
 const {pose}=actor
 return (t,reach=0,wave=1,gait=0)=>{
  const beat=sin(t*5.6),sway=sin(t*2.7),stride=sin(t*(gait===2?9:5.3))*(gait===2?.57:gait?.29:0)
  const open=1-reach
  pose('Head',.04+.12*reach+.034*sway,.13*open+.045*beat,.065*open)
  pose('SpineLow',.11*reach+.016*sway+.08*stride,-.16*stride,open*.045*sway)
  pose('HairBack',.05*beat-.1*reach)
  for(const side of ['L','R']){
   const step=side==='R'?stride:-stride
   pose('Thigh'+side,step)
   pose('Shin'+side,Math.max(0,-step)*.77)
   pose('Foot'+side,-step*.5)
   pose('Skirt'+side,.51*step)
  }
  pose('SkirtFront',-.52*Math.abs(stride));pose('SkirtBack',.52*Math.abs(stride))
  left(.37+.19*reach,-.96+.78*reach,.13+.78*reach+stride,-.13,-.63+.68*reach,.61+.36*reach+stride)
  const lift=wave*open
  right(-.38-.48*lift,-.96+1.32*lift+.74*reach,.08+.83*reach+.23*lift-stride,
   .12-.31*lift*beat,-.64+1.55*lift+.79*reach,.63-.33*lift+.28*reach-stride)
 }
}
const family={
 rosie:['t25',1.18,1.76,1.23,1.56],
 elder:['t09travel',.89,1.15,1.05,1.14],
 younger:['t10travel',.71,1.223,1.08,1.19]
}
export function relative(models,role,parent){
 const [key,height,native,width,head]=family[role]
 if(!models[key])return
 const a=performer(models[key],parent,height*2.8/native),body=a.body
 body.scale.x*=width;body.scale.z*=width
 a.bone('Head').scale.setScalar(head)
 body.userData.cast=role;body.userData.heightMetres=height
 costume(body,role)
 const greet=role==='rosie'?welcome(a):null
 function move(t,reach,wave=1,gait=0){
  if(greet)greet(t,reach,wave,gait)
  else if(role==='elder')a.play(gait===2?2:gait?3:wave?0:1,t+.32)
  else{
   a.play(gait,t+.17)
   if(!gait){
    a.pose('Head',-.22,.12,.06*cos(3*t))
    a.pose('UpperArmL',-1.48*reach,0,.38)
    a.pose('UpperArmR',-1.26*reach-.85*wave,0,-.46)
    a.pose('ForearmR',-.53,0,-.25*wave*sin(t*6))
   }
  }
  plant(body)
 }
 return {body,move}
}

// Contact shadows remain on the shelf even on phones with shadow maps off.
function shade(p,radius){
 const geo=new CircleGeometry(radius,20),rgba=[]
 for(let i=0;i<geo.attributes.position.count;i++)rgba.push(.025,.016,.009,i?0:.63)
 geo.setAttribute('color',new Float32BufferAttribute(rgba,4))
 const patch=new Mesh(geo,new MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false}))
 patch.position.y=.037;patch.rotation.x=-PI/2;patch.scale.y=.79
 p.add(patch)
}
export function homecoming(c){
 const {g,person,site}=c
 const sam=person('friend',.67,10.84,'run',3.39,0,-PI)
 shade(sam.p,1.08)
 const roles=['rosie','elder','younger'].map((role,i)=>{
  const u=[.679,.689,.66][i],x=[10.83,9.31,9.34][i],p=site(u,x)
  const figure=relative(c.models,role,p)
  shade(p,[1.15,.81,.68][i])
  // The reserve puppets have a different native height. Keep the same
  // family proportions if a single optional download fails.
  if(!figure)person(['goldberry','keeper','music'][i],u,x,'wave',[1.91,1.74,1.39][i],0,-.55,p)
  return {p,figure,u,x}
 })
 c.anim.push((u,t)=>{
  const show=u>.245&&u<.845
  for(const r of roles)r.p.visible=show
  if(!show)return
  const progress=clamp((u-.376)/.242),arrive=ease(.54,.62,u),greet=ease(.593,.646,u)
  const f=at(g,.542+.129*(1-(1-progress)**1.42),10.83)
  sam.p.position.set(f.x,f.y,f.z);sam.p.rotation.y=f.yaw
  sam.body.rotation.y=-PI+.13*greet
  sam.act=progress<.85?'run':progress<1?'walk':'idle'
  if(arrive&&sam.tailored){
   sam.pose('Head',.04+.15*greet,-.23*greet)
   sam.pose('UpperArmL',-1.21*arrive,0,.28)
   sam.pose('UpperArmR',-1.3*arrive,0,-.31)
   sam.pose('ForearmR',-.86*arrive);sam.pose('ForearmL',-.79*arrive)
  }
  for(const [i,r] of roles.entries()){
   const {p,figure}=r
   if(!figure)continue
   const join=ease(.383+i*.033,.612+i*.012,u)
   const offset=[.073,.055,-.066][i]
   const step=at(g,r.u+offset*(1-join)+[0,-.011,.005][i]*join,r.x+.86*(1-join))
   p.position.set(step.x,step.y,step.z);p.rotation.y=step.yaw
   figure.body.rotation.y=i===0?-.08:i===1?.21+.64*join:-PI-.83*join
   figure.move(t,i===0?greet:join,1-join,join>0&&join<.98?2:0)
  }
 })
}
