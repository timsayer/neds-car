import assert from 'node:assert/strict';
import {LAVA,lava,lavaAhead,lavaEdge,lavaStep,lavaWarning,vents,escapes,runnerAt} from '../docs/volcano.js';
import {courses} from '../docs/courses.js';
import {chooseTrack,length,openRoad,altitude,grade} from '../docs/track.js';
import {fresh,pads,advance} from '../docs/drive.js';
import {startRun,stepRun,stepFinish} from '../docs/race.js';
import {robotLane} from '../docs/roadplay.js';
import {grid,simulate,neutral} from '../multiplayer/race.js';
import {lavaWorld} from '../docs/lavaworld.js';
import {group} from '../docs/render.js';

assert.equal(courses[LAVA],lava);
chooseTrack(LAVA);
assert(!openRoad&&length>4110&&length<4300);
const profile=Array.from({length:Math.floor(length)},(_,i)=>altitude(i));
assert(Math.max(...profile)-Math.min(...profile)>120);
assert(Math.min(...profile.map((_,i)=>grade(i)))<-.25);
assert(Math.max(...profile.map((_,i)=>grade(i)))>.29);
const h=1/120;
for(let i=0;i<vents.length;i++){
 const [s,side]=vents[i];
 const q={...fresh(),s,speed:33,x:5*side,boost:1};
 const clear={...q,x:robotLane(q,0,i)};
 assert.equal(lavaAhead(q).type,'Lava');
 assert(lavaWarning(q).endsWith(side>0?'left':'right'));
 assert.equal(lavaStep(q,h),'magma');
 assert(q.speed<16&&!q.boost);
 assert.equal(lavaStep(q,h),'');
 assert.equal(lavaStep(clear,h),'');
 for(let t=0;t<5;t+=.08){
  assert(lavaEdge(i,t,0)>-1);
  assert(lavaEdge(i,t,5)>lavaEdge(i,t,0))
 }
}
for(let i=0;i<escapes.length;i++){
 const [a,b,side]=escapes[i];
 for(let k=0;k<2;k++){
  // Sample during the active part, away from the verge at either end.
  const t=((b-a)*(.5-.5*k)-16-i*13.3+5*(b-a))/4.63;
  const {x,s}=runnerAt(i,k,t);
  assert.equal(Math.sign(x),side);
  assert(Math.abs(s-runnerAt(i,k,t+1).s-4.63)<1e-8);
  const initial={...fresh(),x,s:s-6,dist:s-6,railTime:t,speed:34,boost:1};
  const q={...initial},clear={...initial,x:robotLane(initial,0,i)};
  assert.equal(lavaAhead(q).type,'Runners');
  assert.equal(advance(q,0,h,0).effect,'rescue');
  assert.equal(advance(clear,0,h,0).effect,'');
  assert(q.speed<0&&!q.boost&&q.side*side<0);
  for(let j=0;j<62;j++)assert.equal(advance(q,0,h,0).effect,'');
  assert(q.s<initial.s-1&&Math.abs(q.x-x)>2)
 }
}
// Taking the clear side avoids every hazard and earns a time advantage.
function lap(guided){
 const q=fresh(),items=pads(null);
 let penalties=0,t=0;
 while(q.lap<2&&t<160){
  const cue=lavaAhead(q,75);
  const aim=cue?-cue.side*3.63:0;
  const e=advance(q,guided?Math.max(-1,Math.min(1,(aim-q.x)*.42)):0,h,0,false,true,false,items);
  if(e.effect==='magma'||e.effect==='rescue')penalties++;
  assert(!e.hit&&!e.crash);
  t+=h
 }
 assert.equal(q.lap,2);
 return {t,penalties}
}
const careful=lap(true),straight=lap(false);
assert(straight.t>120&&straight.t<150&&straight.penalties>0);
assert(careful.t<straight.t-7&&!careful.penalties);
// A local kart and the same inputs in a server race see matching stations,
// even when a race is advanced in chunks with unrelated render intervals.
const server=grid(['Racer'],false,0,LAVA,1,true);
const client={...fresh(),s:9,dist:9,x:-2.2},items=pads(null);
for(let i=1;i<=120*50;i++){
 advance(client,0,h,0,false,false,false,items);
 if(!(i%120)){
  simulate(server,i*h,[neutral()]);
  assert(Math.abs(server.field[0].dist-client.dist)<1e-6)
 }
}
// Full grid, including the first encounter while cars are bunched up.
for(const mode of [0,1,2]){
 const run=startRun(fresh(),'race',mode,false,pads(null),.371,1,9);
 stepRun(run,220,0,true,false,false);stepFinish(run,70);
 assert(run.done&&run.field.length===10);
 assert(run.field.every(q=>Number.isFinite(q.finish)&&Number.isFinite(q.x)))
}
const root=group(null),world=lavaWorld(root);
for(const s of [0,164,270,776,1658,1885,3310,4050]){
 world.update(s/33,{...fresh(),s,railTime:s/33});
 root.updateMatrixWorld();
 root.traverseVisible(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
}
console.log('Lava Mountain:',Math.round(length),'m,',straight.t.toFixed(2),'s unsteered,',careful.t.toFixed(2),'s guided');
