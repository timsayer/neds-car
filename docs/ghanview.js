// Short visible sections through the Red Centre. The same centreline and
// race clock drive the level crossing signals, train meshes and collisions.
import {group,box,cyl,ball,rod,quad,shade,batch,PI,clamp} from './render.js';
import {frame,along} from './track.js';
import {ribbonBatch,seeded} from './ribbons.js';
import {sign} from './coastsign.js';
import {railSections,railX,trainPast,flashing,stationOnRail,coaches,carLength,trainLength} from './ghan.js';

const dark=0x192329,iron=0x3b4343,gunmetal=0x5a6366,steel=0x8798a1,silver=0xbec9c9;
const white=0xfff6df,red=0xb61425,claret=0x760e1c,gold=0xf4b64c,ink=0x0c2033;
const both=[-1,1],{abs}=Math;
function axles(car,engine){
 box(car,iron,0,1.14,0,3.64,.44,14.65);
 box(car,dark,0,1.15,0,1.05,.29,15.08);
 box(car,gunmetal,0,.7,0,2.96,.59,5.44,.1);
 for(const k of both){
  for(const z of [-4.74,4.74]){
   box(car,iron,k*1.16,.74,z,.54,.66,engine?4.3:3.73);
   box(car,gunmetal,k*1.42,.86,z,.15,.19,engine?4.47:3.97);
   for(const j of engine?[-1.56,0,1.56]:[-1.29,1.29]){
    cyl(car,dark,k*.97,.59,z+j,.56,.39,.56,12).rotation.z=PI/2;
    cyl(car,steel,k*1.465,.64,z+j,.263,.18,.263,8).rotation.z=PI/2;
    cyl(car,iron,k*1.58,.64,z+j,.121,.09,.121,7).rotation.z=PI/2
   }
  }
  for(const d of both)box(car,silver,k*1.49,.69,d*1.93,.062,.64,.18);
 }
 shade(car,0,-.05,0,3.37,9.41,.59,.68)
}
function locomotive(){
 const g=group(null);
 axles(g,true);
 // Long red bonnet, stepped radiators, cab fairing and the nose below
 // the split windscreen. End details read from the chase camera too.
 box(g,red,0,1.41,0,3.94,.32,14.71,.055);
 box(g,claret,0,2.78,1.24,3.17,2.66,11.35,.11);
 box(g,red,0,3.36,1.09,3.47,2.21,10.96,.11);
 box(g,red,0,2.86,-4.59,3.94,2.99,2.71,.13);
 box(g,claret,0,4.53,-4.45,4.04,.46,3.12,.13);
 box(g,red,0,2.18,-6.25,3.83,1.35,2.27,.17);
 box(g,red,0,4.54,4.91,3.63,.4,3.97,.1);
 box(g,white,0,1.45,-7.37,3.96,.28,.06);
 box(g,iron,0,.76,-7.21,3.93,.86,.217).rotation.x=-.16;
 box(g,gold,0,.33,-7.17,3.89,.094,.35);
 box(g,dark,0,.94,-7.4,.79,.37,.48);
 box(g,ink,0,3.47,-5.98,3.58,1.13,.113,.044);
 box(g,claret,0,3.46,-6.074,.14,1.3,.117);
 box(g,white,0,4.16,-6.11,3.97,.131,.45);
 for(const k of both){
  camel(g,k);
  box(g,0x32536c,.89*k,3.54,-6.05,1.55,.74,.054);
  rod(g,dark,[.22*k,3,-6.11],[1.47*k,3.55,-6.11],.033,.1,5);
  box(g,ink,k*1.976,3.44,-4.77,.058,1.02,1.92);
  box(g,0x42697b,k*2.01,3.52,-4.89,.054,.62,1.5);
  box(g,white,k*2.04,3.48,-4.26,.06,1.03,.091);
  box(g,white,k*1.82,1.58,1.65,.32,.173,10.5);
  box(g,red,k*1.81,1.41,1.7,.37,.13,10.64);
  // Catwalk handrails, access ladders and engine-room vents.
  for(let n=0;n<=8;n++)box(g,silver,1.94*k,1.96,-3.2+n*1.253,.05,.957,.056);
  box(g,white,1.94*k,2.43,1.84,.069,.064,10.21);
  for(let n=0;n<4;n++)box(g,gold,k*1.98,.46+n*.282,-5.79,.153,.07,1.02);
  box(g,dark,1.74*k,3.34,4.95,.12,1.64,2.85);
  for(let n=0;n<9;n++)box(g,gunmetal,1.81*k,2.65+.172*n,4.95,.07,.074,2.72);
  for(let n=0;n<7;n++)box(g,claret,1.749*k,4.24,.55*n-2.55,.09,.25,.063);
  for(let n=0;n<3;n++)box(g,white,1.957*k,2.1,-6.14+.355*n,.069,1.14,.134).rotation.x=.46;
  box(g,dark,k*1.42,2.27,-7.387,.69,.54,.13,.06);
  for(let j=0;j<2;j++)cyl(g,0xfffaac,k*(1.24+.345*j),2.27,-7.47,.124,.112,.124,9,-1).rotation.x=PI/2;
  ball(g,0xffffc1,k*.21,4.44,-6,.174,.174,.111,-1,8);
  cyl(g,iron,k*.64,4.87,-3.67,.15,.74,.23,7).rotation.x=-PI/2;
  box(g,white,k*1.39,1.89,-7.389,1.04,.082,.03)
 }
 for(const z of [-1.33,.26,4.37,5.77]){
  const y=z>3?4.8:4.52;
  cyl(g,dark,0,y,z,.68,.15,.68,12);
  for(let i=0;i<8;i++)box(g,gunmetal,0,y+.095,z,.051,.094,1.3).rotation.y=i*PI/8
 }
 // White wedge motif and high-mounted running lights.
 for(let k of both)box(g,white,.57*k,2.13,-7.4,1.23,.16,.069).rotation.z=k*.48;
 box(g,0xf7d2af,0,4.33,-6.02,.22,.18,.046);
 return batch(g)
}
// Lounges have long windows. The diner has pairs of lamps, a laid table
// and two facing seats at every opening. No transparent passes on mobile.
function panorama(g,k,diner){
 const gold=0xf6be55;
 for(let i=0;i<5;i++){
  const z=i*2.16-4.76;
  box(g,claret,k*1.953,3.1,z,.064,1.54,2.18);
  box(g,dark,k*1.991,3.1,z,.054,1.263,1.97);
  box(g,diner?0x734339:0x466577,k*2.023,3.1,z,.026,1.14,1.831);
  box(g,0xffdaa0,k*2.041,3.65,z,.035,.089,1.84,0,-1);
  for(const side of both){
   box(g,diner?0xb9462e:0x228477,k*2.05,2.76,z+side*.744,.065,.451,.23);
   box(g,0xdaa354,k*2.067,3.33,z+side*.855,.064,.564,.131)
  }
  if(diner){
   box(g,white,k*2.071,2.67,z,.047,.196,1.26);
   cyl(g,gold,k*2.09,2.93,z,.032,.43,.042,5);
   cyl(g,0xffee9c,k*2.091,3.13,z,.239,.236,.106,7,-1);
   for(const side of both)box(g,0xffefd7,k*2.08,2.84,z+.422*side,.054,.122,.127)
  }else{
   // A silhouette behind the gleam of the carriage window.
   const b=i%2?-.36:.36;
   ball(g,0x21343c,k*2.06,2.72,z+b,.097,.38,.307,0,6);
   ball(g,0x2b2621,k*2.062,3.15,z+b,.09,.24,.194,0,6);
   box(g,0x79a7bd,k*2.125,3.2,z-b,.04,.78,.112).rotation.x=.41
  }
 }
}
// Original small camel silhouette, drawn with the same colour as the nose
// chevrons. The fore and hind legs point along the locomotive's direction.
function camel(g,k){
 const part=(a,b,d,f)=>quad(g,white,...[a,b,d,f].map(([z,y])=>[k*1.791,y+3.32,z+2.24]));
 part([-.54,.13],[-.3,.46],[.06,.55],[.43,.14]);
 part([-.61,.24],[.45,.19],[.34,-.13],[-.48,-.13]);
 part([-.49,-.06],[-.68,.06],[-.75,.57],[-.57,.51]);
 part([-.65,.47],[-.93,.48],[-.86,.63],[-.62,.63]);
 for(const [hip,foot] of [[-.42,-.57],[-.29,-.23],[.26,.16],[.32,.64]])part([hip-.07,0],[hip+.08,0],[foot+.039,-.55],[foot-.084,-.55])
}
function carriage(style){
 const g=group(null);
 axles(g,false);
 box(g,silver,0,2.66,0,3.88,2.95,14.36,.18,.23);
 // Roll the stainless steel over the roof instead of a flat grey lid.
 for(let j=0;j<10;j++){
  const rim=(i,d)=>[1.93*Math.sin((i-5)*.314),3.96+.59*Math.cos((i-5)*.314),7.15*d];
  quad(g,[steel,silver,0xdde6e2,0xc4d5d8,0xebf1ec][Math.min(j,9-j)],rim(j,-1),rim(j,1),rim(j+1,1),rim(j+1,-1)).gloss=.27
 }
 box(g,dark,0,2.78,0,1.61,2.72,14.96,.057);
 box(g,silver,0,4.53,4.11,2.17,.4,2.1,.094,.17);
 for(const k of both){
  for(let i=0;i<6;i++)box(g,i%2?0xe7eef1:steel,1.95*k,1.44+i*.154,0,.054,.071,13.99,0,.21);
  box(g,claret,k*1.954,2.44,0,.078,.16,13.93);
  box(g,white,k*1.95,3.94,0,.065,.082,13.86);
  if(style==='diner'||style==='lounge')panorama(g,k,style==='diner');
  else if(style==='power'){
   for(let i=-2;i<3;i++){
    const z=2.37*i-.47;
    box(g,iron,k*1.966,3.1,z,.082,1.22,1.89);
    for(let n=0;n<6;n++)box(g,steel,k*2.046,2.625+.2*n,z,.094,.08,1.78);
    if(i<2)box(g,white,k*2.018,3.2,z+1.11,.05,1.28,.087)
   }
   for(let j=-1;j<2;j++){
    const z=3.03*j-.95;
    cyl(g,dark,k*.59,4.565,z,.51,.17,.51,10);
    for(let m=-1;m<2;m++)box(g,steel,k*.59+.24*m,4.66,z,.048,.061,.85)
   }
  }else for(let i=0;i<7;i++){
   const z=i*1.59-5.43;
   box(g,ink,k*1.956,3.14,z,.067,1.01,1.29,.029);
   box(g,i%3===0?0xe2b777:0x30516a,k*1.995,3.15,z,.046,.863,1.163);
   const drop=i%3===2?.62:i%3===1?.29:.14;
   box(g,i%3===0?0xf6d991:0x92afbf,k*2.02,3.566-drop*.5,z,.023,drop,1.157);
   box(g,iron,k*2.023,3.17,z-.395,.03,.872,.041)
  }
  box(g,gunmetal,1.986*k,2.67,5.97,.072,2.73,1.32);
  box(g,silver,2.021*k,2.64,5.97,.05,2.58,1.16);
  box(g,dark,2.06*k,3.09,5.97,.038,.92,.79);
  box(g,gold,2.1*k,2.39,5.49,.055,.36,.067);
  if(style==='tail')box(g,0xff2414,1.5*k,2.5,7.21,.23,.25,.05,0,-1)
 }
 if(style==='tail'){
  box(g,iron,0,2.44,7.49,1.611,2.66,.081);
  box(g,ink,0,2.931,7.556,1.16,1.01,.07);
  for(const k of both)box(g,white,.343*k,2.139,7.55,.86,.123,.072).rotation.z=k*.66
 }
 return batch(g)
}
function consist(root,layouts){
 const train=group(root);
 const cars=Array.from({length:coaches},(_,i)=>{
  const model=group(train);model.moving=true;model.data=layouts[i].data;
  if(i<2){
   for(const k of both){
    const plaque=sign(model,'THE GHAN',3.82,1.08,red,white);
    plaque.rotation.y=k*PI/2;plaque.position.set(1.775*k,3.28,-.855)
   }
  }
  return model
 });
 return {train,cars}
}

function portal(root,section,station){
 const rng=seeded(station),g=along(root,station,railX(section,station),0);
 // The mouth faces the visible section. Shorten each wagon only once
 // hidden by the portal, so carriages never pop through the hillside.
 if(station===section.start)g.rotateY(PI);
 const away=Math.sign(railX(section,station))*(station===section.start?-1:1);
 // Trace eroded ironstone shelves up the sides of a small cutting. Leave
 // the face at the opening clear up to the lintel at 5.5 metres.
 const footprint=[[-4.25,-9.4],[-3.66,-12],[1,-14],[5.22,-12],[6.2,-10],[6.7,-8],[6.24,-2.3],[5.82,3.93],[4.61,5.21],[3.47,3.31],
    [-3.47,3.31],[-4.18,2.42],[-4.31,-3.2],[-4.42,-6.12]];
 const strata=[0x79331e,0xab4525,0x773b24,0xb55c2c,0xc75021,0x953819,0xe08b49,0xc55923,0xbb5527,0x753519,0xaf4921,0x883d20,0xd7864f];
 let prev;
 for(const [j,h] of [-4,0,2.3,2.77,4.5,5.51,6.3,6.63,7.23,8.12,8.62,10.3,10.7,11.35].entries()){
  const f=clamp((h-6.2)/5.2);
  const edge=footprint.map(([x,z],i)=>{
   const entrance=(i===9||i===10)&&j<=5;
   const a=entrance?0:rng();
   const w=x*(1-f*.59)+a*(.32+f)+(x<0?1:0)*f;
   return [w*away,h+a*(.29+f*.47),z+(entrance?0:(rng()-.56)*(1+f))-(z+4)*f*.57]
  });
  if(prev)for(let i=0;i<edge.length;i++){
   if(i===9&&j<=5)continue;
   const l=(i+1)%edge.length;
   quad(g,strata[j-1],prev[i],prev[l],edge[l],edge[i]).gloss=-1.32;
   if(j===13)quad(g,0xae6333,edge[i],edge[l],[0,h+1,-4],[0,h+1,-4]).gloss=-1.32
  }
  prev=edge
 }
 for(const k of both){
  box(g,0x93624a,3.58*k,2,-.58,.87,7.8,9.12,.04);
  box(g,dark,3.05*k,2,-.95,.56,8.6,8.38);
  box(g,0xffad17,3.29*k,1.86,4.06,.6,3.73,.12);
  for(let i=0;i<4;i++)box(g,dark,3.29*k,.49+i*.88,4.15,.63,.44,.05).rotation.z=k*.46
 }
 box(g,0x1c1614,0,3.01,-4.36,7.36,8.36,.2);
 box(g,0x5c402b,0,5.96,-.81,7.62,.82,10.22);
 box(g,0xc08450,0,6.26,4.28,8.21,.49,.427);
 batch(g).range=350;
 const marker=sign(g,'THE GHAN',5.81,1.32,claret,white);
 marker.position.set(0,6.94,4.29)
}
function trackbed(root,section){
 const {start,end}=section;
 const sample=s=>{
  const f=frame(s),x=railX(section,s);
  const slope=(railX(section,s+1)-railX(section,s-1))*.5;
  const scale=Math.sqrt(1+slope*slope);
  return (u,h)=>f.at(x+u*scale,h)
 };
 let mesh,a=sample(start);
 for(let s=start;s<end;s+=2){
  if((s-start)%140===0)mesh=ribbonBatch(root,348);
  const b=sample(s+2),crossing=abs(railX(section,s+1))<10;
  const panel=(colour,l,r,h,j=h)=>mesh.face(a(l,h),a(r,j),b(r,j),b(l,h),colour);
  panel(crossing?0x443f3c:0x605349,-1.98,1.98,.043);
  if(!crossing){
   for(let k of both)panel(0x726255,1.98*k,2.51*k,.042,-.31)
  }
  const tie=sample(s+.46);
  mesh.face(a(-1.66,.074),a(1.66,.074),tie(1.66,.074),tie(-1.66,.074),crossing?0x65554e:0x483931);
  for(const k of both){
   panel(dark,k*.76,k*1.22,.088);
   panel(silver,k*.925,k*1.074,.119)
  }
  a=b;
  if((s+2-start)%140===0||s+2===end)mesh.finish()
 }
 portal(root,section,start);
 portal(root,section,end)
}
function signal(root,at,side){
 const g=along(root,at-side*28,-9.05*side);
 if(side<0)g.rotateY(PI);
 const black=0x161f26;
 cyl(g,steel,0,2.24,0,.107,6.8,.107,7);
 box(g,gunmetal,0,.51,0,.53,1.52,.49);
 for(const k of both){
  box(g,black,0,5.41,0,4.04,.61,.14).rotation.z=.54*k;
  box(g,white,0,5.41,.123,3.96,.53,.1,0,-1).rotation.z=.54*k;
  for(const d of both){
   box(g,red,d*1.39,5.41+k*d*.831,.215,.497,.54,.068,0,-1).rotation.z=.54*k
  }
  const x=.75*k;
  cyl(g,black,x,3.51,0,.721,.452,.721,16).rotation.x=PI/2;
  cyl(g,0x571214,x,3.51,.261,.47,.09,.47,12,-1).rotation.x=PI/2;
  box(g,black,x,4.052,.36,1.06,.12,.779).rotation.x=.16
 }
 box(g,black,0,3.49,-.11,2.05,1.37,.12);
 batch(g).range=233;
 const message=sign(g,'RAILWAY',3.89,1.11,0xeeb127,black);
 message.position.set(0,2.12,.25);
 const lamps=both.map(k=>{
  const b=group(g,.75*k,3.51,.33);
  cyl(b,0xff180c,0,0,0,.49,.115,.49,18,-1).rotation.x=PI/2;
  cyl(b,0xff9c46,0,0,.068,.281,.062,.281,14,-1).rotation.x=PI/2;
  return batch(b)
 });
 return (on,i)=>{
  lamps[0].visible=on&&i===0;lamps[1].visible=on&&i===1
 }
}
function crossing(root,section,at){
 const signals=both.map(side=>signal(root,at,side));
 for(const side of both){
  // Stop line and X in the left lane for each direction.
  const mark=along(root,at-side*24,-3.72*side,.057);
  box(mark,white,0,0,0,6.25,.023,.47,0,-1);
  const cross=along(root,at-side*30,-3.72*side,.064);
  for(const d of both)box(cross,white,0,.019,0,.336,.023,4.07,0,-1).rotation.y=d*.73;
  batch(cross).range=172;
  batch(mark).range=172
 }
 return (t,s)=>{
  const on=abs(s-at)<267&&flashing(section,at,t);
  for(const blink of signals)blink(on,Math.floor(t*3.6)%2)
 }
}

function pose(cars,section,nose){
 const d=Math.sign(section.velocity);
 let front=clamp(nose,section.start-4,section.end+4);
 for(let i=0;i<coaches;i++){
  const end=clamp(nose-(i+1)*carLength*d,section.start-4,section.end+4),g=cars[i];
  g.visible=abs(front-end)>.14;
  if(g.visible){
   const a=frame(front),b=frame(end);
   const p=a.at(railX(section,front),.125),back=b.at(railX(section,end),.125);
   g.position.copy(back).lerp(p,.5);
   const dir=p.sub(back),len=dir.length();
   g.rotation.set(Math.asin(clamp(dir.y/len,-1,1)),Math.atan2(-dir.x,-dir.z),d*(a.bank+b.bank)*.5,'YXZ');
   g.scale.z=len/carLength
  }
  front=end
 }
}
export function ghanView(root){
 const loco=locomotive(),signals=[];
 const layouts=[loco,loco,...['power','sleeper','diner','lounge','tail'].map(carriage)];
 for(const section of railSections){
  trackbed(root,section);
  for(const at of section.crossings)signals.push(crossing(root,section,at))
 }
 // Reuse at most two visible consists. A section can have several trains
 // on the timetable, but only the short interval around the camera is drawn.
 const fleet=[consist(root,layouts),consist(root,layouts)];
 return (_,q)=>{
  const t=q?.railTime||0,s=stationOnRail(q?.s||0);
  for(const blink of signals)blink(t,s);
  let next=0;
  for(const section of railSections){
   if(s<section.start-323||s>section.end+323)continue;
   const d=Math.sign(section.velocity),near=trainPast(section,s,t);
   for(const delta of [near,near+section.gap,near-section.gap]){
    if(delta< -323||delta>323+trainLength)continue;
    const nose=s+d*delta;
    if(nose<section.start-(d===1?4:trainLength+4)||nose>section.end+(d===1?trainLength+4:4))continue;
    const item=fleet[next++];
    item.train.visible=true;
    pose(item.cars,section,nose)
   }
  }
  while(next<fleet.length)fleet[next++].train.visible=false
 }
}
