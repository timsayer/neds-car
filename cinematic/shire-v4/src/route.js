// Trial 04: the visible one-way story road is an excerpt of the native game loop.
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
export function rawGround(x,z){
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
// The outside village circuit returns alongside its start. The inner festival
// lane then curls past the oak and winds east. The final leg crosses Bree.
export const controls=[
 [-56,30],[-55,12],[-47,-4],[-30,-10],[-15,-18],[1,-17],[11,-4],[9,11],[-5,18],[-17,29],
 [-18,47],[-16,66],[3,71],[18,54],[37,47],[59,58],
 [76,55],[89,61],[103,64],[119,64],[137,55],[152,39],[170,24],[190,7],
 [204,-9],[225,-15],[247,-5],[258,14],[244,32],[226,46],[231,65],[248,74],[270,74],[292,74],
 // Off-stage return supports the closed-curve native kart engine.
 [318,74],[332,120],[200,154],[-63,127],[-57,56]
];
const curve=ringsCurves[RINGS];
curve.points=controls.map(([x,z])=>V(x,centreHeight(x,z),z).multiplyScalar(SCALE));
curve.closed=true;curve.curveType='centripetal';curve.arcLengthDivisions=24000;curve.updateArcLengths();
courses[RINGS].banks=0;
chooseTrack(RINGS);
const arc=curve.getLengths(24000);
export const mark=i=>{const u=i/controls.length*24000,j=Math.floor(u);return T.MathUtils.lerp(arc[j],arc[j+1]??arc[j],u-j)};
export const END=mark(33), P0=mark(10),P1=mark(15),DRAGON=mark(12)+14,WOODS=mark(16),HIDE=mark(17),RIVER0=mark(18)-11,RIVER1=mark(20)-6,BREE=mark(24),INN=mark(32);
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
 const raw=rawGround(x,z),{hit,d}=nearest(x,z);
 if(!hit||d>8.1||riverDistance(x,z)<9.3)return raw;
 // Terrain stays slightly below the road surface. Use the same frame plane as
 // the actual road and suspension, including longitudinal pitch.
 const {f,p}=hit,dx=x-p.x,dz=z-p.z;
 const y=p.y+(f.dir.y*(dx*f.dir.x+dz*f.dir.z))/(f.dir.x*f.dir.x+f.dir.z*f.dir.z)-.17;
 const w=1-smooth(WIDTH/2+.55,8.1,d);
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
 // Anticipatory speed zones give a genuine 10+ second party experience
 // without locking the steering or removing manual braking.
 const party= smooth(P0-24,P0+6,s)*(1-smooth(P1-8,P1+25,s));
 const forest=smooth(WOODS-25,WOODS+4,s)*(1-smooth(RIVER1,RIVER1+34,s));
 const town=smooth(BREE-25,BREE,s);
 const base=[28,34,41][level];
 return Math.min(base,T.MathUtils.lerp(base,14,smooth(INN-59,INN-33,s)),T.MathUtils.lerp(base,11.8,party),T.MathUtils.lerp(base,20.5,forest),T.MathUtils.lerp(base,19.5,town));
}
