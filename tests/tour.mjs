import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {length,chooseTrack,frame,depthAt,wrap} from '../docs/track.js';
import {tours,points,lapsAllowed} from '../docs/courses.js';
import {fresh,advance,pads,newMotion} from '../docs/drive.js';
import {grid,simulate,neutral,order} from '../multiplayer/race.js';
import {League} from '../multiplayer/board.js';
for(let track=0;track<5;track++){
 chooseTrack(track);
 assert(frame(length).pos.equals(frame(0).pos));
 assert(pads(null,false).every(p=>p.type!=='boost'));
 let high=0,bank=0;
 for(let s=0;s<length;s++){
  const f=frame(s);assert(Number.isFinite(f.yaw));assert(Math.abs(f.dir.dot(f.right))<.001);
  high=Math.max(high,f.pos.y);bank=Math.max(bank,Math.abs(f.bank))
 }
 assert(high>5&&bank>.06);
 if(tours[track].ford){
  const s=tours[track].ford*length;
  let delta=depthAt(s,-4)-depthAt(s,4);
  assert(track===2?delta<-.3:delta>.3)
 }
 for(const laps of lapsAllowed){
  const race=grid(['ONE','TWO'],false,0,track,laps,true);
  simulate(race,105*laps,[neutral(),neutral()]);
  for(const q of race.field){
   assert(q.finish>0&&q.roll.stopped);assert.equal(q.laps.length,laps);
   assert.equal(q.laps.reduce((a,b)=>a+b),Math.round(q.finish*1000))
  }
 }
 console.log(tours[track].name,'finished 1/3/5/10 laps');
}
const eight=grid(points.map(String),false,1,0,1,false);
const paused=points.map(()=>({...neutral(),auto:true}));
const inputs=paused.slice();inputs[0]=neutral();
simulate(eight,200,inputs);
assert.equal(order(eight).filter(q=>q.finish).length,7);
assert(!eight.field[0].dnf);
simulate(eight,310,paused);assert(eight.field.every(q=>q.roll?.stopped));
for(let a of eight.field)for(let b of eight.field)if(a!==b)assert(Math.hypot(a.s-b.s,a.x-b.x)>3.5);
const q=fresh();advance(q,0,2,1);assert.equal(q.speed,0);
advance(q,0,2,1,false,true);assert(q.speed>6);
advance(q,0,2,2,false,false,true);assert.equal(q.speed,0);
const dist=q.dist;
advance(q,0,1,2,false,false,false,[],true);assert(q.speed<0&&q.dist<dist&&q.s===wrap(q.s));
globalThis.window={addEventListener(){},removeEventListener(){}};
const tilt=newMotion();await tilt.start();
for(let angle of [0,22,44,0]){
 const a=angle*Math.PI/180;
 for(let j=0;j<30;j++)tilt.receive(Math.cos(a),0,'motion',performance.now(),Math.sin(a));
 assert.equal(tilt.power,angle===0?-1:angle>30?1:0);assert(!tilt.value);
}
console.log('Banking, ford depth, pedals, reverse, pitch, eight parking bays and late finish passed');
const db=new DatabaseSync(':memory:');
const league=new League({sql:{exec:(q,...args)=>({toArray:()=>db.prepare(q).all(...args)})},transactionSync:f=>f()});
const m={id:'one',drivers:['a','b','c'],game:{at:Date.now(),count:1,rows:[{name:'A',laps:[50000]},{name:'B',laps:[60000]},{name:'C',laps:[]}]}};
league.finish(m);league.finish(m);
assert.equal(league.profile('a',{}).all.pts,12);assert.equal(league.profile('b',{}).all.pts,9);
assert.equal(league.profile('c',{}).all.races,0);
league.finish({...m,id:'solo',drivers:['a',null,null]});
assert.equal(league.profile('a',{}).all.races,1);
league.finish({...m,id:'old',game:{...m.game,at:m.game.at-7*86400000}});
assert.equal(league.profile('a',{}).all.races,2);
assert.equal(league.profile('a',{weekly:true}).rows[0].races,1);
const paid=league.profile('a',{action:'buy',colour:8});
assert.equal(paid.coins,1);assert.equal(paid.all.pts,24);assert.equal(paid.paints,1);
assert(league.profile('a',{action:'buy',colour:9}).error);
console.log('Weekly reset, replay protection, two-driver requirement, DNF exclusion and purchases passed');
