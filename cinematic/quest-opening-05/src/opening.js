// Shared physical dimensions for the terrain, race, actors and chase camera.
import {shire,tavern} from './heritage/route.js'
import {frame,stages,ease,windowed,clamp,mix} from './route.js'
export const {door,back,oakIn,oakOut,pondIn,pondOut}=shire
// Road coordinates locate the centre of the 3.12 m kart. Decide the
// order when the nose has one metre left, and finish by the door plane.
export const halfKart=1.56,mergeAt=door-halfKart-1
export const hall=s=>ease(mergeAt,mergeAt+1,s)*ease(back+20,back+2,s)
export const inside=s=>ease(door-9,door-.5,s)*ease(back+20,back+6,s)
export const mud=s=>windowed(s,pondIn+4,pondOut-5,12)
export const party=s=>windowed(s,oakIn-4,oakOut+56,14)
export const deckHalfLength=7.15,deckHalfWidth=2.04
export const inn=stages[5].start+tavern.entry-tavern.start
export const table=stages[5].start+tavern.table-tavern.start
export const rearGate=stages[5].start+tavern.exit-tavern.start
export const tabletop={halfWidth:2.24,halfLength:5.45,height:1.41}
export const clearanceX=tabletop.halfWidth+1.31,clearanceZ=tabletop.halfLength+1.55
export const dining=s=>Math.abs(s-table)<clearanceZ
export function limit(s){
 const g=stages[1]
 if(s<back+30)return mix(6.04,.49,hall(s))-1.57*mud(s)
 if(s>=g.start&&s<g.end)return 6.04+2.14*windowed((s-g.start)/g.len,.313,.766,.08)
 const field=stages[27]
 if(s>=field.start&&s<field.end)return 6.04+15.9*windowed((s-field.start)/field.len,.153,.45,.124)
 if(s>=stages[15].start&&s<stages[15].end){
  const u=(s-stages[15].start)/stages[15].len
  if(u>=.255&&u<.736)return 5.62
 }
 return 6.04
}
// A kart is committed to its side until its tail clears the table.
export function tableSide(c){
 return c.rounding||Math.sign(c.x)||Math.sign(c.side)||(c.id===1?-1:1)
}
export function avoidTable(c,next){
 if(!dining(next)){
  // Preserve the chosen line while the initial rebound clears the near end.
  if(Math.abs(next-table)>clearanceZ+.75)c.rounding=0
  return next
 }
 if(!c.rounding){
  c.rounding=tableSide(c)
  if(Math.abs(c.x)<clearanceX){
   c.tableHits++;c.side=c.rounding*4.6
   c.speed=Math.sign(c.speed)*Math.min(.9,Math.abs(c.speed)*.08)
   c.kick=.37
   return c.s-Math.sign(next-c.s)*.24
  }
 }
 if(c.rounding*c.x<clearanceX){
  // After the initial bump, slide along the edge even with the key held.
  if(Math.abs(c.x)<clearanceX-.05&&c.kick>0)return c.s
  if(Math.abs(c.x)<clearanceX-.05&&!dining(c.s)){
   c.side=c.rounding*4.6
   c.x=c.rounding*Math.min(clearanceX,Math.abs(c.x)+.035)
   return c.s
  }
  c.x=c.rounding*clearanceX
  c.side=c.rounding*Math.max(.62,c.side*c.rounding)
 }
 return next
}
export const gap=5.05
// Hold only at the sill. A follower can keep racing up to the line even
// while the preceding kart is in the hall. Never move a waiting row back
// by a full car length to make room for a queue.
export function singleFile(order){
 for(let i=1;i<order.length;i++){
  const lead=order[i-1],car=order[i]
  if(lead.done!==null||car.done!==null||lead.s<mergeAt&&lead.arrived==null||car.s>back+11||lead.s-car.s>gap)continue
  if(!car.squeeze&&!lead.squeeze&&lead.s<mergeAt+1&&Math.abs(lead.s-car.s)<1.1&&Math.abs(lead.x-car.x)>1.75){
   for(const k of [car,lead]){k.squeeze=true;k.jolt=.245;k.speed*=.34;k.clutch=.29}
   car.clutch=.48
  }
  const stop=Math.max(mergeAt-.005*i,lead.s-gap*ease(back+28,back+11,lead.s))
  if(car.s>stop){
   car.s=stop
   car.speed=stop<=mergeAt?0:Math.min(car.speed,lead.speed)
   if(stop<=mergeAt)car.x=car.prevX
  }
 }
}
