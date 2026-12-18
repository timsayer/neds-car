// The waterfront runs parallel to West Street. Compress each mooring to the
// shelf between the sea wall and the ferry route. Heights use the local
// road datum, so that masts and flight-deck aircraft rise above the quay.
// https://hudsonriverpark.org/activities/grand-banks/
// https://hudsonriverpark.org/activities/john-j-harvey/
// https://intrepidmuseum.org/exhibitions/permanent-exhibitions/aircraft-carrier-intrepid
// https://www.nyc.gov/html/dot/html/infrastructure/manhattan-bridge.shtml
// https://shop.nypl.org/pages/about-us
// https://grownyc.org/locations/union-square-greenmarket/
// https://brooklynbridgepark.org/places-to-see/janes-carousel/
import {group,batch,box,cyl,ball,rod,PI,TAU,faces,quad} from './render.js';
import {along,frame} from './track.js';
import {lettering} from './londonstreet.js';
import {newYork} from './hudson.js';
const dark=0x152b43,red=0xc72535,white=0xfffae4,cream=0xe5cfaa,brass=0xf1aa28,steel=0x62788c,
 silver=0xb6c9d4,glass=0x284866,wood=0x925836,both=[-1,1];
function mooring(city,name,s,off,fn){
 const p=along(city.root,s,-off);p.name=name;
 // Face the bow back towards the approaching driver.
 const h=group(p);fn(h);batch(h);h.range=356;
 city.sights.push({name,s,d:off,pos:p.position,x:16,z:22})
}
function boats(city,stop){
 mooring(city,'Sherman Zwicker · Pier 25',stop('Tribeca')+7,39,p=>{
  for(const k of both){
   const a=k*6;
   quad(p,dark,[a*.74,-11,-22],[a*.74,-11,15],[a,1,18],[a,1,-24]);
   quad(p,dark,[a*.74,-11,15],[0,-11,23],[0,1,30],[a,1,18]);
   rod(p,white,[a,1,18],[0,1,30],.32);
   rod(p,white,[a,1,-24],[a,1,18],.31);
   for(let i=-4;i<=3;i++)rod(p,wood,[a,1,i*5],[a,2.5,i*5],.094);
   rod(p,wood,[a,2.5,-22],[a,2.5,18],.15)
  }
  box(p,wood,0,.84,-3,12,.7,42);
  // Tall timber spars, canvas awnings and a string of nautical flags.
  for(const z of [-13,11]){
   cyl(p,wood,0,17,z,.47,35,.21,8);
   rod(p,wood,[-7,25,z],[7,25,z],.24);
   for(const k of both)for(const h of [24,32])rod(p,dark,[0,h,z],[k*5.8,1,z+k*6],.064,.1,5);
   faces(p,z<0?red:0x137dc3,[[0,34,z],[0,31,z],[6,32,z]],[0,1,2])
  }
  rod(p,dark,[0,32,-13],[0,32,11],.062);
  for(let j=0;j<12;j++){
   const a=j*2-13;
   faces(p,[red,brass,white,0x2c7eda][j%4],[[0,32,a],[0,32,a+1.93],[0,29.6,a+1]],[0,1,2])
  }
  for(const k of both){
   rod(p,dark,[0,32,11],[0,1,30],.1);
   for(let u=0;u<19;u++)box(p,u%2?white:brass,k*2.8,5.4,u*1.74-19,6.01,.16,1.77).rotation.z=-k*.26;
   for(const z of [-17,-8,0,9])cyl(p,white,k*5.3,2.86,z,.1,4,.1,5)
  }
  box(p,wood,13,-1,0,14,1,44);
  for(let j=-3;j<=3;j++)cyl(p,wood,17,-5.47,j*6,.41,11,.54,7);
  lettering(p,'PIER 25',13,1,22,13,3.11,0x11614e,white)
 });
 mooring(city,'John J. Harvey · Pier 66a',stop('Chelsea Piers')+77,35,p=>{
  box(p,red,0,-4,0,12,13,34);
  box(p,dark,0,1.58,0,12.4,.66,34.54);
  box(p,white,0,3.6,-2,9,4.41,19);
  box(p,red,0,6,-2,10,.65,21);
  box(p,white,0,7.85,3,7.4,3.44,8.6);
  for(let i=-2;i<=2;i++)box(p,glass,i*1.4,8.24,7.38,1.04,1.84,.11);
  box(p,dark,0,9.57,3,8,.5,9.25);
  cyl(p,red,0,9,-8,1.75,9,1.62,11);cyl(p,dark,0,13,-8,1.68,1.75,1.68,11);
  cyl(p,steel,0,14.5,1,.15,12,.099,6);box(p,white,0,18,1,6,.21,.25);
  lettering(p,'FIREBOAT',0,1.65,17.51,12,2.7,red,white);
  for(const k of both){
   cyl(p,red,0,3,14*k,.62,2,.64,8);
   const nozzle=group(p.parent,0,4,14*k),pipe=group(nozzle);
   rod(pipe,red,[0,0,0],[0,1,k*.54],.33);
   for(let i=0;i<14;i++){
    const point=n=>[0,1+4*n-.236*n*n,k*(.55+1.48*n)];
    rod(pipe,i%2?0xc1f7ff:0xa8e4ff,point(i),point(i+1),.17+i*.014,-1,5)
   }
   batch(pipe);pipe.range=229;nozzle.moving=true;
   const spray=group(nozzle);
   for(let i=0;i<35;i++){
    const a=i*.115,u=14+3.25*a;
    ball(spray,i%2?white:0x81d9fd,2.53*Math.sin(9*a)*a,1+4*u-.236*u*u,k*(.55+1.48*u+a*Math.sin(i)),.37,.53,.35,-1,5)
   }
   batch(spray);spray.range=226;spray.moving=true;
   city.events.push(t=>{
    nozzle.rotation.y=.54*Math.sin(t*1.46+k);
    spray.position.y=.29*Math.sin(14*t+k)
   })
  }
 })
}
function flightDeck(city,stop){
 mooring(city,'USS Intrepid · Pier 86',stop('Twelfth Avenue')-32,61,p=>{
  const g=group(p);g.rotation.y=PI*.49;
  box(g,steel,0,-3,0,21,16,76);
  for(const k of both){
   quad(g,steel,[k*10.5,5,38],[k*10.5,-11,38],[0,-11,46],[0,5,52]);
   quad(g,silver,[k*10.5,5,38],[k*10.5,5,-38],[k*14.5,9,-38],[k*14.5,9,38]);
   for(let j=-4;j<=4;j++)rod(g,dark,[10.54*k,3.84,j*8.2],[14.7*k,9,j*8.2],.31);
   box(g,white,k*14,9,2,.34,.32,87)
  }
  box(g,steel,0,9,1,30,1.35,88);box(g,dark,0,9.67,1,28,.15,87);
  for(let j=-6;j<=6;j++)box(g,white,-2,9.81,j*6,.37,.08,3);
  const tower=group(g,10,9.55,0);
  box(tower,steel,0,7,0,7,15,19);box(tower,silver,0,15,0,9,3.42,17);
  box(tower,glass,0,15,0,9.11,1.61,17.14);box(tower,steel,0,18,1,7,3,10);
  lettering(tower,'11',0,8,9.6,6.6,7,steel,white);
  cyl(tower,silver,0,25,0,.91,17,.36,7);
  for(const y of [21,25,28])box(tower,steel,0,y,0,10,.52,6);
  const aerial=group(p.parent,0,43,-10);
  box(aerial,dark,0,0,0,8,.37,1.04);box(aerial,silver,0,1,0,8.3,1.6,.26);
  batch(aerial);aerial.moving=true;aerial.range=285;
  city.events.push(t=>aerial.rotation.y=t*2.58);
  for(let i=0;i<5;i++){
   const a=group(g,i===0?2:-6,11.41,36-i*16);a.rotation.y=i%2?.41:-.29;
   const paint=[0xf4f5ef,0x6382a3,0x9ba9be,0x233654,white][i];
   ball(a,paint,0,.1,0,1.48,1.37,8,.1,9);ball(a,glass,0,1,2,.98,1.04,2.7,.1,9);
   for(const k of both){
    quad(a,paint,[0,.4,4],[k*8,.2,-2],[k*8,.2,-4],[0,.4,-2]);
    rod(a,red,[k*8,.21,-2],[k*8,.21,-4],.165);
    faces(a,paint,[[0,.6,-1],[k*4,.51,-7],[0,.69,-6]],[0,1,2])
   }
   faces(a,red,[[0,.5,-2],[0,4.89,-7],[0,.6,-7]],[0,1,2])
  }
  lettering(p,'INTREPID',0,4.44,14.94,33,5.2,dark,white)
 })
}
function library(p){
 box(p,cream,0,16,0,120,32,43);
 for(let i=0;i<7;i++)box(p,white,0,.4+i*.55,29-i,90,.75,22-i);
 for(const k of both){
  for(const x of [6,17,28]){
   cyl(p,white,x*k,17,27,1.76,27,1.52,10);
   box(p,white,x*k,29,27,4.62,2.42,4.62)
  }
  for(let i=0;i<4;i++){
   const x=k*(37+i*6);
   box(p,glass,x,15,21.67,3.72,16,.51);
   box(p,white,x,23,22.15,5,1.21,.9)
  }
  // The two marble lions guard the broad steps to Fifth Avenue.
  const lion=group(p,32*k,3.7,36);lion.rotation.y=-.68*k;
  box(lion,cream,0,2,0,10,4,15);
  ball(lion,white,0,6,0,3,2.57,5);
  for(const side of both){
   ball(lion,white,side*1.91,4.96,4.52,1.14,1.04,3.15);
   ball(lion,cream,side*1.92,11.05,3.6,1,1.04,.57)
  }
  ball(lion,cream,0,8.6,3.22,3.18,3.63,2.96);
  ball(lion,white,0,9.12,4.45,2.32,2.43,2.57);
  ball(lion,cream,0,8.51,6.31,1.45,1.11,1.1)
 }
 for(const x of [-21,0,21]){
  box(p,glass,x,11,21.8,13,16,.8);
  cyl(p,glass,x,19,21.7,6.49,1.2,6.49,18).rotation.x=PI/2
 }
 box(p,white,0,32,23,74,4,15);
 lettering(p,'PUBLIC LIBRARY',0,32.24,30.65,65,4.47,cream,dark)
}
function market(p){
 for(let i=-2;i<=2;i++){
  const stall=group(p,i*19,0,0),paint=[0x288947,red,0x1b6ca4,0xffae1a,0x3d854e][i+2];
  for(const k of both)for(const s of both)cyl(stall,dark,8*k,5.5,6*s,.19,11,.19,5);
  cyl(stall,white,0,13,0,13.26,5,.31,4).rotation.y=PI/4;
  box(stall,paint,0,10.64,0,18.73,2,18.73);
  box(stall,wood,0,1.8,5,17.5,3.5,6);
  for(let j=-4;j<=4;j++)for(let k=0;k<2;k++)
   ball(stall,[red,brass,0x74bd32][(j+4+i+3)%3],j*1.86,4.36+k*.6,7-k*1.64,.97,.93,1,-1,5)
 }
 lettering(p,'GREENMARKET',0,12.5,9.51,43,4.51,0x206642,white)
}
function carousel(city){
 // A rotating horse platform inside the square glass pavilion at DUMBO.
 const s=city.data.stops.find(v=>v.name==='DUMBO').s+10;
 const site=along(city.root,s,25);site.name='Jane’s Carousel';
 const roof=group(site),turn=group(site);
 for(const k of both)for(const j of both)box(roof,silver,9*k,6,9*j,.34,12,.34);
 box(roof,white,0,12,0,20.4,.62,20.4);
 box(roof,steel,0,11.56,0,20,.29,20);
 cyl(roof,red,0,9,0,9.11,1.72,6.76,20);
 cyl(roof,brass,0,8,0,9.13,.33,9.14,20);
 for(let i=0;i<28;i++)ball(roof,white,9*Math.sin(i*TAU/28),8.63,9*Math.cos(i*TAU/28),.29,.29,.29,-1,5);
 cyl(turn,wood,0,.53,0,9,1,9,21);cyl(turn,brass,0,4,0,2.25,8,2.25,12);
 for(let i=0;i<10;i++){
  const a=group(turn);a.rotation.y=i*TAU/10;
  cyl(a,brass,0,4,6.8,.101,8,.11,5);
  const g=group(a,0,3.47+.66*Math.sin(i*2),6.8),paint=[white,wood,0x2d303c][i%3];
  ball(g,paint,0,0,0,1.74,.81,.63,0,7);
  rod(g,paint,[1,0,0],[1.47,1.29,0],.5,0,6);
  ball(g,paint,1.98,1.2,0,.95,.52,.57,0,7);
  ball(g,red,-.18,.5,0,.97,.45,.73,0,6);
  for(const k of both)rod(g,paint,[k*.88,-.34,0],[k*1.72,-1.54,0],.25,0,6)
 }
 batch(roof);batch(turn);turn.moving=true;roof.range=turn.range=226;
 city.events.push(t=>turn.rotation.y=t*.83);
 city.sights.push({name:site.name,s,pos:site.position,d:25,x:11,z:11})
}
function subway(city){
 const {s,span}=city.data.bridges.find(b=>b.name==='Manhattan Bridge');
 const track=along(city.root,s,-15.9,-.06),bed=group(track),train=group(track);
 track.name='Manhattan Bridge subway';
 box(bed,steel,0,-.75,0,5.22,1.48,span);
 for(const k of both)box(bed,silver,k*1.1,.12,0,.24,.31,span);
 for(let j=0;j<3;j++){
  const g=group(train,0,0,-j*13.6);
  box(g,silver,0,2.39,0,3.69,3.93,13.28);
  box(g,dark,0,3,0,3.74,2.33,13.36);
  for(const k of both){
   for(let i=-3;i<=3;i++)box(g,0x547795,k*1.89,3,i*1.79,.12,1.61,1.41);
   box(g,0xf6bf22,k*1.91,.98,0,.14,.26,13.29);
   box(g,white,k*1.25,1.31,6.73,.43,.45,.12,0,-1)
  }
  if(!j)lettering(g,'Q',0,3.03,6.76,1.66,1.66,brass,dark)
 }
 batch(train);train.range=340;train.moving=true;batch(bed);bed.range=345;
 // Pass the player as the cars meet on the span. The train is out of
 // sight at both ends before it wraps. Repeat for subsequent laps.
 city.events.push((t,q)=>{
  if(!q)return;
  const d=q.s-s;
  train.position.z=Math.max(-span*.5+37,Math.min(span*.5-8,d*.56+20));
  train.visible=d>-span*.91&&d<span*.81
 })
}
export function cityLife(city){
 const stop=name=>city.data.stops.find(e=>e.name===name).s;
 boats(city,stop);flightDeck(city,stop);gate(city,stop('Little Island')-18);
 // Pull the Tribeca firehouse and the DUMBO clock towards their approaches.
 const onStreet=(name,s,side,k,build)=>{
  const f=frame(s),v=f.at(side),[lat,lon]=newYork.line[0],scale=city.data.scale;
  const north=lat-v.z/(111195*scale),east=lon+v.x/(111320*scale*Math.cos(lat*PI/180));
  const heading=180-(f.yaw-Math.sign(side)*1.14)*180/PI;
  city.landmark(name,north,east,heading,32,p=>{const g=group(p);g.scale.setScalar(k);build(g)})
 };
 onStreet('Ladder 8',stop('Tribeca')+68,22,1.81,firehouse);
 onStreet('DUMBO Clocktower',stop('DUMBO')+50,41,1.83,clock);
 city.landmark('New York Public Library',40.75342,-73.98214,180-(frame(stop('Bryant Park')).yaw-.83)*180/PI,65,p=>{const g=group(p);g.scale.setScalar(1.42);library(g)});
 city.landmark('Union Square Greenmarket',40.73655,-73.99178,306,43,p=>{const g=group(p);g.scale.setScalar(1.46);market(g)});
 carousel(city);subway(city)
}

// The surviving steel gateway at Pier 54 and the four clock faces on the
// former industrial loft in DUMBO distinguish the two riverfronts.
// https://hudsonriverpark.org/app/uploads/2020/03/Pier_54_EA_2015-02-10_low-reswSign.pdf
// https://www.nyc.gov/assets/lpc/downloads/pdf/presentation-materials/20250708/1-Main-Street.pdf
function gate(city,s){
 const g=along(city.root,s,-14.68);g.rotation.y+=PI/2;
 const iron=0x7d4329;
 for(const k of both){
  for(const x of [8.4,9.65])box(g,iron,k*x,5,0,.21,10,.33);
  for(let j=0;j<7;j++)rod(g,iron,[k*8.41,1.43*j,0],[k*9.65,1.43*(j+1),0],.08,.04,5)
 }
 for(let j=0;j<24;j++){
  const arc=(i,h)=>[9.65*Math.cos(i*PI/24),10+h+4*Math.sin(i*PI/24),0];
  for(const h of [0,1.28])rod(g,iron,arc(j,h),arc(j+1,h),.123,.04,5);
  rod(g,iron,arc(j,0),arc(j+1,1.28),.069,.04,5)
 }
 box(g,iron,0,9.81,0,19.4,.27,.27);
 lettering(g,'PIER 54',0,11.14,.1,11.15,1.84,iron,cream);
 batch(g);g.name='Pier 54';g.range=215
}
function clock(p){
 box(p,0xbf9c73,0,35,0,53,70,46);
 for(let i=0;i<4;i++){
  const side=group(p);side.rotation.y=i*PI/2;
  const d=i%2?26.55:23.05;
  for(let x=-3;x<=3;x++){
   box(side,glass,6.34*x,34,d,4.56,63,.22);
   box(side,white,6.34*x+2.92,34,d+.16,.66,65,.28)
  }
  for(let y=4;y<67;y+=5)box(side,cream,0,y,d+.23,46.4,1.27,.33);
  for(const [r,z,c] of [[10,12.1,dark],[8.62,12.44,white]])cyl(side,c,0,85,z,r,.53,r,28).rotation.x=PI/2;
  for(let j=0;j<12;j++){
   const a=j*PI/6;
   box(side,dark,7*Math.sin(a),85+7*Math.cos(a),12.85,.64,1.8,.2).rotation.z=-a
  }
  rod(side,dark,[0,85,13],[5.1,89.9,13],.43);
  rod(side,dark,[0,85,13],[-4,87,13],.5)
 }
 box(p,cream,0,70,0,55,3,48);box(p,cream,0,84,0,24,27,24);box(p,cream,0,98,0,26,3,26)
}
function firehouse(p){
 const brick=0xa23620;
 box(p,brick,0,24,0,37,48,25);
 for(const y of [23,44,47])box(p,cream,0,y,0,38,1.73,27);
 const front=13;
 for(let x=-2;x<=2;x++){
  box(p,glass,x*6.25,33,front,4.26,11,.36);
  box(p,cream,x*6.25,39,front+.32,5.6,1.5,.96)
 }
 for(const [r,z,c] of [[14,13.4,cream],[11.77,13.9,red]]){
  cyl(p,c,0,7,z,r,.55,r,20).rotation.x=PI/2;
  box(p,c,0,3.8,z,r*2,8,.54)
 }
 for(let x=-1;x<=1;x++)box(p,glass,x*6.1,6,14.4,4.77,5,.65);
 for(let k of both){
  box(p,cream,k*15,11,14,4,21,3);
  ball(p,brass,k*15,13,16,1.37,1.85,1.29,-1,7)
 }
 lettering(p,'LADDER 8',0,12,14.32,19.24,4.11,red,white);
 lettering(p,'FDNY',0,44,14.04,19.24,4.44,brick,white)
}
