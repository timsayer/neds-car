import {RINGS} from '../docs/rings.js';
import {journeyGrid,simulateJourney,journeyFrame} from './journey.js';
import {NORTH} from '../docs/northern.js';
import {LAVA} from "../docs/volcano.js";
import {gpCourses} from "../docs/gptracks.js";
import {expeditions,twoWay} from '../docs/expeditions.js';
import {robotLane} from '../docs/roadplay.js';
import {courses,RING,NED,GREAT_OCEAN} from '../docs/courses.js';
import {chooseTrack,length,station,openRoad} from '../docs/track.js';
import {fresh,advance,pads,topSpeed} from '../docs/drive.js';
import {contact,park,rollOut,LINE,LAPS} from '../docs/race.js';
import {fields} from '../docs/net.js';
const h=1/120;
export const neutral=()=>({input:0,gas:false,brake:false});
export function grid(names,night,level,track=night?6:5,count=LAPS,boosts=true){
 if(track===RINGS)return journeyGrid(names,track,level,count,boosts);
 chooseTrack(track);if(openRoad)count=1;
 const field=names.map((name,i)=>{
  const dist=9-5*Math.floor(i/2);
  return Object.assign(fresh(),{name,x:i%2?2.2:-2.2,s:station(dist),dist,laps:[],events:{},ms:0});
 });
 return {track,count,night,level,field,items:pads(null,boosts),elapsed:0,ticks:0,contacts:[],parked:[0,0]};
}
export const order=r=>r.field.slice().sort((a,b)=>
 (a.finish??Infinity)-(b.finish??Infinity)||Number(!!a.dnf)-Number(!!b.dnf)||b.dist-a.dist);
export function simulate(r,target,inputs){
 // A Worker isolate can serve multiple circuits. Select the cached course
 // again on each synchronous pass, never across an await.
 if(r.track===RINGS)return simulateJourney(r,target,inputs);
 chooseTrack(r.track);
 const {field,night,level,items}=r;
 const stop=Math.floor(target/h+1e-7);
 while(r.ticks<stop){
  const from=r.elapsed;r.elapsed=++r.ticks*h;
  for(let i=0;i<field.length;i++){
   const q=field[i];
   if(q.dnf||q.finish!=null)continue;
   const c=inputs[i],prev=q.dist;
   // A disconnected kart cannot coast over the line or hit another player.
   if(c.offline){q.speed=0;continue}
   // Temporary hands-free driving keeps the race moving, at a modest pace.
   q.bot=c.auto?{lane:robotLane(q,r.track===NED?0:i%2?2.65:-2.65,i),targetSpeed:r.track>=45||courses[r.track].city?topSpeed(level,night)*.8:r.track===NORTH?34+level*3:r.track===LAVA?28+level*3:gpCourses[r.track]?gpCourses[r.track].speeds[level]*.8:expeditions[r.track]?(openRoad?31:51)+level*3:r.track===RING?44+level*4:r.track===NED||r.track===GREAT_OCEAN?32:openRoad?29+level*3:12+level*1.5,accel:5}:null;
   q.railTime=from;
   const e=advance(q,c.input,h,level,night,c.gas,c.brake,items,c.reverse);
   for(const key of ['hit','crash','scare','effect'])if(e[key])q.events[key]=e[key];
   const gate=LINE+(q.laps.length+1)*length;
   if(prev<gate&&q.dist>=gate&&(!twoWay(r.track)||q.checkpoint>q.laps.length)){
    const t=from+h*(gate-prev)/(q.dist-prev),ms=Math.round(t*1000);
    q.laps.push(ms-q.ms);q.ms=ms;q.events.lap=true;
    if(q.laps.length===r.count)q.finish=t;
   }

  }
  for(let i=0;i<field.length;i++)for(let j=i+1;j<field.length;j++){
   const a=field[i],b=field[j],k=i*field.length+j;
   if(inputs[i].offline||inputs[j].offline||a.dnf||b.dnf||a.finish!=null||b.finish!=null)continue;
   if(contact(a,b,night,r.contacts[k]>from)){
    r.contacts[k]=from+.54;
    a.events.bump=b.x>a.x?1:-1;b.events.bump=-a.events.bump;
    a.events.intensity=Math.abs(a.jolt);b.events.intensity=Math.abs(b.jolt);
   }
  }
  for(const car of field.filter(c=>c.finish!=null&&!c.roll).sort((a,b)=>a.finish-b.finish))park(r,car);
  for(const car of field)if(car.roll)rollOut(car,r.elapsed);
 }
}
export function frame(r){
 const ranked=order(r);
 return r.field.map(q=>({
  v:fields.map(k=>Math.round(q[k]*1000)/1000),laps:q.laps,pos:ranked.indexOf(q)+1,
  ...(r.track===RINGS?{journey:journeyFrame(q)}:{}),
  finish:q.finish,roll:q.roll&&{side:q.roll.side,stopped:q.roll.stopped},dnf:q.dnf
 }));
}
