import * as T from 'three'
import {stageHazards,upcoming} from './hazards.js'
import {frame,clamp,ease,mix,windowed} from './route.js'
import {group,box,ball,rod,bake,anchor,glow,ring,model} from './kit.js'

// Reflective chevrons point towards the open line. Keep all new verge
// markers below hub height, or beyond the swept width of the vehicles.
export function dressCourse({id,root,stat,anim}){
 const zones=stageHazards(id)
 if(!zones.length)return
 const marks=group(root),amber=glow(0xffb536,1.4),ivory=glow(0xffefb0,1.13)
 for(const h of zones){
  const k=h.side
  if(h.outer){
   // A pair of cones leave room for either the inside or outside pass.
   for(const side of [-1,1]){
    const p=anchor(marks,h.from-4,k*(8.51+side*2.24),.06)
    for(const j of [-1,1])box(p,amber,0,0,j*.32,1.02,.037,.164).rotation.y=side*k*j*.73
   }
   continue
  }
  if(h.R){
   const foam=anchor(root,h.z,h.x,.064)
   for(let j=0;j<2;j++){
    const ringlet=ring(foam,0xe0f4ef,0,.08,0,h.R-1.04+j*.37,.058,23)
    ringlet.rotation.x=Math.PI/2
    anim.push((v,t)=>{ringlet.scale.setScalar(1+.071*Math.sin(3*t+j));ringlet.position.y=.035+.032*Math.sin(5*t+j)})
   }
  }
  for(const sign of k?[k]:[-1,1]){
   const side=h.R||!k?3.87:h.key==='pond'?3.67:5.26
   for(const gap of [23,16,9]){
    const f=frame(h.from-gap,side*sign)
    const p=anchor(marks,h.from-gap,side*sign,.083)
    p.rotation.set(f.pitch,f.yaw,f.bank,'YXZ')
    for(const j of [-1,1]){
     const strip=box(p,gap===23?ivory:amber,0,0,j*.33,1.05,.028,.184)
     strip.rotation.y=-sign*j*.73
    }
   }
  }
  if(h.key==='door'){
   for(const side of [-1,1]){
    const gate=anchor(marks,h.from+1,side*3.42)
    box(gate,0x563717,0,.39,0,.26,.92,.29)
    box(gate,amber,0,.73,0,.28,.14,.31)
    ball(gate,0xba883f,0,.91,0,.21,.18,.21)
   }
  }
  if(h.key==='bog'||h.key==='rim'||h.key==='pond'){
   for(let s=h.from;s<h.to;s+=4.5){
    const x=h.key==='pond'?4.74:h.key==='rim'?6.99:7.14
    const a=anchor(marks,s,k*x,.045)
    a.rotation.z=frame(s,k*x).bank
    box(a,h.key==='rim'?amber:ivory,0,0,0,.137,.068,1.31)
   }
  }
  if(h.key==='snow'||h.key==='rubble'){
   const snow=h.key==='snow'
   for(let i=0;i<14;i++){
    const p=anchor(marks,mix(h.from+1,h.to-1,i/13),k*(6.3+.27*Math.cos(i*3)),0)
    if(snow)ball(p,i%2?0xabc6db:0xd4e6f6,0,.14,0,1.2,.79+.37*Math.sin(i),1.76,7)
    else box(p,[0x86786b,0x686660,0xafa794][i%3],0,.26,0,1.41,.84,1.03).rotation.set(.21*i,.69*i,.26*i)
   }
  }
  if(h.key==='root'||h.key==='reach'){
   const rootHit=h.key==='root',s=(h.from+h.to)*.5
   for(let i=0;i<3;i++){
    const limb=anchor(root,s+(i-1)*3.41,8.4,.04)
    const pts=[[1.2,-.37,0],[.1,.4,.14],[-1.24,.85,.21],[-2.32,.48,-.28],[-3.13,.22,.1]]
    const tube=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)))
    model(limb,new T.TubeGeometry(tube,14,.238,7),new T.MeshStandardMaterial({color:rootHit?0x6d4528:0x317a71,roughness:rootHit?.94:.39}))
    if(!rootHit)for(let n=2;n<10;n++){
     const a=tube.getPoint(n*.1)
     ball(limb,0xdeb487,a.x,a.y+.154,a.z+.115,.139,.105,.136,6)
    }
    bake(limb)
    anim.push((u,t,dt,camera,station)=>{
     const amount=windowed(station,h.from-6,h.to+3,18)
     limb.scale.x=.31+amount*.69
     limb.rotation.z=-amount*(.12+.081*Math.sin(t*4+i))
    })
   }
  }
  if(h.key==='web'){
   const net=anchor(marks,h.from+3,7.2,.05)
   for(let i=0;i<7;i++)rod(net,0xc2c6db,[1,i*.83,0],[-2.1,.18+.18*i,-1+i*.37],.036)
   for(let j=0;j<3;j++)rod(net,0xefe8cf,[-1.56+j*.65,.05,1.5],[-1.39+j*.63,2.1+j,-1],.04)
  }
 }
 bake(marks)
}

// Visual offsets are transient. Rank, station and collision checks never
// consume the animation path, even when a kart goes over the edge.
export function setback(c,reduced){
 const e=c.incident
 if(!e)return {x:c.x,y:0,spin:0,roll:0}
 const t=e.time,k=e.sign,amount=ease(0,.69,t),fall=e.h.key
 let x=c.x,y=0,spin=0,roll=0
 if(fall==='pond'||fall==='bog'||fall==='rim'){
  x=mix(e.x,k*(fall==='rim'?24.5:fall==='pond'?11.7:10.5),amount)
  y=fall==='pond'?-2.12*amount:fall==='bog'?-3.19*ease(.34,1.14,t):-9*ease(.61,1.61,t)
  roll=-k*amount*(reduced?.12:.54)
 }else if(!e.h.R&&!reduced){
  spin=k*Math.sin(Math.PI*clamp(t/e.duration))*(fall==='reach'?1.24:fall==='door'?.27:.56)
 }
 return {x,y,spin,roll}
}

const cueText={pond:'Into the pond',door:'Clipped the doorway',rider:'Rider strike',root:'Caught by roots',reach:'Tentacle strike',bog:'Sinking into the marsh',web:'Caught in the web',rim:'Over the rim',snow:'Snowdrift',rubble:'Hit rubble'}
export function feedback(){
 const tag=document.createElement('div')
 tag.id='race-alert';tag.setAttribute('role','status');document.body.append(tag)
 let seen,previous
 return (c,id,mode,audio,driving)=>{
  const e=c.incident,h=upcoming(c,id,clamp(c.speed*1.85,32,76))
  let msg=''
  if(driving){
   if(c.wedged)msg=c.wedged>0?'← Steer left to rejoin':'Steer right to rejoin →'
   else if(e)msg=e.h.R?(mode<2?'Grounded on a boulder':e.sign>0?'← Steer left or reverse':'Steer right or reverse →'):e.h.outer?'Blocked by a rider':cueText[e.h.key]
   else if(h&&c.cleared!==h){
    const move=h.side===0?'Centre':h.side>0?'← Keep left':'Keep right →'
    msg=h.outer?(Math.abs(c.x)>4?'Rider  ·  Pass either side':''):h.label+'  ·  '+move
   }
   if(audio&&seen!==e&&e)audio.fx(e.h.key==='pond'||e.h.key==='bog'?'air':e.h.key==='reach'?'snarl':'skid',e.sign*.4,.38,1.13)
   if(audio&&previous===c&&c.jolt>.15&&!e&&!c.played)audio.fx('skid',0,.22,1.39)
   c.played=c.jolt>.15
  }
  previous=c;seen=e
  tag.hidden=!msg
  if(tag.textContent!==msg)tag.textContent=msg
  tag.classList.toggle('impact',!!(c.wedged||e))
 }
}
