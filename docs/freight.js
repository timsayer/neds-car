// Slow westbound road trains share the player's road. Every kart sees the
// same timetable, including split-field races hosted by the Worker.
import {journeys,NULLARBOR} from './journeys.js';

export const truckLane=-2.23,truckLength=52;
const speed=16.5;
export const roadTraffic=[.049,.178,.278,.401,.541,.677].map((u,i)=>({
 start:journeys[NULLARBOR].length*u,load:i%3
}));
export const truckNose=(truck,time)=>truck.start+speed*time;
export const truckGap=(truck,q)=>truckNose(truck,q.railTime)-q.s-truckLength;
export function trafficAhead(q,range=130){
 for(const truck of roadTraffic){
  const d=truckGap(truck,q);
  if(d< -truckLength-7)continue;
  return d<=range&&q.s+d<journeys[NULLARBOR].length-12?truck:null
 }
}
export function truckStep(q){
 // Resolve the first impact once, then keep the kart outside the sides
 // until it clears the cab. Leaving the vehicle behind permits another hit.
 if(q.truckTouch){
  const gap=truckGap(q.truckTouch,q);
  if(gap>12||gap< -truckLength-10)q.truckTouch=null
 }
 const truck=trafficAhead(q,1.48);
 if(!truck||truckGap(truck,q)< -truckLength-1.48)return;
 const dx=q.x-truckLane,reach=2.56;
 if(Math.abs(dx)>=reach)return;
 const side=dx<0?-1:1;
 q.x=truckLane+side*reach;
 if(side*q.side<0)q.side=0;
 if(truck===q.truckTouch)return;
 q.truckTouch=truck;
 q.speed*=.52;q.boost=0;q.drag=1.03;
 q.shock=.38;q.hit=.37;q.jolt=side;q.bounce=.28;q.side=side*6;q.yaw=side*.22;
 return 'truck'
}
