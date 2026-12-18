import assert from 'node:assert/strict';
import {atlantic,north,chart,northern,WILD,NORTH} from '../docs/northern.js';
import {fresh,pads} from '../docs/drive.js';
import {startRun,stepRun,stepFinish,LINE} from '../docs/race.js';
import {length,frame,chooseTrack,bend} from '../docs/track.js';
import {grid,simulate,neutral} from '../multiplayer/race.js';
assert.equal(new Set(atlantic.stops.map(s=>s.county)).size,9);
assert.equal(atlantic.stops.filter(s=>s.kind==='signature').length,15);
assert.equal(atlantic.stops.at(-1).index,188);
assert.equal(new Set(atlantic.stops.filter(p=>p.passport).map(p=>p.passport)).size,188);
assert.equal(north.bridges.length,6);
assert.equal(north.stops.filter(p=>p.kind==='detour').length,16);
for(const id of [WILD,NORTH]){
 chooseTrack(id);
 const {stops,route,name,bridges}=northern[id];
 assert.equal(stops.at(-1).s,length+LINE);
 for(const [i,p] of route.entries()){
  assert(!i||p.s>route[i-1].s,p.name);
  assert(Object.values(chart(northern[id],p.s)).every(Number.isFinite));
 }
 for(let s=0;s<length;s+=2){
  const a=frame(s),b=frame(s+2);
  assert(Math.abs(bend(s))<.04,name+' bend '+s);
  assert(a.pos.y>-2&&a.dir.dot(b.dir)>.98,name+' crest '+s)
 }
 if(id===WILD){
  assert(Math.abs(frame(length+150).pos.y-frame(length).pos.y)<.001,'Level parking quay');
  assert(frame(length+150).pos.y>0)
 }else{
  assert(frame(0).pos.distanceTo(frame(length).pos)<.01);
  for(const b of bridges){
   assert(b.span>25);
   assert(Math.abs(frame(b.s+b.span*.32).pos.y-frame(b.s-b.span*.32).pos.y)<1.2,b.name+' level deck')
  }
 }
 const points=route.map(p=>p.s);
 for(const boosts of [true,false]){
  const q=fresh(),run=startRun(q,'trial',0,false,pads(null,boosts),0,1);
  stepRun(run,540,0,true,false,false);
  const seconds=run.laps[0]/1000;
  assert(run.done&&seconds>(id===WILD?300:240)&&seconds<(id===WILD?420:380),name+' '+seconds);
  stepFinish(run,4);
  assert(q.roll.stopped&&frame(q.s).pos.y>0);
  console.log(name,'beginner',boosts?'with boosts':'no boosts',seconds)
 }
 const controls=Array.from({length:4},()=>neutral()),match=grid(controls.map((_,i)=>String(i)),false,0,id,1);
 for(let t=1;t<500&&!match.field.every(q=>q.finish>0);t++)simulate(match,t,controls);
 assert(match.field.every(q=>q.finish>0),name+' online finish');
 chooseTrack(0);chooseTrack(id);
 assert.deepEqual(route.map(p=>p.s),points,'Replay must not rescale stops')
}
