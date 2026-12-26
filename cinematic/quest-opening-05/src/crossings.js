import {minePack} from './mines.js'
// Every visit looks into one world-space chamber, with the
// race roads structurally separate from the narrow breakaway stone span.
import {group,solid,cone,box,rod,glow,bake} from './kit.js'
import {PI} from './route.js'
import {bore} from './shafts.js'
import {deckY,slopeAt} from './span.js'
import {furnace} from './furnace.js'
import {actionTime} from './action-time.js'
const {sin,cos,abs}=Math
export function threeCrossings(c,pit,ash){
 const {column,lamp,anim}=c
 const span=group(pit,-11,8,-10),fixed=group(span),walls=group(pit)
 const trim=0xa76846,slate=0x3d3642,falling=[]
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
 // Rock abutments rise from the floor of the rift. Embed each end
 // behind the doorsill, with stairs leading on into a recessed gate.
 for(const k of [-1,1]){
  const abut=group(fixed,-11.6+k*64.96,deckY(-11.6+k*64.96),0)
  box(abut,ash,k*13,-28,0,32,56,19)
  for(let j=-3;j<=3;j++){
   const z=j*3.21
   cone(abut,j%2?slate:ash,k*(9+Math.abs(j)*1.64),-12,z,6,2.6,43+j%3,6)
  }
  for(let i=0;i<6;i++)box(abut,0x937566,k*(1.2+i*1.1),.27*i,0,1.13,.55,8.83)
  for(const d of [-1,1]){
   box(abut,slate,k*6,9,d*6,6.3,26,4)
   for(const y of [1,2,13,15,19])box(abut,trim,k*6,y,d*6,6.92,.37,4.42)
   rod(abut,ash,[k*5,10,d*5],[k*5,15,0],1.63,7)
   lamp(abut,k*2.8,4,d*5.67,.57,0xff8a39)
  }
  box(abut,0x1a1723,k*7.4,8,0,1.2,14,9)
  box(abut,slate,k*6,18,0,7,7,16)
  // Masonry grows into the hillside on each bank. Curved corbels
  // stop short of the fracture so there is clear air under the gap.
  for(let j=0;j<14;j++){
   const a=j/14,x=-11.6+k*(61-a*40),y=deckY(x)
   const low=-39+39*Math.sqrt(1-((x+11.6)/64)**2)
   box(fixed,ash,x,(low+y)/2-2,0,3.3,y-low+1.6,6.3)
   box(fixed,trim,x,low-2.27,0,3.65,1.04,6.57).rotation.z=-k*(1.2-.98*a)
  }
 }
 for(let j=-16;j<=11;j++){
  const x=j*4.64,loose=j>=-6&&j<=1
  const b=group(loose?span:fixed,x,deckY(x),0)
  b.rotation.z=slopeAt(x)
  box(b,ash,0,-1.34,0,4.86,2.45,6.71)
  for(let k=-1;k<=1;k++){
   box(b,k===0?0xaba092:0x80665b,0,-.17,k*2.29,4.69,.36,2.28)
   if(k){
    box(b,trim,0,-.65,k*3.37,4.75,.29,.3)
    box(b,0x93624b,0,-1.58,k*3.37,1.09,1.09,.27).rotation.z=PI/4
   }
  }
  if(loose){bake(b);falling.push([b,j])}
 }
 // Close the sightline completely between passes. Mouths stay clear
 // of the bow of the chase camera at both ends of each pass.
 const tunnels=[[.004,.067],[.251,.35],[.514,.619],[.827,.968]]
 minePack(c,tunnels)
 for(const [a,b] of tunnels)bore(c,a,b,true)
 for(const [x,y,z] of [[-76,9,82],[43,9,82],[-76,6,47],[40,6,47],[35,3,12],[-87,3,12]]){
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
