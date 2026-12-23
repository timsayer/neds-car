// Shared physical dimensions for the terrain, race, actors and chase camera.
import {shire,tavern} from './heritage/route.js'
import {frame,stages,ease,windowed,clamp,mix} from './route.js'
export const {door,back,oakIn,oakOut,pondIn,pondOut}=shire
export const hall=s=>ease(door-32,door-4,s)*ease(back+20,back+2,s)
export const inside=s=>windowed(s,door-3,back+6,14)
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
// Take the order *before* integrating. Follow the leader through the throat,
// including if the leader brakes. Queue length grows progressively on approach.
export function singleFile(order){
 for(let i=1;i<order.length;i++){
  const lead=order[i-1],car=order[i]
  if(lead.incident||car.incident||lead.done!==null||car.done!==null||lead.s<door-29||car.s>back+11||lead.s-car.s>gap)continue
  // A tight side-by-side arrival costs both cars momentum once.
  // A short clutch delay breaks the tie without pinning the second driver.
  if(!car.squeeze&&!lead.squeeze&&lead.s>door-24&&lead.s<door-13&&Math.abs(lead.s-car.s)<1.1&&Math.abs(lead.x-car.x)>1.75){
   for(const k of [car,lead]){k.squeeze=true;k.jolt=.245;k.speed*=.34;k.clutch=.29}
   car.clutch=.48
  }
  const span=gap*windowed(lead.s,door-12,back+11,17)
  if(car.s>lead.s-span){
   car.s=lead.s-span
   car.speed=Math.min(car.speed,lead.speed)
  }
 }
}
