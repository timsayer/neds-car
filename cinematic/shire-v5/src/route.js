// Trial 05: the visible one-way story road is an excerpt of the native game loop.
// At the final gate the run ends before the invisible return section; native
// drive/frame/pose remain unchanged. The rendered road uses the actual frames.
import * as T from 'three';
import {ringsCurves,RINGS} from '@legacy/rings.js';
import {courses} from '@legacy/courses.js';
import {chooseTrack,frame,length} from '@legacy/track.js';
export const SCALE=2.05, WIDTH=7.55;
const V=(x,y,z)=>new T.Vector3(x,y,z),clamp=T.MathUtils.clamp;
export const riverX=z=>111+4.6*Math.sin(z*.032)+2.6*Math.sin(z*.013);
export const riverDistance=(x,z)=>Math.abs(x-riverX(z));
function smooth(a,b,x){let t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
const hills=[[-81,-40,16,32],[-6,-67,15,35],[55,-55,19,35],[-78,68,13,40],[47,118,16,44],[155,98,17,38],[181,-35,22,36],[265,-63,26,44],[307,100,25,49],[320,-12,19,30]];
export const pondDistance=(x,z)=>Math.hypot((x+6.8)/11.8,(z-1.7)/9.2);
export const blend=smooth;
export const hillocks=[];
export function easternGround(x,z){
 const r=Math.hypot(x-449,(z-31)*1.04);
 const wild=.69*Math.sin(x*.14+z*.08)+.58*Math.cos(z*.22-x*.062)+.4*Math.sin((x+z)*.3);
 const hill=31*Math.exp(-r*r/1320)+5.8*Math.exp(-r*r/4200);
 const crags=4.9+2.85*Math.sin(x*.112)+2.1*Math.sin(z*.165+x*.02);
 const valley=smooth(630,702,x)*(8+Math.min(33,Math.abs(z-52)*.49)+4*Math.cos(x*.13));
 let y=-.68+.36*wild+hill+smooth(477,540,x)*(crags+.79*wild)+valley;
 const cut=1-smooth(8,19,Math.abs(x-531));y=T.MathUtils.lerp(y,-4.1,cut);
 y=T.MathUtils.lerp(y,-1.46,1-smooth(9,20,Math.abs(x-642)));
 return T.MathUtils.lerp(1.8,y,smooth(305,339,x))
}
export function rawGround(x,z){
 if(x>305)return easternGround(x,z);
 let g=.72*Math.sin(x*.047)+.48*Math.cos(z*.067)+.28*Math.sin((x+z)*.097)+hills.reduce((a,[cx,cz,h,w])=>a+h*Math.exp(-((x-cx)**2+(z-cz)**2)/(w*w)),0);
 // The ridge climbs towards Bag End then drops to a cut mill pond.
 const hill=Math.exp(-((x+35)**2/390+(z+8)**2/360));
 const mill=pondDistance(x,z);
 g+=hill*3.7;
 g=T.MathUtils.lerp(-1.45,g,smooth(.78,1.35,mill));
 if(x>250&&z>48)g=T.MathUtils.lerp(g,1.7,smooth(250,265,x)*smooth(48,67,z));
 const town=smooth(190,216,x)*(1-smooth(68,108,Math.abs(z-25)));g=T.MathUtils.lerp(g,1.7+.42*Math.sin(x*.031)+.31*Math.cos(z*.049),town*.96);
 g=T.MathUtils.lerp(g,1.8,smooth(243,262,x)*smooth(51,67,z));
 const rd=riverDistance(x,z),bank=smooth(8,17,rd);
 return T.MathUtils.lerp(-3.15,g,bank);
}
function centreHeight(x,z){
 const rd=riverDistance(x,z);
 // Raised bridge deck transitions into the bank on both approaches.
 const normal=rawGround(x,z)+.18;
 return T.MathUtils.lerp(2.0,normal,smooth(11,26,rd));
}
// Third coordinate is the designed elevation of the eastern road.
export const controls=[
 [-69,42],[-55,12],[-47,-4],[-30,-10],[-15,-18],[1,-17],[11,-4],[9,11],[-5,18],[-17,29],
 [-18,47],[-16,66],[3,71],[18,54],[37,47],[59,58],
 [76,55],[89,61],[103,64],[119,64],[137,55],[152,39],[170,24],[190,7],
 [204,-9],[225,-15],[247,-5],[258,14],[244,32],[226,46],[231,65],[248,74],[270,74],[292,74],
 // rear gate and Midgewater causeway
 [308,74,1.98],[322,64,1.31],[341,58,.83],[362,65,.72],[383,54,1.15],
 // rising spiral, summit and ruined watchtower
 [398,35,4],[408,12,9],[433,0,16],[459,6,23.5],[465,26,30.2],[451,38,34],[435,39,32.3],
 [428,52,25.4],[447,68,18],[478,61,12],[499,48,7.8],
 // Last Bridge, Trollshaws and the pursuit
 [515,40,6.35],[531,40,7],[548,40,6.1],[567,29,6.4],[573,11,8.1],[592,3,7.5],
 [607,18,5.3],[619,34,3.4],[632,37,.24],[646,37,.14],[659,37,2.4],
 // ascent into the valley, crossing behind the falls and onto the terrace
 [677,47,7.7],[696,60,13],[714,56,16],[725,39,18.4],[744,35,20.6],[765,42,21.6],
 // Off-stage return supports the closed-curve native kart engine.
 [787,49,21.9],[820,132],[262,182],[-91,141],[-79,64]
];
const curve=ringsCurves[RINGS];
curve.points=controls.map(([x,z,y])=>V(x,y??centreHeight(x,z),z).multiplyScalar(SCALE));
curve.closed=true;curve.curveType='centripetal';curve.arcLengthDivisions=24000;curve.updateArcLengths();
courses[RINGS].banks=0;
chooseTrack(RINGS);
const arc=curve.getLengths(24000);
export const mark=i=>{const u=i/controls.length*24000,j=Math.floor(u);return T.MathUtils.lerp(arc[j],arc[j+1]??arc[j],u-j)};
export const END=mark(66), P0=mark(10),P1=mark(15),DRAGON=mark(12)+7,WOODS=mark(16),HIDE=mark(17),RIVER0=mark(18)-11,RIVER1=mark(20)-6,BREE=mark(26)+23,INN=mark(32);
export const EXIT=mark(34),MARSH=mark(36),CLIMB=mark(38),TOP=mark(44),BRIDGE=mark(51),TROLLS=mark(54),FORD=mark(59),VALLEY=mark(61),FALLS=mark(63),HOST=P0+60;
export const GATES=[INN-6.9,INN+62.7];
export function gateOpen(s,i){const u=GATES[i]-s;return smooth(-29,-8,-u)}
export function surface(s){
 if(s>=P0-5&&s<P1+4)return 'grass';
 if(s>=BREE&&s<EXIT-2)return 'cobbles';
 if(s>=EXIT+25&&s<CLIMB-6)return 'timber';
 if(s>=CLIMB+40&&s<BRIDGE+36)return 'slate';
 if(s>=FORD-23&&s<FORD+19)return 'ford';
 if(s>VALLEY-5)return 'marble';
 return 'dirt'
}
export const toT=s=>s/END, fromT=t=>t*END, routeLength=END/SCALE;
export const roadSamples=[];
const grid=new Map(),CELL=14;
for(let s=-12;s<=END+16;s+=2.5){
 const f=frame(s),p=f.pos.clone().multiplyScalar(1/SCALE),sample={s,p,f};roadSamples.push(sample);
 const key=Math.floor(p.x/CELL)+','+Math.floor(p.z/CELL);if(!grid.has(key))grid.set(key,[]);grid.get(key).push(sample)
}
function nearest(x,z){
 const i=Math.floor(x/CELL),j=Math.floor(z/CELL);let best=Infinity,hit=null;
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const sample of grid.get((i+a)+','+(j+b))??[]){
  const d=(sample.p.x-x)**2+(sample.p.z-z)**2;if(d<best){best=d;hit=sample}
 }
 return {d:Math.sqrt(best),hit}
}
export function roadDist(x,z){return nearest(x,z).d}
export function groundHeight(x,z){
 let raw=rawGround(x,z);
 const {hit,d}=nearest(x,z);
 // Each round-door frontage has a sloping bank above its lintel and a
 // much wider mass of soil extending up, round and behind the house.
 if(x<55&&z<53&&d>3.8)for(const h of hillocks){
  const dx=x-h.p.x,dz=z-h.p.z;
  const u=(dx*h.c-dz*h.s)/h.w,depth=h.lip-(dx*h.s+dz*h.c);
  if(Math.abs(u)>2.4||depth< -4||depth>21)continue;
  const shoulder=smooth(.77,1.28,Math.abs(u));
  const merge=smooth(-.44-shoulder*3,.78-shoulder*2,depth);
  const t=1-smooth(.09,1,Math.hypot(u*.55,(depth-2.22)/17));
  const y=h.p.y+(h.h+1.35)*Math.max(0,t)+.18*Math.sin(dx*.48+dz*.7);
  raw=T.MathUtils.lerp(raw,Math.max(raw,y),merge*t*(1-smooth(1.05,1.85,Math.abs(u))));
 }
 if(!hit||d>14||riverDistance(x,z)<9.3||Math.abs(x-531)<12.6||Math.abs(x-642)<10||x>331&&x<377)return raw;
 const {f,p}=hit,dx=x-p.x,dz=z-p.z;
 const y=p.y+(f.dir.y*(dx*f.dir.x+dz*f.dir.z))/(f.dir.x*f.dir.x+f.dir.z*f.dir.z)-.17;
 const edge=WIDTH/2+(x>305?1.03:.57);
 const w=1-smooth(edge,x>305?13.8:7.2,d);
 return T.MathUtils.lerp(raw,y,w)
}
export function atS(s,offset=0,road=false){
 const f=frame(clamp(s,-11,END+15));
 const p=f.at(-offset*SCALE,0).multiplyScalar(1/SCALE);
 if(!road&&Math.abs(offset)>WIDTH/2+.1)p.y=groundHeight(p.x,p.z);
 return {p,d:f.dir.clone(),f,s}
}
export function course(t,offset=0){return atS(clamp(t,0,1)*END,offset)}
export const station=i=>mark(i);
export function speedLimit(s,level){
 const base=[28,34,41][level];
 const zone=(start,end,speed,ramp=24)=>T.MathUtils.lerp(base,speed,smooth(start-ramp,start,s)*(1-smooth(end,end+ramp,s)));
 let cap=Math.min(base,zone(-4,77,15.5,27),zone(P0,P1,11.8),zone(HOST-35,HOST-8,8.45,9),
  zone(WOODS-4,RIVER1+9,20.5),zone(BREE,INN-39,20.3),zone(INN-32,EXIT-4,11.6,21),
  zone(INN-18,INN-6,6.6,13),zone(INN+49,INN+63,7.2,13));
 if(s>EXIT)cap=Math.min(cap,zone(EXIT+25,CLIMB-9,23),zone(CLIMB,TOP-43,24),
  zone(TOP-31,TOP+35,15.3),zone(TROLLS-32,TROLLS+63,18.8),zone(FORD-68,FORD+33,21),
  zone(VALLEY-7,END+20,20.5));
 return cap
}
