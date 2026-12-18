// The Tiber and Danube run through the projected street plans. Each bank
// meets the road at the actual smoothed crossing, even after scale changes.
import {T,V,PI,box,batch,group,cyl,rod,ball} from './render.js';
import {frame} from './track.js';
import {polygon} from './quays.js';
import {ribbonBatch} from './ribbons.js';
import {rome} from './rome.js';
import {budapest} from './budapest.js';

const tiber=[
 [41.924,12.472,12.4738],[41.915,12.471,12.4727],[41.911,12.4706,12.4722],
 [41.908,12.4715,12.4731],[41.906,12.4715,12.4731],[41.9047,12.47141,12.47297],
 [41.9034,12.46947,41.90278,12.47042],[41.90277,12.46762,41.90174,12.46833],
 'Ponte Sant’Angelo',[41.90209,12.46463,41.90092,12.46471],[41.90174,12.46289,41.90061,12.46364],
 [41.90080,12.46111,41.90020,12.46254],[41.89926,12.46108,12.46259],
 [41.89760,12.46252,12.46415],[41.89587,12.46440,12.46633],
 [41.89390,12.46756,12.46955],[41.89218,12.46977,12.47195],
 [41.89110,12.47194,41.89141,12.47467],[41.89055,12.47475,41.89121,12.47664],
 [41.89008,12.47659,41.89070,12.47861],'Ponte Palatino',
 [41.88724,12.47879,12.48034],[41.883,12.47782,12.47966],[41.875,12.47591,12.47774]
];
const danube=[
 [47.530,19.045,19.051],[47.518,19.041,19.0461],[47.515,19.0406,19.0449],
 [47.51,19.04012,19.04476],[47.507,19.0395,19.04508],[47.503,19.03937,19.04573],
 [47.501,19.04023,19.04593],'Széchenyi lánchíd',[47.496,19.0421,19.04681],
 [47.493,19.04450,19.04927],[47.49077,19.04687,19.05175],
 [47.48835,19.04931,19.05412],'Szabadság híd',[47.482,19.05415,19.05937],
 [47.479,19.05608,19.06144],[47.472,19.05839,19.06401],[47.462,19.0601,19.066]
];
const sides=[-1,1];
function cruise(city,course,i,n,italy){
 const dir=i%2?1:-1,path=new T.CatmullRomCurve3(course.map(([l,r])=>l.clone().lerp(r,.5+dir*(italy?.13:.095))));
 const extent=path.getLength(),ship=group(city.root),shell=group(ship),white=0xfffbe5,blue=0x234e6c;
 ship.scale.setScalar(italy?.55:.88);
 const stripe=italy?0xd34d34:0x176f95;
 box(shell,blue,0,.27,0,5.6,1.15,23);
 box(shell,white,0,1,0,5.7,.8,23.6);
 box(shell,blue,0,2.3,.25,5,2,20);
 for(let j=-4;j<=4;j++)box(shell,white,0,2.35,j*2.19,5.1,2,.12);
 box(shell,white,0,3.25,.1,5.7,.35,20);
 box(shell,stripe,0,3.44,.1,5.7,.15,20);
 if(!italy){
  box(shell,blue,0,4,-7,4.1,1.1,4);
  box(shell,white,0,4.7,-7,4.5,.32,4.5);
  for(let j=-2;j<=4;j++)box(shell,0xdbb06a,0,3.8,j*1.95,4,.73,.54)
 }
 for(const k of sides){
  box(shell,white,k*1.25,1,-12.42,2.9,.8,2.8).rotation.y=k*.56;
  for(let j=0;j<4;j++)box(shell,0xaff3ee,k*(3.2+j*.62),.033,8+j*3,.44,.05,3.17,0,-1).rotation.y=k*.2;
 }
 batch(shell);shell.range=445;shell.moving=true;
 city.events.push(t=>{
  const a=(t*(italy?3.6:5)/extent+i/n+.045)%1,u=dir===1?a:1-a;
  ship.position.copy(path.getPointAt(u));ship.position.y=city.sea+.05*Math.cos(t*2+i);
  const v=path.getTangentAt(u);ship.rotation.y=Math.atan2(-dir*v.x,-dir*v.z)
 })
}
function backdrop(city,a,b,italy){
 const d=a.distanceTo(b),v=a.clone().lerp(b,.5),g=group(city.root,v.x,-.96,v.z);
 g.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);
 const c=italy?0xcca37a:0xeee8d7;
 box(g,c,0,0,0,8,1,d+12);
 for(const k of sides){
  box(g,c,k*3.87,1,0,.38,1.12,d+11);
  if(italy){
   box(g,c,0,-3,k*d*.22,9,6,3);
   for(let j=-4;j<=4;j++)cyl(g,c,k*3.85,1.77,j*d*.114,.24,1.5,.16,6)
  }else{
   const z=k*d*.46;
   box(g,c,0,24,z,11,1.35,1.8);
   for(const h of sides){
    box(g,c,4.7*h,9,z,1.6,31,1.8);
    if(h===1)rod(g,c,[4.7*k,24,h*d*.46],[4.7*k,.85,d*.62],.48);
    if(h===-1)rod(g,c,[4.7*k,24,h*d*.46],[4.7*k,.85,-d*.62],.48)
   }
   const hinge=i=>[4.7*k,3.8+20.2*(i/12)**2,d*.46*i/12];
   for(let i=-12;i<12;i++){
    const a=hinge(i);rod(g,c,a,hinge(i+1),.46,.09,5);
    rod(g,c,a,[4.48*k,.25,a[2]],.11,.08,4)
   }
  }
 }
 batch(g);g.name=italy?'Ponte Sisto':'Erzsébet híd';g.range=520
}
export function euroWater(city){
 const {root,project,data}=city,it=data.id===36;
 city.sea=it?-5.52:-7.1;
 const pairs=(it?tiber:danube).map(p=>{
  if(typeof p!=='string')return [project(p[0],p[1]),project(p.length===3?p[0]:p[2],p.at(-1))];
  const b=data.bridges.find(b=>b.name===p);
  return sides.map(k=>frame(b.s+b.span*.475*k).pos).sort((a,b)=>a.x-b.x)
 });
 city.riverPairs=pairs;
 const west=pairs.map(p=>p[0]),east=pairs.map(p=>p[1]);
 const river=west.concat(east.slice().reverse());
 const islands=it?[[project(41.89114,12.47448),project(41.89065,12.47558),
  project(41.89018,12.47762),project(41.89057,12.47718),project(41.89101,12.4759)]]:[];
 const floor=it?0xd9c69e:0xcbbca4;
 polygon(root,[V(-4500,0,-4500),V(4500,0,-4500),V(4500,0,4500),V(-4500,0,4500)],[river],-.29,floor,-.88);
 polygon(root,river,[],city.sea,it?0x408f84:0x3988a3,-1.42);
 for(const island of islands)polygon(root,island,[],-.29,floor,-.91);
 data.mapWater=[river,...islands].map(poly=>poly.map(p=>({x:p.x,y:p.z})));
 const wall=ribbonBatch(root,9300);
 for(const line of [west,east,...islands.map(i=>i.concat(i[0]))]){
  for(let j=1;j<line.length;j++){
   const a=line[j-1],b=line[j],n=Math.ceil(a.distanceTo(b)/9.6);
   for(let k=0;k<n;k++){
    const v=(i,y)=>V(a.x+(b.x-a.x)*i/n,y,a.z+(b.z-a.z)*i/n);
    const strip=(y,h,c)=>wall.face(v(k,y),v(k+1,y),v(k+1,h),v(k,h),c);
    strip(city.sea-.1,city.sea+1.7,0x486964);strip(city.sea+1.7,-.88,k%3?0xb69b7d:0xad967d);strip(-.88,-.27,0xebcca6)
   }
  }
 }
 wall.finish();
 const inside=(v,line)=>{
  let wet=false;
  for(let i=0,j=line.length-1;i<line.length;j=i++){
   const a=line[i],b=line[j];
   if((a.z>v.z)!==(b.z>v.z)&&v.x<(b.x-a.x)*(v.z-a.z)/(b.z-a.z)+a.x)wet=!wet
  }
  return wet
 };
 const water=v=>inside(v,river)&&!islands.some(i=>inside(v,i));
 city.wet=(p,r=0)=>water(p)||!!r&&[[0,r],[0,-r],[r,0],[-r,0]].some(([x,z])=>water({x:p.x+x,z:p.z+z}));
 const n=it?6:9;
 for(let i=0;i<n;i++)cruise(city,it?pairs.slice(0,16):pairs,i,n,it);
 backdrop(city,...pairs[it?15:10],it)
}
export function euroCity(city){
 const it=city.data.id===36;
 if(it)rome(city);else {budapest(city);riversideTram(city)}
 skyline(city,it);promenade(city,it);plazaFlocks(city,it)
}

// Yellow No. 2 cars running on the Pest side of the Danube.
// https://visithungary.com/en/places-to-go/attractions/tram-no-2.html
function riversideTram(city){
 const {project,root,events}=city;
 const rail=group(root),car=group(root),yellow=0xffb71b,milk=0xfff7df,ink=0x253a48;
 const points=[[47.49821,19.04698],[47.49606,19.04739],[47.49303,19.04979],
  [47.49078,19.05229],[47.48841,19.05463],[47.48704,19.05535]].map(p=>project(...p));
 const curve=new T.CatmullRomCurve3(points),length=curve.getLength();
 for(let i=0;i<60;i++){
  const a=curve.getPointAt(i/60),b=curve.getPointAt((i+1)/60),u=a.clone().lerp(b,.5);
  const q=group(rail,u.x,-.18,u.z);q.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);
  box(q,0x908573,0,0,0,3.98,.13,length/60+.18);
  for(const k of sides)box(q,ink,k*.79,.11,0,.095,.1,length/60+.14);
  if(i%3===0)rod(q,ink,[2.3,.1,0],[2.3,6.29,0],.081,.08,5);
  box(q,ink,0,5.91,0,.054,.054,length/60+.11);
  if(i%3===0)box(q,ink,1.06,5.92,0,2.9,.074,.074)
 }
 batch(rail);rail.range=465;rail.name='Pesti alsó rakpart';
 const sections=[];
 for(let j=-1;j<=1;j++){
  const f=group(car);sections.push(f);
  box(f,yellow,0,1.33,0,2.92,1.85,7.58);
  box(f,ink,0,2.81,0,2.91,1.59,7.58);
  box(f,milk,0,3.79,0,3.09,.5,7.81);
  box(f,ink,0,.33,0,2.49,.52,6.11);
  for(let i=-2;i<=2;i++)box(f,milk,0,2.83,i*1.83,2.94,1.58,.14);
  for(const k of sides){
   box(f,milk,k*1.46,1.19,1.7,.072,1.55,1.37);
   box(f,ink,k*1.51,1.19,1.7,.052,1.54,.064);
   beadLight(f,milk,k*.98,1.34,j*3.81)
  }
  if(!j){
   for(const k of sides){
    rod(f,ink,[0,4.01,0],[0,4.98,1.69*k],.078,.08,5);
    rod(f,ink,[0,4.98,1.69*k],[0,5.86,0],.078,.08,5)
   }
  }
  batch(f);f.name='Villamos 2';f.range=417;f.moving=true
 }
 function beadLight(p,c,x,y,z){ball(p,c,x,y,z,.16,.16,.09,-1,6)}
 events.push(t=>{
  const d=(Math.sin(t*.067+.71)*.5+.5)*(length-30)+15;
  for(let j=0;j<3;j++){
   const u=(d+(j-1)*7.84)/length,f=sections[j],v=curve.getTangentAt(u);
   f.position.copy(curve.getPointAt(u));f.rotation.y=Math.atan2(v.x,v.z)
  }
 })
}
function skyline(city,it){
 // Distant hillside villas and varied roofs soften the horizon
 // where the plaza sight lines open all the way across the river.
 const {root,free,nearest}=city,used=[],cache=[],palette=it?
  [0xdb8253,0xffdb8e,0xeec698,0xf6ae79,0xf0cead]:
  [0xedcf9e,0xf2ca92,0xe1afb0,0xded0c4,0xf9e5b8];
 for(let j=0;j<5;j++){
  const p=group(null),w=26,h=(it?12:14)+j*1.86;
  box(p,palette[j],0,h/2,0,w,h,17);
  box(p,0xffe9bf,0,h-.16,0,w+.87,.79,17.9);
  for(const k of sides){
   box(p,it?0xb64928:0x5c697c,0,h+1.82,k*4.37,w+.74,.61,9.37).rotation.x=.37*k;
   const side=group(p);side.rotation.y=k*PI/2;
   for(let i=0;i<4;i++)for(let q=-3;q<=3;q++){
    const x=q*3.59,y=(i+.62)*h/4;
    if(k>0)box(p,j%2?0x364955:0x3d5565,x,y,0,1.68,2.1,17.12);
    if(Math.abs(q)<2)box(side,0x354657,q*4.45,y,w/2,1.72,2.1,.14)
   }
  }
  box(p,0xd8996c,8,h+3,0,1.22,4.35,1.17);
  if(j===1){
   box(p,palette[j],-7,h+5,0,7.51,12,7.51);
   cyl(p,it?0xb6583a:0x3e6b73,-7,h+15.7,0,5.86,10.13,.2,4).rotation.y=PI/4;
   for(const k of sides)box(p,0x383039,-7,h+7,k*3.81,1.6,3.37,.17)
  }
  cache.push(batch(p))
 }
 const zones=it?[[0,498],[2137,3165],[3470,4128]]:[[0,1306],[1361,1564],[2507,2980],[3421,3967]];
 for(const [a,b] of zones)for(const k of sides)for(let s=a;s<b;s+=31.3){
  const f=frame(s),v=f.at((164+9*Math.sin(s*.017))*k,-.29);
  if(!free(v,22)||nearest(v,144)||city.wet(v,26)||used.some(p=>p.distanceToSquared(v)<27*27))continue;
  const j=(s*3.42|0)%5;
  used.push(v);
  const g=group(root,v.x,v.y,v.z);g.name='Skyline';
  g.rotation.y=f.yaw+k*PI/2;g.data=cache[j].data;g.range=440
 }
 const ridge=group(root);
 const centre=city.project(...(it?[41.8996,12.474]:[47.499,19.055]));
 for(let i=0;i<36;i++){
  const a=i*PI/18;
  if(!it&&Math.sin(a)>-.42)continue;
  const r=it?1000:1110;
  ball(ridge,i%2?0x758772:0x768d79,centre.x+r*Math.sin(a),-102,centre.z+r*Math.cos(a),
   283,(it?165:242)+39*Math.cos(34*i),275,.02,12)
 }
 batch(ridge);ridge.range=2400;ridge.name=it?'Monti':'Budai-hegység'
}

// Planted riverside walks fill the long sight lines between bridges.
// Use the real quay normal so the trees follow each meander.
function promenade(city,it){
 const variants=[];
 for(let j=0;j<3;j++){
  const p=group(null);
  cyl(p,0x715342,0,2.61,0,.27,5.74,.16,7);
  const c=[0x537d43,0x3f7843,0x637e3b][j];
  if(it&&j===2){
   ball(p,c,0,6.3,0,1.39,5.37,1.39,.03,7)
  }else for(let i=0;i<4;i++){
   const a=i*2.4;
   ball(p,i===3?0x7c984e:c,1.45*Math.cos(a),4.73+i*.79,1.45*Math.sin(a),
    it?2.85:2.33,it?1.37:2.86,it?2.85:2.33,.03,7)
  }
  variants.push(batch(p))
 }
 // Groves in the open ground beyond the roadside. Keep the river and
 // the first 40 m of each sight line open.
 const groves=it?[[68,190,1],[1081,1196,1],[2682,2812,-1],[2848,3236,1],[3718,3960,1]]:
 [[780,966,1],[1043,1316,1],[2345,2522,-1],[2644,2860,1],[2933,3157,1],[3490,3620,1]];
 for(const [a,b,side] of groves)for(let i=0,s=a;s<b;i++,s+=10.21){
  const f=frame(s),p=f.at(side*(57+16*Math.cos(9*i)));
  if(!city.free(p,7)||city.nearest(p,35))continue;
  const g=group(city.root,p.x,-.27,p.z);
  g.range=320;g.name=it?'Pineta':'Liget';g.data=variants[i%3].data;
  g.scale.setScalar(.94+(i%4)*.24)
 }
 const pairs=city.riverPairs;
 for(let j=2;j<pairs.length-1;j++)for(const s of [0,1]){
  const a=pairs[j-1][s],b=pairs[j][s],length=a.distanceTo(b);
  const n=Math.floor(length/10.5),sign=s?-1:1;
  for(let i=0;i<n;i++){
   const p=a.clone().lerp(b,(i+.5)/n);
   p.x-=sign*(b.z-a.z)*5.5/length;p.z+=sign*(b.x-a.x)*5.5/length;
   if(!city.free(p,4.2)||city.nearest(p,30)||!city.nearest(p,285))continue;
   const g=group(city.root,p.x,-.31,p.z);
   g.name='Promenade';g.range=350;g.scale.setScalar(.91+((j+i)%5)*.115);g.data=variants[(j+i)%3].data
  }
 }
}

// Small flocks lift off the pavement as the kart enters each square.
// Reuse the same three meshes. Each wing hinges independently of the body.
function plazaFlocks(city,it){
 const stops=it?['Piazza di Spagna','Piazza Navona','Trastevere']:['Batthyány tér','Hősök tere','Olimpia park'];
 const body=group(null),wing=group(null);
 ball(body,0x9095ab,0,0,0,.25,.26,.48,.04,7);
 ball(body,0x3a6178,0,.26,.29,.21,.25,.19,.06,7);
 cyl(body,0xffac39,0,.25,.52,.078,.26,0,5).rotation.x=1.57;
 box(body,0x354157,0,.09,-.42,.35,.063,.5);
 ball(wing,0xdee1ee,.44,0,0,.54,.081,.26,.04,7);
 ball(wing,0x526282,.81,0,-.11,.35,.069,.19,.04,6);
 batch(body);batch(wing);
 for(const [n,name] of stops.entries()){
  const s=city.data.stops.find(a=>a.name===name).s-21,side=n===1?1:-1;
  const birds=[];
  for(let j=0;j<7;j++){
   const f=frame(s-j*1.51),p=group(city.root);
   p.name='Pigeon';p.moving=true;p.visible=false;
   const add=d=>{const g=group(p);g.data=d.data;g.range=103;g.moving=true;return g};
   add(body);
   const wings=sides.map(k=>{const g=add(wing);g.scale.x=k;return g});
   p.rotation.y=f.yaw-side*1.31;
   birds.push({p,wings,f,j})
  }
  city.events.push((t,q)=>{
   for(const {p,wings,f,j} of birds){
    const d=s-(q?.s??0)-j*1.51;
    p.visible=d<88&&d>-21;if(!p.visible)continue;
    const u=Math.max(0,(63-d)/82),flap=Math.sin(t*16+j);
    p.position.copy(f.at(side*(9.61+j%3*.73-31*u*u),.55+.18*u*flap+u*(9+.7*j)));
    p.position.addScaledVector(f.dir,4*u);
    p.rotation.x=-.26*u;
    wings.forEach((g,i)=>g.rotation.z=sides[i]*(u>0?flap*.92:-1.1))
   }
  })
 }
}
