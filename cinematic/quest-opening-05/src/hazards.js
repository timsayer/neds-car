// All distances use the race station, including on stacked roads.
// side is the exposed verge (+1 right), 0 is a two-sided aperture.
import {returnAt,releaseAt} from './marsh-motion.js'
import {stages,rocks,clamp,ease,mix,frame} from './route.js'
import {riders,giant,nearby,fieldLine,giantHit} from './field.js'
import {lash,localStone,stoneLine} from './encounters.js'
import {mergeAt,limit} from './opening.js'
function section(id,key,label,side,from,to,edge,hold,back=0){
 const g=stages[id-1]
 return {id,key,label,side,from:g.start+from*g.len,to:g.start+to*g.len,edge,hold,back}
}
export const hazards=[
 section(1,'pond','Duck pond',1,268/979,342/979,3.94,1.93,6),
 {...section(1,'door','Doorway',0,0,0,2.08,.80),from:mergeAt,to:mergeAt+.32},
 section(2,'rider','Rider on left',-1,.185,.258,4.32,1.1),
 section(3,'root','Willow roots',1,.517,.566,1.14,1.84,4),
 section(11,'snow','Snowdrift',-1,.609,.658,4.08,.9),
 section(12,'reach','Tentacle',1,.171,.195,-.34,1.02),
 section(12,'hook','Tentacle',-1,.332,.358,-.34,1.02),
 section(12,'lash','Tentacle',1,.49,.519,-.34,1.02),
 section(13,'club','Troll hammer',-1,.632,.644,.32,1.54,10),
 ...rocks.map(([u,x,r],i)=>{
   const g=stages[15],z=g.start+u*g.len,R=r+1.35
   return {...section(16,'rock'+i,'Boulder',Math.sign(x),u,u,Math.abs(x)-R,.89),
    x,z,R,from:z-R,to:z+R}
 }),
 section(17,'lake','Lake edge',-1,.728,.832,5.02,1.66,6),
 ...[-1,1].map(k=>section(23,'bog','Marsh edge',k,0,1,5.66,releaseAt)),
 section(27,'rubble','Fallen masonry',1,.673,.721,4.13,.81),
 ...riders.filter(h=>h.mark-stages[27].start<339),giant,
 section(30,'ledge','Broken ledge',1,.587,.695,5.24,1.76,7),
 ...[.138,.266,.396,.527,.642,.782].map((u,i)=>
  section(31,'web','Web',i%2?1:-1,u,u+.041,i===2||i===3?3.24:3.63,1.5)),
 section(33,'rim','Crater edge',-1,.594,.774,5.57,4.43,9),
 section(27,'river','Broken parapet',-1,.282,.374,5.19,1.88,8),
 section(38,'harbour','Harbour edge',1,.274,.43,5.22,1.9,8)
]
const byStage=Array.from({length:40},(_,i)=>hazards.filter(h=>h.id===i))
export const stageHazards=id=>byStage[id]
// A pass on the safe side of an exposed verge can become a shove. Pick
// a reachable car, regardless of who drives it. Never pull a victim, alter
// a lap time or invent a hit. The steering controller still has to connect.
const verges=byStage.map(list=>list.filter(h=>h.R||['pond','lake','rim','bog','rubble','harbour','river','ledge','snow'].includes(h.key)))
export function exposedVerge(c,id){
 return verges[id]?.find(h=>c.s>=h.from-(h.R?14:17)&&c.s<h.to+1)
}
export function contest(c,id,cars,mode){
 if(!c.id||c.human||c.grace>0||c.bump>0||c.speed<7||!verges[id]?.length)return
 let best=Infinity,aim
 for(const h of verges[id]){
  const k=h.side
  if(c.cleared===h||c.s<h.from-Math.min(26,c.speed*.88)||c.s>h.to-.7)continue
  const edge=threshold(h,mode,c.speed)
  if(c.x*k>edge-1.72||c.side*k>4.4&&c.x*k>edge-2.96)continue
  for(const b of cars){
   if(c===b||b.done!=null||b.incident||b.grace>0||b.cleared===h||b.lap!==c.lap||b.air>0)continue
   const d=b.s-c.s,dx=k*(b.x-c.x),risk=edge-b.x*k
   if(Math.abs(d)>(h.R?4.1:3)||dx<1.65||dx>6.48||risk<-.24||risk>4.65)continue
   const cost=dx*.72+Math.abs(d)*.9+Math.max(0,risk)*.44
   if(cost>=best)continue
   best=cost
   aim=k*Math.min(edge-1.23,b.x*k+1.87)
  }
 }
 return aim
}
export const threshold=(h,mode,speed)=>h.edge+(h.R?0:[.15,0,-.1,-.18][mode])-(h.key==='root'&&speed<8?.72:0)
export function upcoming(c,id,range){
 if(id===28){
  if(c.s>=giant.from-45&&c.s<=giant.to)return giant
  return nearby(c,range)
 }
 for(const h of byStage[id]){
  if(h.key==='bog'&&c.x*h.side<0)continue
  if(c.s>h.to+2||c.s<h.from-range)continue
  if(h===c.cleared)continue
  return h
 }
}
export function guidance(c,id,mode,target,traffic){
 // Each rival only samples local cues. Sight distance contracts in traffic,
 // in tunnels and on blind bends. Hold a chosen line through the obstacle.
 if(id===28)return fieldLine(c,target)
 const rock=localStone(c,id)
 if(rock?.show&&c.s<rock.s+2.6&&c.s>rock.s-83){
  return mix(target,stoneLine(c,rock),ease(83,43,rock.s-c.s))
 }
 if(!byStage[id].length)return target
 const skill=c.skill??1,obscured=(id===31||id===12?5:0)+(traffic?8:0)
 // Read the same approach paint, with finite reaction time. A kart
 // tussling for position has less time to change the line it has chosen.
 const bend=Math.min(1,Math.abs(frame(c.s).k)*25)
 const reaction=c.id?(.12+.27*(1-skill)+.14*bend+.09*traffic):0
 const range=clamp(7+c.speed*(.18+skill*1.42-reaction)-obscured,4.2,64)
 const dodge=id===12||id===13
 // A raft sees the next outcrop as it clears the previous one. Even
 // a hesitant rival has a chance to pick a line between the two.
 const riverSight=c.id?Math.max(range,4+c.speed*(1.19+.23*skill)-(traffic?3:0)):range
 const sight=id===16?Math.min(57,riverSight):dodge?Math.max(range,33+15*skill-7*traffic):range
 const h=upcoming(c,id,sight)
 if(!h||h.key==='door'||h.outer&&c.x*h.side>h.outer+.3)return target
 const d=h.from-c.s,turn=ease(sight,sight*.31,d)
 if(dodge)return mix(target,-h.side*3.22,ease(sight,sight*.58,d))
 if(h.key==='root'){
  // A driver with a blocked sightline reacts later. Do not send the
  // entire field down a single perfect line through the roots.
  const late=c.id&&(traffic||skill<.59)
  return mix(target,-2.62,late?ease(9,-3,d):turn)
 }
 if(h.key==='pond'&&c.id%2){
  // Leave a narrow passing line on the water side. A car can defend it
  // with normal steering but has less room to absorb a side impact.
  return mix(target,2.7+.26*Math.cos(c.s*.09+c.id*2),turn)
 }
 const margin=1.05+(1-skill)*(.9+.55*traffic+.52*bend)
 const clearance=h.R?3.43:h.side===0?0:margin
 const line=h.side===0?0:h.R?-h.side*clearance:h.side*clamp(h.side*target,-3.65,clearance+(1-skill)*1.4)
 return mix(target,line,turn)
}
export function exposed(c,h,mode){
 if(h===giant)return giantHit(c.x,c.battle?.down||0)
 if(h.horse)return Math.abs(c.x-h.x)<threshold(h,mode,c.speed)
 if(h.outer&&c.x*h.side>h.outer)return false
 if(h.R)return (c.x-h.x)**2+(c.s-h.z)**2<h.R*h.R
 return (h.side?h.side*c.x:Math.abs(c.x))>=threshold(h,mode,c.speed)
}
export function detect(c,id,mode,t=0,seed=1){
 if(c.grace>0||c.air>0||c.speed<0||c.incident)return
 const rock=localStone(c,id)
 if(rock?.live&&rock.h!==c.cleared&&Math.hypot(c.x-rock.x,c.s-rock.s)<2.44)
  return capture(c,rock.h,mode,Math.sign(rock.x-c.x)||1)
 if(id===28){
  if(c.s>=giant.from&&c.s<=giant.to&&c.cleared!==giant&&exposed(c,giant,mode)){
   return capture(c,giant,mode,c.battle?.down>.15?1:Math.sign(c.x))
  }
  for(const h of c.battle?.riders||riders){
   if(h.live!==false&&c.s>=h.from&&c.s<=h.to&&c.cleared?.key!==h.key&&exposed(c,h,mode))
    return capture(c,h,mode,Math.sign(h.x-c.x)||1)
  }
  return
 }
 for(const h of byStage[id]){
  if(c.s<h.from||c.s>h.to||c.cleared===h||!exposed(c,h,mode))continue
  // A kart already captured by the alignment guide cannot also hit the jamb.
  if(h.key==='door'&&c.entryX!=null)continue
  if(h.label==='Tentacle'&&!lash(h,t,seed).live)continue
  return capture(c,h,mode,h.horse?Math.sign(h.x-c.x)||1:h.side||Math.sign(c.x))
 }
}
export function capture(c,h,mode,sign){
  const fixed=h.key==='bog'||h.key==='web'
  const duration=fixed?h.hold:h.hold*[.97,1,1.045,1.08][mode]
  c.incident={h,sign,duration,time:0,at:c.s,x:c.x,speed:c.speed,effort:0}
  c.cleared=h;c.events++;c.lastEvent=h.key
  if(h.R)c.hits++
  c.jolt=.245;c.speed=0;c.side=c.recoil=c.heading=0
  // Ghost the captured kart so another driver cannot repeatedly ram it.
  c.grace=duration+.65
  return h
}
function safeLane(c,s,cars){
 const width=limit(s)-.25
 const spaces=(c.cleared.key==='bog'?[0,-2.6,2.6]:[0,-2.6,2.6,-4.55,4.55]).filter(x=>Math.abs(x)<=width)
 const gap=x=>Math.min(12,...cars.filter(o=>o!==c&&o.done===null).map(o=>
   Math.hypot(x-o.x,(s-o.s)*.54)))
 return spaces.filter(x=>!c.cleared.side||x*c.cleared.side<=.1)
  .sort((a,b)=>gap(b)-gap(a)||Math.abs(a)-Math.abs(b))[0]
}
export function recoverIncident(c,input,mode,cars,dt,start){
 const e=c.incident,{h,sign}=e
 e.time+=dt;c.lost+=dt;c.grace=Math.max(c.grace,.45)
 const part=clamp((e.time+1e-9)/e.duration)
 // Respawn at the same station so the marsh costs precisely three seconds.
 // A patch of silk holds the car where it was caught. Breaking the
 // strands never rewinds the car or gives it a second hit in this patch.
 if(h.key==='web'||h.key==='bog'){
  if(h.key==='bog'&&!e.respawned&&e.time+1e-9>=returnAt){
   c.prevX=c.x=safeLane(c,c.s,cars)
   e.respawned=true
   c.resets++
  }
  if(part<1)return
  if(h.key==='bog')c.cleared=null
 }else if(h.R){
  // Paddle or reverse clear. Automatic rescue has a finite timeout even
  // if the controls disconnect. Reverse really moves upstream.
  if(mode>=2){
   if(input.reverse)c.s=Math.max(start,e.at-3.4,c.s-4.4*dt)
   const force=input.reverse?1:clamp((-sign*(input.steer||0)-.32)/.53)
   e.effort+=dt*force
   if(e.effort<.38&&e.time<4.4)return
  }
  const startMove=mode<2?.2:e.time
  if(mode>=2)e.release??=startMove
  const v=ease(e.release??startMove,(e.release??startMove)+.63,e.time)
  c.x=mix(e.x,-sign*2.75,v)
  if(v<1||part<1)return
 }else if(!h.back){
  const shove=h===giant?(c.battle?.down>.15?-9.1:Math.abs(e.x)>4.25?sign*8.7:0):h.horse||h.rolling?e.x-sign*2.8:h.label==='Tentacle'||h.key==='club'?-sign*2.5:h.key==='door'?0:sign*Math.min(1.7,Math.abs(e.x)*.3)
  c.x=clamp(mix(e.x,shove,ease(.04,.88,part)),-limit(c.s),limit(c.s))
  if(part<1)return
 }else{
  if(part<1)return
  c.s=Math.max(stages[h.id-1].start,start,e.at-h.back)
  c.x=h.key==='ferry'?c.retryDock:safeLane(c,c.s,cars)
  c.resets++
 }
 if(h.key==='door')c.entryX=0
 c.speed=Math.min(e.speed*.72,h.key==='door'?8.8:15)
 c.prevS=c.s;c.prevX=c.x;c.side=c.steer=c.heading=c.recoil=0
 // Give an overtaking rank time to clear the rear bumper.
 c.grace=h.horse?2.05:h.key==='web'?.42:1.1;c.edgeCooldown=.55;c.bump=.35;c.incident=null
}
