// Hot rock runs from the roadside fissures in pulses. Each 1.3 m slice has
// its own orientation, so the glowing lip follows the banking and grades.
import {V,box,group,batch,ball} from './render.js';
import {along} from './track.js';
import {vents,lavaEdge} from './volcano.js';
import {stone,basalt} from './lavarock.js';
import {seeded,stamp} from './ribbons.js';
const coal=0x341b2e,hot=0xffb000,flame=0xff4a07,light=0xffe952;
const {sin,cos,abs}=Math;
function warning(root,s,k){
 const g=group(root);
 for(const distance of [33,24,15]){
  const a=along(g,s-distance,8.7*k);
  a.rotateY(-k*.34);
  box(a,coal,0,1.92,0,.28,3.84,.28);
  box(a,coal,0,3.5,0,2.36,2.36,.32).rotation.z=.785;
  box(a,hot,0,3.5,.165,2.04,2.04,.15,0,-1).rotation.z=.785;
  for(const z of [-1,1])box(a,coal,0,3.5+z*.403,.27,.39,1.46,.12,0,-1).rotation.z=-k*z*.84
 }
 batch(g).range=183
}
function cascade(root,s,k,i,rnd){
 const g=along(root,s,k*8.58),geo=stone(g),h=5.2+9*rnd();
 // Dark columns cut across the waterfall, making it easy to tell the lava
 // entering the road apart from the permanent orange lake under the track.
 for(let j=0;j<12;j++){
  const z=-8+j*1.43;
  basalt(geo,k*(4+rnd()),-1,z,1.98,3.5+rnd()*(4+h),rnd(),rnd,true);
  if(abs(z)>4.2)basalt(geo,k*(.44+rnd()),-1,z,1.26,2.37+rnd()*2,rnd(),rnd,true)
 }
 for(let j=0;j<10;j++){
  const z=-4+j*.8,cap=.41+.59*Math.sin(Math.PI*(j+.5)/10);
  const h1=h*(.7+.3*sin(j*1.78+i))*cap,c=[flame,hot,0xff2502,0xff8105,light][(j+i)%5];
  geo.face([0,.31,z],[0,.31,z+.82],[k*1.23,h1,z+.82],[k*1.23,h1,z],c,flame);
  geo.face([k*1.23,h1,z],[k*1.23,h1,z+.82],[k*4.6,h1-.43,z+.82],[k*4.6,h1-.43,z],flame,0xe62c09)
 }
 geo.bake();
 batch(g).range=315
}
function stream(root,s,k,i,rnd){
 const sections=[];
 for(let j=0;j<12;j++){
  const d=(j-5.5)*1.3,flow=along(root,s+d,k*8.6,.073);
  const geo=stone(flow);
  // Scale from 9 metres onto the road. The wide colourful cores are framed
  // with thin yellow and dark-red outlines, as on a real cooling lava flow.
  const width=z=>Math.sqrt(Math.max(0,1-((d-z)/7.8)**2));
  const lip=(a,z)=>[-k*a*width(z),.039+.18*(1-a)+.017*cos(z+j*4),z];
  const bands=[[0,flame],[.24,hot],[.48,0xff7706],[.62,0xff9c12],[.79,flame],[.91,0xef2103],[.957,light],[1,0x8a1b19]];
  for(let n=1;n<bands.length;n++){
   const [x,c]=bands[n-1],[y,col]=bands[n];
   geo.face(lip(x,.69),lip(x,-.69),lip(y,-.69),lip(y,.69),c,col)
  }
  for(let n=0;n<6;n++){
   const x=rnd()*.8,z=rnd()-.5,y=.30-.23*x;
   const w=.034+rnd()*.097;
   const p=(x,z)=>[-k*x*width(z),y,z];
   geo.face(p(x,z),p(x+w*.47,z+.27),p(x+w,z),p(x+w*.52,z-.31),n%3?light:coal)
  }
  geo.bake();batch(flow);flow.range=168;flow.moving=true;
  sections.push(flow)
 }
 return time=>{
  const width=8.6-lavaEdge(i,time,0);
  for(const flow of sections)flow.scale.x=width
 }
}
export function lavaFlows(root){
 const rnd=seeded(6204);
 const rock=group(),pulse=group();
 ball(rock,flame,0,0,0,.98,1,1,-1,6);
 ball(rock,light,0,.23,.24,.9,.91,.95,-1,6);batch(rock);
 box(pulse,hot,0,0,0,.23,.83,.37,0,-1);batch(pulse);
 // A few windblown cinders around the active vents. Batch whole flurries
 // rather than adding a separate draw call for every glowing speck.
 const ash=group(),plume=stone(ash);
 for(let i=0;i<37;i++){
  const x=(rnd()-.5)*15,y=rnd()*8,z=(rnd()-.5)*19,r=.018+rnd()*.046;
  const c=i%4?0xff8032:0xffd666;
  plume.face([x-r,y,z],[x+r,y,z],[x+r*2,y+3*r,z],[x+.5*r,y+3*r,z],c);
  plume.face([x,y,z-r],[x,y,z+r],[x+r,y+3*r,z],null,c)
 }
 plume.bake();batch(ash);
 const jets=vents.map(([s,k],i)=>{
  warning(root,s,k);
  cascade(root,s,k,i,rnd);
  const flow=stream(root,s,k,i,rnd);
  const spray=along(root,s);
  const dust=stamp(spray,ash,V(),0,1,93);dust.moving=true;
  const drops=Array.from({length:19},(_,n)=>{
   const z=(rnd()-.5)*7.5;
   const a=stamp(spray,n<9?pulse:rock,V(),0,1,146);a.moving=true;
   return {a,z,n,seed:rnd(),size:.12+rnd()*.27}
  });
  return q=>{
   spray.visible=abs(s-q.s)<155;
   if(!spray.visible)return;
   const t=q.railTime;
   flow(t);
   dust.position.set(k*(7.1+1.82*sin(t*1.6)),1.16+1.07*sin(t*2),1.71*cos(t));
   dust.rotation.y=.52*t;
   for(const {a,z,n,seed,size} of drops){
    const u=(t*(.63+seed*.69)+seed*11)%1;
    if(n<9){
     a.position.set(k*(8.68+(1-u)*.83),.16+(1-u)*3.87,z);
     a.scale.y=1.35+.78*sin(seed*8+t*4)
    }else{
     const land=lavaEdge(i,t,z)+.64+seed*1.57;
     const height=(2.4+size*3)*4*u*(1-u);
     a.position.set(k*(8.7+(land-8.7)*u),.28+height,z);
     a.scale.setScalar(size*(1-u*u*u))
    }
   }
  }
 });
 return q=>{for(const jet of jets)jet(q)}
}
