// Station distances refer to the same piece of road in both formats.
// The retraced leg uses the same samples, with the lateral axis reversed.
import {GREAT_OCEAN,opposite} from './australia.js';
export const LEG=8000,TURN=320,HALF=LEG+TURN/2,REFLECT=2*LEG+TURN,ROUND=REFLECT+TURN;
const itineraries=[
 {region:'west',name:'Western Australia',slug:'western-australia',from:'Perth',to:'Broome',
  feature:'Rottnest • Geraldton • Shell Beach • Ningaloo',
  towns:[[0,'Perth','Western Australia'],[320,'Fremantle'],[510,'Island Causeway'],[790,'Rottnest Island'],[1300,'Mandurah'],[1540,'Busselton'],[1800,'Margaret River'],[2070,'Cape Leeuwin'],[2400,'Yanchep'],[2640,'The Pinnacles'],[3030,'Geraldton'],[3850,'Hutt Lagoon'],[4100,'Kalbarri'],[4400,'Shark Bay'],[4500,'Shell Beach'],[5080,'Carnarvon'],[5380,'Coral Bay'],[5530,'Ningaloo Reef'],[5800,'Exmouth'],[6140,'Tom Price'],[6460,'Karijini'],[6850,'Port Hedland'],[7290,'Eighty Mile Beach'],[7600,'Cable Beach'],[7900,'Broome']],
  bends:[[0,0],[95,0],[212,28],[341,-6],[480,38],[601,12],[750,-47],[920,-25],[1050,15],[1240,-23],[1360,21],[1510,-17],[1630,-10],[1770,62],[1880,18],[2000,71],[2140,2],[2240,-22],[2370,36],[2490,8],[2640,71],[2770,40],[2900,62],[3030,0],[3250,30],[3480,-34],[3660,0],[3820,32],[3970,-20],[4100,49],[4230,-5],[4340,36],[4490,-18],[4890,-18],[5020,38],[5160,-10],[5280,45],[5400,-16],[5590,-43],[5700,-15],[5840,-54],[5980,17],[6100,62],[6230,2],[6340,31],[6470,-30],[6630,44],[6740,0],[6900,35],[7120,-21],[7280,34],[7430,-28],[7600,33],[7830,0],[8000,0]],
  heights:[[0,0],[400,0],[610,8],[790,0],[1030,0],[1150,4],[1300,0],[1580,0],[1780,14],[1950,31],[2110,12],[2240,28],[2470,0],[2610,8],[2850,8],[3020,0],[3960,0],[4140,18],[4350,2],[4500,-3.43],[4880,-3.43],[5060,0],[5830,0],[6080,29],[6230,19],[6390,38],[6500,23],[6610,32],[6830,0],[8000,0]]},
 {region:'east',name:'East Coast',slug:'east-coast',from:'Melbourne',to:'Port Douglas',feature:'Sydney Harbour • Byron Bay • Gold Coast • Cairns',
  towns:[[0,'Melbourne','Victoria'],[413,'Dividing Range'],[795,'Canberra','ACT'],[1120,'South Coast','New South Wales'],[1250,'Wollongong'],[1440,'Sea Cliff Bridge'],[1850,'Sydney'],[1970,'Harbour Bridge'],[2460,'Newcastle'],[2740,'Port Macquarie'],[3080,'Coffs Harbour'],[3450,'Ballina'],[3760,'Byron Bay'],[4060,'Coolangatta','Queensland'],[4190,'Gold Coast'],[4290,'Surfers Paradise'],[4650,'Brisbane'],[5020,'Sunshine Coast'],[5380,'K’gari'],[5670,'Rockhampton'],[6080,'Airlie Beach'],[6210,'Whitsundays'],[6700,'Townsville'],[7000,'Mission Beach'],[7300,'Cairns'],[7500,'Reef Drive'],[7840,'Port Douglas']],
  bends:[[0,0],[90,0],[260,-36],[410,27],[518,-18],[634,29],[773,-38],[965,5],[1110,-60],[1230,-18],[1350,51],[1460,1],[1570,-42],[1690,15],[1810,-29],[1940,0],[2210,0],[2350,55],[2490,-16],[2620,31],[2730,-19],[2900,51],[3040,13],[3170,60],[3310,-8],[3450,35],[3590,-42],[3740,23],[3850,-35],[4020,46],[4240,1],[4400,-40],[4520,16],[4690,-27],[4850,42],[4990,-23],[5120,36],[5230,-11],[5400,55],[5520,6],[5730,-45],[5930,-10],[6080,64],[6230,23],[6360,75],[6500,11],[6700,-34],[6870,34],[6990,-17],[7110,43],[7220,1],[7330,-39],[7450,14],[7570,-43],[7700,21],[7830,0],[8000,0]],
  heights:[[0,0],[270,0],[481,38],[568,22],[670,40],[810,7],[960,7],[1210,0],[1300,0],[1480,17],[1650,22],[1850,0],[2340,0],[2550,11],[2740,0],[2960,19],[3120,0],[3550,0],[3720,20],[3910,0],[4840,0],[5120,9],[5300,0],[5500,6],[5680,18],[5820,32],[6060,0],[6460,0],[6570,15],[6690,0],[6950,0],[7130,17],[7260,0],[7400,0],[7540,11],[7650,18],[7820,0],[8000,0]]},
 {region:'red',name:'Red Centre',slug:'red-centre',from:'Darwin',to:'Adelaide',feature:'Race the Ghan • Katherine Gorge • Uluṟu • Kata Tjuṯa',
  towns:[[0,'Darwin','Northern Territory'],[530,'Litchfield'],[970,'Katherine'],[1120,'Nitmiluk Gorge'],[1640,'Mataranka'],[2000,'Daly Waters'],[2490,'Tennant Creek'],[2820,'Karlu Karlu'],[3490,'Alice Springs'],[3760,'MacDonnell Ranges'],[4200,'Uluṟu'],[4620,'Kata Tjuṯa'],[4950,'Erldunda'],[5200,'Stuart Highway','South Australia'],[5320,'Marla'],[5730,'Manguri'],[5850,'Coober Pedy'],[6300,'Lake Hart'],[6750,'Flinders Ranges'],[7010,'Port Augusta'],[7450,'Clare Valley'],[7830,'Adelaide']],
  bends:[[0,0],[96,0],[268,50],[440,-13],[730,23],[850,-29],[1010,35],[1140,-16],[1290,39],[1440,-24],[1570,21],[1770,-12],[2160,22],[2390,6],[2590,-46],[2750,23],[2890,-17],[3110,2],[3290,69],[3450,14],[3600,56],[3730,-14],[3840,33],[3990,-24],[4170,-82],[4340,-15],[4460,50],[4620,10],[4750,67],[4930,-12],[5070,42],[5300,-13],[5650,14],[5800,-52],[5980,-10],[6280,-59],[6440,11],[6720,47],[6840,-13],[7030,18],[7300,-8],[7430,-61],[7600,29],[7830,0],[8000,0]],
  heights:[[0,0],[220,0],[446,17],[720,10],[950,0],[1460,0],[1630,9],[1870,7],[2140,22],[2510,13],[2770,31],[3160,26],[3500,11],[3730,35],[3960,6],[4250,9],[4510,4],[4700,12],[4980,5],[5420,14],[5700,23],[5870,23],[6210,2],[6370,2],[6780,27],[7000,0],[7260,12],[7460,15],[7750,0],[8000,0]]}
];
export const expeditions={};
for(const [i,it] of itineraries.entries())for(const journey of [false,true]){
 const id=23+i+(journey?3:0);
 const stops=it.towns.map(([s,name,border])=>({s,name,border}));
 if(!journey){
  stops.push({s:HALF,name:it.to+' turn'});
  for(const [s,name] of it.towns.slice().reverse())stops.push({s:REFLECT-s,name});
 }
 const length=journey?LEG:ROUND;
 stops.push({s:length+14,name:'Finish line'});
 expeditions[id]={...it,stops,id,journey,length,base:23+i,
  name:it.name+(journey?' • One way':' • Loop'),slug:it.slug+(journey?'-one-way':''),
  feature:it.from+' → '+it.to+(journey?'':' → '+it.from)+' · '+it.feature}
}
export const sprintRoutes=Object.fromEntries(Object.entries(expeditions).filter(([,r])=>r.journey));
export const reverseAt=s=>s>=0&&s<=LEG||s>=LEG+TURN&&s<=REFLECT?REFLECT-s:null;
export const twoWay=id=>id===GREAT_OCEAN||!!(expeditions[id]&&!expeditions[id].journey);
export const meetingAt=(id,s)=>id===GREAT_OCEAN?opposite(s):twoWay(id)?reverseAt(s):null;
export const checkpoint=id=>id===GREAT_OCEAN?2912:HALF;
export const outward=s=>s>HALF?REFLECT-s:s;
export const strand=s=>{const d=outward(s);return d>=4500&&d<4880};
export const tideLine=s=>-2.4+1.76*Math.sin(s*.031)+.68*Math.sin(s*.084);
export function sandDrag(s,x){
 const d=outward(s);
 if(d<4500||d>=4880)return 0;
 const delta=(s>HALF?-x:x)-tideLine(d);
 return Math.min(.36,Math.max(0,-delta-.6)*.084+Math.max(0,delta-1.25)*.037)
}
function ordinate(rows,s){
 let i=0;while(i+2<rows.length&&s>rows[i+1][0])i++;
 const [start,a]=rows[i],[end,b]=rows[i+1],u=(s-start)/(end-start);
 return a+(b-a)*(.5-.5*Math.cos(u*Math.PI))
}
export function expeditionSamples(data,T){
 const p=[new T.Vector3()];
 let z=0;
 for(let s=2;s<=LEG;s+=2){
  const x=ordinate(data.bends,s),y=ordinate(data.heights,s),a=p.at(-1);
  z-=Math.sqrt(Math.max(.01,4-(x-a.x)**2-(y-a.y)**2));
  p.push(new T.Vector3(x,y,z))
 }
 if(data.journey)return p;
 const arc=new T.CatmullRomCurve3([[0,0],[0,13],[-9,34],[-32,58],[-43,84],[-34,110],[-18,123],[0,126],[18,123],[34,110],[43,84],[32,58],[9,34],[0,13],[0,0]].map(([x,n])=>new T.Vector3(x,0,-n)));
 const turn=arc.getSpacedPoints(TURN/2).slice(0,-1);
 const bulb=(anchor,k)=>turn.map(v=>v.clone().multiplyScalar(k).add(anchor));
 return [...p.slice(0,-1),...bulb(p.at(-1),1),...p.slice(1).reverse(),...bulb(p[0],-1)]
}
