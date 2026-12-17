// The Pacific run. Landmarks use road stations so both lines of travel
// see the same physical buildings, harbours and bridge structure.
import {group,box,cyl,ball,quad,rod,ring,faces,batch,PI,TAU,V} from './render.js';
import {pacificStops} from './seaside.js';
import {frame} from './track.js';
import {seeded,stamp,ribbonBatch} from './ribbons.js';
import {sign} from './coastsign.js';

const {cos,sin,sqrt,abs}=Math,both=[-1,1],sea=-3.5;
const white=0xfffcf0,cream=0xffe2a7,slate=0x263f50,steel=0x8298a2,teal=0x116c76,glass=0x163e56;
const gold=0xf6b327,red=0xd33835,timber=0xa5663e;
function station(root,s,x,y){
 const f=frame(s),p=f.at(x);
 const g=group(root,p.x,y??f.at(Math.sign(x)*8).y,p.z);
 g.rotation.y=f.yaw;
 return g
}
function plate(g,text,x,y,z,w,h,c=teal,yaw=0){
 const p=sign(g,text,w,h,c,white);
 p.position.set(x,y,z);p.rotation.y=yaw;p.range=190
}
function bevel(g,c,a,b,r=.12){rod(g,c,a,b,r,.025,5)}
function paint(g,c,x,y,z,w,h,d){
 // An outward facing facade strip or ribbon of glazing.
 const a=[x,y,z],b=[x+w,y,z+d];
 quad(g,c,a,b,[x+w,y+h,z+d],[x,y+h,z]).gloss=.055
}

function city(root,plots,seed=200){
 const random=seeded(seed);
 for(const [s,x,w,h,style=0] of plots){
  const g=station(root,s,x),d=w*(.76+random()*.34),floors=Math.ceil(h/4);
  const c=[0x346480,0x38717f,0x14486c,0x5191ac,0x244d65][style];
  const trim=[0xc8d5cf,0xfff3da,0x1f3d5e,0xb5eaee,0xe2e2da][style];
  box(g,c,0,(h-8)/2,0,w,h+8,d,0,.29);
  const dz=h/floors;
  for(const k of both){
   for(let j=0;j<floors;j++){
    const y=j*dz;
    const ledge=style===1?1.34:style===4?.92:.33;
    const col=j===floors-1&&style===2?gold:trim;
    paint(g,col,-w/2,y,k*(d/2+.07),w,ledge,0);
    paint(g,col,k*(w/2+.07),y,-d/2,0,ledge,d);
    if(random()<.7){
     const u=(random()-.5)*.6;
     const light=random()<.42?0xf5d593:0x80b9c6;
     paint(g,light,k*(w/2+.05),y+1.44,d*u,0,1.48,d*.13);
     paint(g,light,w*u,y+1.44,k*(d/2+.05),w*.17,1.42,0);
    }
   }
   for(let j=-2;j<=2;j++){
    const bw=j%2===0?.44:.19;
    paint(g,trim,k*(w/2+.15),-2,d*j*.23-bw/2,0,h+2,bw);
    paint(g,trim,w*j*.23-bw/2,-2,k*(d/2+.15),bw,h+2,0)
   }
  }
  box(g,trim,0,h,0,w+.83,1.2,d+.58);
  box(g,steel,0,h+.54,0,w*.43,2.5,d*.62);
  if(style===2){
   box(g,0xd8aa4c,-w*.144,h-4,0,w*.74,14,d+.45,0,.42);
   box(g,red,w*.32,h-8,0,.87,16,d+.64);
   box(g,white,w*.27,h+1,0,.52,17,.52)
  }
  if(style===3){
   cyl(g,0x7aa9bf,0,h+5,0,w*.47,11,w*.19,10,.36);
   for(const side of both)bevel(g,white,[side*w*.48,h-4,0],[0,h+19,0],.33);
   cyl(g,white,0,h+20,0,.52,29,.22,7);
   ball(g,red,0,h+34.5,0,.53,.53,.53,-1,6)
  }
  batch(g).range=390
 }
}

function melbourne(root){
 // The warm brick arches, clocks and green copper dome of Flinders Street.
 const wall=0xe8a348,brick=0xab5636,roof=0x4c8e79;
 const g=station(root,104,-35);g.rotation.y-=.58;
 box(g,wall,0,4,0,20,18,51);
 box(g,roof,0,13,0,19,3.3,50);
 for(const s of both){
  for(let j=0;j<5;j++){
   const z=s*(9.08+j*3.55);
   box(g,brick,10.01,5,z,.48,15,3.12);
   for(let h of [2,8.33]){
    box(g,glass,10.33,h,z,.26,4,2.36);
    box(g,cream,10.53,h,z,.08,4,.18);
    box(g,cream,10.55,h+.89,z,.09,.16,2.41)
   }
  }
 }
 for(let y of [5.48,11.42,13.17])box(g,cream,10.54,y,0,1,.49,51.5);
 const hall=group(g,11,0,0);hall.rotation.y=PI/2;
 box(hall,wall,0,7.7,0,15.3,17.2,5.84);
 box(hall,slate,0,3.77,3,11.82,7.66,.52);
 cyl(hall,glass,0,8.14,3.03,5.71,.32,5.71,28).rotation.x=PI/2;
 for(let i=0;i<13;i++){
  const a=i*PI/12;
  bevel(hall,cream,[0,8.1,3.33],[5.81*cos(a),8.1+5.81*sin(a),3.33],.095)
 }
 box(hall,brick,0,6.18,3.39,12.11,3.83,.34);
 for(const k of both){
  box(hall,cream,6.72*k,8.1,2.83,1.62,16,2.54);
  cyl(hall,roof,6.72*k,17.08,2.83,1.21,3.28,.18,8)
 }
 for(let i=-4;i<=4;i++){
  cyl(hall,slate,i*1.31,5.51,3.67,.636,.14,.636,12).rotation.x=PI/2;
  cyl(hall,white,i*1.31,5.51,3.78,.505,.12,.505,12).rotation.x=PI/2;
  bevel(hall,slate,[i*1.31,5.51,3.87],[i*1.31+.41*cos(i),5.51+.41*sin(i),3.87],.043)
 }
 box(hall,roof,0,4.28,4.68,15.22,.38,3);
 cyl(hall,roof,0,16.44,0,6.93,1.51,7.15,20);
 ball(hall,roof,0,17,0,6.73,6.41,6.73,.22,18);
 cyl(hall,cream,0,23.59,0,1.63,2.7,1.63,10);
 cyl(hall,roof,0,25.15,0,1.84,2.21,.12,10);
 cyl(hall,gold,0,26.89,0,.12,2.57,.12,6);
 batch(g).range=310;
 plate(g,'FLINDERS STREET',14.89,7.32,0,11.43,1.48,0x754026,PI/2);
 // A heritage green-and-cream tram on its own rails, out of the racing line.
 const tram=station(root,161,-12.73),pine=0x09544e;
 box(tram,pine,0,1.7,0,3.8,2.73,16.79);
 box(tram,cream,0,3.23,0,3.92,2.66,16.85);
 box(tram,0xf4e7ce,0,4.41,0,4.22,.42,17.39);
 box(tram,roof,0,4.68,0,3.01,.38,15.68);
 for(let s of both){
  box(tram,gold,0,1.72,8.41*s,3.8,.14,.1);
  for(let x=-1;x<=1;x++)box(tram,glass,1.16*x,3.04,s*8.43,1.01,1.82,.08);
  ball(tram,0xffffcc,0,1.25,8.41*s,.41,.41,.24,-1,8);
  box(tram,slate,0,.42,8.42*s,3.5,.44,.76);
  for(let j=-5;j<=5;j++)box(tram,j%4===0?0x214852:0x315465,s*1.97,2.99,j*1.45,.06,1.69,1.25);
  for(let z of [-5,-3,3,5])cyl(tram,slate,1.78*s,.58,z,.574,.41,.574,9).rotation.z=PI/2;
  bevel(tram,slate,[s,4.9,1],[s,6.09,-1.51],.079);
  bevel(tram,slate,[s,6.09,-1.51],[s,7.21,0],.079);
  box(tram,steel,1.45*s,.071,0,.13,.18,32)
 }
 box(tram,slate,0,7.21,0,2.73,.18,.2);
 bevel(tram,slate,[0,7.29,-16],[0,7.29,16],.04);
 for(let z of [-16,16]){
  bevel(tram,slate,[-3,-1,z],[-3,7.7,z],.11);
  bevel(tram,slate,[-3,7.45,z],[.47,7.29,z],.08)
 }
 batch(tram).range=196
}

// Shells sweep up from the granite podium. Each strip is a continuous
// curved roof with cast seams, an opening rim and a glazed end.
function opera(root){
 const g=station(root,2006,61,sea);
 g.rotation.y+=.48;
 for(let i=0;i<8;i++)box(g,i%2?0xc88f69:0xe0b48c,0,i*.75-.13,0,47-i,.9,87-i*1.79);
 for(const k of both){
  for(let j=-8;j<=8;j++)box(g,glass,k*20.97,4.18,j*4.2,.32,1.63,3.76);
  for(let j=-3;j<=3;j++)box(g,glass,j*4.8,4.18,k*38.57,4.29,1.51,.24)
 }
 for(let n=0;n<10;n++)box(g,0xe9caa4,-21.15-.49*n,5-.42*n,17,.72,.83,18);
 function shell(x,z,dir,w,h,d){
  const patch=(u,v)=>{
   const reach=1-v*v,edge=abs(v);
   const canopy=sin(u*PI*.48);
   return [x+w*v*(.47+.86*u),5.41+h*(reach*canopy+.022),
    z+dir*d*(u*(1-.42*edge)+.22*reach*sin(PI*u))]
  };
  const roof=[],ix=[],shade=[];
  for(let i=0;i<=10;i++){
   for(let j=0;j<=16;j++){
    const n=roof.length;
    roof.push(patch(i/10,(j-8)/8));
    shade.push(j===8?white:j<8?0xfff9e9:0xd6e5ed);
    if(i&&j)ix.push(n-18,n-1,n,n-18,n,n-17)
   }
  }
  if(dir<0)ix.reverse();
  faces(g,shade,roof,ix,.15);
  for(let j=-8;j<8;j++){
   const a=patch(1,j/8),b=patch(1,(j+1)/8);
   const down=p=>[p[0],5,p[2]-dir*.14*(p[1]-5)];
   quad(g,j%2?0x144a64:0x173952,a,b,down(b),down(a)).gloss=.12;
   bevel(g,white,a,b,.33);bevel(g,timber,a,down(a),.104)
  }
  for(let i=1;i<=6;i++){
   const a=patch((i-1)/6,0),b=patch(i/6,0);
   bevel(g,white,a,b,.24)
  }
 }
 for(const k of both){
  const x=k*9.76,f=k>0?.81:1;
  shell(x,8,-1,7.14,29*f,18);
  shell(x,-5.03,-1,6.88,19*f,17.23);
  shell(x,-16.9,-1,6.93,12*f,14.37);
  shell(x,5,1,6.93,22*f,19);
  shell(x,18,1,6.07,13*f,12)
 }
 batch(g).range=495
}

function sydney(root){
 const arch=station(root,2070,0);
 const girder=0x273b42,rail=0x637881;
 const chord=(s,t,upper)=>[s*(upper?10.07:9.75),(upper?19:1.04)+(1-t*t)*(upper?29:38),t*87];
 for(const s of both){
  for(let j=-10;j<10;j++){
   const t=j/10,u=(j+1)/10;
   const a=chord(s,t,false),b=chord(s,u,false),c=chord(s,t,true),d=chord(s,u,true);
   bevel(arch,girder,a,b,.94);bevel(arch,girder,c,d,.85);
   bevel(arch,girder,a,c,.42);bevel(arch,girder,j<0?a:c,j<0?d:b,.34);
   bevel(arch,rail,a,[s*9.75,-.5,t*87],.24);
   if(j%2===0){
    bevel(arch,girder,c,chord(-s,u,true),.33);
    if(abs(j)<9)bevel(arch,girder,a,chord(-s,u,false),.26);
   }
   if(s>0)bevel(arch,rail,c,chord(-s,t,true),.38);
   for(const k of both){
    const p=9.16*s,v=t*87+k*.28;
    box(arch,steel,p,1.39,v,.12,3.14,.14)
   }
  }
  for(const k of both){
   const p=group(arch,s*15.83,0,k*94.1);
   box(p,slate,0,-2.42,0,13,5.79,15);
   box(p,0xb9a68e,0,8.81,0,10.2,18,12.5);
   box(p,0xc4b6a2,0,21.23,0,9.44,10,11.58);
   for(let j of both)for(let z of both)
    box(p,0xe4cfac,4.17*j,14,5.19*z,1.42,28,1.87);
   for(let h of [2.7,15.81,23.71,26.4])box(p,0x8c8474,0,h,0,10.24,.52,12.49);
   for(let j=-1;j<2;j++)for(let d of both){
    box(p,slate,j*1.58,19.69,5.89*d,.94,5.4,.31);
    box(p,slate,4.77*d,21.11,j*1.94,.32,3.85,.94)
   }
   box(p,0xd0bfa7,0,27.01,0,10.24,.65,12.59)
  }
  for(const y of [1,2.67])box(arch,girder,9.14*s,y,0,.41,.26,175);
  for(let j=-6;j<=6;j++){
   const p=s*8.71,z=j*13.2;
   bevel(arch,steel,[p,0,z],[p,6.23,z],.12);
   bevel(arch,steel,[p,6.1,z],[p*.8,7.16,z],.12);
   box(arch,cream,p*.79,7.18,z,.98,.22,.43,0,-1)
  }
 }
 batch(arch).range=570;
 opera(root);
 const ferry=station(root,2075,-47,sea);
 ferry.rotation.y-=.43;
 box(ferry,0x175638,0,.3,0,7.9,3.23,28.31);
 for(const s of both){
  for(let i=0;i<6;i++)box(ferry,0x155236,0,.3,s*(14.41+i),7.83-i*1.32,3.13,1.16);
  for(let floor=0;floor<2;floor++){
   const y=2.94+floor*2.36,d=29-floor*4.3;
   box(ferry,gold,0,y,0,7.3,2.25,d);
   for(let i=-4;i<=4;i++)box(ferry,slate,3.67*s,y+.18,d*i*.1,.12,1.32,d*.085);
   box(ferry,white,0,y+1.11,0,7.79,.21,d+1.38)
  }
  box(ferry,gold,0,7.35,s*9,4.2,2.26,4.13);
  box(ferry,glass,0,7.64,s*9,4.29,1.08,4.22);
  box(ferry,white,0,8.41,s*9,4.74,.26,4.6)
 }
 cyl(ferry,0x11583a,0,8.36,0,1.52,3.88,1.42,10);
 batch(ferry).range=320;
 city(root,[[1832,-29,23,50],[1868,-33,21,81,4],[1902,-29,24,57,1],[1934,-39,25,106,3],
  [1896,-72,30,118],[1925,-82,25,78,2],[2217,-34,32,62,1],[2257,-31,23,75,4],[2306,-41,32,85],[2270,-78,32,123,3]]);
 const tower=station(root,1906,-48);
 cyl(tower,0xc5d0c6,0,47,0,2.12,101,1.83,10);
 for(let j=0;j<4;j++){
  cyl(tower,gold,0,82+j*3.88,0,10.23,2.2,10.56,18,.3);
  cyl(tower,slate,0,83.9+j*3.88,0,10.49,1.73,10.51,18)
 }
 cyl(tower,white,0,106,0,1,31,.43,8);
 batch(tower).range=490
}

function canberra(root){
 const h=station(root,908,-59);
 h.rotation.y+=1.05;
 const limestone=0xf3ede1;
 box(h,limestone,0,3,0,68,11,38);
 box(h,0xffffff,0,10.1,19,71,2.1,4);
 for(let i=-13;i<=13;i++){
  box(h,limestone,i*2.5,4.75,20,.88,10.91,1.56);
  box(h,glass,i*2.5,4.27,19.21,2.09,8.44,.29)
 }
 for(let s of both){
  quad(h,0x7fa452,[16*s,11.2,-19],[16*s,11.2,17],[49*s,-2,16],[49*s,-2,-20]);
  for(let k of both)bevel(h,steel,[18*s,9,11*k],[0,33,0],.68)
 }
 cyl(h,white,0,36,0,.28,13,.25,8);
 box(h,0x183173,4.15,39.92,0,8.27,4.14,.08);
 for(let j=0;j<5;j++)ball(h,white,5.85+1.19*cos(1.19*j),40+1.42*sin(1.19*j),.17,.19,.08,-1,5);
 box(h,red,2.21,40.97,.06,.47,1.84,.08);box(h,red,2.16,41,.06,4.25,.38,.08);
 batch(h).range=390;
 plate(h,'PARLIAMENT HOUSE',0,10.16,21.14,22,2,slate);
}


// Prawn, banana and pineapple. Sculpted silhouettes make the landmarks
// easy to spot from the road before their lettering comes into view.
function prawn(root){
 const g=station(root,3477,18.8);
 g.rotation.y-=.46;
 for(const s of both){
  cyl(g,steel,s*3,.34,0,.42,8.92,.32,8);
  bevel(g,steel,[s*3,.62,0],[-3*s,4.81,0],.16)
 }
 box(g,teal,0,4.7,0,13.83,.67,6.3);
 const shell=0xfa663d,pink=0xff9774,tip=0x9c3524;
 for(let i=0;i<9;i++){
  const t=i*.34-.37,x=-1-5.64*cos(t),y=11.1-5.34*sin(t),r=2.69-i*.212;
  ball(g,i%2?shell:pink,x,y,0,r,r*1.09,r*.84,.13,9);
  for(const k of both){
   const base=[x,y-.54,r*.38*k],bend=[x+.62,y-1.46,r*1.07*k];
   bevel(g,pink,base,bend,.19);bevel(g,shell,bend,[x+1.74,y-2,r*.94*k],.12)
  }
 }
 for(let i=-1;i<=1;i++)ball(g,tip,4.4,7.61+i*.18,i*1.42,1.21,2.7,.97,.14,9).rotation.z=i*.61+.22;
 ball(g,shell,-2.91,14.89,0,5.76,3.44,3.01,.18,13).rotation.z=.19;
 ball(g,pink,-1.27,13.27,0,4.33,1.27,2.49,.13,11);
 for(const k of both){
  const eye=[1.79,16.1,1.82*k];
  ball(g,0x18151b,...eye,.68,.66,.69,.42,10);
  ball(g,white,2.12,16.4,2.26*k,.17,.19,.15,.13,6);
  for(let j=0;j<3;j++){
   const a=[j-4,12.49,2.26*k],b=[j-2.73,10.64-j*.63,3*k],c=[j+1.52,10.92-j*.43,3.17*k];
   bevel(g,pink,a,b,.22);bevel(g,shell,b,c,.22);
   bevel(g,pink,c,[c[0]+1.37,c[1]+.82,c[2]-k*.21],.13)
  }
  const antenna=t=>[2.47+5.84*sin(t*2.84),15.58+6.85*t+(k*.41),1.02*k+1.61*t*k];
  for(let j=0;j<13;j++)bevel(g,tip,antenna(j/13),antenna((j+1)/13),.128)
 }
 bevel(g,shell,[-.42,16.41,0],[6.48,17.71,0],.43);
 batch(g).range=300;
 plate(g,'BIG PRAWN',0,3.81,3.26,12.86,2.15,0xa13720)
}

function fruit(root){
 const g=station(root,3123,-21.84);
 g.rotation.y+=.61;
 for(const s of both)cyl(g,timber,s*4,1.44,0,.54,7.46,.49,8);
 const p=t=>[t*9.41,5.48+t*t*5.85,0];
 for(let i=-10;i<10;i++){
  const u=i*.1,r=2.33-1.59*u*u;
  bevel(g,i===-10?timber:gold,p(u),p(u+.1),r);
  const a=p(u),b=p(u+.1);
  bevel(g,0xffe13c,[a[0],a[1]+r*.45,.83*r],[b[0],b[1]+r*.45,.83*r],.37)
 }
 bevel(g,0x67742f,p(1),[10.48,13.69,0],.71);
 batch(g).range=285;
 plate(g,'BIG BANANA',0,5.62,2.58,12.2,2.36,0x13613a);

 const pineapple=station(root,5104,-19.4);
 ball(pineapple,0xd6771c,0,6.05,0,5.7,8.61,5.7,.06,14);
 for(let j=0;j<10;j++){
  const y=.63+j*1.35,r=5.56*sqrt(1-((y-6.05)/8.61)**2);
  for(let k=0;k<14;k++){
   const a=(k+j*.5)*TAU/14;
   const eye=box(pineapple,j%2?0xffab24:0xffc540,r*cos(a),y,r*sin(a),1.25,1.81,1.81);
   eye.rotation.set(.71,-a,0,'YXZ')
  }
 }
 for(let j=0;j<30;j++){
  const a=j*2.4,l=2.42+j*.097,pt=(d,h,b)=>[d*cos(a)+b*sin(a),h,d*sin(a)-b*cos(a)];
  quad(pineapple,j%2?0x337a39:0x619637,pt(.7,12,0),pt(.72*l,14,-1.28),pt(l,22.2-j*.229,0),pt(.67*l,14.45,.84)).gloss=.08
 }
 batch(pineapple).range=278
}

function lighthouse(root,s,x,h,color,big=false){
 const g=station(root,s,x,sea);
 const rock=group(g);
 for(let i=0;i<11;i++){
  const u=i*2.41,d=10.21+sin(i)*6;
  ball(rock,i%2?0x725d4c:0x977052,d*cos(u),-.25,d*sin(u),6.4,3.3+i%3,7,0,7)
 }
 cyl(g,0x9b714e,0,2.2,0,20,6.6,11.7,14,-1.32);
 cyl(g,0x7fac56,0,5.56,0,11.95,.44,11.74,14,-.95);
 cyl(g,white,0,5+h*.5,0,4.04,h,2.41,18);
 for(const y of [6,7,5+h-2,5+h-1.25,5+h])cyl(g,white,0,y,0,y<=7?4.51:3.09,.54,undefined,18);
 for(let j=0;j<4;j++){
  const t=.13+j*.21,r=3.97-t*1.54;
  box(g,slate,0,5+h*t,r,.93,1.95,.26);
  box(g,slate,-r,5+h*t,0,.28,1.95,.93)
 }
 const y=h+5;
 cyl(g,color,0,y+.4,0,3.88,.53,3.88,19);
 cyl(g,glass,0,y+2.69,0,2.07,4.34,2.07,19);
 cyl(g,0xffeb99,0,y+3.04,0,2.09,2.24,2.09,16,-1);
 for(let i=0;i<14;i++){
  const a=i*TAU/14,b=(i+1)*TAU/14,q=(u,l)=>[3.61*cos(u),y+l,3.61*sin(u)];
  bevel(g,color,q(a,.6),q(a,1.83),.053);
  bevel(g,color,q(a,1.83),q(b,1.83),.06);
  if(i%2===0)box(g,color,2.14*cos(a),y+3.1,2.14*sin(a),.14,2.44,.14)
 }
 cyl(g,color,0,y+4.67,0,2.78,.69,2.78,17);
 cyl(g,color,0,y+5.87,0,2.64,1.69,.32,17);
 cyl(g,white,0,y+7.58,0,.094,2.83,.087,7);
 for(const k of big?both:[1]){
  const a=group(g,-1,5.7,7.92*k);
  box(a,white,0,1.9,0,10.62,3.82,5.3);
  for(const d of both){
   box(a,red,0,4.41,d*1.52,11.58,.34,3.34).rotation.x=d*.41;
   box(a,glass,-5.34,2,d,.12,1.44,1.33)
  }
 }
 batch(g).range=395;
 return g
}

function cliffDrive(root){
 // The exposed sandstone of the Illawarra escarpment drops into the
 // surf. It stays on the landward side while the viaduct sweeps out.
 const wall=ribbonBatch(root,585);
 const colours=[0xbfecea,0x534739,0x765747,0xa97954,0xab8057,0x785546,0xb78c65,0x876141,0x728a3d,0x365937,0x4a785b];
 function slice(s){
  const {pos:p}=frame(s);
  const d=46+9*cos(s*.08)+2.35*sin(s*.31)+9*sin(s*.036);
  const h=p.y+42+8*sin(s*.095)+4*cos(s*.131);
  const pt=(x,y)=>V(p.x-d-x,y,p.z);
  return [pt(-7,sea+.13),pt(0,sea+.27),pt(1,1.34+sin(s*.39)),
   pt(4,p.y*.63),pt(7,p.y+7),pt(6,p.y+10),pt(7,p.y+13.26),
   pt(11,h-9),pt(10,h-4.16),pt(13,h),pt(44,h+16),pt(134,h+28)]
 }
 let a=slice(1434);
 for(let s=1438;s<=1686;s+=4){
  const b=slice(s);
  for(let j=0;j<colours.length;j++)
   wall.face(a[j],b[j],b[j+1],a[j+1],colours[j],j===0?-1.46:j<8?-1.32:-.95);
  a=b
 }
 wall.finish();
 for(let i=1448;i<1680;i+=48){
  const g=station(root,i,0);
  bevel(g,steel,[8.44,-1,0],[8.44,6.54,0],.13);
  bevel(g,steel,[8.44,6.54,0],[7.08,7.14,0],.12);
  box(g,white,6.92,7.1,0,1.11,.22,.39)
  batch(g).range=280
 }
 for(let i=1440;i<1680;i+=40){
  const g=group(root);
  for(let j=i;j<i+40;j+=2){
   const a=frame(j),b=frame(j+2);
   for(let h of [.4,1.19]){
    quad(g,white,a.at(8.28,h).toArray(),b.at(8.28,h).toArray(),b.at(8.28,h+.086).toArray(),a.at(8.28,h+.086).toArray())
   }
   bevel(g,steel,a.at(8.28,0).toArray(),a.at(8.28,1.28).toArray(),.064)
  }
  batch(g).range=180
 }
}

function footpaths(root){
 // Kerbs and paving follow the road grade even in the banked city bends.
 for(const [a,b] of [[12,248],[837,992],[1818,1950],[2204,2316],[4090,4410],[4528,4596],[4738,4800],[7260,7398]]){
  const g=ribbonBatch(root,405);
  for(let i=a;i<b;i+=2){
   const p=frame(i),q=frame(i+2),strip=g.between(p,q);
   strip(-8.09,-8.09,0,.16,0xc8c2b4);
   strip(-8.09,-8.46,.16,.16,0xf2e6d2);
   strip(-8.46,-13.54,.16,.161,i%4?0xbeb5a5:0xcfc4b3);
   strip(-13.54,-13.54,.16,-1.6,0x857a6c)
  }
  g.finish()
 }
}


// Surfers' steel arch is a promenade landmark, shifted across the circuit
// at the foot of the resort towers so drivers actually pass below it.
function paradise(root){
 city(root,[[4096,-28,22,38,1],[4146,-32,29,46,1],[4183,-29,24,60,4],[4230,-39,31,91,1],
  [4264,-29,23,64,4],[4332,-34,31,121,3],[4376,-28,24,74,1],[4414,-36,32,92,4],
  [4179,-74,35,79,3],[4246,-79,29,87,4],[4356,-71,32,85,0],[4459,-35,29,54,0]],63);
 const g=station(root,4291,0);
 const t=0x86becc;
 for(const s of both){
  const foot=[s*10.81,-1.4,0];
  box(g,steel,s*10.61,.66,0,2.47,3.88,4.1);
  for(const k of both){
   bevel(g,white,[s*10.81,-1.4,k*1.4],[s*11.37,15.38,0],.29);
   bevel(g,t,[s*10.81,-1.4,k*1.4],[s*9.26,10.04,k*.54],.34)
  }
  for(let j=0;j<4;j++){
   const pt=(n,l)=>[s*10.32*(1-n),8.96+1.74*sin(PI*n*.5),l];
   bevel(g,white,pt(j/4,0),pt((j+1)/4,0),.32);
   bevel(g,steel,[s*11.37,15.38,0],pt(j/4,0),.067);
   bevel(g,steel,[s*10.58,1+j*2,0],[s*9.8,2+j*2,0],.113)
  }
  bevel(g,white,foot,[s*9.45,8.86,0],.18)
 }
 batch(g).range=340;
 for(const k of both)plate(g,'SURFERS PARADISE',0,9.71,.64*k,18.43,2.97,0x005481,k>0?0:PI);
 surfSpot(root,4186);surfSpot(root,4392)
}

function surfSpot(root,s){
 const g=station(root,s,13.34);
 for(const x of both)for(const k of both)bevel(g,white,[x*1.56,-2,k*1.67],[x*1.12,3.49,k*1.41],.16);
 box(g,red,0,4.46,0,4.71,2.49,4.24);
 box(g,glass,0,5.85,0,4.71,1.38,4.24);
 box(g,gold,0,6.68,0,5.64,.33,5.61);
 for(let i=0;i<10;i++)box(g,white,0,-.1+i*.36,4.26-i*.26,1.43,.13,.34);
 for(const k of both){
  const a=group(g,0,0,k*7.3);
  cyl(a,slate,0,2.66,0,.067,6,.067,6);
  for(let i=0;i<6;i++)for(let j=0;j<2;j++){
   const flag=(u,d)=>[u*1.56,sin(u*PI*2)*.1+5.58-.84*d,u*1.81];
   quad(a,j===0?red:gold,flag(i/6,j),flag(i/6,j+1),flag((i+1)/6,j+1),flag((i+1)/6,j))
  }
 }
 for(let j=0;j<3;j++)ball(g,[gold,0x09bbd5,red][j],2.52,1.3,(j-.88)*.74,.178,1.86,.41,.17,8).rotation.z=.19;
 batch(g).range=210;
 plate(g,'SURF RESCUE',-2.4,4.56,0,4,1.12,red,-PI/2)
}

function river(root,animate){
 city(root,[[4530,-26,20,29,4],[4562,-42,24,65,1],[4594,-32,21,37,4],[4684,-45,32,66,0],
  [4754,-34,29,69,3],[4792,-34,19,38,1],[4760,-78,42,57,2],[4711,-84,38,74,4]],53);
 // Story Bridge's angular steel silhouette, assembled along the road curve.
 const green=0x4b7670;
 const g=group(root);
 for(let i=0;i<18;i++){
  const h=i=>3.52+13.72*Math.max(0,1-Math.min(abs(i-4),abs(i-14))*.218);
  for(const k of both){
   const point=(j,t)=>frame(4601+7*j).at(k*9.16,t).toArray();
   const a=point(i,h(i)),b=point(i+1,h(i+1)),c=point(i,0),d=point(i+1,0);
   bevel(g,green,a,b,.52);bevel(g,green,c,d,.48);
   bevel(g,green,c,a,.34);bevel(g,green,i%2?a:c,i%2?d:b,.29);
   if(k>0&&h(i)>9.18)bevel(g,green,a,frame(4601+7*i).at(-9.16,h(i)).toArray(),.43)
  }
 }
 batch(g).range=350;
 // A Ferris wheel, with level gondolas and a riverfront viewing platform.
 const pier=station(root,4746,38,sea);
 pier.rotation.y-=.51;
 cyl(pier,slate,0,.84,0,22,3,21,19);
 cyl(pier,0xcabda5,0,2.47,0,20.4,.37,20.4,19);
 for(const x of both)for(const k of both)bevel(pier,white,[x*12.7,2,k*6],[0,28,k*3.37],.57);
 batch(pier).range=402;
 const hub=group(pier,0,28,0);
 const bucket=group(null);
 box(bucket,white,0,0,0,2.89,2.35,3.41);
 box(bucket,0x225283,0,.22,0,3,1.27,3.47);
 box(bucket,red,0,1.39,0,2.93,.34,3.31);
 batch(bucket);
 for(const k of both){
  ring(hub,white,0,0,k*1.79,21,.47,.08,50);
  ring(hub,white,0,0,k*1.79,18.81,.24,.08,50);
  for(let i=0;i<20;i++){
   const a=i*PI/10;
   bevel(hub,white,[0,0,k*2],[21*cos(a),21*sin(a),k*1.79],.104)
  }
  cyl(hub,teal,0,0,k*2,2.8,2,2.8,13).rotation.x=PI/2
 }
 batch(hub).range=420;
 const pods=Array.from({length:20},(_,i)=>{
  const a=i*PI/10;
  return stamp(hub,bucket,V(21*cos(a),21*sin(a),0),0,1,400)
 });
 animate.push(t=>{
  hub.rotation.z=t*.135;
  for(const pod of pods)pod.rotation.z=-hub.rotation.z
 })
}

function islands(root,s,x,d,h,colour=0x357953,tor=false){
 const g=station(root,s,x,sea);
 const points=[];
 for(let i=0;i<6;i++){
  const heights=tor?[-.32,.17,.26,.67,.95,1]:[-.65,0,.072,.196,.71,1];
  const radii=tor?[1.48,1.33,.97,.69,.53,.41]:[1.22,1.2,.95,.76,.47,.24];
  const row=[];
  for(let j=0;j<17;j++){
   const a=TAU*j/17,crag=1+.18*sin(j*2.25+s)+.12*cos(j*2.84);
   const w=d*radii[i]*crag;
   row.push([w*cos(a)+i*d*.061,h*heights[i]*(.95+.106*cos(i+j)),1.21*w*sin(a)])
  }
  points.push(row)
 }
 const rock=[0x517d56,0x457855,0x7b664f,0x8e714f,0xb9966b],strand=[0x5acdc7,0xffebab,0xf8ce7e,colour,0x438c55];
 for(let i=1;i<points.length;i++)for(let j=0;j<17;j++){
  const a=points[i-1],b=points[i],u=(j+1)%17;
  quad(g,(tor?rock:strand)[i-1],a[j],b[j],b[u],a[u]).gloss=i>2&&tor?-1.32:-.95;
  if(i===5)quad(g,colour,b[j],b[u],[.26*d,h,0],[.2*d,h,0]).gloss=-.95
 }
 batch(g).range=465
}
function sailboats(root,animate){
 const source=[red,gold,0x009cbe,white].map(c=>{
  const g=group(null);
  for(let j=0;j<9;j++){
   const w=.26+2.65*Math.sin((j+.5)*PI/9);
   box(g,white,0,.42,j-4,w,1.35,1.07);
   box(g,teal,0,.69,j-4,w+.04,.35,1.08)
  }
  bevel(g,slate,[0,.92,0],[0,13.74,0],.073);
  for(let j=0;j<8;j++){
   const p=t=>[sin(t*PI)*1.15,2.08+t*11.15,3.76*(1-t)];
   quad(g,j===2||j===3?c:white,[0,p(j/8)[1],0],p(j/8),p((j+1)/8),[0,p((j+1)/8)[1],0])
  }
  quad(g,c,[0,2,-4.86],[0,2,-.36],[0,11,-.36],[0,11,-.36]);
  return batch(g)
 });
 const row=[[1340,69],[2020,-90],[2140,50],[2200,74],[2810,53],[3807,80],[3993,98],[4164,87],[4484,98],
  [5370,82],[6025,73],[6115,49],[6157,65],[6200,53],[6210,91],[6230,45],[6288,74],[6792,94],[7300,92],[7887,72],[7903,61],[7952,67]];
 row.forEach(([s,x],i)=>{
  const f=frame(s);
  const boat=stamp(root,source[i%4],f.at(x).setY(sea),i*2.2,1.02+.41*(i%3),345);
  animate.push(t=>{boat.rotation.z=.074*sin(2.03*t+i);boat.position.y=sea+.26*sin(1.97*t+i)})
 })
}

function palms(root,plots){
 // Leaning coconut palms with divided fronds. Reuse the same geometry.
 const proto=[0,1,2].map(n=>{
  const p=group(null);
  const spine=i=>[.044*i*i,1.3*i-.7,.116*i];
  for(let i=0;i<7;i++){
   bevel(p,0x93725c,spine(i),spine(i+1),.42-i*.026);
   const [x,y,z]=spine(i);
   cyl(p,0x755742,x,y,z,.443-i*.026,.08,undefined,6)
  }
  const [x,y,z]=spine(7);
  for(let i=0;i<12;i++){
   const a=i*2.42+n,L=4.07+.41*sin(i*2.73+n);
   const frond=(u,w,h=0)=>[x+cos(a)*L*u+sin(a)*w,y+u*(5-i*.34)-4.64*u*u+h,z+sin(a)*L*u-cos(a)*w];
   for(let j=0;j<6;j++)for(let k of both){
    const v=j/6,w=(.27+.45*sin(v*PI))*k;
    quad(p,k<0?0x267452:0x63984a,frond(v,0),frond(v+.12,w,-.39),frond(v+.24,.69*w,-.31),frond(v+.182,0)).gloss=0
   }
  }
  for(let i=0;i<3;i++)ball(p,0xa96b28,x+.44*sin(i*2),y-.17,z+.44*cos(i*2),.35,.48,.35,0,6);
  return batch(p)
 });
 for(const [start,end,x,interval] of plots){
  let i=0;
  for(let s=start;s<end;s+=interval){
   const f=frame(s),p=f.at(x).setY(f.at(8*Math.sign(x)).y-.18);
   stamp(root,proto[i++%3],p,f.yaw+sin(s),.88+.45*abs(sin(i)),215)
  }
 }
}

function queenslander(root,s,x,style){
 const g=station(root,s,x);
 g.rotation.y+=PI/2+.07*sin(s);
 const paint=[0x53c6b5,0xf5bf6c,0xe48f84,0x659abc][style],roof=[0x426f75,0xa64a45,0x647982,0x396960][style];
 for(const k of both)for(const x of [-5,0,5])box(g,white,x,.12,k*3.7,.32,4,.32);
 box(g,cream,0,1.87,0,12.2,.41,11.08);
 box(g,paint,0,3.99,-1,11.81,4,8.07);
 for(let i=-2;i<=2;i++){
  box(g,white,i*2.16,3.83,3.13,1.45,2.86,.17);
  box(g,glass,i*2.16,3.81,3.24,1.21,2.54,.17);
  box(g,white,i*2.16,3.57,3.38,1.27,.14,.17)
 }
 for(let i=-3;i<=3;i++)box(g,white,i*1.96,3.79,5.27,.17,3.47,.17);
 for(let i=-12;i<=12;i++)if(abs(i)>3)box(g,white,i*.47,2.53,5.32,.09,1,.1);
 for(const k of both){
  box(g,white,3.72*k,3.12,5.28,4.44,.17,.21);
  box(g,roof,0,6.52,k*3.24,13.4,.34,6.94).rotation.x=.36*k
 }
 for(let i=0;i<7;i++)box(g,timber,0,i*.29,8.25-.38*i,3,.22,.45);
 batch(g).range=219
}

function reef(root){
 // Silver, openwork fish above the Cairns waterfront.
 const g=station(root,7352,22);
 box(g,0x028eab,2,-1.77,0,23,3.23,66);
 box(g,0x51d0d6,2,-.107,0,22.8,.17,65.8,0,-1.42);
 for(let i=0;i<5;i++){
  const f=group(g,-5,4.4+2.21*sin(i*2.64),9.28*i-20);
  f.rotation.y=-1.23+.33*sin(i);
  cyl(f,steel,0,-3.96,0,.107,8.51,.107,6);
  for(let k of both){
   const curve=t=>[5.43*t,2.26*k*sin(.89*(t+1)*PI/2),.24*sin(t*PI)];
   for(let j=-8;j<8;j++)bevel(f,white,curve(j/8),curve((j+1)/8),.15);
   bevel(f,white,curve(1),[8,2.08*k,.2],.17);
   bevel(f,white,[8,2.08*k,.2],[7.44,0,.23],.14)
  }
  for(let j=-6;j<=7;j++)bevel(f,steel,[j*.69,-1.96*sin(PI*(j+7)/16),0],[j*.69+.49,2*sin(PI*(j+7)/16),0],.083);
  ball(f,teal,-3.12,.03,.16,.42,.45,.24,.44,6)
 }
 batch(g).range=308;
 // A paddle steamer and a public pontoon at Port Douglas.
 const dock=station(root,7923,27,sea);
 box(dock,timber,0,2.55,0,36.12,.92,5.18);
 for(let i=-3;i<=3;i++)for(let k of both)cyl(dock,0x785141,i*5.01,1.37,k*2.23,.18,6.54,.18,7);
 const paddle=group(dock,12,0,9);
 box(paddle,0x343941,0,.64,0,8.6,2.3,22);
 box(paddle,white,0,2.9,0,7.5,2.34,20);
 for(let k of both){
  for(let i=-3;i<=3;i++)box(paddle,glass,3.81*k,3,2.51*i,.14,1.33,2.18);
  cyl(paddle,red,4.4*k,1.02,2.3,3.04,1.18,3.04,16).rotation.z=PI/2;
  cyl(paddle,white,0,6,7*k,.17,5.1,.17,6)
 }
 box(paddle,red,0,4.45,0,8.88,.33,21.67);
 cyl(paddle,slate,0,7.23,1.98,.91,5.93,1.12,10);
 cyl(paddle,red,0,9.82,1.98,1.13,1.45,1.27,10);
 batch(dock).range=285
}

export function pacific(root){
 const animate=[];
 pacificStops(root,animate);footpaths(root);
 melbourne(root);
 city(root,[[45,-74,28,74,2],[77,-76,32,92,4],[139,-72,37,109,2],[174,-41,28,60,1],[212,-29,19,79,3],[245,-51,30,45,4],
  [1183,-36,21,26,1],[1215,-28,21,35,1],[1311,-32,19,37,4]]);
 for(const [s,x,w,h,c,tor] of [[495,-128,65,97,0x4e784d],[656,-178,83,103,0x627e51],[855,141,52,64,0x38644e],
  [4966,-168,39,88,0x647752,true],[5093,-182,45,118,0x537949,true],[5182,-188,54,83,0x4a6d41,true],
  [5367,102,46,24,0x4d8b57],[5481,145,72,30,0x608955],[6122,129,41,33,0x377659],
  [6222,244,69,53,0x246152],[6301,144,39,21,0x649a4f],[6655,-137,53,107,0xc77656,true],
  [6693,169,74,51,0x368055],[6813,136,58,34,0x387951],[7530,139,49,22,0x3d8a51],[7678,218,56,42,0x4a9670],
  [7886,142,48,31,0x3c6d42]])islands(root,s,x,w,h,c,tor);
 canberra(root);
 lighthouse(root,1286,43,19,white);
 cliffDrive(root);
 sydney(root);
 lighthouse(root,2488,68,11,slate,true);
 fruit(root);
 prawn(root);
 lighthouse(root,3792,44,32,slate,true);
 paradise(root);
 river(root,animate);
 surfSpot(root,2768);
 surfSpot(root,7019);
 city(root,[[6644,-32,21,26,1],[6698,-26,20,44,1],[6728,-41,24,33,4],[7270,-34,27,23,1],[7314,-37,27,27,1],[7360,-39,29,26,4],[7394,-28,22,21,1]]);
 for(const [a,b] of [[2504,2598],[2727,2805],[3351,3447],[3826,3880],[5673,5810],[6113,6240],[6899,6964],[7866,7980]]){
  for(let s=a;s<b;s+=22)queenslander(root,s,-25.1,s%4)
 }
 palms(root,[[3782,3868,13,16],[4075,4178,12,17],[4203,4272,13.9,19],[4315,4378,12,15],[4407,4496,12.9,16],[4530,4684,-15,17],[5310,5361,15,27],[5451,5477,15,27],[6062,6279,14,19],[6647,6844,12.81,22],[6932,7014,13.6,19],[7036,7104,14,17],[7280,7406,-15.5,16],[7811,7914,12.34,21],[7842,7980,-15.8,21]]);
 reef(root);
 sailboats(root,animate);
 return (t,q)=>{for(const update of animate)update(t)}
}
