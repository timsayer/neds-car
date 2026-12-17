// The racing surface, run-off and crash barrier use the same continuous
// samples as the kart, including the bank at each end of every panel.
import {group,box,ball,cyl,rod,batch,PI,quad,shade} from './render.js';
import {frame,bend,gantry,length,current,along,d2} from './track.js';
import {SILVERSTONE} from './uktracks.js';
import {sign} from './roadsigns.js';
import {ribbonBatch,seeded,stamp} from './ribbons.js';

const red=0xdb2636,white=0xfaf7e8,pine=0x15543d,grass=0x729941,metal=0x748293,
 navy=0x203155,glass=0x365b70,silver=0xe2edf1,cream=0xffedc8,blue=0x256dbc;
const field=-2.7;
function surfaces(root,gp){
 const n=2*Math.round(length/4.8),step=length/n;
 let strip,a=frame(0);
 for(let i=0;i<n;i++){
  if(i%40===0)strip=ribbonBatch(root,540);
  const b=frame((i+1)*step),band=strip.between(a,b),turn=bend(i*step);
  band(-6.6,6.6,0,0,gp?0x535761:0x5a5b60,-1.23);
  for(const side of [-1,1]){
   const paint=(i%2?white:gp?(turn*side>0?0x232535:red):pine);
   band(side*6.6,side*6.88,0,0,white);
   band(side*6.88,side*8.04,0,.023,paint);
   const corner=Math.abs(turn)>.0035;
   band(side*8.04,side*8.54,.023,0,gp?(corner?0x15a78e:0x367898):grass,gp?-1:-.95);
   band(side*8.54,side*12,0,-.12,gp&&corner?0xd3b789:grass,-.95);
   // Sink the outer verge into the airfield without extending the camber
   // under a neighbouring piece of circuit at a hairpin.
   const c=a.at(17*side),d=b.at(17*side);c.y=d.y=field-.1;
   strip.face(a.at(12*side,-.12),c,d,b.at(12*side,-.12),grass,-.95);
   const barrier=Math.floor(i/3)%2?(gp?blue:pine):white;
   band(side*10.9,side*10.9,-.1,.62,barrier);
   band(side*10.9,side*11.3,.62,.62,white);
   band(side*11.3,side*11.3,.62,-.1,barrier);
   if(gp){
    band(side*11.08,side*11.08,.74,.88,metal);
    if(i%3===0)strip.face(a.at(side*11.12,.54),a.at(side*11.12,1.05),
      b.at(side*11.12,1.05).lerp(a.at(side*11.12,1.05),.91),
      b.at(side*11.12,.54).lerp(a.at(side*11.12,.54),.91),metal)
   }
  }
  a=b;
  if(i%40===39||i===n-1)strip.finish()
 }
 // Compact patches also allow the software renderer to clip the horizon.
 const stepM=70;
 for(let x=-1050;x<2100;x+=350)for(let z=-560;z<1600;z+=350){
  const p=ribbonBatch(root,730);
  for(let dx=x;dx<x+350;dx+=stepM)for(let dz=z;dz<z+350;dz+=stepM){
   const at=(i,j)=>({x:dx+i*stepM,y:field,z:dz+j*stepM});
   p.face(at(0,0),at(1,0),at(1,1),at(0,1),dz%140===0?0x7da545:0x779f42,-.95)
  }
  p.finish()
 }
 const grid=group(root);
 for(let i=0;i<20;i++){
  const g=along(grid,-2-6*i,(i%2?1:-1)*3,.031);
  for(let j of [-1,1])box(g,white,1.48*j,0,0,.115,.008,1.36,0,-1);
  box(g,white,0,0,-.65,3,.008,.13,0,-1);
  box(g,0xffcf34,0,0,-.93,1.1,.008,.12,0,-1)
 }
 batch(grid);gantry(root)
}
// For long facades the local positive Z axis faces the road.
function lot(root,s,x){
 const f=frame(s),p=f.at(x),g=group(root,p.x,field,p.z);
 g.rotation.y=f.yaw-Math.sign(x)*PI/2;g.range=450;
 return g
}
function label(g,text,x,y,z,w,h,bg,ink){
 const plate=sign(g,text,w,h,bg,ink);
 plate.position.set(x,y,z);plate.range=175
}
function grandstand(gp,random){
 const g=group(),colour=gp?blue:pine;
 box(g,metal,0,2,0,38,4,10);
 for(let row=0;row<6;row++){
  const y=4+row*.68,z=4.5-row*1.58;
  box(g,row%2?white:colour,0,y,z,38,.73,1.63);
  for(let seat=0;seat<33;seat++){
   if(random()<.09)continue;
   const x=-17.6+1.1*seat;
   box(g,[red,white,navy,blue,0xf58c28,0xe6bf4b][Math.floor(random()*6)],x,y+.65,z,.63,.73,.52);
   box(g,random()<.38?0x70432f:0xebaa75,x,y+1.17,z,.32,.34,.32)
  }
 }
 for(let x=-18;x<=18;x+=6){
  box(g,metal,x,6,-4.6,.24,12,.26);
  rod(g,silver,[x,8,-4.6],[x,11.9,3],.14,0,6)
 }
 box(g,silver,0,11.94,0,39,.41,13).rotation.x=-.075;
 box(g,colour,0,12.2,6.46,39,.91,.23);
 for(const x of [-19,19])box(g,white,x,6,3,.2,12,.2);
 return batch(g)
}
function pits(root,gp){
 const g=lot(root,gp?59:55,gp?34:27),col=gp?navy:pine;
 const half=gp?119:74;
 box(g,gp?silver:cream,0,gp?6:4.5,0,half*2,gp?12:9,14);
 const depth=gp?15:8;
 box(g,0x70757b,0,1.92,7+depth*.5,2*half,.98,depth,0,-1);
 box(g,white,0,2.42,7+depth*.78,2*half,.04,.29,0,-1);
 if(gp)box(g,blue,0,2.42,7+depth*.84,2*half,.04,1.5,0,-1);
 for(let i=4-half;i<half;i+=10)box(g,white,i,2.42,9,.23,.04,4,0,-1);
 for(let x=5-half;x<half;x+=10){
  box(g,navy,x,4.5,7.03,9,4.25,.15);
  box(g,gp?red:pine,x,6.6,7.2,9,.61,.2);
  box(g,glass,x,8.19,7.08,9.4,1.83,.28,0,.19);
  box(g,white,x,8.19,7.24,.22,1.8,.05);
  if(gp)box(g,glass,x,10.75,7.08,9.4,2.04,.28,0,.19)
 }
 box(g,white,0,7.2,8.1,half*2,.31,2.4);
 box(g,col,0,7.15,9.24,half*2,.35,.27);
 if(gp){
  // Silverstone Wing: long faceted rising and falling silver canopy,
  // red vertical piers, glazed suites and an exposed sloping soffit.
  const a=[[-126,24],[-89,13],[-36,17],[2,12.6],[66,14.5],[129,23]];
  for(let i=1;i<a.length;i++){
   const [u,h]=a[i-1],[v,j]=a[i];
   quad(g,0x5c758a,[u,11.9,6.98],[v,11.9,6.98],[v,j,7],[u,h,7]);
   quad(g,i%2?0xced8e1:0xa2b4c7,[u,12,-8],[v,12,-8],[v,j,11],[u,h,11]);
   quad(g,0xf8fbfd,[u,h-1,11],[u,h,11],[v,j,11],[v,j-1,11]);
   rod(g,red,[u,8,7.27],[u,h-.8,10.7],.24,0,6);
   rod(g,silver,[v,8,7.27],[v,j-.8,10.7],.23,0,6)
  }
 }else{
  box(g,pine,0,9.29,0,half*2+1,.62,16);
  for(let x=-70;x<=70;x+=10){
   cyl(g,white,x,11.5,6,.062,5,.062,5);
   box(g,x%20?pine:cream,x+1,13.4,6,2.05,1.25,.07)
  }
 }
 batch(g);
 for(let i=-1;i<=1;i++)label(g,gp?'SILVERSTONE':'GOODWOOD',i*half*.7,7.18,9.4,16,1.4,col,white)
}
function flyover(root,s,title){
 const g=along(root,s);
 for(let x of [-13,13])box(g,metal,x,2,0,1.6,10,4);
 box(g,navy,0,7.9,0,28,3.6,4.4);
 box(g,red,0,9.65,0,28,.22,4.62);
 for(let x=-12;x<12;x+=4){
  box(g,glass,x+2,8.15,0,3.74,2,4.6);
  rod(g,silver,[x,6.3,2.36],[x+4,9.5,2.36],.1,0,6)
 }
 batch(g);label(g,title,0,7.96,2.55,17,2.68,navy,white)
}
// Goodwood's old control tower and grass airfield are inside the circuit.
// The estate house is a distant scenic cue beyond the outer trees.
function controlTower(root){
 const g=lot(root,173,32);
 box(g,cream,0,4,0,12,8,9);
 for(let k=0;k<2;k++){
  box(g,white,0,8.1+k*3,0,15-k*3,.52,11-k*2);
  box(g,glass,0,9.7+k*3,0,13-k*3,3.1,9-k*2);
  for(let i=-4;i<=4;i++)box(g,white,i*(1.58-k*.35),9.7+k*3,0,.15,3,9.1-k*2)
 }
 box(g,pine,0,14.37,0,12,.37,9);
 cyl(g,white,0,17.5,0,.14,7,.14,6);
 box(g,pine,2.2,20,0,4.4,2,.08);
 batch(g);label(g,'GOODWOOD',0,7.51,5.68,13,2,pine,white)
}
function house(root){
 const g=lot(root,306,-85);g.rotation.y-=.64;
 box(g,cream,0,8,0,68,16,20);
 box(g,0x706864,0,16,0,66,3,17);
 box(g,white,0,15.6,0,69,1,21);
 for(let x=-30;x<=30;x+=4)for(let y of [5,11]){
  box(g,white,x,y,10.1,2.34,4.7,.37);
  box(g,glass,x,y,10.3,1.8,4,.28);
  box(g,cream,x,y,10.52,.14,4,.17)
 }
 for(let x of [-33,-14,14,33]){
  cyl(g,cream,x,9,9,4.25,18,4.25,14);
  cyl(g,white,x,17.4,9,4.47,.64,4.47,14);
  for(let i=0;i<14;i++){
   const a=i*PI/7;
   box(g,cream,x+4*Math.sin(a),18.4,9+4*Math.cos(a),1,.8,.87).rotation.y=a
  }
  for(let y of [5,11])box(g,glass,x,y,13.18,1.6,3.4,.25)
 }
 for(let x=-10;x<=10;x+=4)cyl(g,white,x,7,14,.82,14,.7,8);
 box(g,cream,0,14.5,12,24,1.5,8);
 batch(g)
}
function plane(root,s,x,col){
 const g=lot(root,s,x);
 g.rotation.y+=.72;
 shade(g,0,.028,0,5.8,4.5,.38,.4);
 ball(g,col,0,1.61,0,1.07,1,5.7,0,9);
 ball(g,glass,0,2.5,1,.87,.64,1.46,.17,8);
 for(let y of [1.5,3.5]){
  ball(g,col,0,y,1,7.35,.17,1.37,.04,10);
  for(let a of [-1,1])box(g,white,5*a,2.5,1,.12,2,.15)
 }
 box(g,col,0,2.68,-4.66,.27,2.28,1.43);
 box(g,white,0,1.95,-4.66,4.7,.2,1.25);
 box(g,navy,0,1.6,5.6,.23,3.8,.21).rotation.z=.8;
 for(const a of [-1,1])ball(g,navy,1.13*a,.49,1.53,.25,.53,.53,.01,7);
 batch(g)
}
function wood(root,gp,random){
 const trees=[0x295632,0x3d6d32,0x639543,0x638239].map((col,i)=>{
  const g=group();
  shade(g,0,.028,0,5.8,4.4,.45,.5);
  cyl(g,0x644834,0,2.5,0,.58,5,.39,6);
  ball(g,col,0,6.6,0,3.9,4.5+i*.42,3.9,0,7);
  ball(g,col,2.57,5.2,1.41,2.7,3.19,2.55,0,6);
  ball(g,col,-2,5.75,-1.35,3,3.14,2.65,0,6);
  return batch(g)
 });
 // Small clumps around the perimeter leave views across the airfield.
 for(let s=0;s<length;s+=gp?78:44){
  const side=random()<.8?-1:1;
  if((s<350||s>length-160)||(gp&&s>2200&&s<3290))continue;
  const offset=gp?80+random()*65:38+random()*44;
  for(let k=0;k<(gp?5:10);k++){
   const p=frame(s+k*4).at(side*(offset+random()*21));
   p.y=field;
   if(d2(p.x,p.z)<34**2)continue;
   stamp(root,trees[k%4],p,random()*6,.74+random()*.8,340)
  }
 }
}
// Corner names before the braking point, with distance boards on the
// outside and a line of chevrons around the sharpest apexes.
function boards(root,s,title,gp){
 const side=bend(s)>0?-1:1,colour=gp?navy:pine;
 for(let i=0;i<3;i++){
  const w=i?2.6:Math.max(7,title.length*.86),h=i?1.68:2.1;
  const g=along(root,s-[118,75,30][i],side*(11.6+w*.5));
  box(g,metal,0,.8,0,.14,3,.24);
  box(g,colour,0,2.16,0,w,h,.21);batch(g);g.range=210;
  label(g,[title,'75','30'][i],0,2.16,.14,w,h,i?white:colour,i?navy:white)
 }
 // The standard race gantry already supplies chevrons on tight turns.
 for(let t=s-27;t<s+28;t+=3)if(Math.abs(bend(t))>.016)return;
 const g=group(root);
 for(let j=-1;j<=2;j++){
  const b=along(g,s+j*8,side*11.8);
  box(b,metal,0,.77,0,.17,3,.15);
  box(b,white,0,1.8,0,2.1,1.85,.25);
  for(const k of [-1,1])box(b,gp?red:pine,0,1.8+k*.35,.16,1.46,.36,.09).rotation.z=k*side*.59
 }
 batch(g);g.range=196
}
function raceDay(root,gp){
 // Timing pylon on the pit straight. The panels are fixed signage.
 const pylon=lot(root,gp?196:153,-21);
 box(pylon,metal,0,8,0,1,16,1);
 const hue=gp?navy:pine;
 box(pylon,hue,0,14,0,3.7,13,3.7);
 for(let j=0;j<8;j++){
  const y=9+j*1.31;
  box(pylon,0xffb633,0,y,0,3.82,.48,3.82,0,-1);
  for(let k=0;k<4;k++)box(pylon,hue,.77*k-1.2,y,0,.15,.48,3.88)
 }
 box(pylon,white,0,20.8,0,4.04,.6,4.04);
 batch(pylon);
 const side=group(pylon);side.rotation.y=PI/2;
 label(side,'LAP',0,19.43,1.94,3.5,1.82,hue,white);
 // Marshal points and green flags. Choose flat verges with clear sightlines.
 const locations=gp?[600,745,1490,1820,2030,2660,3090,3490,3690,3970,4490,4900,5160,5500]:
 [664,914,1154,1450,1590,1950,2320,2580,2840,3020,3350];
 for(const [i,s] of locations.entries()){
  const g=lot(root,s,i%2?19:-20);
  box(g,hue,0,2,0,4.2,4,3.6);
  box(g,white,0,3.69,0,4.27,.31,3.67);
  for(let k of [-1,1])for(let j of [-1,1])box(g,white,k*1.97,5,j*1.6,.14,2.1,.14);
  box(g,white,0,6,0,5,.34,4.4);
  for(let x of [-.87,.87]){
   box(g,0xed6317,x,4.55,1,.71,1.08,.64);
   box(g,0x783f2c,x,5.28,1,.44,.45,.44);
   box(g,white,x,5.5,1,.54,.17,.56)
  }
  cyl(g,metal,2.43,5,.54,.093,10,.093,6);
  box(g,pine,2.43,9.16,1.96,.07,1.51,2.84);
  batch(g);g.range=260
 }
 if(!gp)return;
 // British summer race weekend. Tent villages sit behind the catch fence.
 for(let s of [527,698,1543,1910,2040,3370,3620,4050,4580,5060,5240]){
  const g=lot(root,s,-49);
  for(let x=-42;x<=42;x+=14){
   box(g,white,x,2,0,12,4,11);
   box(g,glass,x,3,5.55,9,1,.1);
   cyl(g,x%28?white:blue,x,5.71,0,9,3.46,.16,4).rotation.y=PI/4;
   if(x%28===0){
    cyl(g,metal,x,6.48,6.9,.095,13,.095,6);
    box(g,x===0?red:navy,x+1.8,12,6.9,3.62,2.1,.08)
   }
  }
  batch(g);g.range=385
 }
}
export function ukWorld(root){
 const gp=current===SILVERSTONE,random=seeded(gp?5891:3800);
 surfaces(root,gp);pits(root,gp);
 const stands=gp?
 [[-42,-1],[0,-1],[42,-1],[84,-1],[126,-1],[280,-1],[350,-1],[912,-1],[2170,1],[2370,-1],[2440,-1],
  [2720,-1],[2762,-1],[2804,-1],[3190,-1],[3232,-1],[3900,-1],[4280,-1],[5360,-1],[5700,-1],[5750,-1]]:
 [[-67,-1],[-25,-1],[17,-1],[220,-1],[461,-1],[1780,-1],[1826,-1],[2050,1],[3170,-1],[3574,-1],[3620,1]];
 const stand=grandstand(gp,random);
 for(const [s,side] of stands){
  const g=lot(root,s,side*(Math.abs(bend(s))>.009?33:23));
  g.data=stand.data
 }
 const corners=gp?[
  [375,'ABBEY'],[874,'VILLAGE'],[1128,'THE LOOP'],[1381,'AINTREE'],[2155,'BROOKLANDS'],[2360,'LUFFIELD'],
  [2560,'WOODCOTE'],[3247,'COPSE'],[3880,'MAGGOTTS'],[4070,'BECKETTS'],[4416,'CHAPEL'],[5325,'STOWE'],
  [5618,'VALE'],[5730,'CLUB']
 ]:[[454,'MADGWICK'],[1000,'FORDWATER'],[1317,"ST MARY'S"],[1819,'LAVANT'],[3126,'WOODCOTE'],[3572,'CHICANE']];
 for(const [s,title] of corners)boards(root,s,title,gp);
 if(gp){
  flyover(root,1660,'WELLINGTON STRAIGHT');
  flyover(root,2950,'SILVERSTONE');
  flyover(root,4690,'HANGAR STRAIGHT');
  const paddock=lot(root,2840,37);
  box(paddock,silver,0,4,0,144,8,18);
  box(paddock,navy,0,8.3,0,146,.67,19);
  for(let i=-65;i<72;i+=10){
   box(paddock,glass,i,4.1,9,9,5.4,.3);
   box(paddock,red,i,6.7,9,9,.35,.45)
  }
  batch(paddock);label(paddock,'NATIONAL PITS',0,7.6,9.7,21,2.45,blue,white)
 }else{
  controlTower(root);house(root);
  for(let i=0;i<5;i++)plane(root,240+i*25,38+i*2,[red,white,blue,0xfabe29,pine][i]);
  // White canvas marquees along the paddock and Lavant enclosure.
  for(let s of [2080,2210,3390,3480]){
   const g=lot(root,s,s<3200?-43:41);
   for(let x=-32;x<=32;x+=16){
    box(g,cream,x,3,0,15,6,11);
    cyl(g,white,x,8,0,11,4,.05,4).rotation.y=PI/4;
    box(g,pine,x,5,5.55,13,1.3,.16)
   }
   batch(g)
  }
 }
 raceDay(root,gp);wood(root,gp,random);
 return {}
}
