// The Devon, Somerset, Mersey and Lowland streets share some British house
// forms but use different rooflines, stone/brick, plaster and shop fronts.
// Bake each short terrace once, then instance it on both sides of the road.
import {group,box,faces,cyl,batch,PI,ball} from './render.js';
import {frame,bend} from './track.js';
import {stamp} from './ribbons.js';

const plans={
 Exeter:[0xbd614c,0xecc999,0xffefd1,0x915143],
 Taunton:[0xc78961,0xf8dfaf,0xc27051,0x9a5042],
 Bristol:[0xffc181,0x64bcbb,0xf1a6ba,0xffe4ac],
 Birmingham:[0xa74a37,0xd78d60,0x964731,0xcc8250],
 Liverpool:[0x8a4535,0x9f503c,0xb95a45,0xe8c899],
 Edinburgh:[0x867770,0xa1907a,0xb29e8d,0xcfb594],
 Mestre:[0xda8757,0xffd195,0xffedbe,0xe4ad75],
 Treviso:[0xf5dfb9,0xddac7b,0xe19371,0xffd692]
};
const atl=new Map(),sides=[-1,1],glass=0x294455,cream=0xfff6d9,slate=0x384156;
function facade(name,i){
 const key=name+i;
 if(!atl.has(key)){
  const g=group(null),scot=name==='Edinburgh',italy=name==='Mestre'||name==='Treviso';
  const brick=plans[name][i],trim=italy?0x235b50:scot?0xc8ab88:cream;
  const storeys=scot?4:name==='Exeter'||name==='Taunton'?2:2+i%2;
  const h=storeys*3.4+.83,w=11.8;
  const paint=[0x12676d,0xa9392e,0x274677,0x40465c][i];
  box(g,brick,0,h/2-4,0,w,h+8,8);
  for(const k of sides){
   box(g,italy?0xb74a2d:slate,0,h+1.15,k*2.07,12,.32,4.96).rotation.x=k*.52;
   faces(g,brick,[[k*5.9,h,-4],[k*5.9,h,4],[k*5.9,h+2.38,0]],[0,1,2]);
   if(!italy){
    box(g,brick,k*4.7,h+2,0,1.3,3.6,1.61);
    box(g,trim,k*4.7,h+3.76,0,1.49,.29,1.77);
    for(const j of sides)cyl(g,0xaa5944,k*4.7,h+4.35,j*.41,.31,.97,.25,6)
   }
  }
  box(g,trim,0,h-.22,4.11,w,.39,.4);
  for(let j=0;j<storeys;j++){
   const y=j*3.4+2.1;
   if(!j&&(i===2||italy)){
    box(g,paint,0,1.7,4.11,w,3.79,.43);
    box(g,glass,0,1.8,4.37,10.8,2.55,.14);
    for(let k=-1;k<=1;k++)box(g,cream,k*2.3,1.78,4.46,.13,2.87,.12);
    for(let k=-4;k<=4;k++)box(g,k%2?cream:paint,k*1.28,3.45,4.9,1.29,.18,1.59).rotation.x=.31;
    continue
   }
   for(let k=0;k<4;k++){
    const x=(k-1.5)*2.82;
    if(!j&&(k===1||k===2)){
     box(g,paint,x,1.64,4.14,1.72,3.25,.33);
     box(g,cream,x,2.78,4.31,1.29,.43,.1);continue
    }
    box(g,cream,x,y,4.05,1.69,2.27,.14);
    box(g,glass,x,y,4.14,1.45,2.04,.14);
    box(g,trim,x,y-.06,4.22,1.5,.12,.1);
    box(g,trim,x,y-1.13,4.19,1.94,.16,.39);
    if(italy)for(const a of sides)box(g,trim,x+a*1.09,y,4.12,.5,2.23,.16)
   }
  }
  atl.set(key,batch(g))
 }
 return atl.get(key)
}
function fixtures(style){
 if(!atl.has(style)){
  const g=group(null),iron=0x213635,leaf=0x247243,oak=0x884727;
  if(style==='lamp'||style==='italian'){
   cyl(g,iron,0,.48,0,.27,1.33,.18,6);
   cyl(g,iron,0,2.77,0,.13,4.05,.084,6);
   for(const h of [1.1,3.74,4.69])cyl(g,0xd8a55d,0,h,0,.2,.13,.2,6);
   for(let k of sides){
    const x=k*(style==='lamp'?0:.77);
    if(x||k===1){
     cyl(g,iron,x,4.96,0,.18,.37,.42,4);
     cyl(g,0xffebb0,x,5.64,0,.37,1,.55,4,-1);
     cyl(g,iron,x,6.35,0,.71,.53,.16,4);
     cyl(g,iron,x,6.64,0,.13,.48,.01,5)
    }
    if(style==='lamp'){
     cyl(g,iron,k*.74,3.31,0,.033,.67,.033,5);
     cyl(g,oak,k*.74,2.76,0,.35,.56,.54,7);
     cyl(g,leaf,k*.74,3.01,0,.67,.26,.4,7);
     for(let i=-1;i<=1;i++)cyl(g,i?0xd32058:0xffbe29,k*.78,i===0?2.94:2.85,i*.36,.25,.49,.17,6)
    }
   }
   box(g,iron,0,style==='lamp'?3.69:4.85,0,1.94,.13,.13)
  }else if(style==='planter'){
   for(let k of sides){
    cyl(g,iron,0,.54,2.86*k,.19,1.12,.14,6);
    cyl(g,cream,0,.94,2.86*k,.157,.13,.16,6)
   }
   box(g,oak,0,.52,0,1.18,.94,3.9);
   box(g,leaf,0,1,0,1.3,.32,3.97);
   for(let i=-3;i<=3;i++)cyl(g,i%2?0xe83553:0xffc33f,0,1.24,i*.54,.32,.53,.21,5)
  }else{
   cyl(g,oak,0,2,0,.37,5,.32,6);
   ball(g,0x286449,0,5.4,0,3,3.12,3,.02,6);
   ball(g,0x4b8848,0,6.5,1.2,2.31,2.9,2,.02,6);
   box(g,0x285b33,0,.53,0,2.4,1.32,9.67);
   box(g,0x669439,0,1.26,0,2.49,.33,9.77)
  }
  atl.set(style,batch(g))
 }
 return atl.get(style)
}
export function terraces(g,s,stop,clear){
 const d=Math.abs(s-stop.s),f=frame(s),n=Math.round(s/12);
 const name=stop.name,italy=name==='Treviso'||name==='Mestre';
 const gap=italy?67:name==='Bristol'?188:name==='Taunton'||name==='Exeter'?118:96;
 if(!plans[name])return;
 for(const side of sides){
  // Set the ironwork beside the kerb. The harbour, bridges and the
  // landmark forecourts have their own furnished stretches of pavement.
  const forecourt=d<gap;
  const free=name==='Bristol'?d>87:name==='Exeter'?Math.abs(s-stop.s+46)>24:
   name==='Taunton'?Math.abs(s-stop.s-42)>18:d>14;
  const slot=(n+(side===1?2:0))%4;
  if(free&&(slot===0||slot===1)){
   const style=slot===0?(italy?'italian':'lamp'):'planter';
   stamp(g,fixtures(style),f.at(side*10.55,.04),f.yaw+PI/2*(slot===0),1,156)
  }
  if(forecourt)continue;
  const off=side*(19.8+(n%3===1?1.4:0));
  const c=f.at(off);c.y=f.pos.y-.18;
  if(!clear(c,16)||Math.abs(bend(s))>.021)continue;
  if((n+side*2)%7===0){
   stamp(g,fixtures('tree'),f.at(side*16),f.yaw,1,212);
   continue
  }
  const idx=(Math.abs(n+side*3)*13)%4;
  stamp(g,facade(name,idx),c,f.yaw-side*PI*.49,1,288)
 }
}
