// Five travelling trees. The root fans stay on the ground while the
// trunk shifts its weight between steps. The same trees reach the siege.
import {group,ball,cone,rod,bake,random} from './kit.js'
import {form,lock} from './sculpt.js'
import {at,ease,PI} from './route.js'
import {attackTower} from './elder-action.js'
const {sin,cos}=Math
const species=[
 ['Silver birch',0xc9c5ab,0x748243,1.14,.71,11],
 ['Scots pine',0x754234,0x234938,1.32,.86,14],
 ['Pollarded oak',0x533829,0x718336,.94,1.32,12],
 ['Weeping ash',0x615641,0x516b36,1.08,.96,10],
 ['Rowan',0x6d4939,0x9b692b,.85,.78,9]
]
export function marcher(c,index,u,x){
 const [name,wood,leaf,height,width,count]=species[index],rng=random(188+index)
 const p=c.site(u,x),trunk=group(p,0,4.75),head=group(trunk,0,5.25,.35)
 p.name=name;p.scale.set(width,height,width)
 const body=group(trunk),face=group(head)
 form(body,wood,[[-.48,1.8,1.23],[.94,1.42,1.07],[2.44,1.31,1.19,-.22],
  [3.99,2,1.25],[5.08,1.31,1.12,.15]],21,.13,8)
 for(let i=0;i<15;i++){
  const a=i*2.4
  lock(body,i%3?wood:0x453527,[[sin(a)*1.79,-.4,cos(a)*1.24,.23],[sin(a+.19)*1.31,2,cos(a+.19)*1.18-.15,.15],[sin(a)*1.92,4.16,cos(a)*1.24,.07]])
 }
 ball(face,wood,0,.27,0,1.52,2.07,1.29,14)
 lock(face,wood,[[0,1,1,.29],[0,.18,1.48,.36],[.16,-.39,1.83,.12]])
 for(const k of [-1,1]){
  ball(face,0x231e14,.64*k,.37,1.11,.48,.28,.26)
  ball(face,0xffcd70,.64*k,.37,1.3,.21,.13,.09)
  lock(face,wood,[[.1*k,.52,1.27,.19],[.7*k,.85,1.21,.31],[1.57*k,1.06,.83,.08]])
  for(let j=0;j<5;j++)lock(face,j%2?leaf:wood,[[k*.26*j,-.52,1.1,.19],[k*.38*j,-1.21,1.26,.16],[k*.42*j,-rng(1.5,3.7),1.45,.02]])
 }
 for(let j=0;j<count;j++){
  const a=j*2.4,y=rng(2.7,5.6),r=index===1?1.9: index===2?5.23:rng(2.3,4.25)
  const X=r*sin(a),Z=r*cos(a)
  lock(face,wood,[[.7*sin(a),1,.57*cos(a),.48],[X*.65,y*.48,Z*.52,.32],[X,y,Z,.16],[X*1.18,y+1.26,Z*1.32,.025]])
  if(index===1)cone(face,leaf,X*.54,y,Z*.54,2.05,.12,3.46,8)
  else ball(face,j%4?leaf:0x45582d,X,y,Z,rng(1.2,2.24),rng(.85,1.65),1.85,7)
  if(index===3)for(let k=0;k<5;k++)lock(face,leaf,[[X,y,Z,.19],[X*1.26,y-1.26,Z+k*.25,.12],[X*1.31,y-rng(3,7),Z+k*.26,.03]],4)
  if(index===4)for(let k=0;k<5;k++)ball(face,0xc44122,X+.21*k,y-1,Z+.15*k,.18,.21,.18,5)
  if(!index)rod(body,0x312925,[-1,j*.37,1.08],[-.1,j*.37+.1,1.21],.066)
 }
 bake(body);bake(face)
 const limbs=[-1,1].map(k=>{
  const hip=group(p,k*.91,4.7),arm=group(trunk,k*1.79,3.82),upper=group(arm),elbow=group(arm,k*.82,-3,.35)
  lock(hip,wood,[[0,.43,0,.95],[k*.42,-1.87,.33,.78],[k*.25,-4.19,0,.54]],10)
  for(let j=-2;j<=2;j++)lock(hip,wood,[[k*.25,-3.62,0,.45],[.39*j,-4.38,.64,.32],[.63*j,-4.65,1.9-.24*j*j,.07]])
  lock(upper,wood,[[0,.33,0,.78],[k*.76,-1,.25,.65],[k*.82,-3.2,.35,.49]],11)
  lock(elbow,wood,[[0,.27,0,.55],[k*.31,-1.52,.18,.46],[0,-2.5,.96,.59]],10)
  for(let j=-2;j<=2;j++)lock(elbow,wood,[[0,-2.3,.81,.23],[j*.27,-3.28,1.35,.16],[j*.27,-3.56,1.88,.06]])
  bake(hip);bake(upper);bake(elbow)
  return {hip,arm,elbow}
 })
 if(c.id===22){
  const ground=c.set(u,x)
  ball(ground,0x463d33,0,-4,0,5,4.1,5)
  // Preserve the release point used by the siege physics.
  const grip=group(limbs[0].elbow,0,-2.72,1.37)
  attackTower(c,p,{Crown:head,Trunk:trunk,Reach:limbs[0].arm,Elbow:limbs[0].elbow,Bough:limbs[1].arm},ground,u,Math.sign(x),false,grip)
 }else c.anim.push((v,t)=>{
  const d=(v-u)*c.g.len
  p.visible=d>-105&&d<36
  if(!p.visible)return
  const travel=17*ease(-111,31,d),phase=travel*.88+index
  const f=at(c.g,u+(travel-8)/c.g.len,x-Math.sign(x)*travel*.13)
  p.position.set(f.x,f.y-.12,f.z);p.rotation.y=f.yaw+PI+Math.sign(x)*.19
  trunk.rotation.z=.055*cos(phase);head.rotation.y=.55*Math.sign(x)+.11*sin(t)
  for(const [j,{hip,arm,elbow}] of limbs.entries()){
   const stride=(j?1:-1)*sin(phase)
   hip.rotation.x=.36*stride;arm.rotation.x=-.49*stride;elbow.rotation.x=-.38+.16*stride
  }
 })
}
export function canopy(c){
 const rand=random(197),bark=0x392e26
 for(let i=0;i<24;i++)for(const k of [-1,1]){
  const u=(i+rand(.05,.9))/24,y=rand(14.5,19.7)
  const p=c.set(u,k*rand(11.6,14.5))
  const gap=k<0&&((u>.18&&u<.42)||(u>.6&&u<.8))
  const away=gap?k*13:0
  lock(p,bark,[[away,-3,0,3.4],[away,4,1,1.94],[away-k*1.7,10,0,1.69],[-k*7,y-1,1,1.21],[-k*15,y,2,.38],[-k*19,y+1,4,.04]],9)
  for(let j=0;j<6;j++){
   const x=-k*(5+2*j),z=rand(-3,3)
   ball(p,j%2?0x193e2b:0x284526,x,y+1,z,4.2,2.9,4.22,7)
   ball(p,0x65743b,x,y-.83,z,1.71,.55,2.12,6)
   lock(p,j%2?0x60713c:0x465734,[[x,y-.3,z,.21],[x+.42,y-2,z+.2,.14],[x+.18,rand(9.3,y-2.22),z+.5,.016]],5)
   if(!gap)ball(p,0x82835b,1.56*-k,j*1.45,1+.47*sin(j),.52,.88,.57,6)
  }
 }
}
