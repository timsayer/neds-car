import {SANTA} from './santa.js';
import {sleigh} from './sleigh.js';
import {EIGHT,atCross} from './eight.js';
import {LAVA} from './volcano.js';
import {gpCourses} from './gptracks.js';
import {fresh,advance,limitAt,turnLoss,topSpeed,ringPace} from './drive.js';
import {robotLane,headOn} from './roadplay.js';
import {openRoad,separation} from './track.js';
import {RING,MOON,NED,GREAT_OCEAN,paint} from './courses.js';
import {length,wrap,bend,current,pools,nearestRamp,peak,frame} from './track.js';
import {threat} from './haunts.js';
import {clamp} from './render.js';

import {expeditions,twoWay,checkpoint} from './expeditions.js';
import {seeded} from './ribbons.js';

// The same driver always brings the same kart and driving habits. Grid order
// and form are drawn once, so the simulation stays independent of frame rate.
function rival(name,design,skill,daring,launch,trim,fur){
 return {name,design,skill,daring,launch,paint:paint[design[2]],trim,fur}
}
export const GRID=[
 rival('Pip',   [1,0,2,0,0,0,0,0,0,0,0,1],.76,.54,7.6,0xfaff66,0xe99442),
 rival('Bolt',  [2,1,5,1,1,1,1,1,1,1,1,2],.85,.65,7.1,0xffe583,0x869bbc),
 rival('Dash',  [6,2,1,2,2,2,2,2,2,2,2,3],.80,.94,8.1,0xa9ffef,0xffbe9e),
 rival('Mochi', [3,0,3,3,0,3,0,0,0,3,3,4],.68,.22,6.8,0xf4447f,0xfff0cd),
 rival('Koa',   [4,1,4,0,1,0,2,2,2,4,2,5],.91,.29,7.0,0xffcf42,0xa7aab1),
 rival('Blaze', [5,2,0,3,2,1,0,1,0,1,2,6],.78,.99,8.4,0xfff58b,0xea8139),
 rival('Nova', [17,0,6,4,1,2,1,2,1,3,0,7],.89,.70,7.4,0xdc477f,0x865e50),
 rival('Otto',  [9,1,7,2,0,3,2,1,2,2,1,8],.70,.38,7.3,0x65edea,0xae7752),
 rival('Sky',   [7,2,9,1,2,0,0,0,1,0,2,9],.83,.81,7.9,0xecae5a,0x258ec3)
];
export const LINE=14;
export const LAPS=3;
const gap=separation;
const aheadOf=(a,b)=>!!a.dnf!==!!b.dnf?!a.dnf:a.finish!=null?(b.finish==null||a.finish<b.finish):(b.finish==null&&a.dist>b.dist);
export function placeNo(n){return n+(['','st','nd','rd'][n]||'th')}
export function timeString(ms){
 if(ms==null)return '–';
 let t=Math.max(0,Math.round(ms)),m=Math.floor(t/60000);
 return m+':'+String(Math.floor(t/1000)%60).padStart(2,'0')+'.'+String(t%1000).padStart(3,'0')
}
export function startRun(player,type,level,night,items,phase=0,count=LAPS,opponents=4){
 if(openRoad)count=1;
 const field=[player];
 const santa=current===SANTA?sleigh(level,items.some(p=>p.type==='boost'),count,length,LINE):null;
 if(type==='race'&&santa)field.push(santa);
 else if(type==='race'){
  const n=Number.isInteger(opponents)?clamp(opponents,1,GRID.length):4;
  const random=seeded(Math.floor(phase*1e8)^0x611d3491),grid=GRID.slice();
  for(let i=grid.length-1;i>0;i--){
   const j=Math.floor(random()*(i+1));
   [grid[i],grid[j]]=[grid[j],grid[i]]
  }
  const cols=n>6?3:2,rows=Math.ceil(n/cols);
  for(let id=0;id<n;id++){
   const q=fresh(),g=grid[id],row=Math.floor(id/cols);
   const lane=(id%cols-(cols-1)/2)*(cols===3?3.94:4.8);
   q.s=q.dist=4.12+4.36*(rows-row-1)-.34*(id%cols);q.x=lane;
   q.design=g.design.slice();
   q.design[11]=id+1; // The dashboard badge matches this kart's race number.
   const form=(random()-.5)*.074;
   q.bot={...g,id,phase:random()*Math.PI*2,start:lane,lane,move:0,targetSpeed:0,
    pace:.969+(g.skill-.78)*.19+form,accel:g.launch+form*11+(level===2?1.18:0)};
   field.push(q)
  }
  // Each pack has some drivers who brake early on the cliff leg and then
  // attack on the way home. Choose by temperament, not by starting position.
  if(twoWay(current)){
   const ranked=field.slice(1).map(q=>[q.bot,q.bot.daring+random()*.55]).sort((a,b)=>a[1]-b[1]);
   ranked.slice(0,Math.round(n*.44)).forEach(([b],i)=>{b.caution=.31-.032*i+random()*.024})
  }
 }
 return {type,count,field,santa,level,night,items,elapsed:0,carry:0,laps:[],lineTime:type==='trial'?null:0,
  lastSplit:0,parked:[0,0],done:false,contacts:[],finishLine:LINE+count*length,place:field.length,planIn:0}
}
function plan(run,q){
 const {night,level,field,items,elapsed}=run,b=q.bot;
 const {id,phase,skill,daring}=b;
 let corner=bend(q.s+10),turn=Math.max(Math.abs(corner),Math.abs(bend(q.s+21)));
 const cap=topSpeed(level,night);
 const preview=gpCourses[current]||current===RING||expeditions[current]||current===GREAT_OCEAN&&level===2;
 const curveSpeed=preview?ringPace(q.s,cap):current===LAVA&&level===2?cap:level===2?Math.min(cap,Math.sqrt(14/Math.max(.001,turn))):
   cap-turnLoss(Math.min(level===0?8:5,turn*164));
 let pace=b.pace+[-.069,-.081,-.18][level]+(expeditions[current]?.029:0)+Math.sin(elapsed*.52+id*2.2+phase)*.048;
 pace+=(daring-.57)*clamp(turn*65)*.095;
 // Mild catch-up on assisted difficulties. Never change positions or teleport.
 const lead=q.dist-field[0].dist;
 if(current===EIGHT)pace+=.062+(skill-.82)*.6+.041*Math.sin(elapsed*.21+phase);
 else if(level<2)pace-=clamp((lead-4)*.004,-.074,.078);
 if(current===LAVA&&level===2)pace+=.105;
 if(level===2)pace-=(1-skill)*.08;
 if(!night&&level===2)pace-=.012;
 // Drivers vary their lines and look ahead for a clear lane and useful pads.
 let lane=(id%2?1:-1)*(1.55+.69*Math.cos(elapsed*.87+id+phase))+1.43*Math.sin(elapsed*.36+id*3+phase);
 lane+=clamp(corner*38,-1.44,1.44);
 if(q.dist<25)lane=b.start;
 for(let item of items){
  let d=wrap(item.s-q.s);
  if(d>17+15*skill+7*daring||q.used.has(item))continue;
  if(item.launchPad||item.lanes&&Math.abs(q.x-item.x)<item.span-.5)continue;
  if(item.type==='boost'){
   if((id+Math.round(item.s/58)+q.lap)%10<5+3*skill+2*daring)lane=item.x+(id%2?.69:-.69);
  }else if(Math.abs(lane-item.x)<2.19)lane=item.x-Math.sign(item.x)*2.82;
 }
 // Rivals see the same warnings. Their reaction times vary, and a kart
 // trying to pass can still be pushed back into the danger zone.
 if(night){
  const danger=threat(q.s,15+level*3+id*1.9);
  if(danger&&(danger.gate+id+q.lap)%4!==0&&Math.abs(lane-danger.x)<danger.radius+.4)
   lane=danger.x-danger.side*(danger.radius+1.47);
 }
 if(current===MOON){
  const dist=nearestRamp(q.s)-q.s;
  if(dist>0&&dist<143)lane=4.24*(((id+q.lap)%3)-1);
  if(pools.some(s=>q.s>=s-18&&q.s<=s+32))lane*=.31
 }
 let closest=9+7*skill,leader;
 for(let other of field){
  if(other===q||other.finish!=null)continue;
  const d=gap(q.s,other.s);
  if(d>.15&&d<closest&&Math.abs(other.x-q.x)<2.14){closest=d;leader=other}
 }
 if(leader){
  if(!b.move||elapsed>b.until){
   b.move=leader.x>1?-1:leader.x< -1?1:q.x>leader.x?1:-1;
   b.until=elapsed+.76+daring*.81;
  }
  b.line=clamp(leader.x+b.move*2.93,-4.93,4.93);
  if(closest<7-3.8*daring&&q.speed>leader.speed)pace*=.79+.15*daring;
 }
 if(elapsed<b.until)lane=b.line;
 if(current===NED)for(const hand of peak.hands){
  if(hand.s-q.s<52&&hand.s-q.s>0)lane=-hand.side*2.5
 }
 if(twoWay(current)){
  const passing=elapsed<b.until&&daring>.42;
  const cutAcross=daring>.76&&Math.sin(elapsed*.62+phase)>.06;
  // A bold pass may use the other lane. Cautious racers hold the left
  // except when catching a slower rival on the return.
  const slot=passing||cutAcross?1:0;
  b.lane=robotLane(q,clamp(lane,-5.26,5.26),slot);
  if(b.caution){
   const margin=b.caution*(expeditions[current]?.59:1)*(level===2?.72:1);
   pace*=q.s<checkpoint(current)?1-margin:1+margin*(level===2?.82:.46)
  }
 }else b.lane=robotLane(q,clamp(lane,-5.26,5.26),id);
 if(q.dist<25)b.lane=b.start;
 b.targetSpeed=curveSpeed*pace;
}
// A closing bumper transfers forward speed. Side contact transmits the
// sideways motion of the attacker. Resolve resting overlap without repeated kicks.
export function contact(a,b,night,cool=false){
 if(current===EIGHT){
  // The branches overlap only in world space. Protect a recovering pair
  // from a second impact until they can steer clear of the centre.
  if(a.spin||b.spin)return false;
  if(Math.abs(separation(a.s,b.s))>30){
   if(cool||a.spinLock||b.spinLock||!atCross(a,b,16))return false;
   const fa=frame(a.s),fb=frame(b.s);
   const delta=fa.at(a.x).sub(fb.at(b.x));
   if(delta.lengthSq()>3.04**2)return false;
   // Equal and opposite impulses in world space. Project each onto its
   // own road frame. A glancing impact sends the trailing car wider.
   if(delta.lengthSq()<.0001)delta.copy(fb.dir).sub(fa.dir);
   delta.normalize();
   const spin=Math.sign(fb.dir.dot(fa.right))||1;
   for(const [q,own,k] of [[a,fa,1],[b,fb,-1]]){
    const side=delta.dot(own.right)*k;
    q.spinDir=k*spin;q.spin=2.24;q.spinLock=3.25;q.bounce=.38;
    q.boost=0;q.speed=10*delta.dot(own.dir)*k;
    q.side=10*side;q.yaw=side*.28;q.jolt=k*spin;q.shock=.48;q.hit=.36
   }
   return true
  }
 }
 if(twoWay(current)){
  if(a.fall||b.fall||a.shield||b.shield)return false;
  if(Math.abs(separation(a.s,b.s))>30)return headOn(a,b,cool)
 }
 if(current===NED){
  if(a.fall||b.fall||a.shield||b.shield)return false;
  // The two legs cross at grade. Arc distance alone misses side impacts at the X.
  if(Math.abs(a.s-b.s)>100){
   if(cool||!peak.cross.some((x,i)=>Math.abs(a.s-x)<10&&Math.abs(b.s-peak.cross[1-i])<10))return false;
   const fa=frame(a.s),fb=frame(b.s);
   if(fa.at(a.x).distanceToSquared(fb.at(b.x))>6.25)return false;
   for(const [q,own,other] of [[a,fa,fb],[b,fb,fa]]){
    const side=Math.sign(other.dir.dot(own.right));
    q.speed*=.6;q.boost=0;q.side=side*6;q.yaw=side*.23;
    q.jolt=side;q.shock=.33;q.hit=.32;q.bounce=.29
   }
   return true
  }
 }
 if(Math.abs(a.air-b.air)>1.64)return false;
 const dz=gap(a.s,b.s),dx=b.x-a.x;
 const overlap=2.12-Math.abs(dx),depth=2.98-Math.abs(dz);
 if(depth<=0||overlap<=0)return false;
 const sign=Math.sign(dx)||Math.sign(a.side-b.side)||1;
 const lead=dz>=0?b:a,trail=lead===b?a:b;
 const closing=Math.max(0,trail.speed-lead.speed);
 const lateral=Math.max(0,(a.side-b.side)*sign);
 const rear=depth<overlap*1.1&&Math.abs(dx)<1.64;
 const impact=rear?clamp(closing/10):clamp((lateral+closing*.21)/7);
 const left=sign>0?a:b,right=left===a?b:a;
 const roomLeft=Math.max(0,left.x+limitAt(left.s,night)-.01);
 const roomRight=Math.max(0,limitAt(right.s,night,1)-right.x-.01);
 const spread=rear?Math.min(.022,overlap):overlap;
 // When one driver is boxed against the barrier, separate on the free side.
 const shiftL=Math.min(roomLeft,Math.max(spread*.5,spread-roomRight));
 left.x-=shiftL;right.x+=Math.min(roomRight,spread-shiftL);
 if(rear){
  if(!cool){
   const impulse=Math.min(9,closing*.57+.31);
   trail.speed=Math.max(0,trail.speed-impulse-.46-impact*.52);
   lead.speed+=impulse*.73;
  }
  if(depth>.13)trail.speed=Math.min(trail.speed,lead.speed*.965);
 }
 if(cool){
  if(!rear&&lateral>0){left.side-=lateral*.52;right.side+=lateral*.52}
  return false;
 }
 const common=clamp((left.side+right.side)*.46,-3.25,3.25);
 const kick=rear?.76+impact*1.8+Math.abs(dx)*.63:1.44+3.45*impact;
 for(const [q,dir,other] of [[left,-1,right],[right,1,left]]){
  const braced=clamp(-dir*q.side/6);
  const weight=(q.boost?.76:1)*(other.boost?1.22:1);
  const force=clamp((.30+impact*.8)*weight,.22,1.25);
  q.side=clamp(common+dir*kick*weight,-7.7,7.7);
  q.yaw=clamp(q.yaw*.68+dir*force*(rear?.105:.215),-.66,.66);
  q.bounce=Math.max(q.bounce,(rear?.105:.14)+force*.154);
  q.jolt=dir*force;q.shock=.27;q.hit=Math.max(q.hit,.09+.12*force);
  if(!rear)q.speed*=1-clamp((.026+force*.109)*(1-braced*.48)*weight,.012,.22);
 }
 return true;
}
export const CELEBRATION=6.5;
export function park(run,car){
 // Stagger finishers along the verges, with a clear approach through the middle.
 let lane=car.x<0?0:1,other=1-lane;
 if(run.parked[lane]>run.parked[other]&&(Math.abs(car.x)<1.5||run.parked[lane]>=3))lane=other;
 const row=run.parked[lane]++,side=lane===0?-1:1;
 const travel=(run.field.length>6?20.5:16.4)-row*4.75-(lane?.61:0);
 car.roll={x:car.x,yaw:car.yaw,speed:car.speed,side,travel,
  span:clamp(1.98*travel/Math.max(1,car.speed),.92,2.18)};
 car.grit=car.hit=car.shock=car.oil=car.boost=car.drag=car.spin=car.throttle=car.slide=0;
}
// Keep the scoring distance frozen. Only the visual pose travels past the line.
export function rollOut(car,time){
 const r=car.roll;
 if(!r||r.stopped)return;
 const u=clamp((time-car.finish)/r.span);
 const tangent=clamp(r.speed*r.span/r.travel,.5,2.7);
 const f=u*(tangent+u*(3-2*tangent+u*(tangent-2)));
 const df=(1-u)*(tangent+(6-3*tangent)*u);
 const v=clamp(f*1.32),lane=v*v*(3-2*v);
 const dx=r.side*4.04-r.x;
 car.s=LINE+(openRoad?length:0)+r.travel*f;car.x=r.x+dx*lane;
 car.yaw=r.yaw*(1-lane)+Math.atan2(dx*6*v*(1-v)*1.32,r.travel)-r.side*.105*lane;
 car.steer=clamp(car.yaw*1.4,-1,1)*(1-u);
 car.speed=Math.max(0,df*r.travel/r.span);car.side=0;r.stopped=u>=1;
}
function raceStep(run,dt,controls,events){
 const {field,level,night,items}=run,player=field[0],from=run.elapsed;
 run.elapsed+=dt;run.santa?.advance(run.elapsed);
 if(run.planIn<=0){
  for(let car of field)if(car.bot&&!car.sleigh&&car.finish==null)plan(run,car);
  run.planIn=.092
 }
 run.planIn-=dt;
 for(let car of field){
  if(car.sleigh||car.finish!=null)continue;
  const ai=car.bot,prev=car.dist;
  const e=advance(car,ai?clamp((ai.lane-car.x)*.43,-1,1):controls.input,dt,level,night,
   ai?true:controls.gas,ai?false:controls.brake,items,!ai&&controls.reverse);
  const crossing=at=>from+dt*(at-prev)/(car.dist-prev);
  if(!ai){
   events.hit||=e.hit;events.crash||=e.crash;events.effect||=e.effect;events.scare||=e.scare;
   if(run.lineTime==null&&prev<LINE&&car.dist>=LINE)run.lineTime=crossing(LINE);
   const gate=LINE+(run.laps.length+1)*length;
   if(prev<gate&&car.dist>=gate&&(!twoWay(current)||car.checkpoint>run.laps.length)){
    // Round cumulative crossings once so all displayed splits add up to the total.
    const ms=Math.round((crossing(gate)-run.lineTime)*1000);
    run.laps.push(ms-run.lastSplit);run.lastSplit=ms;events.lap=true;
   }
  }
  if(prev<run.finishLine&&car.dist>=run.finishLine&&(!twoWay(current)||car.checkpoint>=run.count)){
   car.finish=crossing(run.finishLine);
   if(car===player)run.done=true;
  }
 }
 if(field.some(c=>!c.sleigh&&c.finish!=null&&!c.roll)){
  for(const c of field.filter(c=>!c.sleigh&&c.finish!=null&&!c.roll).sort((a,b)=>a.finish-b.finish))park(run,c);
 }
 for(const car of field)if(car.roll)rollOut(car,run.elapsed);
 for(let i=0;i<field.length;i++)for(let j=i+1;j<field.length;j++){
  const a=field[i],b=field[j],key=i*field.length+j;
  if(b.sleigh||a.finish!=null||b.finish!=null)continue;
  if(contact(a,b,night,run.contacts[key]>from)){
   run.contacts[key]=from+.54;
   if(!i){events.bump=b.x>a.x?1:-1;events.intensity=Math.abs(a.jolt)}
  }
 }
 run.place=1+field.slice(1).filter(c=>aheadOf(c,player)).length;
}
export function stepRun(run,seconds,input,gas,brake,reverse){
 const events={};
 if(run.done)return events;
 if(run.course)return run.course.step(run,seconds,input,gas,brake,reverse);
 if(run.type==='practice'&&!openRoad){
  run.elapsed+=seconds;
  if(run.santa){run.santa.finish=null;run.santa.advance(run.elapsed%run.santa.target)}
  return advance(run.field[0],input,seconds,run.level,run.night,gas,brake,run.items,reverse)
 }
 const controls={input,gas,brake,reverse};
 // Fixed ticks keep acceleration, pickups and impacts independent of display
 // refresh rate. Fractions are carried to the next frame, never dropped.
 const step=1/120;
 run.carry+=seconds;
 while(run.carry+1e-10>=step&&!run.done){
  raceStep(run,step,controls,events);run.carry-=step;
 }
 return events;
}
// After the player's flag, advance the same rivals on a separate clock.
// Player time, splits, place and record remain immutable throughout the finish.
export function stepFinish(run,seconds){
 if(!run.done)return;
 if(run.course)return run.course.step(run,seconds);
 const post=run.post??={...run,carry:0};
 const h=1/120;
 post.carry+=seconds;
 while(post.carry+1e-10>=h){
  raceStep(post,h,{},{});post.carry-=h;
 }
}
export function liveLap(run){
 if(!run||run.lineTime==null||run.done)return 0;
 return Math.max(0,Math.round((run.elapsed-run.lineTime)*1000)-run.lastSplit);
}
export function finishOrder(run){
 // During the roll-out, unfinished drivers are still racing for position.
 return run.field.slice().sort((a,b)=>aheadOf(a,b)?-1:aheadOf(b,a)?1:0).map(car=>({
  bot:car.bot,dnf:car.dnf,ms:car.finish!=null?Math.round(car.finish*1000):null,
  remaining:Math.max(0,Math.ceil(run.finishLine-car.dist))
 }));
}
