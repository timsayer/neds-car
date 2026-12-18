// Bespoke roadside reconstructions for the Highland circuit. Dimensions are
// deliberately compressed to keep the outlines recognisable on a phone.
// Castle surveys and architectural descriptions:
// https://her.highland.gov.uk/api/LibraryLink5WebServiceProxy/FetchResourceFromStub/1-2-3-6-5-1_ea4bd3f70392df4-123651_05708c1d4036725.pdf#page=94
// Historic Environment Scotland LB24632, LB1797, GDL00160, SM1895, LB369.
// https://www.historicenvironment.scot/visit/all/beauly-priory/history-and-stories/
// https://www.historicenvironment.scot/visit/all/castle-of-old-wick/
import {group,box,cyl,ball,PI,TAU,rod,quad,faces} from './render.js';
import {lettering} from './londonstreet.js';
import {seeded} from './ribbons.js';
const slate=0x3b455b,sand=0xc18c78,tan=0xc6a479,white=0xfffadf,ivory=0xf5e3bb,glass=0x233550,sea=0x274275,stone=0x8b847c,brass=0xf7bd36,wood=0x523733,both=[-1,1];
function pane(p,c,x,y,z,w,h){
 quad(p,c,[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z])
}
function windows(p,x,y,z,n,floors,space=3.25,trim=ivory,h=1.94){
 for(let i=0;i<n;i++)for(let j=0;j<floors;j++){
  const a=x+(i-(n-1)/2)*space,b=y+j*3.63;
  pane(p,trim,a,b,z+.026,1.52,h+.36);
  pane(p,glass,a,b,z+.058,1.12,h);
  pane(p,trim,a,b+.19,z+.08,1.12,.094);
  pane(p,trim,a,b,z+.092,.069,h)
 }
}
export function saltire(p,x,y,z,size=1){
 const g=group(p,x,y,z);g.scale.setScalar(size);
 cyl(g,white,0,3.96,0,.083,8,.067,6);
 ball(g,brass,0,8.1,0,.18,.19,.18,0,6);
 const pt=(u,t,d=0)=>[4.71*u,6.21+2.9*(t-.5)-.23*u,.32*Math.sin(8*u)+d];
 for(let i=0;i<9;i++){
  const u=i/9,v=(i+1)/9;
  quad(g,0x0058b5,pt(u,0),pt(v,0),pt(v,1),pt(u,1));
  for(const s of both)for(const z of [-.03,.03]){
   const l=t=>s===1?t:1-t;
   quad(g,white,pt(u,Math.max(0,l(u)-.09),z),pt(v,Math.max(0,l(v)-.09),z),pt(v,Math.min(1,l(v)+.09),z),pt(u,Math.min(1,l(u)+.09),z))
  }
 }
}
export function cottage(p,x,z,w,d,h,c=white,roof=slate,n=3){
 box(p,c,x,h/2-1,z,w,h+2,d);
 gable(p,x,h,z,w*.5,d*.5,2.8,c,roof);
 windows(p,x,h-1.57,z+d/2,n,1,(w-2)/n,white,1.61);
 if(h>5)windows(p,x,h-5,z+d/2,n,1,(w-2)/n,ivory,1.76);
 pane(p,wood,x,1.54,z+d/2+.14,1.79,3.16);
 for(const s of both)box(p,c,x+s*(w*.5-1.22),h+2.51,z,.84,3.55,1.58)
}
function gable(p,x,y,z,w,d,h,wall,c=slate){
 for(const s of both){
  faces(p,wall,[[x+s*w,y,z-d],[x+s*w,y,z+d],[x+s*w,y+h,z]],[0,1,2]);
  box(p,c,x,y+h*.5,z+s*d/2,2*w+.42,.31,Math.hypot(d,h)+.52).rotation.x=s*Math.atan2(h,d)
 }
}
function battlements(p,x,y,z,w,d,c){
 box(p,c,x,y-.17,z,w+.51,.88,d+.51);
 for(const s of both){
  const nw=Math.floor(w/1.96),nd=Math.floor(d/1.96);
  for(let i=0;i<=nw;i++)box(p,c,x+(i/nw-.5)*w,y+.39,z+s*d/2,1.18,1.31,.69);
  for(let i=1;i<nd;i++)box(p,c,x+s*w/2,y+.39,z+(i/nd-.5)*d,.69,1.31,1.18)
 }
}
function turret(p,x,y,z,r,h,c,spire=0){
 cyl(p,c,x,y+h*.5,z,r,h,r,12);
 cyl(p,c,x,y+h-1.2,z,r,.94,r+.4,12);
 cyl(p,c,x,y+h-.4,z,r+.4,.85,r+.4,12);
 for(let i=0;i<10;i++){
  const a=i*TAU/10;
  if(!spire)box(p,c,x+Math.sin(a)*r,y+h+.55,z+Math.cos(a)*r,r*.36,1.13,.68).rotation.y=a;
  if(i%2===0&&h>=5)for(let j=3;j<h-1;j+=4){
   box(p,glass,x+Math.sin(a)*r*.98,y+h-j,z+Math.cos(a)*r*.98,r*.32,1.75,.12).rotation.y=a
  }
 }
 if(spire){
  cyl(p,slate,x,y+h+.59,z,r+.57,1.31,r+.21,12);
  cyl(p,slate,x,y+h+1+spire/2,z,r+.23,spire,.14,12);
  cyl(p,slate,x,y+h+spire+2,z,.075,2,.055,5);
  ball(p,brass,x,y+h+spire+2.1,z,.24,.24,.24,0,7)
 }
}
export function ness(p){
 // The two blocks rise at different heights on Castle Hill. The projecting
 // court tower is square, with a taller circular tower on the other side.
 const biscuit=0xe4ac90,brick=0xb96958;
 box(p,sand,0,6,0,32,15,13);
 battlements(p,0,13.5,0,32,13,biscuit);
 windows(p,0,3.14,6.5,9,3,3.28,biscuit,2.43);
 for(const y of [1.21,8.86,12.66])box(p,biscuit,0,y,0,32.6,.34,13.4);
 box(p,brick,12,8.89,5.1,8.7,20.6,10);
 battlements(p,12,19.2,5.1,8.7,10,biscuit);
 windows(p,12,3.55,10.1,2,4,3.7,biscuit,2.42);
 for(const k of both)turret(p,12+k*4.3,14.7,10.07,1.3,6.1,sand);
 turret(p,-13,-1,5.6,4.42,21.97,sand);
 turret(p,-16,-1,-4.52,3.3,26.1,brick);
 turret(p,15,0,-5.12,2.8,16.7,sand);
 saltire(p,-16,25,-4.52,1.31);
 box(p,sand,0,4.16,7.79,6.7,8.6,3.64);
 battlements(p,0,8.52,7.79,6.7,3.64,biscuit);
 pane(p,wood,0,2.3,9.65,3.77,5.15);
 cyl(p,wood,0,4.78,9.65,1.87,.15,1.87,15).rotation.x=PI/2;
 for(let j=0;j<4;j++)box(p,biscuit,0,.48-j*.21,10+j*.5,4.5+j*.52,.54,1.2);
 // Flora MacDonald's bronze figure, looking out with a hand to her brow.
 const bronze=0x31463f;
 box(p,0x9c8b84,-7,1,10,2.37,3.25,2.31);
 cyl(p,bronze,-7,3.83,10,1.04,2.42,.38,8);
 ball(p,bronze,-7,5.24,10,.54,.82,.43,0,7);
 ball(p,bronze,-6.94,6.33,10.1,.45,.55,.44,0,7);
 rod(p,bronze,[-7.42,5.58,10],[-8,6.2,10.4],.19);
 rod(p,bronze,[-8,6.2,10.4],[-6.89,6.62,10.58],.16)
}
export function dunrobin(p){
 // French chateau roofs, central clock tower, low terrace, formal parterres.
 const ash=0xe7d7b9;
 box(p,ash,0,8,-1,43,19,12);
 windows(p,0,2.36,5,12,4,3.32,white,2.27);
 gable(p,0,17.5,-1,21.5,6,5,ash);
 for(const side of both){
  const x=side*16;
  box(p,ivory,x,9,4.5,10,20,9);
  windows(p,x,2.4,9,3,4,2.6,white,2.29);
  battlements(p,x,18.93,4.5,10,9,white);
  turret(p,side*21,0,9,2.35,22.8,ivory,9);
  turret(p,side*10.88,8,9,1.47,12,white,6);
  turret(p,side*20,0,-5.68,2.9,24.2,ash,8);
  turret(p,side*9.7,0,-4.87,3,21.23,white,8);
  for(let k=0;k<2;k++){
   const q=group(p,side*(5.8+k*4.62),16,4.06);
   box(q,ivory,0,1,.44,2.96,4.2,2.9);
   faces(q,ash,[[-1.48,3.1,1.91],[1.48,3.1,1.91],[0,5.1,1.91]],[0,1,2]);
   pane(q,glass,0,2.12,1.95,1.24,1.86)
  }
  box(p,0x739d44,side*12,.21,15,20,1,10);
  for(const z of [11.04,18.75])box(p,0x446e38,side*12,1.03,z,19.1,.8,.62);
  for(const x of [4,9,14,19]){
   cyl(p,0x396540,side*x,1.72,11.14,.99,3.3,.17,7);
   box(p,0xe08877,side*x,.84,15,3.5,.27,4.65)
  }
  cyl(p,white,side*11.32,1.01,14.86,2.55,.73,2.52,12);
  cyl(p,0x60bbd6,side*11.32,1.39,14.86,2.31,.04,2.31,12)
 }
 box(p,ivory,0,11,6.4,8.4,25,7);
 windows(p,0,3.01,9.9,2,4,3.33,white,2.26);
 for(const k of both)turret(p,k*4.19,14.7,9.7,1.42,10.5,white,6.49);
 cyl(p,slate,0,28.48,6.4,6.51,10.34,.06,4).rotation.y=PI/4;
 cyl(p,slate,0,20.12,9.99,2.16,.28,2.16,14).rotation.x=PI/2;
 cyl(p,white,0,20.12,10.2,1.82,.23,1.82,14).rotation.x=PI/2;
 box(p,slate,0,20.94,10.46,.18,1.64,.12);
 box(p,slate,.61,20.12,10.46,1.34,.18,.13).rotation.z=-.37;
 saltire(p,0,33.7,6.4,1.11)
}
export function mey(p){
 const c=0xc9ab89;
 box(p,c,0,6.08,0,29,14,13.1);
 gable(p,0,13,0,14.5,6.54,3.1,c);
 windows(p,0,2.56,6.55,8,3,3.32,0xe0c9aa);
 for(const x of [-10,-5,6,12])box(p,stone,x,15.58,-.6,2.61,4.3,1.4);
 turret(p,-14,0,6,2.39,19,c);
 box(p,c,10,8,6.2,8.21,18,6.34);
 battlements(p,10,17,6.2,8.21,6.34,c);
 windows(p,10,2.86,9.37,2,4,3.25,ivory);
 turret(p,14.5,7,9.44,1.37,12,c);
 box(p,c,-2,4.05,7.5,7.92,9,5.39);
 battlements(p,-2,8.55,7.5,7.92,5.39,c);
 for(let j=-1;j<2;j++)pane(p,glass,j*2-2,5.9,10.24,1.35,3.86);
 pane(p,wood,-2,1.9,10.27,2.56,3.53);
 box(p,0x668c3c,0,.67,12,32,1.46,1.45)
}
function lancet(p,x,y,z,w,h,c){
 for(const s of both)box(p,c,x+s*w,y+h/2,z,.53,h,.82);
 for(let j=0;j<10;j++){
  const u=j/5-1;
  const pt=(q,r,d)=>[x+r*q,y+h+(1-Math.abs(q)**1.5)*r*1.74,z+d];
  quad(p,c,pt(u,w,0),pt(u+.2,w,0),pt(u+.2,w+.46,0),pt(u,w+.46,0));
  quad(p,stone,pt(u,w,0),pt(u+.2,w,0),pt(u+.2,w,-.72),pt(u,w,-.72))
 }
}
export function priory(p){
 const c=0x99867a,lintel=0xb3a88a;
 for(const k of both){
  for(let j=0;j<6;j++){
   const x=(j-2.5)*4.3;
   box(p,c,x,2.02,5*k,4.36,4.8,1.43);
   lancet(p,x,4.28,5.76*k,1.48,3.54,lintel);
   box(p,c,x-2.09,5.32,k*5,1.04,11,.94)
  }
  box(p,c,0,10.94,k*5,26,.88,1.34);
  const g=group(p,k*12.67,0,0);g.rotation.y=k*PI/2;
  for(const i of [-1,0,1])lancet(g,i*3.1,2.7,0,1.2,i?8.7:11.12,c);
  box(g,c,0,1.18,0,10,3.03,1.24);
  for(const i of both){
   box(g,c,i*4.81,5.51,.11,1.84,12,1.72);
   rod(g,lintel,[i*6.03,10.14,0],[0,16.18,0],.56,0,6)
  }
 }
}
export function cathedral(p){
 const wall=0xcd987b;
 for(const branch of [0,1]){
  const g=group(p);g.rotation.y=branch*PI/2;
  const l=branch?12:18;
  box(g,wall,0,5,0,2*l,12,10.2);
  gable(g,0,11,0,l,5.1,5.21,wall);
  for(const k of both){
   for(let i=0;i<(branch?2:3);i++){
    const x=k*(7.2+i*4.42);
    pane(g,glass,x,5.38,5.17,1.78,5.91);
    lancet(g,x,2.48,5.63,.9,5.17,ivory);
    box(g,wall,x+k*2.09,4.93,5.29,.64,9.85,1.36)
   }
   const end=group(g,l*k,0,0);end.rotation.y=k*PI/2;
   for(const i of [-1,0,1]){pane(end,glass,i*2.3,7.07,.09,1.37,6.72);lancet(end,i*2.3,3.74,.44,.71,6.1,ivory)}
   pane(end,wood,0,1.59,.09,2.68,3.51)
  }
 }
 box(p,wall,0,16,0,8.5,13,8.5);
 for(let j=0;j<4;j++){
  const g=group(p);g.rotation.y=j*PI/2;
  for(const k of both){
   pane(g,glass,k*1.5,18.4,4.31,1.73,4.11);
   lancet(g,k*1.5,16.32,4.49,.94,3,ivory)
  }
 }
 battlements(p,0,22.24,0,8.63,8.63,ivory);
 cyl(p,slate,0,31,0,5.3,17.73,.16,8);
 rod(p,brass,[0,39.62,0],[0,42.7,0],.11);
 rod(p,brass,[-.91,41.63,0],[.91,41.63,0],.11)
}
export function ruin(p,kind='wick'){
 // Give each collapsed wall its own fractured outline and window voids.
 const rng=seeded(kind.length*999),base=kind==='ardvreck'?0xb1987d:0x827570;
 function wall(x,y,z,n,h,angle){
  const g=group(p,x,y,z);g.rotation.y=angle;
  for(let i=0;i<n;i++){
   const ht=h*(.76+.24*Math.sin(i*1.26)+rng()*.17),a=(i-(n-1)/2)*1.51;
   const c=[base,base,base,0x8a827d][Math.floor(rng()*4)];
   if(i%3===1&&ht>6){
    box(g,c,a,1.55,0,1.55,4,1.48);box(g,c,a,5.14+(ht-5.14)*.5,0,1.55,ht-5.14,1.48)
   }else box(g,c,a,ht/2-.43,0,1.55,ht+.86,1.48);
   box(g,0x897d63,a,ht,.06,1.56,.53,.99).rotation.z=(rng()-.5)*.62
  }
 }
 if(kind==='ardvreck'){
  wall(-3,0,-4,10,5,0);wall(2,0,4,5,10,0);wall(5,0,0,6,15,PI/2);
  wall(-9.4,0,0,6,3.7,PI/2);wall(-5,0,4,6,3.1,0);
  cyl(p,base,5.8,3.5,4.1,2.83,8,2.61,9);
  wall(6.4,6.8,5.71,2,3,0)
 }else if(kind==='sinclair'){
  for(const x of [-14,-3,12]){
   wall(x,0,6,7,x===-3?13:7,0);wall(x,0,-5,7,x===-3?14:8,0);
   wall(x-5,0,0,8,x<0?7:15,PI/2);wall(x+5,0,0,8,x===-3?16:9,PI/2)
  }
 }else if(kind==='moine'){
  wall(0,0,-3,11,4.32,0);wall(0,0,3,11,3.1,0);
  for(const k of both)wall(k*7.6,0,0,4,6,PI/2)
 }else{
  const h=kind==='varrich'?9:15;
  for(const k of both){wall(0,0,k*4,6,h,0);wall(k*4,0,0,6,h,PI/2)}
  if(kind==='varrich')for(let j=0;j<14;j++)box(p,slate,0,j*.61,6.84+j*.1,3,.23,1.71)
 }
 for(let i=0;i<29;i++)box(p,base,rng()*14-7,rng()*.41,rng()*4+5,1.68,.94,1.12).rotation.x=rng()*1.7
}
export function broch(p,cairn=false){
 const rng=seeded(cairn?141:142);
 for(let j=0;j<(cairn?9:6);j++){
  const n=32,r=(cairn?8-.69*j:7.52-.27*j);
  for(let i=0;i<n;i++){
   const theta=(i+j*.5)*TAU/n;
   if((Math.cos(theta)>.975&&j<4)||(!cairn&&j>2+.9*Math.sin(theta*3)+Math.cos(theta)))continue;
   const col=[0x9d978e,0xb5a69c,0x8e8982,0x868682][Math.floor(4*rng())];
   box(p,col,Math.sin(theta)*r,j*.71,Math.cos(theta)*r,1.71,.79,1.82).rotation.y=theta
  }
 }
 if(cairn)cyl(p,stone,0,6.16,0,3.17,.94,2.35,14);
 box(p,0x27252f,0,1.1,5.77,2.9,2.75,.49);
 box(p,stone,0,2.74,7.8,4.28,.66,2.16)
}
export function fyrish(p){
 for(const x of [-14.1,-10,-6,-2,2,6,10,14.1]){
  const h=Math.abs(x)>8?7:10;
  box(p,stone,x,h*.43,0,2.01,h+.53,2.01);
  cyl(p,0x968d84,x,h+.25,0,1.26,1.99,.88,7)
 }
 for(const x of [-4,0,4]){
  for(let i=0;i<9;i++){
   const v=(j,r,z)=>[x+r*Math.cos(j*PI/9),6+r*Math.sin(j*PI/9),z];
   for(const z of both)quad(p,stone,v(i,1.42,z),v(i,2.53,z),v(i+1,2.53,z),v(i+1,1.42,z));
   quad(p,stone,v(i,1.42,-1),v(i,1.42,1),v(i+1,1.42,1),v(i+1,1.42,-1))
  }
 }
}
export function inn(p){
 // The old hotel with octagonal tower, and its row of colourful gables.
 cottage(p,-10,-1,17,9,9,white,slate,5);
 turret(p,-13,0,4,3.3,11.6,ivory,5.41);
 for(let j=0;j<6;j++){
  const c=[0x23a29a,0xf6c336,0x9fca51,0xef9634,0xe45a46,0x3e87bb][j];
  const g=group(p,1.24+j*3.8,0,-.2);g.rotation.y=PI/2;
  box(g,c,0,3.44,0,9,8.93,3.72);gable(g,0,7.7,0,4.5,1.86,2.53,c);
  windows(p,1.24+j*3.8,2.11,4.37,1,2,2.8,white,2.36)
 }
}
export function groats(p){
 cyl(p,white,0,3.7,0,.32,8.6,.28,10);
 for(let j=0;j<3;j++)cyl(p,0x1d202a,0,j*1.31+.59,0,.322,.56,.32,10);
 for(let i=0;i<3;i++){
  const k=i%2?1:-1,y=i*1.23+4.49;
  box(p,white,k*3.14,y,0,6.62,1.12,.32);
  faces(p,white,[[k*6.4,y+.56,.16],[k*7.32,y,.16],[k*6.4,y-.56,.16]],[0,1,2]);
  lettering(p,["LAND'S END","ORKNEY","INVERNESS"][i],k*3.35,y,.23,5.61,.97,white,0x152232)
 }
 ball(p,white,0,8.31,0,.59,.61,.59,0,9)
}
export function malt(p){
 cottage(p,-5,0,21,8,8.4,ivory,slate,7);
 for(const x of [4.51,10]){
  box(p,white,x,5.31,0,5.3,12.1,7.9);
  for(const [y,w,h,t] of [[12,4.19,3.8,1.17],[14.46,1.49,1.39,1.43],[16.2,2.16,2.22,.61]]){
   cyl(p,y===14.46?ivory:slate,x,y,0,w,h,t,4).rotation.y=PI/4
  }
 }
 cyl(p,0x955743,-11,10,-3,1.91,24,1.11,9);
 for(let i=0;i<4;i++){
  cyl(p,0xb47542,-7.6+i*2,1.07,6,.93,2.2,.89,10);
  for(let y of [.54,1.71])cyl(p,slate,-7.6+i*2,y,6,.96,.19,.96,10)
 }
}
// White harl on an E-plan tower house with three projecting wings.
export function dunbeath(g){
 cottage(g,0,0,27,11,15,white,slate,8);
 for(const x of [-10,0,10]){
  const h=x?17:19;
  box(g,white,x,h/2,6,7,h,5);
  battlements(g,x,h,6,7,5,white);
  windows(g,x,2.27,8.51,2,4,3,0xcbbcaa,2.02);
  turret(g,x+3.4,11,8.51,1.44,h-9,white,4.7)
 }
 turret(g,-13.4,0,-4.8,2.81,22,white,7);
 for(const x of [-10,-4,3,10])box(g,white,x,18,-2,2.16,4.75,1.16)
}
// The Helmsdale memorial: father in kilt, boy, mother with infant.
export function emigrants(g){
 const bronze=0x4e493c,light=0x827563;
 cyl(g,slate,0,.54,0,4.79,2,4.16,8);
 box(g,light,0,.96,3.9,3.74,1.16,.2);
 for(const [x,f] of [[-1.44,1],[.24,.55],[1.76,.94]]){
  const m=group(g,x,1.54,x>.5?-.56:0);m.scale.setScalar(f);
  if(x>.5)m.rotation.y=2;
  for(const k of both){
   rod(m,bronze,[k*.52,0,k*.2],[k*.43,2.61,0],.24);
   rod(m,bronze,[k*.7,4.13,0],[k*1,3.07,.26],.22);
   rod(m,bronze,[k,3.07,.26],[k*.35,x>.5?3.6:2.29,.63],.22)
  }
  cyl(m,bronze,0,x>.5?1.33:2.16,0,.91,x>.5?2.68:1.22,.53,10);
  cyl(m,bronze,0,3.42,0,.49,1.89,.81,9);
  ball(m,bronze,0,4.82,.03,.54,.69,.56,0,9);
  ball(m,light,0,5.24,-.11,.62,.34,.67,0,7);
  if(x>.5)ball(m,light,.46,3.87,.81,.45,.47,.86,0,7)
 }
}
// Historic Environment Record MHG30102, four kilns in two pairs.
export function neakie(g){
 for(const x of [-9,-3.5,3.5,9]){
  box(g,stone,x,3.3,0,5.54,8.14,6.5);
  cyl(g,stone,x,7,0,2.75,1.96,2.58,10);
  cyl(g,slate,x,8,0,1.97,.11,1.94,10);
  pane(g,slate,x,1.46,3.28,2.97,3.4);
  cyl(g,slate,x,3.18,3.27,1.49,.1,1.49,13).rotation.x=PI/2
 }
 cottage(g,-10,-6,10,5,5.68)
}
export function dounreay(g){
 box(g,0xaaa9a8,9,6,-3,13,15,7.3);
 box(g,ivory,-7,4,-3,13,9,9);
 box(g,slate,9,11.64,-3,13.2,1.28,7.53);
 cyl(g,0xbbc8d1,-3,1.04,1,8.23,6.33,8.14,15);
 ball(g,0xd8e3ea,-3,10,1,10.7,10.7,10.7,.31,16);
 for(const x of [6.61,10.56])cyl(g,stone,x,12.8,-4,1.42,25.78,.93,10)
}
// Tower and municipal buildings on Tain High Street. The clock faces
// look out in three directions. Historic Environment Scotland Doc 600016945.
export function tain(g){
 cottage(g,2,-1,22,10,9.3,0xd8b895,slate,6);
 const c=0xb08f77;
 box(g,c,-7.41,10.56,3,7.61,22.1,7.63);
 for(const y of [4.36,14.42,20.99])box(g,0xd7b891,-7.41,y,3,8.16,.48,8.12);
 for(let j=-1;j<=1;j++){
  const a=group(g,-7.41,0,3);a.rotation.y=PI*j/2;
  windows(a,0,7.31,3.81,1,2,2.63,0xe7c7a1,2.74);
  cyl(a,slate,0,17.53,3.94,2.34,.32,2.34,16).rotation.x=PI/2;
  cyl(a,white,0,17.53,4.14,1.98,.18,1.98,16).rotation.x=PI/2;
  box(a,slate,0,18.37,4.28,.19,1.79,.09);
  box(a,slate,-.51,17.11,4.28,1.4,.19,.09).rotation.z=.74
 }
 cyl(g,slate,-7.41,27,3,4.41,11,.39,8);
 for(const x of [-11.31,-3.61])for(const z of [-.82,6.72])turret(g,x,18.51,z,1.08,3.96,c,4.52);
 turret(g,11,0,2,3.19,15.87,c)
}
// Balnakeil church: a ruined T-plan kirk with bellcote. HES LB486.
// Reay: the remaining aisle of the old kirk (SM615).
export function kirkyard(p,reay=false){
 const c=0x8a8279;
 if(!reay){
  box(p,c,0,2,-3,18,5.3,1);
  box(p,c,0,2,-5,6.71,5.8,4.3);
  for(let j=-2;j<=2;j++)box(p,c,j*3.66,2.18,3,2.11,4.9,1);
  box(p,c,0,4.23,3,18,1.2,1)
 }
 for(const k of both){
  const x=k*(reay?3.42:8.45),z=reay?2.82:0;
  box(p,c,x,2.11,z,1,5.42,6.94);
  const pt=(s,v)=>[x+s*.51,v===1?8.74:4.76,z+(v-1)*3.49];
  for(const s of both)faces(p,c,[pt(s,0),pt(s,1),pt(s,2)],[0,1,2]);
  for(let i=0;i<2;i++)quad(p,c,pt(-1,i),pt(1,i),pt(1,i+1),pt(-1,i+1));
  if(k===1&&!reay){
   for(const j of both)box(p,c,x,8.9,z+j*.71,.74,2,.43);
   box(p,c,x,10.02,z,.85,.51,2.1)
  }
 }
 for(let j=0;j<11;j++){
  const x=j*1.96-10,y=1.41+.42*Math.sin(j*3.61),z=6.24+(j%2)*1.72;
  box(p,j%3?0xa7a093:stone,x,y*.5,z,.86,y,.45).rotation.z=.11*Math.sin(j)
 }
}
// Paired navigation beacons above the Berriedale harbour.
export function candlesticks(g){
 for(const k of both){
  cyl(g,0xac9c82,k*6,5.23,0,2.51,11.26,1.5,11);
  cyl(g,0xac9c82,k*6,11.17,0,1.69,1,2.1,11);
  cyl(g,stone,k*6,11.97,0,2.12,.69,2.12,11);
  box(g,slate,k*6,2.1,2.22,1.13,3.51,.17)
 }
}
// Scotland in Bloom planting along the shopfronts.
export function alness(g){
 for(const k of [-1,0,1]){
  const x=k*9;
  cottage(g,x,0,9,6.8,7.12,[0xf4dbbb,0xe6c8a0,white][k+1]);
  box(g,[0x264539,0x8d3841,0x1b5574][k+1],x,1.92,3.56,9,4.16,.6);
  for(const s of [-1,1]){
   box(g,0x89b0b1,x+2.29*s,1.76,3.86,3.15,2.44,.14);
   box(g,wood,x+2.29*s,.54,5.88,3.74,1.05,1);
   for(let j=0;j<9;j++){
    ball(g,[0xffb620,0xe32b48,0xe791af,0xfaffd5][j%4],x+2.29*s+(j-4)*.39,1.21+.19*Math.sin(j),5.89,.43,.44,.45,0,5)
   }
  }
 }
}
export function garve(g){
 // A glimpse of the Kyle line. Blue two-car train and yellow cab fronts.
 cottage(g,1,-5,13,6.5,5,ivory,slate,4);
 box(g,stone,0,.52,-1.56,38,1.61,5);
 for(const k of both)box(g,slate,0,.14,3.9+k*1.16,38,.28,.21);
 for(const k of both){
  const x=8*k;
  box(g,0x1f4a87,x,2.57,3.9,15.65,4.12,4.12);
  box(g,0x8295aa,x,4.77,3.9,15.67,.47,3.89);
  box(g,brass,x+k*7.78,2.51,3.9,.39,4.03,4.16);
  box(g,glass,x+k*8.02,3.47,3.9,.22,1.72,3.32);
  for(let j=-3;j<=3;j++)box(g,0x163048,x+j*2.05,3.09,3.92,1.79,1.47,4.24);
  for(const s of both)cyl(g,slate,x+s*5.13,.69,3.9,.71,4.13,.71,7).rotation.x=PI/2
 }
}
// Paired red-sandstone cathedral towers by the Ness, single square
// Caithness tower at St Peter's & St Andrew's, Thurso (HES LB42011).
export function westFront(g,ness){
 const c=ness?0xb16e5b:0x8e8680,edge=ness?0xe4ac89:0xcbbdab;
 const arch=(x,y,z,r,h)=>{
  pane(g,glass,x,y+h*.5,z,r*2,h);
  faces(g,glass,[[x-r,y+h,z],[x+r,y+h,z],[x,y+h+1.68*r,z]],[0,1,2]);
  lancet(g,x,y,z+.08,r,h,edge);
  box(g,edge,x,y+h*.52,z+.11,.113,h*1.03,.19)
 };
 const nave=group(g,0,0,-3);
 nave.rotation.y=PI*.5;
 box(nave,c,0,5.4,0,22,13.1,16);
 gable(nave,0,11.93,0,11,8,7,c);
 for(const k of both)for(let i=0;i<5;i++){
  const z=6.1-i*4.71;
  box(g,edge,8*k,5.16,z,1.55,12.97,1.07);
  cyl(g,c,8*k,12.99,z,1.18,3,.08,4);
  box(g,glass,8.02*k,6.13,z-2.17,.26,6.75,1.85)
 }
 const towers=ness?[-8.66,8.66]:[0];
 for(const x of towers){
  const h=ness?23:26;
  box(g,c,x,h/2,6.81,6.81,h,6.76);
  battlements(g,x,h,6.81,6.96,7.01,edge);
  for(const k of both)for(const dz of both){
   box(g,c,x+k*3.36,h*.5,6.81+dz*3.38,1.21,h+1.4,1.25);
   cyl(g,edge,x+k*3.36,h+1.31,6.81+dz*3.38,1.05,2,.19,4)
  }
  for(const k of both)arch(x+k*1.24,h-7.91,10.29,.78,4.12);
  for(const y of [7,h-9])box(g,edge,x,y,6.81,7.46,.57,7.41);
  arch(x,0,10.23,1.93,3.26)
 }
 if(!ness){
  for(const k of both)arch(5.64*k,1.59,8.13,1.22,6.51);
  cyl(g,slate,0,11.87,10.32,2.11,.31,2.12,12).rotation.x=PI/2;
  cyl(g,ivory,0,11.87,10.51,1.83,.22,1.83,12).rotation.x=PI/2;
  box(g,slate,0,12.61,10.66,.18,1.48,.12);
  box(g,slate,-.52,11.58,10.67,1.36,.19,.13).rotation.z=.49;
  box(g,stone,0,1.03,15,3.61,2.21,2.62);
  cyl(g,stone,0,4.09,15,1.51,4.38,.75,4)
 }else{
  for(const j of [-1,0,1])arch(j*2.76,7.68,8.06,1.06,j===0?6.4:4.53);
  for(const k of both)arch(k*2.26,.23,8.06,1.61,2.66);
  box(g,edge,0,6.77,8.23,11.13,.44,.92)
 }
}
// Pulteneytown slab roofs and gabled dormers (HES LB42318); Ullapool's
// white waterfront and arcaded shopfronts (Beaton, NW Ross, pp.159–192).
export function terrace(g,name,n=4,seed=0){
 const stoneRow=/Wick|Inverness|Thurso|Invergordon/.test(name);
 const high=/Inverness|Wick/.test(name),ull=name==='Ullapool';
 const colours=stoneRow?[0xb59e8f,0xd3b999,0xc9b9ac,0x978984]:[white,0xfff1cc,0xdde7ec,0xfffaff];
 const salt=Array.from(name).reduce((s,c)=>s+c.charCodeAt(0),Math.abs(seed*3));
 box(g,0xb1a390,0,-.53,.88,n*9.2+1.51,1.34,10.13);
 for(let j=0;j<n;j++){
  const x=(j-(n-1)/2)*9.23,k=(j+salt)%4,c=ull?white:colours[k];
  const h=high?10.27+.66*k+1.37*Math.sin(.42*seed*(j+1)):7.52+.33*k;
  const fascia=[0x244258,0x883d2f,0x28635a,0x233854][k];
  box(g,c,x,h*.48,0,9.24,h*1.08,7.7);
  gable(g,x,h,0,4.61,3.85,3.61,c,stoneRow?0x505362:0x3a4250);
  box(g,c,x+4.03,h+2.9,0,1.16,4.14,1.78);
  for(const sign of both)cyl(g,0x95553c,x+4.03,h+5.12,.52*sign,.29,.71,.25,5);
  windows(g,x,5.95,3.91,3,high?2:1,2.69,stoneRow?ivory:0xcfc9b4,1.94);
  const shop=(j+seed)%4!==0||ull;
  if(shop){
   box(g,fascia,x,2.07,3.91,9.26,4.16,.49);
   box(g,ivory,x,3.84,4.3,8.91,.28,.38);
   for(const side of both){
    const m=x+side*2.55;
    pane(g,0x80a2af,m,1.9,4.19,3.27,2.3);
    pane(g,0x4f687d,m,1.46,4.21,3.27,1.42);
    for(let i=-1;i<=1;i++)pane(g,0xdccdb2,m+i*1.49,1.9,4.23,.12,2.46);
    if(ull){
     cyl(g,white,m,2.41,4.52,1.99,.31,1.99,14).rotation.x=PI/2;
     cyl(g,0x507485,m,2.41,4.69,1.63,.2,1.63,14).rotation.x=PI/2;
     box(g,white,m,1.23,4.52,3.99,2.53,.33);
     box(g,0x507485,m,1.23,4.81,3.29,2.53,.16)
    }
   }
   pane(g,white,x,1.81,4.24,1.41,3.23);pane(g,glass,x,1.72,4.3,1.18,2.97);
   if(j%2&&!ull)box(g,fascia,x,3.41,4.7,9,.15,1.78).rotation.x=.25
  }else{
   windows(g,x,2.31,3.91,3,1,2.74,white,2.21);
   box(g,fascia,x,1.78,4,1.88,3.57,.32)
  }
  if(name==='Wick'||((j+seed)%3&&stoneRow)){
   for(const side of both){
    const d=group(g,x+side*2.14,h-.16,2.7);
    box(d,c,0,.84,0,2.41,1.74,2.44);
    const roof=group(d);roof.rotation.y=PI/2;
    gable(roof,0,1.69,0,1.21,1.19,1.06,c);
    pane(d,glass,0,.92,1.31,1.56,1.31)
   }
  }
 }
}
