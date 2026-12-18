// The little parcel railway runs a complete loop beside the final descent.
// The rails, steam engine and every coach share the same arc-length spline.
import {T,V,PI,TAU,group,box,ball,cyl,rod,ring,batch} from './render.js';
import {frame} from './track.js';
import {stamp,ribbonBatch} from './ribbons.js';
import {sign} from './roadsigns.js';
import {present,star} from './santaflight.js';
const navy=0x18284a,red=0xed142b,green=0x037559,gold=0xffbc39,white=0xfff7e6,light=0xffe775;
function railway(root){
 const knots=[];
 for(let s=2690;s>=2090;s-=15)knots.push(frame(s).at(-15,.44));
 const a=frame(2090),b=frame(2690);
 knots.push(a.at(-19,.48).addScaledVector(a.dir,-11),a.at(-30,.48).addScaledVector(a.dir,-15),a.at(-41,.48).addScaledVector(a.dir,-11));
 for(let s=2090;s<=2690;s+=15)knots.push(frame(s).at(-45,.44));
 knots.push(b.at(-41,.48).addScaledVector(b.dir,11),b.at(-30,.48).addScaledVector(b.dir,15),b.at(-19,.48).addScaledVector(b.dir,11));
 const path=new T.CatmullRomCurve3(knots,true);path.arcLengthDivisions=2000;
 const length=path.getLength(),point=s=>path.getPointAt((s/length%1+1)%1);
 function sample(s){
  const pos=point(s),dir=point(s+1).sub(point(s-1)).normalize(),right=V(-dir.z,0,dir.x).normalize();
  return {pos,yaw:Math.atan2(-dir.x,-dir.z),pitch:Math.asin(dir.y),
   at:(x,h)=>pos.clone().addScaledVector(right,x).addScaledVector(V(0,1,0),h)}
 }
 const N=Math.ceil(length/1.46);
 let p=sample(0),strip;
 for(let i=1;i<=N;i++){
  if(i%60===1)strip=ribbonBatch(root,258);
  const q=sample(i*length/N),band=strip.between(p,q);
  band(-2,2,-.18,-.18,i%2?0x9cb2d2:0x614358);
  for(let k of [-1,1]){
   band(k*2,k*2,-.19,-6,0x6383af);
   band(k*1.1,k*1.1,0,-.18,navy);
   band(k*1.1,k*1.29,0,0,0xe0e1ed)
  }
  p=q;
  if(i%60===0||i===N)strip.finish()
 }
 return {sample,length}
}
function carriage(steam,colour,cargo){
 const g=group();
 // Wheel flanges, painted hubs and buffers.
 box(g,navy,0,1.48,0,3.95,.57,8.54);
 box(g,gold,0,1.8,0,3.94,.15,8.59);
 box(g,navy,0,1.13,0,.61,.32,9.45);
 for(let k of [-1,1])for(let j of [-2.77,-.91,.91,2.77]){
  for(const [x,r,c] of [[1.58,.837,navy],[1.821,.658,red],[1.88,.284,gold]])
   cyl(g,c,x*k,.846,j,r,.326,r,11).rotation.z=PI*.5
 }
 if(steam){
  box(g,colour,0,3.29,2.48,3.612,2.91,2.66);
  box(g,navy,0,4.88,2.48,4.11,.45,3.27);
  box(g,white,0,5.18,2.48,4.21,.195,3.39);
  for(let k of [-1,1]){
   box(g,light,k*1.811,3.69,2.52,.16,1.62,1.81,0,-1);
   box(g,light,k*1.21,3.74,1.16,.86,1.37,.21,0,-1);
   box(g,red,0,1.12,-4.29,3.93,.56,.44);
   cyl(g,light,k*1.411,1.63,-4.25,.237,.27,.237,8,-1).rotation.x=PI*.5;
   rod(g,gold,[k*1.48,2.36,1.22],[k*1.48,2.36,-3.42],.124)
  }
  cyl(g,navy,0,2.99,-1.38,1.28,5.21,1.28,14).rotation.x=PI*.5;
  for(let z of [-4,-2.5,-.87,.89])
   cyl(g,gold,0,2.99,z,1.36,.22,1.36,14).rotation.x=PI*.5;
  cyl(g,red,0,2.99,-4.211,1.13,.21,1.13,14).rotation.x=PI*.5;
  const crest=group(g,0,2.99,-4.45);crest.rotation.y=PI;star(crest,0,0,0,.925);
  cyl(g,navy,0,4.75,-2.74,.412,1.53,.666,10);
  cyl(g,gold,0,5.49,-2.74,.731,.18,.74,10);
  cyl(g,navy,0,5.69,-2.74,.817,.25,.82,10);
  cyl(g,gold,0,4.63,-.585,.463,1.084,.168,9);
  ball(g,light,0,4.063,-3.93,.387,.387,.38,-1,8)
 }else if(cargo){
  present(g,-.46,1.86,-2.58,2.67,red);present(g,.43,1.86,.042,2.34,green);
  present(g,-.14,1.86,2.65,2.67,0x405dec);present(g,-.75,4.26,.09,1.52,0xde2e86);
  for(let k of [-1,1])box(g,colour,k*1.907,2.27,0,.192,.762,8.39)
 }else{
  box(g,colour,0,3.17,0,3.82,2.944,8.33);
  box(g,navy,0,4.619,0,4.032,.49,8.46);
  box(g,white,0,4.99,0,4.21,.412,8.38);
  for(let k of [-1,1]){
   box(g,gold,k*1.94,2.56,0,.13,.174,8.42);
   for(let j=-2;j<=2;j++){
    box(g,light,k*1.918,3.543,j*1.642,.158,1.32,1.22,0,-1);
    box(g,navy,k*2.003,3.843,j*1.642,.089,.113,1.22)
   }
  }
 }
 return batch(g)
}
export function holidayExpress(root){
 const {length,sample}=railway(root);
 const models=[carriage(true,red),carriage(false,green),carriage(false,red),carriage(false,navy,true)];
 const puff=group();ball(puff,white,0,0,0,1,1,1,.01,8);batch(puff);
 const trains=[0,length/2].map(start=>{
  const coaches=[0,1,2,3,1,3].map(j=>stamp(root,models[j],V(),0,1,185));
  const steam=Array.from({length:14},()=>stamp(root,puff,V(),0,1,180));
  return {start,coaches,steam}
 });
 const stop=frame(2320),gate=group(root,...stop.at(-22.7,.04).toArray());gate.rotation.y=stop.yaw+1.17;
 for(let k of [-1,1])box(gate,green,k*6.22,4.43,0,.49,8.78,.56);
 box(gate,green,0,8.22,0,14.07,1.87,.58);box(gate,white,0,9.368,0,14.27,.488,.699);
 batch(gate).range=155;sign(gate,'NORTH STAR STATION',14,1.93,red).position.set(0,8.28,.41);
 return t=>{
  for(const {start,coaches,steam} of trains){
   const front=t*26+start;
   coaches.forEach((car,j)=>{
    const p=sample(front-9.36*j);
    car.position.copy(p.pos);car.rotation.set(p.pitch,p.yaw,0,'YXZ')
   });
   steam.forEach((smoke,j)=>{
    const age=(t+j*.11765)%1.647;
    const p=sample(front+2.74-26*age);
    smoke.position.copy(p.at(Math.sin(j*17)*age,5.89+age*3.236));
    smoke.scale.setScalar((.33+age*1.412)*Math.min(1,(1.647-age)*2.14))
   })
  }
 }
}
