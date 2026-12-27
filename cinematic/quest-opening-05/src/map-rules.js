// The same run, garage grid, time units and event contract as docs/race.js.
// The home gate joins the opening Shire on repeat laps. Each kart
// crosses Home independently and carries its speed into the next lap.
import {grid,step,tick,checkpoint} from './race.js'
import {frame,end,stages} from './route.js'

// Clear stretches with room to use the entire boost before a story beat,
// hazard or jump. These are also the coordinates used to draw the arrows.
// Metres from the start of each stage, so changing a gallery never
// shifts a pickup into a later scene. Place mine boosts on the exits.
export const strips=[[3,229],[8,164],[9,254],[10,399],[11,239],[12,199],
 [13,419],[14,738],[15,224],[16,379],[20,294],[21,389],[23,209],[24,274],
 [25,219],[26,209],[27,284],[30,284],[32,249],[35,244],[37,259]]
 .map(([id,d],i)=>({type:'boost',s:stages[id-1].start+d,x:[0,-1.3,1.3][i%3],span:3.15}))

export function prepare(run,boosts,seed){
 const {field,level,type,count}=run,initial=grid(0,field.length-1,seed)
 run.items=boosts?strips:[]
 run.finishLine=end*count
 run.course={length:end,path(s){
  const f=frame(s)
  return {x:f.x,y:f.z,angle:f.yaw}
 },step:advance}
 for(const [i,c] of field.entries()){
  Object.assign(c,initial[run.online?c.slot:i])
  c.parkAt=null
  c.formations=c.gapAim=c.gapRank=c.archSide=c.battle=null
  if(type==='trial')c.s=-10
  c.prevS=c.dist=c.s
  c.level=level
  c.manual=level!==0
  c.nextStrip=0
 }
 run.place=1+field.filter(c=>c.dist>field[0].dist).length
}

function crossLine(run,c,events){
 const player=c===run.field[0],practice=run.type==='practice'
 if(run.online){
  const ms=Math.round(c.done*1000)
  c.laps.push(ms-c.ms);c.ms=ms;c.feedback.lap=true
 }else if(player){
  events.lap=true
  if(!practice){
   const ms=Math.round((c.done-run.lineTime)*1000)
   run.laps.push(ms-run.lastSplit)
   run.lastSplit=ms
  }
 }
 if(!practice&&c.lap===run.count){
  c.finish=c.done
  if(player&&!run.online)run.done=true
  return
 }
 c.lap++;c.arrived=c.entryX=c.trip=null;c.gapAim=c.gapRank=c.archSide=c.battle=null;c.orthanc=c.volcanic=null
 // Carry the unused fraction of the physics step past the gate.
 c.s=c.prevS=Math.max(0,(run.elapsed-c.done)*c.entrySpeed)
 c.done=null
 c.speed=c.entrySpeed
 c.gate=checkpoint(0)
 c.nextStrip=0
 c.grace=.8
 c.cleared=null
 c.recoil=0
 c.x=Math.max(-5.5,Math.min(5.5,c.x))
}

export function advance(run,seconds,input,gas,brake,reverse){
 const {field,level}=run,player=field[0],coast=run.done
 // As in the base game the clock locks at the flag while opponents finish.
 const timer=coast?(run.post??={carry:0,elapsed:run.elapsed}):run
 const events={},controls={steer:input,gas,brake,reverse}
 timer.carry+=seconds
 while(timer.carry+1e-10>=step&&(!run.done||coast)){
  timer.carry-=step
  player.throttle=(!brake&&!reverse&&(level===0||gas))?1:0
  timer.elapsed=stepFieldAt(run,field,controls,timer.elapsed,events)
 }
 if(!coast)run.place=1+field.slice(1).filter(c=>c.finish!=null?player.finish==null||c.finish<player.finish:c.dist>player.dist).length
 return events
}


// One physics step for both the local race and every occupied network seat.
export function stepFieldAt(run,field,controls,now,events){
  const {level,type,items}=run,player=run.field[0]
  for(const c of field){
   if(c.finish!=null)continue
   c.entrySpeed=c.speed
   c.boost=c.incident||c.wedged?0:Math.max(0,c.boost-step)
  }
  tick(field,controls,level,now)
  now+=step
  for(const c of field){
   if(c.finish!=null)continue
   if(type==='trial'&&run.lineTime==null&&c.s>=0){
    run.lineTime=now-step*c.s/Math.max(.00001,c.s-c.prevS)
   }
   const pad=items[c.nextStrip]
   if(pad&&c.s>=pad.s){
    c.nextStrip++
    if(!c.incident&&c.speed>0&&Math.abs(c.x-pad.x)<=pad.span){
     c.boost=2.16
     if(run.online)c.feedback.effect='boost'
     else if(c===player)events.effect='boost'
    }
   }
   if(c.done!=null)crossLine(run,c,events)
   c.dist=(c.lap-1)*end+c.s
  }
  return now
}
