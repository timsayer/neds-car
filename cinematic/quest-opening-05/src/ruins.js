import {group,box,ball,cone,rod,ring,solid} from './kit.js'
import {form,lock} from './sculpt.js'
const {PI,sin,cos}=Math
const sides=[-1,1]
function dressed(maps){
 return [0x9c9b91,0xd2c8a8,0x77796e].map(color=>solid(color,{map:maps.stone,normalMap:maps.sn,flatShading:true}))
}
// A buried stone court. The platform steps into solid rock beneath
// the grass, with a stair rising between the two arms of the high seat.
export function highSeat(c,bank){
 const [stone,edge,rock]=dressed(c.maps),moss=0x596030
 const p=group(bank,-8.35,-.03,-.76)
 p.rotation.y=PI/2
 cone(bank,rock,0,-7.45,0,17.17,14.46,14.77,22)
 cone(p,rock,0,-1.75,0,7.35,6.34,4.21,17)
 for(let i=0;i<23;i++){
  const a=i*2*PI/23,h=.87+.71*sin(i*3.7)
  ball(p,i%3?rock:moss,6.31*sin(a),-.53,6.3*cos(a),1.33,h,1.33,7)
  const tile=group(p,5.4*sin(a),.31,5.4*cos(a))
  tile.rotation.y=a
  box(tile,i%3?stone:edge,0,.08,0,1.38,.26,1.81)
  if(cos(a)<.18&&i%5)box(tile,stone,0,.49,0,1.46,.68,1.21).rotation.z=.06*cos(i)
 }
 for(let n=0;n<7;n++){
  const h=.38+n*.39
  box(p,n%3?stone:edge,0,h/2+.27,-.79,8.73-.45*n,h,10.43-.82*n)
  box(p,edge,0,.28+h,4.39-.41*n,5.16,.085,.23)
 }
 // A squared back with a deeply recessed centre and steps to the lookout.
 box(p,rock,0,4.01,-1.65,5.75,2.12,3.44)
 box(p,edge,0,5.09,-1.22,5.69,.31,4.12)
 box(p,stone,0,6.29,-2.57,5.01,3.66,1.46)
 box(p,rock,0,6.59,-1.78,3.36,2.85,.37)
 ring(p,edge,0,6.77,-1.5,1.04,.123,16)
 for(const k of sides){
  box(p,stone,k*2.75,4.97,-.59,1.06,3.61,4.74)
  box(p,edge,k*2.75,6.88,-.62,1.24,.31,4.96)
  for(let i=0;i<4;i++){
   const x=k*(2.02+i*.58),h=9.19-i*1.05
   form(p,i%2?stone:edge,[[3.01,.54,.94,-2.76,x],[h-1.02,.45,.84,-2.78,x],[h+1,.14,.37,-2.94,x+k*.51]],5)
   lock(p,edge,[[.02,6.76,-1.35,.11],[k*1.04,7.16,-1.35,.13],[k*1.71,7.9,-1.48,.06]])
  }
  for(let j=0;j<5;j++)box(p,j%2?rock:stone,k*3.36,.61+.39*j,4.1-j*.49,1.02,1.07,.98)
  for(let i=0;i<25;i++)ball(p,i%3?moss:rock,k*(3.15+.45*sin(i*2.7)),.67+2.44*(1-i/25),.14+i*.175,.44,.22,.37,6)
 }
 for(let j=0;j<4;j++)rod(p,edge,[0,6.77,-1.25],[.81*sin(j*PI/2),6.77+.81*cos(j*PI/2),-1.25],.087)
}
// Weathertop. Keep the kart-facing arc low so the attack reads through
// the ruins from the first bend. The taller stones rise on the far arc.
export function watchHill(c,hill,stage){
 const [stone,pale,rock]=dressed(c.maps),lichen=0x45483b
 const {rand}=c
 form(hill,rock,[[-36,22,22],[-10,20.91,20.96],[-2,19.58,19.34],[-.18,18.01,18.21]],39,.054,10)
 for(let i=0;i<39;i++){
  const a=i*2*PI/39
  const h=rand(.65,2.32)
  const rib=group(hill,17.46*sin(a),-1.72,17.46*cos(a))
  rib.rotation.y=a
  for(let j=0;j<5;j++)box(rib,j%3?rock:stone,0,-3.45*j,0,3.81,3.76,3.43+.25*j).rotation.x=.12*sin(i+j)
  ball(rib,i%2?lichen:rock,.25,.55,0,2.1,h,1.68,7)
 }
 // Fragmented annular wall with missing courses and individual voussoirs.
 const centre=group(stage,13.56,-.31,.3)
 for(let j=0;j<46;j++){
  const a=j*PI/23,q=sin(a),d=cos(a)
  if(q<-.37)continue
  const ringWall=group(centre,14.08*q,0,14.08*d)
  ringWall.rotation.y=a
  const h=1+Math.floor((1+q)*1.34+Math.max(0,sin(4*a+.7))*5.1)
  for(let i=-2;i<h;i++){
   const b=box(ringWall,[stone,rock,stone,pale][(j+i+4)%4],.14*(i%2),.95*i,0,1.93,.938,2.44)
   b.rotation.z=.035*sin(j*5+i)
   if(i===h-1)b.rotation.x=rand(-.26,.26)
  }
  if(j%3===1)box(ringWall,rock,0,h*.48-.97,-1.28,.82,h+.74,.74)
 }
 for(let j=0;j<4;j++){
  const z=-10.44+j*6.08,p=group(stage,11.61,0,z)
  const height=[10,9,9,3][j]
  for(let i=-2;i<height;i++){
   const b=box(p,i%3?stone:rock,0,i*.93+.35,0,2.31,.91,2.17)
   b.rotation.y=rand(-.047,.047)
  }
  for(let k of sides){
   cone(p,rock,-1.17,height*.438,k*.84,.27,.243,height*.909,7)
   if(j<3)lock(p,pale,[[-1.37,7.2,k*.71,.22],[-1.51,7.95,k*.67,.249],[-1.28,8.86,k*.34,.103]])
  }
  for(const y of [.41,1.04,height*.93])box(p,y===1.04?stone:pale,0,y,0,2.94,.38,2.69)
  if(j<3)for(let i=0;i<(j===2?3:15);i++){
   const a=PI*(i+.5)/15,wedge=group(p,0,8.42+3.04*sin(a),3.04-3.04*cos(a))
   wedge.rotation.x=PI/2+a
   box(wedge,i===7?pale:stone,0,0,0,2.39,.661,1.56)
   box(wedge,rock,-1.21,0,.52,.39,.654,.32)
  }
  if(j===1)for(let i=0;i<6;i++)box(p,i%2?stone:rock,0,9.22+i*.91,0,2.04-i*.19,.9,1.94).rotation.z=.17*sin(i)
 }
 for(let j=0;j<145;j++){
  const a=j*2.4,r=rand(8.11,12.24),x=13.4+r*sin(a),z=r*cos(a)
  if(Math.hypot(x,z)<8.34||Math.hypot(x-13.4,z)>14)continue
  ball(stage,j%4?rock:lichen,x,.014,z,rand(.32,1.29),rand(.17,.88),rand(.54,1.43),6)
 }
 for(let i=0;i<29;i++){
  const a=2*PI*i/29,p=group(stage,7.15*sin(a),.01,7.15*cos(a))
  p.rotation.y=a
  box(p,i%3?stone:rock,0,0,0,1.53,.153,1.56)
  box(p,pale,0,.079,.49,1.4,.042,.11)
 }
}
