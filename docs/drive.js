import {monsterStrike} from './haunts.js';
import {SUMMIT} from './courses.js';
import {bend,length,wrap,frame,along,depthAt,fordDistance,current,lip,altitude,grade,banking} from './track.js';
import {clamp,PI,TAU,group,box,ball,ring,quad,batch} from './render.js';
export function fresh(){
 return {air:0,vy:0,landing:0,s:0,x:0,side:0,speed:0,steer:0,yaw:0,bounce:0,lap:1,dist:0,spin:0,slide:0,boost:0,oil:0,grit:0,throttle:0,hit:0,drag:0,jolt:0,shock:0,spinLock:0,used:new Set()};
}
// Follow the actual pitch and bank across each strip. A single flat box can
// disappear into the high side of a hairpin or float over the inside kerb.
function boostStrip(scene,{s,x,lanes}){
 const p=group(scene),width=lanes*1.35;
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
function regularPads(){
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
export function pads(scene,boosts=true){
 const layout=current===SUMMIT?summitPads():regularPads();
 const list=boosts?layout:layout.filter(p=>p.type!=='boost');
 if(!scene)return list;
 for(const item of list){
  if(item.lanes){boostStrip(scene,item);continue}
  const {s,x,type}=item;
  let p=along(scene,s,x,.058);
  if(type==='boost'){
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
export function limitAt(s,night){return limitedBend(s,night)}
// Banking carries part of the turn. Ease the automatic corner slowdown for
// assisted karts and their rivals without changing the driver's brakes.
export function turnLoss(loss){return current===SUMMIT?loss*.75:loss}
export function advance(q,input,dt,mode=0,night=false,gas=false,brake=false,items=[],reverse=false){
 let hit=false,effect='',crash=false,scare;
 const before=q.lap,pro=mode===2,easy=mode===0;
 for(let t=dt;t>0;t-=1/90){
  const h=Math.min(t,1/90),curve=bend(q.s),turn=bend(q.s+6),ahead=bend(q.s+17);
  const summit=current===SUMMIT,airborne=q.air>0;
  const incline=summit?grade(q.s):0,bank=summit?banking(q.s):0;
  // Keep the downhill rush and the launch ramp's take-off speed.
  const slope=incline>0&&Math.abs(q.s-lip)>20?incline*.78:incline;
  const support=Math.max(0,-Math.sign(curve)*Math.sin(bank));
  for(let k of ['landing','boost' ,'grit','oil','spin','bounce','hit','spinLock','shock','drag'])q[k]=Math.max(0,q[k]-h);
  const cap=[17.6,23,31][mode]+(night?5.5:0);
  let target=q.bot?q.bot.targetSpeed:cap-turnLoss(Math.min(easy?8:4,Math.max(Math.abs(ahead),Math.abs(turn))*165));
  if(q.boost>0)target=(q.bot?q.bot.targetSpeed:cap)+9;
  if(q.grit)target*=.58;
  if(q.drag)target=Math.min(target,q.speed+1);
  const water=depthAt(q.s,q.x);
  if(water>.1&&!q.wet)effect='splash';
  q.wet=water>.1;
  const backing=reverse&&pro&&!q.bot;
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
  else if(pedal)q.speed=Math.max(0,q.speed-17*h);
  else if(!easy&&!q.throttle)q.speed=Math.max(0,q.speed-(1.8+.13*q.speed)*h);
  else{
   // Tall gearing costs speed on a climb. Gravity also acts while coasting.
   const cruise=(pro&&!q.bot&&!q.boost&&!q.grit&&!q.drag?cap:target)-slope*(pro?11:8);
   // Let the kart carry speed through the turn as a pad wears off.
   const decel=summit&&!q.grit&&!q.drag?9:15;
   q.speed+=clamp((cruise-q.speed)*1.42,-decel,q.boost?21:q.bot?q.bot.accel:pro?9:7.5)*h
  }
  if(!airborne&&summit&&!pedal&&!backing&&!q.spin&&q.speed>=0)
   q.speed=Math.max(0,q.speed-9.81*slope*h);
  if(water)q.speed*=Math.exp(-1.23*water*h);
  q.steer+=(input-q.steer)*(1-Math.exp(-(q.oil?3.6:10)*h));
  let edge=clamp((Math.abs(q.x)-4.33)/2.5);
  let push=(easy?7.45:9.16)*q.steer-(easy?1.06:.52)*q.x-(easy?65:104)*turn;
  push-=Math.sign(q.x)*edge*(easy?1.5:1);
  let friction=q.oil?.23:q.grit?.61:1;
  // Banking supplies some cornering force and makes the inside line useful.
  push+=Math.sign(curve)*support*2.4;
  let demand=q.speed*q.speed*(Math.abs(curve)*.64+Math.abs(q.steer)*.021)-9.81*support;
  q.slide=clamp((demand/friction-13)/13);
  if(airborne){
   q.slide=0;q.side*=Math.exp(-.96*h);q.yaw*=Math.exp(-1.1*h)
  }else if(q.bot){
   const requested=clamp((q.bot.lane-q.x)*1.92,-5.25,5.25);
   if(!q.bounce)q.side+=(requested-q.side)*(1-Math.exp(-5.2*friction*h));
   q.yaw+=(Math.atan2(q.side,Math.max(6,q.speed))-q.yaw)*(1-Math.exp(-6*h));
  }else if(pro){
   // Integrate yaw relative to the current road tangent. Tyre grip limits the
   // lateral acceleration, so braking before a bend leaves room to steer.
   let steering=q.steer*(.066/(1+q.speed*.023));
   let grip=(17*friction+9.81*support)/Math.max(1,q.speed*q.speed);
   let yawRate=(clamp(steering,-grip,grip)-curve/(1-curve*q.x))*q.speed;
   if(!q.spin&&!q.bounce)q.yaw=clamp(q.yaw+(yawRate-.57*q.yaw)*h,-.96,.96);
   if(!q.spinLock&&!q.spin&&q.slide>.88&&q.speed>16&&(Math.abs(q.steer)>.51||Math.abs(q.yaw)>.44||q.oil)){
    q.spin=1.12;q.spinLock=2.52;q.boost=0;q.speed*=.76;q.hit=.46;crash=true
   }
   if(q.spin)q.yaw*=Math.exp(-5*h);
   if(!q.bounce)q.side+=(Math.sin(q.yaw)*q.speed-q.side)*(1-Math.exp(-8*friction*h));
  }else{
   if(!q.bounce)q.side+=(push*(q.speed/17.7)-q.side)*(1-Math.exp(-4.62*friction*h));
   q.yaw+=(Math.atan2(q.side,Math.max(q.speed,6))-q.yaw)*(1-Math.exp(-6*h));
  }
  q.x+=q.side*h;
  const limit=limitAt(q.s,night);
  if(Math.abs(q.x)>limit){
   q.x=Math.sign(q.x)*(limit-.01);q.side=-Math.sign(q.x)*4.65;q.bounce=.36;
   if(!airborne)q.speed*=easy?.82:pro?.45:.64;hit=true;
   if(!easy){q.hit=.33;q.boost=0;q.yaw=-Math.sign(q.x)*.18}
   if(!airborne&&pro&&!q.bot&&!backing&&q.steer*Math.sign(q.x)>.35){
    q.speed=q.side=q.bounce=0;q.yaw=0;q.x=Math.sign(q.x)*limit;
   }
  }
  const oldS=q.s;
  const ds=h*q.speed*Math.cos(q.yaw)/clamp(1-curve*q.x,.76,1.24);
  q.dist+=ds;q.s=wrap(q.s+ds);q.lap=1+Math.max(0,Math.floor((q.dist-14)/length));
  if(summit){
   const takeoff=oldS<lip&&q.s>=lip&&ds>0&&q.speed>7&&!q.spin;
   if(takeoff){
    q.vy=Math.min(10.7,q.speed*.317+.46);
    q.airY=altitude(lip);q.boost=0;
    q.side*=.48;q.yaw*=.68
   }
   if(airborne||takeoff){
    const flight=takeoff?h*(q.s-lip)/ds:h;
    q.airY+=q.vy*flight-6.75*flight*flight;
    q.vy-=13.5*flight;
    q.air=Math.max(takeoff?.001:0,q.airY-altitude(q.s));
    if(!q.air){
     const kick=Math.abs(q.x)>2?-Math.sign(q.x):Math.sign(q.steer||1);
     q.landing=.48;q.vy=0;q.side=kick*1.53;q.yaw=kick*.071;
     q.bounce=.11;q.speed*=.963;
     effect='touchdown'
    }
   }
  }
  if(!backing&&!q.air)for(let item of items){
   if(Math.abs(q.s-item.s)>2.24||Math.abs(q.x-item.x)>(item.span??2.04))continue;
   if(q.used.has(item))continue;
   q.used.add(item);effect=item.type;
   if(effect==='boost'){q.boost=2.16;q.grit=q.oil=q.drag=0}
   else if(effect==='oil'){q.oil=easy?.83:1.38;q.boost=0;q.speed*=.78;q.side+=Math.sign(q.x||1)*2.57}
   else{q.grit=1.41;q.boost=0;q.speed*=.64}
  }
  if(night)scare=monsterStrike(q,mode)||scare;
  if(q.lap>before&&q.used.size)q.used.clear()
 }
 return {hit,lap:q.lap!==before,effect,crash,scare};
}
export function newMotion(){
 let pitch=0;
 let samples=0,zero=null,current=null,last=0,source='',filtered=0,active=false;
 const delta=x=>Math.atan2(Math.sin(x),Math.cos(x));
 function receive(x,y,kind,time,z=0){
  if(!active||!Number.isFinite(x+y)||Math.hypot(x,y)<.19)return;
  if(kind!==source){
   if(source&&time-last<700)return;
   source=kind;zero=null;samples=0;current=null;filtered=0;
  }
  // Tilt away from vertical is independent of rotation within the screen plane.
  pitch+=(Math.atan2(Math.abs(z),Math.hypot(x,y))*180/PI-pitch)*(samples?.23:1);
  let a=Math.atan2(x,y);
  if(current===null)current=a;
  current+=delta(a-current)*clamp((time-last)/85,.12,1);
  last=time;
  if(zero===null)zero=current;
  if(samples<8){samples++;zero+=delta(current-zero)/samples}
  let deflection=-delta(current-zero)*180/PI;
  filtered=Math.sign(deflection)*clamp((Math.abs(deflection)-2.1)/22);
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
 return {start,stop,reset,receive,get ready(){return samples>=4&&performance.now()-last<1200},get power(){return this.ready?(pitch>31?1:pitch<14?-1:0):0},get value(){return this.ready?filtered:0}};
}
