// The crew are visual actors. Their fire never changes the race simulation.
import {performer,plant} from './cast-library.js'
import {at,ease,PI,clamp} from './route.js'
import {limit} from './opening.js'
import {group,rod,cone,glow,bake,V} from './kit.js'
const {sin,cos}=Math
function missile(root,spear){
 const p=group(root),r=spear?.065:.037,l=spear?2.13:1.24
 rod(p,spear?0xc5834d:0xf1d4a6,[0,0,-l],[0,0,0],r,5)
 cone(p,glow(0xffd197,1.4),0,0,.08,r*2.25,0,r*6,5).rotation.x=PI/2
 cone(p,0xbd5337,0,0,-l,r*1.8,r,.31,5).rotation.x=PI/2
 bake(p);p.visible=false;p.name=spear?'Thrown spear':'Goblin arrow'
 return p
}
function shoot(c,a,origin,side,spear,target){
 const p=missile(c.root,spear),start=V(),end=V(),aim=V(),direction=V()
 const span=spear?18:13,arc=spear?1.9:.68
 let flying=false
 // Latch both ends on release. Steering afterwards can dodge a shot.
 return (d,cars)=>{
  if(d < -10||d>span){p.visible=flying=false;return}
  const wind=ease(-10,0,d)
  a.play(6,wind*.58+.42*ease(0,6,d),true)
  a.pose('UpperArmR',-2.52+1.14*wind,0,-.42)
  a.pose('ForearmR',-1.21*(1-wind))
  if(!flying||d<0){
   const hand=a.bone('HandR')||a.body
   hand.getWorldPosition(start)
   if(target){
    target.joint('Torso').getWorldPosition(end)
    end.y+=.44
   }else{
    const car=cars[0],x=clamp(car?.x||0,-3.6,3.6)
    const f=at(c.g,origin-(26-span)/c.g.len,x+side*.32,.84)
    end.set(f.x,f.y,f.z)
   }
  }
  flying=d>=0;p.visible=true
  const q=clamp(d/span)
  p.position.lerpVectors(start,end,q)
  p.position.y+=4*arc*q*(1-q)
  direction.subVectors(end,start)
  direction.y+=4*arc*(1-2*q)
  p.lookAt(aim.copy(p.position).add(direction))
 }
}
export function minePack(c,tunnels,party=[]){
 const {g,models,root}=c
 const source=Array.from({length:10},(_,i)=>models['g'+String(i+1).padStart(2,'0')])
 if(source.some(x=>!x))return false
 // Irregular groups occupy the floor, both walls and the roof. Each uses
 // the same tunnel width calculation as the adjacent ribs.
 const crew=[]
 function add(u,i,mode,side,shot=false,target){
  const p=group(root),seed=i*5.491+u*123,scale=1.16+.21*sin(seed)
  const a=performer(source[i%10],p,scale),phase=seed%6
  const fire=shot&&shoot(c,a,u,side,i%2===0,target)
  p.name='Mine guard';p.visible=false
  crew.push((v,t,cars)=>{
   const d=(v-u)*g.len
   p.visible=d>-84&&d<14
   if(!p.visible)return
   const clock=t*(.82+.13*cos(seed))+phase,angle=clock*.91
   const lunge=sin(angle),edge=limit(g.start+g.len*u)+1.36
   let x=side*(edge-.46),h=0,z=0,yaw=-side*.47,roll=0,clip=2
   if(mode===1){
    h=3.29+1.46*sin(angle);z=1.7*cos(angle)
    x=side*(edge-.04);roll=side*PI/2;yaw=side*1.14;clip=3
   }else if(mode===2){
    x=(edge-1.92)*lunge;h=7.31;z=1.58*cos(angle)
    yaw=Math.atan2(-cos(angle),sin(angle));roll=PI;clip=4
   }else if(!shot&&i%4===0&&!(c.id===13&&u>.55&&u<.69)){
    // Scurry across in front, then duck out of the driving line.
    const start=-39+7*sin(seed),cross=ease(start,start+23,d)
    x*=1-2*cross;z=1.29*cos(angle)
    yaw=-side*(.45+1.13*sin(PI*cross))
    clip=cross===1?7:2
   }else if(!shot){
    // Hold the flanks. Only the occasional runner crosses the road.
    clip=0;z=.21*cos(angle);x-=side*.31
   }
   const f=at(g,u-z/g.len,x,h)
   p.position.set(f.x,f.y,f.z)
   p.rotation.set(0,f.yaw,roll,'YXZ');a.body.rotation.y=yaw
   a.play(shot?0:clip,clock)
   if(fire)fire(d+26,cars)
   if(mode===0)plant(a.body)
  })
 }
 let n=0
 for(const [from,to] of tunnels){
  const count=Math.ceil((to-from)*g.len/6.75)
  for(let i=0;i<count;i++,n++){
   const u=from+(i+.5+.4*sin(n*7.47))*(to-from)/count
   const mode=i===2?0:[0,1,0,2,1,0,1,0,1][n%9]
   add(u,n,mode,cos(n*17.73)<0?-1:1,mode===0&&i===2)
  }
 }
 if(c.id===13){
  for(let i=0;i<12;i++,n++){
   const u=.38+i*.0256
   const target=i===3?party[0]:i===6?party[1]:null
   add(u,n,0,target?-1:u>.58?1:i%2?1:-1,!!target||i===8,target)
  }
 }
 c.anim.push((u,t,dt,cam,s,cars)=>{for(const animate of crew)animate(u,t,cars)})
 return true
}
