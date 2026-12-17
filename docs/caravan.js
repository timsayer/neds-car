// Hand-built roadside tableaux for the two transcontinental drives.
// Every model is in a local frame, with its main facade facing the approach.
import {group,box,ball,rod,cyl,quad,faces,batch,shade,PI,TAU} from './render.js';
import {madrasa,sanjar,chimneys,hearth,silkRack,atlasSilk,stall,grotto,whitePagoda,gate,crescentBank,birds} from './silklandmarks.js';
import {mineLake} from './caravanland.js';
import {RIM} from './kimberley.js';
import {sign} from './roadsigns.js';
import {along,frame} from './track.js';
import {seeded} from './ribbons.js';

const {sin,cos,abs}=Math, both=[-1,1];
const ink=0x192942,iron=0x43556c,ochre=0xd38851,clay=0xb94a38,sand=0xf2bd74,
 linen=0xffefd2,white=0xfbf6f1,red=0xd51c32,leaf=0x31804e,green=0x80ae3e,
 gold=0xffbb35,cobalt=0x2342ad,aqua=0x19dad2,jade=0x00868d,purple=0x79335c,
 wood=0x6a3c32,slate=0x4e456a,cream=0xffdc9f,blue=0x156f9a;
const blob=(g,c,x,y,z,w,h,d,n=8)=>ball(g,c,x,y,z,w,h,d,.05,n);
const pole=(g,c,a,b,w)=>rod(g,c,a,b,w,.04,6);
const square=(g,c,x,y,z,w,h,d)=>box(g,c,x,y,z,w,h,d,0,-1);
const tower=(g,c,x,y,z,r,h,t=r,n=8)=>cyl(g,c,x,y,z,r,h,t,n,.06);
const frustum=(g,c,x,y,z,r,h,t)=>tower(g,c,x,y,z,r*Math.SQRT2,h,t*Math.SQRT2,4).rotation.y=PI/4;
function roof(g,c,x,y,z,w,h,d){
 const q=group(g,x,y,z);q.scale.z=d/w;
 frustum(q,c,0,h/2,0,w/2,h,w*.19)
}
function base(g,c,w,d,y=0){
 box(g,c,0,y-3,0,w,6,d);
 box(g,linen,0,y+.05,0,w+.13,.18,d+.13)
}
function scallop(g,c,x,y,z,r,h){
 box(g,c,x,y+h/2,z,2*r,h,.15);
 for(const k of both){
  const a=[x+r*k,y+h,z+.08],b=[x+r*k*.68,y+h+r*.77,z+.08],top=[x,y+h+r*1.37,z+.08];
  quad(g,c,[x,y+h,z+.08],a,b,top);
  pole(g,gold,a,b,.11);pole(g,gold,b,top,.11)
 }
}
function dome(g,x,y,z,r,c){
 tower(g,linen,x,y+r*.32,z,r*.92,r*.72,r*.92,12);
 tower(g,ink,x,y+r*.28,z,r*.94,.24,r*.94,12);
 tower(g,gold,x,y+r*.57,z,r,.26,r,12);
 blob(g,c,x,y+r*.9,z,r,r*.94,r,14);
 tower(g,c,x,y+r*1.7,z,r*.65,r*.99,.05,14);
 tower(g,gold,x,y+r*2.18,z,.13,r*.8,.05);
 blob(g,gold,x,y+r*2.3,z,.38,.38,.38)
}
function minaret(g,x,z,h,c,r=1.1){
 const q=group(g,x,0,z);q.scale.set(r,h/20,r);
 tower(q,cream,0,8,0,1.17,17,.71);
 for(const y of [5,12,16]){
  tower(q,c,0,y,0,1.06,.65,1.26);
  tower(q,gold,0,y+.43,0,1.34,.22,1.34)
 }
 tower(q,linen,0,17.2,0,.77,1.8,.77);
 tower(q,c,0,19.5,0,1.18,3.3,.03);
 blob(q,gold,0,21,0,.22,.22,.22)
}
// Deep shadowed entrances, diamond polychrome borders and turquoise cupolas.
function iwan(g,c=jade,masonry=sand,style=0){
 base(g,ochre,24,15);
 box(g,masonry,0,4,0,21,8,10);
 box(g,c,0,7.3,4,9.2,14.6,4);
 box(g,cream,0,7.15,6,8.2,13.8,.13);
 box(g,cobalt,0,7.12,6.1,7.81,13.33,.14);
 scallop(g,ink,0,0,6.25,3.4,7.7);
 scallop(g,wood,0,0,6.43,2.01,5.22);
 for(const k of both){
  for(let j=0;j<7;j++){
   square(g,j%2?gold:aqua,k*4.32,1+j*2,6.12,.46,.46,.09).rotation.z=PI/4
  }
  for(const x of [5.95,8.53])for(const y of [0,3.78])scallop(g,blue,x*k,y,5.08,1,2.05);
  minaret(g,k*10.35,5,style===2?26:18,c);
  if(style!==2)dome(g,k*6.7,8,-.4,3.7,c)
 }
 box(g,gold,0,14.6,4,9.7,.31,4.5);
 for(let i=-3;i<=3;i++)square(g,gold,i,13.1,6.3,.51,.51,.1).rotation.z=PI/4;
 if(style!==1)dome(g,0,10,-2,5.4,style===2?gold:aqua)
}
function mosque(g){
 base(g,ochre,24,19);
 box(g,cream,0,5,0,18,10,12);
 for(let i=-3;i<=3;i++)scallop(g,ink,i*2.31,1,6.08,.82,3.98);
 for(const k of both){
  for(const j of both){
   minaret(g,k*10,j*8,26,slate,.72);
   dome(g,k*6,10,j*4,3.5,iron)
  }
  minaret(g,k*10,0,31,iron,.93)
 }
 tower(g,linen,0,11,0,6.74,3.2,6.57,16);
 blob(g,slate,0,12.4,0,7.1,6.56,7.1,16);
 tower(g,gold,0,20,0,.3,4,.04);
 blob(g,gold,0,21,0,.5,.5,.5)
}
function bazaar(g,c=clay){
 base(g,wood,22,10);
 for(let i=-1;i<=1;i++){
  const p=group(g,i*7,0,0);
  box(p,ochre,0,2.9,-1,6.82,5.7,7);
  scallop(p,ink,0,.2,2.7,2,2.96);
  blob(p,sand,0,5.6,-1,3.64,2.62,3.58);
  for(let j=-2;j<=2;j++){
   box(p,j%2?linen:c,j*1.35,4.51,3.1,1.37,.15,3.34).rotation.x=.29;
   box(p,j%2?linen:c,j*1.35,3.72,4.66,1.37,.6,.16)
  }
  for(const k of both)box(p,wood,k*3.3,1.91,4.4,.23,3.78,.22);
  box(p,wood,0,.75,4.2,5.74,1.4,1.41);
  for(let j=-1;j<=1;j++){
   tower(p,[gold,red,green][j+1],j*1.85,1.82,4.24,.83,.95,.14);
   blob(p,gold,j*1.85,3.11,4.18,.22,.34,.22)
  }
 }
}
function yurt(g,c=red){
 tower(g,linen,0,1.18,0,4,4.9,4,14);
 tower(g,white,0,4.52,0,4.2,2.1,1,14);
 for(const y of [.43,2.77,3.52])tower(g,c,0,y,0,4.04,.29,4.04,14);
 tower(g,wood,0,5.81,0,1,.6,.81);
 box(g,wood,0,1.66,4,2.32,3.31,.24);
 box(g,c,0,1.63,4.15,1.84,3.15,.22);
 square(g,gold,0,1.7,4.34,.92,.92,.12).rotation.z=PI/4
}
function pavilion(g,n=3,size=6,colour=jade){
 let h=0;
 for(let j=0;j<n;j++){
  const r=size*(1-.115*j);
  box(g,red,0,h+2.5,0,1.42*r,5,1.42*r);
  for(const k of both)for(const l of both){
   box(g,gold,r*k*.72,h+2.5,r*l*.72,.46,5.1,.46);
   const a=group(g,0,h,r*l*.72);a.rotation.y=l===1?0:PI;
   box(a,ink,k*.35*r,2.63,0,r*.57,2.82,.24);
   for(let i=1;i<=3;i++)box(a,cream,k*r*i*.169,2.61,.13,.13,2.88,.14)
  }
  box(g,linen,0,h+.11,0,1.82*r,.36,1.82*r);
  box(g,gold,0,h+4.89,0,r*2.19,.33,r*2.19);
  frustum(g,colour,0,h+6.22,0,r*1.1,2.5,r*.49);
  for(const a of both)for(const b of both){
   pole(g,colour,[r*.69*a,h+6,r*.69*b],[r*1.25*a,h+5.75,r*1.25*b],.29);
   pole(g,gold,[r*1.02*a,h+5,r*1.02*b],[r*1.25*a,h+5.83,r*1.25*b],.13)
  }
  h+=7
 }
 tower(g,gold,0,h+1,0,.43,3.5,.02)
}
function fortress(g,c=sand,china=false){
 base(g,ochre,24,13);
 box(g,c,0,4,0,23,8,10);
 scallop(g,ink,0,0,5.17,2.47,3.95);
 for(let i=-8;i<=8;i+=2)box(g,c,i,8.54,4.42,1.12,1.3,1.08);
 for(const k of both){
  tower(g,c,k*10,5.37,2,3.22,10.65,2.31);
  for(let j=0;j<8;j++)box(g,c,k*10+2*sin(j*PI/4),11.26,2+2*cos(j*PI/4),.84,1.28,.89)
 }
 if(china)pavilion(group(g,0,8,0),2,4.76,iron)
}
function rocks(g,c,cut=false){
 for(let j=0;j<6;j++){
  const h=14+6*sin(j*.81)+j%3*2.34;
  const x=(j-2.5)*3.96;
  tower(g,c,x,h*.4,-1,4.21,h*1.23,2.54,7);
  if(cut){
   for(const y of [3,9,15]){
    if(y+2>h)continue;
    box(g,wood,x,y,2.81,2.17,3.75,1.45);
    box(g,ink,x,y,3.6,1.53,3,.22)
   }
  }else tower(g,wood,x,h*.97,-1,3.85,4.9,.7,7)
 }
 if(cut)for(let j=0;j<2;j++){
  const p=group(g,0,6+j*5,5);
  box(p,sand,0,0,0,24,.43,2.73);
  for(let k=-11;k<=11;k+=2)box(p,wood,k,1.02,1,.2,2.08,.2);
  box(p,red,0,2,1,24,.32,.31);
  box(p,wood,0,-2.5,0,12,.58,2.43).rotation.z=j?.46:-.46
 }
}
function balloon(g,c){
 const n=16;
 for(let i=0;i<n;i++){
  const point=(idx,r,y)=>[r*cos(idx*TAU/n),y,r*sin(idx*TAU/n)];
  let r=1.73,y=3;
  for(const [w,h] of [[5.6,8],[5.82,11],[4.84,14],[1.51,16],[0,16.16]]){
   quad(g,h===11?gold:i%2?linen:c,point(i,r,y),point(i+1,r,y),point(i+1,w,h),point(i,w,h));
   r=w;y=h
  }
 }
 box(g,wood,0,0,0,2.73,1.87,2.74);
 for(let i=0;i<4;i++)pole(g,wood,[sin(i*PI/2),.82,cos(i*PI/2)],[sin(i*PI/2)*1.72,3,cos(i*PI/2)*1.72],.09)
}
// Commercial towers, observation decks and cable-stayed masts.
function mast(g,kind){
 const cable=kind===2;
 tower(g,white,0,12,0,2.85,30,1.06);
 tower(g,iron,0,34,0,.71,22,.17);
 tower(g,red,0,46,0,.19,7,.06);
 if(cable)for(let j=0;j<3;j++){
  const a=TAU*j/3;
  pole(g,linen,[10*sin(a),0,10*cos(a)],[0,23,0],1.11)
 }
 for(const y of [23,28]){
  tower(g,kind===1?gold:white,0,y,0,2.7,2.3,5.4,14);
  tower(g,blue,0,y+1.98,0,5.41,1.64,5.41,14);
  tower(g,white,0,y+3.1,0,5.61,.61,5.76,14)
 }
 if(!kind)blob(g,0x86d6ea,0,29,0,7.89,6.78,7.89,15)
}
function office(g,c,h,w){
 box(g,c,0,h*.5-1.5,0,w,h+3,w*.83);
 for(let y=4;y<h;y+=3)box(g,white,0,y,0,w+.37,.35,w*.83+.22);
 for(const k of both)box(g,iron,k*w*.48,h/2,w*.41,.73,h,.67)
}
function factory(g){
 base(g,iron,18,10);
 for(const x of both)for(const z of both){
  const p=i=>[x*(6.9-i*1.9),i*6,z*(4.6-i*.8)];
  pole(g,iron,p(0),p(3),.43);
  for(let i=0;i<3;i++){
   const [a,b,c]=p(i+1);
   pole(g,ochre,p(i),[-a,b,c],.16);pole(g,iron,p(i),[a,b,-c],.16)
  }
 }
 for(const z of both){
  const r=group(g,0,17.95,z*1.7);
  tower(r,clay,0,0,0,3.14,.38,3.14,12).rotation.x=PI/2;
  for(let j=0;j<4;j++)box(r,iron,0,0,z*.22,6,.28,.3).rotation.z=j*PI/4
 }
}

// An incoming driver should recognise the outline before reaching the
// sign. Profile stations describe the folded skyline in frontal elevation.
function massif(g,kind){
 const table=kind==='Cape Town',twin=kind==='Mount Ararat',kibo=kind==='Kilimanjaro',kenya=kind==='Mount Kenya',osh=kind==='Osh';
 const line=table?[0,12,24,15,19,32,36,36,36,37,36,36,35,21,19,25,20,9,0]:
  twin?[0,11,17,23,34,38,43,43,41,35,28,21,20,24,29,26,17,9,0]:
  kibo?[0,7,12,17,21,27,31,35,36,36,34,31,24,18,22,28,24,9,0]:
  kenya?[0,8,12,20,26,22,29,38,30,43,36,25,31,22,20,24,15,9,0]:
  osh?[0,8,17,14,12,21,16,12,20,25,21,15,19,22,18,20,12,7,0]:
  [0,14,20,26,41,32,27,44,25,35,42,46,38,31,32,26,14,9,0];
 const plain=table||osh;
 const colors=table?[0x53714b,0x47604a,0x8a6060,0xb18474,0x828056]:osh?[0x8e7a3c,0x7e6849,0x9e7356,0xbba17c,0x978665]:
  kibo||kenya?[0x4d703c,0x4d633f,0x6a6476,0x918599,0x725672]:[0x626252,0x70644e,0x806578,0x927884,0x8e7983];
 const r=seeded(10+kind.length);
 for(let k of both){
  let last;
  for(let j=0;j<73;j++){
   const t=j/4,n=Math.min(17,Math.floor(t)),x=(j-36)*1.98;
   const y=line[n]+(line[n+1]-line[n])*(t-n)+r()*(table?.51:1.22);
   const ridge=j%2*r()*4+sin(j*.69)*1.73;
   const snow=plain?50:(kenya?33:twin?30:kibo?26.6:25)+sin(j*.72)+r()*3;
   const cut=y>snow?(snow/y):.91;
   const v=(w,f)=>[x*(1.03-f*.03)+.75*sin(j+f),Math.max(-38,y*f),k*(w+(1-f)*ridge)];
   const row=[[x,-53,k*26],v(23,.08),v(table?15:19,.31+r()*.14),v(13,.55),
    v(table?12:7,cut),[x,y,0]];
   if(last){
    for(let l=0;l<5;l++){
     let c=l===4&&y>snow?0xf0f6ff:colors[l];
     if(j%2)c-=l===4&&y>snow?0x171006:0x130d04;
     faces(g,c,[last[l],row[l],row[l+1],last[l+1]],[0,1,2,0,2,3])
    }
   }
   last=row
  }
 }
}
// A low wall and staggered blocks behind the four colossal seated figures
// tie the temple facade into the orange outcrop above the lake.
function sandstone(g){
 const r=seeded(559);
 for(let j=-5;j<=5;j++){
  const x=j*5,h=(1-Math.abs(j)/10)*21+r()*3,z=-9.7-3.6*r();
  const p=group(g,x,0,z);
  for(let l=0;l<5;l++){
   const w=9-l*.75;
   const b=box(p,[0xbc7347,0xc57d44,0xd68952,0xcb8453,0xe9a168][l],0,h*(l+.5)/5-1.42,0,w,h/5+2.99,w+4);
   b.rotation.y=.07*r();b.rotation.z=.17*cos(j*3)
  }
 }
}
function avenue(g){
 const plinth=group(g);
 box(plinth,ochre,0,.12,0,2.63,1.14,4.09);
 box(plinth,sand,0,.84,0,2.81,.31,4.41);
 blob(plinth,ochre,0,1.65,-.07,1.12,.92,1.69);
 for(const k of both)box(plinth,sand,k*.67,1.24,1.14,.59,.48,1.7);
 tower(plinth,cream,0,2.43,.73,.57,1.01,.48);
 blob(plinth,ochre,0,3,1,.73,.82,.63);
 for(const k of both){
  box(plinth,sand,.64*k,2.98,.67,.21,1.31,.82).rotation.z=.21*k;
  box(plinth,wood,.27*k,3.11,1.59,.19,.093,.09)
 }
 box(plinth,sand,0,3.68,.82,1.48,.21,1.28);
 box(plinth,ochre,0,2.46,1.51,.22,.51,.25)
}
// Blue Nile and White Nile meet beyond Khartoum's riverfront.
function union(g){
 const bank=0xa98658,blueNile=0x437697,whiteNile=0x61a6a4;
 for(let j=0;j<32;j++){
  const z=-64+j*4;
  const sandbar=t=>52*(1-Math.max(0,1-abs(t-16)/100));
  const point=(v,d)=>[v,-.07,d];
  const w=t=>Math.max(0,t-12)*.29;
  function ribbon(l,r,color,gloss){
   quad(g,color,point(l(z),z),point(r(z),z),point(r(z+4),z+4),point(l(z+4),z+4)).gloss=gloss
  }
  ribbon(()=>0,t=>22+sandbar(t)-w(t),whiteNile,-1.42);
  ribbon(t=>22+sandbar(t)-w(t),t=>22+sandbar(t)+w(t),bank,-.95);
  ribbon(t=>22+sandbar(t)+w(t),()=>84,blueNile,-1.42)
 }
}
function baobab(g){
 tower(g,wood,0,4.38,0,2.42,11.8,1.39);
 for(let j=0;j<7;j++){
  const a=TAU*j/7,x=cos(a),z=sin(a),h=10.7+sin(j*2.1)*1.47;
  pole(g,wood,[0,7,0],[x*3.62,h,z*3.62],.51);
  pole(g,wood,[x*3.45,h,z*3.45],[x*5.29,h+2.36,z*5.29],.27);
  blob(g,j%2?leaf:green,x*5.12,h+2.72,z*5.12,3,1.43,3)
 }
}
function dhow(g){
 tower(g,blue,0,0,0,7.94,.33,7.94,16).scale.z=5;
 box(g,wood,0,.59,0,8.6,.96,2.82);
 for(const k of both)box(g,linen,k*4.74,.82,0,2.83,.42,2.84).rotation.z=k*.43;
 pole(g,wood,[0,0,0],[0,11,0],.16);
 pole(g,wood,[-5,2,0],[1.4,14,0],.14);
 faces(g,white,[[-5,2,0],[1.35,14,0],[4.99,2,0]],[0,1,2],.01);
 faces(g,red,[[.6,12.3,0],[1.32,14,0],[2.11,12.3,0]],[0,1,2],.01)
}
function ferry(g){
 box(g,ink,0,.26,0,14,1.56,5.3);
 for(const k of both){
  box(g,ink,7.3*k,.55,0,2.96,1.38,5.34).rotation.z=.31*k;
  pole(g,red,[k*7,1.7,-2.57],[k*7,1.7,2.57],.11)
 }
 box(g,white,0,2.3,0,13.28,2.47,4.72);
 box(g,red,0,3.5,0,14.4,.36,5.06);
 box(g,white,3,4.59,0,4.15,2.11,3.94);
 box(g,blue,3,4.74,0,4.22,.77,4);
 box(g,white,3,5.91,0,4.65,.62,4.21);
 for(const k of both)for(let j=-4;j<=4;j++)box(g,blue,j*1.44,2.65,k*2.34,1.19,1.21,.12);
 tower(g,gold,-3,5,0,.84,3.18,.82);
 tower(g,ink,-3,6.53,0,.85,.74,.84);
 tower(g,wood,3,7.58,0,.13,4.17,.12);
 box(g,red,1.64,8.68,0,2.71,1.71,.17)
}
function maiden(g){
 tower(g,ochre,0,.32,0,7.83,1.2,7.8,11);
 box(g,linen,0,2.9,0,10,4.3,6);
 roof(g,clay,0,5,0,10.82,2.26,6.52);
 for(let i=-2;i<=2;i++)box(g,ink,i*1.82,3,3,.95,2.16,.15);
 box(g,cream,2,6,0,3.85,10.54,4.47);
 box(g,wood,2,11,0,5.21,1.3,5.12);
 box(g,blue,2,12.66,0,4,2.3,4);
 roof(g,iron,2,13.84,0,5.32,2.31,5.44);
 blob(g,iron,2,16.47,0,1.22,1.7,1.21);
 tower(g,wood,2,18.9,0,.13,5,.11);
 box(g,red,.25,20,0,3.4,1.97,.14)
}

function temple(g,statues){
 base(g,sand,24,12);
 for(const k of both){
  const p=group(g,6.6*k,0,0);
  frustum(p,sand,0,7.45,0,5.78,14.9,5.17);
  box(p,ochre,0,14.67,0,11,.69,11);
  for(let i=-3;i<=3;i++)box(p,wood,i*1.31,13.4,5.32,.38,.5+.56*cos(i),.14);
  if(statues)for(const j of both){
   const a=group(p,2.42*j,0,6.11);
   box(a,ochre,0,2.19,0,3.43,4.32,3.52);
   blob(a,sand,0,6,0,1.88,3.42,1.61);
   box(a,ochre,0,9.14,0,2.83,3.83,2.53);
   blob(a,cream,0,8.97,.98,1.19,1.72,1.15);
   tower(a,ochre,0,11.51,0,1.32,2.04,.95);
   for(const m of both){
    box(a,sand,m*.76,2.42,1.81,1.36,4.71,1.65);
    pole(a,cream,[m*1.76,7.17,.54],[m*1.56,4.7,2.04],.44)
   }
  }else{
   box(p,clay,0,6.12,5.56,.8,10,.12);
   frustum(p,ochre,0,10,9,1.14,20,.67);
   frustum(p,gold,0,21,9,.72,2,.01)
  }
 }
 box(g,ink,0,4,0,4.2,8,6);
 box(g,ochre,0,8.8,0,5,2,8);
 blob(g,gold,0,8.8,4.1,.79,.79,.24)
}
function pyramid(g,steep=false){
 const h=steep?19:15,r=steep?5:11;
 frustum(g,steep?ochre:sand,0,h/2-1,0,r,h,.09);
 frustum(g,steep?sand:cream,0,h*.87,0,r*.15,h*.15,.01);
 if(steep){
  box(g,sand,0,2.45,r,5.34,5.08,3.74);
  box(g,ink,0,1.72,r+1.91,2.1,3.68,.16)
 }
}
function sphinx(g){
 base(g,sand,10,20);
 blob(g,ochre,0,2,-1,4,3.1,7.99);
 for(const k of both)box(g,sand,k*2.22,1.59,5.2,2.81,3.18,8.61);
 box(g,sand,0,5.77,3.32,5.85,5.43,4.62);
 blob(g,cream,0,5.61,5.07,1.94,2.53,1.71);
 for(const k of both){
  for(let i=0;i<7;i++)box(g,ochre,k*2.71,3.88+i*.71,5.66,1.41,.37,.29);
  box(g,ink,.78*k,6.11,6.71,.63,.22,.24)
 }
 box(g,sand,0,4.82,6.67,.62,1.19,.57);
 frustum(g,ochre,0,8.69,3.32,3.36,1.6,1.74)
}
// Articulated herds. One shared batch per body, head and leg type.
function wildlife(type){
 const elephant=type==='elephant',tall=type==='giraffe',zebra=type==='zebra',camel=type==='camel';
 const fur=elephant?0x8894ae:tall?0xffc75b:zebra?linen:0xd29955;
 const body=group(null),head=group(null),leg=group(null),footprint=group(null);
 const height=elephant?2.24:tall?2.9:zebra?1.4:2;
 const reach=elephant?1.93:tall?1.26:1.36;
 const r=elephant?1.19:tall?.63:.53;
 shade(footprint,0,.09,0,r*1.45,reach*1.34,.35);
 blob(body,fur,0,0,0,r,r*1.12,reach,11);
 if(camel){
  for(const k of both)blob(body,fur,0,.42,k*.47,.47,.6,.48);
  box(body,red,0,.77,0,1.1,.28,1.71);
  for(const k of both){
   box(body,red,k*.53,.22,0,.08,1,1.66);
   box(body,aqua,k*.58,-.16,0,.09,.19,1.66);
   box(body,cream,k*.61,.32,0,.07,.46,.46).rotation.x=.77
  }
 }
 const hr=tall?2.43:camel?1.45:1.03;
 if(elephant){
  blob(head,fur,0,.51,.65,1.08,1.14,1.06,10);
  for(const k of both){
   blob(head,fur,k*.93,.46,.55,.98,1.14,.37,10);
   blob(head,0x9e92ab,k*1.11,.5,.73,.67,.9,.21,9);
   pole(head,linen,[k*.51,.05,1.17],[k*.51,-.61,1.96],.128);
   pole(head,linen,[k*.51,-.61,1.96],[k*.47,-.46,2.38],.106);
   blob(head,ink,k*.58,.64,1.51,.1,.09,.07)
  }
  pole(head,fur,[0,.62,1.27],[0,-.66,1.99],.37);
  pole(head,fur,[0,-.63,1.97],[0,-1.59,2.08],.27);
  pole(head,fur,[0,-1.55,2.08],[0,-1.69,2.52],.22)
 }else{
  const a=hr*.46;
  pole(head,fur,[0,-.07,0],[0,hr,a],tall?.34:.3);
  blob(head,fur,0,hr,a+.28,.37,.39,.58);
  blob(head,zebra?ink:cream,0,hr-.15,a+.67,.3,.22,.41);
  if(!camel)pole(head,ink,[0,.23,-.23],[0,hr+.13,a-.21],.14);
  for(const k of both){
   blob(head,ink,k*.32,hr+.06,a+.4,.067,.077,.086);
   blob(head,fur,k*.24,hr+.32,a,.126,.31,.111).rotation.z=-k*.52;
   if(tall){
    pole(head,wood,[k*.13,hr+.23,a+.26],[k*.14,hr+.61,a+.22],.052);
    blob(head,wood,k*.14,hr+.67,a+.22,.093,.089,.09);
    for(let j=0;j<6;j++)blob(head,ochre,k*.32,.08+j*.39,j*.18,.07,.14,.19,6)
   }
  }
 }
 if(tall||zebra)for(let j=-3;j<=3;j++)for(const k of both){
  const x=k*r*Math.sqrt(1-(j*.26)**2);
  if(tall)blob(body,ochre,x,.17*sin(j*5),j*.31,.061,.22,.16,6);
  else box(body,ink,x,0,j*.32,.066,.89,.111).rotation.x=.35*sin(j*4)
 }
 const w=elephant?.34:.15;
 tower(leg,fur,0,-height*.48,0,w*1.17,height,w*.79);
 tower(leg,elephant?iron:ink,0,-height+.14,0,w*1.13,.3,w*1.12);
 pole(body,fur,[0,0,-reach*.8],[0,-.81,-reach*1.18],.06);
 blob(body,ink,0,-.84,-reach*1.18,.08,.24,.1);
 return {body:batch(body),head:batch(head),leg:batch(leg),footprint:batch(footprint),height,reach,r}
}
function herd(type,k,n){
 const model=wildlife(type);
 return (holder,add)=>{
  const {body,head,leg,footprint,height,reach,r}=model;
  const part=(g,m,x,y,z)=>{
   const node=group(g,x,y,z);node.data=m.data;node.range=225;return node
  };
  for(let i=0;i<n;i++){
   const start=(i-(n-1)/2)*7.48,side=(i%3)-1;
   const animal=group(holder,side*3.5,0,start);
   animal.scale.setScalar(i%3===2?.77:1.35);
   animal.rotation.y=-k*(.88+.12*sin(i*7));
   part(animal,footprint,0,0,0);
   const torso=part(animal,body,0,height,0);
   const neck=part(torso,head,0,0,reach*.6);
   const limbs=[];
   for(const a of both)for(const b of both)limbs.push([a*b,part(animal,leg,a*r*.6,height,b*reach*.54)]);
   add(t=>{
    const u=t+i*1.74,swing=.18*cos(u*3);
    animal.position.z=start+2.26*sin(t*.44);
    torso.position.y=height+.043*sin(u*6);
    neck.rotation.x=.22+.19*cos(u*2.27);
    neck.rotation.y=.2*sin(u*.93);
    for(const [dir,limb] of limbs)limb.rotation.x=swing*dir
   })
  }
 }
}
function flamingos(g){
 for(let j=-5;j<=5;j++){
  const p=group(g,1.66*j,0,sin(j*3)*2+cos(j*1.89));
  p.rotation.y=j*.71;
  for(const k of both)pole(p,wood,[k*.11,0,0],[k*.18,1.65,0],.044);
  blob(p,0xff89ae,0,1.66,0,.44,.49,.84);
  blob(p,0xff6387,0,1.65,-.33,.46,.38,.71);
  pole(p,0xff95b2,[0,1.76,.38],[0,2.43,.89],.118);
  pole(p,0xff95b2,[0,2.43,.89],[0,3.21,.57],.097);
  blob(p,0xff95b2,0,3.25,.68,.21,.23,.28);
  blob(p,ink,0,3.22,.97,.114,.13,.19)
 }
}
function cloth(g){
 for(const k of both)box(g,wood,k*7,3.86,0,.22,9,.22);
 for(let j=0;j<15;j++){
  const p=i=>[i-7.5,8.1-1.35*sin(PI*i/15),0];
  const a=p(j),b=p(j+1),d=.3*cos(j*4);
  pole(g,wood,a,b,.064);
  quad(g,[cobalt,red,gold,white,jade][j%5],a,b,[b[0]-.11,b[1]-1.62,d],[a[0],a[1]-1.4,d])
 }
}
function uprights(g){
 for(const k of both){
  tower(g,red,k*10.15,10,0,.27,25,.21);
  tower(g,gold,k*10.15,21.93,0,.48,1.67,.04);
  tower(g,gold,k*10.15,19.94,0,.39,.28,.39)
 }
}
function festoon(g,lanterns){
 const cord=i=>[i*1.45,-2.35+.048*i*i,0];
 for(let j=-7;j<7;j++){
  const a=cord(j),b=cord(j+1);
  pole(g,ink,a,b,.07);
  if(lanterns){
   const x=a[0]+.73,h=(a[1]+b[1])*.5;
   blob(g,red,x,h-1.08,0,.68,.83,.67);
   tower(g,gold,x,h-.22,0,.37,.34);
   tower(g,gold,x,h-1.86,0,.32,.25);
   tower(g,clay,x,h-2.34,0,.12,.72)
  }else{
   const c=[gold,red,white,cobalt,jade][(j+7)%5];
   quad(g,c,a,b,[b[0]-.18,b[1]-1.83,.41],[a[0]+.12,a[1]-2.11,.68])
  }
 }
}
function tea(g){
 for(let j=-2;j<=2;j++){
  for(const k of both)box(g,wood,k*7,1,2.73*j,.22,3.8,.21);
  box(g,leaf,0,2.37,2.73*j,15.1,1.31,1.93);
  box(g,green,0,3,2.73*j,15.2,.72,1.96);
  for(let i=0;i<5;i++)blob(g,purple,i*3-6,1.84,2.73*j+.88,.33,.54,.36,6)
 }
}
function pyramidField(g){
 for(const i of [-1,0,1]){
  const p=group(g,i*8,0,-abs(i)*6);
  p.scale.setScalar(i===0?1.11:.73);
  pyramid(p,true)
 }
}
function windmill(g){
 for(const k of both){
  pole(g,iron,[k*3,-3,0],[0,14,0],.15);
  pole(g,iron,[k*2,2,0],[-k*.64,10,0],.12)
 }
 box(g,red,2.72,14,0,5.71,2.32,.36)
}
function pinwheel(g){
 for(let j=0;j<15;j++){
  const p=group(g);p.rotation.z=j*TAU/15;
  box(p,j%3?white:iron,0,2.87,0,.96,3.35,.1).rotation.y=.39;
  pole(p,wood,[0,0,0],[0,2,0],.069)
 }
 blob(g,red,0,0,0,.69,.69,.63)
}
// Individual set pieces are cached as local mesh data. The scene keeps a
// single transform per building and only articulates animals near the racer.
function town(g){
 for(let i=-2;i<=2;i++){
  const p=group(g,i*4.41,0,0),h=6.8+2*cos(i*3);
  box(p,[0xff8ca6,aqua,gold,0x79db9f,0xea5844][i+2],0,h*.5-1,0,4.36,h+2,6);
  box(p,white,0,h+.22,0,4.6,.45,6.32);
  box(p,wood,0,1.64,3.1,1.25,3,.21);
  for(const k of both)for(const y of [2,4.3]){
   box(p,white,k*1.36,y,3.12,1.12,1.36,.22);
   box(p,ink,k*1.36,y,3.22,.86,1.13,.16)
  }
 }
}
function tents(g){
 for(const k of both){
  const x=k*5.4;
  tower(g,ochre,x,1.18,0,4.1,5,4.1,10);
  tower(g,cream,x,5.52,0,5.3,4.2,.15,12);
  box(g,wood,x,1.75,4,2,3.6,.2);
  box(g,red,x,3,4,.24,1,.34)
 }
}

function huabiao(g){
 for(const k of both){
  const p=group(g,k*11.62,0,0);
  box(p,red,0,4,0,1.28,8,1.28);
  tower(p,gold,0,8.26,0,1.27,1.61,.05);
  for(let i=0;i<3;i++){
   pole(p,wood,[0,5.8,0],[-k*2,5.8,0],.15);
   blob(p,red,-k*2.1,4.94-i*1.43,0,.82,.74,.81);
   tower(p,gold,-k*2.1,4.28-i*1.43,0,.42,.29,.4)
  }
 }
}
function kenyanTower(g){
 tower(g,clay,0,10,0,5.56,28,5.56,16);
 for(let j=0;j<10;j++)tower(g,ink,0,2+j*2.31,0,5.61,1.53,5.61,16);
 for(let j=0;j<16;j++)box(g,sand,5.55*sin(j*PI/8),12,5.55*cos(j*PI/8),.38,26,.38);
 tower(g,cream,0,24,0,6.22,2,7.72,16);
 tower(g,blue,0,26,0,7.7,1.95,7.7,16);
 tower(g,white,0,27.63,0,7.72,1.42,8.48,16);
 tower(g,ochre,7,2.77,-3,5.1,8.5,.12,14)
}
function pyramidTower(g){
 tower(g,cream,0,12,0,3.2,31,2.69,12);
 tower(g,cream,0,30,0,2.61,6,5.02,12);
 for(const k of both)for(let i=0;i<9;i++){
  const a=TAU*i/9;
  for(let j=0;j<6;j++){
   const p=t=>[3.18*cos(a+t*.392*k),t*4.8,3.18*sin(a+t*.392*k)];
   pole(g,ochre,p(j),p(j+1),.11)
  }
 }
 tower(g,ink,0,34,0,4.98,1.86,4.98,14);
 tower(g,sand,0,35.35,0,5.24,.93,4.88,14);
 tower(g,white,0,38,0,.41,5,.12)
}
function village(g){
 const p=group(g,-5,0,0);
 box(p,sand,0,4.5,-1,10,9,7);roof(p,clay,0,9,-1,11,3,8);
 for(let j=-1;j<2;j++)scallop(p,ink,j*3,0,2.61,1.21,4.83);
 const q=group(g,5.46,0,-1);tower(q,linen,0,4,0,4,9,4);
 dome(q,0,8.44,0,4,jade)
}
function parliamentary(g){
 base(g,ochre,23,11);
 box(g,sand,0,4,0,21,8,9);
 for(let j=-5;j<=5;j++){
  const x=j*1.84;
  box(g,white,x,4,4.8,1.01,8.81,.67);
  box(g,ink,x+.83,4,4.6,.65,6.55,.14)
 }
 roof(g,leaf,0,8,0,22,2.74,10.44);
 dome(g,0,9,0,4.35,jade)
}
function confluence(g){
 for(let i=0;i<16;i++){
  const w=5+12.26*sin(i*PI/15);
  box(g,0x479ce4,-1+i*.22,i*1.94,0,w,2.08,8+sin(i*.2)*4.2);
  box(g,white,-1+i*.22,i*1.94+.83,0,w+.37,.22,8.23+sin(i*.2)*4.2)
 }
}
function caravanserai(g){
 fortress(g,ochre);dome(g,0,8,0,5.5,sand)
}

function pagoda(g){pavilion(g,4,4.96,red)}
function arch(g){
 for(const k of both){
  const a=group(g,k*7.6,0,0);
  box(a,linen,-k*1.76,8,0,5.91,20,8).rotation.z=k*.25;
  box(a,aqua,-k*1.32,11,4.04,1.2,13,.29).rotation.z=k*.25
 }
 box(g,linen,0,17,0,12.42,5.5,8);
 box(g,jade,0,18,4.04,8,.74,.21)
}

// Visitors enter via the historic mining streets with canopied shopfronts.
// The road then sweeps down a race-only cutting to a ledge by the mine lake.
function mineStreet(g){
 const trim=0x683929;
 for(let i=0;i<3;i++){
  const p=group(g,8.5*(i-1),0,0),c=[0xfdf4d5,0xb45236,0xffcb75][i],roof=[0x316458,0x737875,0x933632][i];
  const h=i===1?7.2:4.4;
  box(p,c,0,h/2-2,0,8.4,h+4,7);
  for(const k of both){
   box(p,roof,2.18*k,h+1,0,4.99,.22,7.65).rotation.z=-k*.48;
   for(const x of [1.67,3])for(let y=1.96;y<h;y+=3.42){
    box(p,linen,x*k,y,3.57,1.31,1.96,.22);
    box(p,ink,x*k,y,3.65,1.02,1.73,.25);
    box(p,linen,x*k,y,3.82,1.1,.1,.13)
   }
  }
  box(p,trim,0,1.51,3.62,1.54,3.03,.22);
  box(p,roof,0,3.34,4.8,8.5,.31,3.2).rotation.x=.22;
  box(p,c,0,h+.83,3.6,8.2,2.2,.21);
  box(p,trim,0,h+1.97,3.6,8.4,.27,.36);
  box(p,trim,0,h+.8,3.8,7.78,1.7,.24);
  for(let j=-2;j<=2;j++){
   box(p,linen,2*j,1.57,6,.18,3.39,.18);
   if(Math.abs(j)!==2)for(const k of both)box(p,linen,2*j+k*.37,2.68,6,.14,1,.16).rotation.z=-.96*k
  }
  box(p,0xeacca6,0,-.33,4.75,8.47,.99,3.64)
 }
}
function bigHole(root,s,place){
 mineLake(root,s);
 for(let i of [-1,1]){
  place(factory,s+i*251,-21,1.22,.75);
  const p=place(mineStreet,s+i*340,-23,.94,1.1);
  for(let j=0;j<3;j++){
   sign(p,['HOTEL','DIAMONDS','BAKERY'][j],7.58,1.62,wood,linen).position.set((j-1)*8.5,j===1?8:5.2,4.02)
  }
 }
 const f=frame(s),g=group(root,f.pos.x+94,RIM+1.3,f.pos.z);
 const rig=group(g,107,0,-11);rig.rotation.y=-1.57;rig.scale.setScalar(2.3);factory(rig);
 const rig2=group(g,89,-1,46);rig2.rotation.y=-1.57;factory(rig2);
 for(let i=-1;i<=1;i++){
  const row=group(g,97-abs(i)*10,0,-36+i*16);row.rotation.y=-1.57+.21*i;row.scale.setScalar(.64);mineStreet(row)
 }
 batch(g).range=475;
 const gate=along(root,s-301);
 const lattice=group(gate);
 for(const k of both){
  for(const x of [8.71,10.1])box(lattice,ink,x*k,4,0,.33,10,.48);
  for(let i=0;i<6;i++)box(lattice,i%2?iron:ochre,k*9.41,.18+i*1.49,0,.27,2.1,.26).rotation.z=i%2?.75:-.75
 }
 box(lattice,iron,0,8.32,0,20.64,3.18,.63);
 batch(lattice).range=350;
 sign(gate,'THE BIG HOLE',17.52,2.62,0x45322e,cream).position.set(0,8.32,.36);
 const gem=group(gate,0,11.26,0);
 for(let i=0;i<8;i++){
  const point=(j,h,r)=>[r*sin(j*PI/4),h,r*cos(j*PI/4)];
  const a=point(i,0,2.31),b=point(i+1,0,2.31);
  quad(gem,i%2?0x2cebf4:0xecffff,a,b,point(i+1,.94,1.47),point(i,.94,1.47));
  faces(gem,i%2?0x009bbe:0x22d8e9,[a,b,[0,-1.81,0]],[0,1,2])
 }
 batch(gem).range=325;
 const guide=group(root);
 for(let i=0;i<49;i++){
  const u=i*7.72-184,stone=along(guide,s+u,-11.4);
  for(let j=0;j<4;j++){
   const y=1.14*j,shade=[0x8f5037,0xac6b4c,0xd98f5d,0xb57e5b][(i+j)%4];
   tower(stone,shade,.24*sin(i*j)-j*.42,y+.15,0,1.66+sin(j*i)*.46,2.2,1.11,5).rotation.y=i
  }
 }
 for(let u=-198;u<201;u+=23){
  const p=along(guide,s+u,-9.4);
  box(p,wood,0,.9,0,.29,2.3,.25);
  box(p,ink,0,2.13,0,2.06,1.77,.21);
  for(let k of both)box(p,gold,.06,2.13+k*.39,.17,1.07,.37,.16).rotation.z=-.66*k;
 }
 batch(guide).range=250
}
// The Three Dikgosi monument has three bronze figures on separate granite
// plinths, backed by a semicircle of stone panels. Echo the blue/white/black
// national colours on the mall opposite, alongside the white Parliament arches.
// Local bus ranks: ordinary white kombis, the blue-and-white Addis taxis
// and hand-painted Nairobi matatus. These are parked away from the lane.
function bus(g,c,trim,painted=false){
 const w=painted?1.37:1.15,roof=painted?3.1:2.67;
 box(g,c,0,roof*.5+.29,0,w*2,roof-.37,6.1);
 box(g,trim,0,1.15,0,w*2+.06,.29,6.17);
 box(g,painted?trim:linen,0,roof,0,w*2+.06,.25,6.2);
 box(g,ink,0,roof-.75,3.07,w*1.82,1.12,.14);
 box(g,iron,0,.56,3.16,w*2,.32,.27);
 box(g,gold,0,.71,3.34,.82,.29,.11);
 for(let k of both){
  box(g,0xfff5df,.78*k,1,3.15,.51,.27,.17);
  for(let i=-2;i<=2;i++){
   box(g,ink,k*w,roof-.76,i*1.17,.13,1.12,1);
   if(painted)box(g,i%2?gold:aqua,k*(w+.12),1.16,i*.96,.13,.36,.86).rotation.x=.71
  }
  for(let j of both){
   tower(g,ink,k*w,.55,1.92*j,.55,.48,.55,11).rotation.z=PI/2;
   tower(g,white,k*(w+.25),.55,1.92*j,.29,.12,.29,10).rotation.z=PI/2
  }
 }
}
function chief(g,i){
 const bronze=0x715543,deep=0x413736,glint=0xa6835e;
 box(g,0xbe8e6d,0,.83,0,2.82,2.17,2.7);
 box(g,0x755443,0,1.98,0,3.03,.27,2.91);
 box(g,0x282e35,0,1,1.4,2.1,1.14,.12);
 for(const k of both){
  const x=.43*k;
  box(g,deep,x,2.34,.15,.61,.36,1.3);
  pole(g,deep,[x,2.43,-.11],[x*.84,4.79,0],.345)
 }
 tower(g,bronze,0,5.96,0,1,2.67,1.1,10).scale.z=.68;
 if(i) tower(g,bronze,0,4.73,0,1.18,1.49,.96,10).scale.z=.7;
 for(let k of both){
  const elbow=[k*1.21,5.97,k*i<0?.53:.11];
  const hand=[(k*i>0||!i&&k>0)?k*.63:k*1.18,(i===1&&k===1)?6.35:i===0&&k>0?5.91:4.9,.94];
  pole(g,bronze,[k*.86,7,0],elbow,.34);
  pole(g,deep,elbow,hand,.27);
  blob(g,glint,...hand,.26,.33,.32);
  pole(g,glint,[k*.5,7.33,.48],[0,6.06,.8],.1)
 }
 tower(g,deep,0,7.46,0,.38,.72);
 blob(g,bronze,0,7.98,0,.58,.74,.63,10);
 blob(g,deep,0,8.41,-.12,.62,.46,.63,10);
 blob(g,glint,0,7.98,.62,.15,.21,.14);
 for(let k of both)blob(g,deep,k*.22,8.12,.58,.12,.07,.09);
 if(i!==1)blob(g,deep,0,7.57,.38,.42,i?.46:.3,.37)
}
function dikgosi(g){
 base(g,iron,21,13);
 for(let j=0;j<3;j++)box(g,0xd9c2a6,0,.21+j*.3,0,20-j*1.18,.31,11-j*1.18);
 for(let i=-1;i<=1;i++){
  const p=group(g,i*5,1,1-abs(i)*.7);p.rotation.y=-i*.17;
  chief(p,i)
 }
 for(let i=-3;i<=3;i++){
  const p=group(g,i*2.89,.6,-5+.27*i*i);p.rotation.y=-i*.21;
  box(p,0xb67455,0,1.75,0,2.63,3.52,.57);
  box(p,sand,0,3.55,0,2.8,.25,.77);
  tower(p,wood,0,1.98,.32,.95,.27,.95,12).rotation.x=PI/2
 }
}
function parliament(g){
 base(g,ochre,26,14);
 box(g,cream,0,5,-1,24,11,10);
 box(g,iron,0,10.55,-1,24.66,.56,10.56);
 box(g,white,0,11.91,-2,14,2.52,7);
 box(g,blue,0,11.84,-2,14.13,1.12,7.1);
 for(let i=-3;i<=3;i++){
  const x=i*3.35;
  box(g,0x325067,x,4,4.1,3.14,7.8,.31);
  box(g,linen,x,3.15,4.33,3.32,.26,.27);
  for(let k of both)box(g,white,x+k*1.58,3.36,6,.31,6.99,.87);
  for(let j=0;j<8;j++){
   const a=(j+.5)*PI/8;
   box(g,white,x+1.55*cos(a),6.81+2.68*sin(a),6,.86,.69,.89).rotation.z=a
  }
  box(g,white,x,9.92,6,3.42,.71,1.26)
 }
 for(let j=0;j<2;j++){
  const k=j?1:-1;
  const p=group(g,k*10.9,0,7.47);pole(p,iron,[0,0,0],[0,15,0],.12);
  box(p,0x77caff,-2.1,13.62,0,4.2,2.38,.13);
  box(p,linen,-2.1,13.62,.07,4.2,.91,.11);
  box(p,ink,-2.1,13.62,.12,4.2,.56,.11)
 }
}
function kgale(g){
 const r=seeded(66);
 for(let i=-6;i<=6;i++){
  const x=i*5.3,y=28-abs(i)*3+r()*6,w=9+r()*5;
  tower(g,0x93704f,x,y*.25,0,w*1.49,y*1.25,w*.33,7);
  for(let j=0;j<4;j++)blob(g,j%2?0x435c36:0x788838,x,y*.8-j*3,j*3.76+3,w*.57,2+r()*2,w*.45,6)
 }
 for(let j=0;j<2;j++)pole(g,iron,[j*3,21,0],[j*3,41+j*5,0],.23)
}
function produce(g){
 for(let i=-2;i<=2;i++){
  const p=group(g,i*4.42,0,cos(i));
  for(const x of both)for(const z of both)box(p,wood,x*1.9,1.37,z*1.29,.13,3.8,.12);
  box(p,ochre,0,.64,0,4.08,1.44,2.84);
  const c=[0xfad534,0xee5e46,0x008c9e,0xfa9a31,0x294889][i+2];
  for(const k of both)box(p,c,0,3.17,k*.94,4.3,.21,2.3).rotation.x=k*.28;
  for(let j=-1;j<=1;j++){
   const q=group(p,j*1.21,1.72,.41);
   tower(q,wood,0,0,0,.36,.49,.59);
   tower(q,j<0?red:j?gold:green,0,.45,0,.59,.43,.17)
  }
 }
}
function freedom(g){
 base(g,sand,11,8);
 box(g,0x9c6147,0,2,0,5,4,4);
 box(g,ink,0,2,2,3,2,.18);
 const b=0x62493d;
 tower(g,b,0,8.43,0,1.04,3.91,1.86,9).scale.z=.7;
 blob(g,b,0,11,0,.78,1.17,.77);
 for(let k of both){
  pole(g,b,[k*.58,7,0],[k*2.12,4.2,0],.57);
  pole(g,b,[k*1.37,9.83,0],[k*3.26,10.24,.49],.51);
  pole(g,b,[k*3.26,10.24,.49],[k*4.1,12.31,.75],.46);
  blob(g,b,k*4.1,12.32,.75,.58,.69,.53);
  for(let i=0;i<4;i++){
   const x=(3.91-i*.47)*k,y=11.6-i*i*.13;
   for(let j=0;j<6;j++){
    const p=t=>[x+.46*cos(t*TAU/6),y+.26*sin(t*TAU/6),1.17];
    pole(g,iron,p(j),p(j+1),.097)
   }
  }
 }
}
// Bridges carry the actual racing surface. The Zambezi arch is below deck,
// the five steel spans at Lanzhou are above it and the Amu Darya is open.
function crossing(g,site){
 const falls=site==='Victoria Falls',yellow=site==='Lanzhou';
 const c=falls?0x4c6456:yellow?0x555e65:0x8aadb2;
 for(let k of both){
  const x=k*8.45;
  for(let j=-68;j<=68;j+=4)box(g,c,x,.37,j,.29,2.39,.27);
  box(g,c,x,-.78,0,.74,1.61,140);
  if(falls){
   const arch=i=>[x,-2.5-.0065*i*i,i];
   for(let i=-64;i<64;i+=8){
    const a=arch(i),b=arch(i+8);
    pole(g,c,a,b,.72);
    pole(g,c,a,[x,-1,i],.35);
    pole(g,c,a,[x,-1,i+8],.22);
    pole(g,c,a,[-x,b[1],i+8],.27)
   }
  }else{
   for(let i=-42;i<68;i+=28)box(g,0x808589,k*6,-5,i,3.6,8,3.4);
   if(yellow)for(let span=-2;span<=2;span++){
    const beam=i=>[x,7+4.9*sin(i*PI/8),span*28+(i-4)*3.5];
    for(let i=0;i<8;i++){
     const a=beam(i),b=beam(i+1);
     pole(g,c,a,b,.29);
     pole(g,c,a,[x,0,a[2]],.22);
     pole(g,c,a,[x,.2,b[2]],.17);
     if(i%2===0){
      pole(g,c,a,[-x,a[1],a[2]],.22);
      pole(g,c,a,[-x,beam(i+2)[1],a[2]+7],.15)
     }
    }
   }
  }
 }
 for(const k of both){
  const end=group(g,0,0,k*69);
  box(end,falls?0x725041:0x926341,0,-23,0,151,45,7);
  for(const dir of both)for(let j=0;j<7;j++){
   const h=6+j+7*sin(j*1.7)**2,x=dir*(76+15*j),z=k*(4+3*j);
   const tint=falls?0x687845:yellow?0x8c794b:0xc98948;
   tower(end,tint,x,h*.34-12,z,23,h+37,8,7);
   if(j%3===1)for(let l=0;l<4;l++){
    const v=x+4*l-6,y=h*.84+5.8;
    tower(end,wood,v,y+1.97,z,.44,5,.33,5);
    blob(end,leaf,v,y+4,z,2,3,2,6)
   }
  }
  for(let i=-8;i<=8;i++){
   if(!i)continue;
   const h=falls?4+3.6*cos(i*i):1.3;
   tower(end,falls?0x82574c:0x99733c,i*10.7+Math.sign(i)*5,-22+h*.5,0,6.46,44+h,5.46,6);
   if(falls)for(let n=0;n<3;n++){
    const x=i*10.7+Math.sign(i)*5+2.35*(n-1),height=h+3+sin(i*n);
    tower(end,wood,x,height*.5,0,.49,height,.32,6);
    blob(end,n%2?leaf:0x50843b,x,height,0,3.76,2.15+n*.61,3.88,7)
   }
  }
 }
 if(falls){
  const rng=seeded(836);
  for(let j=-22;j<=22;j++){
   const w=-44+11*sin(j*.158),z=3*j;
   box(g,wood,w-6,-14,z,9,51,4.4);
   box(g,leaf,w-6,11.78,z,10,2.5,4);
   for(let i=0;i<3;i++){
    const y=12+rng()*2.81;
    box(g,[0x72c9eb,0xcff9ff,0x55bdd7,white][Math.floor(rng()*4)],w-1+rng()*3,-24+y/2,z+i,2.71,y+49,1.48,0,-1).rotation.z=.08;
   }
   blob(g,j%2?0xbfefff:white,w+4,-20+5*rng(),z,7,11,5.7,7)
  }
 }
}
function ankara(g){
 base(g,ochre,26,18);
 for(let j=0;j<5;j++)box(g,cream,0,.24+j*.42,0,26-j*.62,.53,19-j);
 box(g,0x785a42,0,6,-1,18,8,11.5);
 for(let k of both){
  for(let j=0;j<8;j++)box(g,0xf1cc85,(j-3.5)*2.86,6,k*6.32,1.12,8,1.12);
  for(let j=1;j<13;j++)box(g,0xf1cc85,k*10,6,(j-6.5)*.97,1.12,8,.54)
 }
 box(g,sand,0,10.51,0,21.48,1.56,14.14);
 box(g,cream,0,11.32,0,21.61,.31,14.23)
}
function kalyan(g){
 const ochre=0xc68244;
 tower(g,ochre,0,13,0,4.61,29,2.88,20);
 for(let j=0;j<12;j++){
  const r=4.67-(j*2.29+1.61)*.059;
  tower(g,j===11?jade:sand,0,j*2.29+.11,0,r,.57,r,20);
  tower(g,wood,0,j*2.29+.61,0,r-.02,.14,r-.02,20)
 }
 tower(g,sand,0,28,0,2.91,2,4.13,18);
 tower(g,ochre,0,30.76,0,4.1,3.62,4.1,18);
 for(let i=0;i<16;i++){
  const p=group(g);p.rotation.y=i*PI/8;
  box(p,wood,0,30.8,4.05,1,2.52,.12);
  tower(p,sand,0,30.87,4.18,.09,2.54,.09,5);
 }
 tower(g,sand,0,32.78,0,4.37,.72,4.37,18);
 tower(g,ochre,0,33.66,0,4,1.26,2.68,18)
}
function kyzKala(g){
 frustum(g,ochre,0,1.63,0,10.42,7,8.61);
 for(const k of both)for(let i=-5;i<=5;i++){
  const h=7+2*sin(i*.69+k);
  for(const x of both)tower(g,i%2?0xd79a5f:0xd49153,x===1?i*1.54:k*8,5+h*.5,x===1?k*8:i*1.54,.98,h,.86,8)
 }
}
function chorsu(g){
 tower(g,cream,0,2,0,10,5.7,10,20);
 tower(g,blue,0,3.69,0,10.15,1.79,10.15,20);
 blob(g,jade,0,4.72,0,10.34,7.56,10.34,20);
 for(let i=0;i<20;i++){
  const q=group(g);q.rotation.y=i*PI/10;
  box(q,white,0,2,9.94,.48,4.71,.59);
  for(let j=0;j<5;j++){
   const a=t=>[0,4.72+7.62*sin(t*PI/10),10.36*cos(t*PI/10)];
   pole(q,i%2?gold:aqua,a(j),a(j+1),.14)
  }
 }
 tower(g,cream,0,12.26,0,1.48,.6,1.48,12)
}
function bell(g){
 base(g,iron,22,22);
 box(g,iron,0,4,0,20,8,20);
 for(let i=0;i<4;i++){
  const p=group(g);p.rotation.y=i*PI/2;
  box(p,ink,0,2,10.1,5,4,.22);
  tower(p,ink,0,4,10.1,2.49,.31,2.49,14).rotation.x=PI/2;
  for(let j=-4;j<=4;j++)box(p,white,j*2.26,8.73,9.86,.26,2,.37);
  box(p,white,0,9.32,9.86,20.14,.26,.33)
 }
 pavilion(group(g,0,8,0),3,8.62,0x15775b)
}

export function caravan(root,id,stops){
 const models=new Map(),fauna=new Map(),animated=[];
 function anchor(s,x,angle=0,size=1,height=0){
  const p=along(root,s,x,height);
  p.rotation.set(0,p.rotation.y+angle,0);p.scale.setScalar(size);
  return p
 }
 function place(model,s,x,size=1,yaw=-Math.sign(x)*.51,h=-.18,range=360){
  if(!models.has(model)){
   const g=group(null);
   model(g);models.set(model,batch(g).data)
  }
  const p=anchor(s,x,yaw,size,h);p.data=models.get(model);p.range=range;
  return p
 }
 function animate(s,fn){animated.push({s,fn})}
 function animals(s,kind,k=1,n=4){
  const key=kind+'-'+k+'-'+n;
  if(!fauna.has(key))fauna.set(key,herd(kind,k,n));
  const p=anchor(s,k*17.3,0,1.12,-.12);
  const f=frame(s);p.rotation.set(f.pitch,f.yaw,f.bank,'YXZ');
  p.moving=true;
  fauna.get(key)(p,fn=>animate(s,fn))
 }
 function peak(s,name,offset,distance){
  const p=place(g=>massif(g,name),s,offset,1,0,-2,596);
  p.position.addScaledVector(frame(s).dir,distance)
 }
 function wind(s,k){
  place(windmill,s,k*16,1,-k*.36);
  const a=place(pinwheel,s,k*16,1,-k*.36,13.87);
  a.moving=true;a.position.z+=.33;
  animate(s,t=>a.rotation.z=-t*1.7)
 }
 const camelTrain=s=>animals(s,'camel',-1,5);
 function boat(model,s,x,scale,heading,water=-2.61){
  const p=place(model,s,x,scale,heading,water);
  p.moving=true;
  const origin=p.position.clone(),yaw=p.rotation.y;
  animate(s,t=>{
   const d=4.2*sin(t*.3);
   p.position.set(origin.x+cos(yaw)*d,origin.y+.09*sin(t*1.8),origin.z-sin(yaw)*d);
   p.rotation.z=.04*sin(t*1.3);
   p.rotation.x=.027*cos(t*2)
  })
 }
 const easternBazaar=g=>stall(g,red),turquoiseMarket=g=>stall(g,jade),spiceMarket=g=>stall(g,gold);
 function market(s,k){
  const shops=[easternBazaar,turquoiseMarket,spiceMarket];
  for(let n=0;n<3;n++)place(shops[n],s+7.11*n,k*14.22,1.04,-1.26*k,.04,180)
 }
 function silk(name,s){
  switch(name){
   case 'Istanbul':
    place(mosque,s+64,-23,.88);place(maiden,s+59,25,.96,-.62,-2.61);
    boat(ferry,s+28,20,.73,-.84);
    birds(s+79,place,animate);break;
   case 'Ankara':
    place(g=>mast(g,0),s+49,24);place(ankara,s+23,-26,.98);
    place(g=>bus(g,red,white),s-43,-13,1.28,.24,0);break;
   case 'Cappadocia':
    place(chimneys,s+43,-23,1.12,.77);place(chimneys,s-29,25,1.22,-1.04);
    place(chimneys,s+63,36,1.59,-.72);place(chimneys,s-52,-26,1.17,.78);
    for(let j=0;j<9;j++){
     const k=j%2?1:-1,a=s-68+j*29,y=17+9*cos(j*1.33);
     const p=place(g=>balloon(g,[red,aqua,purple,0xf57912][j%4]),a,k*(17+cos(j)*5),.72+j*.092,0,y,525);
     p.moving=true;
     const height=p.position.y;
     animate(a,t=>{p.position.y=height+1.74*sin(t*.51+j);p.rotation.y=t*.23+j})
    }
    break;
   case 'Erzurum':
    place(g=>madrasa(g,'erzurum'),s+46,24,1,-.9);
    place(cloth,s-32,-19);market(s+14,-1);break;
   case 'Mount Ararat':
    peak(s,name,-85,140);place(yurt,s+32,17);place(g=>yurt(g,blue),s+54,23,.76);
    place(cloth,s-44,21);break;
   case 'Tabriz':
    place(bazaar,s+47,-23);place(g=>iwan(g,blue,sand,1),s-43,24,.79);
    market(s+19,1);camelTrain(s+148);break;
   case 'Tehran':
    place(arch,s+38,24);place(g=>mast(g,1),s+57,-23);
    place(g=>bus(g,green,white),s-34,-13,1.18,.03,0);break;
   case 'Mashhad':
    place(g=>iwan(g,jade,linen,2),s+42,-24);place(village,s-36,22);
    market(s+14,1);break;
   case 'Merv':
    place(sanjar,s+47,-23,1.13,.83);
    place(kyzKala,s-22,24,.97);place(caravanserai,s+64,28,.97);camelTrain(s+147);break;
   case 'Turkmenabat':
    place(g=>crossing(g,name),s,0,1,0,0);place(g=>bazaar(g,jade),s-92,-24,.69);
    birds(s-24,place,animate);break;
   case 'Bukhara':
    place(kalyan,s+52,20);place(g=>iwan(g,jade,sand,1),s+53,-24,1,.86);
    place(village,s-41,22);place(bazaar,s-31,-20,.73);break;
   case 'Samarkand':
    place(g=>madrasa(g,'ulughbek'),s+37,-27,1.15,.8);
    place(g=>madrasa(g,'sherdor'),s+52,27,1.19,-.79);
    place(g=>iwan(g,blue,cream,0),s-37,25,.96,-1.17);
    place(cloth,s-41,-21);birds(s+48,place,animate,false);break;
   case 'Tashkent':
    place(g=>mast(g,2),s+48,23);place(g=>bazaar(g,aqua),s-36,21,.76);
    place(chorsu,s+25,-20);market(s-54,-1);break;
   case 'Fergana':
    place(bazaar,s+31,-22,.88);
    for(let j=-3;j<=3;j++){
     const a=s+j*21;
     place(silkRack,a,15.43,1,-1.01);
     const bolt=place(atlasSilk,a,15.43,1,-1.01,5.04);
     bolt.moving=true;
     animate(a,t=>{bolt.rotation.x=.13*sin(j+t*2.9)-.13})
    }
    place(tea,s+148,-17,.71);break;
   case 'Osh':
    peak(s,name,-65,176);
    place(yurt,s+34,-18,1.43);place(g=>yurt(g,aqua),s+59,-24);
    place(cloth,s-29,-20);place(g=>rocks(g,wood),s+47,24,.94);market(s-41,1);break;
   case 'Irkeshtam Pass':
    peak(s,name,65,176);place(yurt,s+24,-18);place(cloth,s+49,-20);place(cloth,s-39,21);break;
   case 'Kashgar':
    place(g=>madrasa(g,'kashgar'),s+43,24,1,-.92);place(bazaar,s-33,-23);
    market(s+34,-1);camelTrain(s+155);break;
   case 'Kucha':
    place(g=>grotto(g,'kizil'),s+42,-27,1,1.26);
    place(g=>rocks(g,clay),s-29,23,.86);break;
   case 'Turpan':
    place(hearth,s+52,24,1,-.82);place(hearth,s-43,-25,1,.81);
    for(let n=-2;n<=2;n++)place(tea,s+n*15,17,.81,-1.46);
    place(tea,s+32,-22);camelTrain(s+154);break;
   case 'Dunhuang':
    place(crescentBank,s,49,1,-PI/2);place(pagoda,s+47,37,1.06);
    place(g=>grotto(g,'mogao'),s+31,-26,1,1.39);
    place(g=>pavilion(g,2,5),s-48,33,.95);break;
   case 'Jiayuguan':
    place(g=>gate(g,false),s+37,0,1,0);place(huabiao,s-45,0);break;
   case 'Lanzhou':
    place(g=>crossing(g,name),s,0,1,0,0);place(whitePagoda,s+92,-24,.97);place(huabiao,s-84,0);
    birds(s+17,place,animate);break;
   case 'Maijishan':
    place(g=>grotto(g,'maiji'),s+41,-27,.98,1.34);place(pagoda,s+51,18,.66);break;
   case "Xi'an":
    place(g=>gate(g,true),s-72,0,1,0);place(bell,s-25,-26,1);
    place(huabiao,s+14,0);market(s-45,1);break;
  }
 }
 // The route follows the Kalahari, the Zambezi, the East African Rift and the Nile.
 function cape(name,s){
  switch(name){
   case 'Cape Town':
    peak(s,name,-75,176);
    place(town,s+34,-19,.77,.56);
    place(town,s+60,-20,.8,.95);
    boat(dhow,s+72,32,.98,-.78);boat(ferry,s+43,23,.92,-.73);
    birds(s+61,place,animate);break;
   case 'Great Karoo':
    wind(s-39,1);wind(s+47,-1);place(g=>{
     for(let i=0;i<2;i++){
      const a=group(g,-6+i*12,0,0);
      box(a,linen,0,1.35,0,11.7,4.96,7.34);
      for(let k of both){
       box(a,0x6b938c,0,4.77,k*1.98,12.1,.32,4.86).rotation.x=k*.44;
       box(a,0x245c56,k*3,1.86,3.71,1.55,1.66,.25)
      }
      box(a,0x29564f,0,1.69,3.71,1.73,3.55,.23);
      box(a,0x6b938c,0,3.58,4.97,11.96,.31,3.2).rotation.x=.17;
      for(let j=-2;j<=2;j++)box(a,white,2.79*j,1.54,6,.17,3.59,.17)
     }
    },s+31,22,.87);break;
   case 'Kimberley':
    bigHole(root,s,place);break;
   case 'Gaborone':
    place(kgale,s+38,-93,1.46,.28,-5,515);
    place(dikgosi,s+21,-21,1.24,.68);
    place(parliament,s+46,26,1,-.71);
    place(produce,s-29,19,.86,-.79);
    place(g=>bus(g,white,0x4978b2),s+64,-11.53,1.14,.08,0);
    place(g=>bus(g,white,0x4978b2),s+75,-11.53,1.14,.08,0);break;
   case 'Makgadikgadi':
    birds(s+44,place,animate);
    place(baobab,s+44,-21,1.19);place(g=>{
     tower(g,0xc4e5df,0,.29,0,12,.18,12,16).scale.z=6.8;
     flamingos(group(g,0,.38,0))
    },s+32,23);
    animals(s+151,'zebra',-1);break;
   case 'Chobe':
    place(baobab,s-43,-21);animals(s-22,'elephant',1);animals(s+43,'elephant',-1,5);
    animals(s+149,'giraffe',1,3);break;
   case 'Victoria Falls':{
    place(g=>crossing(g,name),s,0,1,0,0);
    for(let j=0;j<25;j++){
     const v=s-52+j*4.2;
     const p=place(g=>{
      for(let i=0;i<5;i++)blob(g,i%2?white:0xb1eaff,sin(i)*1.21,cos(i*j),cos(i*2.6)*1.51,.87,.82,1.14,6)
     },v,-28+cos(j)*5,1,0,-7+sin(j)*3,215);
     p.moving=true;const h=p.position.y;
     animate(v,t=>{
      const u=(t*.32+(.618*j))%1;p.position.y=h+u*10;
      p.scale.setScalar(3.17*sin(PI*u))
     })
    }
    break
   }
   case 'Livingstone':
    place(produce,s+49,21);place(tents,s-28,-23);market(s-44,1);animals(s+143,'elephant',-1,3);break;
   case 'Lusaka':
    place(freedom,s+34,18,1.21);place(parliamentary,s-43,-24);place(produce,s+34,-22,.8);break;
   case 'Serenje':
    place(baobab,s+24,20,1.26);place(baobab,s-52,-22);place(baobab,s+51,-19,.89);
    place(tents,s-16,21,.74);animals(s+146,'zebra',-1,3);break;
   case 'Mbeya':
    place(tents,s+56,23,.85);place(tea,s+34,-20);place(tea,s-42,19,.86);
    place(tea,s+150,-16,.63);break;
   case 'Dodoma':
    place(parliamentary,s+43,-24);place(g=>bazaar(g,green),s-34,23);place(tea,s+32,19,.77);break;
   case 'Tarangire':
    place(baobab,s-37,22,1.18);animals(s-23,'elephant',-1);
    place(baobab,s+31,-24);animals(s+43,'zebra',1);animals(s+151,'giraffe',-1,3);break;
   case 'Kilimanjaro':
    peak(s,name,55,188);animals(s+39,'giraffe',-1,5);place(baobab,s-29,-22);
    animals(s+151,'zebra',1,3);break;
   case 'Nairobi':
    place(kenyanTower,s+46,-24);place(produce,s+28,24,.94);
    for(let i=0;i<3;i++)place(g=>bus(g,[0xa44add,0x00aba9,0xe14227][i],gold,true),s-47+i*14,21,1.31,-.84,0);
    animals(s+145,'giraffe',1);break;
   case 'Mount Kenya':
    peak(s,name,75,152);place(tents,s+37,24);animals(s-38,'zebra',1);break;
   case 'Marsabit':
    place(tents,s+53,-22);animals(s+25,'camel',1);place(baobab,s-41,-23);break;
   case 'Rift Valley':
    place(flamingos,s+43,20,1.08,-.28,-2.69);
    place(flamingos,s-35,21,1.31,-.17,-2.71);
    boat(dhow,s+53,31,.87,-.56);place(tents,s-32,-22);birds(s+42,place,animate);break;
   case 'Addis Ababa':
    place(g=>{
     office(g,0x4c7b98,31,10);
     blob(g,white,5,3,3,7.73,4.5,7.71,12);
     tower(g,blue,5,3,3,7.85,2,7.84,12)
    },s+48,-23);place(g=>bazaar(g,leaf),s-43,23);place(produce,s+37,23,.77);
    place(g=>bus(g,blue,white),s-34,-14,1.2,.43,0);break;
   case 'Gondar':
    place(g=>{
     fortress(g,0x967554);
     for(const k of both){
      tower(g,wood,k*10,12.66,2,2.84,3,.14);
      tower(g,0x957057,k*8,7,-4,2.45,15,1.4)
     }
     box(g,ochre,0,10,0,13,7,7);
     for(let x of [-4.55,4.55]){
      tower(g,0xb39169,x,7,-1,2.82,17,2.59,14);
      tower(g,0x654b36,x,17,-1,2.91,3,.09,14)
     }
     for(let i=-4;i<=4;i++)box(g,ochre,i*1.43,13.85,3,.63,.94,.63);
     for(let j=-2;j<=2;j++)scallop(g,ink,j*2.6,9,3.66,.83,1.85)
    },s+43,-24,1.12,.82);place(tents,s-34,21);market(s-58,-1);break;
   case 'Khartoum':
    place(union,s,31,1,0,.18);
    boat(dhow,s-31,42,.71,-.59,.23);boat(dhow,s+23,48,.84,-.48,.24);
    place(confluence,s+46,21,.76);place(village,s-34,-23);place(g=>bazaar(g,red),s+37,-24,.83);
    animals(s+150,'camel',1);break;
   case 'Meroe':
    place(pyramidField,s-43,-24);place(pyramidField,s+47,24,.93);animals(s+36,'camel',-1);break;
   case 'Abu Simbel':
    place(g=>{sandstone(g);temple(g,true)},s+39,-27,1.11,1.03);place(g=>rocks(g,sand),s-39,23,.73);break;
   case 'Aswan':
    boat(dhow,s-39,22,.94,-.63);boat(dhow,s+37,26,1.3,-.5);
    place(town,s+45,-24);boat(dhow,s+69,39,.77,-.63);birds(s+11,place,animate);break;
   case 'Luxor':
    for(let j=-5;j<=5;j++)for(const k of both)place(avenue,s+j*13,k*12.9,.89,-k*PI*.5,.11,215);
    place(g=>temple(g,false),s+37,25);
    place(g=>{
     base(g,ochre,22,12);
     for(const k of both)for(let j=-2;j<=2;j++){
      tower(g,sand,j*4,6,k*4,1.61,12,1.29);
      tower(g,ochre,j*4,12,k*4,1.43,1,1.98)
     }
     box(g,sand,0,13,0,21,1.5,12)
    },s-46,-24);animals(s+141,'camel',-1);break;
   case 'Giza':
    place(pyramid,s-51,-25,1.16,-.27);
    place(pyramid,s-16,-24,.88,-.27);
    place(pyramid,s+24,-25,1.19,-.27);
    place(sphinx,s+46,23,1.22,-.93);animals(s+141,'camel',-1);break;
   case 'Cairo':
    place(pyramidTower,s-43,-18);
    boat(dhow,s-57,-55,1.31,.54,-2.5);boat(dhow,s+14,-49,1.42,.31,-2.5);
    place(mosque,s-23,24,.91);place(village,s-76,24,.9);
    place(g=>bazaar(g,red),s+23,-24,.86);break;
  }
 }
 const flags=g=>festoon(g,false),lanterns=g=>festoon(g,true);
 for(const stop of stops){
  (id===18?silk:cape)(stop.name,stop.s);
  const chinese=['Dunhuang','Jiayuguan','Lanzhou','Maijishan'].includes(stop.name);
  if(chinese||['Erzurum','Bukhara','Samarkand','Osh','Irkeshtam Pass'].includes(stop.name)){
   const s=stop.s+150;
   place(uprights,s,0);
   const arch=place(chinese?lanterns:flags,s,0,1,0,20.17);
   arch.moving=true;
   animate(s,t=>{arch.rotation.x=.19*cos(t*2.36)})
  }
 }
 return (time,q)=>{
  for(const {s,fn} of animated)if(abs(q.s-s)<560)fn(time)
 }
}
