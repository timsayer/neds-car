import {NED,POLLY,JESSE} from './courses.js';
import {peak,length,altitude,wrap,grade} from './track.js';
import {lakeGap} from './nedpath.js';
import {realm} from './pollypath.js';
import {webHazards,webX,assistX,assistLead,assistBit} from './jessepath.js';
import {clamp} from './render.js';

export function familyPads(track){
 const strip=(s,x=0,lanes=3)=>({type:'boost',s,x,lanes,span:1.35*lanes+.45});
 if(track===NED){
  const {jumps,loopIn,loopOut,ridge,summit,last,cross}=peak;
  return [49,96,145,201,255,312,357,463,526,jumps[0]-87,jumps[0]-32,
   969,1044,1217,1360,1510,cross[0]-130,jumps[1]-55,2180,2290,2470,
   2620,loopIn-85,loopIn-34,loopOut+28,ridge+53,ridge+102,ridge+157,
   ridge+214,ridge+282,ridge+357,summit-90,summit+78,4070,4260,
   cross[1]-89,last-66,last+24,last+96,last+157,last+309,length-103
  ].map((s,i)=>strip(s,i%4===2&&s>930?(i%8===2?1.6:-1.6):0,s<930||s>loopIn-100&&s<ridge+400?5:3))
 }
 if(track===POLLY)return [.09,.17,.46,.486,.515,.546,.69,.83,.94].map((u,i)=>
  strip(u*length,i<2?(i?2.7:-2.7):0,i<2?2:4));
 if(track===JESSE)return [.02,.065,.128,.19,.22,.345,.385,.438,.52,.57,.615,.685,.74,.775,.868,.917,.979]
  .map((u,i)=>strip(u*length,[0,1.8,-1.8][i%3],i%3?2:3))
}
export function fly(q){
 const u=q.s/length,t=clamp((u-realm.fly)/(realm.land-realm.fly));
 const phase=Math.PI*t,arc=Math.sin(phase);
 q.air=t===0||t===1?0:4.7*arc*arc;
 q.vy=q.air?q.speed*(grade(q.s)+9.4*arc*Math.cos(phase)*Math.PI/((realm.land-realm.fly)*length)):0
}
export function webHit(q){
 for(let i=0;i<webHazards.length;i++){
  const h=webHazards[i];
  const d=h.u*length-q.s,token=assistBit(i);
  if(Math.abs(d-assistLead)<2.1&&Math.abs(q.x-assistX(h))<1.95&&!(q.webMask&token)){
   q.webMask|=token;q.shield=5.6;return 'cover'
  }
  if(Math.abs(d)>1.9||q.webMask&(1<<i))continue;
  const x=webX(h,i,q.railTime);
  if(Math.abs(q.x-x)>h.radius)continue;
  q.webMask|=1<<i;
  if(q.shield>0){q.shield=0;return 'save'}
  q.boost=0;q.speed*=.62;q.drag=.67;q.hit=.28;q.shock=.28;
  q.jolt=Math.sign(q.x-x||1);q.side=q.jolt*3.1;q.bounce=.18;
  return 'web'
 }
}
// A failed jump keeps its scoring distance until splashdown. Rewind both
// distance and station together, leaving completed laps and the clock intact.
export function recover(q,h,items){
 q.fall=Math.max(0,q.fall-h);
 if(q.fall)return;
 const water=q.air<0,back=water?q.s-peak.jumps[0]+103:43;
 q.s=wrap(q.s-back);q.dist-=back;
 q.x=q.air=q.vy=q.side=q.yaw=q.steer=q.spin=q.bounce=q.hit=q.shock=0;
 q.airY=undefined;q.speed=water?18:12;q.shield=1;
 for(const p of items)if(p.s>q.s&&p.s<q.s+back)q.used.delete(p)
}
export function peakStep(q,oldS,ds,h,airborne){
 const lip=peak.jumps[0],second=peak.jumps[1];
 const ramp=oldS<lip&&q.s>=lip?lip:oldS<second&&q.s>=second?second:0;
 const takeoff=ds>0&&ramp&&(ramp===lip||q.speed>7);
 if(takeoff){
  q.vy=ramp===lip?Math.min(19.8,q.speed*.45):Math.min(12,q.speed*.33);
  q.airY=altitude(ramp);q.boost=q.spin=0;q.side*=.35;q.yaw*=.4;
 }
 if(airborne||takeoff){
  const dt=takeoff?h*(q.s-ramp)/ds:h,g=12.5;
  q.airY+=q.vy*dt-g*.5*dt*dt;q.vy-=g*dt;
  q.air=q.airY-altitude(q.s);
  const gap=q.s>=lip&&q.s<lip+lakeGap;
  if(q.airY<=-4||(q.air< -1&&!gap)){
   q.air=-20;q.fall=.72;q.boost=q.speed=q.vy=0;
   return 'plunge'
  }
  if(!gap&&q.air<=0&&!takeoff){
   q.air=q.vy=0;q.landing=.48;q.speed*=.97;q.side*=.4;
   return 'touchdown'
  }
  if(Math.abs(q.air)<.0001)q.air=.0001;
  return
 }
 if(q.s>lip&&q.s<lip+lakeGap){
  // Reversing off the far bank.
  q.airY=altitude(q.s);q.air=.001;q.vy=0;q.speed=0;return
 }
 if(!q.shield)for(const hand of peak.hands){
  if(Math.abs(q.s-hand.s)>2.3||q.x*hand.side<.9)continue;
  q.fall=.55;q.speed=q.boost=q.side=0;q.hit=.5;q.jolt=-hand.side;q.shock=.31;
  return 'yeti'
 }
}
