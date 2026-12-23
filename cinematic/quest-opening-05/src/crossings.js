// Trial only. Every visit looks into one world-space chamber, with the
// race roads structurally separate from the narrow breakaway stone span.
import {group,solid,cone,box,rod,glow,bake} from './kit.js'
import {PI} from './route.js'
import {furnace} from './furnace.js'
import {actionTime} from './action-time.js'
const {sin,cos,abs}=Math
export function threeCrossings(c){
 const {root,maps,center,passage,column,lamp,forge,anim}=c
 const pit=center(0,root),span=group(pit,-11,8,-10),fixed=group(span),walls=group(pit)
 const ash=solid(0x60545a,{map:maps.stone,normalMap:maps.sn}),trim=0xa76846,slate=0x3d3642
 const falling=[]
 forge(pit,0,-28,0,363,89)
 box(walls,slate,0,95,15,410,9,360)
 box(walls,slate,0,22,-95,380,206,13)
 for(let j=-5;j<=5;j++){
  const x=j*36-12
  cone(walls,ash,x,18,-81,11,8,163,8)
  for(const h of [1,38,71]){
   box(walls,slate,x,h,-81,21,3,20)
   box(walls,trim,x,h+1.62,-81,20,.37,18)
   box(walls,ash,x+18,h,-81,36,2,7)
   for(const k of [-1,1])rod(walls,ash,[x+k*5,h-16,-81],[x+k*17,h-1,-81],2.34,7)
  }
  for(let i=0;i<23;i++)box(walls,ash,x+6+i,1.2+1.6*i,-73,1.39,3.16,7.35)
  lamp(walls,x,4,-70,1.34,0xff7023)
  lamp(walls,x,41,-70,1.18,0xffae56)
 }
 for(const x of [-161,99])for(let i=0;i<6;i++){
  cone(walls,ash,x,20,i*30-27,19,12,166,8)
  column(walls,x+10,i*30-27,79,slate)
 }
 // Tapered haunches carry the approaches. Separate blocks break only
 // where the figure actually strikes, leaving the refuge intact.
 for(let j=-20;j<=18;j++){
  const loose=j>=-6&&j<=1,b=group(loose?span:fixed,j*4.64,0,0)
  const h=Math.max(0,abs(j+3)-5),drop=h*h*.058,depth=1.42+h*h*.073
  box(b,ash,0,-drop-depth/2,0,4.76,depth,5.23)
  for(let k=-1;k<=1;k++){
   box(b,k===0?0x937566:0x79584b,0,-drop-.17,k*1.74,4.66,.36,1.725)
   box(b,k===0?0x533d35:trim,k*1.52,-drop-.62,2.63,1.43,.364,.125)
  }
  if(loose){bake(b);falling.push([b,j])}
 }
 for(const k of [-1,1]){
  const x=-14+k*65
  cone(fixed,ash,x,-35,0,12,7,64,8)
  for(let j=0;j<7;j++)box(fixed,ash,x,-7.64-1.16*j,0,28-j*2.44,1.32,10-j*.34)
  for(let j=0;j<=24;j++){
   const a=PI*.5*j/24
   const p=group(fixed,-12+k*50*sin(a),-28+26*cos(a),0)
   if(j<5)continue
   p.rotation.z=-k*a
   box(p,ash,0,-.23,0,3.74,4,5.17)
   box(p,trim,0,-2.16,0,3.65,.28,5.26)
  }
  for(let j=0;j<6;j++){
   const p=group(walls,k*(73+j*2)-22,-15,-53)
   cone(p,slate,0,28,0,4,2,94,5)
   rod(p,trim,[0,40,0],[-k*12,50,0],.44,6)
  }
 }
 // Recessed mine mouths leave no cross-beam in the camera windows.
 for(const [a,b] of [[.004,.067],[.251,.35],[.514,.622],[.823,.968]])passage(a,b,ash,12,false,0xff914a)
 for(const [x,y,z] of [[-76,5,82],[43,5,82],[-76,9,47],[40,9,47],[35,3,12],[-87,3,12]]){
  cone(walls,ash,x,y-34,z,8.11,5.43,66,8)
  box(walls,slate,x,y-2.26,z,14,1.86,17)
  for(const k of [-1,1])rod(walls,ash,[x+k*3,y-15,z],[x+k*17,y-2,z],1.37)
  lamp(walls,x,y+1.47,z+7,.57,0xff7028)
 }
 bake(fixed);bake(walls)
 const beats=[]
 furnace({...c,anim:beats},span,falling)
 anim.push((u,...rest)=>{for(const fn of beats)fn(actionTime(u),...rest)})
}
