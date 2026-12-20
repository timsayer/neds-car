import assert from 'node:assert/strict';
import {fresh,advance,newMotion,topSpeed,pads} from '../docs/drive.js';
import {chooseTrack,length} from '../docs/track.js';
import {journeys,NULLARBOR} from '../docs/journeys.js';
import {RING,courses} from '../docs/courses.js';
import {startRun,stepRun} from '../docs/race.js';
import {grid,simulate} from '../multiplayer/race.js';

globalThis.window={addEventListener(){},removeEventListener(){}};
const tilt=newMotion();
await tilt.start();
const level=2,straight=4344;
const at=(s,speed=topSpeed(level,false))=>Object.assign(fresh(),{s,dist:s,speed});
let ms=performance.now();
function roll(angle,hz){
 const a=angle*Math.PI/180;
 tilt.receive(Math.sin(a),Math.cos(a),'motion',ms+=1000/hz);
 return tilt.value
}
function hold(angle,hz,seconds){
 for(let i=0;i<Math.round(seconds*hz);i++)roll(angle,hz);
 return tilt.value
}

// A typical start involves turning the phone into landscape, then settling
// on a different angle. Freeze that neutral at GO, including across ±180°.
for(const base of [-90,90,179])for(const hz of [30,60,120]){
 tilt.reset();assert(!tilt.centre());
 hold(base-19,hz,.65);hold(base,hz,.50);
 assert(tilt.centre());assert.equal(hold(base,hz,.6),0);
 assert.equal(hold(base+2.5,hz,.55),0);
 assert(Math.abs(hold(base-7,hz,1)-.21875)<.002,'Same small tilt at every sample rate');
 assert(Math.abs(hold(base-7,hz,6)-.21875)<.002,'No drift during a long bend');
 assert(tilt.centre());assert.equal(hold(base-7,hz,.5),0);
 assert(hold(base,hz,.5)<-.20)
}
// Use a straight with no boost or traffic nearby, then keep driving for
// several seconds after release to catch the old runaway heading.
chooseTrack(NULLARBOR);
function manoeuvre(hz,input){
 const q=at(straight);let max=0;
 for(let frame=0;frame<3*hz;frame++){
  const e=advance(q,input(frame/hz),1/hz,level,false,true);
  assert(!e.hit&&!e.crash&&q.speed>51);
  max=Math.max(max,Math.abs(q.x))
 }
 assert(Math.abs(q.side)<.8&&Math.abs(q.yaw)<.025);
 return max
}
for(const hz of [30,60,120])for(const dir of [-1,1]){
 const tap=manoeuvre(hz,t=>t<.1?dir:0);
 const lane=manoeuvre(hz,t=>t<.5?dir:0);
 tilt.reset();hold(90,hz,.6);tilt.centre();
 const nudge=manoeuvre(hz,t=>roll(90-(t<.5?dir*7:0),hz));
 assert(tap>.18&&tap<.30&&nudge>.25&&nudge<.40);
 assert(lane>3.2&&lane<4.25,'A deliberate hold still changes lanes');
 if(dir>0)console.log(hz+' Hz · 100 ms tap, 7° nudge, 500 ms hold (m)',[tap,nudge,lane].map(n=>n.toFixed(2)))
}
tilt.stop();

// A centred wheel holds the chosen line, and Advanced still needs its pedals.
const neutral=Object.assign(at(straight,25),{x:2});
for(let i=0;i<60;i++)advance(neutral,0,1/120,level,false,true);
assert(Math.abs(neutral.x-2)<.025);
assert.equal(neutral.yaw,0);
const fast=neutral.speed;
advance(neutral,0,.4,level,false);
const coasting=neutral.speed;
advance(neutral,0,.4,level,false,true,true);
assert(fast>25&&coasting<fast&&neutral.speed<coasting-8);
assert.equal(advance(fresh(),0,1,level,false).hit,false);

// A scrape should take less speed than a hard strike. Neither one may
// repeatedly cut the throttle on successive ticks if an arrow is still down.
for(const dir of [-1,1]){
 let last=Infinity;
 for(const side of [1,11]){
  const q=Object.assign(at(4650),{x:dir*6.919,steer:dir,side:dir*side});
  const e=advance(q,dir,1/120,level,false,true);
  assert(e.hit&&q.speed>=.77*52&&q.speed<last);
  last=q.speed;
  assert(!advance(q,dir,.44,level,false,true).hit&&q.speed>=last);
  advance(q,-dir,.5,level,false,true);
  assert(Math.abs(q.x)<5&&q.speed>40)
 }
}
// A deliberate pull-off still reaches every service lane at race speed.
for(const p of journeys[NULLARBOR].pumps){
 const q=Object.assign(at(p.s-155),{fuel:10});
 for(let i=0;i<1200&&q.s<p.s+5;i++)
  advance(q,q.s<p.s-49?-1:0,1/120,level,false,true);
 assert(q.used.has(p)&&q.fuel>99,'Failed to enter '+p.name)
}

// Replay identical throttle, steering and releases against the authoritative
// Worker and the local time trial with the same starting position.
const room=grid(['Player'],false,level,RING,1,false);
const local=at(19215),trial=startRun(local,'trial',level,false,[],0,1);
Object.assign(room.field[0],at(19215));
for(const [input,seconds] of [[1,.1],[0,1.8],[-1,.5],[0,.7],[1,.25],[0,1]]){
 simulate(room,room.elapsed+seconds,[{input,gas:true}]);
 stepRun(trial,seconds,input,true,false,false);
 for(const field of ['s','x','side','yaw','steer','speed'])
  assert(Math.abs(local[field]-room.field[0][field])<1e-6,field);
 assert(local.speed>68&&Math.abs(local.x)<5&&!local.spin)
}

// Repeat short, alternating button taps through every course at full throttle.
// Include real hazards and ramps so barrier recovery cannot disable those.
for(const [id,course] of courses.entries()){
 chooseTrack(id);
 const driver=fresh(),items=pads(null);
 for(let i=0;i<60*500&&driver.dist<length+14;i++){
  const tap=i%60<6?(i%120<60?1:-1):0;
  const e=advance(driver,tap,1/60,level,id===6,true,false,items);
  assert(!e.crash,course.name+' spin from a small correction');
  assert(!e.hit,course.name+' barrier contact at '+driver.s)
 }
 assert(driver.dist>=length+14,'Did not finish '+course.name)
}
console.log('Advanced steering passed across '+courses.length+' layouts, including online input parity.');
