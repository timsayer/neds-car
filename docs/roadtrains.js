import {PI,group,box,cyl,rod,shade,batch,clamp} from './render.js';
import {frame,along} from './track.js';
import {journeys,NULLARBOR} from './journeys.js';
import {roadTraffic,truckLane,truckNose} from './freight.js';
import {sign} from './roadsigns.js';

const iron=0x3d414e,rubber=0x211e29,chrome=0xc3d2d2,glass=0x173648,
 cream=0xfff9db,red=0xf53525,amber=0xffbf23,blue=0x0d6381;
const sides=[-1,1];
const bar=(p,c,x,y,z,w,h,d)=>box(p,c,x,y,z,w,h,d,0,-1);
function axle(p,z){
 for(const k of sides){
  cyl(p,rubber,k*1.17,.53,z,.53,.57,.53,10).rotation.z=PI/2;
  cyl(p,chrome,k*1.46,.53,z,.34,.05,.34,10).rotation.z=PI/2;
  cyl(p,iron,k*1.5,.53,z,.18,.07,.18,8).rotation.z=PI/2
 }
}
function primeMover(colour){
 const p=group(null);
 shade(p,0,.024,0,2.15,5.65,.47,.73);
 box(p,iron,0,1,0,2.1,.47,9.85);
 for(const z of [-3.05,2.63,3.93])axle(p,z);
 // A long bonnet, bullbar, sun visor, split windscreen and sleeper.
 box(p,colour,0,2.01,-3,1.96,1.6,3.5);
 box(p,colour,0,2.51,.24,2.85,2.94,3.6);
 box(p,cream,0,3.78,.89,2.87,.72,2.1);
 box(p,glass,0,3.23,-1.08,2.89,1.08,1.05);
 box(p,chrome,0,3.23,-1.63,.095,1.18,.06);
 box(p,colour,0,3.9,-1.32,3.03,.24,1.44);
 box(p,iron,0,1.93,-4.78,1.84,1.59,.17);
 for(let j=-4;j<=4;j++)box(p,chrome,j*.2,1.93,-4.89,.055,1.52,.07);
 box(p,chrome,0,1,-4.95,3.14,.39,.18);
 for(const k of sides){
  box(p,chrome,k*.97,1.78,-4.99,.14,1.72,.14);
  box(p,colour,k*1.19,1.62,-3.44,.67,.89,2.55);
  bar(p,cream,k*1.18,1.67,-4.74,.49,.31,.13);
  box(p,cream,k*1.43,2.38,.04,.05,.17,3.24);
  cyl(p,chrome,k*1.27,3.28,2.04,.15,3.28,.15,10);
  cyl(p,iron,k*1.27,4.92,2.04,.107,.02,.107,10);
  rod(p,iron,[k*1.39,3.55,-1.36],[k*1.7,3.63,-1.44],.055);
  box(p,chrome,k*1.7,3.37,-1.44,.2,.53,.15);
  cyl(p,chrome,k*1.24,1.13,.18,.31,2.69,.31,10).rotation.x=PI/2;
  box(p,iron,k*1.19,1.19,3.2,.68,.16,2.63)
 }
 for(let j=-2;j<=2;j++)bar(p,amber,j*.52,4.06,-1.73,.23,.13,.16);
 return batch(p)
}
function trailer(load,colour){
 const p=group(null);
 shade(p,0,.03,0,2,7.59,.44,.79);
 box(p,iron,0,1,-.1,1.16,.46,13.96);
 box(p,iron,0,1.25,0,2.84,.24,12.88);
 for(const z of [-5.37,3.16,4.38,5.6])axle(p,z);
 if(load===1){
  // Strapped cylindrical tanker, filler caps and rear access ladder.
  cyl(p,cream,0,2.71,0,1.38,12.48,1.38,14).rotation.x=PI/2;
  for(const z of [-5,-2.5,0,2.5,5]){
   cyl(p,chrome,0,2.71,z,1.41,.17,1.41,14).rotation.x=PI/2;
   cyl(p,colour,0,4.13,z,.35,.13,.35,10)
  }
  for(const k of sides)box(p,colour,k*1.337,2.73,0,.1,.59,12.39);
  for(let y=1.75;y<4.18;y+=.31)box(p,chrome,.38,y,6.38,.55,.07,.11);
  for(const x of [.11,.65])box(p,iron,x,2.76,6.36,.07,3.13,.09)
 }else{
  // Corrugated dry freight containers and ventilated livestock crates.
  const dry=load===0;
  box(p,dry?cream:iron,0,2.86,0,2.81,3.03,12.41);
  for(const k of sides){
   if(!dry)for(let row=0;row<7;row++)box(p,chrome,k*1.41,1.58+row*.429,0,.1,.23,12.4);
   for(let z=-6;z<6.1;z+=dry?.59:1.5)
    box(p,dry?0xeac99b:cream,k*1.41,2.89,z,.09,2.98,.085);
   box(p,colour,k*1.44,2.32,0,.1,.62,12.5);
   box(p,chrome,k*1.19,2.89,6.29,.091,3.05,.094);
   box(p,chrome,k*.16,2.89,6.29,.08,3.05,.094)
  }
  if(!dry)for(let row=0;row<6;row++)box(p,chrome,0,1.75+row*.45,6.24,2.74,.16,.09);
  box(p,colour,0,4.41,0,2.92,.14,12.52);
  box(p,colour,0,1.49,6.34,2.97,.39,.18);
 }
 for(const k of sides){
  box(p,rubber,k*1.13,.76,6.21,.65,.74,.11);
  for(const z of [-6,-3,0,3,6])bar(p,amber,k*1.46,1.29,z,.093,.14,.35);
  for(const x of [.85,1.1,1.35])bar(p,x===1.35?amber:red,x*k,1.13,6.51,.201,.24,.12);
  for(let j=0;j<3;j++)bar(p,j%2?red:cream,k*(.22+j*.48),.74,6.49,.46,.14,.12)
 }
 return batch(p)
}
function roadSign(p,front){
 const g=sign(p,'ROAD TRAIN',2.93,.68,amber,0x14101a);
 if(front)g.rotation.y=PI;
 g.position.set(0,front?1.11:2.31,front?-5.09:6.53)
}
function convoy(root,load){
 const parent=group(root),colour=[red,blue,0xde6514][load],units=[];
 const engine=group(parent);
 engine.add(primeMover(colour));roadSign(engine,true);
 units.push({part:engine,length:10});
 const cargo=trailer(load,colour);
 for(let j=0;j<3;j++){
  const part=group(parent);
  group(part).data=cargo.data;
  if(j===2)roadSign(part,false);
  units.push({part,length:14})
 }
 parent.moving=true;
 return {parent,units}
}
function move(units,nose){
 // Match each chassis to two points on its own wheel path, so the three
 // trailers follow independently around bends, over crests and through dips.
 let a=frame(nose),front=a.at(truckLane,.025);
 for(const {part,length} of units){
  nose-=length;
  const b=frame(nose),back=b.at(truckLane,.025);
  part.position.copy(front).lerp(back,.5);
  const dir=front.sub(back),d=dir.length();
  part.rotation.set(Math.asin(clamp(dir.y/d,-1,1)),Math.atan2(-dir.x,-dir.z),(a.bank+b.bank)*.5,'YXZ');
  part.scale.z=d/length;
  a=b;front=back
 }
}
function dividers(root){
 for(const p of journeys[NULLARBOR].pumps){
  const g=along(root,p.s,-8.95);
  box(g,0xeed3aa,0,.084,-3.5,1.09,.18,97);
  for(let j=0;j<32;j++)bar(g,j%2?amber:iron,.47,.18,43-j*3,.19,.28,3);
  for(let j=0;j<=8;j++){
   const z=44-j*11.9;
   box(g,iron,0,.67,z,.24,1.22,.22);
   bar(g,amber,0,1.02,z,.27,.37,.25)
  }
  batch(g).range=224
 }
}
export function roadTrains(root){
 dividers(root);
 // Trucks never bunch, so a single mobile instance for each cargo suffices.
 const fleet=[0,1,2].map(i=>convoy(root,i));
 return (_,q)=>{
  for(const item of fleet)item.parent.visible=false;
  for(const truck of roadTraffic){
   const nose=truckNose(truck,q.railTime||0);
   if(nose-q.s>463||q.s-nose>405)continue;
   const {parent,units}=fleet[truck.load];
   parent.visible=true;
   move(units,nose)
  }
 }
}
