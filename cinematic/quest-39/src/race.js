// Evolved from docs/phase1/race.js. Simulation never uses wall clock or camera.
import {clamp,frame,stages,end,rocks,raft,spray,windowed,ease,mix} from './route.js'
export const step=1/120
export const gates=stages.flatMap(s=>s.kind?[s.start,s.a,(s.a+s.b)/2,s.b]:[s.start])
export const checkpoint=s=>gates.findLastIndex(g=>s>=g)
export function spawn(id,s=0,x=0){
 return {id,s,x,speed:0,side:0,steer:0,gate:checkpoint(s),rail:0,hits:0,touches:0,done:null,grace:0,contact:0,air:0,vy:0,landing:0,launches:0}
}
export function recover(c){
 c.x=0;c.side=c.steer=0;c.grace=.8;c.speed=Math.min(15,c.speed)
 for(const [u,x] of rocks)if(Math.abs(c.s-stages[15].start-stages[15].len*u)<8)c.x=x>0?-4.7:4.7
}
export function order(cars){
 return [...cars].sort((a,b)=>(a.done??Infinity)-(b.done??Infinity)||b.gate-a.gate||b.s-a.s||a.id-b.id)
}
// Effective rolling resistance. Swells round action, drops on open runs.
// No timed holds. Tapping, braking, passing and taking the inside line all work.
const terrain={1:[.655,.939,.57],3:[.415,.58,.73],4:[.235,.51,.49],5:[.69,.83,.73],6:[.57,.81,.56],
 7:[.313,.53,.62],9:[.26,.53,.53],10:[.34,.61,.7],12:[.29,.49,.7],13:[.45,.61,.74],14:[.21,.79,.72],
 15:[.43,.69,.69],16:[.26,.73,.79],17:[.36,.59,.68],19:[.5,.71,.8],20:[.39,.57,.78],21:[.33,.56,.77],
 22:[.42,.73,.86],24:[.41,.59,.73],25:[.33,.57,.69],26:[.44,.65,.78],27:[.65,.84,.73],29:[.52,.77,.79],
 31:[.39,.61,.63],33:[.57,.78,.63],34:[.38,.59,.8],35:[.49,.7,.62],37:[.44,.66,.8],38:[.46,.73,.68],39:[.52,.82,.73]}
const pace=s=>{
 const f=frame(s),g=f.seg,{id,seconds,len}=g,zone=terrain[id]
 if(id===1){
  const q=f.u
  // A winding approach, millpond overlook, the grass and the dais.
  return 24.5-5.7*windowed(q,.062,.238,.066)-6.36*windowed(q,.392,.489,.056)-10.54*windowed(q,.635,.948,.061)-5.27*windowed(q,.85,.922,.029)
 }
 if(id===2)return 26-9.5*windowed(f.u,.321,.739,.092)-6.3*windowed(f.u,.12,.233,.054)
 if(id===6)return 24.8-9.9*windowed(f.u,.691,.963,.051)-4.47*windowed(f.u,.772,.89,.039)

 let resistance=1,base=len/seconds
 if(zone){
  const [a,b,r]=zone
  resistance=mix(1,r,windowed(f.u,a,b,.075))
  base*=1+(b-a+.075)*(1/r-1)
 }
 return clamp(base*resistance,12,42)
}
export function robot(c,mode){
 const dir=c.id%2?1:-1,g=stages[15]
 let target=dir*(2.95+1.08*Math.sin(c.s*.022+c.id))
 if(c.id===0)target=.55*Math.sin(.017*c.s)
 if(c.s>=g.start&&c.s<g.end)for(const [u,x] of rocks){
  const d=g.start+u*g.len-c.s
  if(d<62&&d>-13)target=mix(target,-Math.sign(x)*3.85,windowed(d,-6,39,17))
 }
 return {steer:clamp((target-c.x)*.37-c.side*.039,-1,1),gas:true}
}
export function contact(a,b){
 if(Math.abs(a.s-b.s)>5||a.grace>0||b.grace>0||a.done!==null||b.done!==null)return false
 const A=frame(a.s,a.x,a.air),B=frame(b.s,b.x,b.air),water=raft(A.seg.id,A.u)||raft(B.seg.id,B.u)
 return Math.abs(b.x-a.x)<(water?3.2:2.06)&&Math.abs(a.s-b.s)<(water?4.6:2.96)&&Math.abs(A.y-B.y)<2.4
}
function advance(c,input,mode,t,start,finish){
 if(c.done!==null)return
 const {s}=c,f=frame(s),{id,kind,b}=f.seg,wet=raft(id,f.u),dt=step
 c.grace-=dt;c.contact-=dt
 const axis=clamp(input.steer||0,-1,1)
 c.steer+=(axis-c.steer)*dt*(axis?6.1:8.6)
 const cruise=pace(s+8)*[.999,1.15,1.32,1.47][mode]*(c.id?1.001-.014*c.id+.027*Math.sin(s*.011+c.id):1)
 const pull=input.brake?-25:input.reverse?(c.speed>0?-24:-12):input.gas||mode<2?clamp((cruise-c.speed)*2,-17,16):-5.2
 const jump=kind==='jump'&&s>b-39&&s<=b+11
 const floor=jump?clamp((s-b+39)/28)*25:wet?16:input.reverse?-8:0
 const drag=spray(id,f.u)?3:0
 c.speed=clamp(c.speed+(pull-f.pitch*7-drag)*dt,floor,54)
 const current=(wet&&id!==2?1:0)*1.46*Math.sin((s-stages[15].start)*.046)
 const drift=-f.k*c.speed*c.speed*.065*(mode===0?.16:mode===3?.59:.33)
 const auto=-c.x*(mode===0?1.43:mode===1?.83:mode===2?.48:.23)*(1-Math.abs(c.steer))
 const target=(c.steer*(id===2&&wet?5.2:wet?9.3:id<=6?9.18:10.5)+drift+current+auto)*clamp(Math.abs(c.speed)/10)
 c.side+=(target-c.side)*dt*((id<=6?8.7:10)-wet*4)
 c.x+=dt*c.side
 const rail=wet?5.62:6.04
 if(Math.abs(c.x)>rail){
  if(c.contact<=0){c.speed=Math.max(floor,c.speed*.86);c.rail++}
  c.contact=.4;c.x=clamp(c.x,-rail,rail);c.side=-Math.sign(c.x)*1.2
 }
 const ds=c.speed*dt/(1-f.k*c.x)
 if(id===16)for(const [u,x,r] of rocks){
  const station=f.seg.start+u*f.seg.len,dz=s+ds-station,dx=c.x-x,clearance=r+1.35
  if(Math.abs(dz)>clearance||dx*dx+dz*dz>=clearance**2)continue
  const sign=Math.sign(dx)||1
  c.x=clamp(x+sign*Math.sqrt(clearance**2-dz**2),-5.77,5.77);c.side=sign*Math.max(2,sign*c.side)
  if(c.last!==station){c.last=station;c.speed=Math.max(floor,c.speed*.7);c.hits++}
 }
 c.s=clamp(c.s+ds,start-10,finish)
 const a=kind==='jump'?clamp((c.s-b+11)/22):0
 const lift=4*1.54*a*(1-a)
 if(c.air===0&&lift>0)c.launches++
 c.landing=c.air>0&&!lift?.48:Math.max(0,c.landing-dt)
 c.air=lift;c.vy=lift?(1-2*a)*4*1.54*c.speed/22:0
 while(c.gate+1<gates.length&&c.s>=gates[c.gate+1])c.gate++
 while(c.gate>=0&&c.s<gates[c.gate])c.gate--
 if(c.s>=finish){c.done=t+dt*(finish-s)/ds;c.speed=0}
}
export function tick(cars,input,mode,t,start=0,finish=end){
 for(const c of cars)advance(c,c.id||!input?robot(c,mode):input,mode,t,start,finish)
 for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){
  const a=cars[i],b=cars[j];if(!contact(a,b))continue
  const dir=Math.sign(b.x-a.x)||Math.sign(b.id-a.id)
  a.side-=dir*step*48;b.side+=dir*step*48
  if(a.contact<=0&&b.contact<=0){a.touches++;b.touches++}
  a.contact=b.contact=.15
 }
}
