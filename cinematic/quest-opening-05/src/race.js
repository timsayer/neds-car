import {stepField} from './field.js'
import {board,pier,far,stepStones,ferryAim} from './encounters.js'
import {contest,detect,guidance,capture,recoverIncident} from './hazards.js'
import {overlap,resolve} from './contacts.js'
import {approach,narrows,mergeAt,door,back,oakIn,oakOut,mud,party,hall,table,tableSide,dining,clearanceX,limit,singleFile,avoidTable,inn,rearGate} from './opening.js'
// Evolved from docs/phase1/race.js. Simulation never uses wall clock or camera.
import {clamp,frame,stages,end,rocks,raft,spray,windowed,ease,mix} from './route.js'
export const step=1/120
export const gates=stages.flatMap(s=>s.kind?[s.start,s.a,(s.a+s.b)/2,s.b]:[s.start])
export const checkpoint=s=>gates.findLastIndex(g=>s>=g)
export function spawn(id,s=0,x=0){
 return {id,s,x,prevX:x,prevS:s,bump:0,recoil:0,jolt:0,speed:0,side:0,steer:0,gate:checkpoint(s),rail:0,hits:0,tableHits:0,kick:0,rounding:0,touches:0,done:null,grace:0,contact:0,air:0,vy:0,landing:0,launches:0,edgeCooldown:0,edgeTime:0,
  mass:1,heading:0,wedged:0,stops:0,events:0,resets:0,lost:0,incident:null,cleared:null}
}
// Two staggered columns leave the centre open. Even the back row is on
// the simulated road, within the ten-metre reversing allowance.
export function grid(start,count,seed=1){
 const cars=[spawn(0,start)]
 for(let i=1;i<=count;i++){
  const row=(i-1)>>1,side=i%2?1:-1
  cars.push(spawn(i,start+4.75-4.77*row+(side<0?-.39:0),side*(row%2?3.69:2.92)))
 }
 // A ninth opponent takes the free centre slot on the front row.
 // A fifth two-wide row would start outside the reversing allowance.
 if(count===9)cars[9]=spawn(9,start+4.56,0)
 for(const c of cars){
  c.seed=seed>>>0
  c.skill=c.id?.36+.61*(.5+.5*Math.sin(c.seed*7.164+c.id*2.7)):1
 }
 return cars
}
export function recover(c){
 c.x=0;c.incident=null;c.wedged=c.heading=c.side=c.steer=0;c.grace=.8;c.speed=Math.min(15,c.speed)
 if(dining(c.s))c.x=tableSide(c)*4.55
 for(const [u,x] of rocks)if(Math.abs(c.s-stages[15].start-stages[15].len*u)<8)c.x=x>0?-4.7:4.7
}
export function order(cars){
 return [...cars].sort((a,b)=>(a.done??Infinity)-(b.done??Infinity)||b.gate-a.gate||b.s-a.s||a.id-b.id)
}
// Effective rolling resistance. Swells round action, drops on open runs.
// No timed holds. Tapping, braking, passing and taking the inside line all work.
const terrain={
 11:[.35,.6,.78],12:[.254,.504,.59],13:[.397,.624,.58],14:[.163,.758,.59],
 15:[.393,.62,.57],16:[.191,.803,.79],17:[.305,.619,.61],18:[.402,.572,.38],19:[.128,.706,.73],21:[.31,.614,.671],
 22:[.22,.78,.71],23:[.344,.608,.71],24:[.41,.59,.73],25:[.33,.57,.69],26:[.44,.65,.78],28:[.536,.865,.65],30:[.505,.644,.74],32:[.093,.279,.63],
 31:[.343,.718,.71],33:[.607,.73,.337],34:[.38,.59,.8],35:[.49,.7,.62],37:[.44,.66,.8],38:[.46,.73,.68]}
const pace=(s,mode)=>{
 const f=frame(s),g=f.seg,{id,seconds,len}=g,zone=terrain[id]
 if(id===1){
  // Hold the loaded cart in sight, break onto softer mud and queue for the hall.
  const lane=27.3-7.1*windowed(s,24,77,23)-3.8*windowed(s,143,188,21)-11.35*mud(s)
  const entry=mix(lane,11.48,windowed(s,door-2,back+2,16))
  // Accelerate as the last arc opens up. No second braking zone.
  return mix(entry,15.9,Math.max(party(s),ease(oakOut-5,oakOut,s))*(1-ease(885,924,s)))
 }
 if(id===7)return 32-24.9*windowed(f.u,.326,.495,.052)
 if(id===8)return 27-12.8*windowed(f.u,.259,.47,.063)
 if(id===9)return 28.8-18.4*ease(.289,.343,f.u)*(1-ease(.472,.531,f.u))
 if(id===10)return 32.6-(mode===3?21.68:20.04)*windowed(f.u,.352,.541,.055)
 if(id===2)return 26-12.5*windowed(f.u,.321,.739,.092)-6.3*windowed(f.u,.12,.233,.054)
 if(id===3)return 27.9-16.6*windowed(f.u,.377,.545,.065)
 if(id===4)return 29-17.88*windowed(f.u,.241,.507,.057)-6*windowed(f.u,.576,.656,.062)
 if(id===5)return 28.5-17.8*windowed(f.u,.547,.764,.068)
 if(id===6)return 25.4-10.6*windowed(s,inn-8,rearGate+1,15)-4.83*windowed(s,table-24,table+4,10)
 if(id===33)return 42-17.8*windowed(f.u,.145,.31,.061)-25*windowed(f.u,.62,.749,.038)-10.3*windowed(f.u,.706,.726,.012)
 // Keep the chase live while giving each readable action time on screen.
 // Local caps apply equally to the entire field, including overtaking rivals.
 let resistance=1,base=len/seconds
 if(zone){
  const [a,b,r]=zone
  resistance=mix(1,r,windowed(f.u,a,b,.075))
  base*=1+(b-a+.075)*(1/r-1)
 }
 let speed=clamp(base*resistance,12,42)
 const u=f.u
 if(id===13)return 40-18.7*windowed(u,.419,.639,.063)-2*narrows(13,u)
 if(id===14)return 41-10*narrows(14,u)-10*windowed(u,.118,.221,.038)-12*windowed(u,.386,.475,.033)-24.6*windowed(u,.649,.811,.027)
 if(id===17)speed=mix(speed,6.4,windowed(u,.298,.641,.046))
 if(id===12)speed=mix(speed,18.7,windowed(u,.07,.52,.045))
 if(id===20)speed=mix(28.6,4.65,windowed(u,.456,.547,.034))
 if(id===21)speed=mix(speed,15.6,windowed(u,.208,.524,.043))
 if(id===22)speed=mix(mix(speed,18.5,windowed(u,.023,.129,.052)),14.5,windowed(u,.49,.576,.03))
 if(id===28){
  // The churned turf under the converging riders costs everybody pace.
  speed*=1-.169*windowed(u,.316,.457,.058)
  speed=mix(speed,14.4,windowed(u,.645,.73,.028))
  speed=mix(speed,11.12,windowed(u,.803,.875,.026))
 }
 if(id===25)speed*=1-.26*windowed(u,.457,.54,.033)
 if(id===35)speed*=1-.157*windowed(u,.645,.769,.035)
 if(id===29)speed=mix(speed,11.12,windowed(u,.85,.92,.022))
 return speed
}
// Pace variation changes the accelerator command on open road only.
const speeds=[1,1.014,1.007,1.012,.998,1.009,.991,.996,.985,1.002]
// A fallible driver lifts too soon, runs a little wide and recovers.
// Each opportunity is decided once per seed and lap. The same inputs
// reproduce it, independent of order and distance from the player.
const slips={8:.33,11:.76,16:.534,17:.855,19:.81,21:.68,23:.44,26:.74,27:.59,30:.49,31:.43,32:.71,33:.135,37:.49}
export function hesitation(c,f,mode){
 const where=slips[f.seg.id]
 if(c.human||!c.id||!where)return 0
 let key=Math.imul(c.seed??1,11731)+Math.imul(c.id,7949)+Math.imul(c.lap??1,7823)+Math.imul(f.seg.id,33739)
 key=Math.imul(key^(key>>>16),0x45d9f3b)
 const chance=((key^(key>>>16))>>>0)/4294967296
 const late=f.seg.id>=30&&f.seg.id<=33
 const rate=(.157+(1-(c.skill??.65))*.21+(late?.155:0))*[1,.83,.69,.54][mode]
 if(chance>=rate)return 0
 const d=(f.u-where)*f.seg.len+(chance-.09)*44
 return windowed(d,-14,14,19)
}
function effort(c){
 if(!c.id)return 1
 // Drivers in the outer file lift on the wet bank. There is space
 // to sweep past on the inside and line up another shoulder check.
 if(!c.human&&c.s>236&&c.s<345&&c.id%2)return 1-(.166+.029*(c.id%3))*windowed(c.s,261,332,13)
 const wave=.065*Math.sin(c.s*.015+c.id*1.84)+.03*Math.cos(c.s*.044+c.id)
 return Math.min(1,speeds[c.id]-.012+wave*.36+.023*Math.sin((c.seed||1)*1.618+c.id*2.11))
}
// Residual cornering load in metres/second. The road coordinates remain
// continuous across stacked routes; they no longer grant free steering.
// Predict a little ahead rather than reacting to noisy one-metre curvature.
export function cornerLoad(c,mode){
 const f=frame(c.s),wet=raft(f.seg.id,f.u)
 if(wet||hall(c.s)>.35)return 0
 const k=.55*f.k+.45*frame(c.s+Math.min(5,Math.max(0,c.speed)*.18)).k
 // The highest edge is on the right when bank is positive.
 const factor=f.seg.id===1?1.5:f.seg.id>=36?1.38:1
 const load=k*c.speed*c.speed*[.22,.30,.34,.38][mode]*factor
 // Lower grip loads on the narrow, cut-stone bends. Ease this in
 // before the walls converge so there is room for two steering lines.
 const grip=mix([6.6,7.5,8.4,9.1][mode],1.92,Math.max(narrows(f.seg.id,f.u),narrows(f.seg.id,f.u+.024)))
 return -clamp(load+Math.sin(f.bank)*4.5,-grip,grip)
}
function steeringGain(f){
 return f.seg.id===28?14:f.seg.id===2&&raft(f.seg.id,f.u)?5.2:raft(f.seg.id,f.u)?9.3:f.seg.id<=6?9.18:10.5
}
export function robot(c,mode,cars=[]){
 if(c.wedged)return {steer:-c.wedged,gas:true}
 if(c.incident)return {steer:-c.incident.sign,gas:true}
 const dir=c.id%2?1:-1
 let target=c.id?dir*(2.95+1.08*Math.sin(c.s*.022+c.id)):.55*Math.sin(.017*c.s)
 let traffic=false
 const f=frame(c.s)
 if(c.id){
  target+=.62*Math.sin(c.s*.027+c.id*2.3+(c.seed||1)*.713)
  target+=dir*(c.id%4<2?1.1:-1.15)
  if(!hall(c.s)&&!raft(f.seg.id,f.u)&&Math.abs(c.s-table)>65){
   let ahead=15
   for(const other of cars){
    const gap=other.s-c.s
    if(other.done!==null||gap<=0||gap>=ahead||Math.abs(other.x-target)>2.46)continue
    ahead=gap;traffic=true
    target=other.x+((other.x>1.5||other.x>=-1.5&&dir<0)?-2.91:2.91)
   }
  }
 }
 if(c.id&&c.s<door-34)target=dir*Math.max(Math.abs(target),4.25*windowed(c.s,54,door-70,35))
 if(c.s>mergeAt-14&&c.s<mergeAt)target=mix(target,dir*(c.id?1.45:.33),ease(mergeAt-14,mergeAt,c.s))
 if(c.s>=mergeAt&&c.s<back+26)target*=1-hall(c.s)
 if(f.seg.id===2){
  target=clamp(target,-2.54,2.54)
  if(c.s>pier-44&&c.s<=pier)target=ferryAim(c,cars)
 }
 if(f.seg.id===28&&f.u>.074&&f.u<.536&&c.id){
  target=dir*(c.id%4<2?12:5)
 }
 if(Math.abs(c.s-table)<65){
  const around=c.rounding||(c.id?Math.sign(c.x)||dir:1)
  target=mix(target,around*4.38,windowed(c.s,table-24,table+13,27))
 }
 target=guidance(c,f.seg.id,mode,target,traffic)
 if(f.seg.id===13||f.seg.id===14){
  const pinch=Math.max(f.seg.id===14?windowed(f.u,.008,.964,.03):0,narrows(f.seg.id,f.u),narrows(f.seg.id,f.u+Math.min(.06,c.speed*.83/f.seg.len)))
  target=mix(target,(Math.abs(c.x)>.6?Math.sign(c.x):dir)*(c.id?1.19:0),pinch)
 }
 const lapse=hesitation(c,f,mode)
 if(lapse){
  const wide=Math.sign(f.k||dir)*-1
  target=clamp(target+wide*1.64*lapse,-5.05,5.05)
 }
 const lunge=contest(c,f.seg.id,cars,mode)
 if(lunge!=null)target=lunge
 const skill=c.skill??1
 const aim=target+(.65+.72*traffic)*(1-skill)*Math.sin(c.s*.105+c.id+3*(c.seed??1))
 const steer=(aim-c.x)*(.21+.16*skill)-c.side*(f.seg.id===28?.066:.039)-cornerLoad(c,mode)/steeringGain(f)*(.66+.34*skill)
 return {steer:clamp(steer,-1,1),gas:true,throttle:effort(c)}
}
export const contact=(a,b)=>!!overlap(a,b)
// Ramp out the individual speed bonuses on the approach to each set piece.
// Compare metres along the centre line so the inside of a curve cannot
// defeat the slowdown. Braking, obstacles and impacts still cost places.
export function storyWeight(s){
 const {seg:{id},u}=frame(s),z=terrain[id]
 if(z)return windowed(u,z[0]-.092,z[1]+.052,.049)
 if(id===1)return Math.max(windowed(s,10,95,14),windowed(s,118,back+12,17),windowed(s,oakIn-28,oakOut+19,22))
 const range=early[id]
 return range?windowed(u,range[0],range[1],.059):0
}
const early={2:[.06,.796],3:[.29,.594],4:[.159,.7],5:[.441,.829],6:[.18,.8],7:[.234,.542],8:[.174,.536],9:[.224,.541],10:[.267,.623]}
function advance(c,input,mode,t,start,finish,cars){
 if(c.done!==null)return
 const {s}=c,f=frame(s),{id,kind,b}=f.seg,wet=raft(id,f.u),dt=step
 c.recoil*=1-5.4*dt;c.jolt=Math.max(0,c.jolt-dt)
 c.prevX=c.x;c.prevS=c.s;c.bump-=dt
 c.kick=Math.max(0,c.kick-dt);c.grace-=dt;c.contact-=dt;c.edgeCooldown-=dt
 if(c.incident){
  recoverIncident(c,input,mode,cars,dt,start)
  c.gate=checkpoint(c.s)
  return
 }
 if(c.deck!=null){
  c.speed=mix(c.speed,12.8,dt*3)
  c.s=Math.min(far,s+c.speed*dt)
  c.gate=checkpoint(c.s)
  return
 }
 if(c.cleared?.rolling&&Math.abs(s-c.cleared.centre)>30)c.cleared=null
 if(c.cleared&&(s>c.cleared.to+6||s<c.cleared.from-14))c.cleared=null
 const axis=clamp(input.steer||0,-1,1)
 if(c.wedged){
  if(-axis*c.wedged<[.06,.11,.17,.21][mode]&&!input.reverse){c.lost+=dt;return}
  c.side=-c.wedged*2.2;c.x-=c.wedged*.13
  c.wedged=0;c.edgeCooldown=.95
 }
 c.steer+=(axis-c.steer)*dt*(axis?6.1:8.6)
 // Each kart uses the same locally measured story pace; no driver-relative
 // speed matching or catch-up bonus. A setback can cost a place.
 const open=id>10&&(id<12||id>14)&&id!==33&&id!==34?1-storyWeight(s):0
 const roadSpeed=pace(s+8,mode)*(1+.083*open)
 const power=c.boost>0&&!wet?1+.23*(1-storyWeight(s)):1
 const cruise=power*roadSpeed*(id===14?mix([.999,1.15,1.32,1.47][mode],1+.045*mode,windowed(f.u,.156,.755,.084)):[.999,1.15,1.32,1.47][mode])*mix(clamp(input.throttle??1),1,storyWeight(s)*(1-windowed(s,244,341,9)))
 const corrected=cruise*(1-.44*hesitation(c,f,mode))
 const pull=input.brake?-25:input.reverse?(c.speed>0?-24:-12):input.gas||(!c.manual&&mode<2)?clamp((corrected-c.speed)*2,-17,16):-5.2
 const jump=kind==='jump'&&s>b-39&&s<=b+11
 const floor=jump?clamp((s-b+39)/28)*25:wet&&id!==2?16:input.reverse?-8:0
 // The flood can wash across the bonnet without applying resistance.
 const drag=id!==9&&spray(id,f.u)?3:0
 c.speed=clamp(c.speed+(pull-f.pitch*7-drag)*dt,floor,54)
 const current=(wet&&id!==2?1:0)*1.46*Math.sin((s-stages[15].start)*.046)
 const drift=cornerLoad(c,mode)
 const steerAround=mode<2?tableSide(c)*4.72*windowed(s,table-21,table+12,29):0
 const auto=(id===28&&f.u>.06&&f.u<.65?0:steerAround-c.x)*([.52,.34,.18,.08][mode])*(1-Math.abs(c.steer))
 // Slip angle persists between steps. Travel projected along the road
 // falls as the kart points across it. Limit yaw at walking speed.
 const slope=id===1?3.65*windowed(s,268,342,14)*ease(2.7,4.18,c.x):0
 const lateral=c.steer*steeringGain(f)+drift+current+auto+slope
 const rolling=Math.max(10,Math.abs(c.speed))
 c.heading+=(Math.asin(clamp(lateral/rolling,-.94,.94))-c.heading)*dt*(wet?10:17)
 const desired=Math.sin(c.heading)*Math.abs(c.speed)
 const target=c.kick>0?tableSide(c)*5.9:mix(desired,-c.x*5+1.14*c.steer,hall(s))
 c.side+=(target*(1-.67*clamp(c.jolt/.245))+c.recoil-c.side)*dt*((id<=6?8.7:10)-wet*4)
 c.x+=dt*c.side
 const rail=limit(s)
 if(Math.abs(c.x)>rail){
  if(c.edgeCooldown<=0&&hall(s)<.02&&c.grace<=0){
   // A hard glancing impact needs a turn away from the barrier.
   // Never pin a kart on a ramp, raft or single-file section.
   const mine=id===13||id===14
   if(!mine&&!wet&&!jump&&!dining(s)&&!c.air&&Math.abs(f.k)>.022&&c.side*Math.sign(c.x)>1.9&&c.speed>12){
    c.wedged=Math.sign(c.x);c.stops++;c.speed=c.heading=c.steer=0
   }
   if(mine){c.heading*=.16;c.recoil=0;c.steer*=.24}
   c.speed=Math.max(floor,c.speed*(mine?.92:.68));c.rail++;c.jolt=mine?.085:.245;c.edgeCooldown=.7
  }
  c.edgeTime+=dt
  c.contact=.4;c.x=clamp(c.x,-rail,rail);c.side=-Math.sign(c.x)*1.2
 }
 let ds=c.speed*dt*Math.cos(c.heading)/(1-f.k*c.x)
 // Reserve the line at the nose. Use a continuous guide instead of a
 // sudden lateral snap or double braking when two karts arrive together.
 if(s<mergeAt&&s+ds>=mergeAt)c.entryX=c.x
 if(s+ds>=mergeAt&&s<mergeAt+approach&&ds>0){
  const startX=c.entryX??c.x
  c.x=mix(startX,clamp(startX,-.32,.32),hall(s+ds))
  c.recoil*=.35;c.side*=.65
 }
 c.s=clamp(avoidTable(c,c.s+ds),start-10,finish)
 if(s>=far&&c.s<far){c.s=far;c.speed=0}
 c.x=clamp(c.x,-limit(c.s),limit(c.s))
 const a=kind==='jump'?clamp((c.s-b+11)/22):0
 const lift=4*1.54*a*(1-a)
 if(c.air===0&&lift>0)c.launches++
 c.landing=c.air>0&&!lift?.48:Math.max(0,c.landing-dt)
 c.air=lift;c.vy=lift?(1-2*a)*4*1.54*c.speed/22:0
 while(c.gate+1<gates.length&&c.s>=gates[c.gate+1])c.gate++
 while(c.gate>=0&&c.s<gates[c.gate])c.gate--
 if(c.s>=finish){c.done=t+dt*clamp((finish-s)/(ds||1));c.speed=0}
}
const crossed=(c,line)=>clamp((line-c.prevS)/(c.s-c.prevS||1))
export function tick(cars,input,mode,t,start=0,finish=end){
 const queuing=cars.some(c=>c.s>=mergeAt-2&&c.s<back+28)
 if(!cars.length)return
 const multiplayer=Array.isArray(input)
 stepStones(cars,t)
 stepField(cars,t,mode)
 for(const [i,c] of cars.entries()){
  const command=multiplayer?input[c.id]:i===0?input:null
  advance(c,command||robot(c,mode,cars),mode,t,start,finish,cars)
 }
 if(queuing){
  const queue=cars.filter(c=>c.done===null&&c.s>mergeAt-1.2&&c.s<back+29)
  // The first nose across the line wins. Preserve that order if the
  // leader pauses to straighten, even when several cars reach it together.
  for(const c of queue){
   if(c.s>=mergeAt)c.arrived??=t+step*crossed(c,mergeAt)
   else if(c.s<mergeAt-.03)c.arrived=null
  }
  queue.sort((a,b)=>(a.arrived??Infinity)-(b.arrived??Infinity)||b.s-a.s||a.id-b.id)
  singleFile(queue)
 }
 if(cars.some(c=>c.s>pier-2&&c.s<=far||c.deck!=null)){
  const boats=cars.filter(c=>c.s>pier-2&&c.s<=far||c.deck!=null)
  boats.sort((a,b)=>crossed(a,pier)-crossed(b,pier)||a.id-b.id)
  for(const c of boats)board(c,mode,cars,capture,t+step)
 }
 // Iterate for three-wide contact and walls. Recheck the physical limits
 // after a longitudinal correction on a taper.
 for(let pass=0;cars.length>1&&pass<18;pass++){
  let moved=false
  for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){
   if(resolve(cars[i],cars[j],pass>=9))moved=true
  }
  if(!moved)break
  for(const c of cars)if(c.done===null){
   c.s=clamp(c.s,start-10,finish)
   c.x=clamp(c.x,-limit(c.s),limit(c.s))
   if(dining(c.s)&&Math.abs(c.x)<clearanceX)c.x=tableSide(c)*clearanceX
   c.gate=checkpoint(c.s)
  }
 }

 // Contact may be the last push over a lip, so resolve hazards last.
 for(const c of cars)if(c.done===null){
  c.gate=checkpoint(c.s)
  if(!c.wedged)detect(c,frame(c.s).seg.id,mode,t+step,cars[0].seed)
 }
}
