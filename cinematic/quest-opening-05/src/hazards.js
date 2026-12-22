// All distances use the race station, including on stacked roads.
// side is the exposed verge (+1 right), 0 is a two-sided aperture.
import {stages,rocks,clamp,ease,mix,frame} from './route.js'
import {door,limit} from './opening.js'
function section(id,key,label,side,from,to,edge,hold,back=0){
 const g=stages[id-1]
 return {id,key,label,side,from:g.start+from*g.len,to:g.start+to*g.len,edge,hold,back}
}
export const hazards=[
 section(1,'pond','Duck pond',1,268/979,342/979,4.12,1.93,6),
 {...section(1,'door','Doorway',0,0,0,2.08,.80),from:door-17,to:door-13},
 section(2,'rider','Rider on left',-1,.185,.258,4.32,1.1),
 section(3,'root','Willow roots',1,.523,.566,4.12,1.25),
 section(11,'snow','Snowdrift',-1,.609,.658,4.08,.9),
 section(12,'reach','Tentacle',1,.419,.465,3.92,1.05),
 ...rocks.map(([u,x,r],i)=>{
   const g=stages[15],z=g.start+u*g.len,R=r+1.35
   return {...section(16,'rock'+i,'Boulder',Math.sign(x),u,u,Math.abs(x)-R,.89),
    x,z,R,from:z-R,to:z+R}
 }),
 section(23,'bog','Broken causeway',-1,.34,.651,5.54,2.1,7),
 section(27,'rubble','Fallen masonry',1,.673,.721,4.13,.81),
 ...[[.214,-1],[.328,1],[.425,-1]].map(([u,k],i)=>({
   ...section(28,'horse'+i,'Mounted guard',k,u-.006,u+.006,6.18,.7),outer:10.84
 })),
 section(31,'web','Web',1,.527,.567,4.05,2.23,10),
 section(33,'rim','Crater edge',-1,.606,.654,5.62,4.43,9)
]
const byStage=Array.from({length:40},(_,i)=>hazards.filter(h=>h.id===i))
export const stageHazards=id=>byStage[id]
export const threshold=(h,mode,speed)=>h.edge+(h.R?0:[.15,0,-.1,-.18][mode])-(h.key==='root'&&speed<8?.72:0)
export function upcoming(c,id,range){
 for(const h of byStage[id]){
  if(c.s>h.to+2||c.s<h.from-range)continue
  if(h===c.cleared&&c.s>h.to)continue
  return h
 }
}
export function guidance(c,id,mode,target,traffic){
 // Each rival only samples local cues. Sight distance contracts in traffic,
 // in tunnels and on blind bends. Hold a chosen line through the obstacle.
 if(!byStage[id].length)return target
 const skill=c.skill??1,obscured=(id===31||id===12?5:0)+(traffic?8:0)
 // Read the same approach paint, with finite reaction time. A kart
 // tussling for position has less time to change the line it has chosen.
 const bend=Math.min(1,Math.abs(frame(c.s).k)*25)
 const reaction=c.id?(.12+.27*(1-skill)+.14*bend+.09*traffic):0
 const range=clamp(7+c.speed*(.18+skill*1.42-reaction)-obscured,4.2,64)
 const h=upcoming(c,id,range)
 if(!h||h.outer&&c.x*h.side>h.outer+.3)return target
 const d=h.from-c.s,turn=ease(range,range*.31,d)
 const margin=1.05+(1-skill)*(.9+.55*traffic+.52*bend)
 const clearance=h.R?3.55:h.side===0?0:margin
 const line=h.side===0?0:h.R?-h.side*clearance:h.side*clamp(h.side*target,-3.65,clearance+(1-skill)*1.4)
 return mix(target,line,turn)
}
export function exposed(c,h,mode){
 if(h.outer&&c.x*h.side>h.outer)return false
 if(h.R)return (c.x-h.x)**2+(c.s-h.z)**2<h.R*h.R
 return (h.side?h.side*c.x:Math.abs(c.x))>=threshold(h,mode,c.speed)
}
export function detect(c,id,mode){
 if(c.grace>0||c.air>0||c.speed<0||c.incident)return
 for(const h of byStage[id]){
  if(c.s<h.from||c.s>h.to||c.cleared===h||!exposed(c,h,mode))continue
  const sign=h.side||Math.sign(c.x)
  const duration=h.hold*[.97,1,1.045,1.08][mode]
  c.incident={h,sign,duration,time:0,at:c.s,x:c.x,speed:c.speed,effort:0}
  c.cleared=h;c.events++;c.lastEvent=h.key
  if(h.R)c.hits++
  c.jolt=.245;c.speed=0;c.side=c.recoil=c.heading=0
  // Ghost the captured kart so another driver cannot repeatedly ram it.
  c.grace=duration+.65
  return h
 }
}
function safeLane(c,s,cars){
 const width=limit(s)-.25
 const spaces=[0,-2.6,2.6,-4.55,4.55].filter(x=>Math.abs(x)<=width)
 const gap=x=>Math.min(12,...cars.filter(o=>o!==c&&o.done===null).map(o=>
   Math.hypot(x-o.x,(s-o.s)*.54)))
 return spaces.filter(x=>!c.cleared.side||x*c.cleared.side<=.1)
  .sort((a,b)=>gap(b)-gap(a)||Math.abs(a)-Math.abs(b))[0]
}
export function recoverIncident(c,input,mode,cars,dt,start){
 const e=c.incident,{h,sign}=e
 e.time+=dt;c.lost+=dt;c.grace=Math.max(c.grace,.45)
 const part=clamp(e.time/e.duration)
 if(h.R){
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
  const shove=h.key==='door'?0:sign*Math.min(1.7,Math.abs(e.x)*.3)
  c.x=clamp(mix(e.x,shove,ease(.04,.88,part)),-limit(c.s),limit(c.s))
  if(part<1)return
 }else{
  if(part<1)return
  c.s=Math.max(stages[h.id-1].start,start,e.at-h.back)
  c.x=safeLane(c,c.s,cars)
  c.resets++
 }
 c.speed=Math.min(e.speed*.72,h.key==='door'?8.8:15)
 c.prevS=c.s;c.prevX=c.x;c.side=c.steer=c.heading=c.recoil=0
 c.grace=1.1;c.edgeCooldown=.55;c.bump=.35;c.incident=null
}
