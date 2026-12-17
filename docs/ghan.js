// Stations are measured south from Darwin. Each portal pair is a separate
// short scenic section of the railway. Every client and kart sees the same
// timetable, including on the northbound half of the circuit.
export const railSections=[
 {start:185,end:915,crossings:[608],velocity:35,gap:635,first:123},
 {start:1570,end:3590,crossings:[1850,2290,2980],velocity:-41,gap:664,first:3480},
 {start:5160,end:7410,crossings:[5460,6100,6590,7190],velocity:37,gap:783,first:5760}
];
export const coaches=7,carLength=15,trainLength=coaches*carLength;
export const stationOnRail=s=>s>=8320?16320-s:s;

// Long easements into the diagonal let the cars of the train follow the
// curves, while the centre of each crossing stays almost straight.
export function railX(section,s){
 let side=-13;
 for(const at of section.crossings){
  const u=(s-at)/33;
  if(u<=-1)break;
  if(u<1)return side*(u*u-3)*u*.5;
  side=-side
 }
 return side
}
// Signed position of the nearest nose relative to the query point.
// A positive value means the locomotive has passed that point.
export function trainPast(section,s,time){
 const {first,velocity,gap}=section;
 const d=(first-s)*Math.sign(velocity)+Math.abs(velocity)*time;
 return d-gap*Math.round(d/gap)
}
export function flashing(section,s,time){
 const d=trainPast(section,s,time);
 return d>-(2.38*Math.abs(section.velocity)+19)&&d<trainLength+20
}
export function ghanWarning(q){
 const s=stationOnRail(q.s),dir=q.s>=8320?-1:1,t=q.railTime||0;
 if(q.railHit>t)return 'Train! Regain control';
 for(const section of railSections)for(const at of section.crossings){
  const ahead=(at-s)*dir;
  if(ahead< -18||ahead>164)continue;
  const d=trainPast(section,at,t+Math.max(0,ahead)/Math.max(12,q.speed));
  if(d> -13&&d<trainLength+13)return q.level?'Train ahead! Brake':'Train ahead!';
  return flashing(section,at,t)?'Train crossing':'Level crossing'
 }
 return ''
}
export function ghanStep(q,dt,time,level){
 const s=stationOnRail(q.s),dir=q.s>=8320?-1:1;
 for(const section of railSections){
  if(s<section.start||s>section.end)continue;
  const offset=q.x-dir*railX(section,s);
  if(Math.abs(offset)>3.54)return null;
  const nose=trainPast(section,s,time);
  if(nose< -1.52||nose>trainLength+1.52)return null;
  // A hit deflects the kart along the near side of the train. Below the
  // crossing speed it skids while the remaining coaches pass. The impact
  // itself can fire only once per passage, even at a standstill.
  let result=null;
  if(!(q.railClear>time)){
   q.railClear=time+(trainLength+12)/Math.abs(section.velocity)+.9;
   q.railHit=time+.85;
   q.railSide=offset<0?-1:1;
   q.boost=q.charge=0;
   q.speed*=level===0?.55:.4;
   q.shock=.35;q.bounce=.29;q.hit=.37;q.jolt=q.railSide;
   q.side=7.7*q.railSide;q.yaw=.27*q.railSide;
   result='train'
  }
  // Stay outside the coaches while travelling beside them. The tail frees
  // the kart automatically. There is no lap or checkpoint teleport.
  const side=q.railSide,dist=offset*side;
  if(dist>0&&dist<3.48){
   q.x=Math.max(-6.42,Math.min(6.42,q.x+side*(3.48-dist)));
   if(side*q.side<0)q.side=0;
   if(q.speed>0)q.speed=Math.min(q.speed,Math.max(0,5.55-Math.abs(q.x))*2.25);
   // If the locomotive arrives head-on near the verge, there may not
   // be space for a lateral deflection alone. Nudge the kart back down
   // the diagonal rather than letting the nose clip through it.
   const shortage=3.46-side*(q.x-dir*railX(section,s));
   if(shortage>.001){
    const slope=side*(railX(section,s+.5)-railX(section,s-.5));
    if(slope>.1){
     const shove=Math.min(21*dt,shortage/slope);
     q.s-=shove;q.dist-=shove
    }
   }
  }
  return result
 }
 return null
}
