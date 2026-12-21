import * as T from 'three'
import {V,group,model,solid,anchor,inst,geometry,cone,box,ball,rod,ring,glow,halo,merge,bake} from './kit.js'
import {frame,at,ease,mix,clamp,PI,TAU,windowed} from './route.js'
import {oak} from './land.js'
import {sides,friends} from './cast.js'
import {river,surface} from './water.js'
import {stone,base,marble,pale,gold,ebony,bark,linen} from './built.js'
const {sin,cos}=Math
function chamber(ctx){
 const {root,center,stat,maps,g,rand,anim,arch,passage,column,lamp,person,forge,motes,flames,site,set}=ctx
 // The bridge under the duel and the road never share a transform.
 const pit=center(0,root),stage=group(pit),span=group(pit,0,6,-7)
 const obsidian=solid(0x423947,{map:maps.stone,normalMap:maps.sn}),iron=0x342d33
 forge(pit,0,-22,-9,265,64)
 for(let j=0;j<22;j++){
  const a=j*TAU/22
  const p=group(stage,169*cos(a),-12,169*sin(a))
  column(p,0,0,95,0x47383c);cone(p,obsidian,0,15,0,13,9,96,6)
  rod(p,iron,[-5,36,0],[11,49,10],4.21)
 }
 const falling=[],facing=g.side
 for(let i=-9;i<=9;i++){
  const plank=group(span,i*4.64,0,0)
  box(plank,obsidian,0,-1.06,0,4.73,2.11,7.19)
  box(plank,0xa17655,0,-.23,0,4.75,.48,7.41)
  if(i%2===0&&Math.abs(i)>2)cone(plank,obsidian,0,-21,0,4.8,2.64,40,7)
  if(Math.abs(i)<=3)falling.push([plank,i])
 }
 for(let k of sides){
  cone(stage,obsidian,k*43,-13,-7,12,8,36,8)
  for(let j=0;j<4;j++)cone(stage,obsidian,k*rand(49,55),rand(-11,-5),-7+rand(-9,9),4.1,.32,rand(11,28),7)
 }
 bake(stage)
 const foe=group(span,-g.side*31,0,0),body=group(foe),core=group(body),hot=glow(0xff7923,3.5)
 // A walking basalt furnace with a split mask and articulated stone gauntlets.
 cone(core,iron,0,11.23,0,4.65,6.85,11,8);ball(core,iron,0,19,0,4.77,4.66,4.18)
 for(let j=0;j<11;j++){
  const a=j*TAU/11
  rod(core,hot,[4.71*sin(a),7.7,4.71*cos(a)],[6.72*sin(a+.11),16.1,6.72*cos(a+.11)],.23)
  cone(core,iron,5.25*cos(a),16.9,5.25*sin(a),1.56,.1,6.93,5)
 }
 for(const k of sides){
  rod(core,hot,[k*.48,19.4,4.18],[k*3.47,20.34,3.18],.42)
  box(core,hot,k*.69,17.6,4.1,.37,1.15,.31)
  cone(core,iron,k*2.51,22,0,1.67,.06,6.42,5).rotation.z=-k*.24
  ball(core,0x403137,k*6.7,15,0,3.91,3.81,3.91)
 }
 bake(core)
 const arms=[],legs=[]
 for(let k of sides){
  const arm=group(body,k*6.9,15,0)
  cone(arm,iron,0,-4,0,1.81,2.83,8.49,8);ring(arm,hot,0,-7,0,2.02,.34).rotation.x=PI*.5
  ball(arm,iron,0,-9.41,0,2.68,2.92,2.62)
  if(k===1){
   rod(arm,hot,[0,-9,0],[0,-20,1.61],.58)
   for(let j=0;j<8;j++)cone(arm,hot,0,-12-j,1.1,.78,0,2.7).rotation.z=-.39
  }
  bake(arm);arms.push(arm)
  const leg=group(foe,k*2.76,7.69,0)
  cone(leg,iron,0,-3.54,0,1.77,2.36,7.6);ball(leg,iron,0,-6.89,1.19,2.35,1.28,3.81);bake(leg);legs.push(leg)
  flames(body,k*4.5,17,0,3.91)
 }
 foe.rotation.y=PI*.5*g.side
 const wizard=person('wizard',.54,0,'raise',6.48,0,-PI*.5*g.side,group(span,g.side*9,0,0))
 const staff=group(wizard.p,-3*g.side,0,0)
 rod(staff,0x9f7245,[0,0,0],[0,12,0],.24)
 ball(staff,glow(0x96f8ff,6),0,12,0,.67,.89,.67);halo(staff,0xaff7ff,0,12,0,16,1)
 const pulse=ring(span,glow(0xfff4aa,2.7),0,.14,0,1,.064)
 pulse.rotation.x=PI/2
 const firelight=new T.PointLight(0xff530d,1250,100,1.61);firelight.position.set(0,2,-22);pit.add(firelight)
 for(let i=0;i<4;i++)motes(.186+i*.182,25*g.side,-21,18,25,36,190,0xff7c22,.51)
 passage(.016,.119,0x342d39,13,false,0xff673a)
 passage(.301,.348,0x40343a,12);passage(.524,.566,0x322b33,12)
 passage(.797,.901,0x463535,14);arch(.947,pale,15)
 for(let j=0;j<19;j++){
  const p=set(.105+j*.04,-g.side*13)
  column(p,0,0,34,0x5a4443)
  if(j%3===0)lamp(p,0,6,1,1,0xff6520)
 }
 anim.push((u,t)=>{
  const walk=ease(.14,.426,u),raise=ease(.337,.443,u),strike=ease(.446,.519,u),recoil=ease(.56,.61,u),drop=ease(.622,.734,u)
  foe.position.set(-g.side*(35-26*walk-4*strike),-43*drop,0)
  body.position.y=.23*cos(walk*PI*14);body.rotation.x=.25*strike-.51*recoil+.89*drop
  legs[0].rotation.x=.37*sin(walk*PI*14);legs[1].rotation.x=-legs[0].rotation.x
  arms[1].rotation.x=-.46-2.43*raise+2.31*strike-1.17*recoil;arms[0].rotation.x=-.63-.39*walk
  pulse.visible=u>.556&&u<.635;pulse.scale.setScalar(.7+24*recoil)
  for(const [p,i] of falling){let h=ease(.59+.006*Math.abs(i),.72,u);p.rotation.z=h*i*.76;p.position.y=-39*h*h}
  wizard.p.position.y=-38*ease(.645,.741,u)**2;wizard.p.rotation.z=.87*drop;wizard.p.visible=u<.77
  staff.rotation.z=-g.side*.27*sin(PI*raise)
  firelight.intensity=1200+239*sin(t*8)+1700*windowed(u,.58,.59,.026)
 })
}
export function moria(c){
 const {id,stat,root,g,site,set,center,anim,person,party,arch,passage,gate,lamp,ent,rand,tower,column,rubble,models,maps,motes,beacon,march,flames,sail,standard}=c
 if(id===11){
  for(let i=0;i<7;i++){
   let u=.08+i*.128,k=i%2?-1:1
   motes(u,0,0,29,22,29,171,0xe0f1ff,.45,'snow')
   const r=set(u,k*23)
   cone(r,0x8998ad,0,5,0,14,3,37,7)
   cone(r,0xf6fdff,0,23,0,10,0,17,7)
  }
  party(.384,-1,4,'run');person('wizard',.449,10,'raise')
  const snow=site(.688,19)
  for(let i=0;i<58;i++)ball(snow,0xe2edf4,rand(-5,9),rand(-3,5),rand(-15,14),rand(2,6),3.9,4.6,6)
  bake(snow);const y=snow.position.y;anim.push((u,t)=>{snow.position.y=y+29-42*ease(.433,.647,u);snow.rotation.z=-.39*ease(.45,.58,u)})
 }
 if(id===12){
  river(c,.045,.548,56,0x204455,-1.6,33,.38)
  gate(.547,0x354459,15,true)
  for(let k of sides){
   tower(set(.558),k*28,0,44,13,0x354459,0x293443,false)
   const p=set(.536,k*11)
   for(let j=0;j<7;j++)rod(p,glow(0x6cbcd8,1.63),[0,4,0],[k*rand(-2,3),rand(9,16),1],.13)
  }
  person('wizard',.505,-9.2,'raise',3.26);party(.46,-1,3,'idle')
  for(let j=0;j<6;j++){
   const p=site(.328+j*.033,14+j%2*3),arms=[]
   for(let k=0;k<7;k++){
    const r=group(p)
    cone(r,0x477370,0,1.11,0,1.19-k*.14,1.04-k*.14,2.53)
    ball(r,0xb19977,-.81+k*.1,.69,.61,.41,.38,.34,7);bake(r);arms.push(r)
   }
   anim.push((u,t)=>{
    const h=windowed(u,.24+j*.019,.355+j*.019,.127)
    let x=0,y=-2.26
    for(let [i,r] of arms.entries()){
     const a=.22*i-.31+.39*sin(t*2.44+i*.56+j)
     r.position.set(x,y,0);r.rotation.z=a;r.scale.y=h
     x-=sin(a)*h*2.06;y+=cos(a)*h*2.06
    }
   })
  }
  passage(.558,.974,ebony,13,false,0x5caef5)
 }
 if(id===13){
  for(let i=0;i<25;i++){
   const u=.018+i*.04
   if(u>.443&&u<.61||u>.71&&u<.81)continue
   for(let k of sides){
    const p=set(u,k*13.26);column(p,0,0,38,0x535164);column(p,12*k,0,52,0x4b4857)
    if(i%3===1)lamp(p,0,5,1.42,.42,0x66acf0)
   }
   if(i%2===0)box(set(u),ebony,0,37,0,58,6,19)
  }
  arch(.074,ebony,20);passage(.206,.251,0x403c46,15)
  const tomb=set(.525,g.side*12)
  for(let j=0;j<3;j++)box(tomb,j===2?marble:stone,0,j*.79,0,5.3-j*.42,.85,9-j*.62)
  ring(tomb,gold,0,2.03,0,1,.14).rotation.x=PI/2
  const beam=cone(tomb,new T.MeshBasicMaterial({color:0xffefa5,transparent:true,opacity:.103,depthWrite:false}),0,21,0,5,1.24,40,12);beam.rotation.x=.146
  halo(tomb,0xf1ebbe,0,2.41,0,11)
  person('wizard',.513,g.side*9.4,'bow',3.5);person('friend',.538,g.side*9.4,'kneel',3.14)
  ent(.604,-g.side*17,1.3,false);march(.541,-g.side,13);march(.68,g.side,8)
  arch(.833,0x565360,18);passage(.876,.968,0x3e3642,13);beacon(set(.974,10))
 }
 if(id===14)chamber(c)
 if(id===15){
  for(let i=0;i<12;i++){
   const u=.045+i*.082,k=i%2?-1:1,p=set(u,k*17.5)
   cone(p,bark,0,12,0,2.6,1.38,31)
   cone(p,0xb28854,0,12,0,7,7.3,.52,14)
   tower(p,0,0,17,3.35,0xcaa66a,0xdcbc69)
   lamp(p,-k*4.42,9,0,.67)
  }
  arch(.25,marble,12)
  const q=set(.612,-11.45)
  cone(q,marble,0,1.06,0,1.13,2.42,2.43)
  cone(q,glow(0x68d9f1,1.72),0,2.32,0,2.29,2.29,.14)
  const lady=person('lady',.624,-10,'raise',3.86),bearer=person('bearer',.593,-9,'bow',3.32)
  const phial=group(root);ball(phial,glow(0xbeffff,4),0,0,0,.26,.56,.26);halo(phial,0x82ffff,0,0,0,5.73)
  anim.push(u=>{
   const r=ease(.481,.572,u);lady.pose('UpperArmR',-1.56);bearer.pose('UpperArmR',-1.47)
   phial.position.copy(lady.grip.getWorldPosition(V())).lerp(bearer.grip.getWorldPosition(V()),r)
  })
  sail(.875,15);sail(.932,-14)
 }
 if(id===16){
  for(let k of sides){
   const p=set(k===1?.579:.492,k*21.36,-1.31)
   p.rotation.y-=k*.32
   const c=solid(0xaaa695,{map:maps.stone,normalMap:maps.sn})
   cone(p,c,0,24,0,11.23,7.32,51,10)
   for(let j=0;j<10;j++){
    let a=j*.63;rod(p,c,[10.57*cos(a),1,10.57*sin(a)],[6.49*cos(a+.12),47,6.49*sin(a+.12)],1.19)
   }
   cone(p,c,0,3,0,14,13,7,9);ball(p,c,0,49,0,10.1,8.42,6.42)
   ball(p,c,0,60,0,5.42,7.31,5.31);cone(p,c,0,65.46,0,5.43,5.44,3.21,10)
   cone(p,c,0,54.53,4.6,.61,3.44,7.64,8);ball(p,c,0,60.3,5.38,1.02,1.97,1.3)
   for(let i of sides){
    box(p,0x5d615e,i*2.02,61.84,4.61,2.23,.61,.89)
    rod(p,c,[i*6.45,48,0],[i*8.13,39,6],3.92)
   }
   rod(p,c,[-k*8,39,6],[-k*11,52,12],3.01)
   ball(p,c,-k*11,54,11.97,3.41,4.6,2.23)
   for(let j=-2;j<=2;j++)rod(p,c,[-k*11+j,54,12],[-k*11+j*1.42,61-Math.abs(j)*.62,12],.73)
   rod(p,c,[k*7,40,5],[k*8.1,19,6],1.07)
  }
 }
}
