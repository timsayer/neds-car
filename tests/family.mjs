import assert from 'node:assert/strict';
import {NED,POLLY,JESSE,family} from '../docs/courses.js';
import {length,chooseTrack,lip,peak,frame} from '../docs/track.js';
import {fresh,pads,advance} from '../docs/drive.js';
import {startRun,stepRun,stepFinish,contact} from '../docs/race.js';
import {grid,simulate,frame as snapshot,neutral} from '../multiplayer/race.js';
import {webHazards} from '../docs/jessepath.js';
import {lakeGap} from '../docs/nedpath.js';

const car=(s,x=0,speed=35)=>Object.assign(fresh(),{s,dist:s,x,speed});
chooseTrack(NED);
assert(pads(null).length>=40);
const mid=(peak.loopIn+peak.loopOut)/2;
assert(frame(mid).up.y<-.99);
for(let s=peak.loopIn-5;s<peak.loopOut+5;s++){
 const f=frame(s);
 assert(f.up.dot(frame(s+1).up)>.99);
 assert(Math.abs(f.dir.dot(f.up))<1e-6);
 assert(Math.abs(f.right.dot(f.up))<1e-6)
}
const [a,b]=peak.cross.map(s=>car(s));
assert(!contact(a,car(b.s-6),false));
assert(contact(a,b,false)&&a.speed<22&&b.speed<22&&a.side*b.side<0);
assert(!contact(a,b,false,true));
const items=pads(null);
const slow=car(lip-.05,0,12);
slow.dist+=length;slow.lap=2;
for(const p of items)if(p.s<lip)slow.used.add(p);
for(let i=0;i<450&&!slow.fall;i++)advance(slow,0,1/120,2,false,false,false,items);
assert(slow.fall&&slow.s<lip+lakeGap&&slow.air<0);
advance(slow,0,.8,0,false,false,false,items);
assert(slow.s<lip-90&&slow.shield&&slow.lap===2);
assert(Math.abs(slow.dist-slow.s-length)<1e-5);
assert(items.filter(p=>p.s>slow.s&&p.s<lip).every(p=>!slow.used.has(p)));
advance(slow,0,5.5,0,false,false,false,items);
assert(slow.s>lip+lakeGap&&!slow.fall);
for(const hand of peak.hands){
 const caught=car(hand.s-2,hand.side*3),clear=car(hand.s-2,-hand.side*3);
 assert.equal(advance(caught,0,.01).effect,'yeti');
 assert(!advance(clear,0,.01).effect);
 advance(caught,0,.6);
 assert(caught.s<hand.s-40&&caught.shield&&Math.abs(caught.x)<.1)
}
chooseTrack(POLLY);
const dive=car(.25*length,0,20),meadow=car(.08*length,0,20),sky=car(.65*length,0,20);
advance(dive,0,2);advance(meadow,0,2);advance(sky,0,.05);
assert(dive.speed<meadow.speed*.85&&sky.air>4.5);
advance(sky,0,11);assert.equal(sky.air,0);
chooseTrack(JESSE);
for(const [i,h] of webHazards.entries()){
 const bot=car(h.u*length-1,h.x,24),clear=car(h.u*length-1,h.x>0?-4:4,24);
 assert.equal(advance(bot,0,.01).effect,'web');
 assert(bot.speed<16&&bot.webMask===1<<i);
 assert(!advance(bot,0,.01).effect&&!advance(clear,0,.01).effect)
}
for(const boosts of [false,true])for(const id of family){
 chooseTrack(id);
 const race=startRun(fresh(),'race',0,false,pads(null,boosts),0,1);
 stepRun(race,300,0,true,false,false);stepFinish(race,105);
 assert(race.done&&race.laps.length===1&&race.field.every(q=>q.finish>0),id+' race stalled');
 console.log(id,boosts?'boosts':'no boosts',race.field.map(q=>q.finish.toFixed(1)))
}
const controls=Array.from({length:8},(_,i)=>({...neutral(),auto:i===7}));
const rooms=family.map(id=>grid(controls.map((_,i)=>String(i)),false,0,id,1));
for(let t=1;t<=245;t++)for(const room of rooms){
 simulate(room,t,controls);
 assert(snapshot(room).every(q=>q.v.every(Number.isFinite)))
}
for(const room of rooms){
 assert(room.field.every(q=>q.finish>0&&q.laps.length===1),'Incomplete room '+room.track);
 console.log(room.track,'eight-player finish',room.field.map(q=>q.ms))
}
