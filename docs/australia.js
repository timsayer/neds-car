// A compressed coast from Aireys Inlet to the Twelve Apostles. Coordinates
// follow the shore north on the game map so the ocean stays on the left.
export const GREAT_OCEAN=12;
export const greatOceanPath=[
 [0,0,0],[0,48,0],[-4,100,3],[-37,164,9],[-55,222,11],[-38,266,9],
 [17,316,6],[22,369,4],[-3,419,10],[-48,452,14],[-52,484,13],
 [-3,555,3],[9,607,1],[2,680,4],[-38,724,13],[-109,764,25],
 [-126,812,33],[-105,855,35],[-39,897,26],[-24,936,22],[-61,980,20],
 [-78,1024,22],[-45,1064,24],[12,1097,30],[31,1148,32],[35,1223,29],
 [10,1270,23],[-54,1306,15],[-66,1343,13],[-38,1404,7],[19,1448,3],
 [32,1512,3],[7,1571,4],[-49,1615,7],[-59,1661,15],[-7,1720,26],
 [74,1753,41],[90,1792,48],[62,1846,56],[71,1896,55],[116,1941,51],
 [112,1989,48],[59,2037,45],[7,2056,39],[-45,2100,33],[-58,2165,28],
 [-24,2223,28],[-12,2262,31],[-37,2304,32],[-80,2328,31],[-99,2389,29],
 [-99,2452,29]
];
export const greatOcean={name:'Great Ocean Road',feature:'Ocean cliffs • glass bridge • two-way traffic • Twelve Apostles',
 path:greatOceanPath,length:6144,banks:6.8,theme:'greatOcean',glass:[1266,1324],checkpoint:2912};

// Both lanes share one strip of tarmac. Measure the return pads from
// Aireys Inlet too, so the road markings can leave both sets clear.
export const coastBoosts=[65,228,407,553,706,907,1102,1198,1405,1582,1751,1911,2014,2197,2418,2620];
export const coastOffset=48;
export function opposite(s){
 return s>=0&&s<=2752||s>=3072&&s<=5824?5824-s:null
}
// Travel out and back on exactly the same samples. This ensures that positions,
// tangents and lane offsets stay consistent through even the sharpest bends.
export function coastSamples(count,T){
 const step=greatOcean.length/count;
 const sample=(points,metres)=>{
  const c=new T.CatmullRomCurve3(points.map(([x,n,h=0])=>new T.Vector3(x,h,-n)),false);
  c.arcLengthDivisions=2048;
  const scale=metres/c.getLength();
  return Array.from({length:metres/step+1},(_,i)=>c.getPointAt(i*step/metres).multiplyScalar(scale))
 };
 const out=sample(greatOceanPath,2752);
 const turn=sample([[0,0],[0,6],[0,13],[-8,34],[-32,58],[-43,84],[-34,110],[-18,123],
  [0,126],[18,123],[34,110],[43,84],[32,58],[8,34],[0,13],[0,6],[0,0]],320);
 const loop=(anchor,dir)=>turn.slice(0,-1).map(p=>p.clone().multiplyScalar(dir).add(anchor));
 return [...out.slice(0,-1),...loop(out.at(-1),1),...out.slice(1).reverse(),...loop(out[0],-1)]
}
