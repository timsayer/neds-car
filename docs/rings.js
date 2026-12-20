import {CatmullRomCurve3,Vector3} from './three.js';

export const RINGS=49,RINGS_JOURNEY=50;
export const ringsFormat=id=>id===RINGS||id===RINGS_JOURNEY;
const outbound=[
 [0,0,0],[0,180,0],[-90,410,6],[-40,680,13],[210,900,22],
 [270,1160,31],[70,1420,49],[140,1690,77],[430,1840,104],
 [730,1750,124],[1040,1850,155],[1220,2120,169],[1530,2230,146],
 [1850,2110,105],[2030,1850,72],[1900,1570,55],[2080,1320,62],
 [2090,1080,82],[1830,870,96],[1550,910,112],[1330,740,135],
 [1400,480,161],[1540,230,186],[1510,30,205]
];
const homeward=[
 [1400,-210,178],[1180,-380,127],[900,-365,77],[680,-495,36],
 [420,-544,12],[185,-412,2],[30,-220,0],[0,-105,0]
];
const curve=(coords,closed)=>{
 const line=new CatmullRomCurve3(coords.map(([x,n,h])=>new Vector3(x,h,-n)),closed);
 line.arcLengthDivisions=8192;
 return line
};
export const ringsCurves={
 [RINGS]:curve([...outbound,...homeward],true),
 [RINGS_JOURNEY]:curve(outbound,false)
};

const places=[
 ['The Shire',0,'shire'],
 ['The Old Forest',.105,'forest'],
 ['Rivendell',.218,'valley'],
 ['The Mines of Moria',.318,'mine'],
 ['Rohan',.438,'plains'],
 ['Minas Tirith',.551,'city'],
 ['The Black Gate',.670,'gate'],
 ['The Plains of Mordor',.784,'ash'],
 ['Mount Doom',.896,'doom']
];
const title='Lord of the Rings';
const distance=id=>ringsCurves[id].getLength();
const outboundLength=distance(RINGS_JOURNEY);
function route(id,journey){
 const length=distance(id);
 const stops=places.map(([name,u,realm])=>({name,realm,s:u*outboundLength}));
 if(!journey)stops.push({name:'The road home',realm:'return',s:outboundLength+95});
 stops.push({name:journey?'Mount Doom finish':'The Shire finish',s:length+14});
 return {id,name:title,slug:journey?'lord-of-the-rings-one-way':'lord-of-the-rings',journey,
  length,banks:9,stops,feature:journey?'One way · The Shire to Mount Doom':'Loop · The Shire, Mount Doom and back'}
}
export const ringsRoutes={
 [RINGS]:route(RINGS,false),
 [RINGS_JOURNEY]:route(RINGS_JOURNEY,true)
};
export function ringsStops(id){return ringsRoutes[id].stops.slice(0,-1)}
