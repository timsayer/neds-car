import assert from 'node:assert/strict';
import {courses,menuIds} from '../docs/courses.js';
import {journeys,journeyList,NULLARBOR,ARCTIC} from '../docs/journeys.js';
import {GREAT_OCEAN,greatOcean,opposite} from '../docs/australia.js';
import {length,frame,chooseTrack,openRoad} from '../docs/track.js';
import {fresh,advance,pads,topSpeed} from '../docs/drive.js';
import {glass,icy} from '../docs/roadplay.js';
import {LINE,startRun,stepRun,stepFinish,contact} from '../docs/race.js';
import {grid,simulate,frame as snapshot,neutral} from '../multiplayer/race.js';

const car=(s,x=0,speed=36)=>Object.assign(fresh(),{s,x,speed,dist:s});
const tick=1/120;
chooseTrack(GREAT_OCEAN);
assert(!openRoad);
for(let s=0;s<2752;s+=17){
 const back=opposite(s),f=frame(s),g=frame(back);
 assert.equal(opposite(back),s);
 assert(f.at(-5).distanceTo(g.at(5))<.02&&f.dir.dot(g.dir)<-.999);
}
assert.equal(opposite(greatOcean.checkpoint),null);
const out=car(750,-2),home=car(opposite(750),2);
assert(!contact(out,car(home.s,-2),false));
assert(!contact(out,car(home.s+8,2),false));
assert(contact(out,home,false)&&out.speed<24&&home.speed<24);
assert(out.side*home.side>0&&!contact(out,home,false,true));
const crossing=(greatOcean.glass[0]+greatOcean.glass[1])/2;
for(const s of [crossing,opposite(crossing)]){
 assert(glass(s)&&!glass(s-90)&&!glass(s+90));
 const q=car(s,6.7);
 assert.equal(advance(q,0,tick).effect,'ocean');
 advance(q,0,2.95);
 assert(q.fall>0&&q.air<0&&!q.speed&&q.dist===s);
 assert(!contact(q,car(opposite(s),-q.x),false));
 advance(q,0,.06);
 assert(!q.fall&&q.shield&&q.air===0&&q.speed>0&&Math.abs(q.x)<4);
}
const shortCut=car(LINE-.1);
shortCut.dist+=length;
const miss=startRun(shortCut,'race',0,false,[],0,1);
stepRun(miss,.2,0,true,false,false);
assert(!miss.done&&!miss.laps.length);
const coast=startRun(fresh(),'race',0,false,pads(null),0,1);
stepRun(coast,200,0,true,false,false);
stepFinish(coast,90);
assert(coast.done&&coast.laps[0]>100000&&coast.laps[0]<180000);
assert(coast.field.every(q=>q.finish&&q.checkpoint===1&&q.roll.stopped));
console.log('Great Ocean Road round trip',coast.laps[0]/1000,'s');

// With two racers spread around the turn, test the authoritative room too.
// Both must receive the impact even though their scored distances are far apart.
const pair=grid(['OUT','BACK'],false,0,GREAT_OCEAN,1);
const [leaving,returning]=pair.field,controls=[neutral(),neutral()];
Object.assign(leaving,car(1700,-2.5,47));
Object.assign(returning,car(opposite(1700)-7,2.5,47),{checkpoint:1});
simulate(pair,.1,controls);
assert(pair.field.every(q=>q.events.bump&&q.speed<32));
simulate(pair,140,controls);
assert(pair.field.every(q=>q.laps.length===1&&q.finish>0));
assert(returning.finish<leaving.finish);

chooseTrack(NULLARBOR);
const road=journeys[NULLARBOR];
const empty=car(140);
empty.fuel=.01;
advance(empty,0,5);
assert(!empty.fuel&&Math.abs(empty.speed-topSpeed(0,false)/2)<.1&&empty.s>200);
for(const boosts of [false,true]){
 const pump=road.pumps[0],q=car(pump.s,-14),pass=car(pump.s);
 q.fuel=pass.fuel=12;
 const items=pads(null,boosts);
 assert.equal(advance(q,0,tick,0,false,true,false,items).effect,'fuel');
 assert(q.fuel===100&&!q.boost);
 assert(!advance(q,0,tick,0,false,true,false,items).effect);
 advance(pass,0,tick,0,false,true,false,items);
 assert(pass.fuel<12);
}
chooseTrack(ARCTIC);
const ice=car(journeys[ARCTIC].stops.find(t=>t.biome==='ice').s),dry=car(48);
assert(icy(ice.s)&&!icy(dry.s));
advance(ice,.9,.11);advance(dry,.9,.11);
assert(ice.steer<dry.steer&&ice.side<dry.side);

// Complete every route using driving inputs, including the detours to the
// pumps. A stale ten-lap selection must never force another trip.
assert.equal(journeyList.length,12);
for(const route of journeyList){
 const {id,name,stops,pumps}=route;
 chooseTrack(id);
 assert(openRoad&&courses[id]===route&&menuIds.includes(id));
 assert.equal(stops.at(-1).s,length+LINE);
 assert(stops.length>12&&stops.every((t,i)=>t.name&&(!i||t.s>stops[i-1].s)));
 assert(frame(LINE).pos.distanceTo(frame(length+LINE).pos)>length/3);
 assert(!contact(car(5),car(length+5),false));
 const q=fresh(),run=startRun(q,'trial',0,false,pads(null),0,10);
 assert.equal(run.count,1);assert.equal(run.finishLine,length+LINE);
 if(id===NULLARBOR){
  while(!run.done&&run.elapsed<720){
   const pump=pumps.find(t=>t.s>q.s);
   stepRun(run,.25,pump&&pump.s-q.s<150?-1:0,true,false,false);
  }
  assert(pumps.length>=10&&pumps.every(t=>q.used.has(t)));
 }else stepRun(run,720,0,true,false,false);
 assert(run.done&&q.lap===1&&q.dist>=length+LINE,name);
 assert.deepEqual(run.laps,[Math.round(1000*(q.finish-run.lineTime))]);
 const [min,max]=id===43?[300,420]:id>=39?[150,205]:id===16?[200,275]:id===22?[300,360]:id===NULLARBOR?[250,375]:[260,345];
 assert(run.laps[0]>min*1000&&run.laps[0]<=max*1000,name+' '+run.laps[0]);
 stepFinish(run,3);
 assert(q.s>length+LINE&&q.roll.stopped);
 console.log(name,run.laps[0]/1000,'s',stops.length,'stops');
}

// Different maps can tick interleaved in the same Worker. Include rear
// starting rows at negative distances and a hands-free driver in each room.
const rooms=journeyList.map(({id},i)=>{
 const room=grid(Array.from({length:Math.min(i+2,8)},(_,n)=>'D'+n),false,0,id,5);
 assert.equal(room.count,1);
 assert(room.field.every(q=>q.s===q.dist));
 const inputs=room.field.map((_,k)=>({...neutral(),auto:k===0}));
 return {room,inputs}
});
for(let t=15;t<=960;t+=15)for(const {room,inputs} of rooms){
 if(room.field.every(q=>q.roll?.stopped))continue;
 simulate(room,t,inputs);
 assert(snapshot(room).every(q=>q.v.every(Number.isFinite)));
}
for(const {room} of rooms){
 const data=journeys[room.track];
 for(const q of room.field){
  assert(q.finish>0&&q.roll.stopped&&q.s>data.length+LINE,data.name+' '+q.name);
  assert.deepEqual(q.laps,[Math.round(1000*q.finish)]);
 }
 if(room.track===NULLARBOR)assert(data.pumps.some(p=>room.field[0].used.has(p)));
}
console.log('All seven point-to-point rooms finished with 2–8 racers.');
