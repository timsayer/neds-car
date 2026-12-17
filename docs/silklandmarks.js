// Original low-poly landmarks on the eastbound road. Large silhouettes
// carry the view at speed, then recessed portals and tilework take over.
import {group,box,ball,cyl,rod,quad,faces,PI,TAU} from './render.js';
import {seeded} from './ribbons.js';
const {cos,sin,abs}=Math,both=[-1,1];
const blue=0x2153a1,lagoon=0x0b9397,turquoise=0x00c6c7,gold=0xffbc3d,cream=0xffe9b6,brick=0xb05133,walnut=0x67342c,
 clay=0xca834d,sand=0xe9b86e,wood=0x683427,charcoal=0x2a2733,navy=0x133456,ochre=0xd59551,green=0x408339,red=0xcd2e20;
const stick=(g,c,a,b,r)=>rod(g,c,a,b,r,.02,6);
const disc=(g,c,x,y,z,r)=>cyl(g,c,x,y,z,r,.09,r,10).rotation.x=PI/2;
function plinth(g,w,d,c=ochre){
 box(g,c,0,-2.8,0,w,5.79,d);
 box(g,cream,0,.13,0,w+.18,.24,d+.26)
}
function arch(g,x,y,z,w,h,c=navy){
 const top=h-w*1.22;
 for(const k of both){
  const p=[[x,y,z],[x+k*w,y,z],[x+k*w,y+top,z],[x+k*w*.92,y+top+w*.39,z],
   [x+k*w*.58,y+top+w*.89,z],[x,y+h,z]];
  faces(g,c,p,[0,1,2,0,2,3,0,3,4,0,4,5])
 }
}
function rosette(g,c,x,y,z,r){
 const pts=[[x,y,z]],idx=[];
 for(let n=0;n<16;n++){
  const t=n*PI/8,d=n%2?r*.57:r;
  pts.push([x+cos(t)*d,y+sin(t)*d,z]);
  idx.push(0,n+1,(n+1)%16+1)
 }
 faces(g,c,pts,idx)
}
// The paired brick towers at Erzurum rise from the portal, both with
// fluted bodies and broad plain tops. Sher-Dor has a wider mosaic frontage.
export function madrasa(g,kind){
 const twins=kind==='erzurum',yellow=kind==='kashgar',reg=kind==='sherdor';
 const tint=twins?0xbb896a:yellow?0xe7ad46:0x2066a6,trim=twins?0xe4bf96:yellow?0xffdd7f:turquoise;
 plinth(g,27,14);
 box(g,twins?0xb89177:yellow?0xf7bf62:0xb77443,0,4.41,-1,25,8.8,10.6);
 const h=yellow?12:twins?11.8:17;
 box(g,tint,0,h/2,3.35,12.92,h,5.25);
 box(g,trim,0,h*.51,6.05,11.72,h-.77,.18);
 box(g,twins?0x986344:yellow?0xd88a38:blue,0,h*.49,6.18,10.92,h-1.44,.21);
 arch(g,0,.18,6.32,4.87,h-1.5,cream);
 arch(g,0,.17,6.39,4.61,h-1.81,twins?walnut:navy);
 arch(g,0,.13,6.49,2.48,h*.54,charcoal);
 box(g,walnut,0,2.32,6.54,3.67,4.42,.18);
 for(let j=-2;j<=2;j++)box(g,ochre,j*.73,2.35,6.64,.11,4.32,.07);
 box(g,cream,0,h,3.46,13.35,.28,5.57);
 for(const side of both){
  for(let j=0;j<9;j++){
   const y=.94+j*(h-1.75)/8;
   rosette(g,j%2?cream:gold,side*6.02,y,6.33,.45)
  }
  for(let j=0;j<3;j++){
   const x=side*(7.57+j*1.82);
   for(let l=0;l<2;l++){
    const y=.21+l*4.1;
    box(g,tint,x,y+1.96,4.31,1.74,4.11,.18);
    arch(g,x,y,4.43,.79,3.69,cream);
    arch(g,x,y,4.51,.64,3.47,navy);
    rosette(g,trim,x,y+2.06,4.62,.46)
   }
  }
  if(twins){
   const x=side*5.29;
   box(g,brick,x,12.85,4.69,3.35,2.79,3.49);
   cyl(g,brick,x,18.36,4.65,1.43,9,1.29,14);
   for(let j=0;j<12;j++){
    const a=PI*j/6;
    cyl(g,0xd78553,x+1.23*cos(a),18.12,4.65+1.23*sin(a),.31,8.36,.27,6)
   }
   for(const y of [13.5,14.16,21.72,22.64])cyl(g,lagoon,x,y,4.66,1.59,.31,1.59,16)
  }else{
   const x=side*(yellow?7.6:12.42);
   const y=yellow?15.6:18.53;
   cyl(g,trim,x,y*.49,4.79,1.22,y,.81,14);
   for(let j=0;j<8;j++)cyl(g,j%2?tint:gold,x,.67+j*y/8,4.79,1.3-j*.049,.61,1.26-j*.049,12);
   cyl(g,trim,x,y-.13,4.79,1.09,1.11,1.63,12);
   cyl(g,tint,x,y+1.32,4.79,1.23,1.97,1.23,12);
   ball(g,yellow?0xa67151:trim,x,y+2.23,4.79,1.36,1.53,1.36,0,10);
   cyl(g,gold,x,y+3.8,4.79,.16,1.72,.05,6);
   if(yellow)continue;
   const p=group(g,side*8.15,0,-.75);
   cyl(p,tint,0,10,0,3.84,4.96,3.84,16);
   for(let j=0;j<3;j++)cyl(p,j===1?trim:gold,0,9.56+j*.9,0,3.92,.48,3.92,16);
   if(reg||side===1){
    ball(p,lagoon,0,13.34,0,4.11,4.75,4.11,.02,16);
    for(let j=0;j<21;j++){
     const q=group(p);q.rotation.y=j*TAU/21;
     ball(q,j%2?turquoise:0x109cab,0,13.2,2.54,.62,4.68,1.79,.09,7).rotation.x=-.36
    }
    cyl(p,gold,0,18.15,0,.17,2.87,.04,6)
   }
   for(let j=0;j<4;j++)rosette(g,cream,side*(1.32+j),h-1.34,6.37,.45);
   if(reg){
    disc(g,gold,side*3.84,h-2.88,6.42,.89);
    rosette(g,0xd9782e,side*3.84,h-2.88,6.47,1.41);
    disc(g,cream,side*3.84,h-2.88,6.52,.48)
   }
  }
 }
}
// The masonry dome at Merv is carried by a square tower and a second
// storey of open arches. The long fluted walls belong to a separate ruin.
export function sanjar(g){
 plinth(g,20,20);
 box(g,0xd29060,0,7.74,0,18,15.38,18);
 for(let i=0;i<4;i++){
  const p=group(g);p.rotation.y=i*PI/2;
  for(let j=-1;j<=1;j++){
   box(p,0xb46e40,j*5.84,5.65,9.11,5.24,10.6,.24);
   arch(p,j*5.84,.17,9.3,2.18,10,j?0xcc855b:walnut)
  }
  for(let j=-3;j<=3;j++){
   arch(p,j*2.53,11.41,9.12,.96,3.38,0x512e2d);
   box(p,0xe4ae70,j*2.53+1.24,13.17,9.26,.47,4.04,.37)
  }
  for(let j=-8;j<=8;j++)box(p,0xebbe89,j,10.91,9.33,.46,.39,.37)
 }
 box(g,sand,0,15.68,0,18.85,.63,18.85);
 cyl(g,0xb5835a,0,16.38,0,8.91,1.29,8.13,20);
 ball(g,0xdbb288,0,16.71,0,8.14,7.63,8.14,.03,24);
 cyl(g,0x775847,0,24.2,0,.48,.64,.16,8)
}
export function chimneys(g){
 const r=seeded(350);
 for(let j=0;j<8;j++){
  const z=j%2?-2.72:1.54,x=(j-3.5)*3.72,h=7+r()*14,w=2.26+r()*2.31;
  const p=group(g,x,0,z);
  const c=j%2?0xeab881:0xfad698;
  p.rotation.z=(r()-.5)*.16;
  cyl(p,0xb97c62,0,h*.03,0,w*1.19,h*.74,w*.72,9);
  cyl(p,c,0,h*.55,0,w*.75,h*.33,w*.43,9);
  cyl(p,0xb76f49,0,h*.74,0,w*.45,h*.16,w*.43,9);
  cyl(p,c,0,h*.85,0,w*.45,h*.16,w*.36,9);
  cyl(p,j%3?0x935240:0x815042,.25,h*.96,0,w*.64,h*.24,.32,8);
  for(let i=0;i<6;i++){
   const p1=group(p);p1.rotation.y=i*PI/3;
   quad(p1,c,[0,-.4,1.17*w],[.55,2,1.09*w],[.23,.62*h,.62*w],[-.32,.39*h,.77*w])
  }
  if(j%2===0){
   arch(p,0,1.18,w*.98,.71,2.14,walnut);
   arch(p,.28,h*.43,w*.78,.47,1.21,walnut)
  }
 }
}
export function hearth(g){
 plinth(g,14,9);
 const c=0xc79058;
 box(g,c,0,3.12,0,13.9,6.22,8);
 for(let j=-5;j<=5;j++)for(let l=1;l<=4;l++){
  const n=j*1.15+(l%2)*.43;
  box(g,wood,n,l*1.19+.38,4.02,.73,.79,.12)
 }
 for(let k of both)for(let j=-2;j<=2;j++)for(let l=1;l<=4;l++){
  box(g,walnut,6.95*k,l*1.19+.38,j*1.31+(l%2)*.4,.12,.78,.71)
 }
 for(let j=-7;j<=7;j++)cyl(g,wood,j*.87,6.09,0,.11,9,.11,5).rotation.x=PI/2;
 box(g,sand,0,6.38,0,14.42,.35,8.52)
}
// A line of brilliantly dyed atlas silk with geometric ikat motifs.
export function silkRack(g){
 for(const k of both){
  cyl(g,wood,k*5.8,2.46,0,.16,5.52,.13,6);
  cyl(g,gold,k*5.8,5.3,0,.26,.43,.19,6)
 }
 box(g,wood,0,5.11,0,12.52,.22,.25)
}
export function atlasSilk(g){
 const v=[[red,cream,lagoon],[blue,gold,cream],[0xca3374,0xffbe76,0x583569],[lagoon,cream,red],[gold,red,cream],[0x416339,cream,lagoon]];
 for(let i=0;i<6;i++){
  const x=(i-2.5)*1.84,col=v[i];
  const z=x=>.16*sin(x*3);
  for(let j=0;j<6;j++){
   const l=x-.85+j*.28,u=l+.28;
   const pt=(a,y)=>[a,-y+abs(a-x)*.33,z(a)+.14*y];
   for(let n=0;n<4;n++){
    const t=n*1.04;
    quad(g,col[n%3],pt(l,t),pt(u,t),pt(u,t+.61),pt(l,t+.61));
    quad(g,col[1],pt(l,t+.61),pt(u,t+.61),pt(u,t+1.04),pt(l,t+1.04))
   }
  }
 }
}
// Small tea houses, food carts and vendors against the receding arcades.
export function stall(g,c){
 box(g,wood,0,.7,0,4.82,1.52,2.12);
 box(g,c,0,.67,1.03,4.95,1.36,.14);
 for(let v of both)box(g,wood,v*2.28,2.13,0,.16,4.22,.19);
 for(let i=-3;i<=3;i++){
  box(g,i%2?c:cream,i*.81,4.05,0,.816,.16,3.67).rotation.x=.18;
  box(g,i%2?c:cream,i*.81,3.45,1.8,.815,.63,.15)
 }
 for(let j=-2;j<=2;j++){
  const tint=[0xd53e14,0xff961a,0xfcbd28,0x993930,0x82a747][j+2];
  cyl(g,sand,j*.9,1.65,.46,.31,.37,.49,7);
  cyl(g,tint,j*.9,2,.46,.49,.52,.07,7);
  rosette(g,cream,j*.9,.72,1.12,.37)
 }
 box(g,blue,.83,1.62,-1.42,1.05,1.48,.71);
 ball(g,ochre,.83,2.75,-1.42,.47,.56,.47,.01,8);
 cyl(g,cream,.83,3.16,-1.42,.54,.33,.41,8)
}
// Narrow bay windows cut into the Kizil cliff. The nine folded eaves at
// Mogao and timber galleries at Maijishan have their own separate profiles.
function eaves(g,x,y,z,w,d,roof){
 const p=group(g,x,y,z);p.scale.set(w,1,d);
 const near=[-1,-.7,-.36,0,.36,.7,1];
 for(let k of both){
  function v(u,b){
   const a=.73+.27*b;
   return [u*a,(1-b)*1.78+.87*(u**4),a*k]
  }
  for(let i=0;i<6;i++){
   const a=near[i],b=near[i+1];
   quad(p,roof,v(a,0),v(b,0),v(b,1),v(a,1));
   const fold=([x,y,z])=>[x,y-.25,z];
   quad(p,0xcfa65d,v(a,1),v(b,1),fold(v(b,1)),fold(v(a,1)));
   const side=([x,y,z])=>[z,y,x];
   quad(p,roof-0x101009,side(v(a,0)),side(v(b,0)),side(v(b,1)),side(v(a,1)));
   quad(p,0xb8864a,side(v(a,1)),side(v(b,1)),side(fold(v(b,1))),side(fold(v(a,1))))
  }
 }
 box(p,roof,0,1.46,0,1.5,.71,1.5)
}
function grottoFigure(g,x,y,z,k){
 const p=group(g,x,y,z);p.scale.setScalar(k);
 const c=0xf1c19b;
 ball(p,0x954b33,0,7,-.79,4.5,8.1,1.7,.01,11);
 cyl(p,0xca693f,0,4.61,0,2.83,8.66,1.98,12);
 ball(p,0xa34b32,0,8.31,0,2.54,1.39,2.12,.01,10);
 for(const k of both){
  stick(p,0xdf835f,[k*1.7,8.5,0],[k*2.52,5.71,1.33],.8);
  stick(p,c,[k*2.57,5.78,1.32],[k*1.18,6.3+1.66*(k===1),2.15],.48);
  ball(p,c,k*1.38,10,1,.31,1.43,.41,.02,6)
 }
 ball(p,c,0,10.78,.99,1.69,2.31,1.46,.02,12);
 ball(p,0x3b3a3a,0,12.14,.68,1.78,1.26,1.53,.01,10);
 ball(p,0x38333b,0,13.2,.71,.74,.86,.71,.01,8);
 for(const k of both)box(p,0x6d412f,k*.62,10.84,2.3,.67,.14,.16).rotation.z=.11*k;
 box(p,0xd69475,0,10.42,2.41,.33,.63,.34);
 box(p,0x793d31,0,9.84,2.37,.74,.133,.14)
}
export function grotto(g,kind){
 const maiji=kind==='maiji',mogao=kind==='mogao',r=seeded(127);
 const h=maiji?54:mogao?43:26;
 for(let j=-5;j<=5;j++){
  const height=h*(1-.014*j*j)+r()*2;
  const tint=maiji?0xa56d56:mogao?0xc79064:0xbe5543;
  const p=group(g,4*j,0,-4.21);
  for(let i=0;i<5;i++){
   const y=height*(i+.5)/5,w=10.36-5.11*(i/5)**2;
   box(p,tint-(j%2?0x0c0708:0)-(i%2?0x0a0a0a:0),0,y-1,-.3,5.18,height/5+2.42,w+.19*r());
   for(let k of both){
    const a=group(p,k*1.11,y-1.22,w/2);
    if(!maiji&&(!mogao||abs(j)>=2)||maiji&&(abs(j)>=3||i>=3)){
     box(a,walnut,0,0,-.18,1.59,2.65,.22);
     box(a,charcoal,0,-.11,.015,1.09,2.17,.2);
     if(maiji)box(a,0x40524d,0,1.6,.16,2,.4,1.37)
    }
   }
  }
  if(maiji)for(let i=0;i<4;i++)ball(p,i%2?0x3e5a38:0x597548,0,height-1,-3+i*2,2.83,1.5+r()*2,3,.01,6)
 }
 if(mogao){
  for(let j=0;j<9;j++){
   const w=9-j*.54,y=3.91*j,h=j===8?6:4;
   box(g,brick,0,y+h*.5,3.74,w*1.53,h,6.57);
   for(let v=-2;v<=2;v++){
    const x=v*w*.306;
    box(g,charcoal,x,y+h*.53,7.05,w*.226,2.34,.13);
    box(g,0xc7462f,x,y+h*.53,7.19,.15,2.39,.14)
   }
   box(g,red,0,y+.65,7.99,w*1.71,.23,.18);
   for(let l=-6;l<=6;l++)box(g,red,l*w*.14,y+1,7.93,.14,1.9,.15);
   eaves(g,0,y+h-.94,3.77,w,4.96,0x434d58)
  }
  box(g,walnut,0,40.3,3.65,.26,4,.26)
 }else if(maiji){
  grottoFigure(g,0,11,1,1.62);
  for(let k of both)grottoFigure(g,k*7.16,11.43,1,1.09);
  for(let j=0;j<5;j++)for(let k of both){
   const p=group(g,16*k,1.62+8*j,3.32);
   const z=j%2===0?1:-1;
   const col=0x663827;
   box(p,col,0,3.95,0,12.41,.56,2.26).rotation.z=z*k*.69;
   box(p,col,0,5.18,1.05,12.41,.24,.22).rotation.z=z*k*.69;
   for(let l=-4;l<=4;l++)box(p,col,l,4.67+z*k*l*.823,1.05,.16,1.27,.17);
   box(p,0xa85738,0,0,0,12.91,.56,3.06);
   for(let l of both)box(p,col,l*4,-1.48,0,.37,3,.33)
  }
  for(let y of [10.61,36]){
   box(g,walnut,0,y,4.03,40,.49,2.23);box(g,0xbd623f,0,y+1.5,5.16,40,.23,.19);
   for(let j=-12;j<=12;j++)box(g,0x7d3a22,j*1.58,y+.76,5.16,.17,1.49,.16)
  }
 }else{
  for(let i=0;i<3;i++){
   const y=1.5+i*4.85;
   box(g,0xc58350,0,y,1.7,42.1,.45,2.37);
   box(g,wood,0,y+1.23,2.83,42,.18,.24);
   for(let j=-15;j<=15;j++)box(g,wood,j*1.37,y+.55,2.83,.16,1.26,.17)
  }
 }
}
export function whitePagoda(g){
 const white=0xf7ecd0;
 plinth(g,13,13,0x784f43);
 cyl(g,0x988875,0,2,0,5.7,4.2,5.51,8);
 for(let i=0;i<7;i++){
  const y=4+3.51*i,r=4.39-i*.32;
  cyl(g,white,0,y+1.26,0,r,3.44,r,8);
  cyl(g,white,0,y+2.51,0,r+.41,.38,r+.41,8);
  cyl(g,0x39594f,0,y+3.06,0,r+1,.79,r-.33,8);
  for(let j=0;j<8;j++){
   const p=group(g);p.rotation.y=(j+.5)*PI/4;
   box(p,0x4e3c38,0,y+1.43,.933*r,.62,1.7,.14)
  }
 }
 cyl(g,0xe3c772,0,31,0,2.77,5,.08,8)
}
function watchTower(p,city){
 const roof=city?0x236655:0x505658;
 for(let j=0;j<3;j++){
  const u=group(p,0,3.93*j,0),w=9.93-j*1.14;
  box(u,city?red:brick,0,2,0,w*1.56,4.2,8.3);
  for(let k of both)for(let i=-3;i<=3;i++){
   const x=w*i*.216;
   box(u,charcoal,x,1.63,k*4.16,w*.169,2.38,.19);
   box(u,gold,x,1.63,k*4.28,.12,2.51,.14);
   box(u,red,x+.95,1.83,k*4.48,.31,3.66,.31)
  }
  box(u,cream,0,.27,0,w*1.85,.43,9.76);
  eaves(u,0,3.44,0,w+1,5.41,roof)
 }
}
export function gate(g,city){
 const wall=city?0x585b63:0xb57846,trim=city?0x989493:0xdfad6d;
 for(let k of both){
  box(g,wall,k*16,3.28,0,14,15.2,9.22);
  box(g,trim,k*9.19,5,4.71,.36,10.54,.3);
  const wallgroup=group(g,k*23,0,0);wallgroup.rotation.y=k*.18;
  for(let j=0;j<5;j++){
   const x=(7+j*14)*k;
   box(wallgroup,wall,x,2.5,0,14.2,14.4,7.12);
   box(wallgroup,trim,x,9.77,2,14.22,.47,3.42);
   for(let l=-3;l<=3;l++)box(wallgroup,wall,x+l*2,10.31,3.11,1.12,1.47,.91);
   for(let l=-3;l<=3;l++)box(wallgroup,trim,x+l*2,7.35,3.62,.29,.38,.13)
  }
  watchTower(group(wallgroup,k*53,10,0),city);
  for(let j=0;j<3;j++){
   box(g,trim,k*(16+j*2.24),5,4.71,1.37,10.15,.28);
   box(g,wood,k*(16+j*2.24),6.6,4.92,.71,1.93,.21)
  }
  for(let j=0;j<6;j++){
   const t=j*PI/12,u=t+PI/12;
   const p=a=>[9*k*sin(a),6.4+5.25*cos(a),4.75],q=a=>[9*k*sin(a),13.1,4.75];
   const outer=a=>[9.51*k*sin(a),6.4+5.73*cos(a),4.77];
   quad(g,wall,p(t),p(u),q(u),q(t));
   quad(g,trim,p(t),p(u),outer(u),outer(t));
   quad(g,0x77513b,p(t),p(u),[...p(u).slice(0,2),-4.56],[...p(t).slice(0,2),-4.56])
  }
 }
 box(g,wall,0,12.27,0,46,1.74,9.4);
 box(g,trim,0,13.02,0,47,.84,10.13);
 for(let j=-10;j<=10;j++)box(g,wall,j*2.15,13.75,4.37,1.27,1.24,.89);
 watchTower(group(g,0,13.51,0),city)
}
// Crescent Spring, bounded by reeds on the road side and the taller
// ridgeline of Mingsha Shan on the far bank.
export function crescentBank(g){
 for(let j=0;j<20;j++){
  const x=(j-9.5)*5.4,d=12+12*sin(j*.37)**2;
  const n=8+10*cos(j*.3)**2;
  cyl(g,j%2?0xdf9550:0xf9b762,x,-2,-20-d*.33,d,n+4,d*.24,7);
  cyl(g,0xfaca75,x,n*.34,-20-d*.33,d*.69,n*.44,d*.26,7);
  if(j>6&&j<14)continue;
  cyl(g,wood,x,1.25,3,.32,3.61,.26,5);
  ball(g,j%3?0x4e933f:0x75a43d,x,4.39,3,1.87,3.73,1.77,.01,7)
 }
}
// A small flock circles in the river breeze. All meshes are rigid batches,
// with the wingtips hinged along the tiny body.
export function birds(s,place,animate,white=true){
 const wing=g=>{
  quad(g,white?0xfffbef:0x433d49,[0,0,0],[.88,.18,-.24],[1.55,-.17,.07],[.26,0,.22]);
  quad(g,0x212830,[1.26,-.07,-.02],[1.7,-.24,.14],[1.7,-.24,.14],[1.41,-.12,.12])
 };
 const body=g=>ball(g,white?0xfffdf3:0x57463c,0,0,0,.18,.16,.47,.01,6);
 for(let j=0;j<7;j++){
  const vx=place(body,s,0,.94,0,0,220),wings=[place(wing,s,0,1,0,0,220),place(wing,s,0,1,0,0,220)];
  const origin=vx.position.clone(),rotation=vx.rotation.y;
  wings[1].scale.x=-1;
  for(const part of [vx,...wings])part.moving=true;
  animate(s,t=>{
   const a=t*.51+j*.4,u=a+j*.47,theta=rotation+.31*sin(u);
   const radius=15+j*.8;
   const x=radius*cos(a),z=10*sin(a)*.4;
   vx.position.set(origin.x+x*cos(rotation)+z*sin(rotation),origin.y+11+4*sin(u)+.87*j,origin.z-x*sin(rotation)+z*cos(rotation));
   vx.rotation.y=theta;
   for(let k=0;k<2;k++){
    const p=wings[k];p.position.copy(vx.position);
    p.rotation.set(0,theta,(k?-1:1)*(.31+.55*sin(t*6+j)),'YXZ')
   }
  })
 }
}
