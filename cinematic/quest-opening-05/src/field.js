// The riders and the arch under the great beast are part of the race.
// Positions are in metres. One moving formation per lap, shared by every
// entrant and sampled by the renderer without advancing simulation time.
import {stages,ease,mix} from './route.js'
const field=stages[27],{start,len}=field
const pace=[23.4,26.9,30.9,34.4]
// The file extends back through the start line. Its phase repeats well
// behind the players, never on the approach to an individual kart.
const pitch=23,rows=18,span=rows*pitch
const ranks=[
 [-19,-12.4,-6.46,0,7.1,14.6,20.2],
 [-21,-14.6,-8.2,-1.3,5.2,10.8,17.7],
 [-18.8,-12.4,-6.05,1.32,8.1,14.4,21.1],
 [-21,-15,-8.39,-.64,5.4,12.6,19.1],
 [-18.6,-11.2,-4.8,.6,7.8,13.4,19.8],
 [-20.7,-14.5,-7.9,-1.2,5.1,11.8,18.1]
]
export const riders=Array.from({length:rows},(_,i)=>ranks[i%ranks.length]).flatMap((row,i)=>row.map((x,j)=>{
 const mark=start+18+pitch*i
 // Offset alternate openings by half a gap. Straight lines through one
 // file lead into the next, even in the middle of the charge.
 if(i%2)x+=2.17
 if(i%3===2)x-=1.27
 return {id:28,key:'horse'+(i*7+j),horse:true,x,side:Math.sign(x),row:i,mark,
  from:mark-3.5,to:mark+3.5,edge:2.08,hold:.69,back:0,label:'Riders'}
}))
export const giantU=.612
const gate=start+giantU*len
export const giant={id:28,key:'giant',label:'Oliphaunt',from:gate-7.75,to:gate+7.75,hold:.93,back:0,side:0}
export function fieldState(){
 return {riders:riders.map(h=>({...h})),age:0,down:0,kneel:0}
}
export function sampleField(state,age,mode,fallen=-1){
 state.age=age
 state.kneel=ease(.06,.82,fallen)
 state.down=ease(.35,1.52,fallen)
 // Each rank runs with the pack and peels away at the shield
 // wall. Reserve riders keep moving through for late arrivals.
 const speed=pace[mode],distance=age*speed
 for(let i=0;i<riders.length;i++){
  const h=state.riders[i],base=riders[i]
  // A travelling surge carries a few ranks up to kart pace at a time.
  // Adjacent ranks can never swap or close off a passing gap.
  const phase=base.row*Math.PI*2/rows,run=phase+distance*.044
  const travel=base.mark-start+distance+6.76*(Math.sin(run)-Math.sin(phase))
  const z=(travel+33)%span-33,s=start+z
  const split=ease(340,372,z),k=base.side||1
  const sway=.62*(Math.sin(.82*age+base.row)-Math.sin(base.row))+.21*(Math.sin(age+i)-Math.sin(i))
  h.x=base.x+sway+k*split*(24-Math.abs(base.x))
  h.from=s-3.5;h.to=s+3.5;h.s=s;h.live=z>8&&z<377
  h.speed=speed*(1+.044*6.76*Math.cos(run));h.turn=-k*.74*Math.sin(split*Math.PI)
 }
 return state
}
export function stepField(cars,t,mode){
 let states
 for(const c of cars){
  if(c.done!==null||c.s<start||c.s>start+len*.73)continue
  const lap=c.lap||1
  states??=cars[0].formations??={}
  const field=states[lap]??={...fieldState(),start:t}
  if(c.s>=gate+9&&field.fell==null)field.fell=t
  c.battle=field
 }
 if(states)for(const state of Object.values(states))sampleField(state,t-state.start,mode,state.fell==null?-1:t-state.fell)
}
export function nearby(c,range,passing=false){
 let best,distance=Infinity
 for(const h of c.battle?.riders||riders){
  // A rising rank can retake a kart in the muddy patch. Keep its gap
  // until the rear bumper is well clear or the rider is dropping away.
  const behind=passing&&(h.speed>c.speed-4.8||h.row===c.gapRank)?4.6:1
  if(h.live===false||h.to+behind<c.s||h.from>c.s+range||h.key===c.cleared?.key)continue
  if(passing&&h.from>c.s+6&&c.speed+1<h.speed)continue
  const d=Math.abs((h.to+h.from)*.5-c.s)+.21*Math.abs(h.x-c.x)
  if(d<distance){best=h;distance=d}
 }
 return best
}
// The outer lanes remain open. A standing animal has two pairs of
// feet. As it falls right its flank replaces the opening between them.
export function giantHit(x,down){
 return down<.17?Math.abs(Math.abs(x)-4.27)<2.84:x>mix(-1.8,-5.61,down)&&x<mix(7.3,16.7,down)
}
export function fieldLine(c,target){
 const battle=c.battle
 if(!battle)return target
 const to=gate-c.s
 if(to<45&&to> -10){
  if(to<31)c.archSide??=battle.fell!=null?-1:Math.abs(c.x)<5.7?0:Math.sign(c.x)
  const line=battle.fell!=null?-9.8:(c.archSide??0)*10.3
  return mix(target,line,ease(45,23,to))
 }
 if(to<=-10)return target
 const h=nearby(c,18,true)
 if(!h)return to>70?c.gapAim??target:target
 const row=battle.riders.filter(r=>r.row===h.row)
 // Re-evaluate the actual moving gap, keeping it through the rear feet.
 // A kart already alongside needs to clear that rank before switching.
 const candidates=[]
 for(let i=1;i<row.length;i++){
  const a=row[i-1].x,b=row[i].x
  if(b-a<4.89)continue
  const x=(a+b)/2
  if(Math.abs(x)>19.6)continue
  candidates.push(x)
 }
 const aim=c.id?((c.id%2?1:-1)*(c.id%4<2?12:5)):0
 const bias=x=>Math.abs(x-c.x)+.43*Math.abs(x-aim)+.26*Math.abs(x-(c.gapAim??c.x))
 if(!candidates.length)return target
 const best=candidates.reduce((a,b)=>bias(a)<bias(b)?a:b)
 const saved=c.gapRank===h.row?candidates.find(x=>Math.abs(x-c.gapAim)<1.5):null
 c.gapRank=h.row;c.gapAim=saved??best
 return c.gapAim
}
