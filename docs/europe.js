// Bespoke roadside models for the Veneto and British journeys. All dimensions
// are in metres. Stop stations, rather than elapsed times, anchor the scenery.
import {PI,TAU,group,box,ball,cyl,rod,faces,batch} from './render.js';
import {along,frame} from './track.js';
import {sign} from './roadsigns.js';

const sides=[-1,1],{cos,sin}=Math;
const ivory=0xffefd1,white=0xfffafa,ink=0x19243d,glass=0x32495e,gold=0xffbf38,
 copper=0x38988b,slate=0x374260,brick=0xc65d41,tile=0xb03d27,red=0xdc223d,
 stone=0xc1ab8d,wood=0x75452e,scot=0x1264bb,green=0x277546;
function site(root,s,x,y=0,angle=-Math.sign(x)*.48){
 const g=along(root,s,x);
 g.position.y=frame(s).pos.y+y;
 g.rotation.set(0,g.rotation.y+angle,0);
 return g
}
const done=(g,range=290)=>{batch(g).range=range;return g};
const orb=(g,c,x,y,z,a,b=a,d=a)=>ball(g,c,x,y,z,a,b,d,.02,7);
const beam=(g,c,a,b,r=.12)=>rod(g,c,a,b,r,.02,5);
function flag(g,x,y,z,type='it'){
 const p=group(g,x,y,z);
 cyl(p,slate,0,2.92,0,.083,5.84,.066,6);
 orb(p,gold,0,5.96,0,.18);
 if(type==='it'){
  for(let i=0;i<3;i++)box(p,[green,white,red][i],(i+.5)*1.2,4.58,0,1.2,2.31,.061,0,-1);
 }else{
  box(p,type==='scot'?scot:white,1.8,4.58,0,3.6,2.31,.06,0,-1);
  if(type==='scot'){
   for(let k of sides)box(p,white,1.8,4.58,0,4.13,.33,.1,0,-1).rotation.z=k*.55
  }else{
   box(p,red,1.8,4.58,0,3.6,.38,.091,0,-1);
   box(p,red,1.8,4.58,0,.38,2.3,.091,0,-1)
  }
 }
}
function roof(g,x,h,z,w,d,c,pitch=.52){
 for(let k of sides)box(g,c,x+k*w*.25,h+w*.25*pitch,z,w*.51*Math.sqrt(1+pitch**2),.43,d).rotation.z=-k*Math.atan(pitch);
}
function arc(g,x,y,z,width,height,c=ink){
 const r=width/2,h=y+height-r;
 const v=[[x-r,y,z],[x+r,y,z]],idx=[];
 for(let i=0;i<=8;i++){
  v.push([x+r*cos(PI*i/8),h+r*sin(PI*i/8),z]);
  idx.push(0,i+1,i+2)
 }
 faces(g,c,v,idx)
}
function clock(g,y,z,r){
 cyl(g,ink,0,y,z,r*1.15,.33,r*1.15,16).rotation.x=PI/2;
 cyl(g,ivory,0,y,z+.18,r,.08,r,16,-1).rotation.x=PI/2;
 for(let i=0;i<12;i++){
  const a=i*PI/6;
  box(g,ink,.81*r*sin(a),y+.81*r*cos(a),z+.24,r*.078,.18*r,.06).rotation.z=-a;
 }
 beam(g,ink,[0,y,z+.32],[.61*r,y+.29*r,z+.32],.1);
 beam(g,ink,[0,y,z+.32],[-.33*r,y+.28*r,z+.32],.115);
 orb(g,gold,0,y,z+.41,.12*r)
}
function tower(g,x,z,h,c,spire=true){
 const p=group(g,x,0,z);
 box(p,c,0,h*.5-2,0,5.4,h+4,5.4);
 for(let k of sides){
  box(p,ivory,k*2.36,h*.5,2.72,.4,h,.3);
  box(p,wood,k*.87,h*.5,2.72,.6,h*.8,.16)
 }
 box(p,ivory,0,h+2.6,0,5.86,5.7,5.86);
 for(const y of [h,h+5.37])box(p,stone,0,y,0,6.62,.54,6.62);
 for(let k=0;k<4;k++){
  const q=group(p);q.rotation.y=k*PI/2;
  for(let i=-1;i<=1;i++)arc(q,i*1.64,h+.75,2.96,1.29,3.64);
 }
 if(spire){
  box(p,ivory,0,h+7,0,4.83,3.5,4.83);
  cyl(p,copper,0,h+13.25,0,4.2,9.27,.1,4).rotation.y=PI*.25;
  orb(p,gold,0,h+18.16,0,.43,.78,.43);
  box(p,gold,0,h+18.36,0,1.59,.24,.28)
 }else{
  clock(p,h-3.6,2.92,2.06);
  for(let k=-2;k<=2;k++)for(let j of sides)box(p,ivory,k*1.35,h+6.07,j*2.6,.84,1.21,.69);
  flag(p,0,h+5.62,0)
 }
}
// Palazzo with recessed arcades and lancets. The same forms recur inland.
function palazzo(p,x,z,c,floors=2,n=5){
 const g=group(p,x,0,z),w=n*3.19,h=floors*3.7+4.6;
 box(g,c,0,h*.5-1.5,0,w,h+3,7);
 box(g,tile,0,h+.44,0,w+.91,.73,7.92);
 box(g,ivory,0,h-.16,0,w+.57,.44,7.55);
 box(g,ivory,0,4.58,0,w+.4,.48,7.63);
 for(let k=0;k<n;k++){
  const a=(k-(n-1)*.5)*3.19;
  arc(g,a,-.6,3.51,2.55,4.77,glass);
  for(let i=0;i<floors;i++){
   const b=5.33+i*3.7;
   arc(g,a,b,3.52,1.56,2.5);
   box(g,ivory,a,b,3.76,2.12,.29,.62);
   box(g,ivory,a,b+1.2,3.56,.1,2.4,.08)
  }
 }
}
function inn(p,x,z,c,snow=false){
 const g=group(p,x,0,z);
 box(g,c,0,2,0,10,10,8);
 box(g,wood,0,6.18,0,10.2,2.08,8.27);
 faces(g,wood,[[-5,7,4],[5,7,4],[0,10.4,4]],[0,1,2]);
 roof(g,0,6.27,0,12.49,10.33,snow?white:slate,.82);
 box(g,stone,3,8.8,-2,1.03,4,1.08);
 box(g,wood,0,1.63,4.06,1.9,3.35,.23);
 for(let x of [-3.31,0,3.31]){
  for(let y of [2.5,6.33]){
   if(!x&&y<3)continue;
   box(g,ink,x,y,4.19,1.61,1.94,.1);
   box(g,gold,x,y,4.29,1.25,1.58,.14);
   box(g,wood,x,y,4.39,.13,1.62,.11);
  }
 }
 box(g,wood,0,4.77,4.67,10.74,.38,2);
 for(let i=-5;i<=5;i++)box(g,wood,i,5.43,5.58,.24,1.3,.19);
 box(g,tile,0,6.03,5.62,10.64,.18,.28);
 for(let i=-4;i<=4;i++)orb(g,i%2?red:gold,i,6.22,5.78,.43,.25,.31)
}
function belfry(g,c=ivory){
 box(g,c,0,3.1,0,11.5,12.2,16);
 roof(g,0,8.76,0,13,17,tile,.75);
 faces(g,c,[[-6.29,8.7,8],[6.29,8.7,8],[0,13.62,8]],[0,1,2]);
 arc(g,0,-1,8.02,4.01,7,wood);
 cyl(g,copper,0,8.51,8.1,1.52,.2,1.52,10).rotation.x=PI/2;
 for(let k of sides){
  box(g,stone,4.87*k,4.25,8.12,.83,9.56,.77);
  arc(g,k*3.44,2,8.02,1,4.75)
 }
 tower(g,7.58,-3,16,stone);
 clock(g.children.at(-1),12.22,2.92,1.76)
}
function boat(g,type,c){
 if(type==='gondola'){
  for(let i=-5;i<=5;i++){
   box(g,ink,0,.43+i*i*.065,i*.91,1.83-i*i*.055,.69,1.06).rotation.x=-i*.13;
   if(i%2===0)box(g,red,0,.81+i*i*.065,i*.91,1.31,.087,.37)
  }
  beam(g,ivory,[0,2,4.87],[0,3.58,5.14],.17);
  cyl(g,white,0,1.79,-2,.34,1.91,.39,6);
  for(let i=0;i<3;i++)cyl(g,ink,0,2.12-i*.24,-2,.39,.1,.39,6);
  orb(g,stone,0,2.91,-2,.29);
  cyl(g,gold,0,3.12,-2,.53,.16,.5,9);
  beam(g,wood,[-1.68,.12,-4],[.4,2.43,-1.22],.084);
 }else{
  const sail=type==='sail';
  box(g,c,0,.41,0,3.45,1.3,9.54);
  box(g,ivory,0,1.14,0,3.68,.43,9.73);
  cyl(g,wood,0,6.64,0,.074,11.28,.074,5);
  if(sail){
   faces(g,c,[[0,2,-.23],[0,11.84,-.23],[0,2,-5.4]],[0,1,2]);
   faces(g,white,[[0,2,.43],[0,10,.43],[0,2,4.86]],[0,1,2]);
   faces(g,white,[[.04,4,-.23],[.04,5,-.23],[.04,4,-4.3],[.04,5,-3.8]],[0,1,2,2,1,3]);
  }else{
   box(g,ivory,0,2,0,3.3,1.77,6.75);
   box(g,glass,0,3.19,0,3.11,.88,6.7);
   box(g,white,0,3.74,0,3.4,.26,7.08);
   cyl(g,red,0,4.94,-1.65,.52,2.41,.52,8);
   cyl(g,ink,0,6.23,-1.65,.53,.33,.53,8);
   beam(g,wood,[0,5,3.84],[0,5,-3.84],.12);
   for(let k of sides)beam(g,stone,[0,10,0],[0,1.5,4.23*k],.055)
  }
 }
 for(const k of sides)box(g,white,k*2.17,.1,-4,.22,.05,5.6).rotation.y=-k*.17
}
function sail(root,s,x,type,c,motion){
 const g=site(root,s,x,-2.62,x<0?.85:-.93);
 boat(g,type,c);done(g,212);
 const y=g.position.y;
 motion.push([s,t=>{g.position.y=y+.19*sin(t*1.67+x);g.rotation.z=.093*cos(t*1.39+x)}])
}
function lift(root,s,motion,colour){
 const p=site(root,s,0,0,0);
 for(let k of sides){
  const h=24+k*8;
  for(let i of sides)beam(p,slate,[k*27+i*1.7,-9,0],[k*27+i*.36,h,0],.47);
  box(p,red,k*27,h,0,3.41,1,10);
  for(let j=0;j<6;j++)if(4*j<h-1)box(p,ivory,k*27,j*4,0,2.48,.3,.63);
 }
 for(let k of sides)beam(p,slate,[-27,16.51,k*3.8],[27,32.51,k*3.8],.14);
 done(p,348);
 for(let k of sides){
  const cabin=group(p,0,0,k*3.8);
  const body=group(cabin,0,-4.21,0);
  beam(body,slate,[0,1,0],[0,4.34,0],.18);
  box(body,colour,0,-.76,0,4.67,1.76,3.21);
  box(body,glass,0,.82,0,4.51,1.7,3.12);
  box(body,white,0,1.74,0,4.87,.32,3.42);
  for(let i=-1;i<=1;i++)for(let j of sides)box(body,white,i*2.19,.84,j*1.56,.093,1.69,.13);
  box(body,ivory,0,-1.34,0,4.83,.18,3.28);
  done(body);
  motion.push([s,t=>{
   const x=k*26*sin(t*.31+s);cabin.position.x=x;cabin.position.y=24.51+8*x/27;cabin.rotation.z=sin(t*2.8)*.044
  }])
 }
}
function panorama(root,s,side){
 const g=site(root,s,side*36,-2,0);
 for(let i=0;i<7;i++){
  const x=side*(i%3*5+5),z=(i-3)*11,h=[33,48,79,71,53,60,49][i];
  for(let j=0;j<5;j++){
   const a=group(g,x+side*(j%2)*5,0,z+sin(j*13)*5);
   a.rotation.z=side*(j-2)*.045;
   const t=h*(1-j*.057);
   cyl(a,[0x93777c,0xc79683,0xe1ae92,0xd9b7a4,0xe8cab5][j],0,t*.45-12,0,8,t*.9+24,4.45,5);
   cyl(a,white,0,t*.94,0,4.6,t*.094,2.7,5)
  }
 }
 done(g,500)
}
function train(p,motion,s,steam=false){
 const unit=group(p);
 for(let i=0;i<4;i++){
  const x=i*9.6;
  box(unit,ink,x,.49,0,9.36,.66,2.85);
  if(!i&&steam){
   cyl(unit,green,-1.01,1.87,0,1.37,6.96,1.37,12).rotation.z=PI*.5;
   cyl(unit,ink,-3.32,3.67,0,.46,1.68,.65,9);
   box(unit,0x164334,3.11,2.24,0,2.91,3.45,3.13);
   box(unit,slate,3.11,4.04,0,3.18,.36,3.39);
   box(unit,gold,3.11,3.12,0,1.9,1.32,3.21);
   for(let j=-2;j<=2;j++){
    cyl(unit,red,j*1.71,.6,0,.73,3.15,.73,9).rotation.x=PI*.5;
    cyl(unit,stone,j*1.71,.6,0,.32,3.23,.32,8).rotation.x=PI*.5
   }
   for(let j=0;j<6;j++)orb(unit,0xf5f0de,j*2-3.42,4.88+j*.84,0,1.14+j*.34,1+j*.19,1.1+j*.32);
   continue
  }
  box(unit,i?red:slate,x,1.76,0,9.18,2.4,2.72);
  box(unit,white,x,3.07,0,9.27,.48,2.88);
  for(let j=-2;j<=2;j++)box(unit,glass,x+j*1.67,2.13,0,1.26,1,2.83);
 }
 done(unit,343);
 motion.push([s,t=>{unit.position.x=(t*14+s)%145-88}])
}
function viaduct(root,s,motion,steam=false){
 const p=site(root,s,0,0,0);
 for(let i=-2;i<=2;i++){
  const r=11.3,x=i*r*2;
  for(let j=0;j<18;j++){
   const a=(j+.5)*PI/18;
   const h=16-r*sin(a);
   box(p,j%2?0xac795f:0xad7b67,x+r*cos(a),15.7-h*.5,0,2.03,h,5.2);
   const q=box(p,stone,x+r*cos(a),r*sin(a),0,2.18,1.23,5.7);
   q.rotation.z=a-PI*.5
  }
  if(i!==2)box(p,brick,x+r,-4,0,2.56,11,5.2)
 }
 box(p,slate,0,15.97,0,113,.82,5.83);
 for(const k of sides)box(p,ink,0,16.67,k*1.43,113,.59,.28);
 done(p,420);
 const q=group(p,0,16.98,0);train(q,motion,s,steam)
}

function millWheel(p,x,y,z,motion,s,wind){
 const wheel=group(p,x,y,z);
 if(wind){
  for(let k=0;k<4;k++){
   const blade=group(wheel);blade.rotation.z=k*PI*.5;
   box(blade,wood,0,4,0,.31,8.13,.29);
   box(blade,ivory,.68,5.28,0,1.38,5.73,.15);
   for(let j=0;j<6;j++)box(blade,wood,.66,j+2.56,.12,1.46,.1,.1)
  }
 }else{
  for(let k=0;k<16;k++){
   const spoke=group(wheel);spoke.rotation.z=k*PI/8;
   box(spoke,wood,0,1.78,0,.28,3.56,.32);
   box(spoke,tile,0,3.44,0,.19,.96,1.65);
   for(let j of sides)box(spoke,wood,0,3.53,j*.84,1.43,.29,.12)
  }
 }
 cyl(wheel,stone,0,0,0,.56,2,.56,9).rotation.x=PI*.5;
 done(wheel);
 motion.push([s,t=>wheel.rotation.z=t*.92])
}
function venice(root,s,motion){
 const a=site(root,s+71,-28);
 box(a,stone,0,-2.18,0,24,4.6,28);
 tower(a,4,5,14,brick);
 palazzo(a,-5,-6,0xf4b998,2,4);
 for(let i=-1;i<=1;i++)for(let j=0;j<2;j++){
  const w=i*4-5,z=-6+j*4,h=13.38+(i===0?2:0);
  cyl(a,ivory,w,h-1,z,2.3,5.9,2.3,10);
  orb(a,copper,w,h+1.9,z,2.48,2.88,2.48);
  orb(a,gold,w,h+4.91,z,.31,.69,.31)
 }
 done(a,395);
 const b=site(root,s+72,25,0,-1.03);
 box(b,stone,0,-2,0,43,4.16,13);
 for(let i=-1;i<=1;i++)palazzo(b,i*12.91,0,[0xfcb871,0xffc5a1,ivory][i+1],i?2:3,4);
 flag(b,0,16.55,3.2);
 done(b);
 for(const k of sides){
  const poles=site(root,s+36,k*10.2,0,0);
  for(let i=0;i<7;i++){
   cyl(poles,k>0?red:scot,0,.37,7*i-21,.23,7.32,.23,7);
   for(let j=0;j<5;j++)cyl(poles,ivory,0,j*.85-.02,7*i-21,.246,.41,.246,7);
   cyl(poles,gold,0,4.48,7*i-21,.37,.94,.02,7)
  }
  done(poles,208);
  for(let i=0;i<2;i++)sail(root,s+21+i*15+4*k,k*(15+4*i),'gondola',ink,motion)
 }
}
function vines(root,s){
 for(const k of sides){
  const v=site(root,s+(k>0?34:-25),k>0?28:-20,0,0);
  for(let j=0;j<6;j++){
   const x=(j-2.5)*3;
   box(v,j%2?0x79a72e:0x689332,x,1.65,0,1.61,1.7,57);
   for(let i=-3;i<=3;i++){
    box(v,wood,x,1.17,i*9,.17,2.7,.18);
    orb(v,0x9bba38,x,2.5,i*8.6,1,1,2.72);
    if(j===0||j===5)orb(v,0x653a78,x-Math.sign(k)*.84,1.6,i*8,.41,.58,.38);
   }
  }
  done(v,215)
 }
}
function gelato(root,s,x){
 const stall=site(root,s,x);
 box(stall,ivory,0,1.13,0,6,3,3.12);
 box(stall,copper,0,1.22,1.64,6.11,1.68,.18);
 box(stall,wood,0,2.67,0,6.31,.24,3.58);
 for(let k of sides)box(stall,wood,k*2.8,3,0,.29,6,.3);
 for(let i=-5;i<=5;i++){
  const c=i%2?red:white;
  box(stall,c,i*.637,5.44,0,.64,.16,4.45).rotation.x=.25;
  box(stall,c,i*.637,4.64,2.11,.64,.62,.14)
 }
 for(let j=-2;j<=2;j++)orb(stall,[0xe78c55,0xff81a2,0xa35927,0xc2f925,ivory][j+2],j*1.15,2.95,.88,.46,.46,.46);
 cyl(stall,0xeab15e,0,7.18,-1,.08,3.26,1.21,11);
 for(let k of sides)orb(stall,k<0?0xff7395:0xffefa5,k*.61,9.17,-1,.98);
 orb(stall,0x97df60,.09,10.29,-1,.94);
 done(stall,204);sign(stall,'GELATO',5.81,1.55,copper,white).position.set(0,1.22,1.76)
}
function tourBikes(root,s,x){
 const g=site(root,s,x,0,-Math.sign(x)*.19);
 for(let i=-2;i<=2;i++){
  const p=group(g,sin(i*2.25),0,i*3.56);
  const jersey=[0xff6caf,gold,scot,red,0x2dbb49][i+2];
  for(let k of sides){
   const z=k*.9;
   cyl(p,ink,0,.61,z,.61,.13,.61,11).rotation.z=PI*.5;
   cyl(p,0x8f9daa,0,.61,z,.45,.16,.45,11).rotation.z=PI*.5;
   beam(p,red,[0,.61,z],[0,1,.13],.085);beam(p,red,[0,.61,z],[0,.55,0],.08);
   beam(p,ink,[0,1.51,.23],[k*.29,.61,k*.23],.18);
   beam(p,0xefbd94,[k*.26,1.88,-.23],[k*.29,1.25,-.85],.1);
  }
  orb(p,jersey,0,1.78,0,.38,.37,.62).rotation.x=.48;
  orb(p,0xeabd8f,0,2.22,-.46,.26,.27,.31);
  orb(p,jersey,0,2.41,-.45,.33,.19,.37)
 }
 done(g,166)
}
function italy(root,stops,motion){
 const at=i=>stops[i].s;
 venice(root,at(0),motion);
 // Venetian mainland. Tram track, Piazza dei Signori, and the rolling vineyards.
 const m=site(root,at(1)+41,0,0,0);
 box(m,stone,0,10,0,108,1.5,5.5);
 for(let k of sides)for(let i=0;i<3;i++)box(m,ivory,k*(13+i*17),2,0,2,16,4.2);
 done(m);train(group(m,0,10.8,0),motion,at(1));
 const plaza=site(root,at(1)-24,-23);
 palazzo(plaza,0,0,ivory,3,5);done(plaza);
 gelato(root,at(1)-51,15);
 const piazza=site(root,at(2)+48,24);
 palazzo(piazza,-2,0,brick,2,5);tower(piazza,5,-1.6,17,tile,false);done(piazza);
 const watermill=site(root,at(2)+23,-18);
 inn(watermill,0,0,ivory);box(watermill,0x1da7bb,0,.12,8,11,.3,5);
 done(watermill);millWheel(watermill,0,3.54,7,motion,at(2),false);
 vines(root,at(3));
 tourBikes(root,at(3)+36,14);
 const hill=site(root,at(3)+44,-23);
 palazzo(hill,-1,0,0xffd087,1,5);tower(hill,-7,0,12,brick,false);done(hill);
 const cloister=site(root,at(4)+34,-24,0,.97);
 palazzo(cloister,0,0,0xe4ac77,2,8);tower(cloister,10,0,14,stone);done(cloister);
 for(let i=0;i<5;i++){
  const a=site(root,at(4)-49+i*18,13);
  cyl(a,wood,0,.95,0,.34,4,.26,6);orb(a,green,0,5.67,0,1.21,5.63,1.29);done(a)
 }
 for(let i=0;i<5;i++)sail(root,at(5)-56+i*29,18+i%3*9,'sail',[gold,red,scot,copper,brick][i],motion);
 gelato(root,at(5)+4,-14);
 viaduct(root,at(6)+45,motion);
 // Longarone's spiral concrete church and separate bell tower.
 const church=site(root,at(7)+38,24);
 cyl(church,stone,0,3,0,10,10,10,24);
 cyl(church,glass,0,9,0,9.44,2,9.44,24);
 cyl(church,ivory,0,10.41,0,10,.93,10,24);
 for(let i=0;i<39;i++){
  const a=i*TAU/36;
  box(church,0xc9c8b9,10.31*sin(a),i*.24+1,10.31*cos(a),2.13,3,.95).rotation.y=a
 }
 box(church,white,1,13,0,.32,5,.34);box(church,white,1,14,0,2.92,.32,.34);
 done(church);
 const town=site(root,at(7)-36,-22,0,.87);
 palazzo(town,-7,0,0xffd393,2,4);palazzo(town,6,0,ivory,1,4);done(town);
 const cadore=site(root,at(8)+45,-25);
 belfry(cadore);done(cadore);
 for(let i of [8,9,10,11,12,13]){
  for(const k of sides){
   if((i===8||i===13)&&k<0||i===12&&k>0)continue;
   const p=site(root,at(i)+(k>0?-43+9*(i%4):14),k*(18+2*(i%4)));
   const plaster=[ivory,0xffc772,0xfbe4ca,0xca8157][i%4];
   if(k<0&&i===9){
    palazzo(p,0,0,0xffad71,1,4);flag(p,-4.6,6.84,-1)
   }else{
    inn(p,0,0,plaster,i===12||i===13);
    if(i===11&&k>0){
     const balcony=group(p,-1.64,0,6.4);
     box(balcony,wood,0,2.52,0,5.38,.43,.41);
     for(let j=0;j<6;j++){
      const a=j-2.5;
      box(balcony,j%3===0?red:j%3===1?gold:scot,a,2.44,.32,.41,5.23,.31).rotation.z=-.25;
      box(balcony,ink,a,2.14,.53,.41,.64,.22)
     }
    }
   }
   done(p);
   if(k>0&&i===13)sign(p,'PENSIONE',7.82,1.54,red,white).position.set(0,7.54,4.48)
  }
 }
 panorama(root,at(10)+30,1);
 tourBikes(root,at(9)+48,13);
 gelato(root,at(10)-31,-16);
 lift(root,at(11)+57,motion,red);lift(root,at(12)-49,motion,gold);
 const cortina=site(root,at(12)+44,21);
 belfry(cortina,0xffdea7);flag(cortina,-7,0,8);done(cortina);
 const pocol=site(root,at(13)+42,-19);
 box(pocol,ivory,0,10.75,0,6.52,26.8,6.52);
 for(let i=0;i<4;i++)box(pocol,stone,0,-1+i,0,14-i*1.76,1.34,14-i*1.76);
 box(pocol,ink,0,16,3.32,.43,10,.16);box(pocol,ink,0,18,3.34,4,.4,.16);
 for(let k of sides)box(pocol,0xd5c7ba,k*3.1,13,3.31,.32,22,.43);
 flag(pocol,5,.55,5);done(pocol);
 panorama(root,at(14),-1);panorama(root,at(14)+56,1);
 tourBikes(root,at(14)+5,13);
 const summit=site(root,at(15)-23,-23);
 inn(summit,0,0,0xfdb152,true);inn(summit,-9.4,-2,ivory,true);
 flag(summit,6.66,.12,4);done(summit);
 sign(summit,'RIFUGIO',8.22,1.67,red,white).position.set(0,7.54,4.48);
 panorama(root,at(15)+6,1);
 for(let i=0;i<5;i++){
  for(let k of sides){
   const g=site(root,at(15)-59+9*i,k*12.8);
   flag(g,0,0,0);done(g,209)
  }
 }
}

// British coastal markers, landmarks and wildlife.
function fingerpost(root,s,start){
 const p=site(root,s,start?15.42:-15.42);
 cyl(p,white,0,3.47,0,.27,7.2,.24,8);
 cyl(p,ink,0,1.74,0,.28,1.18,.28,8);
 orb(p,white,0,7.23,0,.34);done(p);
 const names=start?["LAND'S END","JOHN O' GROATS","NEW YORK"]:["JOHN O' GROATS","LAND'S END","ORKNEY"];
 for(let i=0;i<names.length;i++){
  const w=names[i].length*.52+1.12,side=i%2===0?-1:1;
  sign(p,names[i],w,1,white,ink).position.set(side*(w*.5-.19),6.46-i*1.29,.34)
 }
}
function beacon(root,s,x,motion){
 const g=site(root,s,x,-2.7);
 cyl(g,slate,0,-3.2,0,10,12,5.56,8);
 cyl(g,ivory,0,12,0,3.67,20.06,2.12,14);
 for(let i=0;i<3;i++){
  cyl(g,tile,0,5.55+i*6.19,0,3.52-i*.48,2.73,3.31-i*.48,14);
  arc(g,0,4.8+i*6.19,3.69-i*.47,.82,1.59,ink);
 }
 cyl(g,ink,0,22,0,3.17,.66,3.2,12);
 cyl(g,gold,0,23.96,0,1.69,3.4,1.69,12,-1);
 for(let i=0;i<8;i++){
  const a=i*PI/4;
  cyl(g,ink,1.72*sin(a),23.97,1.72*cos(a),.13,3.8,.13,5)
 }
 cyl(g,red,0,26.24,0,2.37,1.77,.38,12);orb(g,ink,0,27.34,0,.39);
 done(g);
 const lens=group(g,0,23.89,0);orb(lens,0xffffec,0,0,1.2,1.69,1.48,1.22).gloss=-1;
 done(lens);motion.push([s,t=>lens.rotation.y=t*3])
}
function birds(root,s,motion){
 const g=site(root,s,7,0,0);
 for(let i=0;i<11;i++){
  const x=sin(i*5)*17,y=10+cos(i*3)*3,z=(i-5)*3;
  for(let k of sides){
   const h=i%3?1.2:-.65;
   faces(g,white,[[x,y,z],[x,y,z+1],[x+k*1.71,y+h,z],[x+k*2.72,y+h-.17,z-1]],[0,1,2,2,3,1]);
  }
 }
 done(g,180);
 const y=g.position.y;
 motion.push([s,t=>{g.position.y=y+1.8+1.36*sin(t*.61);g.rotation.z=.16*cos(t*.85)}])
}
function sheep(root,s,x,j){
 const g=site(root,s,x,-.24,.38+j*2.93);
 for(let k of sides)for(let i of sides)box(g,ink,k*.42,.66,i*.81,.21,1.42,.23);
 orb(g,ivory,0,1.51,0,.96,.87,1.53);orb(g,ink,0,1.71,1.39,.49,.56,.54);
 orb(g,white,0,2.21,1.25,.55,.28,.47);
 for(let k of sides){
  orb(g,ink,k*.52,1.94,1.23,.38,.2,.17);
  orb(g,white,k*.21,1.87,1.83,.071)
 }
 done(g,175)
}
function tor(root,s,k){
 const g=site(root,s,22*k);
 for(let i=-1;i<=1;i++){
  for(let j=0;j<5-i;j++){
   const b=cyl(g,[0x666169,0x9d968e,0x786e71][(j+i+1)%3],i*6+cos(j),j*2.5-.76,cos(i*4)*2,5-j*.37,3,5-j*.47,6);
   b.rotation.set(-.1,i+j,.12*sin(j))
  }
 }
 done(g)
}
function mine(root,s){
 const g=site(root,s,-21);
 cyl(g,brick,7,10,-3,1.75,23,.85,10);
 cyl(g,stone,7,21.45,-3,1.16,.71,1.16,10);
 box(g,0x8d7568,0,4,0,8.7,16,7.25);
 for(let i=0;i<3;i++)arc(g,0,i*4+.2,3.67,3.89,3.65);
 for(let k of sides)box(g,stone,3.91*k,6,3.65,.98,13.83,.62);
 done(g)
}
function castle(g,c,style,high=0){
 if(high){
  cyl(g,0x676068,0,high*.5-3,0,17,high+6,11,8);
  cyl(g,0x628739,0,high,0,11.95,1.66,11.33,8);
  for(let k=-2;k<=2;k++)cyl(g,0x766b6c,k*5.12,high*.41-2,9-.78*k*k,4.1,high+3,1.84,6)
 }
 const p=group(g,0,high,0);
 box(p,c,0,4.61,0,18.7,12.3,10.7);
 box(p,stone,0,10.66,0,18.77,.49,11);
 for(let i=-6;i<=6;i++)box(p,c,i*1.41,11.36,5,.78,1.24,1);
 for(let k of sides){
  for(let j of sides){
   const x=k*7.67,z=j*4.36,h=j>0?12.7:16.1;
   cyl(p,c,x,h*.5-1,z,2.22,h+2,2.22,9);
   cyl(p,c,x,h,z,2.21,1.51,2.64,9);
   box(p,ink,x,h-3,z+2.24,.69,2.41,.13);
   if(style){
    cyl(p,slate,x,h+3.86,z,2.84,6.6,.03,10);orb(p,gold,x,h+7.2,z,.25);
   }else for(let i=0;i<9;i++)box(p,c,x+cos(i*TAU/9)*2,h+1.05,z+2*sin(i*TAU/9),.87,1.13,.84);
  }
  for(let i=1;i<=2;i++)for(let j=1;j<=2;j++)arc(p,k*2.18*i,2.9*j+1.64,5.38,.92,2.08,ink)
 }
 arc(p,0,-.4,5.4,3.92,5.25,wood);
 box(p,c,0,11,-1,7.64,8.54,6.8);
 for(let i=-1;i<=1;i++)arc(p,1.81*i,12,2.44,.85,2.2,glass);
 roof(p,0,15.11,-1,8.7,7.66,slate);
 flag(p,0,16.27,-1,style===2||c===0xb05e4b?'eng':'scot')
}
function exeter(root,s){
 const g=site(root,s,26,0,-.68);
 box(g,stone,0,5,0,15,18,14);
 roof(g,0,13.8,0,16.5,15,slate);
 faces(g,stone,[[-7.5,14,7],[7.5,14,7],[0,17.9,7]],[0,1,2]);
 arc(g,0,4.5,7.1,9.41,10,glass);
 for(let j=-3;j<=3;j++)box(g,ivory,j*1.22,8.7,7.3,.18,10.68-Math.abs(j)*.98,.25);
 box(g,ivory,0,4.65,7.2,15,.42,.44);
 for(let j=-2;j<=2;j++)arc(g,j*2.64,-.4,7.1,2.06,4.67,ink);
 for(let k of sides){
  const t=group(g,k*9.37,0,-2);
  box(t,stone,0,10,0,6.29,25,8);
  for(let y of [7,14,22])box(t,ivory,0,y,0,6.8,.46,8.38);
  for(let i=-1;i<=1;i++)for(let y of [9,16])arc(t,i*1.64,y,4.1,1.13,4.99,ink);
  for(let i of sides){
   box(t,ivory,i*2.96,11,4,.72,25,.87);
   cyl(t,stone,i*2.96,24,4,.63,2.16,.14,5)
  }
 }
 done(g,377)
}
function clifton(root,s){
 for(let j of sides){
  const g=along(root,s+j*49);
  for(let k of sides){
   box(g,0x938172,k*11.45,8.27,0,5.46,30,5.6);
   box(g,stone,k*11.45,10,2.91,4.08,23,.32);
   for(let h of [2,19,22,24])box(g,ivory,k*11.45,h,0,5.98,.78,6.14)
  }
  box(g,stone,0,18,0,27.73,7.35,5.7);
  box(g,ivory,0,14.66,0,26.72,.81,6.22);
  box(g,slate,0,22.46,0,28.51,1.54,6.1);
  done(g,381)
 }
 const span=group(root);
 for(let k of sides){
  let prev;
  for(let i=-18;i<=18;i++){
   const u=i/12,f=frame(s+u*49),h=Math.abs(u)<=1?4.73+19.28*u*u:24-34*(Math.abs(u)-1);
   const p=f.at(9.85*k,h);
   if(prev)beam(span,ink,prev,p.toArray(),.37);
   beam(span,slate,f.at(9.85*k,.32).toArray(),p.toArray(),.1);
   prev=p.toArray()
  }
 }
 done(span,353)
}
function birmingham(root,s){
 const p=site(root,s+33,-26);
 for(let i=0;i<7;i++){
  const y=i*2.7,r=9.91+sin(i*.48)*2.7;
  cyl(p,0x274894,0,y,0,r,3.45,10+sin((i+1)*.48)*2.7,21);
  for(let j=0;j<=18;j++){
   const a=(j-9)*.167+i%2*.084;
   const button=cyl(p,0xb7cee7,sin(a)*(r+.67),y,cos(a)*(r+.67),.88,.34,.88,9,.38);
   button.rotation.set(PI*.5,a,0,'YXZ')
  }
 }
 done(p);
 const q=site(root,s-27,20);
 cyl(q,glass,0,12,0,6,31,6,18);
 for(let i=0;i<15;i++)cyl(q,ivory,0,i*1.88,0,6.26,.28,6.26,18);
 cyl(q,white,0,28,0,6.49,2.67,6.49,18);done(q)
}
function liverpool(root,s,motion){
 const p=site(root,s+48,25);
 palazzo(p,0,-1,stone,4,7);
 for(let k of sides){
  const q=group(p,k*8,0,4);
  box(q,stone,0,15,0,6.33,31,6.33);
  box(q,ivory,0,22,0,6.81,.73,6.83);box(q,ivory,0,30,0,6.86,1.04,6.86);
  for(let i=-1;i<=1;i++)for(let j=0;j<4;j++)arc(q,i*1.52,j*4+.22,3.19,.89,3.54);
  clock(q,26,3.19,2.74);
  cyl(q,stone,0,32,0,2.67,4,2.56,8);
  orb(q,copper,0,34.24,0,2.55,2.12,2.55);
  orb(q,copper,0,37.03,0,.88,1.48,1.1);
  orb(q,copper,k*.53,38.39,0,.59);
  beam(q,copper,[.49*k,38.52,0],[1.68*k,38.33,0],.21);
  for(let j of sides)beam(q,copper,[0,36.68,0],[j*2.28,39.3,-1],.37)
 }
 done(p,397);
 const w=site(root,s-20,-25);
 for(let k of sides)beam(w,slate,[k*7,-4,0],[0,15,0],.53);
 done(w);
 const rim=group(w,0,15,0);
 for(let i=0;i<20;i++){
  const a=i*PI/10,b=a+PI/10,x=11*sin(a),y=11*cos(a);
  beam(rim,white,[0,0,0],[x,y,0],.126);
  beam(rim,ivory,[x,y,0],[11*sin(b),11*cos(b),0],.28);
  orb(rim,i%2?scot:red,x,y,0,1.16,1.03,1.47)
 }
 done(rim);motion.push([s,t=>rim.rotation.z=.2*t])
}
function forth(root,s,motion){
 const g=site(root,s,28,-2.91,0);
 const bridge=group(g);bridge.rotation.y=PI*.5;
 for(let x of [-50,0,50]){
  for(let j of sides){
   cyl(bridge,stone,x+j*4,4,0,3.5,13,2.46,7);
   for(let k of sides){
    const z=k*2.61,h=32;
    const apex=[x+j*3,h,z],low=[x+j*5,10,z],tip=[x+j*25,15,z];
    for(const [a,b] of [[apex,low],[low,tip],[tip,apex],[low,[x-j*3,h,z]],[apex,[x-j*3,h,z]]]){
     beam(bridge,red,a,b,.63)
    }
    for(let i=1;i<=3;i++){
     const e=[x+j*(5+5*i),10+1.25*i,z];
     const v=[x+j*(3+5.5*i),32-4.25*i,z];
     beam(bridge,tile,e,v,.32)
    }
    beam(bridge,red,apex,[x+j*3,h,-z],.54);
   }
  }
 }
 box(bridge,slate,0,15,0,178,.77,6.11);
 done(g,433);
 const rail=group(g,0,15.45,0);rail.rotation.y=PI*.5;train(rail,motion,s)
}

function harbour(root,s,motion){
 for(let i=0;i<3;i++){
  sail(root,s-49+i*44,i===1?26:17,i===0?'sail':'fishing',[red,scot,green][i],motion)
 }
 const quay=site(root,s+26,19,0,0);
 for(let i=0;i<4;i++)for(let j of sides)box(quay,wood,i*4-6,-2,j*1.92,.56,6,.56);
 for(let i=0;i<19;i++)box(quay,stone,i*.8-7,0,0,.77,.34,4);
 done(quay)
}
function townhouses(root,s,x,n,colours){
 const p=site(root,s,x,0,x>0?-1.1:1.1);
 for(let i=0;i<n;i++){
  const g=group(p,(i-(n-1)*.5)*6,0,0),c=colours[i%colours.length];
  const h=8+.47*sin(i*5.21);
  box(g,c,0,h*.5-1,0,6,h+2,8);
  faces(g,c,[[-3,h,4.01],[3,h,4.01],[0,h+2.79,4.01]],[0,1,2]);
  roof(g,0,h,0,6.21,8.87,slate,.92);
  box(g,ink,1.42,1.66,4.08,1.68,3.29,.08);
  for(let j=0;j<3;j++){
   const wx=j===0?1.38:-1.38,wy=j<2?6.21:2.59;
   box(g,white,wx,wy,4.06,1.94,2.74,.1);
   box(g,glass,wx,wy,4.14,1.53,2.41,.1);
   box(g,ivory,wx,wy,4.25,1.63,.11,.14)
  }
 }
 done(p,268)
}
function kiosk(root,s,x){
 const g=site(root,s,x);
 box(g,ink,0,.13,0,2.18,.28,2.18);
 box(g,red,0,2.32,0,2.01,4.24,2.01);
 orb(g,red,0,4.39,0,1.33,.52,1.33);
 for(let i=0;i<4;i++){
  const pane=group(g);pane.rotation.y=PI*i/2;
  box(pane,glass,0,2.12,1.02,1.71,2.96,.04);
  for(let k of sides)box(pane,red,k*.27,2.12,1.07,.063,2.96,.08);
  for(let j=0;j<6;j++)box(pane,red,0,.98+j*.42,1.07,1.78,.075,.082);
  box(pane,ivory,0,3.98,1.03,1.81,.49,.057);
 }
 done(g,159);sign(g,'TELEPHONE',1.76,.4,ivory,ink).position.set(0,3.98,1.07)
}
function croft(root,s,x,c=ivory){
 const g=site(root,s,x);
 box(g,c,0,1.87,0,13,6.25,6.34);
 for(let k of sides){
  box(g,slate,0,6.1,2*k,14.17,.6,4.64).rotation.x=.59*k;
  box(g,stone,k*5.6,6,0,1.32,4.14,1.72);
  cyl(g,tile,5.6*k,8.46,0,.38,1,.38,7);
  box(g,wood,k*3.91,2.36,3.21,2.73,3.26,.28);
  box(g,scot,k*3.91,2.36,3.39,2.27,2.74,.17);
  box(g,ivory,k*3.91,2.36,3.48,.17,2.75,.11);
  box(g,ivory,k*3.91,2.36,3.49,2.26,.13,.11);
 }
 box(g,red,0,1.82,3.24,1.87,3.7,.32);
 done(g,265)
}
function britain(root,stops,motion){
 const at=i=>stops[i].s;
 fingerpost(root,at(0)+36,true);beacon(root,at(0)+50,-24,motion);birds(root,at(0)+53,motion);
 // St Michael's Mount, seen across the bay from the promenade.
 const island=site(root,at(1)+46,30,-2.68);
 castle(island,stone,2,10);done(island,354);
 sail(root,at(1)-17,16,'sail',red,motion);
 townhouses(root,at(1)-5,-21,5,[ivory,stone,0xeaa37e]);
 kiosk(root,at(1)+48,-13);
 mine(root,at(2)+50);tor(root,at(2)-27,1);tor(root,at(3)-41,-1);tor(root,at(3)+52,1);
 for(let i=0;i<7;i++){
  const k=i%2?1:-1;
  sheep(root,at(3)+9*(i-3),k*(12+i%4*1.76),i)
 }
 exeter(root,at(4)+39);
 kiosk(root,at(4)+42,-14);
 townhouses(root,at(4)-24,-20,4,[0xc66954,0xdf996b,ivory]);
 const farm=site(root,at(5)+24,-21);
 cyl(farm,ivory,0,4.45,0,4.43,16,2.51,12);
 cyl(farm,tile,0,13.12,0,3.67,4.46,.32,12);
 arc(farm,0,0,4.26,2,3.82);
 done(farm);millWheel(farm,0,11,4.21,motion,at(5),true);
 for(let j=0;j<7;j++){
  const apple=site(root,at(5)+13*(j-3),(j<=3?24:14)+j%2*6);
  cyl(apple,wood,0,1.68,0,.44,4,.29,6);orb(apple,green,0,4.62,0,3.13,2.75,2.96);
  for(let i=-2;i<=2;i++)orb(apple,red,i,4.32+sin(i*59+j),2.98-.29*i*i,.32);
  done(apple,200)
 }
 clifton(root,at(6));birmingham(root,at(7));liverpool(root,at(8),motion);
 kiosk(root,at(8)+48,-13);
 const dock=site(root,at(8)+20,-24,0,1.16);
 palazzo(dock,0,0,brick,2,6);done(dock,264);
 // Windermere launch and racing dinghies, then the border.
 harbour(root,at(9),motion);
 townhouses(root,at(9)-33,-23,3,[stone,ivory]);
 const fort=site(root,at(10)+45,24);
 kiosk(root,at(10)+26,-13);croft(root,at(10)-36,-22,0xc5785d);
 castle(fort,0xb05e4b,0);done(fort);
 const forge=site(root,at(11)+46,-21);
 inn(forge,0,0,white);inn(forge,-9,-3,white);flag(forge,6,0,0,'scot');
 box(forge,ink,1.77,1.65,4.6,6.38,3.37,.66);
 box(forge,ink,1.77,4.17,4.96,7.28,1.59,.37);
 done(forge);
 sign(forge,'BLACKSMITH',7.11,1.37,ink,white).position.set(1.77,4.17,5.19);
 croft(root,at(11)-31,23);
 const castleRock=site(root,at(12)+33,-25);
 castle(castleRock,0x9a8474,0,13);
 box(castleRock,stone,-3,22,-3,15.38,12,6.7);
 roof(castleRock,-3,28,-3,16.11,7.25,slate);
 for(let i=-3;i<=3;i++)arc(castleRock,i*1.71-3,24,.47,.84,2.66);
 done(castleRock,412);
 townhouses(root,at(12)-33,21,6,[stone,0x9e8b86]);
 forth(root,at(13),motion);
 birds(root,at(13)+19,motion);
 viaduct(root,at(14)+42,motion,true);
 const station=site(root,at(14)-32,22);
 inn(station,0,0,stone);done(station);sign(station,'STATION',7.2,1.38,0x174c41,white).position.set(0,4.65,5.66);
 lift(root,at(15)+31,motion,scot);
 tor(root,at(15)-45,1);
 croft(root,at(15)-53,-22,stone);
 const ness=site(root,at(16)+39,-24);
 castle(ness,0xce725d,1,4);done(ness,316);
 croft(root,at(16)-38,-21);
 sail(root,at(16)-31,17,'fishing',ink,motion);
 const dunrobin=site(root,at(17)+34,-25);
 castle(dunrobin,ivory,1,6);done(dunrobin,378);
 sheep(root,at(17)-31,-14,0);sheep(root,at(17)-47,-16,1);
 birds(root,at(17)+14,motion);beacon(root,at(18)+57,31,motion);harbour(root,at(18)-11,motion);
 townhouses(root,at(18)-17,-21,5,[0xb66f5d,0xe4ad84,ivory]);
 townhouses(root,at(19)-6,-22,7,[red,0xfb743b,gold,0x81be27,copper,scot,0x7c548c]);
 fingerpost(root,at(19)-42,false);birds(root,at(19)-33,motion);
 for(let i=0;i<3;i++){
  const seaStack=site(root,at(19)+i*14,21+6*i,-2.6);
  cyl(seaStack,0x795c50,0,7-i,0,4.56,18-2*i,2.64,7);
  cyl(seaStack,green,0,16-i*2,0,2.73,1.1,2,7);done(seaStack);
 }
}
export function europe(root,id,stops){
 const motion=[];
 if(id===15)italy(root,stops,motion);else britain(root,stops,motion);
 return (time,q)=>{
  for(const [s,update] of motion)if(Math.abs(q.s-s)<380)update(time)
 }
}
