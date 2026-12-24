import {swarm} from './hosts.js'
import {quarry} from './quarry.js'
import {stride} from './stride.js'
import * as T from 'three'
import {box,group,ball,cone,rod,ring,bake,glow,halo,solid,model,V} from './kit.js'
import {PI,TAU,at,windowed,ease} from './route.js'
import {plantFeet} from './feet.js'
import {signArt} from './sign.js'
const {sin,cos}=Math
const brass=0xbf8a4a,ash=0x333445,carving=0x777689
export function halls(c){
 const {set,site,center,root,anim,g,person,passage,arch,column,lamp,ent,march,motes,rand}=c
 const vault=center(0),granite=solid(0x7a7781,{map:c.maps.stone,normalMap:c.maps.sn})
 // Hide the outside world behind a continuous vault, even through the crossover.
 box(vault,ash,0,70,0,302,6,420)
 for(const k of [-1,1]){
  box(vault,ash,k*124,14,0,9,120,391)
  box(vault,ash,0,14,k*143,285,120,9)
 }
 for(let j=0;j<30;j++){
  const u=.016+j*.033
  if(u>.406&&u<.7||u>.716&&u<.812||u>.09&&u<.21)continue
  for(let k of [-1,1]){
   const a=set(u,k*14.55)
   column(a,0,0,39,0x535266)
   for(let y of [1.86,11,24.7,29,32])box(a,y===11?brass:carving,0,y,0,4.12,.56,4.12)
   for(let d of [-1,1])rod(a,carving,[1.36*d,2.11,1.41],[1.36*d,28,1.41],.25)
   for(let layer=1;layer<=2;layer++)column(a,k*layer*11,0,48,ash)
   rod(a,ash,[0,25,0],[-k*14.6,35,0],1.54)
   lamp(a,-k*1.76,5.84,.4,.52,j%3?0xf68e35:0x8fdcff)
   if(j%3===0)box(a,granite,k*18,1,0,2.31,83,21.6)
  }
  box(set(u),ash,0,39,0,65,4.3,21)
 }
 // Loaded skips rattle across the open shafts overhead. Animate only
 // the trucks and the short showers of sparks under their wheels.
 for(const [u,side] of [[.174,1],[.35,-1],[.855,1]]){
  const deck=set(u),train=site(u),hot=glow(0xffb02d,2.1)
  for(const k of [-1,1]){
   box(deck,ash,0,8.1,k*1.21,49,.66,.51)
   box(deck,brass,0,8.48,k*1.21,49,.14,.31)
   rod(deck,carving,[k*15,-1,0],[k*9,8,0],.64)
   rod(deck,carving,[k*15,0,0],[k*15,19,0],.96)
   box(deck,ash,k*15,8.09,0,1.22,1.21,5)
  }
  for(let i=-10;i<=10;i++)box(deck,0x614636,i*2.23,7.86,0,.46,.47,3.8)
  const load=group(train)
  for(let i=-1;i<=1;i++){
   const cart=group(load,i*5,0,0)
   box(cart,0x513727,0,1.91,0,4.26,1.98,2.97)
   for(let k of [-1,1]){
    box(cart,brass,0,1.84,k*1.46,4.45,.26,.2)
    for(let d of [-1,1])cone(cart,0x262231,1.28*k,.59,1.24*d,.63,.63,.38,12).rotation.x=PI/2
   }
   for(let j=0;j<10;j++)ball(cart,j%3?0x372932:hot,1.52*sin(j*4),2.86,.78*cos(j*4),.68,.61,.6,6)
  }
  bake(load)
  const sparks=Array.from({length:22},()=>box(train,hot,0,0,0,.052,.33,.056))
  anim.push((v,t)=>{
   train.visible=v>u-.2&&v<u+.04
   if(!train.visible)return
   train.position.y=at(g,u).y+8.56
   const travel=side*(((t*.35+u*3)%1)*56-28)
   load.position.x=travel
   for(const [i,m] of sparks.entries()){
    const f=(t*1.91+i*.731)%1
    m.position.set(travel-side*(f*7-i%3*5+5),.32-6*f*f,1.4+f*cos(i))
    m.rotation.z=side*(1.2-f)
   }
  })
 }
 // A raised island inside the climbing curve. The stonework, actors and
 // inscription use the same level surface, independent of the road gradient.
 const u=.527,island=site(u,19.2,-.16),floor=group(island)
 cone(floor,granite,0,-22,0,9.4,10.2,44,24)
 for(let r of [5,8.1,9.96])ring(floor,brass,0,.024,0,r,.083,48).rotation.x=PI/2
 const vaultTop=group(floor,1.12,0,0)
 vaultTop.rotation.y=-.58
 for(let j=0;j<4;j++)box(vaultTop,j===3?0xffead1:0xcac5b5,0,.36+j*.78,0,8-j*.35,.8,5.9-.46*j)
 box(vaultTop,brass,0,2.25,0,7.22,.17,5.25)
 const plaque=model(vaultTop,new T.PlaneGeometry(5.91,1.36),signArt('B A L I N'),0,1.49,2.93)
 for(let k of [-1,1]){
  rod(vaultTop,0x9b712d,[-k*1.87,3.17,1.42],[k*1.87,3.17,-1.42],.094)
  cone(vaultTop,brass,k*1.78,3.22,-1.42,.49,.28,.29,5)
 }
 ring(vaultTop,brass,0,3.19,0,1.56,.091).rotation.x=PI/2
 const beam=cone(floor,new T.MeshBasicMaterial({color:0xffe6b0,transparent:true,opacity:.105,depthWrite:false}),3.31,25,0,5.8,1.73,48,20)
 beam.rotation.z=-.122
 bake(floor)
 const sun=new T.PointLight(0xffdfa0,448,26,1.5)
 sun.position.set(-2,7.33,2);island.add(sun)
 halo(island,0xffdd95,0,4.2,0,13,.4)
 const mourner=person('friend',u,0,'idle',3.25,0,-2.68,group(island,2.15,0,5.6))
 const reader=person('wizard',u,0,'bow',3.7,0,.43,group(island,-4.66,0,-3.77))
 anim.push(v=>{
  const kneel=windowed(v,.428,.49,.041),turn=ease(.476,.539,v)
  mourner.pose('ThighR',-1.39*kneel);mourner.pose('ShinR',1.56*kneel)
  mourner.pose('Torso',.64*kneel);mourner.body.position.y=-1.05*kneel
  reader.body.rotation.y=.43-2.2*turn;if(v<.455)reader.sample('Read',1-ease(.455,.31,v)*.5,true)
  else reader.sample('DrawSword',.555*ease(.455,.57,v),true)
 })
 for(let j=0;j<16;j++){
  const a=TAU*j/16
  const h=group(vault,14*cos(a),0,14*sin(a))
  column(h,0,0,65,ash);lamp(h,0,24,1.58,.59,0xffaf4c)
 }
 const gate=set(.613,-23)
 box(gate,ash,0,-13,0,27,25.68,34)
 for(const k of [-1,1]){
  box(gate,granite,-6,7.4,k*9,10,17,4)
  box(gate,brass,-1,9,k*9,.56,1,4.32)
 }
 box(gate,ash,-6,16,0,10,3,21)
 quarry(c)
 swarm(c)
 motes(.526,16,.37,6,7,19,78,0xffd996,.29,'leaf')
 // He has left the tomb before the armed runner reaches the exit.
 const escort=person('wizard',.804,-9.76,'run',3.1,0,PI)
 anim.push((v,t)=>{
  reader.p.visible=v<.671
  escort.p.visible=v>=.671&&v<.928
  const q=ease(.625,.974,v),f=at(g,.775+.045*q,-9.76,.02)
  escort.p.position.set(f.x,f.y,f.z);escort.p.rotation.y=f.yaw
  if(escort.p.visible)stride(escort,t,true)
 })
 for(let j=0;j<14;j++)box(set(.753+j*.008,-10.06),ash,0,-1.22,0,5.1,2.44,4.42)
 // A low working adit gives way to shafts, landings and a vaulted hall.
 passage(.009,.112,granite,8.92,false,0xfca04e)
 for(let j=0;j<12;j++){
  const frame=set(.012+j*.0088),timber=0x5e3928
  for(const k of [-1,1]){
   box(frame,timber,k*8.61,3.85,0,.59,8.56,.66)
   rod(frame,timber,[k*8.58,4.81,0],[k*5.12,7.94,0],.381,5)
   for(const y of [2,5,7.36])box(frame,0x373035,k*8.61,y,0,.66,.27,.72)
  }
  box(frame,timber,0,7.824,0,17.8,.661,.67)
  if(j%3===2){
   const cart=group(frame,(j%2?1:-1)*7.94,.09,0)
   box(cart,0x644331,0,1,0,1.64,1.12,2.57)
   for(const k of [-1,1]){
    box(cart,brass,0,1.06,k*.96,1.77,1.32,.096)
    for(const l of [-1,1])cone(cart,0x312725,k*.82,.339,l*.89,.421,.421,.157).rotation.z=PI/2
   }
   for(let i=0;i<8;i++)ball(cart,i%3?0x343339:0xb58854,.37*sin(i*4),1.5,.821*cos(i*5),.53,.48,.45,5)
  }
 }
 passage(.212,.252,ash,15)
 const shaft=set(.33)
 for(const k of [-1,1]){
  for(const j of [0,1,2,3]){
   const p=group(shaft,k*24,j*8.8,0),dir=j%2?1:-1
   for(let i=0;i<22;i++)box(p,granite,0,.4*i,dir*(i-10.5)*1.26,4.14,1.21,1.31)
   box(p,carving,0,8.37,dir*15.56,5.1,1.39,4.55)
   box(p,ash,0,-.68,dir*15.56,3.31,17.51,3.62)
   lamp(p,-k*2,9.54,dir*14.41,.55,0xf69b39)
  }
  rod(shaft,carving,[k*21,3,15.6],[k*6,16,15.6],1.05,7)
 }
 box(shaft,granite,0,16.91,15.56,49,1.77,4.51)
 for(let j=-5;j<=5;j++)lamp(shaft,j*3.5,18.22,13.6,.27,0x8fcfff)
 arch(.834,carving,18);passage(.866,.998,0x362c38,13,false,0xff662c)
}
