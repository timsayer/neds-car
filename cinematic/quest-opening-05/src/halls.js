import {minePack} from './mines.js'
import {limit} from './opening.js'
import {bore,wrecks} from './shafts.js'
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
 wrecks(c)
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
 const defence=[reader,mourner]
 if(c.models.t06&&c.models.t07){
  const bow=person('legolas',u,0,'idle',3.1,0,-1.23,group(island,-5.36,0,4.38))
  const axe=person('gimli',u,0,'idle',3.1,0,-1.37,group(island,-7.02,0,.76))
  defence.splice(0,2,bow,axe)
  anim.push(v=>{
   for(const [i,guard] of defence.entries()){
    const cue=v-.03*i
    if(cue>.389&&cue<.467)guard.play(3,ease(.389,.467,cue),true)
    else if(cue>=.467&&cue<.542)guard.play(4,ease(.467,.542,cue),true)
   }
  })
 }
 motes(.526,16,.37,6,7,19,78,0xffd996,.29,'leaf')
 // He has left the tomb before the armed runner reaches the exit.
 const escort=person('wizard',.804,-9.76,'run',3.1,0,PI)
 anim.push((v,t)=>{
  reader.p.visible=v<.671
  escort.p.visible=v>=.671&&v<.928
  const q=.756+.097*ease(.625,.974,v),f=at(g,q,-limit(g.start+q*g.len)-.75,.02)
  escort.p.position.set(f.x,f.y,f.z);escort.p.rotation.y=f.yaw
  if(escort.p.visible)stride(escort,t,true)
 })
 for(let j=0;j<14;j++)box(set(.753+j*.008,-10.06),ash,0,-1.22,0,5.1,2.44,4.42)
 const tunnels=[[.018,.174],[.225,.345],[.716,.803],[.876,.987]]
 if(!minePack(c,tunnels,defence))swarm(c)
 for(const [a,b] of tunnels)bore(c,a,b)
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
 arch(.834,carving,18)
}
