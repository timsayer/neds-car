import {RINGS_JOURNEY,ringsRoutes,ringsCurves} from './rings.js';
import {WILD,atlantic,coastSamples} from './northern.js';
import {pacificRoutes} from './pacificroutes.js';
import {andesRoutes} from './andesroutes.js';
import {minePath} from './kimberley.js';
// Compressed point-to-point stages. Each leg is measured in metres of road.
// No line from the finish back to the start is added to the racing surface.
import {sprintRoutes} from './expeditions.js';
import {westStops} from './weststops.js';
import {europeStops} from './europestops.js';
import {caravanStops} from './caravanstops.js';
import {arcticStops} from './arcticstops.js';
export const ROUTE66=13,ARCTIC=14,VENICE_DOLOMITES=15,LANDS_END=16,NULLARBOR=17,SILK_ROAD=18,CAPE_CAIRO=22;
const stages={...westStops,...europeStops,...caravanStops,...arcticStops};
function route(id,name,slug,feature,length,heights,turns,locations=stages[id]){
 // Shorter stages need shallower grades so the next bend remains visible.
 const relief=id>=39||id===VENICE_DOLOMITES?.80:id===NULLARBOR?.86:id===ARCTIC||id===ROUTE66?.68:.50;
 const stops=locations.map(([u,name,biome,border,fuel],i)=>({
  u,s:14+u*length,name,biome,border,fuel:!!fuel,height:(heights[i]||0)*relief,heading:turns[i]||0
 }));
 return {id,name,slug,feature,length,journey:true,banks:9,stops,pumps:stops.filter(p=>p.fuel)}
}
export const journeys={
 ...sprintRoutes,
 [RINGS_JOURNEY]:ringsRoutes[RINGS_JOURNEY],
 [WILD]:atlantic,
 ...Object.fromEntries([...pacificRoutes,...andesRoutes].map(args=>[args[0],route(...args)])),
 [ROUTE66]:route(13,'Route 66','route-66','Chicago to Santa Monica • 8 states • 5 min',12500,
 [0,4,17,11,0,54,31,43,24,9,4,30,46,68,96,139,100,86,154,69,10,61,3,0],
 [0,22,6,28,9,-30,-10,24,32,12,36,2,-17,8,48,6,-23,14,49,-18,-34,21,-6,0]),
 [ARCTIC]:route(14,'Arctic Ice Road','arctic','Whitehorse to Tuktoyaktuk • Ice and aurora • 5 min',12000,
 [0,0,37,20,21,34,103,162,48,105,117,179,114,23,24,17,15,1,1],
 [0,-25,-9,42,18,-38,14,-42,-24,9,47,-35,13,-22,21,2,-27,14,0]),
 [VENICE_DOLOMITES]:route(15,'Venice to the Dolomites','venice','Venezia to Passo Giau • Alpine hairpins • 5 min',11700,
 [0,0,12,50,86,68,133,160,195,262,220,294,328,420,522,617],
 [0,16,-24,12,-43,-4,27,-36,32,-27,38,-30,22,-55,38,0]),
 [LANDS_END]:route(16,"Land’s End to John o’ Groats",'lands-end','Cornwall to the Highlands • Lochs and castles • 4 min',10700,
 [0,5,76,112,16,7,32,43,6,21,28,7,21,4,74,155,12,4,33,16],
 [0,-21,25,51,-7,24,8,-23,-40,27,5,-36,13,28,-30,34,-26,31,4,0]),
 [NULLARBOR]:route(17,'Nullarbor Run','nullarbor','Ceduna to Norseman • Pull left under canopy • 5 min',11300,
 [0,11,26,10,4,19,26,23,10,6,47,54,48,46,46,81,51],
 [0,10,6,-17,4,12,-1,24,3,-16,5,-3,0,0,0,27,0]),
 [SILK_ROAD]:route(18,'Silk Road','silk-road','Istanbul to Xi’an • 6 countries • 5 min',12900,
 [0,63,127,103,201,88,154,67,41,14,28,76,54,97,113,240,116,94,45,31,85,37,110,48],
 [0,35,-4,-33,39,-19,17,53,5,-13,16,31,-13,29,-48,12,-29,24,52,34,-17,22,-31,0]),
 [CAPE_CAIRO]:route(22,'Cape Town to Cairo','cape-to-cairo','Table Mountain to the Nile • 9 countries • 5–6 min',13800,
 [0,65,86,61,9,19,16,33,55,85,144,44,58,179,79,176,51,46,158,181,22,12,7,3,6,3,1],
 [0,35,8,-25,12,41,-8,-13,24,6,-38,24,2,43,13,-19,12,-32,35,-27,0,33,15,-31,18,-8,0])
};
export const journeyList=Object.values(journeys).filter(r=>!sprintRoutes[r.id]&&r.id!==RINGS_JOURNEY);
export function district(data,s){
 const i=data.stops.findIndex(stop=>s<stop.s);
 if(i<0)return data.stops.at(-1);
 if(!i)return data.stops[0];
 const a=data.stops[i-1],b=data.stops[i];
 return s<(a.s+b.s)*.5?a:b
}
const smooth=x=>x<0?0:x>1?1:x*x*(3-2*x);
// Interpolate compass bearings, not points on a loop. Anchor each town on
// level tarmac. Integrate every 2 m so a metre of race distance is a metre
// of centre line even through the climbing switchbacks.
export function journeySamples(data,count,T){
 if(data.id===RINGS_JOURNEY)return Array.from({length:count+1},(_,i)=>ringsCurves[data.id].getPointAt(i/count));
 if(data.id===WILD)return coastSamples(data,count,T);
 const ds=data.length/count,out=[new T.Vector3()],{stops,id}=data;
 let k=0;
 for(let i=1;i<=count;i++){
  const s=(i-.5)*ds;
  while(k+2<stops.length&&s>stops[k+1].s)k++;
  const a=stops[k],b=stops[k+1],span=b.s-a.s,steep=id===VENICE_DOLOMITES&&k>=6;
  const wild=steep||['alpine','highland','canyon'].includes(a.biome);
  const t=Math.min(1,Math.max(0,(s-a.s-85)/(span-170)));
  const dir=k%2?-1:1;
  const turn=steep?79:wild?59:a.biome==='city'?17:id===NULLARBOR?7:22+12*Math.cos(k*5+id);
  // A run of linked bends alternates with straights, with a deliberately
  // unbroken stretch between Caiguna and Balladonia.
  const straight=id===41&&k===11||id===NULLARBOR&&s>=stops[12].s&&s<=stops[14].s;
  const wave=straight?0:steep?Math.tanh(1.45*Math.sin(4*Math.PI*t))*.97:Math.sin(Math.PI*(k%3===0?4:2)*t);
  const h=(a.heading+(b.heading-a.heading)*smooth(t)+dir*turn*wave*Math.min(1,Math.sin(Math.PI*t)*2.2))*Math.PI/180;
  const from=out.at(-1),y=a.height+(b.height-a.height)*smooth(t)+(straight||a.biome==='ice'||a.biome==='coast'?0:Math.sin(t*Math.PI*2)**2*(wild?8:id===NULLARBOR?1:3));
  const mine=id===CAPE_CAIRO&&minePath(s,stops);
  const rise=mine?mine.y:y;
  let heading=mine?mine.h:h;
  // The Chain of Rocks Bridge has a dogleg in the middle of the river.
  if(id===ROUTE66){
   const d=s-stops[4].s;
   if(Math.abs(d)<85){
    const angle=9*(1-smooth((d+85)/31))+30*smooth((d+10)/20)-21*smooth((d-54)/31);
    heading=angle*Math.PI/180
   }
  }
  const step=Math.sqrt(Math.max(0,ds*ds-(rise-from.y)**2));
  out.push(new T.Vector3(from.x+Math.sin(heading)*step,rise,from.z-Math.cos(heading)*step))
 }
 return out
}
