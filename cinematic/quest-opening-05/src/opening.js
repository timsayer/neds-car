// Shared physical dimensions for the terrain, race, actors and chase camera.
import {shire,tavern} from './heritage/route.js'
import {frame,stages,raft,ease,windowed,clamp,mix} from './route.js'
export const {door,back,oakIn,oakOut,pondIn,pondOut}=shire
// Keep the racing line open until five metres from the nose. Settle the
// order once, then take the remaining lateral movement out over the ramp.
export const halfKart=1.56,approach=5,mergeAt=door-halfKart-approach
export const hall=s=>ease(mergeAt,mergeAt+approach,s)*ease(back+20,back+2,s)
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
// Room for two 2.26 m karts with some steering margin, never a third.
export function narrows(id,u){
 if(id===13)return Math.max(windowed(u,.049,.164,.045),windowed(u,.255,.341,.052),windowed(u,.737,.79,.052),windowed(u,.896,.96,.04))
 if(id===14)return Math.max(windowed(u,.037,.059,.036),windowed(u,.273,.336,.043),windowed(u,.533,.596,.041),windowed(u,.835,.949,.045))
 return 0
}
export function limit(s){
 const g=stages[1]
 if(s<back+30)return mix(6.04,.49,hall(s))-1.57*mud(s)
 if(s>=g.start&&s<g.end)return 6.04+2.14*windowed((s-g.start)/g.len,.313,.766,.08)
 if(s>=stages[12].start&&s<stages[13].end){
  const mine=s<stages[12].end?stages[12]:stages[13]
  const u=(s-mine.start)/mine.len
  // Same cross-section for the collision rails, deck, kerbs and supports.
  const width=mine.id===14?mix(6.04,2.06,windowed(u,.036,.961,.036)):6.04
  return mix(width,1.67,narrows(mine.id,u))
 }
 const field=stages[27]
 if(s>=field.start&&s<field.end)return 6.04+15.9*ease(0,.024,(s-field.start)/field.len)*(1-ease(.563,.686,(s-field.start)/field.len))
 if(s>=stages[15].start&&s<stages[15].end){
  const u=(s-stages[15].start)/stages[15].len
  if(raft(16,u))return 5.62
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
export const gap=3.84
// The front row competes until the merge. Do not brake the winner of a
// close finish. Meter the next kart in as soon as the tail is clear.
export function singleFile(order){
 for(let i=1;i<order.length;i++){
  const lead=order[i-1],car=order[i]
  if(lead.done!==null||car.done!==null||lead.s<mergeAt&&lead.arrived==null||car.s>back+11||lead.s-car.s>gap)continue
  const space=lead.s-gap*ease(back+28,back+11,lead.s)
  const stop=Math.max(mergeAt-.01,space)
  if(car.s>stop){
   car.s=stop
   car.speed=Math.min(car.speed,Math.max(0,lead.speed)*(stop<=mergeAt?.44:1))
   if(stop<=mergeAt)car.x=car.prevX
  }
 }
}
