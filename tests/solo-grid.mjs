import assert from 'node:assert/strict';
import {GREAT_OCEAN,trimDesign} from '../docs/courses.js';
import {chooseTrack} from '../docs/track.js';
import {oncoming} from '../docs/roadplay.js';
import {fresh,pads} from '../docs/drive.js';
import {startRun,stepRun,stepFinish,finishOrder,LINE} from '../docs/race.js';
import {board,record} from '../docs/records.js';

chooseTrack(GREAT_OCEAN);
const race=(opponents,phase=0,count=1,boosts=true,level=0)=>
 startRun(fresh(),'race',level,false,pads(null,boosts),phase,count,opponents);
for(let n=1;n<=9;n++){
 const {field,place}=race(n);
 assert.equal(field.length,n+1);
 assert.equal(place,n+1);
 assert.equal(new Set(field.slice(1).map(c=>c.bot.name)).size,n);
 for(const car of field.slice(1)){
  assert.deepEqual(car.design,trimDesign(car.design));
  assert.equal(car.design[11],car.bot.id+1);
  assert(car.s>0&&car.s<LINE);
  for(const other of field)if(car!==other)
   assert(Math.abs(car.x-other.x)>2.12||Math.abs(car.s-other.s)>3.1)
 }
}
assert.equal(race().field.length,5);
assert.equal(race(100).field.length,10);
assert.equal(race(0).field.length,2);
for(const type of ['practice','trial'])assert.equal(startRun(fresh(),type,0,false,[],0,1,9).field.length,1);
const signature=run=>run.field.slice(1).map(q=>[q.bot.name,q.bot.pace,q.bot.caution]);
assert.deepEqual(signature(race(9,1.6)),signature(race(9,1.6)));
assert.notDeepEqual(signature(race(9,1)),signature(race(9,2)));

function lap(run){
 const [me,...rivals]=run.field,seen=new Set();
 while(!run.done&&run.elapsed<run.count*320){
  stepRun(run,.05,0,true,false,false);
  for(const car of rivals)if(oncoming(me,car,7))seen.add(me.lap+'/'+car.bot.name)
 }
 assert(run.done);
 assert.equal(run.laps.length,run.count);
 const time=run.lastSplit,place=run.place;
 stepFinish(run,80);
 assert.equal(time,run.lastSplit);
 assert.equal(finishOrder(run).findIndex(q=>!q.bot)+1,place);
 for(const c of run.field){
  assert(c.finish>0&&c.checkpoint===run.count&&c.roll.stopped);
  for(const other of run.field)if(c!==other)
   assert(Math.abs(c.x-other.x)>2.12||Math.abs(c.s-other.s)>3)
 }
 return {winner:finishOrder(run)[0].bot?.name||'Player',seen:seen.size}
}
const wins=new Set();
let few=0,many=0;
for(let seed=0;seed<6;seed++){
 const small=lap(race(4,seed)),big=lap(race(9,seed));
 few+=small.seen;many+=big.seen;wins.add(big.winner);
}
assert(many>few&&many>=12);
assert(wins.size>=3);
console.log('Six Beginner laps per grid. Oncoming passes with four rivals',few,'with nine',many,'winners on the full grid',[...wins]);
lap(race(1,2));
lap(race(9,1.23,3,false));
for(const level of [1,2])lap(race(9,1.23,1,true,level));

// Save a last-place result even when the local top-times table has five rows.
const result=Object.assign(race(9),{done:true,track:GREAT_OCEAN,lastSplit:125000,laps:[125000],place:10});
assert.equal(record(result).entry.place,10);
assert.equal(board(result).top[0].place,10);
