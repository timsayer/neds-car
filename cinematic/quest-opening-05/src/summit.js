import {cowl} from './mount.js'
import * as T from 'three'
import {group,box,cone,rod,ball,ring,solid,glow,halo,bake,model,V,inst} from './kit.js'
import {PI,TAU,ease,windowed,at,mix} from './route.js'
import {plantFeet} from './feet.js'
const {cos,sin}=Math
const slab=0x687184,ash=0x474554,trim=0xa1a4ae
// Landing points are in terrace coordinates, independent of the road bank.
export function castAt(c,deck,u){
 return (part,x,z,size,angle,act='idle')=>{
  const r=c.person(part,u,0,act,size,0,angle,group(deck,x,0,z))
  return r
 }
}
function wall(c,p,r,start,end,n){
 const {rand}=c
 for(let j=0;j<n;j++){
  const a=mix(start,end,j/n),b=group(p,r*sin(a),0,r*cos(a)),w=r*(end-start)/n
  b.rotation.y=a
  const h=1+Math.floor(4.7*(.5+.5*sin(a*5.8)))+(j%6===1?5:0)
  for(let k=-2;k<h;k++){
   const stone=box(b,[slab,ash,0x717789,0x495465][(j+k+6)%4],.17*(k%2),k*1.22,0,w*.98,1.18,1.94)
   stone.rotation.z=rand(-.052,.052)
  }
  box(b,trim,0,h*1.22-.4,0,w*1.1,.44,2.21).rotation.z=rand(-.14,.14)
 }
}
export function summit(c){
 const {center,rand,site,set,anim,horse,flames}=c
 const hill=center(13.33)
 cone(hill,ash,0,-14,0,20.4,18.8,27.7,32)
 const u=.491,deck=site(u,16.4,.09),stage=group(deck)
 cone(stage,slab,0,-1.24,0,8.16,8.15,2.48,40)
 for(const rad of [4.2,6.4,7.94])ring(stage,trim,0,.018,0,rad,.062,60).rotation.x=-PI/2
 // Keep the road-facing half of the tower open, with deeply recessed arches.
 const remnant=group(stage,13.45,0,-1)
 wall(c,remnant,8.47,-.22,3.39,17)
 for(let j=0;j<3;j++){
  const pier=group(stage,10.4,0,-8+j*7.4)
  box(pier,slab,0,5.65,0,2.7,11.3,2.29)
  for(let k of [1,8.9,11.3])box(pier,trim,0,k,0,3.1,.56,2.81)
  if(j<2)for(let a=0;a<11;a++){
   const angle=(a+.5)*PI/11
   const wedge=box(pier,a%2?slab:trim,0,9+3.7*sin(angle),3.7+3.7*cos(angle),2.57,1.5,1.17)
   wedge.rotation.x=PI/2-angle
  }
 }
 for(let j=0;j<62;j++){
  const a=TAU*j/62,r=rand(6.7,7.88)
  box(stage,j%2?ash:trim,r*sin(a),.02,r*cos(a),rand(.34,1.18),rand(.19,.57),.62).rotation.y=a
 }
 for(let j=0;j<14;j++){
  let a=j*TAU/14
  ball(stage,ash,3.4+1.4*cos(a),.13,-3.65+1.4*sin(a),.37,.25,.33,7)
 }
 for(let j=0;j<5;j++)rod(stage,0x492c1f,[3.4+1.1*sin(j*3),.26,-3.65+cos(j*3)],[3.4,.98,-3.65],.16)
 bake(stage)
 flames(deck,3.4,.3,-3.65,1.09)
 const light=new T.PointLight(0xff8e32,132,19,1.7)
 deck.add(light);light.position.set(3.4,2.51,-3.65)
 const moon=new T.PointLight(0xa7caff,174,24,1.45)
 deck.add(moon);moon.position.set(2,9,-2.4)
 // Mounted silhouettes flank the dismounted swordsman.
 for(const k of [-1,1]){
  const {p}=horse(u,15,1.92)
  deck.add(p)
  anim.push(v=>{
   p.position.set((k>0?7.45:5.29)+5*ease(.44,.51,v),0,k>0?1.93:-5.72)
   p.rotation.set(-.26*windowed(v,.445,.451,.014),-1.6+k*.67+2.9*ease(.439,.512,v),0)
   p.visible=v<.497
  })
 }
 const role=castAt(c,deck,u),small=role('bearer',-2.8,.36,2.97,1.11)
 const guard=role('aragorn',-.07,6,4.15,-2.55,'run')
 const allies=[role('friend',-3.39,4,2.79,-2.8),role('music',2.5,5.6,2.83,-2.26)]
 // Keep the torch upright through the charge, independent of the shield.
 const brand=group(deck)
 brand.scale.setScalar(4.15)
 rod(brand,0x623823,[0,-.365,0],[0,.47,0],.034)
 flames(brand,0,.49,0,.15)
 const torch=new T.PointLight(0xff972a,80,14,1.45)
 brand.add(torch);torch.position.y=.62
 const shade=group(deck),cloak=group(shade)
 cone(cloak,0x171723,0,2.08,0,1.64,.75,4.11,13)
 for(let j=0;j<12;j++){
  const a=j*TAU/12
  rod(cloak,j%2?0x212332:0x101222,[.57*sin(a),4.04,.57*cos(a)],[1.54*sin(a),.16+.14*sin(j*4),1.54*cos(a)],.166)
 }
 ball(cloak,0x202234,0,4.68,0,.83,1.16,.78)
 ball(cloak,0x05060e,0,4.64,.55,.6,.73,.37)
 const mantle=group(cloak,0,.58,-.161);mantle.scale.setScalar(3.65);cowl(mantle)
 bake(cloak)
 const arm=group(shade,.24,3.72,.23)
 rod(arm,0x252434,[0,0,0],[0,.02,1.33],.32)
 ball(arm,0x3e414f,0,0,1.37,.28,.32,.31)
 box(arm,trim,0,0,1.66,1.35,.136,.184)
 cone(arm,glow(0xaedcff,1.4),0,0,2.72,.144,.018,2.2,5).rotation.x=PI/2
 const spark=halo(arm,0xc2faff,0,0,3.8,4.5)
 const response=group(deck),clash=halo(deck,0xffdf96,-1,3.44,-.12,4.3)
 rod(response,0x61402b,[0,-.54,0],[0,.22,0],.096)
 rod(response,0xf4bb59,[-.47,0,0],[.47,0,0],.072)
 cone(response,0xc3dceb,0,1.03,0,.125,.014,2.08,5)
 const flash=new T.PointLight(0xc3ecff,0,10)
 deck.add(flash)
 const hand=V(),bladeEnd=V(),axis=V(0,1,0)
 function locate(joint,out){
  joint.getWorldPosition(out)
  return deck.worldToLocal(out)
 }
 anim.push((v,t)=>{
  // Stage progress drives the sequence, so overtaking or braking cannot
  // skip a beat. The runs, clash, strike and rescue have separate windows.
  const lunge=ease(.333,.372,v),block=windowed(v,.371,.376,.007)
  const advance=ease(.379,.4,v),strike=ease(.388,.409,v),fall=ease(.411,.434,v)
  const rush=ease(.411,.46,v),repel=ease(.444,.486,v),help=ease(.457,.496,v)
  const scatter=ease(.376,.398,v),recoil=windowed(v,.38,.384,.008)
  small.p.position.set(-2.8+.84*(1-advance)-.46*fall,0,.36+.48*fall)
  small.pose('Torso',-.44*fall+.95*ease(.425,.455,v),0,.32*fall)
  small.pose('Head',-.33+.82*fall-.51*help)
  small.pose('ThighR',-1.41*fall);small.pose('ShinR',1.6*fall)
  small.pose('UpperArmL',-.5-.98*fall,0,.41);small.body.position.y=-.94*fall+.22*help
  allies.forEach((r,i)=>{
   const run=i?lunge:advance
   r.p.position.set(i?1-3.34*run-1.3*scatter+.36*help:-5.75+1.43*help,0,i?-5.32+4.07*run-3.52*scatter+3.12*help:3.94+1.29*run-1.46*help)
   r.body.rotation.y=i?.64+1.52*scatter-.87*help:2.87-1.12*help
   r.act=run>0&&run<1||scatter>0&&scatter<1||help>0&&help<1?'run':'idle'
   r.pose('Torso',help*.56-.34*recoil)
   r.pose('UpperArmR',i?-1.16-.94*block+.58*scatter:-help*1.36)
   plantFeet(r)
  })
  locate(allies[1].joint('HandR'),response.position)
  bladeEnd.set(-.81,3.46,-.4)
  response.quaternion.setFromUnitVectors(axis,hand.copy(bladeEnd).sub(response.position).normalize())
  response.scale.y=mix(.92,response.position.distanceTo(bladeEnd)/1.8,block)
  clash.position.copy(bladeEnd);clash.material.opacity=block
  shade.position.set(2.21+.86*(1-lunge)+.53*recoil-1.54*advance+5.1*repel,0,-1.11-2.08*repel)
  shade.rotation.set(-.29*repel,-1.24+.41*repel,.044*sin(6*t))
  // Aim the luminous point at the moving shoulder, then withdraw cleanly.
  const hit=windowed(v,.409,.412,.005),release=ease(.413,.434,v)
  locate(small.joint('UpperArmL'),hand)
  bladeEnd.lerp(hand,advance)
  shade.updateWorldMatrix(true,true)
  const aim=arm.parent.worldToLocal(deck.localToWorld(bladeEnd.clone())).sub(arm.position)
  const reach=block+(strike-release)
  arm.quaternion.setFromEuler(new T.Euler(-.92+.32*repel,0,.04))
  arm.quaternion.slerp(new T.Quaternion().setFromUnitVectors(V(0,0,1),aim.clone().normalize()),reach)
  arm.scale.z=mix(1,aim.length()/3.8,reach)
  spark.material.opacity=hit
  flash.position.copy(bladeEnd);flash.intensity=102*hit+55*block
  guard.p.position.set(9.2-10.23*rush-.76*help,0,5.42-4.31*rush)
  guard.body.rotation.y=-2.4+3.42*ease(.43,.457,v)-2.81*help
  guard.act=rush>0&&rush<.98?'run':'idle'
  guard.pose('Torso',.15+.57*help)
  guard.pose('UpperArmL',-1.08-1.17*rush+.8*help,0,-.48)
  guard.pose('UpperArmR',-.49-1.18*rush+.91*help,0,.51)
  plantFeet(guard)
  locate(guard.joint('HandL'),brand.position)
  brand.rotation.z=-.67*windowed(v,.451,.46,.017)
  torch.intensity=37+72*rush+9*sin(23*t);light.intensity=127+19*cos(t*17)
 })
 // Broken roadside masonry frames the rising lane without enclosing it.
 for(let k of [-1,1])for(let j=0;j<12;j++){
  const p=set(.11+j*.014,k*10.36,-.3),h=rand(.7,2.5)
  if(k>0&&j>5)continue
  box(p,slab,0,h/2,0,2.42,h,4.39)
  if(j%4===0)box(p,trim,0,2.7,0,2.65,6.2,2.71)
 }
 c.motes(.505,20.2,1,1.1,1.4,4.2,32,0xff8e35,.69)
}

// The three statues use separate pelvis, shoulder and elbow positions. Nothing
// in their silhouettes is tied to the idle or gait animation of a living rig.
function statue(c,p,pose){
 const stone=solid([0xffeed7,0xe7e2cf,0xe0c7ae][pose],{map:c.maps.stone,normalMap:c.maps.sn,flatShading:true})
 const moss=solid(0x718239,{map:c.maps.grass}),dark=0x34372d
 const [x,h,z,tilt]=[[0,5.3,1.64,.63],[0,8.33,.2,-.077],[1.73,6.68,.8,.32]][pose]
 const chest=group(p,x,h,z);chest.rotation.set(tilt,0,pose===2?-.4:.06)
 ball(chest,stone,0,-.83,0,3.37,3.47,2.4,12)
 ball(chest,stone,0,.77,0,3.66,2.01,1.94,11)
 const head=group(chest,0,2.51,1.14)
 head.rotation.x=-.55*tilt;head.rotation.y=pose===0?.46:pose===1?-.3:.08
 ball(head,stone,0,.32,0,2.02,2.17,1.81,12)
 ball(head,stone,0,-.84,.98,1.57,.94,1.13)
 ball(head,stone,0,.19,1.92,.59,.91,.69)
 rod(head,dark,[-1.07,-.59,1.87],[1.07,-.59,1.87],.079)
 for(const k of [-1,1]){
  ball(head,dark,k*.77,.49,1.63,.36,.144,.18)
  ball(head,stone,k*.81,.79,1.65,.88,.3,.36).rotation.z=k*.25
  ball(head,stone,k*1.91,.46,0,.52,.84,.39)
  cone(head,0xb9ae94,k*1.08,-.61,1.91,.21,.032,.88)
  const hip=[1.26*k,h-2.8,0],knee=[1.75*k,pose===0?2.16:2.78,pose===0?2.06:.5],foot=[k*1.87,.57,-.12]
  rod(p,stone,hip,knee,1.2);rod(p,stone,knee,foot,.87)
  ball(p,stone,...knee,1.1,1.22,1.07)
  ball(p,stone,foot[0],.42,.54,1.31,.74,1.77)
  const shoulder=[x+k*2.79,h+.93,z],elbow=[x+k*4.24,h+(pose===1&&k<0?1.76:-1.28),z+1.31]
  const hand=pose===0?[2.2*k,3,3.66]:pose===1&&k<0?[-2.81,11.81,2.11]:[x+3.67*k,pose===2?2.04:h-3.42,1.96]
  rod(p,stone,shoulder,elbow,1.09);rod(p,stone,elbow,hand,.837)
  ball(p,stone,...elbow,1.16,1.14,1.09)
  ball(p,stone,...hand,1.11,1.41,.97)
  for(let i=0;i<3;i++)ball(p,stone,hand[0]+(i-1)*.43,hand[1]-.94,hand[2]+.55,.28,.73,.41)
  for(let j=0;j<8;j++)ball(chest,moss,k*(1.73+j*.22),2.36-.16*j,.95*sin(j*4),.73,.43+.24*sin(j),.85,6)
 }
 for(let j=0;j<6;j++)ball(head,moss,1.26*sin(j*2),2.11,.86*cos(j*2),.78,.44,.81,6)
 for(let j=0;j<3;j++)rod(chest,dark,[.15+.21*j,.66-j*.62,2.14],[.36+.21*j,.04-j*.62,2.23],.042)
}
export function clearing(c){
 const {set,anim,site,horse,rand}=c
 const rise=set(.463,-16,-.27)
 ball(rise,0x626941,-3,-2.48,0,8.47,2.67,21,24)
 const sun=new T.PointLight(0xffdfaa,315,34,1.52);site(.424,-7.82,12).add(sun)
 for(const [i,x,z,angle] of [[0,-.85,10,.49],[1,-5,0,1.22],[2,-2,-11,1.52]]){
  const p=group(rise,x,0,z);p.rotation.y=angle
  statue(c,p,i)
 }
 for(let k of [-1,1])for(let i=0;i<13;i++){
  const u=.1+.015*i,p=set(u,k*15,-1),h=rand(6,14)
  ball(p,0x636256,0,1,0,rand(3,5.8),h,5.2,7)
  ball(p,0x647436,0,h*.83,0,4.8,h*.21,4.32)
 }
 const ledge=set(.224,0,13.39)
 ball(ledge,0x736e65,0,.79,0,19,3.9,7.3,9)
 ball(ledge,0x53662f,0,3.43,0,16.22,1.74,6.9,9)
 const led=site(.461,-10.4,.06)
 const role=castAt(c,led,.461)
 const guide=role('friend',0,1,2.94,-1.43),friend=role('keeper',0,-1.4,2.94,-.42)
 anim.push(v=>{
  const see=windowed(v,.284,.469,.086)
  guide.pose('UpperArmR',-1.63*see,0,-.23);guide.pose('Head',-.54*see)
  friend.pose('Head',-.63*see,-.81*see);plantFeet(guide);plantFeet(friend)
 })
 for(const [i,x] of [[0,10.12],[1,-11.6],[2,-15.5]]){
  const {p}=horse(.76,x,2.13,i?'shadow':'rider',PI)
  anim.push(v=>{
   const q=at(c.g,.66+.287*ease(.49,.906,v)-.035*i,x,-.19)
   p.position.set(q.x,q.y,q.z);p.rotation.y=q.yaw+PI;p.visible=v>.344&&v<.966
  })
 }
 c.motes(.446,-6,1,13,28,13,77,0xc98737,.24,'leaf')
}
