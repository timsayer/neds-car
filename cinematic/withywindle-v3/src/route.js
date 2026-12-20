// A short open stage on the game's native spline. Positive offset is the driver's right.
import * as T from 'three';
import {ringsCurves,RINGS} from '@legacy/rings.js';
import {courses} from '@legacy/courses.js';
import {chooseTrack,frame} from '@legacy/track.js';
export const SCALE=2.05, WIDTH=7.55;
const V=(...args)=>new T.Vector3(...args),mix=T.MathUtils.lerp;
export function blend(a,b,x){const f=T.MathUtils.clamp((x-a)/(b-a),0,1);return f*f*(3-2*f)}
const path=[[-34,2.85,-15.7],[-25,1.82,-13.65],[-15,.85,-12.9],[-6,.61,-12.25],[0,.66,-12.25]];
for(let i=1;i<=11;i++){
 const t=i/11,a=t*2.99;
 path.push([12.25*Math.sin(a),.66+.52*Math.sin(t*2.56),-12.25*Math.cos(a)])
}
path.push([-5,.54,12.83],[-10,.13,12.63],[-13,-.15,12.25],[-16,-.12,12.26],[-21,.72,13.69],[-27,1.99,16.6],[-32,3.41,18.57]);
const finish=path.length-1;
path.push([-42,4.2,20],[-62,3.8,9],[-65,3,-15],[-52,3.4,-22],[-43,3.35,-18.4]);
const cv=ringsCurves[RINGS];
cv.points=path.map(p=>V(...p).multiplyScalar(SCALE));cv.closed=true;cv.curveType='centripetal';
cv.arcLengthDivisions=27000;cv.updateArcLengths();courses[RINGS].banks=0;chooseTrack(RINGS);
const lengths=cv.getLengths(27000);
const mark=i=>{let j=i/path.length*27000,k=Math.floor(j);return mix(lengths[k],lengths[k+1],j-k)};
export const END=mark(finish),TURN=mark(4),GATE=mark(16)-1,FORD=(mark(18)+mark(19))*.5;
export function at(s,x=0){const f=frame(s);return f.at(x*SCALE,0).multiplyScalar(1/SCALE)}
export const road=[],river=[];
for(let s=-19;s<END+23;s+=1.05)road.push({s,p:at(s),d:frame(s).dir});
const brook=new T.CatmullRomCurve3([[-75,-23],[-32,-20.75],[-16,-19.6],[-3,-19.1],[12,-19.4],[20,-10],[20.7,1],[18,14],[11,19],[-2,20.6],[-10,18.6],[-14.5,12.25],[-14.5,6.3],[-18,2.3],[-28,2],[-65,-2]].map(([x,z])=>V(x,0,z)));
for(let i=0;i<=330;i++){
 const p=brook.getPointAt(i/330),d=brook.getTangentAt(i/330);
 const w=2.48+.47*Math.sin(i*.19)+Math.exp(-((p.x+16)**2+(p.z-4)**2)/22);
 river.push({p,d,w})
}
function nearest(x,z,list){
 let min=Infinity,k;
 for(let i=0;i<list.length;i++){const a=list[i],dx=x-a.p.x,dz=z-a.p.z,ds=dx*dx+dz*dz;if(ds<min){min=ds;k=a}}
 return {a:k,dist:Math.sqrt(min)}
}
export const roadDist=(x,z)=>nearest(x,z,road).dist;
export function bank(x,z){const {dist,a}=nearest(x,z,river);return dist-a.w}
export function terrain(x,z){
 const {a,dist}=nearest(x,z,road);
 const relief=.68*Math.sin(.19*x-.13*z)+.87*Math.sin(.15*z+.11*x)+.22*Math.cos(.53*z-.21*x);
 let y=.92+relief+blend(28,76,Math.hypot(x,z))*(8+5*Math.sin(.103*x+.4)*Math.cos(.09*z));
 y+=3.2*blend(19,40,-x)*blend(3,16,z);
 const centre=Math.hypot(x*.86,z);
 y=mix(1.33+.06*Math.sin(x*.74+z*.9),y,blend(6.65,11.4,centre));
 const laneY=a.p.y+a.d.y*((x-a.p.x)*a.d.x+(z-a.p.z)*a.d.z)/(1-a.d.y*a.d.y)-.105;
 const b=bank(x,z);
 y=mix(y,laneY,1-blend(4.14,x< -19?11:6.3,dist));
 return mix(-.83,y,blend(-.78,x< -22?4.2:1.7,b))
}
export function speedLimit(s,m){
 const top=[26,27,25.5][m],corner=[10.7,10.94,10.78][m];
 return mix(top,corner,blend(TURN-22,TURN+1,s)*(1-blend(GATE-11,GATE+15,s)))
}
