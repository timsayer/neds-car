// Original low-poly London silhouettes. The units inside each model are metres.
// The track projection and scene registration handle scale and road clearance.
import {box,cyl,ball,rod,quad,group,PI} from './render.js';
import {lettering} from './londonstreet.js';
const stone=0xe2d4b7,light=0xffedcf,slate=0x484c59,brick=0x9b513b,clay=0xb66c49,
 iron=0x283840,glass=0x31546a,blue=0x50819a,tin=0xa7b9c0,gold=0xfac047,copper=0x52988b;
const signs=[-1,1];
function block(p,c,w,d,h,x=0,z=0,y=0){box(p,c,x,y+h/2,z,w,h,d)}
function face(p,x,z,a){const g=group(p,x,0,z);g.rotation.y=a;return g}
function bays(p,w,d,h,n,m,c=stone){
 block(p,c,w,d,h);
 for(const side of signs){
  const f=face(p,0,side*d/2,side===1?0:PI);
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)
   box(f,glass,((i+.5)/n-.5)*w,h*(j+.51)/m,.09,w/n*.54,h/m*.56,.24);
 }
 for(let a of [1,h-1,h])box(p,light,0,a,0,w+1,.74,d+1)
}
function portico(p,z,w,h,n){
 for(let j=0;j<n;j++){
  const x=w*(j/(n-1)-.5)*.88;
  cyl(p,light,x,h/2,z,1.15,h,.92,9);
  for(let y of [.65,h-.74])box(p,stone,x,y,z,2.6,1.36,2.6);
 }
 box(p,light,0,h,z,w,1.5,5);
 const a=[-w/2,h+.6,z+2.51],b=[w/2,h+.6,z+2.51],c=[0,h+w*.18,z+2.51];
 quad(p,stone,a,b,c,c);
 for(let q of [a,b])rod(p,light,q,c,.61,.03,5)
}
function church(p,kind){
 const round=kind===2,gothic=kind===0||kind===3;
 const wall=gothic?0xb4a28d:stone;
 if(round){
  cyl(p,stone,0,8,13,12,16,12,16);cyl(p,slate,0,20,13,13,9,0,16);
  for(let i=0;i<12;i++){
   let a=i*PI/6;box(p,glass,11.94*Math.sin(a),9,13+11.94*Math.cos(a),2,7,.3).rotation.y=a
  }
  const nave=group(p,0,0,-14);bays(nave,18,32,16,4,2);block(nave,slate,18,32,2,0,0,16);return
 }
 const h=gothic?19:16,d=kind===0?60:34;
 block(p,wall,18,d,h);block(p,slate,18,d,2,0,0,h);
 for(const k of signs){
  for(let i=0;i<7;i++){
   const z=((i+.5)/7-.5)*d;
   box(p,glass,k*9.07,10,z,.39,10,d/12);
   box(p,light,k*9.31,10,z+d/15,1.32,20,.78)
  }
  box(p,slate,k*4.52,h+3,0,10.9,.65,d+.9).rotation.z=-k*.48
 }
 if(kind===0)block(p,wall,37,13,18,0,-6);
 if(kind===1)portico(p,d/2+3,24,16,6);
 const tower=group(p,0,0,kind===0?-6:d/2-4);
 const high=[48,34,0,40,32][kind];
 block(tower,wall,12,12,high);
 for(const k of signs)for(let j of [-3,0,3]){
  box(tower,iron,k*6.06,high-7,j,.22,8,1.43);
  box(tower,iron,j,high-7,k*6.06,1.43,8,.22)
 }
 for(const y of [22,high-1])box(tower,light,0,y,0,13,1.25,13);
 for(const k of signs)for(const m of signs)cyl(tower,stone,k*5.5,high+1,m*5.5,1.1,8,.18,5);
 if(kind===0)return;
 if(kind===4){
  for(let i=0;i<3;i++){
   cyl(tower,light,0,high+3+i*5,0,5-i,5,4-i,8);
   cyl(tower,slate,0,high+5+i*5,0,5.6-i,.67,5.6-i,8)
  }
 }
 const y=high+(kind===4?15:0);
 cyl(tower,kind===3?copper:slate,0,y+11,0,5.2,22,.08,8);
 ball(tower,gold,0,y+22,0,.8,.8,.8,0,6)
}
function cityHall(p){
 for(let i=0;i<11;i++){
  const r=19+6*Math.sin(i*.314),x=i*.8-4;
  cyl(p,i%3?blue:glass,x,2+i*4,0,r,4,r+.4,28,.28);
  cyl(p,tin,x,4+i*4,0,r+.55,.43,r+.55,28);
 }
 for(let k of signs)for(let j=-2;j<=2;j++)rod(p,tin,[j*5-4,1,16*k],[j*5+4,43,17*k],.31);
}
function oxo(p){
 bays(p,84,19,28,18,5,0xa46a4f);
 for(let i of signs)block(p,light,4,21,32,i*38);
 block(p,stone,11,11,30,0,0,28);
 for(let n=0;n<4;n++){
  const f=face(p,0,0,n*PI/2);
  for(let y of [37,51]){
   for(let j=0;j<14;j++){
    const a=j*PI/7,b=a+PI/7;
    rod(f,iron,[2.7*Math.cos(a),y+2.7*Math.sin(a),5.7],[2.7*Math.cos(b),y+2.7*Math.sin(b),5.7],.61,.03,5)
   }
  }
  for(let i of signs)rod(f,iron,[-2.55,44+2.5*i,5.7],[2.55,44-2.5*i,5.7],.69,.02,5)
 }
 block(p,light,13,13,1,0,0,57);block(p,slate,8,8,2,0,0,58)
}
function tower(p,type){
 if(type===0){
  for(let [y,h,r,c] of [[0,42,6,tin],[42,32,9,glass],[74,22,6,tin],[96,21,8,iron],[117,24,5,stone],[141,18,10,glass],[159,18,6,tin],[177,12,1,iron]])cyl(p,c,0,y+h/2,0,r,h,r,16);
  for(let y=46;y<159;y+=5)cyl(p,y===156?gold:stone,0,y,0,y<76?9.3:y<120?8.5:10.4,1,undefined,16);
  for(let j=0;j<7;j++)ball(p,tin,7*Math.sin(j),81+4*j,7*Math.cos(j),3,3,3,.1,8);
 }else if(type===1){
  for(let i=0;i<3;i++){
   const f=face(p,0,0,i*PI*2/3),h=178-i*14;
   block(f,glass,21,27,h,0,8);
   for(let y=5;y<h;y+=5)box(f,tin,0,y,8,21.6,.49,27.4);
   block(f,slate,17,22,4,0,8,h)
  }
 }else if(type===2){
  for(let [x,z,w,d,h] of [[0,0,32,40,273],[15,10,17,33,255],[-16,-3,16,32,237],[0,-18,22,21,265]]){
   block(p,blue,w,d,h,x,z);
   for(let j=1;j<9;j++)box(p,0x89b7c4,x-w*.5+j*w/9,h/2,z,.62,h,d+.44);
   for(let y=6;y<h;y+=8)box(p,glass,x,y,z,w+.5,.76,d+.55);
   block(p,tin,w+1,d+1,2,x,z,h)
  }
 }else{
  block(p,glass,30,36,72);
  for(let y=4;y<74;y+=5)box(p,tin,0,y,0,32,1.2,38);
  for(let s of signs)for(let j of [-1,0,1]){
   let h=65+12*(j+1),x=s*17,z=j*15;
   cyl(p,tin,x,h/2,z,4,h,4,10);
   for(let k of [-1,1])cyl(p,slate,x+4*s,h/2,z+1.63*k,.87,h+2,.87,7);
   for(let y=6;y<h;y+=6)cyl(p,light,x,y,z,4.3,.61,4.3,10);
   rod(p,brick,[x,h,z],[x+6*s,h+8,z],.73)
  }
 }
}
function county(p){
 bays(p,115,22,26,23,4);
 for(let s of signs){
  let g=group(p,53*s,0,13);bays(g,18,46,30,4,5);
  block(g,slate,18,46,4,0,0,30);cyl(g,stone,0,38,13,6,10,6,10);
  ball(g,copper,0,43,13,6.2,5.8,6.2,0,9)
 }
 for(let j=-7;j<=7;j++){
  const a=j*.158,x=39*Math.sin(a),z=41-29*Math.cos(a);
  const g=group(p,x,0,z);g.rotation.y=-a;
  block(g,stone,6,5,24);box(g,glass,0,14,2.6,3,13,.2);block(g,slate,6,6,4,0,0,24);
  cyl(g,light,2.61,9,3.5,.61,18,.55,7)
 }
}
function market(p){
 bays(p,92,35,10,18,2,0xc0ac85);
 for(let j of [-1,0,1]){
  const g=group(p,j*30,0,0);
  for(let s of signs){
   box(g,0x75a4a3,s*7.1,15,0,16,.55,36).rotation.z=-s*.45;
   for(let z of [-18,-9,0,9,18])rod(g,iron,[0,18.5,z],[s*15,11.6,z],.45)
  }
 }
 lettering(p,'COVENT GARDEN',0,10,18.4,29,3.3,iron,gold)
}
function palace(p){
 bays(p,66,24,17,11,3,brick);
 for(const k of signs)for(const side of signs){
  const x=k*(side<0?9:30);
  block(p,clay,6,9,25,x,13);
  for(let j=-1;j<=1;j++)block(p,stone,1.36,10,1.8,x+j*2.3,13,25);
  cyl(p,brick,x,26,10,1.23,9,1.15,8)
 }
 block(p,iron,8,1,9,0,12.5);cyl(p,slate,0,14,12.5,2.4,.65,2.4,16).rotation.x=PI/2
}
function needle(p){
 block(p,slate,5,5,2);cyl(p,0xb99074,0,12,0,1.9,20,1.19,4);cyl(p,0xbd8b62,0,23,0,1.22,2,0,4);
 for(let s of signs){block(p,iron,3,6,1.5,6*s);ball(p,iron,6*s,2.24,1.93,1.18,1.49,1.32,0,7)}
}
function imax(p){
 cyl(p,slate,0,12,0,23,24,23,32);
 for(let j=0;j<32;j++){
  const f=face(p,0,0,j*PI/16);
  box(f,[0x4267ac,0xc3494a,0x277683,0xd2a03d][Math.floor(j/8)],0,13,23.1,4.45,15,.31);
  box(f,light,2.22,13,23.34,.16,16,.22);
  if(j%8===4)lettering(f,'IMAX',0,14,24.2,8,3.4,iron,light)
 }
 for(let y of [5,21,24])cyl(p,tin,0,y,0,23.6,.7,23.6,32)
}
function bell(p){
 bays(p,42,29,24,8,4,stone);block(p,slate,41,28,4,0,0,24);
 cyl(p,stone,0,33,0,8,13,8,16);ball(p,copper,0,39,0,9,10,9,.12,12);
 cyl(p,light,0,51,0,2.8,5,2.8,10);ball(p,gold,0,56,0,1.36,3.54,1.36,.18,8);
 rod(p,gold,[-4.6,57,0],[4.6,57,0],.46);for(let s of signs)cyl(p,gold,s*4.3,55,0,.94,1,.16,8)
}
export function moreLondon(city){
 const add=(name,a,b,yaw,fn)=>{
  city.landmark(name,a,b,yaw,20,fn);
  city.sights.at(-1).secondary=true
 };
 add('Former City Hall',51.50435,-.078653,290,cityHall);
 add('Southwark Cathedral',51.506125,-.08958,255,p=>church(p,0));
 add('OXO Tower Wharf',51.50824,-.108317,0,oxo);
 add('BFI IMAX',51.504821,-.113629,0,imax);
 add('County Hall',51.501996,-.118854,287,county);
 add('Cleopatra’s Needle',51.508515,-.120316,135,needle);
 add('St James’s Palace',51.504497,-.137945,0,palace);
 add('St Martin-in-the-Fields',51.50883,-.126665,257,p=>church(p,1));
 add('Covent Garden Market',51.511989,-.122715,140,market);
 add('Temple Church',51.51325,-.110222,265,p=>church(p,2));
 add('Old Bailey',51.5157,-.10193,97,bell);
 add('St Mary-le-Bow',51.513728,-.093552,331,p=>church(p,4));
 add('Royal Exchange',51.513628,-.087165,247,p=>{bays(p,39,54,19,7,3);portico(p,31,38,16,8);cyl(p,stone,0,27,-17,4,17,3.8,8);cyl(p,copper,0,42,-17,4,13,.2,8)});
 add('Bank of England',51.51402,-.08861,167,p=>{bays(p,78,59,27,14,5,0xc6b696);portico(p,32,46,18,10);for(let k of signs)block(p,stone,15,64,31,k*34);block(p,slate,62,49,5,0,0,27)});
 add('Tower 42',51.515216,-.083906,66,p=>tower(p,1));
 add('22 Bishopsgate',51.51529,-.08288,189,p=>tower(p,2));
 add('Lloyd’s Building',51.513006,-.082428,173,p=>tower(p,3));
 add('All Hallows-by-the-Tower',51.509369,-.079312,273,p=>church(p,3));
 add('BT Tower',51.521442,-.138805,0,p=>tower(p,0));
 culturalLondon(add)
}

// Major sites off the route, positioned at the centroids of the OSM footprints.
function culturalLondon(add){
 add('British Museum',51.519359,-.127113,163,p=>{
  for(const k of signs){
   const wing=group(p,k*58,0,0);bays(wing,23,106,22,5,3);
   portico(wing,55,25,17,5)
  }
  for(const z of [-43,43])bays(group(p,0,0,z),94,20,20,16,3);
  portico(p,56,88,17,18);
  for(let j=0;j<6;j++)box(p,light,0,1.46-j*.25,58+j*.84,90+j*.86,.5,1.32);
  for(const k of signs)for(let j=0;j<6;j++){
   const x=k*(49+j*3.8);
   cyl(p,iron,x,1.3,61,.22,2.6,.22,6);
   ball(p,gold,x,2.8,61,.36,.4,.36,.03,6)
  }
  // The glass Great Court surrounds the circular Reading Room.
  ball(p,0xa4ced5,0,17,0,51,9,42,.21,18);
  for(let i=0;i<32;i++){
   const a=i*PI/16;
   rod(p,light,[Math.cos(a)*19,26,Math.sin(a)*19],[Math.cos(a)*48,20,Math.sin(a)*38],.35)
  }
  cyl(p,stone,0,14,0,19,28,19,24);ball(p,copper,0,28,0,19,5,19,.08,20)
 });
 add('Westminster Cathedral',51.49585,-.139463,310,p=>{
  bays(p,38,91,28,7,3,brick);
  for(let j=0;j<13;j++)box(p,stone,0,j*2+1,0,38.6,.64,91.5);
  for(const z of [-29,0,29]){cyl(p,clay,0,29,z,14,8,14,16);ball(p,copper,0,33,z,14.4,8,14.4,.08,16)}
  for(let i=-2;i<=2;i++){
   const x=i*6.4;
   box(p,iron,x,6,45.95,4.2,11.88,.55);
   cyl(p,iron,x,11.84,46.1,2.1,.72,2.1,14).rotation.x=PI/2;
   for(let j=0;j<=12;j++){
    const a=j*PI/12;
    box(p,j%2?stone:brick,x+Math.cos(a)*2.61,11.84+Math.sin(a)*2.61,46.31,1.03,.61,.76).rotation.z=a
   }
   box(p,light,x+3.18,6,46,1.04,12,1.18)
  }
  cyl(p,glass,0,21,46.1,5,.72,5,16).rotation.x=PI/2;
  for(let j=0;j<8;j++){
   const a=j*PI/4;
   rod(p,light,[0,21,46.6],[4.81*Math.cos(a),21+4.81*Math.sin(a),46.6],.21)
  }
  const t=group(p,-24,0,36);block(t,brick,11,11,74);
  for(let j=1;j<22;j++)box(t,light,0,j*3.1,0,11.5,.74,11.5);
  for(const k of signs)for(const x of [-3,0,3]){
   box(t,iron,x,68,k*5.74,1.8,7,.39);box(t,iron,k*5.74,68,x,.39,7,1.8)
  }
  cyl(t,stone,0,75,0,8,3,8,8);ball(t,copper,0,77,0,7,7,7,.08,10);
  rod(t,gold,[0,83,0],[0,88,0],.38);rod(t,gold,[-2,86,0],[2,86,0],.38)
 });
 add('Royal Opera House',51.512844,-.122519,124,p=>{
  bays(p,52,73,25,9,4);portico(p,39,36,21,6);
  block(p,slate,42,39,23,0,-8,25);
  for(let k of signs){
   for(let i=-4;i<5;i++)box(p,0x62646a,i*4.6,36,19.55*k-8,.53,22,.63);
   for(let j=0;j<5;j++)box(p,tin,21*k,43+j*.7,-8,.45,.28,30)
  }
  block(p,iron,43,40,.94,0,-8,48);
  for(let x of [-12,0,12])block(p,slate,7,17,1.5,x,-9,48.8);
  const hall=group(p,-36,0,1);block(hall,blue,20,66,15);
  cyl(hall,glass,0,15,0,10,66,10,16).rotation.x=PI/2;
  for(let z=-33;z<=33;z+=6){
   cyl(hall,tin,0,15,z,10.19,.44,10.19,16).rotation.x=PI/2;
   box(hall,light,-10.2,8,z,.53,16,.51)
  }
 });
 add('London Transport Museum',51.512005,-.121259,320,p=>{
  bays(p,41,52,14,8,2,brick);
  for(const k of signs){
   const hall=group(p,k*10.2,0,0);
   for(const side of signs)box(hall,blue,side*5.2,17,0,12,.93,52).rotation.z=-side*.51;
   for(let z=-26;z<=26;z+=4)for(const side of signs)
    rod(hall,iron,[0,20.5,z],[side*10.6,14.57,z],.29);
   quad(hall,glass,[-10,14,26],[10,14,26],[0,20,26],[0,20,26])
  }
  for(const k of signs){
   const side=face(p,k*20.5,0,k*PI/2);
   for(let j=-4;j<=4;j++){
    const x=5.57*j;
    box(side,light,x-2.66,7,.09,.52,14,.41);
    box(side,glass,x,5,.11,4.24,8.81,.35);
    cyl(side,glass,x,9.38,.11,2.13,.34,2.13,12).rotation.x=PI/2;
    box(side,tin,x,5,.34,.14,9.1,.11);
    box(side,iron,x,7.2,.34,4.4,.21,.12)
   }
   lettering(side,'LONDON TRANSPORT MUSEUM',0,12.26,.47,43,2.4,iron,light)
  }
  lettering(p,'TRANSPORT MUSEUM',0,8,26.45,32,3.7,iron,light)
 });
 add('Banqueting House',51.504574,-.125916,255,p=>{
  bays(p,38,23,22,7,2,0xd6c9b2);
  for(let x=-19;x<=19.1;x+=38/7)for(const y of [6,16]){
   cyl(p,light,x,y,11.84,.65,9,.53,9);box(p,light,x,y+4.4,11.9,1.55,.7,1.5)
  }
  for(let i=0;i<7;i++){
   let x=38*(i-3)/7;
   for(const k of signs)rod(p,light,[x,19.95,12],[x+k*2.2,18.9,12],.3)
  }
  for(const y of [2,11,21,23])box(p,light,0,y,0,40,.93,25)
 });
 add('Guildhall',51.515873,-.091936,172,p=>{
  bays(p,46,26,22,8,2);for(const k of signs)box(p,slate,0,26,k*6.5,47,1,16).rotation.x=k*.58;
  for(let i=-3;i<=3;i++){
   box(p,light,i*7,13,13.5,1.37,26,2);cyl(p,stone,i*7,29,13.5,1.22,8,0,4);
   if(i===3)continue;
   const x=i*7+3.5;
   box(p,glass,x,13,13.25,4,12,.43);
   for(const k of signs)rod(p,light,[x,22,13.9],[x+k*2.2,19,13.9],.37)
  }
  portico(p,16,14,11,4);cyl(p,stone,0,32,0,3,7,3,8);cyl(p,copper,0,39,0,4,10,0,8)
 })
}
