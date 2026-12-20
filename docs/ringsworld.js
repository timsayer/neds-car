import {ringsStops} from './rings.js';
import {along,frame,length,openRoad} from './track.js';
import {PI,TAU,ball,batch,box,clamp,cyl,faces,group,ring,rod} from './render.js';
import {ribbonBatch,seeded} from './ribbons.js';
import {sign} from './roadsigns.js';

const ink=0x27232e,gold=0xf5c867,amber=0xff9c40,ivory=0xf5e8bf,stone=0x776a71;
const palettes={
 shire:[0x83a740,0x527431,0xd3a96f,[[66,132,218],[105,179,222],[211,223,185]]],
 forest:[0x426252,0x263d42,0x92755f,[[38,74,100],[63,115,111],[133,170,145]]],
 valley:[0x668b78,0x3a6964,0xbab9ac,[[62,113,175],[116,175,202],[209,224,207]]],
 mine:[0x383443,0x292637,0x716779,[[29,32,53],[69,62,87],[127,111,130]]],
 plains:[0xa4a147,0x757539,0xb5a278,[[76,128,177],[158,185,195],[235,208,149]]],
 city:[0x9b9875,0x697c60,0xae9f94,[[70,109,180],[145,178,220],[236,212,181]]],
 gate:[0x57454d,0x382e3a,0x816666,[[57,47,81],[127,77,108],[207,135,122]]],
 ash:[0x593a39,0x332b38,0x7f574f,[[54,43,67],[132,67,81],[227,116,78]]],
 doom:[0x543338,0x32253a,0x865752,[[51,36,60],[142,62,78],[245,101,69]]],
 return:[0x6e906b,0x426b65,0xb6a68d,[[81,90,158],[169,143,188],[241,183,149]]]
};
function pillar(g,x,y,z,h,colour){
 cyl(g,colour,x,y+h*.5,z,1.65,h,1.39,7);
 cyl(g,ivory,x,y+h-.18,z,1.9,.58,1.9,7)
}
function tree(g,x,z,h,tint){
 const trunk=0x634339;
 rod(g,trunk,[x,0,z],[x-.3,h*.85,z],h*.067);
 for(let i=0;i<3;i++){
  const a=i*TAU/3;
  const bx=x+Math.cos(a)*h*.22,bz=z+Math.sin(a)*h*.18;
  rod(g,trunk,[x,h*.38,z],[bx,h*.69,bz],h*.032);
  ball(g,tint,bx,h*(.73+i*.07),bz,h*.28,h*.24,h*.24,.03,9)
 }
}
function roundHome(g){
 ball(g,0x86a743,0,0,-1.6,8,5.4,6.4,.02,12);
 box(g,0xd3b481,0,1.46,2.86,9,3.1,1.36,.1);
 for(const x of [-2.9,2.9]){
  cyl(g,0xffdb8d,x,1.73,3.58,.63,.16,.63,14).rotation.x=PI/2;
  box(g,0x734635,x,1.73,3.69,.10,1.05,.15)
 }
 cyl(g,0x486f43,0,1.48,3.65,1.35,.21,1.35,18).rotation.x=PI/2;
 ring(g,0x7f532d,0,1.48,3.78,1.35,.13);
 ball(g,gold,.14,1.42,3.83,.16,.16,.16);
 box(g,0x8a5944,3.9,4.03,-.8,.86,2,.8);
 for(const k of [-1,1])tree(g,k*6.8,1,5,0x619943)
}
function tower(g,x,z,h,paint=ivory){
 cyl(g,paint,x,h*.48,z,2.45,h*.96,2.06,8);
 cyl(g,paint,x,h,z,2.76,.8,2.8,8);
 for(let i=0;i<8;i++){
  const a=i*TAU/8;
  box(g,paint,x+Math.cos(a)*2.26,h+.65,z+Math.sin(a)*2.26,.72,1.2,.72)
 }
}
function hall(g){
 box(g,0x794937,0,2.5,0,16,5.5,24);
 for(const k of [-1,1]){
  box(g,0xbc892c,k*4.45,6.32,0,10,.48,26).rotation.z=k*-.45;
  for(let z=-10;z<=10;z+=4)box(g,0xe2b35c,k*8.08,2.76,z,.49,5.5,.45)
 }
 box(g,0xf9d471,0,8.49,0,.95,.67,26.8);
 sign(group(g,0,3.92,12.42),'GOLDEN HALL',7.8,1.16,0x60362a)
}
function city(g){
 for(let i=0;i<4;i++){
  const y=i*5,r=37-i*7;
  cyl(g,i%2?0xd8cbaa:ivory,0,y+2.3,0,r,5.3,r,24);
  for(let j=-2;j<=2;j++)box(g,stone,j*4.4,y+3.0,r-.76,.67,1.8,.56);
  for(let j=-3;j<=3;j++)box(g,ivory,j*4.6,y+5.2,r-1.35,1,1.34,.92)
 }
 tower(g,0,0,34);
 for(const k of [-1,1])tower(g,k*18,19,12);
}
function spire(g,x,z,h,r,paint){
 const p=cyl(g,paint,x,h*.42,z,r,h*.87,r*.12,6);
 p.rotation.z=Math.sin(x)*.13;
}
const fire=(g,x,y,z,r)=>ball(g,0xff7731,x,y,z,r,r*.8,r,-1,9);
function volcano(g){
 cyl(g,0x53333a,0,18,0,40,42,13,12);
 cyl(g,0x372737,0,42,0,14,11,10,10);
 cyl(g,0xff4d22,0,47.24,0,10.4,1.1,10.4,13,-1);
 for(let i=0;i<6;i++){
  const a=i*TAU/6;
  const f=ring(g,i%2?amber:0xe54931,0,0,0,1.3,.11,-1,12);
  f.position.set(Math.cos(a)*9,48,Math.sin(a)*9);f.rotation.x=PI/2;
  for(let j=0;j<3;j++)fire(g,Math.cos(a)*(13+j*7),41-j*9,Math.sin(a)*(13+j*7),2.6-j*.36)
 }
}
function portal(g,kind){
 const forge=kind==='doom'||kind==='gate',mines=kind==='mine';
 const c=forge?0x382b36:mines?0x635a6e:0xa68a57;
 for(const k of [-1,1]){
  if(forge||mines){
   tower(g,k*13,0,forge?15:11,c);
   for(let i=0;i<3;i++)spire(g,k*(16+i*4),i*1.8,16+i*3,3.2,c)
  }else{
   pillar(g,k*9.4,0,0,5.8,c);
   ball(g,gold,k*9.4,6.8,0,.40,.50,.40,-1,9)
  }
 }
 box(g,c,0,7.04,0,20,1.82,2.2);
 if(forge||mines)box(g,forge?0x9a4b42:0xb5a0bf,0,7.99,0,20,.16,2.5);
}
function entrance(root,s,title,kind,flag=false){
 const g=along(root,s);
 portal(g,kind);
 sign(group(g,0,7.08,1.16),title,13,1.31,kind==='gate'||kind==='doom'?0x4c2c35:0x353139);
 if(flag)for(let i=0;i<24;i++)for(let j=0;j<3;j++){
  box(g,(i+j)%2?ivory:ink,(i-11.5)*.56,.024,(j-1)*.58,.56,.02,.58,0,-1)
 }
 batch(g).range=340
}
function treeWalker(root,s){
 const base=along(root,s,-17),body=group(base,0,0,0),legs=[];
 const bark=0x594034;
 for(const k of [-1,1]){
  const foot=group(base,k*1.5,4.5,0);
  rod(foot,bark,[0,.2,0],[k*.58,-3.75,-.16],.88);
  box(foot,bark,k*.58,-3.65,.56,1.7,1,2.7);
  legs.push(batch(foot));
  rod(body,bark,[k*1.3,7.5,0],[k*5.7,9.5,.8],.51);
  tree(body,k*3.9,-.13,8,0x546c3a)
 }
 cyl(body,bark,0,6.02,0,1.9,5.6,1.5,8);
 ball(body,0x546c3a,0,10.1,0,3.7,2.8,2.4,.03,10);
 for(const k of [-1,1])ball(body,gold,k*.78,8.3,1.52,.28,.32,.19,-1,8);
 batch(body);
 base.moving=true;
 return {s,update(t){legs.forEach((leg,i)=>leg.rotation.x=.38*Math.sin(t*2.4+i*PI));body.rotation.z=.075*Math.sin(t*2.4)}}
}
function caveCrawler(root,s){
 const base=along(root,s,15,2),legs=[];
 const body=group(base);
 ball(body,0x30243d,0,1,0,2.2,1.6,2.9,.03,10);
 ball(body,0x573449,0,1,2.31,1.48,1.17,1.31,.03,9);
 for(const k of [-1,1]){
  ball(body,amber,k*.61,1.28,3.31,.21,.25,.21,-1,8);
  for(let i=0;i<4;i++){
   const z=i*1.24-1.8,leg=group(base,k*1.2,.97,z);
   rod(leg,ink,[0,0,0],[k*2,1.4,.05],.26);
   rod(leg,ink,[k*2,1.4,.05],[k*2.8,-.86,.83-i*.34],.18);
   legs.push(batch(leg))
  }
 }
 batch(body);base.moving=true;
 return {s,update(t){legs.forEach((leg,i)=>leg.rotation.y=.33*Math.sin(t*4+i*2.1))}}
}
function horse(root,s){
 const base=along(root,s,-13),body=group(base),legs=[];
 ball(body,0xb26e3a,0,1.62,0,.62,.55,1.28,.04,10);
 rod(body,0xb26e3a,[0,1.55,.65],[0,2.49,1.12],.33);
 ball(body,0xb26e3a,0,2.25,1.55,.29,.34,.53,.04,9);
 rod(body,0x422d32,[0,1.75,-1.09],[.18,.83,-1.88],.17);
 for(const x of [-.39,.39])for(const z of [-.83,.79]){
  const leg=group(base,x,1.43,z);
  rod(leg,0x87513b,[0,0,0],[0,-1.05,0],.12);
  box(leg,0x483834,0,-1.11,.04,.25,.29,.29);
  legs.push(batch(leg))
 }
 batch(body);base.moving=true;
 return {s,update(t){const f=frame(s+Math.sin(t*.95)*14);base.position.copy(f.at(-13,.15+.1*Math.sin(t*7)));base.rotation.y=f.yaw;legs.forEach((leg,i)=>leg.rotation.x=.47*Math.sin(t*6.8+i*PI*.72))}}
}
function winged(root,s){
 const base=group(root),body=group(base),wings=[];
 ball(body,0x312638,0,0,0,1.4,1.35,4.1,.05,10);
 ball(body,0x45313e,0,.4,3.45,1,1,1.65,.05,9);
 for(const k of [-1,1]){
  ball(body,amber,k*.63,.67,4.66,.22,.19,.25,-1,8);
  const w=group(base,k*.9,.29,-.16);
  faces(w,0x643a50,[[0,0,1],[k*5.1,.3,3],[k*12,.5,-.65],[k*7.6,0,-1.2],[k*5.4,-.1,-3.8],[k*3.7,0,-2.4],[0,0,-2]],[0,1,2,0,2,3,0,3,4,0,4,5,0,5,6]);
  rod(w,0x342537,[0,0,1],[k*5.1,.3,3],.22);
  rod(w,0x342537,[k*5.1,.3,3],[k*12,.5,-.65],.16);
  wings.push(batch(w))
 }
 rod(body,0x362638,[0,0,-2],[.1,-.32,-7],.3);
 batch(body);base.moving=true;
 return {s,update(t){
  const f=frame(s+44*Math.cos(t*.65));
  base.position.copy(f.at(32*Math.sin(t*.65),17+3*Math.cos(t*1.3)));base.rotation.y=f.yaw+t*.65;
  wings.forEach((wing,i)=>wing.rotation.z=(i?1:-1)*(.20+.52*Math.sin(t*3.1)))
 }}
}

export function ringsWorld(root,id){
 const stops=ringsStops(id),random=seeded(10429),actors=[];
 const index=s=>Math.max(0,stops.findLastIndex(p=>p.s<=s));
 const colour=s=>palettes[stops[index(s)].realm];
 const sky=s=>{
  const i=index(s+40),from=palettes[stops[i-1]?.realm??(openRoad?'shire':'return')][3],to=palettes[stops[i].realm][3];
  const u=clamp((s-stops[i].s+40)/80);
  return {sky:to.map((c,k)=>c.map((n,j)=>from[k][j]+u*(n-from[k][j])))}
 };

 // Keep the drive continuously paved while the terrain changes at each gate.
 const start=openRoad?-34:0,end=length+(openRoad?56:0),count=Math.ceil((end-start)/5);
 let a=frame(start),ribbon;
 for(let i=0;i<count;i++){
  if(i%28===0)ribbon=ribbonBatch(root,540);
  const s=start+(end-start)*(i+1)/count,b=frame(s),band=ribbon.between(a,b);
  const [ground,hill,road]=colour(s);
  const hot=['ash','doom'].includes(stops[index(s)].realm);
  band(-7.23,7.23,0,0,road,.045);
  if(i%4<2)band(-.043,.043,.016,.016,0xe0c69d);
  for(const k of [-1,1]){
   band(k*6.95,k*7.09,.018,.018,0xe9d3a5);
   band(k*7.23,k*8.1,0,.08,hot?0x522f38:0x9b814e);
   band(k*8.1,k*11,.08,-.26,ground);
   band(k*11,k*44,-.26,-2.6,ground);
   band(k*44,k*86,-2.6,-5.2,hill);
   band(k*86,k*145,-5.2,-8.4,hill);
   if(hot){
    band(k*12.3,k*15.7,-.16,-.26,0xa7443b);
    if(i%5!==0)band(k*13,k*14.6,-.09,-.16,i%3?0xff7b2d:0xffba4e)
   }
  }
  a=b;
  if(i%28===27||i===count-1)ribbon.finish()
 }

 // Alternate near and far silhouettes as the course bends through each realm.
 for(let s=43;s<length-35;s+=29){
  const n=index(s),kind=stops[n].realm,[ground,hill]=colour(s),g=along(root,s);
  const bleak=['mine','gate','ash','doom'].includes(kind);
  for(const k of [-1,1]){
   const h=5+random()*16,x=k*(14+random()*19),z=(random()-.5)*14;
   if(bleak){
    spire(g,x,z,h*.85,1.9+random()*3,hill);
    spire(g,k*(42+random()*22),z+12,h*1.7,7.9,ground);
    if(kind!=='mine'&&random()>.65)fire(g,k*(11+random()*6),1.2,z,1.1)
   }else if(random()>.21){
    tree(g,x,z,h*(kind==='forest'?1.4:.65),random()>.35?ground:hill);
    if(kind==='forest')tree(g,x+k*10,z+9,h*1.7,hill)
   }else{
    for(let j=0;j<5;j++){
     const offset=k*(10+random()*5);
     ball(g,j%2?gold:ivory,offset,.36,z+j*.6,.40,.42,.40,.02,7)
    }
   }
   if(Math.floor(s/29)%4===1)ball(g,hill,k*(72+random()*30),-5,0,19+random()*9,18+random()*18,27,.03,9)
  }
  if(kind==='mine'){
   for(const k of [-1,1]){
    box(g,0x4d455c,k*11.8,3.9,0,.9,8.1,4);
    ball(g,0xa1c5d8,k*11.5,4.9,.01,.34,.58,.36,-1,8)
   }
   if(Math.floor(s/29)%2===0)box(g,0x55475b,0,8.1,0,24,1.75,6.7)
  }
  batch(g).range=400
 }

 for(const [i,{s,name,realm}] of stops.entries()){
  entrance(root,i?s:14,name,realm,!i);
  const end=stops[i+1]?.s??length;
  const at=(offset,x)=>along(root,Math.min(s+offset,end-34),x);
  for(const j of [0,1,2]){
   const k=j%2?-1:1,g=at(j===0?52:j===1?140:254,k*(realm==='city'?54+j*5:23+j*3));
   g.rotation.y-=k*PI*.38;
   if(realm==='shire'||realm==='return')roundHome(g);
   if(realm==='forest'||realm==='return')tree(g,k*8,-9,17,0x52714d);
   if(realm==='valley'){
    for(const d of [-1,1])pillar(g,d*7,0,0,10,ivory);
    box(g,0xcbb5c5,0,9.5,0,16,1.15,5.6);
    ball(g,0x67b3b2,0,10.4,0,9,2.8,3.9,.08,14);
    const falls=at(76+j*93,-k*31);
    box(falls,0x6b8596,0,6,0,10,13,6);
    for(let a=-3;a<=3;a++)box(falls,a%2?0x6ecec8:0xd2f1de,a*.8,6,3.11,.73,11.7,.12,0,-1);
    batch(falls).range=365
   }
   if(realm==='mine'){
    for(let a=0;a<5;a++)spire(g,a*1.68,Math.sin(a)*2,3+a*.63,1.05,a%2?0x63aea9:0x986ac6)
   }
   if(realm==='plains')hall(g);
   if(realm==='city')city(g);
   if(realm==='gate'||realm==='ash'){
    tower(g,0,0,19,0x383039);
    for(let a=0;a<5;a++)spire(g,Math.sin(a*6)*9,a*3,5+a*2,2.48,0x47343e)
   }
   if(realm==='doom'){
    g.position.copy(frame(s+100+j*185).at(k*(54+j*8),-2));
    volcano(g)
   }
   batch(g).range=550
  }
  if(realm==='forest')actors.push(treeWalker(root,s+225),treeWalker(root,s+531));
  if(realm==='mine')actors.push(caveCrawler(root,s+163),caveCrawler(root,s+510));
  if(realm==='plains')actors.push(horse(root,s+88),horse(root,s+441));
  if(realm==='ash'||realm==='doom')actors.push(winged(root,s+214),winged(root,s+491));
 }
 if(openRoad)entrance(root,length+14,'MOUNT DOOM  /  FINISH','doom',true);
 return {
  sky,
  update(time,q,home){
   for(const actor of actors)if(Math.abs(actor.s-q.s)<300)actor.update(home?time:q.railTime||time)
  }
 }
}
