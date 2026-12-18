import {group,box,ball,rod,cyl,faces,batch,ring,PI,TAU,V} from './render.js';
import {frame,along} from './track.js';
import {sign} from './roadsigns.js';
import {seeded} from './ribbons.js';
import {prop} from './pacificland.js';
const {sin,cos}=Math,both=[-1,1],red=0xd24322,rust=0xa3321d,white=0xfff7de,wood=0x975b37,blue=0x20435c,yellow=0xffc52b,black=0x28313a;
function lintel(g,c,a,b,w,h=w){
 const v=V(...b).sub(V(...a)),mid=V(...a).addScaledVector(v,.5);
 const q=box(g,c,mid.x,mid.y,mid.z,w,v.length()+.055,h);
 q.quaternion.setFromUnitVectors(V(0,1,0),v.normalize())
}
function golden(g){
 for(const k of both){
  const x=k*10;
  for(let z of [4,98]){
   box(g,0x764938,x,-12,-z,6,9,6);
   box(g,red,x,11,-z,3,44,3.2);
   for(let u of [-1.2,0,1.2])box(g,rust,x+u,13,-z+1.63,.39,40,.24);
   box(g,red,x,37,-z,2.49,9,2.72);
   box(g,red,x,42,-z,2.1,2.62,2.44);
   box(g,0xffd354,x,43.45,-z,.46,.5,.46,0,-1);
   for(let h of [12,17,22,27,32,37,41]){
    box(g,red,0,h,-z,19,1.25,1.41);
    box(g,rust,0,h-.6,-z,19,.28,1.56);
    if(h===12||h===32)lintel(g,red,[x,h-2.33,-z],[x*.63,h,-z],.61,1)
   }
  }
  let prev;
  for(let i=-1;i<=17;i++){
   const t=i/16,z=4+94*t,u=t<0?-t:t>1?2-t:t;
   const y=6.9+35*(u*2-1)**2;
   const p=[x,y,-z];
   if(prev)rod(g,red,prev,p,.35,.05,7);
   rod(g,rust,p,[x,0,-z],.088,.03,5);
   prev=p
  }
  for(let j=-4;j<17;j++){
   const z=-6*j;
   box(g,rust,x,-.12,z,3,.32,6.07);
   lintel(g,red,[x,-.08,z],[x,-3.4,z-3],.31);
   lintel(g,red,[x,-3.4,z-3],[x,-.08,z-6],.31)
  }
  box(g,rust,x,-3.52,-39,.43,.32,126)
 }
 box(g,0x843322,0,-1.05,-29,19,1.1,126)
}
function skyline(g,r){
 for(let i=0;i<16;i++){
  const x=-10+r()*58,z=14-r()*60,h=12+r()*34;
  box(g,[0xaaa8a3,0xc8bbab,0x8fa9b9][i%3],x,h/2,z,8,h,9);
  for(let j=4;j<h;j+=4)box(g,0x6686a1,x,j,z+.1,8.2,1.38,9.1)
 }
 cyl(g,0xffeedb,21,37,21,9,74,.1,4);
 box(g,0xfce7cd,21,28,21,5,38,7);
 cyl(g,0x648da2,39,29,10,7,58,6,12);
 ball(g,0x9eb8ca,39,58,10,6,4,6);
 box(g,0x77856c,13,-2,0,85,4,109)
}
function lighthouse(g){
 box(g,white,0,1,0,10,5,7);
 for(let k of both)box(g,rust,k*2.6,4.25,0,5.86,.33,8.5).rotation.z=-k*.34;
 cyl(g,0xf9f3e4,0,11,-5,4.55,25,2.41,16);
 for(let j=0;j<5;j++)box(g,black,0,6+j*3.3,-1.25-j*.31,.76,1.6,.36);
 for(let j of [23,24,27])cyl(g,black,0,j,-5,3.2,.46,3.2);
 cyl(g,0xffcb41,0,25.4,-5,2,2.9,2,12,-1);
 for(let i=0;i<10;i++)cyl(g,black,2.13*cos(i*.628),25.4,-5+2.13*sin(i*.628),.13,3,.13,5);
 cyl(g,black,0,28.3,-5,3.3,2.6,.1);
 rod(g,black,[0,29,-5],[0,31,-5],.13);
 box(g,red,0,1.23,3.58,2,2.72,.28)
}
function pier(g,w=21,d=54){
 box(g,wood,0,-.24,0,d,.91,w);
 for(let k of both){
  for(let i=0;i<d;i+=4){
   box(g,0x544339,i-d/2,-3.61,k*(w/2-.61),.61,10.2,.61);
   if(i<d-4)lintel(g,wood,[i-d/2,-4,k*(w/2-.61)],[i+4-d/2,0,k*(w/2-.61)],.27)
  }
  box(g,white,0,1,k*(w/2-.61),d,.18,.19)
 }
}
function coaster(g){
 for(let k of both){
  let last;
  for(let i=0;i<=24;i++){
   const t=i/24*TAU,z=-19+38*i/24,x=k*2.6;
   const h=8+4.6*sin(t)+3*sin(t*2);
   box(g,white,x,h/2,z,.28,h,.28);
   if(last){
    lintel(g,red,last,[x,h,z],.61);
    lintel(g,white,[x,h-.67,z],[x,last[1]-4,last[2]],.19)
   }
   last=[x,h,z];
   if(i%5===0)box(g,white,0,h-.41,z,5.5,.29,.35)
  }
 }
}
function wheel(parent,tick){
 const g=group(parent,0,16,0),r=12,stand=group(parent),cabins=[],rim=group(g);
 for(const k of both){
  for(const j of both)rod(stand,blue,[k*7,0,j*2.2],[0,16,j*2],.56,.16,7);
  ring(rim,white,0,0,k*1.2,r,.27,.12,32);
  ring(rim,yellow,0,0,k*1.2,r-1.3,.18,-1,32)
 }
 for(let i=0;i<14;i++){
  const t=i*TAU/14,x=cos(t)*r,y=sin(t)*r;
  const c=group(g,x,y,0),col=[red,0x129fca,yellow,0xe3325d][i%4];
  box(c,col,0,-1.3,0,2.82,1.23,2.86);
  box(c,white,0,-.33,0,2.56,.83,2.62);
  box(c,col,0,.23,0,2.9,.3,2.96);
  box(c,blue,0,-.33,0,2.61,.65,2.65);
  cabins.push(batch(c));
  for(const k of both)rod(rim,i%2?red:yellow,[0,0,0],[x,y,k*1.17],.132,.12,6)
 }
 ball(rim,yellow,0,0,0,2,2,2.46);
 batch(stand);batch(rim);
 tick.push(t=>{g.rotation.z=t*.27;for(const c of cabins)c.rotation.z=-t*.27})
}
function wharf(g,colour){
 box(g,colour,0,3.6,0,11,7.2,17);
 for(const k of both){
  box(g,0x523934,k*2.94,8.8,0,7,.29,18).rotation.z=-k*.53;
  faces(g,colour,[[-5.5,7.2,8.5*k],[5.5,7.2,8.5*k],[0,10.6,8.5*k]],[0,1,2]);
  for(let i=-3;i<=3;i++)box(g,0x355262,k*5.5,5.1,i*2.3,.28,2.6,1.71);
  for(let i=-2;i<=2;i++)box(g,white,k*5.4,3.58,i*4,.42,7.3,.37);
  box(g,0x354458,k*3.66,3.31,8.63,2.16,2.1,.21)
 }
 box(g,wood,0,1.84,8.68,4.3,3.68,.27);
 cyl(g,0xc4b0a1,4,7,-4,1.34,14,.94,10)
}
function bixby(g){
 const col=0xe1ccb1;
 for(let k of both){
  const x=k*8.77;let prev;
  for(let i=-10;i<=10;i++){
   const t=i/10,z=t*66,y=-2-22*t*t;
   if(prev)lintel(g,col,prev,[x,y,z],1.42,1.65);
   prev=[x,y,z];
   box(g,col,x,y/2,z,1,-y,.9)
  }
  for(let z of [-63,63]){
   box(g,col,x,-9.5,z,2.12,35,3.12);
   box(g,col,x,1,z,2.6,3,3.65);
   box(g,col,x,7.55,z,2.34,.5,3.34);
   for(let i of [-.73,0,.73])box(g,0xbdab91,x+i,4.63,z+1.59,.16,4.41,.21)
  }
  for(let i=-42;i<=42;i++)box(g,col,x,.52,i*2,.43,1.06,.4);
  box(g,col,x,1.08,0,.57,.36,168);
  box(g,col,x,-.97,0,1.44,1.66,166)
 }
 box(g,0x927d67,0,-1.39,0,17,1.4,164)
}
export function falls(g,h=24){
 const c=[0xbdeaf3,0x57c4e5,0xe4fffe];
 for(let i=0;i<8;i++){
  const x=i*.58-2.34,t=h-i%3;
  lintel(g,c[i%3],[x,0,4+i%2],[x,t*.46,1.61],[.63,.75,.56][i%3]);
  lintel(g,c[i%3],[x,t*.46,1.61],[x,t,-.4+i%2*.1],.66);
  ball(g,c[(i*2)%3],x,.28,4+i%2,1.54,1,.94,.02,7)
 }
}
function castle(g,mission=false){
 const wall=mission?0xffcd9c:0xfdefd5,tile=mission?0xcd5736:0x907359;
 box(g,wall,0,6,0,31,12,16);
 for(let k of both){
  const x=k*10;
  box(g,tile,0,13.89,k*4,32,.51,9.25).rotation.x=k*.37;
  box(g,wall,x,10,6,6,20,6);
  for(let j=0;j<3;j++){
   const y=14.2+j*3.26;
   box(g,tile,x,y-.43,6,7.4-j,.54,7.4-j);
   box(g,wall,x,y+1,6,6.23-j,3.1,6.23-j);
   for(let o of [-1,1]){
    box(g,blue,x+o*.96,y+1.08,9.15-j*.5,.82,1.7,.28);
    box(g,blue,x+k*(3.13-j*.5),y+1.08,6+o*.96,.27,1.72,.87)
   }
  }
  if(mission)ball(g,tile,x,23.25,6,2.52,2.83,2.52);
  else cyl(g,tile,x,24.63,6,3.77,6.64,.11,8);
  box(g,0xeeb12c,x,26.88,6,.24,4.52,.24);box(g,0xeeb12c,x,28.02,6,1.72,.21,.23);
  for(let i=0;i<4;i++)box(g,wall,x-2.5+i*1.7,21,9,.22,4.95,.46)
 }
 for(let i=-4;i<=4;i++)box(g,blue,3.45*i,3.67,8.18,2.15,6.53,.28);
 for(let i=-2;i<=2;i++)box(g,blue,2.25*i,9.69,8.21,1.18,2.51,.29);
 box(g,wood,0,3,8.46,4,6,.42)
}
function seals(g,r){
 for(let j=0;j<12;j++){
  const q=group(g,r()*4,.24,r()*44-22),skin=[0x746458,0xa4856a,0x665149][j%3];
  q.rotation.y=r()*6;q.scale.setScalar(.8+r()*.61);
  ball(q,skin,0,.43,0,1.77,.73,.71,.12,8);
  ball(q,skin,1.28,1.04,0,.68,.9,.61,.15,8);
  ball(q,skin,1.91,1.18,0,.42,.42,.44,.05,7);
  for(let k of both){
   ball(q,black,1.67,1.39,k*.46,.095,.096,.098,.2,5);
   ball(q,skin,-1.63,.24,k*.38,.74,.19,.31,.08,6).rotation.y=-k*.36;
   ball(q,skin,.03,.28,k*.78,.67,.14,.31,.08,6).rotation.y=-k*.41
  }
 }
}
function shack(g,c){
 box(g,c,0,3.7,0,4.6,3.4,3.7);
 box(g,blue,0,4.17,0,4.68,1.28,3.77);
 box(g,white,0,5.53,0,5.29,.25,4.43);
 for(const k of both)for(let t of both)box(g,wood,k*1.93,.95,t*1.68,.29,2.7,.29);
 box(g,white,0,1.91,0,5.4,.29,4.6);
 box(g,white,0,6.79,0,.14,3,.14);
 box(g,red,1,7.56,0,2,1,.11);
 ring(g,0xff7230,-1.18,2.99,1.99,.67,.19);
 box(g,white,.89,3.18,1.93,.44,1.7,.12);box(g,white,.89,3.18,1.93,1.56,.45,.12)
}
export function california(root,stops,tick){
 const r=seeded(909);
 const site=(j,o=0,x=0,y=0,angle=0)=>{
  const p=along(root,stops[j].s+o,x,y);p.rotation.set(0,p.rotation.y+angle,0);return p
 };
 const make=(j,o,x,y,t,fn,...args)=>{const g=site(j,o,x,y,t);fn(g,...args);batch(g).range=455;return g};
 const add=(j,o,x,y,name,w,H=w,d=w,yaw=0)=>prop(root,name,r()*4|0,frame(stops[j].s+o).at(x,y),w,yaw,H,d,408);
 make(0,-14,0,0,0,golden);
 make(0,123,-80,-13,.21,skyline,r);
 add(0,123,77,-15,'hill',46,24,43);
 add(1,32,26,-9,'rock',18,11,27);
 make(1,29,22,.18,-.55,lighthouse);
 make(2,26,34,.09,0,pier,94,42);
 make(2,31,29,.16,0,coaster).scale.set(1.38,1.5,1.72);
 carousel(site(2,-8,28,.26,-.05),tick);
 const gate=site(2,4,20,0,-.51);
 for(let k of both){
  box(gate,red,k*5.21,3.41,0,.39,6.82,.39);
  box(gate,white,k*5.21,.94,0,.57,1.91,.57)
 }
 box(gate,white,0,6.83,0,12.76,2.82,.31);batch(gate);
 sign(site(2,4,20,6.83,-.51),'GIANT DIPPER',12.5,2.52,0xb73225).position.z=.17;
 for(let n of [1,5,8,14])seabirds(site(n,52,2),tick,3);
 {
  const x=34,j=16;
  make(j,22,x,.26,0,pier,92,42);
  make(j,43,x+7,.26,0,coaster);
  const p=site(j,4,x+3,.29,-.63);wheel(p,tick);
  for(let i=0;i<4;i++)make(j,52-i*18,19,.14,-.64,shack,[0x5fc5ce,0xffb42e,0x5bb8cc,0xfe7764][i])
 }
 for(let n=0;n<3;n++){
  make(3,4+n*21,24,.07,0,pier,20,24);
  make(3,4+n*21,23,.07,0,wharf,[0xd7ad78,0xb54934,0x5ea5ad][n])
 }
 sign(site(3,-5,23,6.35,-.05),'CANNERY ROW',10,1.84,0x803b24);
 add(4,39,31,-11,'rock',18,17,20);
 add(4,39,29,1,'cypress',1.83);
 make(5,0,0,0,0,bixby);
 for(let k of both)for(let t of both)add(5,75*k,31*t,-28,'rock',21,33,22);
 add(5,35,64,-27,'rock',18,31,33);
 for(let n=0;n<3;n++)add(5,68*n-61,-58,-30,'rock',34,48,44);
 for(let i=-4;i<5;i++)for(let k of both)add(6,18*i+2,k*(19+r()*3),-.41,'redwood',1.64,1.73+r()*.92,1.7);
 add(7,48,38,-25,'rock',21,49,20);
 make(7,30,33,-21,-.37,falls,34);
 add(7,40,35,-18,'rock',13,40,11);
 add(7,47,39,9,'cypress',1.67);
 make(8,23,17,0,0,seals,r);
 for(let i=0;i<4;i++)add(8,-18+i*13,44,-11,'rock',6,10+r()*8,8);
 add(9,34,-45,-7,'hill',32,20,31);
 make(9,39,-41,5.6,.69,castle);
 add(10,48,74,-14,'rock',38,54,43);
 for(let i=0;i<4;i++)add(10,i*20-62,37,-5.6,'sail',1.25,1.25,1.25,.35+i*.3);
 make(11,25,45,-.06,0,pier,12,72);
 make(11,27,24,0,-.5,shack,0x54bbcd);
 for(let j=0;j<4;j++){
  for(let k of both){
   const v=site(12,-60+j*35,k*28,0,0);
   for(let n=0;n<7;n++){
    box(v,0x5f8431,k*n*3,.94,0,2.08,1.6,32);
    for(let a of [-1,0,1])box(v,wood,k*n*3,1.11,a*15,.19,2.73,.2)
   }
   batch(v)
  }
 }
 add(12,57,-24,0,'shed',1.6);
 make(13,33,-26,0,.69,castle,true);
 make(14,18,33,-.16,0,pier,15,42);
 make(14,22,29,0,-.8,wharf,0x9aafbf);
 make(15,28,40,.11,0,pier,18,51);
 for(let o of [24,33])make(15,o,32,.05,-.28,shack,0xf7f1d2);
 for(let j of [1,2,3,4,8,9,10,11,13,14,15,16]){
  for(let i=-5;i<6;i++){
   const o=i*15+4;
   if(!i||Math.abs(o)<18)continue;
   if(j===13&&i>0||j===9)continue;
   add(j,o,-13-r(),-.1,j===4||j===1?'cypress':j===8?'tree':'palm',.83+r()*.3);
   if(j!==8&&j!==9&&j!==1&&j!==10)add(j,o,-25,.01,'shop',1.08,1.1,1.1)
  }
 }
 for(let j of [2,8,11,13,14,15,16]){
  for(let o of [-71,-47,69])add(j,o,17,-.1,'palm',1.12,1.14,1.15)
 }
}

// The Giant Dipper and a rotating seaside carousel distinguish Santa Cruz
// from the big wheel and pier at the southern finish.
// https://beachboardwalk.com/about/
function carousel(parent,tick){
 const g=group(parent),canopy=group(parent),n=14;
 cyl(g,rust,0,.58,0,8,1,8,24);
 cyl(g,yellow,0,1.12,0,8.15,.17,8.15,24);
 cyl(g,0x287b81,0,4.69,0,2.61,7.22,2.61,16);
 for(let i=0;i<n;i++){
  const t=i*TAU/n,h=1.81+.47*sin(3*t),q=group(g,6.3*cos(t),h,6.3*sin(t));
  q.rotation.y=-t;
  cyl(g,0xf6c75e,6.36*cos(t),4.11,6.36*sin(t),.12,6.8,.12,6);
  const col=[white,0xfbaf55,0xf1dbb4][i%3];
  ball(q,col,0,1.64,0,.51,.64,1.17,.16,7);
  ball(q,col,0,2.32,.82,.42,.96,.42,.1,7).rotation.x=.34;
  ball(q,col,0,2.97,1.19,.51,.46,.61,.13,7);
  box(q,i%2?red:blue,0,2,0,1.16,.38,.97);
  for(let k of both){
   for(let s of both)rod(q,col,[.32*k,1.63,s*.72],[.36*k,.31,s*1.31],.16,.08,5);
   ball(q,black,.41*k,3,1.32,.095,.1,.12,.08,5)
  }
  const edge=u=>[9*cos(u),8,9*sin(u)];
  faces(canopy,i%2?red:white,[[0,13,0],edge(t),edge(t+TAU/n)],[0,1,2]);
  ball(canopy,yellow,8.88*cos(t),7.75,8.88*sin(t),.23,.26,.23,-1,6)
 }
 cyl(canopy,rust,0,7.58,0,8.97,.73,8.97,n);
 cyl(canopy,yellow,0,13,0,.16,4,.16,6);
 box(canopy,red,1.31,14.33,0,2.62,1.39,.19);
 batch(g).range=294;batch(canopy).range=334;
 tick.push(t=>g.rotation.y=t*.81)
}
// Low, banking seabirds. Each flight has its own turn rate and wing beat.
// The wing tips emerge above the horizon but stay well above every lane.
export function seabirds(parent,tick,n){
 for(let i=0;i<n;i++){
  const bird=group(parent),body=group(bird),wings=[];
  ball(body,white,0,0,0,.19,.2,.63,.05,7);
  ball(body,white,0,.16,.45,.21,.23,.26,.05,7);
  box(body,yellow,0,.1,.78,.22,.101,.42);
  batch(body).range=142;
  for(let k of both){
   const wing=group(bird);
   faces(wing,white,[[0,0,.32],[k*.89,.32,.04],[k*1.49,.1,-.34],[k*.81,.32,-.38],[0,0,-.25]],[0,1,3,3,4,0,1,2,3]);
   faces(wing,black,[[k*.99,.23,-.05],[k*1.72,0,-.56],[k*.79,.31,-.38]],[0,1,2]);
   wings.push(batch(wing));wing.range=142
  }
  tick.push(t=>{
   const u=t*.5+i*.47;
   bird.position.set(14*cos(u)+2*i,8.4+1.3*sin(t+i)+.54*i,16*sin(u)+4*i);
   bird.rotation.set(.06*sin(u),-u,.18*sin(u));
   const flap=.47*sin(6*t+i*.83)+.11;
   wings[0].rotation.z=-flap;wings[1].rotation.z=flap
  })
 }
}
