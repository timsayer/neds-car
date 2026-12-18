// https://www.realnz.com/en/experiences/day-cruises/tss-earnslaw-lake-cruises/
// https://southlandnz.com/places-to-visit/northern-southland/mossburn/
// https://nzta.govt.nz/projects/homer-tunnel-safety-improvements
import {group,box,ball,rod,cyl,faces,batch,PI,TAU} from './render.js';
import {frame,along} from './track.js';
import {sign} from './roadsigns.js';
import {seeded} from './ribbons.js';
import {prop} from './pacificland.js';
import {falls,seabirds} from './pacificplaces.js';
const {sin,cos}=Math,both=[-1,1],red=0xb52d27,cream=0xf6deac,white=0xfaf9e9,wood=0x8e5f3b,blue=0x19354b,gold=0xd7a144,black=0x20242a;
function boat(g,steam){
 const col=steam?black:blue;
 const main=steam?cream:white;
 box(g,col,0,.54,0,8,2,26);
 for(let k of both){
  const z=k*13;
  for(let s of both)faces(g,col,[[s*4,-.37,z],[s*4,1.54,z],[0,1.8,z+k*6],[0,-.37,z+k*4]],[0,1,2,2,3,0]);
  faces(g,cream,[[4,1.54,z],[-4,1.54,z],[0,1.8,z+k*6]],[0,1,2]);
  box(g,main,0,2.46,k*10,7.5,2.41,4.81);
  box(g,blue,0,2.64,k*12.41,6,1.5,.1);
  for(let i=-2;i<3;i++)box(g,main,i*1.37,2.57,k*12.5,.14,1.9,.21)
 }
 for(let level=0;level<2;level++){
  const y=2.72+level*2.47;
  box(g,white,0,y-1.15,0,8.35,.25,26);
  box(g,main,0,y,0,6.9,2.19,level?14:22);
  for(let k of both){
   for(let i=level?-4:-6;i<=(level?4:6);i++){
    box(g,blue,3.45*k,y+.07,i*1.63,.11,1.28,1.14);
    box(g,main,4*k,y-.15,i*1.76,.13,2,.13)
   }
   box(g,red,4.03*k,y-.4,0,.17,.15,25)
  }
 }
 box(g,main,0,6.29,0,7.48,.25,15);
 box(g,blue,0,5.26,7.05,5.8,1.34,.11);
 if(steam){
  cyl(g,red,0,9,0,1.27,6,1.27,10);
  cyl(g,black,0,12,0,1.36,1,1.36,10);
  for(let z of [-10,10]){
   rod(g,wood,[0,3,z],[0,14,z],.16,.1,7);
   for(let k of both)rod(g,black,[0,14,z],[3.9*k,4,z+2],.055)
  }
 }else{
  box(g,red,0,7.12,-5,3.84,1.84,2.25);
  box(g,white,0,8.1,3,.17,4.2,.17);
  box(g,white,0,9.86,3,2.64,.18,.19)
 }
}
function steamCloud(g,at,tick){
 const steam=[];
 for(let i=0;i<7;i++){
  const p=group(g);ball(p,i%2?0xc7c8c3:0xe7e4d8,0,0,0,1.33,.91,1,.02,7);
  steam.push(batch(p))
 }
 tick.push(t=>steam.forEach((p,i)=>{
  const u=(t*.53+i/7)%1;
  p.position.set(at[0]+u*u*6,at[1]+u*8,at[2]-u*2);
  p.scale.setScalar(.2+1.5*sin(u*PI))
 }))
}
function railway(g){
 for(let k of both)box(g,0x5e696f,k*1.1,.19,0,.21,.19,128);
 for(let i=0;i<80;i++)box(g,0x634634,0,.06,1.6*i-64,4.2,.26,.41);
 const q=group(g,0,0,14);
 box(q,red,0,1.36,0,4.3,.64,15);
 box(q,black,0,3.54,-5,4,4.52,4);
 box(q,black,0,5.96,-5,4.65,.3,4.24);
 for(let k of both){
  box(q,0xffd986,k*1.99,4.35,-4.62,.2,1.51,1.87);
  box(q,gold,k*2,2.68,-4,.16,.16,2.85)
 }
 cyl(q,black,0,3.25,2.16,1.64,10.85,1.64,16).rotation.x=PI/2;
 for(let z of [-2,1,4,7])cyl(q,gold,0,3.25,z,1.67,.19,1.67,16).rotation.x=PI/2;
 cyl(q,black,0,5.4,6.15,.78,2.33,1.02,12);
 cyl(q,black,0,6.72,6.15,1.16,.36,1.16,12);
 cyl(q,gold,0,5.05,1.6,.79,.84,.79,12);
 ball(q,0xffec8c,0,4.45,7.67,.41,.41,.36,-1,8);
 for(let k of both){
  for(let z of [-4,-1,2,5]){
   cyl(q,black,1.95*k,1.47,z,1.24,.38,1.24,12).rotation.z=PI/2;
   cyl(q,red,2.18*k,1.47,z,.86,.18,.86,12).rotation.z=PI/2;
   cyl(q,0xd2bb90,2.27*k,1.47,z,.39,.2,.39,12).rotation.z=PI/2
  }
  box(q,0xcee0de,k*2.43,1.47,.5,.18,.16,9.3)
 }
 for(let j=0;j<3;j++){
  const z=2-j*14.7;
  box(g,red,0,3.1,z,4,4,13.6);
  box(g,cream,0,3.9,z,4.1,1.92,13.64);
  box(g,0x5c4842,0,5.15,z,4.48,.52,14);
  for(let k of both){
   for(let n=-3;n<=3;n++)box(g,blue,k*2.1,3.89,z+n*1.79,.13,1.46,1.41);
   for(let n of [-5,-4,4,5])cyl(g,black,k*1.86,.88,z+n,.69,.31,.69,10).rotation.z=PI/2
  }
 }
}
function turbine(q,tick,phase){
 q.scale.setScalar(.61);
 const col=0xfefcf7,g=group(q);
 cyl(g,col,0,17,0,1.34,39,.74,9);
 box(g,col,0,36.41,0,2.24,1.84,4);
 batch(g);
 const fan=group(q,0,36.41,2.43);
 ball(fan,col,0,0,0,1.25,1.25,1.37,.02,8);
 for(let i=0;i<3;i++){
  const blade=group(fan);blade.rotation.z=i*TAU/3;
  faces(blade,col,[[-.52,0,0],[-1.08,4,0],[.24,18,0],[.52,0,0]],[0,1,2,2,3,0]);
  box(blade,col,0,2,0,.92,4,.53)
 }
 batch(fan);
 tick.push(t=>{fan.rotation.z=phase-t*.69})
}
function jetty(g){
 box(g,wood,0,-.31,0,29,.5,4.6);
 for(let k of both){
  box(g,white,0,.9,k*2.21,29,.15,.18);
  for(let j=-7;j<=7;j++)box(g,0x615343,j*2,-3,k*2.21,.27,8.21,.24)
 }
}
function lodge(g){
 box(g,white,0,3,0,17,7,10);
 box(g,blue,0,6.5,0,19,.39,13);
 box(g,0x317477,0,4,5.12,15,3,.38);
 box(g,0x47555b,0,4,5.38,16.1,.14,.22);
 for(let n of [-1,1]){
  for(let j of [-5,-3,-1,1,3,5])box(g,white,j,4,5.34,.16,3,.19);
  box(g,wood,7.5*n,3,6.2,.48,6.44,.54);
  box(g,0x317477,8.52*n,4,0,.13,2.87,8)
 }
}
function shelter(g){
 for(let k of both){
  box(g,wood,k*3.89,1.74,0,.32,3.87,4);
  box(g,0x304a43,k*2.18,4.56,0,5.12,.22,6).rotation.z=-k*.45;
  box(g,wood,k*4,1.23,1.89,.21,3.79,.22)
 }
 box(g,wood,0,2.34,-1.94,8,4.7,.27);
 box(g,cream,0,2,-1.78,5.66,1.97,.28);
 box(g,wood,0,.71,.48,7,.26,1.11);
 box(g,wood,0,.36,.48,4,.71,.64)
}
function tunnel(g){
 const stone=0x495160,slate=0x3b4250;
 box(g,slate,0,12,0,23,4,152);
 for(const k of both){
  box(g,stone,k*10.61,5.2,0,3.51,11,152);
  box(g,0xc0bcb9,k*8.88,.69,0,.77,1.72,152);
  box(g,slate,k*8.42,8.43,0,5,1.52,152).rotation.z=-k*.84;
  for(let j=0;j<=16;j++){
   const z=76-9.5*j;
   box(g,0x697280,8.81*k,3.21,z,.54,6.67,.42);
   box(g,0x697280,k*7.14,7.62,z,5.41,.45,.42).rotation.z=-k*.84;
   box(g,0x697280,k*2.64,9.58,z,5.41,.43,.42);
   box(g,0xffd351,k*8.39,1.33,z,.16,.28,1.4,0,-1);
   box(g,0xffecbe,k*4.4,9.4,z-1,.51,.31,2,0,-1)
  }
  box(g,0xc8ced0,k*10.37,4.8,76.51,3.96,10.91,2.93);
  for(let i=0;i<8;i++)box(g,i%2?0xffbf32:black,k*9.53,i*.78+.44,78.02,1.25,.71,.32);
  box(g,0x292f33,k*9.43,6.59,78.23,1.26,2.6,.54);
  for(let j=0;j<2;j++)ball(g,j?0x422930:0x1dff79,k*9.43,6.04+j*1.2,78.58,.44,.44,.14,-1,8);
  // Broken granite overhangs behind the portal, clear of the travel lanes.
  for(let n=0;n<5;n++){
   const z=72-33*n;
   const v=[[k*9,8,z],[k*14,3,z+4],[k*26,1,z+6],[k*42,72,z+5],[k*2,35,z+4],[k*13,5,z-42],[k*1,22,z-25]];
   faces(g,[0x5d6668,0x384857,0x445563][n%3],v,[0,1,4,1,2,3,3,4,1,4,5,6,0,4,6],.04)
  }
 }
 box(g,0xbcc4c1,0,10.29,77,25,3.47,2);
 box(g,0x9ca9a5,0,12.32,77,26,.54,2.44)
}
function camper(g,c){
 box(g,white,0,1.56,0,3.03,2.66,7.2);
 box(g,c,0,1.03,0,3.08,.52,7.26);
 box(g,blue,0,1.98,3.63,2.78,1.03,.08);
 box(g,white,0,3.05,-.3,3.17,.39,7.11);
 for(let k of both){
  box(g,blue,k*1.55,2.18,-.37,.12,.93,5.9);
  for(let j of [-1,1])cyl(g,black,1.53*k,.49,j*2.44,.56,.3,.56,8).rotation.z=PI/2
 }
}
function shelterTent(g,c){
 for(let k of both){
  box(g,c,k*.91,1.2,0,3.37,.19,5).rotation.z=-k*.98;
  faces(g,k===1?blue:c,[[-1.85,0,k*2.5],[0,2.6,k*2.5],[1.85,0,k*2.5]],[0,1,2])
 }
}
// A steep, double-edged fiord wall. The distinct central summit is cut
// from triangular faces rather than a scaled conical mountain.
function mitre(g){
 const ridge=[[-63,0,-45],[-40,34,-33],[-33,26,-19],[-11,56,-8],[7,86,0],[12,75,4],[30,35,-16],[44,28,-7],[65,0,0]];
 const skirt=ridge.map(([x,y,z],i)=>[x*1.27,2+y*.38,19+z*.35+13*sin(i*2.37)]);
 const bottom=ridge.map(([x,y,z],i)=>[x*1.34,-2,44+9*sin(i*2.1)]);
 for(let i=0;i<ridge.length-1;i++){
  const a=ridge[i],b=ridge[i+1],c=skirt[i+1],d=skirt[i],e=bottom[i],f=bottom[i+1];
  const cap=a.map((x,k)=>x*.83+d[k]*.17),q=b.map((x,k)=>x*.83+c[k]*.17);
  faces(g,[0x516478,0x57626a,0x364953][i%3],[cap,q,d],[0,1,2]);
  faces(g,[0x3b5d55,0x788683,0x547877][i%3],[q,c,d],[0,1,2]);
  faces(g,i>=3&&i<6?0xe1edf1:0x56636e,[a,b,q,cap],[0,1,2,0,2,3]);
  faces(g,[0x244c46,0x2c5c4d,0x3a6a55][i%3],[d,c,e],[0,1,2]);
  faces(g,0x416450,[c,e,f],[0,1,2])
 }
}
export function fiordland(root,stops,tick){
 const r=seeded(649);
 const site=(j,o=0,x=0,y=0,angle=0)=>{
  const p=along(root,stops[j].s+o,x,y);p.rotation.set(0,p.rotation.y+angle,0);return p
 };
 const make=(j,o,x,y,t,fn,...args)=>{const g=site(j,o,x,y,t);fn(g,...args);batch(g).range=485;return g};
 const add=(j,o,x,y,name,w,H=w,d=w,yaw=0)=>prop(root,name,r()*4|0,frame(stops[j].s+o).at(x,y),w,yaw,H,d,458);
 make(0,67,33,-3.18,-.35,boat,true);
 steamCloud(site(0,67,33,-3.18,-.35),[0,12.2,0],tick);
 make(0,36,25,-.6,0,jetty);
 for(let i=0;i<5;i++){
  if(i!==2)add(0,15*i,-21,0,'lodge',1.25,1.12,1.22);
  add(0,15*i,-13,0,'tree',.71)
 }
 make(0,30,-22,0,.53,lodge);
 sign(site(0,25,-19,5.68,.53),'LAKE CRUISES',10,1.22);
 for(let j of [1,12,14,15]){
  for(let i=-3;i<=3;i++){
   const k=j===1?-1:i%2?1:-1;
   if(j===14&&i<3&&i>=-1||j===15&&i===0||j===12&&i===0)continue;
   add(j,i*24,k*(32+r()*9),-6,'rock',18,30+r()*35,24);
   if(j!==15)add(j,i*24,k*17,0,'pine',1.24,1+r()*.67,1.42)
  }
 }
 make(2,0,-20,0,0,railway);
 steamCloud(site(2,0,-20),[0,6.95,20.15],tick);
 make(2,46,-27,0,.4,lodge);
 sign(site(2,40,-24,4.25,.4),'KINGSTON FLYER',11.9,2.05,0x8e2732);
 add(3,28,-26,0,'shed',1.6);
 add(3,49,-32,0,'lodge',1.27);
 for(let i=0;i<9;i++){
    const v=site(3,16+i*4,-15,.9,0);
    cyl(v,0xe3c566,0,0,0,1.4,2.24,1.4,11).rotation.z=PI/2;
    for(let a of both)cyl(v,0xad8b32,a*.51,0,0,1.42,.09,1.42,11).rotation.z=PI/2;
    batch(v)
 }
 for(let n=0;n<22;n++)add(3,-57+r()*127,14+r()*13,-.05,'sheep',.83+r()*.6,1.09,1.22,r()*TAU);
 make(4,44,0,0,0,q=>{
  for(let k of both){
   for(let n=-4;n<=4;n++)box(q,0x597687,k*8.46,.49,n*4,.29,1.29,.26);
   box(q,0xdce7dd,k*8.45,1,0,.35,.27,36);
   for(let j of both){
    box(q,white,k*8.83,.86,j*18,.93,2.18,.35);
    for(let n=0;n<3;n++)box(q,black,k*8.83,.29+n*.62,j*18,.96,.29,.39)
   }
  }
 });
 for(let j of [6,11,16])seabirds(site(j,42,-15),tick,3);
 for(let k of both){
  add(4,-38,24*k,0,'tree',1.57);
  add(4,71,21*k,0,'tree',1.27);
  add(4,18,17*k,-.2,'tree',1.19);
  add(4,56,22*k,-3.7,'rock',7,4.48,6);
  add(4,-49,42*k,0,'lodge',1.45);
 }
 for(let i=0;i<23;i++){
  const o=-75+6*i;
  add(8,o,13+r()*12,-.12,'tuft',1.5,1.58,1.24);
  add(8,o,-11-r(),-.18,'tuft',.93,1.12,1.06);
  if(i%3===0)add(8,o,-23,-2.4,'rock',2.4,1.91,2.22)
 }
 for(let k of both)for(let i=0;i<4;i++)turbine(site(5,i*39-66,k*(27+(i%2)*17),-.51,-k*.65),tick,r()*TAU);
 add(5,30,23,0,'shed',1.7);
 make(6,19,-25,-1.14,0,jetty);
 make(6,44,-34,-4,.24,boat,false);
 make(6,37,23,0,-.68,lodge);
 for(let i=0;i<5;i++){
  add(6,-68+i*16,21,0,'lodge',1.05);
  add(6,-63+i*16,13,0,'tree',.65)
 }
 make(7,7,-24,-1.6,0,jetty);
 for(let i=0;i<4;i++)add(7,29+i*13,-31,-8,'sail',1.61,1.61,1.61,r()*1.6);
 for(let i=-3;i<=3;i++)add(7,i*21,22,0,i%3?'pine':'tree',1.27+r()*.43);
 const dock=site(9,41,-16,-.94,PI/2);
 jetty(dock);batch(dock);
 const stand=site(9,23,-21,-.12,.35);
 for(let k of both)box(stand,wood,k*4,-.75,0,.24,4.35,.32);
 batch(stand);
 const letters=sign(site(9,23,-21,.48,.35),'MIRROR LAKES',11,2.2,0x1c6044);letters.rotation.x=PI;
 const replica=sign(site(9,23,-21,-1,.35),'MIRROR LAKES',11,1.56,0x216d70,0xa8c6c8);replica.rotation.x=-PI*.42;
 for(let n=0;n<33;n++)add(9,r()*128-62,-11-r(),-.26,'tuft',.8,1.34,1);
 make(10,30,-23,0,.62,shelter);
 for(let k=0;k<4;k++){
  make(10,8+k*14,18,0,-.48,camper,k%2?red:0x1c79a4);
  make(10,5+k*14,25,0,-.29,shelterTent,[0xffb938,0xc73d31,0x36957b,0x2380a7][k])
 }
 for(let j of [9,10,11])for(let i=0;i<11;i++){
  add(j,15*i-74,j===10?-37:25,-.18,'tree',1.74,1.41,1.63);
  if(j!==10&&i!==5)add(j,15*i-77,16,0,'pine',1.12,1.2+r()*.4,1.13)
 }
 for(let n=0;n<7;n++)add(11,18*n-64,-21,-5,'rock',5,4+r()*3,5);
 make(12,32,17,0,-.71,shelter);
 make(13,0,0,0,0,tunnel);
 sign(site(13,-78.21,0,10.39),'HOMER TUNNEL',13.7,2.51,0x1a4036);
 for(let k of both){
  add(13,-4,k*37,-6,'snow',27,96,79);
  add(13,-70,k*27,-7,'rock',16,38,18);
  add(13,-59,k*45,-7,'rock',24,50,22);
  add(13,-72,k*18,-3,'rock',8,22,8);
  add(13,0,k*29,-4,'rock',18,58,80);
  add(13,0,k*7,44,'snow',24,81,81)
 }
 make(14,30,-25,-.4,.49,falls,31);
 add(14,52,-32,-7,'rock',18,65,22);
 make(15,0,0,0,0,q=>{
  for(let k of both){
   for(let i=-11;i<12;i++)box(q,cream,k*8.51,.46,i*4,.24,1.47,.24);
   for(let h of [.4,1.18])box(q,wood,k*8.51,h,0,.32,.19,91);
   box(q,0x665948,k*8.56,-.73,0,.55,1.72,94)
  }
 });
 make(16,46,-25,-.56,0,jetty);
 make(16,71,-36,-1.51,.41,boat,false);
 make(16,101,-52,-1.8,-.08,mitre).scale.set(.68,.50,.83);
 make(16,47,26,0,-.58,lodge);
 for(let n=0;n<4;n++)add(16,-40+n*17,21,0,'pine',1.11);
 for(let k of both)add(16,219,k*137,-6,'range',86,96,114)
}
