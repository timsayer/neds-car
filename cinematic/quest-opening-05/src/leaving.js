// The far side of the party hill doubles as the departure, seventeen years on.
// All four runners keep their identity from the garden to the opposite bank.
import {friends} from './cast.js'
import {frame,PI,ease,mix,clamp} from './route.js'
import {group,anchor,box,ball,cone,ring,bake,glow,halo} from './kit.js'
import {pier,far} from './encounters.js'
import {berth,swell} from './ferry.js'
const {sin,cos}=Math
function garden({root,stat,lamp,writing}){
 const bank=anchor(stat,892,14.2,-.13),porch=anchor(root,892,14.2,-.13)
 bank.rotation.y-=1.08;porch.rotation.y-=1.08
 const gold=glow(0xffb448,1.8),oak=0x673710
 ball(bank,0x425821,0,-1,-5,14,10,6,18)
 box(bank,0xc3955d,0,2.3,-.62,16,6.1,1.36)
 ball(bank,0x59732d,0,5.47,-1.26,9.8,1.58,2.47,18)
 const disk=(p,m,x,y,z,r)=>{cone(p,m,x,y,z,r,r,.19,36).rotation.x=PI/2}
 disk(bank,gold,0,2.42,.14,2.61)
 ring(bank,oak,0,2.42,.31,2.64,.29,40)
 const leaf=group(porch,-2.48,2.42,.49)
 disk(leaf,0x0b6037,2.48,0,0,2.49)
 for(let i=-5;i<=5;i++)box(leaf,0x104728,2.48+i*.431,0,.105,.026,2*Math.sqrt(6.05-(i*.431)**2),.035)
 ring(leaf,0x10391d,2.48,0,.12,2.29,.069)
 ball(leaf,0xe8ae3b,2.48,0,.22,.27,.27,.22)
 for(const k of [-1,1]){
  disk(bank,gold,k*5.81,2.81,.14,1.25)
  ring(bank,oak,k*5.81,2.81,.27,1.29,.17)
  for(const a of [0,PI/2])box(bank,oak,k*5.81,2.81,.29,2.49,.13,.14).rotation.z=a
  lamp(bank,k*3.61,3.09,.61,.36)
  for(let i=0;i<23;i++){
   const x=k*(3.18+i*.29)
   ball(bank,i%3?0x3d622b:0x537734,x,.33,.59,.64,.44+.33*sin(i),.58)
   ball(bank,[0xffcb4a,0xeb8158,0xf9eacf][i%3],x,.82+.25*sin(i),1.02,.125,.13,.14)
  }
 }
 writing(group(bank,0,0,1.3),'BAG END',5.96,5.2)
 const light=halo(porch,0xffc248,0,2.3,.42,9,.39)
 bake(leaf)
 return s=>{
  const open=ease(833,849,s)*(1-ease(885,899,s))
  leaf.rotation.y=-1.69*open
  light.visible=open>.1
 }
}

export function leaving(c){
 const {root,g,anim,person}=c,door=garden(c)
 const party=friends.map(name=>person(name,0,0,'run',2.36,0,0,group(root)))
 anim.push((u,t,dt,cam,s,cars)=>{
  door(s)
  const lap=cars[0]?.lap??1,field=cars.filter(car=>(car.lap??1)===lap)
  const count=Math.min(4,field.length||1)
  for(const [i,h] of party.entries()){
   const owner=field.find(car=>car.trip?.lap===lap&&car.trip.rank===i%count)
   const trip=owner?.trip,join=i===3,start=join?974:841+i*6
   const elapsed=trip?.landed==null?0:t-trip.landed
   h.p.visible=s>start&&s<far+39&&elapsed<1.55
   if(!h.p.visible)continue
   const out=ease(start,start+(join?15:34),s)
   const run=join?ease(start+12,start+43,s):ease(start+27,start+56,s)
   const side=join?-1:1,queue=(i%2?1:-1)*(5.67+1.5*Math.floor(i/2))
   const fret=ease(pier-53,pier-24,s),dash=Math.max(s,...field.map(a=>Math.min(pier,a.s)))
   let station=mix((join?1004:891)-4*out,Math.min(pier-2,dash+20-i*3.8),run)
   let x=mix(side*(join?13:14.2),side*(6.6+.7*i),out),up=.08
   x=mix(x,queue,fret)
   let face=side*mix(-1.11,-PI,run),leap=0,still=0
   if(trip){
    const v=(owner.s-g.start)/g.len,board=ease(0,.84,t-trip.boarded)
    const stepOff=ease(far-11,far-1,owner.s),off=ease(0,1.45,elapsed)
    const stack=Math.floor(i/count),shared=i%count+count<4
    const row=shared?(stack%2?.78:-.78):0
    const bow=g.start+berth(g,v)+4.95-2.38*Math.floor(stack/2)
    const bank=Math.sign(trip.dock)
    station=mix(pier-2,mix(bow,far+2.44+17*off,stepOff),board)
    x=mix(queue,mix(trip.dock+row,bank*(9.3+11*off)+row,stepOff),board)
    leap=sin(PI*board)+sin(PI*stepOff)
    still=board*(1-stepOff)
    up+=swell(v,t)+leap*2.68
    face=mix(PI,.14*cos(3*t+i),still)-bank*.88*stepOff
   }
   const pos=frame(station,x,up)
   h.p.position.set(pos.x,pos.y,pos.z)
   h.p.rotation.y=pos.yaw+face
   h.act=still>.94||(!trip&&station>=pier-2)?'idle':'run'
   const crouch=1-run
   h.pose('Torso',.14+.45*crouch+.25*leap,.08*sin(t*6+i))
   h.pose('Head',-.11-.26*crouch,.33*sin(3*t+i))
   if(!join&&!trip&&run<1){
    const step=sin(4.6*t+i*1.71+2.2*run)*(.24+.42*run)
    for(const k of [-1,1]){
     const side=k>0?'L':'R'
     h.pose('Thigh'+side,-step*k-.22*crouch)
     h.pose('Shin'+side,.26*crouch+Math.max(0,step*k))
     h.pose('UpperArm'+side,.85*step*k-.22,0,.18*k)
     h.pose('Forearm'+side,-.57-.43*run)
    }
   }
   if(leap>.1){
    h.pose('ThighR',-leap);h.pose('ShinR',.83*leap)
    h.pose('UpperArmL',-.84,0,1.22*leap);h.pose('UpperArmR',-.84,0,-1.22*leap)
   }else if(still>.94)h.pose('UpperArmR',-1.9,0,-.72-.46*sin(7*t+i))
  }
 })
}
