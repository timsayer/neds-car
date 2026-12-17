import assert from 'node:assert/strict';
import {chooseTrack} from '../docs/track.js';
import {journeys,NULLARBOR} from '../docs/journeys.js';
import {needsStop,lastPump,pitLane} from '../docs/roadplay.js';
import {fresh,advance,pads,topSpeed} from '../docs/drive.js';
import {startRun,stepRun} from '../docs/race.js';
import {roadTraffic,truckLane,truckNose,truckLength,trafficAhead} from '../docs/freight.js';
import {grid,simulate,neutral} from '../multiplayer/race.js';

chooseTrack(NULLARBOR);
const {pumps}=journeys[NULLARBOR];
const car=(s,x,speed=39)=>({...fresh(),s,dist:s,x,speed,fuel:20});
const step=1/120;

for(const boosts of [false,true]){
 const items=pads(null,boosts);
 const p=pumps[0];
 const through=car(p.s-154,0),detour=car(through.s,0);
 const shoulder=car(p.s-60,-9.4);
 advance(shoulder,0,3,0,false,true,false,items);
 assert(!shoulder.used.has(p),'The old shortcut on the shoulder must not dispense petrol');
 let now=0,serviceEnd,throughEnd,refills=0,kicks=0;
 while(!serviceEnd&&now<25){
  now+=step;
  advance(through,0,step,0,false,true,false,items);
  const {effect}=advance(detour,detour.s<p.s?-1:0,step,0,false,true,false,items);
  if(effect==='fuel'){
   refills++;
   assert(!detour.boost&&detour.fuel===100&&detour.speed<10);
   assert(Math.abs(detour.x-pitLane)<2.2)
  }
  if(effect==='boost'){
   kicks++;
   assert(Math.abs(detour.s-p.s-47)<3&&detour.boost>2);
   assert.equal(refills,1)
  }
  if(through.s>p.s+154&&!throughEnd)throughEnd=now;
  if(detour.s>p.s+154)serviceEnd=now
 }
 assert.equal(refills,1);
 assert.equal(kicks,+boosts);
 assert(detour.fuel>90&&through.fuel<20);
 const cost=serviceEnd-throughEnd;
 assert(cost>2&&cost<7,'Pit cost '+cost);
 console.log('Pit lane time cost',cost.toFixed(2),'s, boosts',boosts)
}

for(const [i,truck] of roadTraffic.entries()){
 const time=14+i*3,tail=truckNose(truck,time)-truckLength;
 const bump=car(tail-1.5,truckLane),pass=car(tail-1.5,2.8);
 bump.railTime=pass.railTime=time;
 bump.boost=pass.boost=1;
 assert.equal(advance(bump,0,step).effect,'truck');
 assert(!bump.boost&&bump.speed<23&&bump.hit&&bump.shock);
 assert.notEqual(advance(bump,0,step).effect,'truck');
 assert(!advance(pass,0,step).effect&&pass.speed>35&&pass.boost);
 const room=grid(['Left','Right'],false,0,NULLARBOR,1,true);
 room.ticks=Math.round(time/step);room.elapsed=time;
 for(const q of room.field)Object.assign(q,{dist:tail-1.5,s:tail-1.5,speed:39});
 simulate(room,time+step,[neutral(),neutral()]);
 assert.equal(room.field[0].events.effect,'truck');
 assert(!room.field[1].events.effect)
}

const spare=car(lastPump.s+10,0);
spare.fuel=0;
advance(spare,0,4);
assert(Math.abs(spare.speed-topSpeed(0,false)*.75)<.5,'Reserve after last roadhouse');
function drive(strategy){
 const q=fresh(),run=startRun(q,'trial',0,false,pads(null),0,1);
 while(!run.done&&run.elapsed<600){
  const p=pumps.find(t=>t.s>q.s);
  const fill=p&&p.s-q.s<150&&(
   strategy==='every'||strategy!=='none'&&!(strategy==='miss'&&p===lastPump)&&needsStop(q,p));
  stepRun(run,.1,fill?-1:trafficAhead(q,110)?.77:0,true,false,false)
 }
 assert(run.done);
 const stops=pumps.filter(p=>q.used.has(p));
 console.log(strategy,'stops',stops.length,'race',run.elapsed.toFixed(1),'s');
 return {q,time:run.elapsed,stops}
}
const best=drive('planned'),miss=drive('miss'),every=drive('every'),none=drive('none');
assert(best.stops.length===3&&best.q.fuel>0);
assert(best.time>260&&best.time<320);
assert(every.time>best.time+15&&none.time>every.time+50);
assert(miss.time>best.time+1&&miss.time<best.time+22);
