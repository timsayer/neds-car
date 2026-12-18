// Original miniatures in metres. Locations and proportions are tied to the
// city grid. As with the bridges, arches across the racing line are widened.
// https://www.som.com/projects/one-world-trade-center/
// https://www.esbnyc.com/about/facts-figures
// https://www.nyc.gov/assets/lpc/downloads/pdf/announcements/PERSHING%20SQUARE%20BUILDING%20FINAL_160509.pdf
// https://grandcentralterminal.com/
// https://nycgovparks.org/parks/washington-square-park/monuments/1657
// https://littleisland.org/
import {box,ball,group,quad,cyl,rod,PI,TAU,faces,batch} from './render.js';
import {along} from './track.js';
import {lettering} from './londonstreet.js';
const both=[-1,1],mortar=0xe5c9a1,white=0xfff6db,metal=0xc9d5de,shadow=0x7c7b79,stone=0xd2bca4,
 bronze=0x396c69,glass=0x294762,blue=0x4c84a8,gold=0xf8b02c,dark=0x293348;
function rect(p,c,x,y,z,w,h){
 quad(p,c,[x-w,y-h,z],[x+w,y-h,z],[x+w,y+h,z],[x-w,y+h,z])
}
function fan(p,x,y,z,r,c){
 const v=[[x,y,z]],tri=[];
 for(let j=0;j<=16;j++){
  v.push([x+r*Math.cos(j*PI/16),y+r*Math.sin(j*PI/16),z]);if(j)tri.push(0,j,j+1)
 }
 faces(p,c,v,tri)
}
function block(p,y,w,h,d,col,win=glass,thick=.64){
 box(p,col,0,y+h/2,0,w,h,d);
 for(let k=0;k<4;k++){
  const g=group(p);g.rotation.y=k*PI/2;
  const a=k%2?d:w,b=(k%2?w:d)/2;
  const n=Math.max(2,Math.round(a/4.7));
  for(let i=0;i<n;i++){
   const x=a*((i+.5)/n-.5);
   rect(g,win,x,y+h/2,b+.09,a/(2*n)*thick,h/2-1.4)
  }
  for(let i=4.8;i<h-1;i+=5)rect(g,col,0,y+i,b+.15,a*.499,.61)
 }
 box(p,col,0,y+h,0,w+1.3,1.25,d+1.3)
}
function oneWorld(p){
 const top=[[43,417,0],[0,417,-43],[-43,417,0],[0,417,43]],base=[[31,58,31],[31,58,-31],[-31,58,-31],[-31,58,31]];
 box(p,0x809caa,0,29,0,62,58,62);
 const mix=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);
 for(let i=0;i<4;i++){
  const n=(i+1)%4,A=base[i],B=base[n],C=top[i],D=top[n];
  for(let j=0;j<44;j++){
   const t=j/44,u=(j+1)/44;
   const a=mix(A,C,t),b=mix(B,C,t),d=mix(B,D,t),e=mix(A,C,u),f=mix(B,C,u),g=mix(B,D,u);
   const band=[0x6197b6,0x4c84a4,0x70aecf,0x5182a2][i];
   quad(p,j%4?band:band+0x090909,a,b,f,e);
   quad(p,j%4?0x82b9dc:0x8ec9ee,b,d,g,f);
   if(j%2===0)rod(p,0xbcd2df,a,d,.27,.06,4)
  }
  for(const v of [A,B])rod(p,metal,v,C,.92,.2,6)
 }
 cyl(p,0x587586,0,420,0,20,6,19);cyl(p,metal,0,472,0,4,101,1.8);
 cyl(p,0xf1ffff,0,530,0,1.48,22,.71)
}
function empire(p){
 for(const [y,w,h,d] of [[0,87,30,60],[30,76,29,54],[59,65,22,51],[81,51,185,43],[266,46,22,39],
 [288,37,18,34],[306,33,11,30],[317,23,8,23]])block(p,y,w,h,d,0xdeccaf,0x465669,.51);
 for(const k of both)for(const m of both){
  box(p,white,k*23.8,174,m*19.75,3.7,188,3.7);
  box(p,white,k*11.7,295,m*12,2.45,41,2.3)
 }
 for(let i=0;i<8;i++){
  const a=i*PI/4;
  rod(p,metal,[11*Math.sin(a),321,11*Math.cos(a)],[4*Math.sin(a),370,4*Math.cos(a)],1.75)
 }
 cyl(p,stone,0,345,0,9,42,5,12);cyl(p,shadow,0,370,0,5,9,5,12);
 cyl(p,white,0,377,0,6.12,8,5.6,12);cyl(p,metal,0,411,0,3.5,64,.81,8)
}
function chrysler(p){
 for(const [y,w,h] of [[0,57,54],[54,48,125],[179,38,44]])block(p,y,w,h,w,metal,0x394e6a,.59);
 for(let i=0;i<7;i++){
  const y=215+i*7.25,r=20-i*2.12;
  cyl(p,metal,0,y+4,0,r,11,r,8);
  for(let j=0;j<4;j++){
   const g=group(p);g.rotation.y=j*PI/2;
   fan(g,0,y,r+.5,r,white);fan(g,0,y,r+.72,r*.88,0xb0cee3);
   for(let l=-3;l<=3;l++){
    const v=(a,h)=>[Math.sin(a)*r*h,y+Math.cos(a)*r*h,r+1];
    faces(g,glass,[v(l*.396,.37),v(l*.396+.152,.81),v(l*.396-.152,.81)],[0,1,2])
   }
   if(!i){
    rod(g,metal,[14,215,14],[23,216,23],1.83);
    ball(g,white,23,216,23,2.58,2.21,2.52,.1,7)
   }
  }
 }
 cyl(p,metal,0,289,0,5.26,60,.13,9)
}
function terminal(p){
 const front=21;
 box(p,mortar,0,18,0,112,36,40);
 box(p,0xf4e7c7,0,37,0,116,3,44);
 for(const x of [-30,0,30]){
  rect(p,glass,x,17,front,10,8);
  fan(p,x,25,front,10,glass);
  for(let i=-3;i<=3;i++)rect(p,stone,x+i*2.6,21.4,front+.35,.16,11.1);
  for(let i=0;i<4;i++)rect(p,stone,x,11+i*5,front+.49,9.9,.16)
 }
 for(const k of both)for(const x of [12,18,42,48]){
  cyl(p,white,x*k,21,22,1.81,28,1.53,10);
  for(const h of [7,34])box(p,stone,x*k,h,22,4.18,1.4,4.18)
 }
 box(p,stone,0,6.5,22,116,2,7);
 box(p,0x594e47,0,2.6,21,104,5.2,2);
 lettering(p,'GRAND CENTRAL TERMINAL',0,5.75,25.61,49,3.6,dark,gold);
 for(const [r,z,c] of [[5.7,22,bronze],[4.9,22.51,gold],[4.38,22.73,white]])cyl(p,c,0,40,z,r,.57,r,18).rotation.x=PI/2;
 for(const a of [-.42,1.99])rod(p,dark,[0,40,23.16],[3.33*Math.sin(a),40+3.33*Math.cos(a),23.18],.28);
 for(const i of both)rod(p,stone,[0,48,21],[i*22,38,21],2.27);
 cyl(p,bronze,0,47,21,1.04,5,1.6,8);ball(p,bronze,0,50.2,21,.92,1,.98)
}
function flatiron(p){
 // The Broadway / Fifth wedge points north into Madison Square.
 const points=[[-1,36],[1,36],[14,-33],[-14,-33]];
 for(let i=0;i<4;i++){
  const [x,z]=points[i],[a,b]=points[(i+1)%4],d=Math.hypot(a-x,b-z);
  const g=group(p,(x+a)/2,0,(z+b)/2);g.rotation.y=Math.atan2(z-b,a-x);
  rect(g,0xe9c496,0,43,0,d/2,43);
  const n=Math.round(d/3.5);
  for(let j=0;j<n;j++)rect(g,0x445568,d*((j+.5)/n-.5),40,.07,d/n*.31,39);
  for(let h=4;h<82;h+=4)rect(g,0xe0b787,0,h,.13,d/2,.74);
  for(const y of [10,15,73,82,85])box(g,white,0,y,0,d+1,1.1,1.95)
 }
 cyl(p,mortar,0,42,35,1.62,84,1.62,9)
}
function spire(p,x,y,z,r,h,c){
 box(p,stone,x,y+h*.2,z,r*1.95,h*.4,r*1.95);
 cyl(p,c,x,y+h*.69,z,r,h*.62,.2,6);
 cyl(p,gold,x,y+h+1.2,z,.47,3,.26)
}
function portals(city,s,formal){
 const g=along(city.root,s),r=9.88,base=6;
 for(const k of both){
  box(g,stone,12.72*k,7,0,5.7,14,5.4);
  for(const d of both){
   cyl(g,white,k*12.58,6.85,d*2.8,1.08,13.75,.98,10);
   box(g,white,k*12.58,1,d*2.83,2.6,2,2.4)
  }
  for(let j=0;j<12;j++){
   const pt=i=>[r*k*Math.cos(i*PI/24),base+r*Math.sin(i*PI/24)];
   const [a,b]=pt(j),[u,v]=pt(j+1);
   for(const d of both){
    const z=d*2.7;
    quad(g,white,[a,b,z],[u,v,z],[u,16,z],[a,16,z]);
    rod(g,j%2?mortar:stone,[a,b,z],[u,v,z],.53,.08,6)
   }
   quad(g,stone,[a,b,-2.7],[a,b,2.7],[u,v,2.7],[u,v,-2.7])
  }
  if(formal){
   for(let j=0;j<7;j++){
    const a=(j-3)*.19,x=k*(17+j*3.5),z=28*(1-Math.cos(a));
    cyl(g,stone,x,5,z,.93,10,.86,8);box(g,mortar,x,10,z,3.9,1.4,3.13)
   }
  }
 }
 box(g,white,0,17.9,0,31.4,4.1,5.84);
 for(const y of [15.96,19.86])box(g,mortar,0,y,0,32.45,.58,6.37);
 for(let j=-14;j<15;j++)box(g,stone,j,19.27,2.99,.51,.52,.43);
 if(formal)lettering(g,'MANHATTAN BRIDGE',0,17.71,3.08,19.1,2.45,0x315470,white);
 else for(const k of both){
  box(g,white,k*12.65,11.65,3.22,4.7,.96,2.3);
  ball(g,mortar,12.59*k,7.71,3.5,1.17,2.54,1.04,.06,8);
  ball(g,mortar,12.59*k,10.14,3.5,.75,.83,.74,.06,8)
 }
 batch(g);g.range=430
}
function parkFeatures(city){
 // Freestanding neoclassical façades seen from the grid and the Battery.
 const {root,landmark:L}=city;
 L('City Hall',40.71279,-74.00596,163,39,p=>{
  box(p,mortar,0,10.5,0,76,21,32);
  box(p,stone,0,21.25,0,78,1.66,35);
  for(const k of both){
   for(let j=0;j<3;j++)for(let x=1;x<=6;x++)
    box(p,glass,x*5.54*k,j*5.9+4.6,16.01,2.4,3.46,.31);
   for(let i=0;i<3;i++)cyl(p,white,k*(2.4+4.7*i),11,22,.92,17.4,.87,9);
   box(p,white,k*28,11,18,4,22,6)
  }
  box(p,white,0,2,21,32,3.6,10);
  box(p,mortar,0,20.2,20,32,2.1,9);
  box(p,stone,0,27,0,13,10,12);
  cyl(p,dark,0,28,6.3,3.1,.66,3.1,12).rotation.x=PI/2;
  cyl(p,white,0,28,6.67,2.59,.4,2.59,12).rotation.x=PI/2;
  cyl(p,white,0,34,0,5.88,5,5.88,8);
  ball(p,bronze,0,37.5,0,6.57,5.42,6.57,.1,12);
  cyl(p,white,0,44,0,1.62,5,1.29,7);cyl(p,gold,0,47,0,2.1,2,.2)
 });
 L('Ferry terminal',40.70102,-74.01294,347,48,p=>{
  box(p,0x4d7b90,0,13,0,89,27,42);
  box(p,0xcedce7,0,27.6,0,90,3.7,59).rotation.x=-.12;
  for(let j=-6;j<=6;j++){
   box(p,metal,j*6.86,13,21.6,.65,28,.72);
   if(j%3===0)rod(p,metal,[j*6.86,0,22],[j*6.86,28.6,28.6],.81,.04,6)
  }
  lettering(p,'STATEN ISLAND FERRY',0,17,27,82,6.63,blue,white)
 });
 // Bowling Green. A small original bronze bull, with a lowered head,
 // swept horns and raised tail on an oval plinth by the park railings.
 const bull=along(root,city.data.stops.find(q=>q.name==='Bowling Green').s-10,15.46,.07);bull.rotation.y-=.92;
 const patina=0x865036;
 cyl(bull,0x87796c,0,.12,0,3.12,.51,3.08,16);
 ball(bull,patina,0,2.11,-.18,1.13,.93,1.97,.51,10);
 ball(bull,0x965435,0,2.47,.98,1.27,1.18,1.25,.53,10);
 ball(bull,patina,0,1.77,2.08,.94,.92,.89,.54,8);
 ball(bull,0xb26d37,0,1.44,2.76,.69,.43,.36,.56,8);
 for(const k of both){
  for(const a of both){
   const z=a*1.27;
   rod(bull,patina,[.66*k,2.42,z],[1.04*k,.49,z+a*.4],.26);
   box(bull,dark,1.04*k,.53,z+a*.4,.58,.31,.55)
  }
  ball(bull,dark,.48*k,2.01,2.79,.115,.094,.12);
  rod(bull,0xc5803f,[.6*k,2.31,2.4],[1.41*k,2.69,2.71],.165);
  rod(bull,0xe7ac68,[1.41*k,2.69,2.71],[1.66*k,3.34,3.11],.093)
 }
 rod(bull,patina,[0,2.5,-1.66],[.44,3.39,-2.35],.13);
 rod(bull,patina,[.44,3.39,-2.35],[.15,3.82,-2.81],.12);
 batch(bull);bull.range=178;bull.scale.setScalar(1.57);bull.name='Charging Bull';
 // Subway globes, wrought iron rails and route discs.
 for(const [s,k,name] of [[315,-1,'CITY HALL'],[489,1,'WALL ST'],[967,1,'CHAMBERS'],[2146,1,'42 ST'],[2386,-1,'GRAND CENTRAL'],[2643,-1,'23 ST'],[3183,1,'SPRING ST'],[3310,-1,'CANAL ST']]){
  const p=along(root,s,12.9*k,.244);
  box(p,dark,0,.012,0,2.21,.02,5.2);
  for(const a of both){
   for(const j of both){
    cyl(p,0x124f42,a,1.26,j*2.55,.087,2.58,.083,6);
    ball(p,0x08b062,a,2.86,j*2.55,.31,.32,.31,-1,7);
    cyl(p,white,a,2.72,j*2.55,.316,.16,.316,9)
   }
   for(let j=-6;j<=6;j++)box(p,0x154b3e,a,.63,j*.408,.072,1.25,.071);
   box(p,0x144b3c,a,1.22,0,.13,.15,5.12)
  }
  lettering(p,'SUBWAY',0,2.03,2.61,2.54,.69,dark,white);
  const side=group(p,-k,1.17,0);
  side.rotation.y=-k*PI/2;
  lettering(side,name,0,.48,.054,5.21,.76,dark,white);
  for(let i=-1;i<=1;i++)cyl(side,[0x12a053,0xe23130,0xffbd2d][i+1],i*.64,-.26,.077,.28,.11,.28,9).rotation.x=PI/2;
  batch(p);p.range=159
 }
}
export function monuments(city){
 parkFeatures(city);
 const {landmark:L,data}=city;
 const s=name=>data.stops.find(q=>q.name===name).s;
 L('One World Trade Center',40.71274,-74.01338,258,43,oneWorld);
 L('Oculus',40.71165,-74.01148,256,55,p=>{
  for(let j=-14;j<=14;j++){
   const h=1.04-Math.cos(j*.11)*.55;
   for(const k of both){
    rod(p,white,[j*3.6,1,k*10],[j*3.6,16,k*18],1.61);
    rod(p,white,[j*3.6,16,k*18],[j*3.78,68*h,k*48*h],1.07)
   }
  }
  box(p,blue,0,7,0,101,14,24)
 });
 L('Woolworth Building',40.71224,-74.00835,111,37,p=>{
  block(p,0,61,102,64,stone);block(p,102,36,91,34,mortar);
  for(const k of both)for(const d of both)spire(p,k*15.3,183,d*15,3.6,33,bronze);
  spire(p,0,192,0,14,49,bronze)
 });
 L('Municipal Building',40.71359,-74.00418,209,58,p=>{
  block(p,0,95,86,44,mortar);block(p,86,43,28,38,stone);
  cyl(p,white,0,130,0,14,37,11);spire(p,0,148,0,7,21,gold)
 });
 L('Trinity Church',40.70812,-74.01217,112,30,p=>{
  box(p,0x855846,0,15,-15,41,30,60);
  for(const k of both){
   box(p,0x564946,10*k,34,-15,24,3,61).rotation.z=-.55*k;
   for(let j=-3;j<3;j++)box(p,dark,20.55*k,17,j*10-12,.5,17,5)
  }
  box(p,0x9d6f57,0,27,20,18,54,18);cyl(p,0x614a44,0,69,20,10,41,.44,8);
  box(p,gold,0,91,20,.85,6,.85);box(p,gold,0,92,20,4,.8,.8)
 });
 L('Castle Clinton',40.70347,-74.01680,86,31,p=>{
  cyl(p,0xae573a,0,6,0,31,13,31,26);
  cyl(p,0x663d31,0,13,0,31.7,1.2,31.7,26);
  for(let i=0;i<26;i++){
   const g=group(p);g.rotation.y=i*TAU/26;
   box(g,dark,0,7,30.93,2.61,3,1.1)
  }
 });
 L('Little Island',40.74207,-74.01032,90,46,p=>{
  for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
   const y=24+5*Math.sin(i-j)+2*Math.sin(j),x=i*14,z=j*14;
   cyl(p,stone,x,-10,z,1.82,64,1.58,6);
   cyl(p,white,x,y-7,z,1.97,13,11.2,7);cyl(p,0x69a644,x,y,z,11.21,2,11.1,8);
   if((i+j)%2===0){
    cyl(p,0x855834,x,y+4,z,1.08,8,1.1,6);ball(p,j%2?0x76ac35:0x379555,x,y+9,z,5.4,7,5.5,.03,6)
   }
  }
 });
 L('The Vessel',40.75397,-74.00214,246,26,p=>{
  for(let i=0;i<8;i++){
   const r=12+i*1.83,y=i*5.66;
   for(let j=0;j<12;j++){
    const pt=(a,h,d)=>[Math.sin(a*PI/6)*d,h,Math.cos(a*PI/6)*d];
    rod(p,0x92472d,pt(j,y,r),pt(j+1,y,r),1);
    for(const k of both)rod(p,0xff8745,pt(j,y,r),pt(j+.5*k,y+5.66,r+2),.98)
   }
  }
 });
 L('30 Hudson Yards',40.7541,-74.00097,208,38,p=>{
  block(p,0,58,290,64,0x99b5bc,0x487391,.88);
  block(p,290,43,65,52,0x8dacb5,0x4d7792,.88);
  box(p,white,0,306,40,36,4,39).rotation.y=.77
 });
 L('Empire State Building',40.74844,-73.98566,117,55,empire);
 L('One Vanderbilt',40.75282,-73.97863,209,40,p=>{
  for(const [y,w,h] of [[0,63,246],[246,49,67],[313,33,52],[365,18,30]])
   block(p,y,w,h,w,0x93aab8,blue,.93);
  cyl(p,white,6,406,5,1.76,43,1.32)
 });
 L('Chrysler Building',40.75162,-73.97551,209,34,chrysler);
 L('Grand Central Terminal',40.75258,-73.97715,209,63,terminal);
 L('Flatiron Building',40.74105,-73.9897,22,35,flatiron);
 portals(city,s('Washington Square')-6,false);
 portals(city,s('Bowery')+49,true)
}
