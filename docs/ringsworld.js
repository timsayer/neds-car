import {ringsChapters} from './rings.js';
import {along,frame,length,openRoad} from './track.js';
import {PI,TAU,ball,batch,box,clamp,cyl,group,rod} from './render.js';
import {ribbonBatch,seeded} from './ribbons.js';
import {sign} from './roadsigns.js';
import {buildChapter,sealScene} from './ringsscenes.js';

// Distinct biome layers and road surfaces. Flat woodland is intentionally not
// used as filler: each chapter has a unique model group and near-road dressing.
const pal={
 shire:[0x8da94c,0x6d923d,0xc4a477,[[46,115,193],[111,181,221],[235,237,196]],0xcbb58c],
 river:[0x789b65,0x648b78,0x9a927b,[[50,126,182],[117,193,218],[219,231,201]],0xc3bca3],
 forest:[0x496c42,0x304e3d,0x9a8060,[[42,78,111],[72,118,109],[148,180,149]],0xa89171],
 barrow:[0x879078,0x687365,0xa89d88,[[64,88,116],[125,158,171],[213,220,201]],0xb9b3a0],
 bree:[0x8d9256,0x6b794e,0x998d7c,[[52,107,165],[126,176,207],[226,207,176]],0xc7baa3],
 elven:[0x76a28a,0x567f77,0xc5b8a1,[[55,115,182],[137,194,213],[235,228,191]],0xe1d2b6],
 snow:[0xd5dedb,0x879aa4,0xa5b3b7,[[82,121,160],[163,197,216],[233,243,239]],0xe4eeee],
 mine:[0x44424e,0x363441,0x77717b,[[23,26,41],[41,42,58],[76,70,80]],0x817b84],
 goldwood:[0x8e9855,0x81864d,0xb6a37e,[[55,103,164],[143,176,188],[246,216,148]],0xc5b083],
 plains:[0xa7a654,0x868847,0xb9a77f,[[51,113,179],[155,190,213],[238,210,161]],0xcbbc90],
 battle:[0x857d5f,0x77756d,0x9f9282,[[64,98,148],[153,171,188],[241,207,157]],0xc1b29d],
 marsh:[0x6c8975,0x4a6761,0x8c9380,[[44,74,93],[99,132,134],[174,191,170]],0xa5afa0],
 ash:[0x65505a,0x493844,0x80666b,[[49,37,56],[125,72,93],[213,131,107]],0x8c746d],
 city:[0x959b77,0x7d8766,0xb7ae9d,[[58,107,178],[152,198,220],[244,229,199]],0xe0d2b4],
 doom:[0x59343b,0x342932,0x89605a,[[56,32,46],[148,65,76],[248,114,68]],0x9a6658]
};
const mix=(a,b,t)=>{
 const val=(shift)=>Math.round(((a>>shift)&255)*(1-t)+((b>>shift)&255)*t);
 return val(16)*65536+val(8)*256+val(0);
};
function pick(r,values){return values[Math.floor(r()*values.length)]}
function foliage(g,x,z,h,c,pine=false){
 rod(g,0x70513b,[x,0,z],[x+.1*h,h*.78,z],h*.055,.01,7);
 if(pine)for(let j=0;j<3;j++)cyl(g,c,x,h*(.4+.21*j),z,h*(.26-.052*j),h*.43,.055,7);
 else{
  for(let i=0;i<3;i++){
   const a=i*TAU/3,xx=x+Math.cos(a)*h*.21,zz=z+Math.sin(a)*h*.19;
   rod(g,0x6b4939,[x,h*.40,z],[xx,h*.75,zz],h*.031,.01,6);
   ball(g,c,xx,h*(.78+(i%2)*.05),zz,h*.25,h*.23,h*.22,.01,8)
  }
  ball(g,c,x+.1*h,h*.97,z,h*.23,h*.20,h*.22,.01,8)
 }
}
function boulder(g,x,z,h,c,w=h*.7,snow=false){
 const p=cyl(g,c,x,h*.43,z,w,h*.86,w*.19,5,.01);p.rotation.y=x*.12;p.rotation.z=Math.sin(x)*.12;
 if(snow){const q=cyl(g,0xe0e7e4,x,h*.81,z,w*.48,h*.35,w*.08,5,.01);q.rotation.y=p.rotation.y;}
}
function blooms(g,x,z,r){
 for(let j=0;j<7;j++){
  const xx=x+(r()-.5)*3.1,zz=z+(r()-.5)*3.2,h=.28+r()*.40;
  rod(g,0x668641,[xx,.01,zz],[xx,h,zz],.026,.01,5);
  ball(g,pick(r,[0xfbda71,0xffe4d7,0xe29ba9,0xb9a0dc]),xx,h+.06,zz,.14,.095,.14,.02,7)
 }
}
function entry(root,ch){
 const at=Math.min(length-11,Math.max(10,ch.s+14)),g=along(root,at);
 const color=({mine:0x555160,ash:0x583740,doom:0x65343d,snow:0x58707c,elven:0x517a70,goldwood:0x84723e,river:0x3d6770,city:0x6c6961})[ch.realm]??0x59653d;
 const label=ch.name.replace(' · ','\n').toUpperCase();
 for(const k of [-1,1]){
  // Real wooden or carved-stone wayfinding, not large repeated overhead gateways.
  const post=group(g,k*12.2,0,0);post.rotation.y=-k*.40;
  const mat=ch.realm==='mine'||ch.realm==='ash'||ch.realm==='doom'?0x777077:0x8b6842;
  for(const j of [-1,1]){box(post,mat,j*3.45,2.05,0,.23,4.1,.26);box(post,0xc6a16b,j*3.45,4.20,0,.36,.20,.40)}
  box(post,mat,0,3.5,-.09,7.5,1.75,.24);
  sign(group(post,0,3.5,.065),label,7.25,1.55,color,0xffefd1);
 }
 sealScene(g,270);
}
export function ringsWorld(root,id){
 const stops=ringsChapters(id),r=seeded(871239),actors=[];
 const index=s=>Math.max(0,stops.findLastIndex(p=>p.s<=s));
 const realm=s=>stops[index(s)].realm;
 const sky=s=>{
  const i=index(s+40),here=stops[i],from=pal[stops[i-1]?.realm??'shire'][3],to=pal[here.realm][3],u=clamp((s-here.s+40)/80);
  return {tour:true,sky:to.map((c,k)=>c.map((n,j)=>from[k][j]*(1-u)+n*u))}
 };
 const start=openRoad?-34:0,end=length+(openRoad?56:0),count=Math.ceil((end-start)/4.5);
 let a=frame(start),ribbon;
 for(let i=0;i<count;i++){
  if(i%28===0)ribbon=ribbonBatch(root,575);
  const s=start+(end-start)*(i+1)/count,b=frame(s),band=ribbon.between(a,b),kind=realm(s);
  const [land,hill,road,,edge]=pal[kind],hot=kind==='doom'||kind==='ash',snow=kind==='snow',mine=kind==='mine',water=kind==='river'||kind==='marsh';
  // Road is always a continuous, forgiving 14-metre kart race surface.
  // Colour and texture switch from Shire gravel to cobbles, icy stone,
  // cavern slabs and ash. No modern highway striping through Middle-earth.
  const dusty=mix(road,edge,.12+.05*Math.sin(i*.9));
  band(-7.23,7.23,0,0,dusty,.045);
  band(-4.0,-3.73,.006,.006,mix(road,0x8b7358,.10));
  band(3.73,4.0,.006,.006,mix(road,0x8b7358,.10));
  if(kind==='bree'||kind==='mine'||kind==='city'||kind==='elven'){
   const line=mix(road,0x534d48,.16);
   for(let j=-2;j<=2;j++)band(j*2.6-.045,j*2.6+.045,.009,.009,line);
   // Subtle irregular paving, not alternating transverse stripes.
   for(let j=-5;j<=5;j++){const u=j*1.29;band(u,u+.022,.013,.013,mix(road,0x5d5750,.22));}
  }
  for(const k of [-1,1]){
   band(k*7.12,k*7.23,.018,.018,edge);
   band(k*7.23,k*8.1,0,.08,mix(edge,land,.35));
   band(k*8.1,k*12,.08,-.26,land);
   const hillBase=mine?-.47:water?-1.8:-2.5;
   band(k*12,k*44,-.26,hillBase,mix(land,hill,.24));
   band(k*44,k*86,hillBase,-5.5,hill);
   band(k*86,k*147,-5.5,-9.0,hill);
   if(hot){
    band(k*12.6,k*15.8,-.19,-.32,0x7f3e42);
    if(i%5!==0&&kind==='doom')band(k*13,k*15.2,-.12,-.21,i%3?0xff7331:0xffad49);
   }else if(snow)band(k*9,k*12,.065,-.22,0xf0f1e8);
   else if(kind==='marsh'&&i%15<7)band(k*17,k*38,-.36,-.8,0x547b72);
  }
  a=b;if(i%28===27||i===count-1)ribbon.finish()
 }
 // Near-edge scene dressing stays low to preserve road visibility. The
 // landmark scenes are bespoke; these half-block clusters join them visually.
 for(let s=17;s<length-14;s+=24){
  const ch=stops[index(s)],kind=ch.realm,[land,hill]=pal[kind],g=along(root,s);
  for(const k of [-1,1]){
   const x=k*(12+r()*5),z=(r()-.5)*8;
   if(kind==='shire'){
    for(let j=0;j<4;j++)ball(g,pick(r,[0x668f41,0x7d9f3c,0x91a94b]),x,j%2*.16+.35,z+j*1.45,.94,.69,.90,.01,8);
    blooms(g,x-k*2.1,z,r);
    if(Math.floor(s/24)%3===0)foliage(g,k*33,z,9+r()*5,0x648b46);
    if(Math.floor(s/24)%2===0){
     for(let j=0;j<5;j++){const zz=z-5+j*2.4;box(g,0x8e6a46,k*9.4,.51,zz,.17,1.04,.18);if(j<4)for(const y of [.37,.79])box(g,0x9d794d,k*9.4,y,zz+1.2,.10,.074,2.48);}
     ball(g,0x779a46,k*63,-4,0,21+r()*8,8+r()*6,19+r()*9,.01,10);
    }
   }else if(kind==='forest'||kind==='goldwood'){
    if(r()>.25)foliage(g,k*(20+r()*11),z,8+r()*12,kind==='goldwood'?pick(r,[0xc7aa45,0xe0bf61,0xa6a452]):pick(r,[0x395c43,0x5d7d48,0x63874a]));
    blooms(g,x,z,r);
    for(let j=0;j<4;j++)ball(g,pick(r,[0x55743d,0x657e49,0x718444]),k*(12.8+j*.75),.40,z+j*1.3,.72,.48,.76,.01,8)
   }else if(kind==='marsh'){
    for(let j=0;j<8;j++){
     const xx=x+(r()-.5)*5,zz=z+r()*4,h=.7+r()*1.1;rod(g,0x7e8851,[xx,0,zz],[xx+.1,h,zz],.057,.01,6);
     cyl(g,0x8a7950,xx+.1,h,zz,.08,.28,.07,6)
    }
   }else if(kind==='snow'){
    boulder(g,k*(29+r()*18),z,13+r()*17,0x818f9b,7+r()*8,true);
    ball(g,0xdde5e4,x,.19,z,2.2,.36,2.9,.01,8)
   }else if(kind==='mine'){
    boulder(g,k*(20+r()*10),z,10+r()*12,0x524b5c,5+r()*5);
    boulder(g,x,z,1.4+r()*2.5,0x827889,.8+r()*1.6);
   }else if(kind==='ash'||kind==='doom'){
    boulder(g,k*(22+r()*16),z,13+r()*18,0x49333e,5+r()*4);
    boulder(g,x,z,2+r()*3,0x72515a,1.4);
    if(r()>.44)cyl(g,0xff9c42,x,.64,z,.30,1.14,.015,6,-1)
   }else if(kind==='bree'||kind==='city'||kind==='elven'){
    if(Math.floor(s/24)%2===0){
     box(g,0x8b765c,x-k*2,1.0,z,.23,2.0,.26);
     box(g,0xffd28b,x-k*2,2.12,z,.28,.35,.29,0,-1)
    }
    if(r()>.45)blooms(g,k*13,z,r)
   }else{
    if(r()>.48)foliage(g,k*(27+r()*12),z,6+r()*5,0x6d8b49,true);
    for(let j=0;j<4;j++)ball(g,land,x+(r()-.5)*2,.18,z+j*.75,.24,.36,.20,.01,6);
   }
  }
  batch(g).range=280
 }
 // Segment roofs across the mines and haunted pass, following the curve
 // rather than placing a single large flat roof across bends.
 for(const ch of stops.filter(p=>p.realm==='mine')){
  const hi=stops[stops.indexOf(ch)+1]?.s??length;
  if(ch.key==='westgate')continue;
  for(let s=ch.s+10;s<hi-9;s+=9){
   const g=along(root,s),wide=ch.key==='balrog'?25:20,roof=ch.key==='balrog'?24:19;
   for(const k of [-1,1]){
    box(g,0x403d4a,k*wide,roof*.47,0,4.5,roof,11.0);
    // Recessed ashlar blocks and reliefs; natural colour variation on walls.
    for(let j=0;j<8;j++){
     const y=(j+.55)*roof/8,xx=k*(wide-2.22);
     box(g,pick(r,[0x55505e,0x625b69,0x4d4857,0x57505c]),xx,y,-2.65,.17,roof/8-.11,4.8);
     box(g,pick(r,[0x55505e,0x625b69,0x4d4857,0x57505c]),xx,y,2.48,.17,roof/8-.11,4.8);
    }
    if(Math.floor(s/9)%4===0){
     const xx=k*(wide-3.2);
     box(g,0x987354,xx,4.4,0,.45,.65,.55);
     ball(g,0xffb85c,xx,5.2,0,.36,.64,.34,-1,8);
    }
    if(Math.floor(s/9)%4===0)cyl(g,0x696571,k*(wide-3),roof*.4,0,1.4,roof*.8,1.1,6);
   }
   box(g,0x4b4556,0,roof,0,wide*2+4,3.4,11.3);
   if(Math.floor(s/9)%3===0)box(g,0x605863,0,roof-2.1,0,wide*2-2,1.0,2.6);
   batch(g).range=310;
  }
 }
 for(const [i,ch] of stops.entries()){
  entry(root,ch);
  buildChapter(root,ch,stops[i+1]?.s??length,actors)
 }
 if(openRoad){
  const g=along(root,length+14);sign(group(g,0,8.0,.2),'MOUNT DOOM / FINISH',12.5,1.5,0x633339);
  for(const k of [-1,1])box(g,0x60505a,k*9.0,4.2,0,.8,8.5,.8);
  for(let i=0;i<28;i++)for(let j=0;j<3;j++)box(g,(i+j)%2?0xeff2df:0x312b35,(i-13.5)*.50,.024,(j-1)*.53,.51,.02,.54,0,-1);
  sealScene(g,380)
 }
 const focus={
   hobbiton:[.35,0],ferry:[.36,0],oldforest:[.39,-1],bombadil:[.17,1],barrows:[.35,0],
   bree:[.34,1],weathertop:[.52,1],trolls:[.40,0],ford:[.35,0],rivendell:[.33,-1],
   caradhras:[.38,0],westgate:[.36,-1],moria:[.42,0],balrog:[.49,1],
   lorien:[.48,-1],argonath:[.44,0],amonhen:[.55,1],emyn:[.4,0],fangorn:[.45,0],
   edoras:[.60,1],helmsdeep:[.34,0],isengard:[.63,1],marsh:[.45,0],blackgate:[.40,0],
   ithilien:[.40,-1],dead:[.25,0],minas:[.66,1],osgiliath:[.45,0],pelennor:[.5,0],
   morgul:[.50,0],shelob:[.53,1],baraddur:[.66,1],doom:[.52,1],eagles:[.48,0],
   coronation:[.66,1],returnvalley:[.33,-1],scouring:[.4,0],havens:[.43,-1],home:[.4,0]
 };
 return {sky,vista(s){
  const i=index(s+34),ch=stops[i],span=(stops[i+1]?.s??length)-ch.s,[u,side]=focus[ch.key]??[.5,0];
  const d=ch.s+span*u-s,weight=clamp((d+28)/38)*clamp((125-d)/55);
  return {pan:side*weight,mine:ch.realm==='mine',bridge:ch.key==='ferry'||ch.key==='ford'||ch.key==='argonath'};
 },update(time,q,home){
  for(const actor of actors)if(Math.abs(actor.s-q.s)<355||!openRoad&&Math.abs(Math.abs(actor.s-q.s)-length)<355)actor.update(home?time:q.railTime||time,q.s)
 }};
}
