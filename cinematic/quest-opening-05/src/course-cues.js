import {sinking} from './marsh-motion.js'
import {lash,slides,localStone,pier} from './encounters.js'
import * as T from 'three'
import {stageHazards,upcoming} from './hazards.js'
import {frame,clamp,ease,mix,windowed} from './route.js'
import {group,box,ball,rod,bake,anchor,glow,ring,model} from './kit.js'

// Reflective chevrons point towards the open line. Keep all new verge
// markers below hub height, or beyond the swept width of the vehicles.
export function dressCourse({id,root,stat,anim}){
 const zones=stageHazards(id)
 for(const h of slides)if(h.id===id)rollingStone(root,anim,h)
 if(!zones.length)return
 const marks=group(root),amber=glow(0xffb536,1.4),ivory=glow(0xffefb0,1.13)
 for(const h of zones){
  const k=h.side
  if(h.horse||h.key==='giant'||h.key==='club'||h.key==='door')continue
  if(h.label==='Tentacle'){
   tendril(h,root,anim)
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
  if(h.key!=='bog')for(const sign of k?[k]:[-1,1]){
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
  if(h.key==='ledge'||h.key==='lake'||h.key==='bog'||h.key==='rim'||h.key==='pond'||h.key==='river'||h.key==='harbour'){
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
     limb.scale.x=.31+amount*(rootHit?1.68:.69)
     limb.rotation.z=-amount*(.12+.081*Math.sin(t*4+i))
    })
   }
  }
  if(h.key==='web'){
   // Keep the inner fringe one kart radius outside the trigger line.
   const reach=h.edge+1.1
   for(const s of [h.from,h.to-1]){
    const net=anchor(marks,s,k*reach,.04)
    net.scale.x=k
    const w=9.9-reach
    const spoke=(n,r)=>[w*(1-r*Math.cos(n)),3.62+r*3.56*Math.sin(n),.85*r*r]
    for(let i=0;i<=10;i++){
     const a=(i-5)*Math.PI/10
     rod(net,ivory,spoke(a,0),spoke(a,1),.042,5)
     if(i)for(const r of [.28,.53,.76,1])rod(net,0xcdd6ef,spoke(a,r),spoke(a-Math.PI/10,r),.035,5)
    }
    for(let j=0;j<5;j++)rod(net,0xeaf1ff,spoke(-j*.26,1),[j*.32,.08,0],.044,5)
   }
   for(const hgt of [.48,1.16,1.83]){
    const a=frame(h.from,k*reach,hgt),b=frame(h.to,k*reach,hgt)
    rod(marks,0xcdd6ef,[a.x,a.y,a.z],[b.x,b.y,b.z],.035)
   }
  }
 }
 bake(marks)
}

// Visual offsets are transient. Rank, station and collision checks never
// consume the animation path, even when a kart goes over the edge.
export function setback(c,reduced){
 const e=c.incident
 if(!e||e.respawned)return {x:c.x,y:0,spin:0,roll:0}
 const t=e.time,k=e.sign,amount=ease(0,.69,t),fall=e.h.key
 let x=c.x,y=0,spin=0,roll=0
 if(fall==='ferry'){y=-2.28*ease(.04,.69,t);roll=.41*amount}
 else if(fall==='bog')return sinking(e,reduced)
 else if(['pond','rim','river','harbour','lake','ledge'].includes(fall)){
  x=mix(e.x,k*(fall==='rim'?24.5:fall==='pond'?11.7:10.5),amount)
  y=fall==='pond'?-2.12*amount:fall==='harbour'||fall==='lake'?-3.19*ease(.34,1.14,t):-9*ease(.61,1.61,t)
  roll=-k*amount*(reduced?.12:.54)
 }else if(fall==='club'){
  y=0
 }else if(fall==='root'){
  x=mix(e.x,5.7,ease(0,.54,t));roll=reduced?0:.18*Math.sin(9*t)
 }else if(fall==='web'){
  roll=reduced?0:.048*Math.sin(25*t)*ease(1.1,1.45,t)
 }else if(!e.h.R&&!reduced){
  spin=k*Math.sin(Math.PI*clamp(t/e.duration))*(e.h.label==='Tentacle'?1.24:fall==='door'?.27:.56)
 }
 return {x,y,spin,roll}
}

const cueText={lake:'Into the lake',ledge:'Over the ledge',ferry:'Missed the ferry · Try again',hook:'Tentacle strike',lash:'Tentacle strike',club:'Squashed by the hammer',river:'Into the river',harbour:'Over the quay',orthanc:'Crushed by a boulder',volcanic:'Volcanic rock',pond:'Into the pond',door:'Clipped the doorway',rider:'Rider strike',root:'Caught by roots',reach:'Tentacle strike',bog:'Sinking into the marsh',web:'Caught in the web',rim:'Over the rim',snow:'Snowdrift',rubble:'Hit rubble'}
export function feedback(){
 const tag=document.createElement('div')
 tag.id='race-alert';tag.setAttribute('role','status');document.body.append(tag)
 let seen,previous
 return (c,id,mode,audio,driving)=>{
  const e=c.incident,h=upcoming(c,id,clamp(c.speed*1.85,32,76))
  let msg=''
  if(driving){
   const rock=localStone(c,id)
   if(c.wedged)msg=c.wedged>0?'← Steer left to rejoin':'Steer right to rejoin →'
   else if(e?.h.key==='bog')msg=e.respawned?'Back on track · Get ready':'Dead Marshes · Drive in '+Math.ceil(e.duration-e.time-1e-9)+'s'
   else if(e)msg=e.h.R?(mode<2?'Grounded on a boulder':e.sign>0?'← Steer left or reverse':'Steer right or reverse →'):e.h.key==='giant'?'Caught by the oliphaunt':e.h.horse?'Blocked by a rider':cueText[e.h.key]
   else if(c.clutch>0)msg='Doorway jam!'
   else if(id===2&&c.s>=pier-39&&c.s<pier)msg=c.waiting?'Next ferry arriving':'Aim for a raft'
   else if(rock?.show&&rock.s>c.s-1&&rock.s-c.s<72)msg=rock.h.label+' · '+(rock.lane>1?'← Keep left':rock.lane< -1?'Keep right →':'Pass either side')
   else if(h&&h.key!=='door'&&(h.key!=='bog'||Math.abs(c.x)>3.45)&&c.cleared!==h){
    const move=h.side===0?'Centre':h.side>0?'← Keep left':'Keep right →'
    msg=h.key==='giant'?(c.battle?.fell!=null?'Falling oliphaunt · Go left':'Through the legs or round the sides'):h.horse?(Math.abs(c.x-h.x)<4?'Riders · Find a gap':''):h.label+'  ·  '+move
   }
   if(audio&&seen!==e&&e)audio.fx(['pond','bog','river','harbour','ferry','lake'].includes(e.h.key)?'air':e.h.key==='reach'?'snarl':'skid',e.sign*.4,.38,1.13)
   if(audio&&previous===c&&c.jolt>.15&&!e&&!c.played)audio.fx('skid',0,.22,1.39)
   c.played=c.jolt>.15
  }
  previous=c;seen=e
  // Leave the crowns and the central gate clear during the approach.
  tag.style.left=id===16&&h?.R?(h.side>0?'28%':'72%'):''
  tag.hidden=!msg
  if(tag.textContent!==msg)tag.textContent=msg
  tag.classList.toggle('impact',!!(c.wedged||e))
 }
}

function tendril(h,root,anim){
 const k=h.side
 for(let i=-1;i<=1;i++){
  const s=(h.to+h.from)*.5+i*2.05,p=anchor(root,s,k*8.45)
  const pts=[[2,-1,0],[.3,.53,.3],[-1.41,1.7,.76],[-3.82,1.32,0],[-6.42,.38,-.31],[-7.68,.4,0],[-8.04,1.06,.56]]
  const path=new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a)))
  model(p,new T.TubeGeometry(path,23,.36,9),new T.MeshStandardMaterial({color:0x326961,roughness:.27}))
  for(let n=2;n<=16;n++){
   const a=path.getPoint(n/17)
   ball(p,0xe6ba8e,a.x,a.y+.15,a.z+.29,.165,.169,.108,7)
   ball(p,0x723124,a.x,a.y+.16,a.z+.378,.088,.089,.033,6)
  }
  bake(p)
  const spray=group(anchor(root,s,0,.03))
  ring(spray,0x9de6ee,0,0,0,.84,.045,17).rotation.x=Math.PI/2
  for(let j=0;j<10;j++)ball(spray,0xd1faff,Math.sin(j*2.4),.29+.37*Math.sin(j)**2,Math.cos(j*2.4),.06,.18,.06,5)
  bake(spray)
  anim.push((u,t,dt,cam,s,cars)=>{
   const {hide,lift,slam,phase}=lash(h,t,cars[0]?.seed)
   p.visible=hide<.98
   p.scale.set(k*(1-.78*hide),1+.36*lift,1)
   p.position.y=frame(h.from+((h.to-h.from)*.5+i*2.05),k*8.45).y-4.25*hide
   p.rotation.z=-k*(lift*(1.04+.24*Math.sin(t*11+i))+.14*slam*Math.sin(phase*21))
   p.rotation.y=frame((h.to+h.from)*.5+i*2.05,k*8.45).yaw+k*lift*.36*Math.sin(t*8+i)
   spray.visible=slam>0||lift>.1
   spray.scale.setScalar(.1+2.56*slam+lift)
   spray.position.y=slam?Math.sin(Math.PI*slam)*1.24:.03
   spray.position.x=k*(lift?7.72:3.5)
  })
 }
}

function rollingStone(root,anim,h){
 const obj=group(root),rock=new T.Mesh(new T.DodecahedronGeometry(1.45,1),new T.MeshStandardMaterial({
  color:h.id===33?0x472b26:0x665346,flatShading:true,roughness:.93}))
 obj.add(rock)
 for(let i=0;i<9;i++)ball(rock,h.id===33?glow(0xff5608,2.1):0x9c8666,
  1.39*Math.sin(i*2.55),.29*Math.cos(i*1.71),1.35*Math.cos(i*2.55),.12,.28,.131,5)
 const shade=group(root)
 const disc=new T.Mesh(new T.CircleGeometry(1.54,24),new T.MeshBasicMaterial({transparent:true,color:0x26170c,depthWrite:false}))
 disc.rotation.x=-Math.PI/2;shade.add(disc)
 const dust=group(root)
 for(let i=0;i<22;i++)ball(dust,i%3?0xb39773:0x675341,Math.sin(i*2.41)*2,.7*Math.sin(i)**2,Math.cos(i*2.41)*2,.23,.21,.23,5)
 bake(dust)
 anim.push((v,t,dt,cam,s,cars)=>{
  const z=localStone(cars[0]||{},h.id)
  obj.visible=shade.visible=!!z?.show;dust.visible=false
  if(!obj.visible)return
  const f=frame(z.s,z.x,z.y-.13),a=frame(z.s,z.lane,.095)
  obj.position.set(f.x,f.y,f.z);obj.scale.setScalar(z.fade)
  obj.rotation.set(z.roll*27+z.t,a.yaw,.44*z.t,'YXZ')
  shade.position.set(a.x,a.y,a.z);shade.rotation.set(a.pitch,a.yaw,a.bank,'YXZ')
  disc.material.opacity=(.36+.41*ease(0,1.25,z.t))*z.fade
  const blast=windowed(z.t,1.27,1.34,.22)
  dust.visible=blast>0;dust.position.copy(shade.position);dust.scale.setScalar(blast)
 })
}
