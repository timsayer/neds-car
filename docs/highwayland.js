// Long views on the Eyre Highway and individually styled street fronts on 66.
// Shared meshes keep the memory cost independent of how long the drive is.
import {group,box,cyl,batch,PI,shade,clamp} from './render.js';
import {stamp,seeded} from './ribbons.js';
import {length} from './track.js';
const cache=new Map(),both=[-1,1],cream=0xffedc2,iron=0x323741,teal=0x007f86;
function instance(key,build){
 if(!cache.has(key)){
  const g=group(null);build(g);cache.set(key,batch(g))
 }
 return cache.get(key)
}
function frontage(style,key){
 return instance(style+key,p=>{
  const deco=style==='deco',pueblo=style==='adobe',west=style==='california',brick=style==='brick';
  const c=(deco?[0xe9cfa2,0xe6e0d4,0x396f7e,0xeac491]:pueblo?[0xd48c62,0xedb682,0xe2a682,0xc88b6e]:
   west?[0xffefd1,0xadd6cf,0xffc3a7,0xeadba9]:brick?[0x994431,0x923a32,0xaf6643,0xcd9164]:[0x735044,0xb37a51,0x78564a,0xbc8e58])[key];
  const detail=[0x0a777b,0xc74831,0x374464,0x1b6b4c][key];
  const floors=deco?3+key:pueblo||west?1+key%2:brick?2+key%2:3+key;
  const w=pueblo?19:17,h=1.4+floors*3.46;
  box(p,c,0,(h-8)/2,0,w,h+8,10);
  box(p,pueblo?c:cream,0,h-.5,0,w+.3,.41,10.42);
  for(let i of both){
   box(p,iron,4.8*i,1.65,5.1,5.85,3.36,.22);
   box(p,0x557a8a,4.8*i,1.8,5.24,5.47,2.53,.13);
   box(p,cream,4.8*i,1.84,5.33,.13,2.58,.08)
  }
  box(p,pueblo?teal:iron,0,1.53,5.12,2.6,3.42,.29);
  box(p,0xa4dcef,0,2,5.28,2,1.9,.07);
  for(let i=-2;i<=2;i++){
   const x=i*3.28;
   if(floors>1){
    box(p,iron,x,3.6+(h-4)/2,5.11,2.04,h-4.5,.25);
    for(let j=1;j<floors;j++){
     box(p,j===1&&key===0?0xfec454:0x80b5c3,x,2.05+j*3.46,5.28,1.74,1.96,.1);
     box(p,cream,x,1.03+j*3.46,5.4,2.28,.21,.32)
    }
   }
   if(deco){
    const top=h+2.6-Math.abs(i)*1.22;
    box(p,0xffd274,x,top/2,5.48,.32,top,.34);
    box(p,c,x,top-.95,3.6,3.26,2.17,3.4);
    box(p,teal,x,top,4.6,3.3,.25,1.58)
   }
   if(pueblo)for(const a of [-.83,.83])
    cyl(p,0x6f442f,x+a,h-.99,5.35,.18,1.12,.18,7).rotation.x=PI/2
  }
  if(pueblo||west){
   box(p,0x743d2e,0,3.33,6.16,w+1,.26,2.72);
   for(let j=-2;j<=2;j++)box(p,pueblo?0x8e4c36:cream,j*4.12,1.46,7.2,.42,3.92,.42);
   if(west)for(let k of both)box(p,0xc85c38,0,h+.5,k*2.64,18,.64,6.02).rotation.x=k*.3
  }else if(!deco){
   for(let i=-6;i<=6;i++)box(p,i%2?detail:cream,i*1.24,3.48,6.05,1.25,.24,2.18).rotation.x=.31;
   if(brick)for(let i=-5;i<=5;i++)box(p,cream,i*1.43,h-1.03,5.13,.56,.69,.46)
  }else{
   box(p,teal,0,3.71,6.1,w+.13,.43,2.4);
   box(p,0xffbf55,0,3.76,7.28,w+.1,.12,.11,0,-1)
  }
  shade(p,0,.11,5,9,4,.4)
 })
}
const towns={
 Chicago:'loop', 'St Louis':'brick', Joplin:'brick', Tulsa:'deco','Oklahoma City':'brick','Los Angeles':'california',
 Albuquerque:'adobe', Gallup:'adobe', Tucumcari:'adobe', Needles:'california',Barstow:'california',
 Springfield:'brick',Pontiac:'brick',Galena:'brick',Winslow:'brick'
};
export function highwayTown(root,stop,s,r,free,clear,f,n,scatterOne){
 const name=stop.name,style=towns[name],d=Math.abs(stop.s-s);
 if(!style||stop.biome!=='city'&&d>176)return false;
 for(const side of both){
  // Keep the tall buildings confined to actual downtown clusters.
  if(n%4===0&&name==='Chicago')scatterOne('tower',side*(60+r()*25),.94+r()*.28,400,-4,f.yaw);
  else if(n%6===0&&['Los Angeles','Oklahoma City','Tulsa','St Louis'].includes(name)&&side>0)
   scatterOne('tower',side*(80+r()*38),.52+r()*.4,360,-5,f.yaw);
  if(d>46&&d<124&&n%3===0&&style!=='adobe'&&name!=='St Louis'){
   const sidewalk=f.at(side*(32+r()*8),-.47);
   if(clear(sidewalk,23))stamp(root,frontage(style,Math.floor(r()*4)),sidewalk,f.yaw-side*PI/2,.9+r()*.08,279)
  }
  const k=Math.floor(r()*4);
  if(n%2===0&&free&&d>98){
   const pos=f.at(side*24,-.34);
   if(clear(pos,18))stamp(root,frontage(style,k),pos,f.yaw-side*PI/2,.92+r()*.13,281)
  }
  if(!free)continue;
  if(n%3===0)scatterOne('lamp',side*10,1,172,0,f.yaw+(side===1?PI:0));
  else if(style!=='adobe'&&n%3===1)scatterOne(style==='california'?'palm':'tree',side*14,.65+r()*.3,200);
  else if(style==='adobe')scatterOne('scrub',side*11,.76,156)
 }
 return true
}
function saltbush(n){
 return instance('salt'+n,g=>{
  const r=seeded(6600+n);
  for(let i=0;i<10;i++){
   const x=r()*7-3.5,z=r()*6-3,h=.25+r()*.51,w=.48+r()*.77;
   const c=[0x73815f,0x99ac82,0x6d855e,0xadb279,0x8b9358][Math.floor(r()*5)];
   cyl(g,c,x,h*.2,z,w,h*1.24,w*.66,6,.001);
   cyl(g,0x796546,x,-.22,z,w*.67,.49,w,6)
  }
 })
}
export function dryPlain(root,stop,s,r,free,clear,f,n,scatterOne,sea){
 const u=s/length;
 for(const k of both){
  if(sea(17,stop,k,s))continue;
  const woods=u>.792||u<.169||u>.47&&u<.65;
  if(!free)continue;
  if(u>.41&&u<.48&&n%6===0)scatterOne('dune',k*103,.63,360,3,0,true);
  if(k===1&&n%5===0&&u<.193)scatterOne('pole',13,1,178,0,f.yaw);
  if(woods&&r()<(u>.8?.81:.43))scatterOne('gum',k*(17+11*r()),.52+r()*.64,261,-.64);
  if(u>.87&&n%7===0)scatterOne('hill',k*144,.75,415,-4,0,true);
  const pos=f.at(k*(14+13*r()),-.12);
  if(clear(pos,10))stamp(root,saltbush(n%4),pos,r()*PI,.53+r()*.54,194);
  if(n%2===0)scatterOne('grass',k*(9.6+4*r()),.65+r()*.5,109);
  if(u>.2&&u<.77&&n%2!==0){
   const mid=f.at(k*(33+r()*18),-.34);
   if(clear(mid,20))stamp(root,saltbush((n+2)%4),mid,r()*PI,1.55,265)
  }
 }
}
// Limestone shelves and white water on the south-facing Great Australian Bight.
// The viewpoint and whale models sit on a shallower ledge at the stop itself.
export function bight(m,a,b,s,stop,i){
 function coast(f,d){
  const h=2.61+15*clamp((Math.abs(d-stop.s)-66)/73);
  const x=12+.75*Math.sin(.066*d);
  return [[8.35,-.04],[x,-.3],[x+.4,-.23*h],[x+.6,-.42*h],[x+.7,-.71*h],
   [x+1.1,-h-.12],[x+6,-h],[72,-h],[195,-h-4],[x+1.1,-h+.10],[x+2.72+Math.sin(.25*d),-h+.09]]
   .map(([w,y])=>f.at(-w,y))
 }
 const left=coast(a,s-2),right=coast(b,s+2);
 const colours=[0xc29b66,0xf9ddab,0xb88c5c,0xebcc97,0x8d7555,0x82ddd8,0x268ea8,0x1268a2];
 const span=(j,c,spec=-1)=>m.face(left[j],left[j+1],right[j+1],right[j],c,spec);
 colours.forEach((c,j)=>span(j,c,j>=5?-1.42:-.95));
 if(i%4)span(9,0xe3f6ef)
}
