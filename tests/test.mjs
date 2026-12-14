import assert from 'node:assert/strict';
import {advance,fresh,newMotion} from '../docs/drive.js';
import {frame,length} from '../docs/track.js';
const api = {};
globalThis.window={addEventListener:(name,fn)=>api[name]=fn,removeEventListener:name=>delete api[name]};
const tilt=newMotion();
for(let zero of [0,90,-90,179,-179]){
 await tilt.start();
 let time=performance.now();
 function roll(deg){
  let a=(zero-deg)*Math.PI/180;
  for(let j=0;j<24;j++)tilt.receive(Math.sin(a)*.77,Math.cos(a)*.77,'motion',time+=16.67);
  return tilt.value;
 }
 assert.equal(Math.abs(roll(0)),0);
 assert(tilt.ready);
 assert.equal(Math.abs(roll(-1)),0);
 assert(roll(-20)<-.77);
 assert(roll(12)>.4);
 assert(roll(26)>.98);
 tilt.reset();assert(!tilt.ready);assert.equal(Math.abs(roll(-20)),0);
 assert(roll(-8)>.4);
}
for(let dir of [-1,1]){
 await tilt.start();
 for(let b of [0,dir*19]){
  for(let i=0;i<40;i++)api.deviceorientation({gamma:-dir*90,beta:b});
 }
 assert(tilt.value>.72);
}
tilt.stop();
window.DeviceMotionEvent={requestPermission:async()=>'denied'};
assert(!await tilt.start());assert(!tilt.ready);assert.equal(Object.keys(api).length,0);
console.log('Tilt direction, calibration, dead zone, orientation fallback and permission denial passed');
for(let steer of [0,1,-1,'weave']){
 const q=fresh();let hits=0,lapEvents=0;
 for(let i=0;i<60*160;i++){
  const {hit,lap}=advance(q,steer==='weave'?Math.sign(Math.sin(i/39)):steer,1/60);
  hits+=Number(hit);lapEvents+=Number(lap);
  assert(Math.abs(q.x)<=6.92&&q.speed>0&&q.s>=0&&q.s<length);
  if(Math.abs(q.s-14)<3)assert(Math.abs(q.x)<5.6);
 }
 assert.equal(lapEvents,q.lap-1);assert(lapEvents>=3);
 if(steer===0)assert.equal(hits,0);
 if(steer===1||steer===-1)assert(hits>0);
 console.log(steer,lapEvents,'laps',hits,'bounces');
}
assert(frame(length).pos.equals(frame(0).pos));
import {chooseTrack,bend} from '../docs/track.js'
import {pads} from '../docs/drive.js'
import {group} from '../docs/render.js'
import {encounters} from '../docs/monsters.js'
for(let night of [true,false]){
 chooseTrack(night);
 let marks=pads(group()),actors=night?encounters(group()):null;
 for(let mode of [0,1,2]){
  let q=fresh(),spins=0,hits=0,peak=0,boosts=0,sound=[];
  q.level=mode;
  if(mode===2){
   for(let i=0;i<100;i++)advance(q,0,1/60,mode,night,false,false,marks);
   assert.equal(q.speed,0);
  }
  for(let j=0;j<60*160;j++){
   let result=advance(q,mode===0?0:mode===1?.28*Math.sin(j*.024):.76*Math.sin(j*.029),1/60,mode,night,true,false,marks);
   assert((mode===2?q.speed>=0:q.speed>0)&&Number.isFinite(q.x)&&Math.abs(q.x)<=6.92);
   spins+=Number(result.crash);hits+=Number(result.hit);peak=Math.max(peak,q.speed);boosts+=+(result.effect==='boost');
   if(actors)actors(j/60,q,false,false,true,(name)=>sound.push(name))
  }
  console.log(night,mode,q.lap,spins,hits,Math.round(peak*2.237),boosts,sound.length);
  assert(q.lap>1);
  if(mode===0)assert(spins===0&&boosts>=2);
  if(mode===2)assert(spins>0);
  if(actors)assert(sound.includes('howl')&&sound.includes('groan')&&sound.includes('snarl'))
  if(mode>0){
   for(let j=0;j<200;j++)advance(q,0,1/60,mode,night,false,true,[]);
   assert.equal(q.speed,0)
  }
  for(let m of marks.slice(0,4)){
   let p=fresh();p.s=m.s-2.4;p.speed=16;p.x=m.x;
   assert.equal(advance(p,0,.04,mode,night,true,false,marks).effect,m.type);
   assert.equal(advance(p,0,.04,mode,night,true,false,marks).effect,'')
  }
 }
}
