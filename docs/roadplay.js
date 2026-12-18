import {EIGHT,eight} from './eight.js';
import {SANTA} from './santa.js';
import {PAMPLONA,bullLane} from './pamplona.js';
import {JESSE} from './courses.js';
import {assistX,webHazards} from './jessepath.js';
import {northern} from './northern.js';
import {LAVA,lavaLane} from './volcano.js';
import {junctions,capitals} from './capitals.js';
import {expeditions,meetingAt,twoWay,HALF,REFLECT,ROUND,tideLine,strand,outward} from './expeditions.js';
import {railSections} from './ghan.js';
import {GREAT_OCEAN,greatOcean,opposite,coastBoosts,coastOffset} from './australia.js';
import {NULLARBOR,ARCTIC,journeys} from './journeys.js';
import {current,altitude,bend,length} from './track.js';
import {clamp} from './render.js';
import {trafficAhead} from './freight.js';
const pumps=journeys[NULLARBOR].pumps;
export const fuelRange=journeys[NULLARBOR].length*.315;
export const bay=s=>pumps.find(p=>Math.abs(p.s-s)<148);
export function bayWidth(s){
 const p=bay(s);
 return p?clamp((147-Math.abs(p.s-s))/62):0
}
const lakeIce=journeys[ARCTIC].stops.filter(p=>p.biome==='ice');
export const icy=s=>lakeIce.some(p=>Math.abs(p.s-s)<236);
export const pitLane=-14;
export const lastPump=pumps.at(-1);
export function needsStop(q,p,margin=0){
 const next=pumps[pumps.indexOf(p)+1]?.s??journeys[NULLARBOR].length+14;
 return q.fuel*fuelRange/100 < next-q.s+margin
}
export function pitStop(q,ds){
 q.fuel=Math.max(0,q.fuel-Math.abs(ds)*100/fuelRange);
 if(!q.fuel)q.boost=0;
 const p=bay(q.s);
 if(!p)return;
 const d=q.s-p.s;
 if(d< -45||d>52)return;
 // Split the road before the first pump island. Can't refuel by brushing
 // the hard shoulder or rejoining the highway through a row of pumps.
 if(q.x> -9.7){
  if(q.x< -7.12){q.x=-7.12;q.side=Math.max(q.side,0)}
  return
 }
 if(q.x> -11.83){q.x=-11.83;q.side=Math.min(q.side,0)}
 if(q.x< -16.17){q.x=-16.17;q.side=Math.max(q.side,0)}
 if(d<=19){
  // Ease down the entry ramp to a rolling service speed. Even arriving
  // with a boost can't skip the time cost. Release before the exit pad.
  q.boost=0;
  q.speed=Math.min(q.speed,9.3+Math.max(0,-d-19)*1.56)
 }
 if(Math.abs(d)<2&&ds>0&&!q.used.has(p)){
  q.fuel=100;q.used.add(p);q.grit=q.oil=0;
  return 'fuel'
 }
}
export function robotLane(q,lane,slot){
 if(current===PAMPLONA)return bullLane(q,lane,slot);
 if(current===LAVA)return lavaLane(q,lane,slot);
 if(current===JESSE){
  const h=webHazards.find(h=>h.u*length-q.s<124&&h.u*length-q.s> -6);
  if(h&&slot%4!==3)return assistX(h)*(.78+.31*(slot%4))
 }
 if(capitals[current]){
  const blocked=junctions(current).find(h=>h.s-q.s> -12&&h.s-q.s<85);
  if(blocked)return -blocked.side*(.62+slot%4*1.24)
 }
 if(current===NULLARBOR){
  const p=pumps.find(p=>p.s-q.s<245&&p.s-q.s> -55);
  if(p){
   // A small safety margin gives different drivers different strategies.
   const margin=p===lastPump?0:20+slot%4*53;
   if(q.used.has(p)||needsStop(q,p,margin)||q.x< -9.7){
    // Get across early. Even the fastest kart starting on the far right
    // needs time to line up before the service lane opens.
    return p.s-q.s>146?-5.61:pitLane
   }
  }
  if(trafficAhead(q,62+(slot%4)*7))return 1.55+.92*(slot%4)
 }else if(expeditions[current]?.region==='west'&&strand(q.s)){
  return (q.s<HALF?1:-1)*tideLine(outward(q.s))+lane*.51
 }else if(meetingAt(current,q.s)!=null){
  // Passing drivers can stray across the centre stripe. Most keep left.
  return slot%3===1?lane*.72+.9:-3.05+lane*.4
 }
 return lane
}
const crossings=railSections.flatMap(r=>r.crossings);
const nearRail=s=>crossings.find(c=>Math.abs(c-s)<55);
// Offset in road space before converting to the return leg's distance.
// For the Ghan, move the pad outside the crossing approach while leaving
// at least 48 m to the opposite boost, including on the closest bends.
function returnPad(s,region){
 const target=s+80;
 const crossing=region==='red'?nearRail(target):undefined;
 if(crossing===undefined)return REFLECT-target;
 const before=crossing-55;
 return REFLECT-(before-s>=48?before:crossing+55)
}
export function roadPads(){
 const pads=[];
 const pad=(s,x=0,lanes=3)=>pads.push({s,x,type:'boost',lanes,span:1.35*lanes+.42});
 if(current===EIGHT){
  for(const s of eight.boosts)pad(s,0,4);
  return pads
 }
 if(current===PAMPLONA){
  [75,222,410,550,706,851,995,1134,1288,1445,1612,1785,1940,2082].forEach((s,i)=>pad(s,i%3?i%2?2.5:-2.5:0,2));
  return pads
 }
 if(current===SANTA){
  [68,215,368,516,674,832,981,1158,1316,1477,1652,1778,1934,2088,2260,2400,2558,2706,2870].forEach((s,i)=>{
   const x=[0,3.4,3.4,0,-3.4,-3.4,0,3.4,0,-3.4,0,3.4,3.4,0,-3.4,0,3.4,0,-3.4][i];
   pad(s,x,x?2:3)
  });
  return pads
 }
 if(northern[current]){
  for(let s=91,i=0;s<length-63;s+=165+27*Math.sin(++i*18))
   pad(s,i%3?Math.abs(bend(s+30))>.007?Math.sign(bend(s+30))*2.75:i%2?-3.25:3.25:0,i%3?2:3);
  return pads
 }
 if(current===GREAT_OCEAN){
  for(const s of coastBoosts){
   pad(s,-3.6,2);pad(opposite(s+coastOffset),-3.6,2)
  }
  pad(2978);pad(6030);
  return pads
 }
 if(capitals[current]){
  for(let s=128,i=0;s<length-55;s+=213,i++)if(junctions(current).every(j=>Math.abs(j.s-s)>38))pad(s,i%3===1?(i%2?3.2:-3.2):0,i%3===1?2:3);
  return pads
 }
 const trip=expeditions[current];
 if(trip){
  for(let s=80,i=0;s<7950;s+=i%3===1?176:232,i++){
   if(trip.region==='red'&&nearRail(s)!==undefined)continue;
   if(trip.region==='west'&&strand(s))continue;
   const x=trip.journey?(i%3===1?(i%2?3:-3):0):-3.5;
   pad(s,x,x?2:3);
   if(!trip.journey)pad(returnPad(s,trip.region),-3.5,2)
  }
  if(!trip.journey){pad(HALF+83);pad(ROUND-80)}
  return pads
 }
 if(!journeys[current])return;
 if(current===NULLARBOR){
  for(const p of pumps)pad(p.s+47,pitLane,2)
 }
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
 if(!twoWay(current))return false;
 const mirror=meetingAt(current,a.s);
 return mirror!==null&&meetingAt(current,b.s)!==null&&Math.abs(mirror-b.s)<reach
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
