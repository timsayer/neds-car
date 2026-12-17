import {V,group,box,rod,ball,quad,batch,PI,TAU,clamp} from './render.js';
import {current,frame,along,pose} from './track.js';
import {expeditions,LEG,REFLECT,HALF,ROUND,TURN,outward,tideLine,strand} from './expeditions.js';
import {railSections} from './ghan.js';
import {ribbonBatch,seeded,stamp} from './ribbons.js';
import {sign} from './coastsign.js';
import {flags} from './ausscenery.js';
import {bush} from './ausworld.js';
import {western} from './western.js';
import {geraldton} from './geraldton.js';
import {redCentre} from './redcentre.js';
import {ghanView} from './ghanview.js';
import {pacific} from './pacific.js';
import {verges} from './verges.js';
import {bigWild} from './bigwild.js';

const {abs,sin,cos,max,min}=Math;
const both=[-1,1],ivory=0xfffcdf,ink=0x0d2339,orange=0xffb72c,blue=0x116594,green=0x056253;
const near=(s,parts)=>parts.some(([a,b])=>s>=a&&s<b);
const bridge=(r,s)=>r==='west'?near(s,[[510,750],[1070,1240]]):r==='east'&&near(s,[[1440,1680],[1970,2170],[4600,4732]]);
const gorge=(r,s)=>r==='red'&&s>=1120&&s<1440;
const rail=s=>railSections.some(it=>it.crossings.some(c=>abs(s-c)<39));
const beach=(r,s)=>r==='west'&&strand(s);
const inland=(r,s)=>r==='red'||(r==='west'?near(s,[[1680,2040],[2280,3000],[4030,4310],[5890,6750]]):
 near(s,[[300,1170],[4500,4900],[5480,5990]]));
const arid=(r,s)=>r==='red'?s>1740&&s<7410:r==='west'&&(s>2520&&s<2990||s>4010);
const sea=-3.5;
function road(root,data){
 const {region:r,journey}=data;
 const pieces=journey?[[-56,LEG+130]]:[[0,LEG],[LEG,LEG+TURN],[REFLECT,ROUND]];
 const reflector=group(null);
 box(reflector,ivory,0,.37,0,.17,1.36,.18);
 for(const k of both)box(reflector,k<0?orange:0xd62332,0,.85,.1*k,.15,.19,.04,0,-1);
 batch(reflector);
 for(const [start,end] of pieces){
  let g,a=frame(start);
  for(let s=start;s<end;s+=2){
   if((s-start)%120===0)g=ribbonBatch(root,445);
   const b=frame(s+2),band=g.between(a,b),loop=start>0,fork=loop&&min(s-start,end-s)<44;
   const span=bridge(r,s),ravine=gorge(r,s),cross=r==='red'&&rail(s);
   if(!loop&&beach(r,s)){
    const x=tideLine(s),y=tideLine(s+2);
    const strip=(lo,hi,c,spec)=>g.face(a.at(lo+x,.014),a.at(hi+x,.014),b.at(hi+y,.014),b.at(lo+y,.014),c,spec);
    band(-8,8,0,0,0xffefcb,-1.09);
    strip(-32,-5,0x26bcd1,-1.42);strip(-5,-.34,0x68ebd4,-1.42);
    strip(-.34,.18,ivory,-1.46);strip(.18,1.39,0xc8ac85,-1.09);
    if(s%16===0){
     const pole=along(root,s,-7.58);rod(pole,ivory,[0,0,0],[0,1.65,0],.056);
     quad(pole,orange,[0,1.65,0],[.86,1.55,0],[0,1.12,0],[0,1.12,0]);batch(pole).range=174;
     stamp(root,reflector,a.at(7.84),a.yaw,1,190)
    }
   }else{
    band(-8,8,0,0,r==='red'?0x5a5151:0x4b5359,-1.23);
    if(!loop&&s%16<6&&!cross)band(-.105,.105,.03,.03,ivory);
    for(const k of both){
     if(!fork&&!cross){
      band(k*7.21,k*7.38,.037,.037,ivory);
      if(loop)band(k*7.42,k*8,.042,.042,s%8<4?ivory:0xd9442e);
      if(s%12===0)stamp(root,reflector,a.at(k*7.87),a.yaw,.8,172);
      if(span||ravine||loop||a.pos.y>12&&!rail(s)&&r!=='red'){
       const h=ravine?.37:span?.81:.54;
       band(k*7.92,k*7.92,h-.19,h,0x77878a);
       band(k*7.78,k*7.98,h,h,0xe2e3d9);
       if(span)band(k*7.98,k*7.98,-1.14,.08,0xadbdbe)
      }
     }
    }
    if(span&&s%28===0){
     const p=along(root,s);box(p,0x8c969c,0,-1.24,0,16,1.9,1.5);
     for(const k of both)box(p,0xb7b8ab,k*5,-18.25,0,1.5,34,1.6);
     batch(p).range=365
    }
   }
   if((s+2-start)%120===0||s+2===end)g.finish();
   a=b
  }
 }
}
function ground(root,data){
 const r=data.region,coast=r==='west'?-1:1,red=r==='red';
 const start=frame(0).pos,end=frame(LEG).pos;
 if(!red){
  const ocean=ribbonBatch(root,10000);
  for(let z=end.z-920;z<990;z+=68)for(let x=-980;x<975;x+=140)
   ocean.face(V(x,sea,z),V(x+140,sea,z),V(x+140,sea,z+68),V(x,sea,z+68),0x077bb8,-1.42);
  ocean.finish()
 }
 // Extend the road edge out in world X. This keeps the escarpment outside
 // every corner and avoids folded terrain on the inside of hairpins.
 function slice(s,k,type){
  const random=seeded(6154+data.base+13097*s+89*k);
  const f=frame(s),p=f.at(8*k);
  const pt=(d,y)=>V(p.x+k*d,y,p.z);
  const h=p.y,soft=beach(r,s),inlandSide=k!==coast||inland(r,type);
  const tame=red&&s>3700&&s<5030;
  const shoulder=f.at(k*(gorge(r,type)?10.2:13.8),-.11);
  if(gorge(r,type))return [p,shoulder];
  if(r==='west'&&s>4470&&s<4910&&k===1){
   const y=max(h-.05,sea+.19);
   shoulder.y=y+.27
  }
  const cliffs=h>6;
  if(!inlandSide){
   const w=soft?8:10+sin(s*.027)*1.7;
   if(soft)return [p,...[4,9,13,18,23,31,44].map(d=>pt(d,sea-.52))];
   return [p,shoulder,pt(w,h-.29),pt(w+2.6+random(),soft?sea-.3:sea+1),pt(w+(cliffs?5:12),sea+.22),
    pt(w+(cliffs?9:21)+sin(s*.081)*1.5,sea+.13),pt(w+(cliffs?13:24)+random()*3,sea+.12),pt(w+43,sea+.065)]
  }
  const d=tame?207:r==='west'&&s>3000&&s<3830?82:62;
  let taper=clamp(min(s,LEG-s)/170);
  if(k===coast&&!red)for(const distance of [24,50,80,115,150,200]){
   if(!inland(r,s-distance)||!inland(r,s+distance)){taper=min(taper,(distance-24)/176);break}
  }
  const ridge=((red?26:46)+(red?10:26)*sin(s*.012)+8*sin(s*.045)+random()*6)*taper;
  const y=max(h,sea+.8),lift=1-taper;
  return [p,shoulder,pt(17,y-.28),pt(d,y-.56+lift*.18),pt(d+34,y+ridge*.35-lift),
   pt(d+74,y+ridge*.75-lift*2),pt(d+161,y+ridge-lift*4),pt(d+264,y+ridge*.39-lift*5),pt(d+450,y+ridge*1.46-lift*7)]
 }
 let terrain;
 for(let s=0;s<LEG;s+=4){
  if(s%160===0)terrain=ribbonBatch(root,820);
  for(const k of both){
   const inner=k!==coast||inland(r,s),dry=arid(r,s),island=r==='west'&&s>750&&s<1070;
   const sand=beach(r,s)||r==='west'&&near(s,[[2540,2970],[7220,8000]]);
   const hot=red&&s>5520&&s<6020,spinifex=red&&s>2890&&s<4800;
   const verge=sand?0xf5dfb0:dry?red?hot?0xd69357:spinifex?0xc65228:0xb35a37:0xc7894e:island?0x9ca65c:0x819a55;
   const dune=red?0x9b4432:0xb26a45;
   const {pos}=frame(s);
   const a=slice(s,k,s),b=slice(s+4,k,s);
   if(bridge(r,s))continue;
   const shelf=inner?[verge,verge,verge,dry?dune:0x729051,dry?0xb85332:0x4a7750,dry?0xb87551:0x416a48,dry?0x9e5d43:0x355e47,0x435e56]:
    [verge,verge,pos.y>5?0xd79d6d:0xffe5b3,0xfddfaa,0xffefd5,0xafffed,0x48decf];
   for(let j=1;j<a.length;j++){
    const spec=!inner&&j>=6?(j===6?-1.46:-1.42):!inner&&j>=3?(j===3&&pos.y>5?-1.32:-1.09):dry||sand?(j<4?-1.09:-1.275):-.95;
    if(j===1&&!sand&&!gorge(r,s)&&(r!=='red'||!rail(s))){
     const side=(t,q,s)=>t[0].clone().lerp(t[1],q+.047*sin(s*.59)+.035*cos(s*1.33));
     const p=side(a,.15,s),q=side(b,.15,s+4),v=side(a,.34,s),w=side(b,.34,s+4);
     terrain.face(a[0],p,q,b[0],dry?0x8e4a31:0x89705a,-1.09);
     terrain.face(p,v,w,q,dry?0xe3975c:0xbf9e75,-1.09);
     terrain.face(v,a[1],b[1],w,verge,spec)
    }else terrain.face(a[j-1],a[j],b[j],b[j-1],shelf[j-1],spec)
   }
   if(s===0||s+4===LEG||inner&&k===coast&&(!inland(r,s-4)||!inland(r,s+4))||bridge(r,s-4)||bridge(r,s+4)||gorge(r,s-4)||gorge(r,s+4)){
    const row=s+4===LEG||bridge(r,s+4)||gorge(r,s+4)||inner&&k===coast&&!inland(r,s+4)?b:a;
    for(let j=1;j<row.length;j++){
     const v=row[j-1],w=row[j];
     terrain.face(v,w,w.clone().setY(sea-5),v.clone().setY(sea-5),0xb57c52,-1.32)
    }
   }
  }
  if(s%160===156)terrain.finish()
 }
 // Low islands support the two turning circles and the one-way runoff.
 for(const [p,k] of [[start,1],[end,-1]]){
  const island=ribbonBatch(root,730),c=red?0xb87449:0x91a25d;
  const foot=(x,z,h)=>V(p.x+x,h,p.z+z*k);
  for(let z=0;z<312;z+=8){
   const bank=d=>-coast*(red?-277:-75+6*cos(d*.067)+1.04*sin(d*.31));
   const edge=d=>[foot(-coast*340,d,-.74),foot(bank(d),d,-.78),foot(bank(d)+coast*5,d,-2.8),foot(bank(d)+coast*14,d,sea-.2)];
   const a=edge(z),b=edge(z+8);
   for(let j=1;j<a.length;j++)island.face(a[j-1],a[j],b[j],b[j-1],j===1?c:0xf4cc86,j===1&&!red?-.95:-1.09)
  }
  island.finish()
 }
}
const title=s=>s.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f’']/g,'');
function signage(root,data){
 const {region:r,journey}=data,theme=r==='red'?0x9b3727:r==='east'?0x005588:green;
 const pennants=flags();
 function arch(s,heading,sub){
  const g=along(root,s);
  for(const k of both){
   const x=9.36*k;
   box(g,ink,x,4.15,0,.69,9.7,.94);
   box(g,ivory,x,4.24,.07,.78,6.38,1);
   for(let i=0;i<4;i++)box(g,i%2?orange:theme,x,1+i*.48,0,.84,.48,1.12);
   rod(g,ink,[x,4.44,0],[k*6.63,8.6,0],.18);
  }
  box(g,ink,0,8.54,0,20.23,3.16,.96);
  box(g,orange,0,10.14,0,20.3,.14,1.05);
  batch(g).range=368;
  for(const k of both){
   pennants.mast(g,k*11.36,0,0,8.64,2.04,k*.11);
   const panel=sign(g,title(heading),17.43,2.99,theme,ivory);
   panel.position.set(0,8.54,k*.55);panel.rotation.y=k>0?0:PI;
   const top=sign(g,title(sub),11.55,1.98,ink,orange);
   top.position.set(0,11.11,k*.21);top.rotation.y=panel.rotation.y
  }
  const line=along(root,s-14,0,.079);
  for(let j=0;j<2;j++)for(let x=-8;x<8;x++)box(line,(x+j)%2?ink:ivory,x+.5,0,j-.5,1,.029,1,0,-1);
  batch(line).range=225
 }
 arch(28,r==='west'?'WESTERN AUSTRALIA':r==='east'?'EAST COAST':'THE RED CENTRE',data.from);
 arch(journey?LEG+28:HALF+14,data.to,journey?'FINISH':'TURN BACK');
 function marker(s,text,side,colour=green,reverse){
  const f=frame(s),w=min(13.4,max(5.58,text.length*.808+1.9)),p=f.at(side*(9.45+w*.46));
  p.y=f.at(side*8).y;
  const g=group(root,...p.toArray());g.rotation.y=f.yaw;
  for(const k of both)box(g,0x879197,k*w*.365,1.36,0,.16,6.5,.19);
  box(g,ink,0,3.67,0,w+.1,2.56,.18);batch(g).range=245;
  for(const k of both){
   const face=sign(g,title(k<0&&reverse?reverse:text),w,2.48,colour,colour===orange?ink:ivory);
   face.position.set(0,3.67,.133*k);face.rotation.y=k>0?0:PI
  }
 }
 for(const [station,name,border] of data.towns.slice(1)){
  let s=station-41;
  if(r==='west'&&[3030,3850].includes(station)||r==='east'&&[1970,4290].includes(station))continue;
  if(r==='red'&&rail(s))s-=62;
  if(bridge(r,s)||beach(r,s)||gorge(r,s))s=station+14;
  const side=r==='red'?(railSections.find(it=>s>it.start&&s<it.end)?.crossings.filter(v=>v<s).length%2?-1:1):r==='east'?-1:1;
  marker(s,name,side,border?blue:green)
 }
 const local=r==='west'?[[701,'QUOKKAS'],[1845,'KANGAROOS'],[4424,'FOLLOW TIDE LINE'],[4950,'SHELL BEACH'],[6950,'KANGAROOS']]:
  r==='east'?[[986,'KANGAROOS'],[2795,'KOALAS'],[3830,'KOALAS'],[7115,'REEF COAST']]:
  [[1080,'CROCODILES'],[3680,'KANGAROOS'],[4000,'DINGOES'],[4710,'KANGAROOS']];
 for(const [s,t] of local)marker(s,t,r==='east'?-1:1,orange);
 if(!journey){
  for(const s of [LEG,REFLECT]){
   for(let d=45;d<286;d+=26){
    if(abs(d-160)<31)continue;
    const p=along(root,s+d,-9.2,1.65);
    box(p,ink,0,0,0,3.6,2.06,.2);
    box(p,0x7c8186,0,-1.38,0,.18,2.65,.15);
    for(const k of both)for(const j of both)box(p,orange,k*.76,.4*j,.132,1.29,.4,.07,0,-1).rotation.z=-j*.69;
    p.rotateY(.5);batch(p).range=155
   }
   for(const k of both){
    const centre=frame(s+160).at(k*29);
    const g=group(root,centre.x,-.84,centre.z);
    for(let i=0;i<4;i++)ball(g,r==='red'?0xb55029:0x628538,cos(i*2.1)*3,1.2,i*2,5,2.9,4,0,8);
    batch(g).range=242
   }
  }
 }
 return pennants.update
}
// The three roads pass through different belts of vegetation. Reuse
// silhouettes by habitat, keeping the wildlife, sightlines and rail bed open.
const clearings={
 west:[[0,480],[702,1060],[1280,1370],[1510,1610],[1770,2010],[2490,3000],[3000,3880],[4430,4950],[5470,5900],[6030,6670],[6800,6990],[7020,7190],[7520,8000]],
 east:[[0,265],[776,1150],[1220,1300],[1770,2360],[2820,2930],[3040,3160],[3380,3550],[3730,3990],[4130,4460],[4510,4810],[5340,5780],[6030,6400],[6670,6750],[7240,7450],[7790,8000]],
 red:[[0,200],[475,601],[893,1490],[1610,1720],[2420,2540],[2770,2910],[3420,3600],[3780,4170],[4640,5070],[5710,5950],[6260,6430],[6700,6820],[7340,8000]]
};
function resortPalm(r){
 const tree=group(null),h=5.8+r()*4.2,tilt=.85+r();
 let last=[0,-1,0];
 for(let i=1;i<=8;i++){
  const u=i/8,next=[u*u*tilt,h*u,.34*sin(u*PI)];
  rod(tree,i%2?0x8d6742:0xac835c,last,next,.29-.109*u,0,6);
  last=next
 }
 for(let i=0;i<12;i++){
  const a=i*2.399,reach=3.6+r()*1.9,lift=r()*1.35;
  const point=(u,k)=>[tilt+cos(a)*reach*u+sin(a)*k,h+lift+sin(PI*u)*1.02-u*u*2.7-.47*abs(k),sin(a)*reach*u-cos(a)*k];
  for(let j=0;j<6;j++){
   const u=j/6,v=(j+1)/6,w=sin(PI*(u+.08))*.57;
   for(const k of both)quad(tree,i%2?k===1?0x659035:0x66863d:k===1?0x2c7446:0x4e8439,
    point(u,0),point(v,.97*w*k),point(v+.079,w*k*.6),point(v,0)).gloss=0
  }
 }
 return batch(tree)
}
function spinifex(r,dry){
 const g=group(null);
 for(let i=0;i<28;i++){
  const a=i*2.4,d=.38+r(),h=.44+r();
  const p=(n,u)=>[cos(a)*d*n+sin(a)*u,sin(n*2.62)*h-.15,sin(a)*d*n-cos(a)*u];
  const c=(dry?[0x8d8047,0xb2a550,0xe3be6c,0xaf934d]:[0x658445,0x6d982e,0x87a142,0x446a28])[i%4];
  quad(g,c,p(0,.03),p(.52,.11),p(1,0),p(.5,-.06)).gloss=0;
  if(i%4===0)ball(g,dry?0xfdd176:0xf7e9aa,.5*cos(a),h*.94,.5*sin(a),.07,.13,.07,0,5)
 }
 return batch(g)
}
function plant(root,data){
 const r=data.region,rnd=seeded(34654+data.base),coast=r==='east'?1:-1;
 const gums=[bush(rnd,true),bush(rnd,true)],shrubs=[bush(rnd,false),bush(rnd,false)];
 const palms=[resortPalm(rnd),resortPalm(rnd)],grass=[spinifex(rnd,false),spinifex(rnd,true)];
 const stone=group(null);
 for(let i=0;i<4;i++){
  const b=ball(stone,[0xb85433,0xaa5336,0x89422a,0xd07c45][i],cos(i*2.4)*1.8,.32,sin(i*2.4),1.45,1.42-.22*i,1.3,0,7);
  b.rotation.y=i;b.rotation.z=.18*i
 }
 batch(stone);
 for(let s=54;s<7950;s+=7+rnd()*8){
  const f=frame(s),dry=arid(r,s),train=r==='red'&&railSections.some(t=>s>=t.start-45&&s<=t.end+45);
  if(bridge(r,s)||gorge(r,s)||beach(r,s)||train&&rail(s)||r==='west'&&near(s,[[3020,3830],[4470,4930]]))continue;
  const clear=near(s,clearings[r]);
  const warm=r==='red'?s<1780:r==='east'?s>3700:s>6800;
  const forest=!dry&&(r==='west'?s>1590&&s<2560:r==='east'?s<1270||s>2530&&s<3950||s>6740:s<1720||s>7420);
  const inTown=data.towns.some(([d])=>abs(s-d+35)<30);
  for(const k of both){
   // Keep the sightline across the spinifex to Uluṟu open in both directions.
   const low=r==='red'&&k===-1&&s>4150&&s<4310;
   const beyond=k!==coast||inland(r,s);
   if(!clear&&!inTown&&!train){
    const pt=f.at(k*(9.85+rnd()*1.28),-.13);
    const plant=rnd()<.7?grass[+dry]:dry?stone:shrubs[(s|0)&1];
    stamp(root,plant||shrubs[0],pt,rnd()*TAU,.44+rnd()*.46,140);
    if((warm||forest||rnd()<.23)&&rnd()<(beyond?.84:.22)){
     stamp(root,(low?shrubs:warm?palms:gums)[rnd()<.5?0:1],f.at(k*(warm?15.2:12.64),-.22),rnd()*TAU,.67+rnd()*.56,246)
    }
   }
   if(!beyond||clear&&s>3050&&s<3880||clear&&r==='west'&&s>=6020&&s<6690)continue;
   const p=f.at(8*k);
   for(let layer=0;layer<3;layer++){
    const d=layer===0?22+rnd()*13:layer===1?48+rnd()*17:86+rnd()*30;
    if(clear&&layer<2||dry&&rnd()<.39||train&&layer===0&&d<26)continue;
    if(r==='red'&&s>3700&&s<5050&&layer>0)continue;
    const choice=dry?(rnd()<.61?stone:rnd()<.59?shrubs[1]:gums[0]):(warm&&layer===0?palms:gums)[rnd()<.5?1:0];
    const scale=dry?.84+rnd()*1.58:.75+rnd()*1.15+layer*.31;
    const pt=V(p.x+k*d,p.y-.81+(layer===2&&!dry?8:0),p.z);
    stamp(root,low&&choice===gums[0]?shrubs[0]:choice,pt,rnd()*TAU,scale,layer===2?385:277)
   }
  }
 }
 for(const [s,k] of [[0,1],[LEG,-1]]){
  const p=frame(s).pos;
  for(let j=0;j<82;j++){
   const side=j%2?1:-1,d=rnd()*140,offset=side*(60+(side===coast?0:45*rnd()));
   const at=V(p.x+offset,-1.19,p.z+k*(14+d));
   stamp(root,(r==='red'?gums:palms)[j%2],at,j*2.4,.88+rnd()*.99,275)
  }
 }
}
function spray(root){
 const drops=[],cloud=group(root);
 for(let j=0;j<26;j++){
  const q=ball(cloud,j%3?ivory:0x82deed,0,0,0,.043,.056,.097,-1,5);
  drops.push(batch(q))
 }
 return (t,q)=>{
  cloud.visible=q?.speed>4&&strand(q.s);
  if(!cloud.visible)return;
  pose(cloud,frame(q.s),q.x,.08,q.yaw);
  const dir=q.s<HALF?1:-1,x=tideLine(outward(q.s));
  for(const [i,drop] of drops.entries()){
   const side=i%2?1:-1,u=(t*2.82+i*.61803)%1;
   drop.visible=dir*(q.x+side*.82)<x+.18;
   drop.position.set(side*(.86+.51*u),u*(1-u)*(1.1+(i%6)*.24),.76+u*(1.29+i%4*.36));
   drop.scale.setScalar(1.14-u*.67)
  }
 }
}
export function australianWorld(root){
 root.coastalTerrain=true;
 const data=expeditions[current],r=data.region;
 road(root,data);ground(root,data);plant(root,data);
 verges(root,data,s=>!gorge(r,s)&&!bridge(r,s)&&!beach(r,s)&&
   (r!=='red'||!rail(s))&&(r!=='west'||!near(s,[[3010,3830],[4480,4930]]))&&
   (r!=='east'||!near(s,[[12,250],[837,992],[1818,1950],[2204,2316],[4090,4410],[4528,4596],[4738,4800],[7260,7398]])));
 const updates=r==='west'?[western(root),geraldton(root)]:r==='east'?[pacific(root)]:[redCentre(root),ghanView(root)];
 updates.push(bigWild(root,r),signage(root,data));
 if(r==='west')updates.push(spray(root));
 return {update(t,q){for(const tick of updates)tick(t,q)}}
}
