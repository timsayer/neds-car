// The location of every physical prop comes from this module, including the
// visuals. One clock per field, never the camera's position or a frame count.
import {stages,ease,clamp,mix} from './route.js'
export const docks=[-6.6,-2.2,2.2,6.6]
export const pier=stages[1].start+.37*stages[1].len,far=stages[1].start+.71*stages[1].len
export const nextBoat=(far-pier)*.258
export const nearestDock=x=>docks.reduce((a,b)=>Math.abs(a-x)<Math.abs(b-x)?a:b)
export const vacant=(cars,x,c)=>!cars.some(o=>o!==c&&o.deck===x&&o.s<pier+nextBoat)
// With fewer than four drivers, the unused ferries leave with the last
// occupied boat. These passengers never reserve a racing lane.
export function crossings(cars){
 const lap=cars[0]?.lap??1
 const local=cars.filter(c=>(c.lap??1)===lap)
 const trips=local.filter(c=>c.trip?.lap===lap).sort((a,b)=>a.trip.rank-b.trip.rank)
 if(trips.length&&trips.length<4&&trips.length===local.length){
  const last=trips.at(-1)
  for(const dock of docks){
   if(trips.length===4)break
   if(trips.some(c=>c.trip.dock===dock))continue
   trips.push({s:last.s,deck:last.deck==null?null:dock,trip:{...last.trip,dock,rank:trips.length},extra:true})
  }
 }
 return trips
}
export const miss={key:'ferry',id:2,side:0,from:pier,to:pier+1,back:10,hold:1.47,label:'Missed ferry'}
export const ferryAim=(c,cars)=>{
 const x=c.x
 if(c.retryDock)return c.retryDock
 const free=docks.filter(d=>vacant(cars,d,c))
 const preferred=c.id%2?-1:1
 const score=d=>Math.abs(d-x)+(Math.sign(d)===preferred?0:.55)
 return (free.length?free:docks).reduce((a,b)=>score(a)<score(b)?a:b)
}
// A boat carries its own passenger to the far slip, even after a pedal
// release. A driver may pick a different empty berth while waiting.
export function board(c,mode,cars,capture,t=0){
 if(c.deck!=null){
  if(c.s>=far){
   if(c.trip)c.trip.landed=t
   c.deck=null;c.retryDock=null;c.waiting=false
   return
  }
  const k=ease(0,4.7,c.s-pier)
  c.x=mix(c.deckEntry,c.deck,k)
  c.side=c.heading=c.steer=c.recoil=0
  return
 }
 if(c.s<pier){if(c.s<pier-2)c.waiting=false;return}
 if(c.s>=far||c.incident||c.done!==null||c.speed<0)return
 const d=nearestDock(c.x)
 if(Math.abs(d-c.x)>[1.69,1.5,1.32,1.19][mode]){
  c.retryDock=d;c.waiting=false
  capture(c,miss,mode,Math.sign(c.x-d))
 }else if(!vacant(cars,d,c)){
  c.s=pier-.14;c.speed=0;c.waiting=true
 }else{
  // Count actual departures, including boats already on the other side.
  // Each lap has its own seats. An empty slip, miss or wait cannot take one.
  const lap=c.lap??1,rank=cars.filter(o=>o.trip?.lap===lap).length
  c.trip={lap,rank,dock:d,boarded:t,landed:null}
  c.deck=d;c.deckEntry=c.x;c.waiting=false;c.retryDock=null
  c.s=pier;c.speed=Math.min(Math.max(c.speed,8),13.4)
 }
}
// Drive the physical strike and the painted arm from the same race clock.
// A short splash and high coil always precede a fast downward sweep.
export function lash(h,t,seed=1){
 const i={reach:0,hook:1,lash:2}[h.key],period=2.76+i*.29
 const phase=(t+.11+i*.15+(seed%17)*.019)%period
 const ready=period-phase
 const lift=ease(.91,.24,ready)*(1-ease(.19,.012,ready))
 const hide=ease(.72,1.22,phase)*(1-ease(1.14,.78,ready))
 return {live:phase<.86,phase,lift,hide,slam:Math.max(0,1-phase/.47)}
}
export const slides=[{id:22,u:.356,sign:1,key:'orthanc',label:'Falling stone'},
 {id:33,u:.277,sign:-1,key:'volcanic',label:'Volcanic rock'}]
for(const h of slides)Object.assign(h,{centre:stages[h.id-1].start+h.u*stages[h.id-1].len,hold:1.07,back:0,side:0,rolling:true})
// Draws are deterministic for replays. Lanes vary with the race, lap and throw.
export function throwAt(h,seed,index){
 let bits=Math.imul((seed>>>0)^Math.imul(index+173*h.id,0x9e3779b1),0x85ebca6b)
 bits=Math.imul(bits^(bits>>>13),0xc2b2ae35)
 return [-3.63,0,3.63][((bits^(bits>>>16))>>>0)%3]
}
export function rockAt(h,seed,age){
 const round=Math.floor(age/5.2),t=age-round*5.2
 const lane=throwAt(h,seed,round),fly=clamp(t/1.25),roll=clamp((t-1.25)/3.15)
 const x=mix(h.sign*15.5,lane,fly)+.34*Math.sin(roll*6.28)
 const s=h.centre+19-40*roll
 return {lane,x,s,y:1.37+(1-fly)*10+Math.sin(fly*Math.PI)*8+Math.abs(Math.sin(roll*12))*(1-roll)*.83,
  roll,t,live:t>=1.25&&t<4.4,show:t<4.4,fade:ease(4.4,4.05,t)}
}
export function stepStones(cars,t){
 for(const h of slides){
  const key=h.key
  // First entrant starts the volley, including when the player is behind.
  if(!cars.some(c=>!c.done&&Math.abs(c.s-h.centre)<106))continue
  const field=cars[0],lap=Math.max(...cars.filter(c=>Math.abs(c.s-h.centre)<106).map(c=>c.lap||1))
  const clocks=field.slides??={}
  const start=clocks[key+lap]??=t
  const rock=rockAt(h,(field.seed??1)+lap*73,t-start)
  rock.h=h
  for(const c of cars)c[key]=rock
 }
}
export function localStone(c,id){
 if(id===22)return c.orthanc
 if(id===33)return c.volcanic
}
export function stoneLine(c,rock){
 if(rock.lane>1)return -2.68
 if(rock.lane< -1)return 2.68
 return (rock.h.id===33?1:rock.h.id===22?-1:Math.sign(c.x)||1)*3.54
}
