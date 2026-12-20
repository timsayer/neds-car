import {ringsFormat,ringsStops} from './rings.js';
import {EIGHT} from './eight.js';
import {SANTA} from './santa.js';
import {PAMPLONA,bullStep} from './pamplona.js';
import {NORTH,WILD} from './northern.js';
import {LAVA,lavaStep,lavaPads} from './volcano.js';
import {gpCourses} from './gptracks.js';
import {MONACO} from './monaco.js';
import {yieldLane,capitals,londonLimit,LONDON} from './capitals.js';
import {expeditions,twoWay,meetingAt,checkpoint,sandDrag,strand,tideLine,outward,HALF} from './expeditions.js';
import {ghanStep} from './ghan.js';
import {monsterStrike} from './haunts.js';
import {SUMMIT,MOON,RING,GREAT_OCEAN,NED,POLLY,JESSE} from './courses.js';
import {familyPads,fly,peakStep,recover,webHit} from './familydrive.js';
import {realm} from './pollypath.js';
import {onLoop} from './track.js';
import {SILVERSTONE,GOODWOOD} from './uktracks.js';
import {truckStep} from './freight.js';
import {glass,bayWidth,pitStop,pitLane,lastPump,icy,coastRecovery,roadPads} from './roadplay.js';
import {station,openRoad} from './track.js';
import {journeys,NULLARBOR,ARCTIC} from './journeys.js';
import {bend,length,wrap,frame,along,depthAt,fordDistance,current,lip,altitude,grade,banking,ramps,nearestRamp,slime} from './track.js';
import {clamp,PI,TAU,group,box,ball,ring,quad,batch} from './render.js';
export function fresh(){
 return {bullId:-1,bullKick:0,spinDir:1,railTime:0,railHit:0,charge:0,air:0,vy:0,landing:0,s:0,x:0,side:0,speed:0,steer:0,yaw:0,bounce:0,lap:1,dist:0,spin:0,slide:0,boost:0,oil:0,grit:0,throttle:0,hit:0,drag:0,jolt:0,shock:0,spinLock:0,slipTime:0,wall:0,fall:0,shield:0,webMask:0,fuel:100,checkpoint:0,used:new Set()};
}
// Follow the actual pitch and bank across each strip. A single flat box can
// disappear into the high side of a hairpin or float over the inside kerb.
function boostStrip(scene,{s,x,lanes}){
 const p=group(scene),width=lanes*1.35;
 // A changing strip cannot cast a permanent shadow on the other leg.
 if(scene.moving)p.moving=true;
 const at=(u,v,h)=>frame(s+v).at(x+u,h).toArray();
 function band(c,l,r,a,b,h){
  quad(p,c,at(l,a,h),at(r,a,h),at(r,b,h),at(l,b,h)).gloss=-1
 }
 for(let i=0;i<8;i++){
  const a=(i-4)*.65,b=a+.65;
  band(0x0b3350,-width,width,a,b,.062);
  for(let j=0;j<=lanes;j++){
   const edge=j*2.7-width;
   band(0x0af4fe,edge-.055,edge+.055,a,b,.09)
  }
 }
 for(let j=0;j<lanes;j++){
  const u=j*2.7-width+1.35;
  for(let v of [-1.66,-.05,1.56])for(let k of [-1,1]){
   const edge=u+k*1.13;
   quad(p,v>1?0xefffff:0x66ffff,at(edge,v-.59,.11),at(u,v+.17,.11),
    at(u,v+.69,.11),at(edge,v-.07,.11)).gloss=-1
  }
 }
 batch(p).range=190
}
function summitPads(){
 // Wide entries are easy to hit. A narrower pad on the inside line
 // refreshes the boost into the second half of each banked bend.
 const strip=(s,x,lanes)=>({type:'boost',s,x,lanes,span:1.35*lanes+.45});
 return [
  {type:'boost',s:57,x:0},{type:'gravel',s:115,x:-2.9},
  strip(148,0,3),strip(208,.75,2),
  strip(289,0,3),strip(349,-.75,2),
  {type:'boost',s:405,x:-2.28},strip(444,-1.3,2),
  {type:'gravel',s:463,x:2.42},{type:'gravel',s:579,x:-2.9},
  {...strip(lip-21,0,5),launchPad:true},
  {type:'gravel',s:927,x:2.42},{type:'boost',s:985,x:0},
  {type:'boost',s:1101,x:2.3},{type:'oil',s:1159,x:2.7},
  strip(1174,-1.2,2),{type:'boost',s:1217,x:0},{type:'oil',s:1275,x:-2.4}
 ]
}
function lunarPads(){
 const list=[];
 for(const jump of ramps){
  // Each row is a separate pickup. The three lanes are mutually exclusive.
  for(let row=0;row<3;row++)for(let lane=2-row;lane<=2;lane++)
   list.push({s:jump-92+row*33,x:(lane-1)*4.24,span:2.12,type:'boost',lane,row,jump,launchPad:true})
 }
 for(const [s,x] of [[44,0],[464,0],[538,2],[658,0],[779,-1.2],[867,1],[971,0],[1050,0],[1462,0],[1556,0],[1651,-1.2],[1754,0],[1856,1.6],[1952,0]])
  list.push({type:'boost',s,x,lanes:2,span:3.15});
 return list
}
function ringPads(){
 // A run-up for each big bend and extra pads to link the long straights.
 const entries=[52,172,486,862,1050,1230,1435,1690,1910,2180,2390,2590,2860,3140,3430,3630,3800,
  3980,4240,4490,4690,4860,5080,5190,5460,5680,5890,6110,6310,6470,6650,6810,7030,7220,7400,
  7620,7860,8080,8370,8610,8870,9120,9370,9630,9870,10100,10320,10530,10780,11000,11270,11552,
  11690,11900,12010,12152,12450,12650,12840,12994,13240,13410,13565,13770,13960,14188,14380,
  14670,14940,15137,15304,15550,15810,16040,16280,16500,16690,16930,17145,17300,17570,17800,
  18040,18280,18520,18760,19000,19240,19480,19720,19960,20170,20390,20540,20707];
 return entries.map((s,i)=>{
  const wide=i%3===0||s===12010||s===16930||s===172;
  return {s,x:wide?0:i%2?1.3:-1.3,type:'boost',lanes:wide?3:2,span:wide?4.5:3.15}
 })
}
function regularPads(){
 if(current===MONACO){
  // The harbour straights and corner exits are rewarded; leave braking
  // space before the hairpin, chicanes and Rascasse.
  return [55,215,338,490,595,687,890,958,1382,1567,1665,1785,1918,2155,2255,2410,2580,2747,3060,3195].map((s,i)=>({s,x:i%3?0:(i%2?1.2:-1.2),type:'boost',lanes:i%3?3:2,span:i%3?4.5:3.15}));
 }
 const list=[];
 let index=0;
 for(let s=57;s<length-34;s+=58){
  let type=['boost','gravel','boost','oil','boost','oil','boost','gravel'][index%8],
   x=[0,-2.9,2.3,2.7,0,-2.4,-2.28,2.42][index%8];
  index++;
  if(fordDistance(s)>=16)list.push({type,x,s})
 }
 return list
}
// A driver should never see a bright boost that belongs to oncoming
// traffic. Change the visible set halfway around each turning loop, out
// of sight of the shared road. The two loop pads stay lit throughout.
// Online clients can be on different legs, so only switch the local view.
function directionalStrips(scene,id){
 const out=group(scene),back=group(scene);
 const turn=checkpoint(id),home=(length+meetingAt(id,0))/2;
 out.moving=back.moving=true;
 scene.showLeg=s=>{
  back.visible=s>=turn&&s<home;
  out.visible=!back.visible
 };
 scene.showLeg(0);
 return s=>meetingAt(id,s)==null?scene:s<turn?out:back
}
export function pads(scene,boosts=true){
 const layout=ringsFormat(current)?ringsStops(current).flatMap(({s},i)=>
  [78,274,462].map((offset,j)=>({s:s+offset,x:j===1?(i%2?1.3:-1.3):0,type:'boost',lanes:2,span:3.15})).filter(item=>item.s<length-45)
 ):current===LAVA?lavaPads():roadPads()??familyPads(current)??(current===MOON?lunarPads():current===RING?ringPads():current===SUMMIT?summitPads():regularPads());
 const surface=current===LONDON?layout.filter(p=>londonLimit(p.s)>78):layout;
 const list=boosts?surface:surface.filter(p=>p.type!=='boost');
 if(!scene)return list;
 delete scene.showLeg;
 const strips=boosts&&twoWay(current)?directionalStrips(scene,current):null;
 for(const item of list){
  if(item.lanes){boostStrip(strips?strips(item.s):scene,item);continue}
  const {s,x,type}=item;
  let p=along(scene,s,x,.058);
  if(type==='boost'){
   if(item.jump){
    const tint=[0x54eaff,0xffbe28,0xff5aaa][item.lane];
    for(const k of [-1,1])box(p,tint,k*1.73,.06,0,.18,.055,4.53,0,-1);
    for(let i=0;i<=item.lane;i++)box(p,tint,(i-item.lane/2)*.7,.06,2,.54,.04,.23,0,-1)
   }
   box(p,0x0a537d,0,0,0,3.34,.042,4.5,0,-1);
   for(let i of [-1,1]){
    box(p,0x10f3ff,i*1.602,.031,0,.117,.029,4.46,0,-1);
    for(let z of [-1.34,0,1.34])box(p,0x7ffffa,i*.63,.036,z,1.62,.01,.422,0,-1).rotation.y=-i*.522;
   }
  }else if(type==='oil'){
   for(let j=0;j<5;j++){
    let a=j*TAU/5;
    ball(p,0x0c071e,.66*Math.sin(a),.012,.92*Math.cos(a),1.213,.024,1.43,0,14);
   }
   for(let j=0;j<3;j++)ring(p,[0xc34ee9,0x7a418e,0x4a9da2][j],j*.12,.055,.27,.44+j*.397,.052,-1,20).rotation.x=PI/2;
   ball(p,0xb79ad4,-.516,.068,-.32,.416,.012,.082,-1,10);
  }else{
   box(p,0x9b6241,0,.015,0,3.56,.05,4.57,0,-1);
   for(let i=0;i<75;i++)ball(p,[0xfaca72,0xaa6944,0x75452e,0xc99872][i%4],Math.sin(71*i)*1.612,.058,Math.cos(4*i)*2.21,.121,.059,.179,.02,5);
  }
  batch(p);p.range=130;
 }
 return list;
}
const limitedBend=(s,night)=>night?6.38:6.92-1.35*clamp(1-Math.max(0,Math.abs(s-14)-3)/10);
export function limitAt(s,night,side=-1){
 if(current===NULLARBOR&&side<0)return 6.92+9.25*bayWidth(s);
 return limitedBend(s,night)
}
// Banking carries part of the turn. Ease the automatic corner slowdown for
// assisted karts and their rivals without changing the driver's brakes.
export function turnLoss(loss){return current===SUMMIT||current===MOON?loss*.75:loss}
export function topSpeed(mode,night){
 if(ringsFormat(current))return [28,34,41][mode];
 if(current===LAVA)return [34,40,47][mode];
 if(gpCourses[current])return gpCourses[current].speeds[mode];
 if(current===WILD||current===NORTH)return [40,45,49][mode];
 if(current>=39&&journeys[current])return [42,48,55][mode];
 if(current===EIGHT)return [34,38,43][mode];
 if(current===PAMPLONA)return [28,32,37][mode];
 if(current===SANTA)return [32,37,42][mode];
 if(current===LONDON)return [58,62,66][mode]*capitals[current].length/4250;
 if(capitals[current])return [53,58,62][mode]*capitals[current].length/4250;
 if(current===NED)return [38,43,49][mode];
 if(current===POLLY)return [20,25,31][mode];
 if(current===JESSE)return [24,30,36][mode];
 if(current===RING)return [62,73,85][mode];
 if(current===SILVERSTONE)return [58,70,82][mode];
 if(current===GOODWOOD)return [51,62,72][mode];
 if(current===GREAT_OCEAN)return [48,58,68][mode];
 if(expeditions[current])return (openRoad?[39,47,56]:[55,64,74])[mode];
 if(journeys[current])return (current===16?[43,50,57]:[39,45,52])[mode];
 if(current===MOON)return [20,24,29][mode];
 return [17.6,23,31][mode]+(night?5.5:0)
}
export function ringPace(s,cap){
 const turn=Math.max(Math.abs(bend(s+15)),Math.abs(bend(s+43))*.84,Math.abs(bend(s+75))*.62);
 return cap*(1-.43*clamp((turn-.002)*29))
}
// Advanced used to integrate steering into a heading that lingered for
// seconds after release. A tiny correction then travelled across the entire
// road at high speed. Steer relative to the road instead. Ramp up to lock,
// unwind quickly on release and bound the rate of a lane change in m/s.
function advancedTurn(q,h,curve,scale,friction,support,night){
 const speed=Math.abs(q.speed),lock=Math.abs(q.steer);
 const steer=q.steer*(.28+.72*lock);
 const edge=clamp((Math.abs(q.x)-limitAt(q.s,night,q.x)+2.15)/2.15);
 const load=(speed/scale)**2*Math.abs(curve)-9.81*support;
 const drift=clamp((load/friction-3)/20)*Math.sign(curve)*3.1;
 // On a straight, neutral holds the current line. Blend in centring as
 // curvature increases, and keep it at the kerb to protect the barrier.
 const corner=clamp(Math.abs(curve)*280);
 const centre=(.36-.19*lock)*q.x*corner+Math.sign(q.x)*edge*4.2;
 const side=(steer*Math.min(12,7.8+.08*speed)-centre-drift)*clamp(speed/20);
 // Only a sustained, heavy steering input at the grip limit can spin a
 // kart. Preserve feedback from bumps, wheelspin and slippery surfaces.
 const sliding=!q.spinLock&&!q.bounce&&q.speed>16&&q.slide>.88&&lock>.64&&
  (load>22||q.oil||friction<.6);
 q.slipTime=sliding?q.slipTime+h:0;
 const crash=q.slipTime>.46;
 if(crash){
  q.spin=1.12;q.spinLock=2.52;q.boost=0;q.speed*=.76;q.hit=.46;
 }
 if(!q.bounce){
  q.side+=((q.spin?0:side)-q.side)*(1-Math.exp(-11*friction*h));
  const yaw=Math.atan2(q.side,Math.max(8,speed))*(q.speed<0?-1:1);
  q.yaw+=(yaw-q.yaw)*(1-Math.exp(-12*h))
 }
 return crash
}
function scrape(q,limit,airborne){
 const side=Math.sign(q.x),force=clamp((Math.abs(q.side)-1)/9);
 q.x=side*(limit-.01);
 // A barrier runs along the road. Shed lateral speed first. One strike
 // should never be charged again every frame, even if the driver holds in.
 if(q.wall>0){
  q.side=side*Math.min(0,q.side*side);
  return false
 }
 q.wall=.55;
 if(!airborne)q.speed*=.94-.16*force;
 q.side=-side*(1.8+2.5*force);q.bounce=.11+.08*force;
 q.hit=.19+.13*force;q.yaw=-side*(.05+.10*force);
 if(force>.34)q.boost=0;
 return true
}
export function advance(q,input,dt,mode=0,night=false,gas=false,brake=false,items=[],reverse=false){
 let hit=false,effect='',crash=false,scare;
 const trip=expeditions[current],shared=twoWay(current),aus=current===GREAT_OCEAN,nullarbor=current===NULLARBOR,arctic=current===ARCTIC;
 const before=q.lap,pro=mode===2,easy=mode===0,ned=current===NED,polly=current===POLLY;
 for(let t=dt;t>0;t-=1/90){
  const h=Math.min(t,1/90),curve=bend(q.s),turn=bend(q.s+6),ahead=bend(q.s+17);
  if(ned&&q.fall){recover(q,h,items);continue}
  if(aus&&q.fall){coastRecovery(q,h);continue}
  if(ned||aus)q.shield=Math.max(0,q.shield-h);
  const summit=current===SUMMIT,moon=current===MOON,ring=current===RING,uk=!!gpCourses[current]||current===SILVERSTONE||current===GOODWOOD,airborne=!polly&&q.air!==0;
  const loop=onLoop(q.s,6),under=polly&&q.s>=length*realm.dive&&q.s<length*realm.surface;
  const ramp=moon?nearestRamp(q.s):lip;
  const laneAssist=loop||moon&&(ramp===lip||q.s>ramp-153)&&q.s<=ramp;
  const bay=nullarbor?bayWidth(q.s):0,ice=arctic&&icy(q.s),empty=nullarbor&&!q.fuel;
  const scale=ringsFormat(current)?2.1:current===EIGHT?1.95:current===SANTA?1.76:current===PAMPLONA?1.55:current===NORTH?2.06:current===LAVA?1.8:capitals[current]?2.86*capitals[current].length/4250:trip?(openRoad?1.94:2.55):openRoad?2.06:ned?2.03:polly||current===JESSE?1.34:ring?2.85:((uk||aus)?2.35:1);
  const incline=ned?grade(q.s)*.68:summit||ringsFormat(current)||current===NORTH||current===LAVA||ring||uk||aus||trip||openRoad?grade(q.s):0,bank=banking(q.s);
  // Keep the downhill rush and the launch ramp's take-off speed.
  const slope=incline>0&&Math.abs(q.s-lip)>20?incline*.78:incline;
  const support=Math.max(0,-Math.sign(curve)*Math.sin(bank));
  for(let k of ['landing','boost' ,'grit','oil','spin','bounce','hit','spinLock','shock','drag','fall'])q[k]=Math.max(0,q[k]-h);
  const cap=topSpeed(mode,night);
  let target=q.bot?q.bot.targetSpeed:(ring||uk||aus||trip)?ringPace(q.s,cap):cap-turnLoss(Math.min(easy?8:4,Math.max(Math.abs(ahead),Math.abs(turn))*165));
  if(!q.boost&&!airborne)q.charge=0;
  if(q.boost>0){
   if(ned)target=(q.bot?q.bot.targetSpeed:cap)+15;
   else if(ring||uk||aus||trip)target=(pro&&!q.bot?cap:target)+(trip?openRoad?10:12:19);
   else if(moon&&q.charge)target=Math.min(43,cap+q.charge*5.6);
   else target=(q.bot?q.bot.targetSpeed:cap)+9
  }
  if(ned&&q.bot&&q.s>lip-180&&q.s<=lip)target=Math.max(43,target);
  const goo=moon&&!airborne?slime(q.s,q.x):0;
  if(goo){
   if(!q.sticky)effect='goo';
   q.boost=q.charge=0;
   target=cap*(1-goo*.62)
  }
  q.sticky=goo;
  if(q.grit)target*=.58;
  if(q.drag)target=Math.min(target,q.speed+1);
  const water=depthAt(q.s,q.x);
  if(water>.1&&!q.wet)effect='splash';
  q.wet=water>.1;
  const beach=trip?.region==='west'&&strand(q.s),sand=beach?sandDrag(q.s,q.x):0;
  const backing=reverse&&pro&&!q.bot&&!q.spin;
  const pedal=brake&&!easy&&!q.bot;
  q.throttle=pedal||q.spin?0:!easy&&!gas&&!q.boost&&!q.bot?0:1;
  if(airborne){
   // No tyre forces or brake/boost impulses until the road catches the kart.
   q.throttle=0;q.speed*=Math.exp(-.014*h)
  }else if(backing){
   q.boost=q.spin=q.bounce=0;q.speed=Math.max(-6,q.speed-18*h);
   q.yaw*=Math.exp(-3*h);
  }else if(q.speed<0)q.speed=Math.min(0,q.speed+14*h);
  else if(q.spin)q.speed=Math.max(1,q.speed-h*14);
  else if(pedal)q.speed=Math.max(0,q.speed-17*scale*h);
  else if(!easy&&!q.throttle)q.speed=Math.max(0,q.speed-(scale*1.8+.13*q.speed)*h);
  else{
   // Tall gearing costs speed on a climb. Gravity also acts while coasting.
   const cruise=empty?cap*(q.s>lastPump.s+2?.75:.5):(pro&&!q.bot&&!q.boost&&!q.grit&&!q.drag&&!goo?cap:target)*(under?.69:1)*(1-sand)-slope*(pro?11:8);
   // Let the kart carry speed through the turn as a pad wears off.
   const decel=ring||uk?35:goo?32:summit&&!q.grit&&!q.drag?9:15;
   q.speed+=clamp((cruise-q.speed)*1.42,-decel,scale*(q.boost?21:q.bot?q.bot.accel:pro?9:7.5))*h
  }
  if(!airborne&&!empty&&(summit||ringsFormat(current)||current===NORTH||current===LAVA||ring||uk||ned||openRoad||aus||trip)&&!pedal&&!backing&&!q.spin&&q.speed>=0)
   q.speed=Math.max(0,q.speed-9.81*slope*h);
  if(loop)q.speed=Math.max(27,q.speed);
  if(current===LONDON)q.speed=Math.min(q.speed,londonLimit(q.s));
  if(goo)q.speed*=Math.exp(-.52*goo*h);
  if(water)q.speed*=Math.exp(-1.23*water*h);
  const manual=pro&&!q.bot;
  if(q.wall>0)q.wall=Math.max(0,q.wall-h);
  if(!manual||airborne||laneAssist)q.slipTime=0;
  const unwind=input*q.steer<0||Math.abs(input)<Math.abs(q.steer);
  const response=q.oil?3.6:ice?4.4:manual?(unwind?22:5.8):10;
  q.steer+=(input-q.steer)*(1-Math.exp(-response*h));
  let edge=clamp((Math.abs(q.x)-4.33)/2.5);
  let push=(easy?7.45:9.16)*q.steer-(easy?1.06:.52)*q.x-(easy?65:104)*turn;
  push-=Math.sign(q.x)*edge*(easy?1.5:1);
  let friction=q.oil?.23:q.grit?.61:ice?.53:1;
  if(bay&&!pro){
   const bias=Math.max(0,-q.steer);
   push-=bay*bias*(easy?12.5:6.5);
   if(q.x< -6&&q.steer<=0)push=2.15*(pitLane-q.x)
  }
  if(beach&&easy)push+=1.18*tideLine(outward(q.s))*(q.s<HALF?1:-1);
  else if(shared&&easy)push-=1.85;
  // Banking supplies some cornering force and makes the inside line useful.
  push+=Math.sign(curve)*support*2.4;
  let demand=(q.speed/scale)**2*(Math.abs(curve)*.64+Math.abs(q.steer)*.021)-9.81*support;
  q.slide=clamp((demand/friction-13)/13);
  if(airborne){
   q.slide=0;q.side*=Math.exp(-.96*h);q.yaw*=Math.exp(-1.1*h)
  }else if(q.bot){
   const requested=clamp((q.bot.lane-q.x)*1.92,-5.25,5.25);
   if(!q.bounce)q.side+=(requested-q.side)*(1-Math.exp(-5.2*friction*h));
   q.yaw+=(Math.atan2(q.side,Math.max(6,q.speed))-q.yaw)*(1-Math.exp(-6*h));
  }else if(pro&&!laneAssist){
   if(advancedTurn(q,h,curve,scale,friction,support,night))crash=true
  }else{
   if(laneAssist)push=1.85*(4.24*q.steer-q.x);
   if(!q.bounce)q.side+=(push*(q.speed/(17.7*scale))-q.side)*(1-Math.exp(-4.62*friction*h));
   q.yaw+=(Math.atan2(q.side,Math.max(q.speed,6))-q.yaw)*(1-Math.exp(-6*h));
  }
  q.x+=q.side*h;
  if(aus&&glass(q.s)&&Math.abs(q.x)>6.42&&!q.shield){
   q.side=q.speed=q.boost=0;q.fall=3;q.hit=.5;effect='ocean';continue
  }
  if(q.fall){q.speed=0;q.side=0}
  const limit=limitAt(q.s,night,q.x);
  if(bay&&q.x< -limit&&q.x< -7&&!backing){q.x=-limit+.01;q.side=Math.max(0,q.side)}
  if(Math.abs(q.x)>limit&&manual){
   if(scrape(q,limit,airborne))hit=true
  }else if(Math.abs(q.x)>limit){
   q.x=Math.sign(q.x)*(limit-.01);q.side=-Math.sign(q.x)*4.65;q.bounce=.36;
   if(!airborne)q.speed*=easy?.82:pro?.45:.64;hit=true;
   if(!easy){q.hit=.33;q.boost=0;q.yaw=-Math.sign(q.x)*.18}
  }
  const oldS=q.s;
  const ds=h*q.speed*Math.cos(q.yaw)/clamp(1-curve*q.x,.76,1.24);
  q.dist+=ds;q.s=station(q.s+ds);
  if(openRoad){q.dist=q.s;q.lap=1}
  else q.lap=1+Math.max(0,Math.floor((q.dist-14)/length));
  if(current===PAMPLONA)effect=bullStep(q,h)||effect;
  if(current===LAVA)effect=lavaStep(q,h)||effect;
  if(capitals[current])effect=yieldLane(q,current,oldS,ds)||effect;
  if(nullarbor){
   q.railTime+=h;
   effect=pitStop(q,ds)||effect;
   effect=truckStep(q)||effect
  }
  if(trip?.region==='red'){
   q.railTime+=h;
   effect=ghanStep(q,h,q.railTime,mode)||effect
  }
  if(shared&&ds>0&&oldS<checkpoint(current)&&q.s>=checkpoint(current)){
   q.checkpoint=q.lap;effect='checkpoint'
  }
  if(ned)effect=peakStep(q,oldS,ds,h,airborne)||effect;
  if(polly)fly(q);
  if(current===JESSE){q.railTime+=h;q.shield=Math.max(0,q.shield-h);effect=webHit(q)||effect}
  if(summit||moon){
   const gravity=moon?4.65:13.5;
   const takeoff=oldS<ramp&&q.s>=ramp&&ds>0&&q.speed>7&&!q.spin;
   if(takeoff){
    q.vy=moon?Math.min(10.4,4.1+q.speed*.16):Math.min(10.7,q.speed*.317+.46);
    q.airY=altitude(ramp);q.boost=0;
    q.side*=.48;q.yaw*=.68
   }
   if(airborne||takeoff){
    const flight=takeoff?h*(q.s-ramp)/ds:h;
    q.airY+=q.vy*flight-gravity*.5*flight*flight;
    q.vy-=gravity*flight;
    q.air=Math.max(takeoff?.001:0,q.airY-altitude(q.s));
    if(!q.air){
     const kick=Math.abs(q.x)>2?-Math.sign(q.x):Math.sign(q.steer||1);
     q.landing=.48;q.vy=0;q.side=kick*1.53;q.yaw=kick*.071;
     q.bounce=.11;q.speed*=.963;
     effect='touchdown'
    }
   }
  }
  if(!backing&&!empty&&(!q.air||polly))for(let item of items){
   if(Math.abs(q.s-item.s)>2.24||Math.abs(q.x-item.x)>(item.span??2.04))continue;
   if(q.used.has(item))continue;
   if(item.jump){
    const lane=q.x< -2.12?0:q.x<2.12?1:2;
    if(lane!==item.lane||q.speed<0||pedal)continue;
    // A pad can fire only once per row, even if the kart straddles two lanes.
    for(const p of items)if(p.jump===item.jump&&p.row===item.row)q.used.add(p);
    q.charge=Math.min(q.charge+1,3);
    q.speed=Math.min(43,q.speed+5.6)
   }
   q.used.add(item);effect=item.type;
   if(effect==='boost'){q.boost=item.jump?3.3:2.16;q.grit=q.oil=q.drag=0}
   else if(effect==='oil'){q.oil=easy?.83:1.38;q.boost=0;q.speed*=.78;q.side+=Math.sign(q.x||1)*2.57}
   else{q.grit=1.41;q.boost=0;q.speed*=.64}
  }
  if(night)scare=monsterStrike(q,mode)||scare;
  if(q.lap>before){q.used.clear();q.webMask=0}
 }
 return {hit,lap:q.lap!==before,effect,crash,scare};
}
export function newMotion(){
 let pitch=0;
 let samples=0,zero=null,current=null,last=0,source='',filtered=0,active=false;
 const delta=x=>Math.atan2(Math.sin(x),Math.cos(x));
 const ready=()=>samples>=4&&performance.now()-last<1200;
 // Use the settled position at GO. The first few frames can include
 // picking the phone up or turning it into landscape. Never auto-trim a
 // deliberate turn while driving. The pause menu can request a new centre.
 function centre(){
  if(!ready())return false;
  zero=current;filtered=0;samples=18;
  return true
 }
 function receive(x,y,kind,time,z=0){
  if(!active||!Number.isFinite(x+y+z))return;
  if(Math.hypot(x,y)<.19){if(source===kind)filtered=0;return}
  if(kind!==source){
   if(source&&time-last<700)return;
   source=kind;zero=null;samples=0;current=null;filtered=0;
  }
  // Tilt away from vertical is independent of rotation within the screen plane.
  pitch+=(Math.atan2(Math.abs(z),Math.hypot(x,y))*180/PI-pitch)*(samples?.23:1);
  let a=Math.atan2(x,y);
  if(current===null)current=a;
  const elapsed=last?Math.max(8,time-last):0;
  current+=delta(a-current)*clamp(elapsed/50,.2,1);
  last=time;
  if(zero===null)zero=current;
  if(samples<18){samples++;zero+=delta(current-zero)/samples}
  let deflection=-delta(current-zero)*180/PI;
  const dead=Math.abs(deflection)<3.5?0:deflection-Math.sign(deflection)*3.5;
  const target=Math.sign(dead)*clamp(Math.abs(dead)/16);
  // Suppress noise in the output only. Clearing the filter every sample
  // used to make small tilts disappear entirely on faster phone sensors.
  filtered+=(target-filtered)*(1-Math.exp(-9*elapsed/1000));
 }
 function listenMotion(e){
  let g=e.accelerationIncludingGravity;
  if(g&&g.x!=null&&g.y!=null)receive(g.x/9.81,g.y/9.81,'motion',performance.now(),(g.z||0)/9.81);
 }
 function listenOrientation(e){
  if(e.gamma==null||e.beta==null)return;
  const b=e.beta*PI/180,a=e.gamma*PI/180;
  receive(-Math.cos(b)*Math.sin(a),Math.sin(b),'orientation',performance.now(),Math.cos(b)*Math.cos(a));
 }
 function reset(){samples=0;zero=null;filtered=0;current=null;source='';last=0}
 function stop(){active=false;reset();window.removeEventListener('devicemotion',listenMotion);window.removeEventListener('deviceorientation',listenOrientation)}
 async function start(){
  stop();active=true;
  // Request from the click gesture. Both APIs use the same motion permission on iOS.
  const api=[window.DeviceMotionEvent,window.DeviceOrientationEvent].find(a=>a?.requestPermission);
  if(api)try{if(await api.requestPermission()!=='granted'){stop();return false}}catch{stop();return false}
  if(!active)return false;
  window.addEventListener('devicemotion',listenMotion);window.addEventListener('deviceorientation',listenOrientation);
  return true;
 }
 return {start,stop,reset,centre,receive,get ready(){return ready()},get power(){return ready()?(pitch>31?1:pitch<14?-1:0):0},get value(){return ready()&&Math.abs(filtered)>=.025?filtered:0}};
}
