import * as T from 'three'
import {performer,plant} from './cast-library.js'

// The two grips and the hammer are solved together in T35. Stretch the
// anticipation and the follow-through while preserving that shared clock.
export function hammerTime(u){
 return .35*ease(.518,.596,u)+.20*ease(.619,.632,u)**1.38+
        .11*ease(.636,.662,u)+.34*ease(.662,.738,u)
}
function overhead({site,models,anim}){
 const base=site(.636,-11.85,-.07)
 base.rotation.y+=PI/2
 const ledge=group(base)
 cone(ledge,0x574f51,0,-10,0,4.56,4.4,20,18)
 ring(ledge,0x956336,0,.02,0,4.17,.076,32).rotation.x=PI/2
 bake(ledge)
 const troll=performer(models.t35,base)
 // Rotate the whole closed grip about the actual shoulder line. Using
 // one pivot preserves the authored wrist-to-shaft distances on both sides.
 const left=troll.bone('upper_arm.L'),right=troll.bone('upper_arm.R'),tool=troll.bone('hammer')
 const center=V(),axis=V(),local=V(),turn=new T.Quaternion(),basis=new T.Quaternion()
 // Restore the mixer pose before sampling again, even when it holds
 // the same keyframe or playback is paused.
 const raw=[left,right,tool].map(b=>[b,b.quaternion.clone(),b.position.clone()])
 let applied=false
 function windup(amount){
  if(!amount)return
  for(const [b,q,p] of raw){q.copy(b.quaternion);p.copy(b.position)}
  applied=true
  left.getWorldPosition(center)
  right.getWorldPosition(axis).sub(center).normalize()
  turn.setFromAxisAngle(axis,-.74*amount)
  tool.getWorldPosition(local).sub(center).applyQuaternion(turn).add(center)
  tool.position.copy(tool.parent.worldToLocal(local))
  for(const bone of [left,right,tool]){
   bone.parent.getWorldQuaternion(basis)
   bone.quaternion.premultiply(basis).premultiply(turn).premultiply(basis.invert())
  }
 }
 const lamp=new T.PointLight(0xffc699,420,27,1.6)
 lamp.position.set(-3,10,7);base.add(lamp)
 // V4's embedded head lands 9.24 units in front of its feet.
 const dust=group(base,.81,.15,9.24),rand=random(941)
 const pulse=halo(dust,0xffbc6b,0,.5,0,6,.8)
 const chips=Array.from({length:21},(_,i)=>{
  const r=rand(.11,.35)
  return [model(dust,new T.DodecahedronGeometry(r),solid(i%2?0x917966:0x664f45)),rand(-4,4),rand(-3,3),rand(.66,3.54)]
 })
 anim.push(u=>{
  base.visible=u>.36&&u<.785
  if(!base.visible)return
  if(applied)for(const [b,q,p] of raw){b.quaternion.copy(q);b.position.copy(p)}
  applied=false
  troll.play(5,hammerTime(u),true)
  windup(ease(.53,.596,u)*(1-ease(.619,.63,u)))
  plant(troll.body,.03)
  const q=ease(.632,.678,u),flash=windowed(u,.632,.634,.005)
  pulse.material.opacity=flash*.87;lamp.intensity=285+310*flash
  for(const [m,x,z,h] of chips){
   m.visible=q>0&&q<1
   m.position.set(q*x,4*q*(1-q)*h,q*z)
   m.rotation.set(h*q,q*x,q*z)
  }
 })
}

import {group,ball,box,cone,ring,rod,model,solid,bake,halo,glow,V,random} from './kit.js'
import {form,lock} from './sculpt.js'
import {ease,PI,windowed} from './route.js'
const {sin,cos}=Math
// A single overhead swing. Solve the two elbows from the moving haft and
// shoulders so the hands stay closed around the same weapon through recoil.
export function quarry(c){
 if(c.models.t35)return overhead(c)
 const {site,anim,maps}=c,rand=random(941)
 const base=site(.64,-10.71,-.14),platform=group(base)
 base.rotation.y+=1.57
 const skin=solid(0x827875,{normalMap:maps.sn,normalScale:new T.Vector2(.22,.22),roughness:.84})
 const flesh=0x80645a,shadow=0x493439,leather=0x4b2921,bronze=0xad7845,iron=0x424049,ivory=0xe1c09c
 cone(platform,0x58515a,0,-10,0,3.18,3.06,20,18)
 ring(platform,0x986744,0,.02,0,2.96,.083,36).rotation.x=PI/2
 const spine=group(base,0,4.4,-.4),torso=group(spine),head=group(spine,0,4.57,1.49),mask=group(head)
 form(torso,skin,[[-1.15,1.4,1],[-.62,1.82,1.29],[.22,1.68,1.44],[1.24,1.88,1.67,.09],[2.37,2.48,1.56],[3.32,2.84,1.58,-.22],[4.21,2.41,1.38,-.38],[4.92,1.53,.99,-.25],[5.21,.71,.54]],24,.039,7)
 form(torso,leather,[[-1.99,2.03,1.49],[-1.12,1.99,1.43],[-.37,1.72,1.38]],22,.06)
 form(torso,iron,[[-.64,1.96,1.52],[-.18,1.83,1.48]],22)
 for(let i=-4;i<=4;i++)ball(torso,bronze,1.92*sin(i*.31),-.4,1.49*cos(i*.31),.099,.11,.1)
 for(let j=0;j<3;j++)lock(torso,leather,[[-2.46,3.76-.18*j,.59,.19],[-1.3,2.65-.15*j,1.47,.2],[.18,1.61-.16*j,1.78,.22],[1.36,.76-.19*j,1.17,.18],[1.67,.28-.22*j,.55,.15]])
 form(mask,skin,[[-1.48,.52,.55,.35],[-1.26,1.09,.79,.38],[-.67,1.32,1.19,.19],[.14,1.4,1.26],[.79,1.31,1.1],[1.24,1.02,.91,-.12],[1.58,.56,.65,-.12],[1.68,.05,.05]],22,.028)
 const jaw=group(head,0,-.54,.84)
 ball(jaw,0x231921,0,-.29,.59,.9,.49,.39,16)
 ball(jaw,flesh,0,-.72,.42,1.04,.5,.68,16)
 for(let j=-3;j<=3;j++)cone(jaw,ivory,j*.171,-.41,.918-.017*j*j,.087,.022,.24+.1*cos(j*3),6)
 ball(mask,flesh,0,-.13,1.31,.55,.42,.43,14)
 for(const k of [-1,1]){
  // Planted feet, rough knuckles and a bent, staggered stance.
  const a=group(platform,k*1.49,0,k*.53)
  form(a,skin,[[.31,.74,.76,.42],[1.1,.72,.68],[1.9,.87,.93,.41],[2.48,.82,.94,.53],[3.38,1.02,1.01,-.07,-k*.24],[4.38,.82,.79,-.44,-k*.31]])
  ball(a,flesh,0,.48,.57,.92,.53,1.29)
  for(let j=-1;j<=2;j++)ball(a,0x71554c,j*.38-.14,.29,1.6-.12*j*j,.25,.24,.49)
  cone(a,leather,0,1.1,0,.76,.79,.44,13)
  ball(mask,shadow,k*.212,-.188,1.678,.136,.105,.096)
  ball(mask,shadow,k*.636,.188,1.12,.39,.28,.211)
  ball(mask,glow(0xffab3e,2.27),k*.641,.16,1.309,.183,.112,.067)
  ball(mask,0x231823,k*.63,.15,1.373,.045,.095,.037)
  ball(mask,flesh,k*.694,.443,1.16,.76,.23,.32,14).rotation.z=k*.32
  ball(mask,flesh,k*.924,-.197,1,.48,.31,.284).rotation.z=k*.44
  lock(mask,flesh,[[1.1*k,.19,0,.43],[1.62*k,.35,-.13,.35],[1.96*k,.62,-.33,.01]])
  lock(jaw,ivory,[[k*.69,-.78,.76,.2],[k*.81,-.27,1.03,.146],[k*.76,.28,1.12,.013]],9)
  for(let j=0;j<5;j++)ball(torso,0x594441,k*(1.14+j*.3),4.85-j*.16,-.39,.38,.34+.21*cos(j*5),.54)
 }
 for(let j=0;j<3;j++)lock(mask,0x614e49,[[-.8,.69+j*.16,.87-.1*j,.026],[0,.75+j*.16,1.13-.08*j,.058],[.78,.71+j*.16,.87-.1*j,.024]])
 for(const o of [mask,jaw,torso,platform])bake(o)
 const haft=group(base),tool=group(haft)
 rod(tool,0x5a3823,[0,-2.66,0],[0,3.46,0],.193,10)
 for(const h of [-2.56,-1.69,1.21,2.08])cone(tool,bronze,0,h,0,.27,.27,.22)
 box(tool,iron,0,3.12,0,2.26,1.98,1.89)
 for(const k of [-1,1]){
  box(tool,0x918579,0,3.12,k*1.08,2.39,2.2,.39)
  box(tool,bronze,k*.71,3.12,0,.21,2.08,2.1)
  for(const x of [-.7,.7])ball(tool,bronze,k*1.16,3.12+x,0,.118,.12,.12)
 }
 bake(tool)
 const arms=[-1,1].map(k=>{
  const upper=group(base),lower=group(base),hand=group(haft,0,k*.77,0)
  for(const [i,q] of [upper,lower].entries()){
   form(q,skin,[[-.13,.4,.38],[0,.78,.78],[.24,i?.94:1.09,.94],[.67,.81,.84],[1,i?.58:.74,i?.57:.74],[1.08,.36,.35]],14)
   if(i)for(const h of [.68,.85])cone(q,iron,0,h,0,.77,.74,.134,12)
   bake(q)
  }
  ball(hand,flesh,0,0,0,.68,.72,.66)
  for(let j=-1;j<3;j++)ball(hand,0x946f5c,-k*.21,j*.286-.13,.48,.49,.18,.259)
  bake(hand)
  return {k,upper,lower,shoulder:V(k*2.48,3.28,.1),elbow:V(),palm:V()}
 })
 const up=V(0,1,0),dir=V(),axis=V(),s=V()
 function segment(m,a,b){
  dir.copy(b).sub(a);m.position.copy(a);m.scale.y=dir.length()
  m.quaternion.setFromUnitVectors(up,dir.normalize())
 }
 const rock=new T.DodecahedronGeometry(1),anvil=group(base,0,0,8.9)
 const pieces=Array.from({length:29},(_,i)=>{
  const m=model(anvil,rock,solid([0x9d8575,0x817067,0xb5a590][i%3]))
  const size=i<6?.89:rand(.19,.52)
  m.scale.set(size,size*.83,size)
  return [m,(i%3-1)*1.28,Math.floor(i/3)%2*.94+.58,rand(-.79,.56),rand(-3.6,2.6),rand(1.3,5.8)]
 })
 const lamp=new T.PointLight(0xffad65,310,26,1.65);lamp.position.set(3,9,6);base.add(lamp)
 const pulse=halo(base,0xffc16a,0,2,8.9,9,.7)
 anim.push((u,t)=>{
  base.visible=u>.36&&u<.77
  if(!base.visible)return
  const lift=ease(.512,.594,u),slam=ease(.596,.63,u)**1.56,back=ease(.653,.683,u),settle=ease(.68,.733,u)
  const lean=.24-.43*lift+.66*slam-.19*back+.08*settle
  spine.rotation.set(lean,-.21*lift+.24*slam,.048*sin(6*t))
  spine.position.y=4.25+.48*lift-.89*slam+.27*back
  head.rotation.set(-.59*lean+.13,-.33+.57*lift-.48*slam,.04)
  jaw.rotation.x=.1+.65*windowed(u,.558,.597,.025)
  haft.position.set(-2.21*lift+2.21*slam,5.34+4.62*lift-8.42*slam+1.23*back-.65*settle,3.16-2.32*lift+5.47*slam-4.55*back)
  haft.rotation.set(.78-1.24*lift+2.031*slam-1.5*back+.32*settle,0,.31*lift-.31*slam)
  for(const {k,upper,lower,shoulder,elbow,palm} of arms){
   s.copy(shoulder).applyEuler(spine.rotation).add(spine.position)
   palm.set(0,k*.77,0).applyEuler(haft.rotation).add(haft.position)
   axis.copy(palm).sub(s).normalize()
   dir.set(k,-.73,-.6);dir.addScaledVector(axis,-dir.dot(axis)).normalize()
   elbow.lerpVectors(s,palm,.49).addScaledVector(dir,Math.sqrt(Math.max(.47,9.61-s.distanceToSquared(palm)*.25)))
   segment(upper,s,elbow);segment(lower,elbow,palm)
  }
  const hit=ease(.613,.631,u),fire=windowed(u,.628,.634,.009)
  pulse.material.opacity=fire*.95;lamp.intensity=159+fire*219
  for(const [m,x,y,z,dx,h] of pieces){
   m.visible=u>.629&&u<.691
   m.position.set(x+dx*hit,y*(1-hit)+.31*hit+4*h*hit*(1-hit),z-hit*1.46)
   m.rotation.set(hit*h,h,hit*dx)
  }
 })
}
