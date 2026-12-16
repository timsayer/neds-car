import {GREAT_OCEAN,greatOcean,opposite} from './australia.js';
import {NULLARBOR,ARCTIC,journeys} from './journeys.js';
import {length,current,altitude,bend} from './track.js';
import {clamp} from './render.js';
const pumps=journeys[NULLARBOR].pumps;
export const fuelRange=journeys[NULLARBOR].length*.304;
export const bay=s=>pumps.find(p=>Math.abs(p.s-s)<148);
export function bayWidth(s){
 const p=bay(s);
 return p?clamp((147-Math.abs(p.s-s))/62):0
}
const lakeIce=journeys[ARCTIC].stops.filter(p=>p.biome==='ice');
export const icy=s=>lakeIce.some(p=>Math.abs(p.s-s)<236);
export function pitStop(q,ds,power){
 const p=bay(q.s);
 q.fuel=Math.max(0,q.fuel-Math.abs(ds)*100/fuelRange);
 if(p&&Math.abs(q.s-p.s)<10&&q.x< -7.12&&q.x>=-11.9&&!q.used.has(p)){
  q.fuel=100;q.used.add(p);q.boost=power?2.4:0;q.grit=q.oil=0;
  return 'fuel'
 }
 if(!q.fuel)q.boost=0
}
export function robotLane(q,lane,slot){
 if(current===NULLARBOR){
  const p=bay(q.s);
  if(p&&q.s<p.s+10&&!q.used.has(p)){
   const next=pumps[pumps.indexOf(p)+1]?.s||length+14;
   if(q.fuel<23+(slot%4)*6||q.fuel*fuelRange/100<next-q.s+180)return -9.5
  }
 }else if(current===GREAT_OCEAN&&opposite(q.s)!=null){
  // Passing drivers can stray across the centre stripe. Most keep left.
  return slot%3===1?lane*.72+.9:-3.05+lane*.4
 }
 return lane
}
export function roadPads(){
 const pads=[];
 const pad=(s,x=0,lanes=3)=>pads.push({s,x,type:'boost',lanes,span:1.35*lanes+.42});
 if(current===GREAT_OCEAN){
  for(const s of [65,228,407,553,706,907,1102,1198,1405,1582,1751,1911,2014,2197,2418,2620]){
   pad(s,-3.6,2);pad(opposite(s),-3.6,2)
  }
  pad(2978);pad(6030);
  return pads
 }
 if(!journeys[current])return;
 const {stops}=journeys[current];
 for(let j=0;j<stops.length-1;j++){
  const start=stops[j].s,span=stops[j+1].s-start,n=Math.max(2,Math.round(span/196));
  for(let k=0;k<n;k++){
   const s=start+(k+.46)*span/n;
   if(current===NULLARBOR&&bay(s)||current===ARCTIC&&icy(s)&&k%2)continue;
   const i=j*3+k;
   const turn=bend(s+40);
   pad(s,i%3===0?0:Math.abs(turn)>.005?Math.sign(turn)*2.8:i%2?-3:3,i%3===0?4:2)
  }
 }
 return pads
}
export function glass(s){
 const d=s>2912?opposite(s):s;
 return d!==null&&d>=greatOcean.glass[0]&&d<greatOcean.glass[1]
}
export function coastRecovery(q,h){
 q.fall=Math.max(0,q.fall-h);
 const t=3-q.fall;
 q.x=Math.sign(q.x||1)*(7.5+Math.min(t,1.45)*3);
 q.air=-Math.min(19*t*t,altitude(q.s)+12);
 q.vy=-Math.min(16,38*t);
 if(q.fall)return;
 q.x=-2.9;q.air=q.vy=q.steer=q.yaw=q.side=q.spin=q.bounce=q.hit=q.shock=0;
 q.speed=16;q.shield=1.35
}
// Opposing cars have reflected lane axes. An impact pushes them apart in
// world space while each keeps racing towards its own next checkpoint.
export function oncoming(a,b,reach=3.1){
 if(current!==GREAT_OCEAN)return false;
 const mirror=opposite(a.s);
 return mirror!==null&&opposite(b.s)!==null&&Math.abs(mirror-b.s)<reach
}
export function headOn(a,b,cool){
 if(cool||!oncoming(a,b)||Math.abs(a.x+b.x)>2.13)return false;
 const kick=a.x+b.x>0?1:-1;
 for(const car of [a,b]){
  car.boost=0;car.speed*=.52;car.yaw=kick*.26;car.side=kick*7.9;
  car.hit=.35;car.jolt=kick;car.shock=.39;car.bounce=.31
 }
 return true
}
