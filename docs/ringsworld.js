import {ringsChapters} from './rings.js';
import {along,frame,length,openRoad} from './track.js';
import {PI,TAU,ball,batch,box,clamp,cyl,group,rod} from './render.js';
import {ribbonBatch,seeded} from './ribbons.js';
import {sign} from './roadsigns.js';
import {buildChapter,sealScene} from './ringsscenes.js';
import {DIST,terrainHeight,terrainColour} from './ringsterrain.js';
import {questPassage} from './ringsquest.js';
import {questSetPieces,buildQuestMarks} from './ringssetpieces.js';
import {newQuest,advanceQuest} from './ringsmarks.js';
import {sceneGrade,theatreChallenges,newTheatre,advanceTheatre,theatreCues,advanceTheatreCues} from './ringscinema.js';
import {theatreScene} from './ringstheatre.js';
import {theatreTerrain} from './ringsterrainmesh.js';

// Distinct biome layers and road surfaces. Flat woodland is intentionally not
// used as filler: each chapter has a unique model group and near-road dressing.
const pal={
 shire:[0x8da94c,0x6d923d,0xc4a477,[[46,115,193],[111,181,221],[235,237,196]],0xcbb58c],
 river:[0x789b65,0x648b78,0x9a927b,[[50,126,182],[117,193,218],[219,231,201]],0xc3bca3],
 forest:[0x3e5c36,0x2e4734,0x756746,[[29,56,68],[58,92,83],[111,137,103]],0x89816a],
 barrow:[0x879078,0x687365,0xa89d88,[[64,88,116],[125,158,171],[213,220,201]],0xb9b3a0],
 bree:[0x8d9256,0x6b794e,0x998d7c,[[52,107,165],[126,176,207],[226,207,176]],0xc7baa3],
 elven:[0x76a28a,0x567f77,0xc5b8a1,[[55,115,182],[137,194,213],[235,228,191]],0xe1d2b6],
 snow:[0xd2dedf,0x8198ab,0xb8c7c9,[[72,101,139],[137,162,185],[224,235,242]],0xe0e9e9],
 mine:[0x44424e,0x363441,0x77717b,[[23,26,41],[41,42,58],[76,70,80]],0x817b84],
 goldwood:[0x889153,0x778044,0xa89a63,[[71,104,146],[172,166,116],[245,215,144]],0xbca26b],
 plains:[0xa7a654,0x868847,0xb9a77f,[[51,113,179],[155,190,213],[238,210,161]],0xcbbc90],
 battle:[0x857d5f,0x77756d,0x9f9282,[[64,98,148],[153,171,188],[241,207,157]],0xc1b29d],
 marsh:[0x536b5c,0x3f5752,0x727b6d,[[35,54,67],[73,98,100],[145,161,149]],0x8b9b8b],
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
 for(let i=0;i<stops.length;i++){
  const ch=stops[i];ch.before=stops[i-1]??null;ch.after=stops[i+1]??null;ch.end=ch.after?.s??length;
 }
 const index=s=>Math.max(0,stops.findLastIndex(p=>p.s<=s));
 const realm=s=>stops[index(s)].realm;
 const sky=s=>{
  const i=index(s+34),here=stops[i],prev=stops[Math.max(0,i-1)],u=clamp((s-here.s+34)/68),
   from=sceneGrade(prev,pal[prev.realm][3],1),to=sceneGrade(here,pal[here.realm][3],clamp((s-here.s)/(here.end-here.s)));
  const dark=from.dark*(1-u)+to.dark*u;
  return {tour:true,sky:to.sky.map((c,k)=>c.map((n,j)=>from.sky[k][j]*(1-u)+n*u)),night:dark*.8,cinemaLighting:dark}

 };
 const start=openRoad?-34:0,end=length+(openRoad?56:0),count=Math.ceil((end-start)/3.9);
 let a=frame(start),previous=start,ribbon;
 const at=s=>stops[index(s)];
 theatreTerrain(root,stops,pal);
 // Follow real road heights on either end of each face.  Connect every
 // cross-section, even when a pass turns into a ravine or a city street.
 for(let i=0;i<count;i++){
  if(i%30===0)ribbon=ribbonBatch(root,690);
  const s=start+(end-start)*(i+1)/count,b=frame(s),band=ribbon.between(a,b),ch=at(s),before=at(previous),kind=ch.realm;
  const [land,hill,road,,edge]=pal[kind];
  const dusty=mix(road,edge,.07+.04*Math.sin(i*.87));
  // No modern lane markings: a weathered stone/dirt quest trail.
  band(-7.28,-5.35,0,0,mix(dusty,land,.26),.02);
  band(-5.35,5.35,0,0,dusty,.045);
  band(5.35,7.28,0,0,mix(dusty,land,.26),.02);
  if(['mine','city','bree','elven','battle'].includes(kind)){
   // Chipped, individually shaded stone setts set into the road. Each
   // row has a staggered mortar seam instead of identical racing stripes.
   const step=1.67,shift=(i%2)*.55;
   for(let j=-5;j<=4;j++){
    const x=Math.max(-7.20,j*step+shift),xx=Math.min(7.20,(j+1)*step+shift-.052);
    if(x>=xx)continue;
    const n=Math.sin(i*12.9+j*4.2)*.5+.5;
    band(x,xx,.012,.012,mix(dusty,edge,.10+.24*n),.031);
   }
   const f=frame(previous+.085);ribbon.face(a.at(-7.2,.015),a.at(7.2,.015),f.at(7.2,.015),f.at(-7.2,.015),mix(road,0x58534e,.22),.013);
  }else{
   // Worn wheel ruts and broken leaf/snow/ash patches along the trail.
   for(const k of [-1,1]){
    const wave=.14*Math.sin(i*.92+k),x=k*(2.35+wave),xx=k*(2.70+wave);
    band(x,xx,.007,.007,mix(dusty,0x746452,.15),.02);
    if((i+k)%3===0){
     const l=k*(5.35+.45*Math.sin(i*.71)),h=k*(6.50+.50*Math.sin(i*1.2));
     band(l,h,.009,.009,mix(dusty,land,.36+.10*Math.sin(i*.3)),.016)
    }
   }
  }
  for(const k of [-1,1]){
   for(let j=0;j<3;j++){
    const x=k*DIST[j],xx=k*DIST[j+1];
    const ca=terrainHeight(before,previous,x),cb=terrainHeight(before,previous,xx),
          da=terrainHeight(ch,s,x),db=terrainHeight(ch,s,xx);
    const colour=j===0?mix(edge,land,.36):terrainColour(ch,s,(x+xx)*.5,land,hill);
    ribbon.face(a.at(x,ca),a.at(xx,cb),b.at(xx,db),b.at(x,da),colour,.009);
   }
   // Water is contiguous alongside the usable trail. The shallow crossings
   // and bridge structures are overlaid by questPassage().
   const u=(s-ch.s)/Math.max(1,ch.end-ch.s);
   const river=kind==='river'&&(ch.key==='havens'?k<0:u>.12&&u<.84);
   const swamp=kind==='marsh';
   if(river||swamp){
    const h=swamp?-.65:-1.45,c=swamp?0x49665e:0x559fb0;
    ribbon.face(a.at(k*10.0,h),a.at(k*22,h),b.at(k*22,h),b.at(k*10.0,h),c,.05);
    for(let j=0;j<1;j++)if((i+j)%5===0){
     const x=k*(13+j*9.5+Math.sin(i*.27)*3);
     ribbon.face(a.at(x,h+.035),a.at(x+k*2.4,h+.035),b.at(x+k*2.4,h+.035),b.at(x,h+.035),swamp?0x7c9c87:0xa8d4d7,-1)
    }
   }
   if(kind==='doom'||ch.key==='balrog'){
    const h=ch.key==='balrog'?-2.0:-1.6;
    ribbon.face(a.at(k*10.1,h),a.at(k*15.8,h-.15),b.at(k*15.8,h-.15),b.at(k*10.1,h),i%5?0xff6731:0xffaf49,-1)
   }
  }
  previous=s;a=b;if(i%30===29||i===count-1)ribbon.finish()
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
     if(ch.key!=='hobbiton'){const hh=terrainHeight(ch,s,k*63);ball(g,0x779a46,k*63,hh-3,0,21+r()*8,8+r()*6,19+r()*9,.01,10);}
    }
   }else if(kind==='forest'||kind==='goldwood'){
    // Full canopy and fern understory supplied by questPassage.
    if(Math.floor(s/24)%4===0)blooms(g,k*9.1,z,r)
   }else if(kind==='marsh'){
    for(let j=0;j<8;j++){
     const xx=x+(r()-.5)*5,zz=z+r()*4,h=.7+r()*1.1;rod(g,0x7e8851,[xx,0,zz],[xx+.1,h,zz],.057,.01,6);
     cyl(g,0x8a7950,xx+.1,h,zz,.08,.28,.07,6)
    }
   }else if(kind==='snow'){
    ball(g,0xdde5e4,k*9.8,.19,z,1.4,.36,2.9,.01,8)
   }else if(kind==='mine'){
    boulder(g,k*12.3,z,1.4+r()*2.5,0x827889,.8+r()*1.2);
   }else if(kind==='ash'||kind==='doom'){
    boulder(g,k*11.8,z,1.4+r()*2.2,0x72515a,1.2);
    if(r()>.44)cyl(g,0xff9c42,k*10.2,.64,z,.30,1.14,.015,6,-1)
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
 // The chapter models retain the named literary events and figures.
 // Quest passages add continuous, drive-through architecture and landscape.
 for(const [i,ch] of stops.entries()){
  if(ch.key!=='hobbiton')entry(root,ch);
  buildChapter(root,ch,stops[i+1]?.s??length,actors);
  questPassage(root,ch,stops[i+1]?.s??length,actors);
  questSetPieces(root,ch,stops[i+1]?.s??length,actors);
  theatreScene(root,ch,stops[i+1]?.s??length,actors,id)
 }
 if(openRoad){
  const g=along(root,length+14);sign(group(g,0,8.0,.2),'MOUNT DOOM / FINISH',12.5,1.5,0x633339);
  for(const k of [-1,1])box(g,0x60505a,k*9.0,4.2,0,.8,8.5,.8);
  for(let i=0;i<28;i++)for(let j=0;j<3;j++)box(g,(i+j)%2?0xeff2df:0x312b35,(i-13.5)*.50,.024,(j-1)*.53,.51,.02,.54,0,-1);
  sealScene(g,380)
 }
 const marks=buildQuestMarks(root,id),targets=marks.map(v=>v.m),encounters=theatreChallenges(id),cues=theatreCues(id);
 const focus={
   hobbiton:[.35,0],ferry:[.36,0],oldforest:[.39,-1],bombadil:[.17,1],barrows:[.35,0],
   bree:[.34,1],weathertop:[.52,1],trolls:[.40,0],ford:[.35,0],rivendell:[.33,-1],
   caradhras:[.38,0],westgate:[.36,-1],moria:[.42,0],balrog:[.49,1],
   lorien:[.48,-1],argonath:[.44,0],amonhen:[.55,1],emyn:[.4,0],fangorn:[.45,0],
   edoras:[.60,1],helmsdeep:[.34,0],isengard:[.35,-1],marsh:[.45,0],blackgate:[.40,0],
   ithilien:[.40,-1],dead:[.25,0],minas:[.66,1],osgiliath:[.45,0],pelennor:[.5,0],
   morgul:[.50,0],shelob:[.53,1],baraddur:[.66,1],doom:[.52,1],eagles:[.48,0],
   coronation:[.66,1],returnvalley:[.33,-1],scouring:[.4,0],havens:[.43,-1],home:[.4,0]
 };
 return {sky,vista(s){
  const i=index(s+34),ch=stops[i],span=(stops[i+1]?.s??length)-ch.s,[u,side]=focus[ch.key]??[.5,0];
  const d=ch.s+span*u-s,weight=clamp((d+28)/38)*clamp((125-d)/55);
  const hero=['hobbiton','helmsdeep','isengard','pelennor','minas','doom'].includes(ch.key)?clamp((s-ch.s+8)/32)*clamp((ch.end-s)/35):0;
  const enclosed=['oldforest','fangorn','lorien','moria','balrog','dead','shelob','doom','ithilien','bree','minas','helmsdeep','westgate','hobbiton','home','barrows','trolls','edoras','blackgate','morgul','coronation'].includes(ch.key);
  return {hero,pan:side*weight*(enclosed?.40:1),mine:ch.realm==='mine'||ch.key==='shelob'||ch.key==='doom',enclosed,bridge:ch.key==='ferry'||ch.key==='ford'||ch.key==='argonath'||ch.key==='rivendell',mountain:ch.key==='caradhras'||ch.key==='weathertop'||ch.key==='doom'};
 },update(time,q,home,cockpit,active,fx,run){
  const state=run?(run.ringsQuest??=newQuest()):null;
  if(active&&state&&advanceQuest(state,targets,q,length,!openRoad,time))fx?.('save',0,.6);
  if(active&&run){const story=run.ringsTheatre??=newTheatre();if(advanceTheatre(story,encounters,q,length,!openRoad,time))fx?.('save',0,.45);advanceTheatreCues(story,cues,q,length,!openRoad,fx)}
  for(const {m,base,token} of marks){
   const collected=state?.collected.has(m.id);
   base.visible=!home&&!!run&&!collected;
   if(base.visible){token.position.y=1.68+.28*Math.sin(time*2.5+m.id);token.rotation.y=time*1.8+m.id*.75}
  }
  for(const actor of actors)if(Math.abs(actor.s-q.s)<355||!openRoad&&Math.abs(Math.abs(actor.s-q.s)-length)<355)actor.update(home?time:q.railTime||time,q.s)
 }};
}
