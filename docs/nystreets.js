// Street-side New York detail kit. Bake each facade once, then place
// instances around reserved sight lines and waterfront parks.
import {V,PI,TAU,group,batch,box,cyl,rod,ball,quad,faces,shade} from './render.js';
import {along,frame,bend,length} from './track.js';
import {seeded,stamp} from './ribbons.js';
import {lettering} from './londonstreet.js';

const creamStone=0xe8d3bc,both=[-1,1],white=0xfff7e3,ink=0x20273b,blue=0x23477e,yellow=0xffbc0b,green=0x16604c,
 gold=0xffcd3b,metal=0xbcbdb7,red=0xdf2334,steel=0x384151;
function rect(p,c,x,y,z,w,h){
 quad(p,c,[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z])
}
const shops=[
 ['PIZZA',0xb6212b],['NY BAGELS',0x175675],['DELI',0x27734e],['COFFEE',0x4d312d],
 ['DINER',0xd04334],['MARKET',0x236659],['BROADWAY',0x143967],['RECORDS',0xb43b28],
 ['STAGE DOOR',0x473172],['TICKETS',0xbd2353],['DUMPLINGS',0xbc241e],['TEA HOUSE',0x077671],
 ['NOODLES',0xed4624],['BAKERY',0x62402c],['BOOKS',0x133243],['SOHO',0x4b2d29]
];
function building(index,far=false){
 const i=index%shops.length,residential=index>=shops.length;
 const p=group(null),glazed=i>=5&&i<=9,tall=i>=4&&i<10;
 const [title,accent]=shops[i],w=19.9,d=14,F=d/2;
 const n=[4,5,6,6,9,16,12,10,15,20,3,5,4,4,5,6][i];
 const h=n*3.28+5,brown=[0x994630,0xa44c37,0xd3a274,0x774138,0xac9b84,0x8198a3,0xe6d0ae,0xabc8cb,
  0x84767f,0xa5b6b8,0xbe6240,0xd79e6a,0x82463d,0xc39a72,0xe9d9bd,0xa3624f][i];
 const win=glazed?[0x47779a,0x5d8199,0x425b78][i%3]:0x344254;
 box(p,brown,0,h/2-.2,0,w,h+.55,d);
 // Brownstones and lofts have their own stoops and bay windows. Reserve
 // shop awnings for the actual retail blocks and the theatre district.
 if(residential){
  box(p,steel,0,2.32,F+.07,2.53,4.64,.18);
  box(p,0x80503a,0,2.4,F+.24,2.12,4.24,.21);
  for(const x of [-5.7,-3.2,3.2,5.7]){
   box(p,creamStone,x,2.96,F+.13,2.22,2.83,.25);
   box(p,win,x,3.04,F+.31,1.81,2.17,.13)
  }
  if(!far){
   for(let j=0;j<4;j++)box(p,creamStone,0,.16+j*.26,F+1.5-j*.36,3.67,.34,.4);
   box(p,creamStone,0,4.7,F+.51,4.62,.49,1.45);
   for(const k of both){
    rod(p,ink,[k*1.68,1,F+1.71],[k*1.68,2.04,F+.39],.066);
    for(let j=0;j<4;j++)box(p,ink,k*1.68,.6+j*.26,F+1.5-j*.36,.085,1,.084);
    box(p,0x945c43,k*4.52,.51,F+1.12,4.84,1,1.12);
    for(const j of [-1,0,1])ball(p,0x4b762a,k*4.52+j*1.56,1.41,F+1.12,1.11,.91,.77,.1,5)
   }
  }
 }else{
 box(p,steel,0,2.11,F+.07,w-.76,4.86,.27);
 for(let j=-3;j<=3;j++){
  rect(p,j===0?ink:j%2?0x5393a4:0x2b5c7a,j*2.64,2,F+.24,2.41,3.73);
  if(j&&!far){
   rect(p,j%2?0xd3dba9:0xfed77f,j*2.64,2.8,F+.29,.84,.11);
   rect(p,0x22374c,j*2.64,.61,F+.26,2.39,.85);
   rect(p,ink,j*2.64,1.17,F+.26,2.39,.21)
  }
  if(!j){
   rect(p,0x396686,0,2.12,F+.26,2.06,2.73);
   rect(p,metal,0,1.94,F+.29,.089,3.66)
  }
  rect(p,j%2?0x95c1c3:0x829bac,j*2.64,3.09,F+.28,2.37,.16)
 }
 }
 box(p,white,0,5,F-.04,w+.2,.44,1.21);
 for(let k=0;k<4;k++){
  const g=group(p);g.rotation.y=k*PI/2;
  const a=k%2?d:w,f=(k%2?w:d)/2;
  const count=k%2?4:6;
  if(glazed||far){
   rect(g,win,0,(h+5)/2,f+.045,a-.65,h-5.42);
   for(let j=1;j<count;j++)rect(g,brown,a*(j/count-.5),(h+5)/2,f+.075,.61,h-5);
   for(let y=5.5;y<h;y+=3.28)rect(g,i%2?metal:0xa5b4ba,0,y,f+.085,a,.29)
  }else{
   for(let j=0;j<count;j++)for(let l=0;l<n;l++){
    const x=a*((j+.5)/count-.5),y=6.88+l*3.28;
    rect(g,(j*7+l*11+i)%13===0?0xffd592:win,x,y,f+.05,1.64,2.12);
    if(k===0){
     rect(g,metal,x,y+.02,f+.08,1.68,.11);
     rect(g,0xf4cc99,x,y+1.15,f+.09,2,.22)
    }
   }
  }
 }
 if(!glazed&&!far&&i%3!==1){
  // Wrought-iron fire escape, alternating stairs and landings.
  for(let l=0;l<n;l++){
   const y=5.73+l*3.28;
   box(p,ink,2.94,y,F+.54,6.7,.13,1.17);
   for(let j=0;j<3;j++)rect(p,ink,2.94,y+.22+j*.39,F+1.16,6.7,.093);
   for(let j=0;j<8;j++)rect(p,ink,j*.94-.32,y+.52,F+1.17,.064,1);
   if(l)for(const x of [-.18,.18])box(p,ink,2.94+x,y-1.65,F+.87,4.18,.18,.33).rotation.z=l%2?.89:-.89
  }
 }
 if(!glazed&&!far){
  // Fifth Avenue cornices, rooftop timber water tank.
  for(let j=0;j<15;j++)box(p,0xeac591,(j-7)*1.34,h-.44,F+.14,.51,.55,.46);
  if(i%2){
   for(const k of both)for(const l of both)box(p,ink,k*1.48+3,h+1,l*1.48,.19,2.18,.19);
   cyl(p,0x975136,3,h+4,0,2.35,4.62,2.35,11);
   for(let j=0;j<4;j++)cyl(p,ink,3,h+2.11+j*1.04,0,2.39,.11,2.39,11);
   cyl(p,steel,3,h+7,0,2.69,1.61,.06,11)
  }
 }
 box(p,0xe4d3b7,0,h+.18,0,w+.69,.72,d+.67);box(p,steel,0,h+.64,0,w+.73,.23,d+.68);
 if(tall)box(p,brown,0,h+3,-1,w*.66,6.3,d*.65);
 if(residential)return batch(p);
 if(far)box(p,accent,0,4.2,F+.88,17,.5,1.91);
 else for(let j=-7;j<=7;j++){
  const color=i%2||j%2?accent:white;
  box(p,color,j*1.145,4.06,F+.92,1.154,.18,1.91).rotation.x=.31;
  rect(p,color,j*1.145,3.61,F+1.864,1.154,.31)
 }
 if(!far)lettering(p,title,0,4.52,F+1.21,10,1.43,accent,white);
 return batch(p)
}
function tower(i){
 const p=group(null),w=15+i%4*3,d=19+i%5,h=29+(i*17)%77;
 const col=[0x95b4cb,0x8babc1,0xdabf9e,0x9a8271,0xb8bfba,0x7f8f9c][i%6];
 const win=[0x336080,0x457a93,0x73625e,0x3d4552,0x476b90,0x53738b][i%6];
 function tier(y,w,h,d){
  box(p,col,0,y+h/2,0,w,h,d);
  for(let j=0;j<4;j++){
   const g=group(p);g.rotation.y=j*PI/2;
   const a=j%2?d:w,b=(j%2?w:d)/2;
   rect(g,win,0,y+h/2,b+.1,a-1.21,h-1.41);
   if(i%3)for(let n=1;n<6;n++)rect(g,col,a*(n/6-.5),y+h/2,b+.16,.54,h);
   for(let n=3.4;n<h;n+=3.36)rect(g,col,0,y+n,b+.22,a,.62)
  }
 }
 tier(0,w,h,d);
 if(i%2)tier(h,w*.79,10+i,d*.68);
 if(i%4===1)cyl(p,metal,0,h+24,0,.57,26,.13,6);
 return batch(p)
}
function tree(i){
 const g=group(null),h=4.36+i*.8;
 cyl(g,0x624431,0,h*.45,0,.24,h,.13,6);
 ball(g,[0x559735,0x80ad45,0x437744][i],0,h,0,2.57,2.66,2.35,.01,6);
 ball(g,[0x75b637,0xa0c85a,0x528a43][i],-.91,h+.91,.52,2.1,2,2,.01,6);
 shade(g,0,.06,0,3.1,2.87,.33);return batch(g)
}
function cab(){
 const p=group(null),v=0xffb514;
 box(p,v,0,.77,0,2.42,.9,5.2,.12);box(p,ink,0,1.44,.11,2.13,.73,3.12,.1);
 box(p,v,0,1.81,.16,2.25,.17,3.05,.07);
 box(p,ink,0,2,.04,1.24,.43,.57);
 lettering(p,'TAXI',0,2.02,.34,1.18,.39,ink,gold);
 for(const k of both){
  box(p,v,1.07*k,1.42,.2,.12,.82,.17);
  box(p,white,k*.88,.98,2.62,.49,.23,.07,0,-1);
  box(p,red,k*.88,.91,-2.62,.46,.24,.07);
  for(let j=0;j<11;j++)for(let m=0;m<2;m++)if((j+m)%2===0)box(p,ink,k*1.22,1.02+.12*m,.16*j-1.03,.05,.11,.15);
  for(const l of both){
   cyl(p,ink,k*1.16,.5,1.66*l,.49,.34,.49,11).rotation.z=PI/2;
   cyl(p,metal,k*1.32,.5,1.66*l,.27,.065,.27,9).rotation.z=PI/2
  }
 }
 box(p,ink,0,.86,2.62,1.1,.41,.08);
 shade(p,0,.05,0,1.82,3.39,.65);
 return batch(p)
}
function hotdogs(){
 const p=group(null);
 box(p,metal,0,1.02,0,3.68,1.4,1.5);
 for(const k of both){
  cyl(p,ink,k,1.74,0,.062,3,.062,5);
  cyl(p,ink,1.25*k,.48,.71,.45,.19,.45,9).rotation.x=PI/2;
  cyl(p,metal,1.25*k,.48,.83,.23,.08,.23,9).rotation.x=PI/2;
  cyl(p,k>0?red:gold,k*.53,1.97,.3,.18,.55,.18,6)
 }
 for(let j=0;j<12;j++){
  const pt=(i,y)=>[2.85*Math.cos(i*PI/6),y,1.77*Math.sin(i*PI/6)],c=j%2?yellow:blue;
  faces(p,c,[pt(j,2.89),pt(j+1,2.89),[0,3.91,0]],[0,1,2]);
  quad(p,c,pt(j,2.89),pt(j+1,2.89),pt(j+1,2.58),pt(j,2.58))
 }
 lettering(p,'HOT DOGS',0,1.14,.83,3.58,.83,red,gold);
 return batch(p)
}
function signal(){
 const p=group(null);
 cyl(p,steel,0,4,0,.14,8,.095,7);
 box(p,steel,3.5,7.91,0,7.13,.16,.17);
 rod(p,steel,[0,6.68,0],[4.2,7.91,0],.073);
 for(const x of [.45,6.44]){
  box(p,yellow,x,6.99,0,.82,2.1,.77);
  for(let i=0;i<3;i++)cyl(p,i===2?0x22fc82:ink,x,7.61-i*.61,.45,.247,.17,.247,8,-1).rotation.x=PI/2
 }
 return batch(p)
}
function lanterns(){
 const g=group(null);
 for(const x of both)cyl(g,0x6e3328,10.24*x,4.61,0,.13,9.34,.13,6);
 for(let i=-7;i<=7;i++){
  const y=7.6+i*i*.034,x=1.36*i;
  if(i<7)rod(g,ink,[x,y,0],[x+1.36,7.6+(i+1)**2*.034,0],.04);
  ball(g,0xef2025,x,y-.61,0,.47,.57,.43,-1,7);
  for(const k of both)cyl(g,gold,x,y-.61+k*.41,0,.31,.11,.31,7,-1);
  cyl(g,gold,x,y-1.24,0,.05,.34,.05,5)
 }
 return batch(g)
}
function theatre(city,s,side,i){
 const p=along(city.root,s,12.96*side,1.82);
 p.rotation.y-=side*.61;
 p.scale.set(.83,.91,1);
 const facade=group(p),w=11,h=20+(i%3)*7;
 // Steel mounting frame, tucked up against the theatre tower.
 for(const y of [7,h+3]){
  box(facade,ink,side*3.3,y,-4,.36,.53,7.9);
  rod(facade,steel,[side*3.3,y,-7.6],[side*3.3,y+2.05,-.67],.22,.04,5)
 }
 box(facade,ink,side*3.3,2.36,-1.08,.62,9,.61);
 const panels=[
  ['NED','RACING',0xd8292a,white],['NEW','YORK',0x0e418f,0x40fcff],['ON','AIR',0x101535,0xff3c5a],
  ['GO!','GO!',0xfcbe17,ink],['NYC','LIVE',0xcb135d,white],['KART','CLUB',0x005447,0x4bffc1],
  ['BOX','OFFICE',0xb71c31,gold],['BIG','APPLE',0x7516bc,0xffc35d],['42','ST',0x102c56,white]
 ];
 const [a,b,c,bright]=panels[i%panels.length];
 box(facade,ink,0,h*.5+5,-.45,w+.84,h+.59,.81);
 rect(facade,c,0,h*.5+5,.1,w,h);
 lettering(facade,a,0,h+1,.22,10.71,6.42,c,bright);
 lettering(facade,b,0,8,.22,10.71,5.64,c,bright);
 for(const k of both){
  box(facade,bright,5.79*k,h*.5+5,.05,.13,h+.58,.19,0,-1);
  for(let j=0;j<15;j++)rect(facade,white,k*5.06,5.3+j*(h-.55)/14,.26,.193,.33)
 }
 const pin=group(p,0,h*.5+4.53,.37);pin.moving=true;
 if(i%3===0){
  const pts=[[0,0,0]],tris=[];
  for(let j=0;j<10;j++){
   const a=j*PI/5,r=j%2?1.61:3.61;
   pts.push([r*Math.sin(a),r*Math.cos(a),0]);
   tris.push(0,j+1,(j+1)%10+1)
  }
  faces(pin,gold,pts,tris)
 }else if(i%3===1){
  for(let k=0;k<4;k++)for(let j=0;j<4;j++)rect(pin,(j+k)%2?white:ink,(j-1.5)*1.83,(k-1.5)*1.83,0,1.85,1.85)
 }else{
  for(const k of both){
   ball(pin,bright,k*1.57,.92,0,2.24,2.21,.18,-1,9);
   faces(pin,bright,[[0,1.11,0],[3.54*k,-.1,0],[0,-3.42,0]],[0,1,2])
  }
 }
 batch(pin);batch(facade);pin.range=facade.range=330;
 city.events.push(t=>{
  if(i%3===0)pin.rotation.z=t*1.4;
  else if(i%3===1)pin.rotation.z=.15*Math.sin(t*3+i);
  else pin.scale.setScalar(.89+.09*Math.cos(t*6))
 })
}
// At the two oblique quays the centre and the four axis probes can be on
// land yet a rotated corner overhangs the water. Test the actual foundations.
function onShore(city,b){
 const a=b.rotation.y,c=Math.cos(a),s=Math.sin(a),v=b.data.v;
 for(let i=0;i<v.length;i+=11){
  if(v[i+1]>1)continue;
  if(city.wet({x:b.position.x+c*v[i]+s*v[i+2],z:b.position.z-s*v[i]+c*v[i+2]})){
   b.removeFromParent();return false
  }
 }
 b.facade=true;
 return true
}
function skyline(city,random){
 const towers=Array.from({length:13},(_,i)=>tower(i));
 const {root,project,free}=city;
 // Manhattan's two tall clusters are separated by a significantly lower
 // strip in the Village. Keep windows on the river from the west side.
 const cores=[
  [40.7086,-74.0099,369,200,235,1],[40.7152,-74.0044,312,172,180,.69],
  [40.7285,-73.9997,382,310,310,.27],[40.7382,-73.9933,468,154,190,.35],
  [40.7508,-73.9853,493,229,420,.86],[40.7588,-73.9895,449,202,315,.83],
  [40.69684,-73.9872,278,141,125,.67]
 ];
 const occupied=new Set();
 for(const [lat,lon,dx,dz,count,k] of cores){
  const o=project(lat,lon);
  for(let i=0;i<count;i++){
   const x=Math.floor((o.x+(random()-.5)*dx*1.53)/25),z=Math.floor((o.z+(random()-.5)*dz*1.53)/25);
   const pos=V(25*x,-.46,25*z),key=x+z*200;
   if(occupied.has(key)||!free(pos,18)||city.nearest(pos,43))continue;
   const i1=(random()*towers.length)|0;
   const t=stamp(root,towers[i1],pos,lat>40.729?-.506:-.342,1,520);
   t.scale.y=k*(.37+random()*.42);
   if(onShore(city,t))occupied.add(key)
  }
 }
 // Distant New Jersey shore. Compress the far bank into the fog band.
 for(let i=0;i<74;i++){
  const z=90-i*29,x=-663+Math.max(0,-z-431)*.224;
  const b=group(root,x,city.sea*.5-.25,z);
  box(b,steel,-80,0,0,225,-city.sea,30);
  batch(b);b.range=592;
  const g=stamp(root,towers[(random()*13)|0],V(x-37+random()*56,-.47,z),0,1,595);
  g.scale.y=.45+.43*random()
 }
}
// Waterfront piers and avenues use metres along this shortened loop.
function piers(city){
 const {root,sea}=city;
 const dock=(s,w,depth,name)=>{
  const p=along(root,s,-14,0);
  box(p,steel,-depth/2,-1.41,0,depth,1.65,w);
  for(let i=0;i<depth;i+=9)for(const k of both)cyl(p,0x68503a,-i-2,sea*.53,k*(w/2-.71),.44,1-sea,.49,7);
  if(name){
   box(p,0x914e3d,-depth*.55,3.58,0,depth*.85,8.3,w*.76);
   box(p,0x526179,-depth*.55,7.9,0,depth*.85+.7,.76,w*.77+.32);
   for(let j=0;j<5;j++){
    const x=-depth*.55+(j-2)*depth*.132;
    box(p,0x29435a,x,2.17,w*.38,depth*.115,4.89,.16)
   }
   lettering(p,name,-depth*.55,6.33,w*.38+.19,depth*.65,2.19,green,white);
   const side=group(p,-depth*.125,0,0);
   side.rotation.y=PI/2;
   for(let j=-2;j<=2;j++){
    rect(side,0x234764,j*w*.132,2.64,.06,w*.108,4.81);
    rect(side,metal,j*w*.132,3.48,.09,w*.108,.13)
   }
   lettering(side,name,0,6.17,.11,w*.63,1.88,green,white)
  }else{
   for(const k of both){
    box(p,metal,-depth/2,.49,k*(w/2-.8),depth,.09,.12);
    for(let i=0;i<depth;i+=5)box(p,metal,-i,-.12,k*(w/2-.8),.1,1.35,.12)
   }
  }
  batch(p);p.range=353
 };
 dock(1167,16,57);dock(1224,16,58);dock(1309,46,76,'PIER 40');dock(1413,17,52);
 dock(1605,36,70,'CHELSEA PIERS');
}
function riverside(city){
 const {root,free}=city;
 function bench(){
  const g=group(null);
  for(const d of both){
   box(g,ink,1.22*d,.36,.13,.14,.72,.18);
   box(g,ink,1.22*d,.71,-.37,.14,1.42,.18)
  }
  for(let i=0;i<4;i++){
   box(g,0xb36632,0,.63,.31-i*.19,3.64,.13,.157);
   box(g,0xa56136,0,.84+i*.18,-.37,3.64,.135,.09).rotation.x=-.16
  }
  return batch(g)
 }
 function globe(){
  const g=group(null);
  cyl(g,ink,0,2,0,.11,4.1,.076,7);
  cyl(g,steel,0,.45,0,.24,.95,.14,7);
  cyl(g,ink,0,4,0,.16,.45,.32,7);
  ball(g,0xffefb9,0,4.46,0,.34,.47,.34,-1,8);
  cyl(g,ink,0,4.92,0,.24,.23,.03,6);
  return batch(g)
 }
 const seat=bench(),light=globe();
 for(const [a,b,k] of [[231,295,-1],[500,562,-1],[547,659,1],[987,1437,-1],[1444,1949,-1],[2418,2490,1],[2956,3038,-1]]){
  for(let s=a;s<b;s+=21.5){
   const f=frame(s);
   if(!free(f.at(k*15),3.52))continue;
   stamp(root,seat,f.at(k*13,.226),f.yaw-k*1.54,1,124);
   stamp(root,light,f.at(k*13,.226).addScaledVector(f.dir,3.09),0,1,180)
  }
 }
 // Cast-iron rails at the Battery. Leave gaps for the ferry passengers.
 for(let s=570;s<672;s+=6){
  if(s>585&&s<597)continue;
  const p=along(root,s,-13.18,.25);
  for(const h of [.24,1.08])box(p,ink,0,h,0,.091,.089,6.38);
  for(let k=0;k<7;k++)box(p,steel,0,.53,(k-3)*.86,.078,1.04,.079);
  batch(p);p.range=166
 }
 // Long rounded flower beds separate the park paths from the traffic.
 const curb=group(null);
 box(curb,0x9d7357,0,.16,0,6,.69,1.33);
 box(curb,0x267046,0,.67,0,5.91,.52,1.42);
 for(let j=0;j<12;j++)ball(curb,[red,gold,white][j%3],(j-5.5)*.468,.98+j%2*.087,.29,.28,.25,.28,.03,5);
 batch(curb);
 for(const [a,b,k] of [[240,297,1],[547,566,1],[598,701,1],[794,848,1],[971,1118,-1],[1417,1458,-1],[1706,1772,1],[2246,2306,1],[2415,2468,1],[2643,2707,-1],[2945,3021,1]]){
  for(let s=a;s<b;s+=15.16){
   const f=frame(s),v=f.at(k*15.23,-.05);
   if(free(v,4.6)&&!(Math.abs(2967-s)<10))stamp(root,curb,v,f.yaw-k*PI/2,1,160)
  }
 }
}
export function avenues(city){
 const {root,free,sights}=city,random=seeded(7166);
 const choose=(a,b)=>a+Math.floor((b-a+1)*random());
 const lod=[],distant=[],blocks=[],trees=[0,1,2].map(tree),taxi=cab(),cart=hotdogs(),lamp=signal(),wire=lanterns();
 skyline(city,random);piers(city);riverside(city);
 // Taxi ranks and moving cabs on short side streets. The available path
 // is sampled at construction so a taxi never enters the racing lane.
 const crossroads=[248,380,476,758,936,1008,1112,1270,1381,1556,1703,1858,
  2027,2107,2179,2293,2415,2604,2748,2820,2906,3070,3140,3222,3330,3767,3834,3982,4043];
 for(const s of crossroads){
  const f=frame(s);
  for(const k of both){
   if(k<0&&s>945&&s<1957||k>0&&s>3660&&s<3784||[18,24,32,39].some(x=>!free(f.at(x*k),4)))continue;
   const road=along(root,s,0,-.255),u=group(road);
   box(u,0x5b5861,k*26,0,0,25.11,.052,11);
   box(u,yellow,k*26,.052,0,25,.04,.12);
   for(const j of both)box(u,white,k*26,.045,4.9*j,25,.04,.11);
   for(let j=-4;j<=4;j++)box(u,white,k*15,.05,j,2.73,.04,.56);
   batch(u);u.range=244;
   if(random()>.79)continue;
   const v=stamp(road,taxi,V(k*22,.07,1.82*k),-k*PI/2,1,184),phase=random()*8;
   v.moving=true;
   city.events.push(t=>{
    // Ease into a curbside stop, turn through a semicircle, return.
    const q=((t+phase)%12)/12,a=q*TAU;
    v.position.x=k*(27.55+9.84*Math.cos(a));
    v.position.z=2.51*k*Math.sin(a);
    v.rotation.y=Math.atan2(-k*9.84*Math.sin(a),k*2.51*Math.cos(a))
   })
  }
 }
 const docks=[1020,1167,1224,1309,1413,1502,1605,1696,1930];
 const parks=(s,k)=>(s>=491&&s<733)||(s>945&&s<1957&&k===-1)||(s>2229&&s<2307&&k===1)||
  (s>2629&&s<2707&&k===-1)||(s>2947&&s<3037)||(s>2839&&s<2868&&k===-1);
 const nearPortal=s=>Math.abs(s-3722)<21||Math.abs(s-2967)<10||Math.abs(s-3426)<13;
 function corridor(s,k){
  if(s>203&&s<308||k>0&&s>3660&&s<3784)return true;
  return sights.some(a=>{
   const gap=a.s-s;
   if(gap<0||gap>(a.name==='Empire State Building'?199:a.name==='One World Trade Center'?152:92))return false;
   const f=frame(a.s);
   return k*a.pos.clone().sub(f.pos).dot(f.right)>0
  })
 }
 let screen=0;
 const seen=[];let lastShop=-200;
 for(const k of both){
  for(let s=211;s<length-16;s+=20.75){
   const f=frame(s),sq=s>2122&&s<2240,park=parks(s,k);
   const off=22.01+(sq?3.26:0);
   const at=f.at(off*k);
   if(city.bridgeAt(s,10)||nearPortal(s)||Math.abs(bend(s))>.018)continue;
   if(park){
    if(free(at,8.3)&&!corridor(s,k)&&!(k<0&&docks.some(u=>Math.abs(u-s)<31))){
     const patch=along(root,s,k*24.5,-.187);
     box(patch,0x6d9e48,0,0,0,21.35,.083,21.03);
     batch(patch);patch.range=310;
     for(const d of both)if((s<1016||s>1956||d===1)&&!(k>0&&s>497&&s<524))stamp(root,trees[choose(0,2)],f.at(k*(d<0?17:28),-.11).addScaledVector(f.dir,d*4),random(),1.3)
    }
    continue
   }
   if(!free(at,10.9)||!sq&&(corridor(s,k)||crossroads.some(u=>Math.abs(u-s)<13)))continue;
   let index=s<505||s>736&&s<1143?choose(4,7):
    s<1584?choose(0,4):s<1977?choose(5,9):
    s<2103?choose(0,5):sq?choose(8,9):s<2664?choose(4,9):
    s<2993?choose(0,3):s<3274?choose(13,15):s<3463?choose(10,12):choose(0,4);
   if(seen.some(a=>Math.abs(a.s-s)<238&&a.index===index)){
    const alt=index<4?[0,1,2,3,13,14,15]:index<8?[4,5,6,7]:index<10?[8,9]:index<13?[10,11,12]:[13,14,15,0,1,2,3];
    const next=alt.find(id=>!seen.some(a=>Math.abs(a.s-s)<135&&a.index===id));
    if(next!==undefined)index=next
   }
   if(!sq&&index>=8&&index<=9)index=choose(4,7);
   if(!sq&&index<10&&(Math.abs(s-lastShop)<43||seen.some(a=>a.index===index&&Math.abs(s-a.s)<255)))index+=shops.length;
   else lastShop=s;
   seen.push({s,index});
   if(!blocks[index]){
    blocks[index]=building(index);
    distant[index]=building(index,true)
   }
   const b=stamp(root,blocks[index],at,f.yaw-k*PI/2,1,313);
   if(!onShore(city,b))continue;
   lod.push([b,blocks[index].data,distant[index].data]);
   if(sq){
    b.scale.y=1.05+random()*.28;
    theatre(city,s,k,screen++)
   }
  }
 }
 let last=-350;
 city.events.push((t,q)=>{
  if(!q||Math.abs(q.s-last)<6)return;
  last=q.s;
  const pos=frame(q.s).pos;
  for(const [o,near,far] of lod){
   const d=o.position.distanceToSquared(pos);
   if(d<115*115)o.data=near;
   else if(d>129*129)o.data=far
  }
 });
 let lastVendor=-350;
 for(let s=206;s<length-14;s+=15){
  if(city.bridgeAt(s,10)||nearPortal(s)||Math.abs(bend(s))>.018)continue;
  const f=frame(s);
  for(const k of both){
   if(crossroads.some(u=>Math.abs(u-s)<7))continue;
   const park=parks(s,k),p=f.at(12.65*k,.255);
   if(corridor(s,k)||s>1450&&s<1502&&k<0)continue;
   if(s>946&&s<1963&&k===-1&&docks.some(u=>Math.abs(u-s)<37))continue;
   if(s>554&&s<634&&k<0||s>484&&s<519&&k>0)continue;
   if([315,489,967,2146,2386,2643,3183,3310].some(a=>Math.abs(a-s)<5.5))continue;
   if((park||random()<.29)&&!(s>2131&&s<2235))stamp(root,trees[choose(0,2)],p,random(),.77+random()*.21,178);
   else if(random()<.28&&s-lastVendor>95){stamp(root,cart,f.at(12.93*k,.25),f.yaw-k*1.18,.83,155);lastVendor=s}
  }
 }
 for(const s of crossroads){
  const f=frame(s);
  stamp(root,lamp,f.at(-12.21,.245),f.yaw,1,215);
  const g=along(root,s,12.68,.24);
  cyl(g,steel,0,2.94,0,.091,6,.08,6);
  const name=s<319?'PARK ROW':s<498?'BROADWAY':s<1528?'WEST ST':s<1963?'12 AV':s<2383?'42 ST':s<2482?'PARK AV':s<3007?'5 AV':s<3267?'SOHO':s<3722?'CANAL ST':'BROOKLYN';
  lettering(g,name,0,5.73,.17,4.36,1.08,green,white);
  batch(g);g.range=163
 }
 for(const s of [3295,3312,3329,3346,3363,3380]){
  const f=frame(s);stamp(root,wire,f.pos,f.yaw,1,222)
 }
}
