// London from the road. The city builder projects the WGS84 anchors below.
// Landmarks use metre-scale measurements. Bridge portals are widened for
// racing, with extra headroom for the chase camera and oncoming sightlines.
import {group,box,cyl,ball,faces,quad,rod,batch,PI,TAU,shade,V} from './render.js';
import {riverLondon} from './londonriver.js';
import {royalLondon} from './londonroyal.js';
import {lettering} from './londonstreet.js';

const sides=[-1,1],slate=0x34425b,deep=0x172b44,white=0xfff9e7,stone=0xe4d4b7,
 ash=0xa79681,grey=0x85899a,gold=0xffc343,red=0xd71932,blue=0x178bd7,iron=0x0765a7,
 green=0x287565,brass=0xd68c36,glass=0x396080,copper=0x487e79;
const {sin,cos,sqrt}=Math;

// Shallow facade details use flat, indexed geometry. This keeps e.g. the
// Palace's hundreds of individual mullions cheap on the software renderer.
function facade(p,x,y,z,angle=0){
 const g=group(p,x,y,z);g.rotation.y=angle;return g
}
function panel(p,c,x,y,z,w,h){
 const l=x-w*.5,r=x+w*.5;
 quad(p,c,[l,y,z],[r,y,z],[r,y+h,z],[l,y+h,z])
}
function arch(p,c,x,y,z,w,h,pointed=false){
 const dx=w*.5,rise=Math.min(dx*(pointed?1.36:1),h*.48),k=y+h-rise;
 faces(p,c,[[x-dx,y,z],[x+dx,y,z],[x+dx,k,z],[x+dx*.7,k+rise*(pointed?.56:.74),z],
  [x,y+h,z],[x-dx*.7,k+rise*(pointed?.56:.74),z],[x-dx,k,z]],
 [0,1,2,0,2,3,0,3,4,0,4,5,0,5,6])
}
function disk(p,c,x,y,z,r,n=18){
 const v=[],tri=[];
 for(let i=0;i<n;i++){
  const a=i*TAU/n;v.push([x+cos(a)*r,y+sin(a)*r,z]);
  if(i>1)tri.push(0,i-1,i)
 }
 faces(p,c,v,tri)
}
// Four sloping sides of a hip or mansard roof, with a variable ridge.
function hip(p,c,x,y,z,w,d,h,w2=0,d2=0){
 const corner=(i,k,top)=>[x+i*(top?w2:w)*.5,y+(top?h:0),z+k*(top?d2:d)*.5];
 for(const s of sides){
  quad(p,c,corner(-s,s),corner(s,s),corner(s,s,true),corner(-s,s,true)).gloss=.02;
  quad(p,c,corner(s,s),corner(s,-s),corner(s,-s,true),corner(s,s,true)).gloss=.02
 }
 if(w2&&d2)quad(p,c,corner(-1,1,true),corner(1,1,true),corner(1,-1,true),corner(-1,-1,true)).gloss=.02
}
function crown(p,x,y,z,r,h){
 cyl(p,brass,x,y+h*.4,z,r,h*.8,.04,6);
 ball(p,gold,x,y+h*.76,z,r*.86,r*.91,r*.86,.09,6);
 cyl(p,gold,x,y+h*.88,z,r*.48,h*.33,.02,6)
}
function flag(p,x,y,z,h,uk=true){
 cyl(p,white,x,y+h*.5,z,.022*h,h,.012*h,6);
 const g=group(p,x,y+.84*h,z);g.scale.setScalar(h*.55);
 // Fold a red saltire and a white saltire over two undulating blue fields.
 for(let i=0;i<3;i++){
  const u=i/3,v=(i+1)/3;
  const at=(w,b,depth)=>[w,b-.12*w,-.07*sin(w*TAU)+depth];
  const strip=(c,dy,a,b,d)=>quad(g,c,at(u,a-dy,d),at(v,b-dy,d),at(v,b+dy,d),at(u,a+dy,d));
  strip(uk?0x16377d:white,.29,0,0,0);
  if(uk)for(const s of sides){
   strip(white,.061,s*(u-.5)*.49,s*(v-.5)*.49,.01);
   strip(red,.023,s*(u-.5)*.49,s*(v-.5)*.49,.02)
  }
  strip(white,.093,0,0,.03);strip(red,.052,0,0,.04)
 }
 for(const [w,c,k] of [[.18,white,.05],[.1,red,.06]])panel(g,c,.5,-.35,k,w,.58)
}
function cross(p,x,y,z,h){
 box(p,gold,x,y+h*.5,z,h*.18,h,h*.15);
 box(p,gold,x,y+h*.65,z,h*.69,h*.17,h*.15)
}
function fluted(p,x,y,z,r,h,c=stone){
 cyl(p,c,x,y+h*.5,z,r,h,r*.87,8);
 for(const k of [0,h-r*.48])box(p,c===stone?white:c,x,y+k+r*.24,z,r*2.54,r*.5,r*2.54)
}

function highTower(p,z){
 const t=group(p,0,0,z);
 // The two masonry legs are visually continuous through the raised arch,
 // but the whole opening stays clear, even in the highest camera view.
 box(t,ash,0,-5.4,0,36,9.2,16);
 for(const i of sides){
  cyl(t,ash,i*17.9,-5.4,0,8,9.2,8,10).scale.x=4;
  box(t,stone,i*13.05,11,0,7.35,22.9,11.8);
  for(const [y,h,c] of [[.56,1.66,ash],[2,.35,white],[8.5,.3,ash],[9,.42,white],[12.72,.61,white]])
   box(t,c,i*13.05,y,0,7.6,h,12.35)
 }
 box(t,stone,0,22,0,33.1,15.8,11.75);
 for(const [y,h,d,c] of [[16,.59,12.1,ash],[16.5,.36,12.6,white],[23.6,.56,12.18,ash],[24.02,.51,12.76,white],[29,.63,12.62,ash],[29.7,.68,13.1,white]])
  box(t,c,0,y,0,33.4,h,d);
 for(const side of sides){
  const q=facade(t,0,0,5.96*side,side===1?0:PI);
  for(const i of sides){
   for(const k of [-1,1]){
    arch(q,deep,13.11*i+k*.88,3,.02,1.16,4.4,true);
    arch(q,glass,13.11*i+k*.88,9.53,.03,.82,2.63,true)
   }
   // Stepped masonry voussoirs above the road and jib supports.
   faces(q,ash,[[i*9.32,10.4,.02],[i*9.32,15.2,.02],[i*2.8,15.2,.02],[i*7.4,12.8,.02]],[0,1,2,0,2,3]);
   rod(q,white,[i*9.31,10.4,.17],[i*7.41,12.82,.17],.29,.03,5);
   rod(q,white,[i*7.41,12.82,.17],[i*3.06,15.04,.17],.29,.03,5);
   box(q,white,9.54*i,5.3,.08,.43,10.5,.36);
   box(q,ash,9.54*i,10.1,.08,1.16,1,.82)
  }
  for(let j=-4;j<=4;j++){
   const x=j*3.06;
   if(j%2===0){
    panel(q,ash,x,17,.08,2.41,5.84);
    for(const i of sides)arch(q,deep,x+i*.48,17.58,.16,.74,3.6,true);
    disk(q,deep,x,21.77,.15,.56,9);disk(q,0x9abbd4,x,21.77,.17,.33,8);
    box(q,white,x,17,.22,2.8,.31,.62)
   }else box(q,white,x,20,.09,.48,6.7,.57);
   arch(q,glass,x,24.47,.08,1.35,3.74,true);
   panel(q,stone,x,24.42,.12,.14,3.23)
  }
  // White shield with the St George's cross and red corner sword.
  const shield=group(q,0,14.67,.6);
  faces(shield,white,[[-1.56,1.72,0],[1.56,1.72,0],[1.3,-.62,0],[0,-1.47,0],[-1.3,-.62,0]],[0,1,2,0,2,3,0,3,4]);
  panel(shield,red,0,-1.27,.03,.59,2.98);panel(shield,red,0,.06,.04,2.87,.55);
  panel(shield,red,-.9,.82,.07,.15,.74);panel(shield,red,-.9,.94,.07,.38,.11);
  for(const j of sides){
   const x=13.68*j;
   const turret=group(q,x,0,-.63);
   cyl(turret,stone,0,24.8,0,1.86,15.21,1.86,8);
   for(const y of [17.61,24.21,30.1,32])cyl(turret,white,0,y,0,2.1,.5,2.1,8);
   for(const y of [19.2,26.6,30.46])arch(turret,deep,0,y,1.89,.84,1.55,true);
   cyl(turret,slate,0,35.82,0,2.25,7.2,.12,8);
   crown(turret,0,39.21,0,.27,2.05)
  }
  for(const x of [-8.2,0,8.2]){
   const d=group(q,x,29.65,-.3);
   box(d,stone,0,1.36,0,3.6,2.72,1.3);
   faces(d,stone,[[-1.8,2.69,.65],[1.8,2.69,.65],[0,5.41,.65]],[0,1,2]);
   arch(d,deep,0,.52,.67,1.52,3.02,true);
   for(const i of sides)rod(d,white,[0,5.49,.65],[i*2,2.69,.65],.24,.02,4);
   crown(d,0,5.49,.65,.18,1.51)
  }
 }
 hip(t,slate,0,30.01,0,30.7,13,9.35,22.33,.5);
 box(t,brass,0,39.36,0,22.9,.35,.55);
 for(let i=-5;i<=5;i++)crown(t,i*2.08,39.5,0,.18,i%5===0?1.92:.94);
 flag(t,0,39.38,0,6.1,z>0)
}
function towerBridge(p,span){
 const offset=span*.147;
 for(const i of sides)highTower(p,i*offset);
 for(const i of sides){
  const x=i*10.15;
  // Pair of blue and white high-level pedestrian lattice walkways.
  for(const y of [22.8,26.67])box(p,iron,x,y,0,2.5,.61,offset*2);
  for(const y of [23.15,26.24])box(p,blue,x,y,0,2.58,.25,offset*2);
  box(p,glass,x,24.76,0,2.31,2.7,offset*2);
  const n=Math.round(2*offset/3.8);
  for(let a=0;a<n;a++){
   const z=offset*(a*2/n-1),z2=offset*((a+1)*2/n-1);
   for(const face of sides)rod(p,white,[x+1.33*face,23.22,z],[x+1.33*face,26.18,z2],.2,.02,4)
  }
  for(const k of sides){
   const begin=offset+3,l=span*.485-begin;
   const stop=t=>[x,1.6+23.4*(1-t)**2.25,k*(begin+t*l)];
   // Suspension chains fall on either side, never over the lifting leaves.
   for(let a=0;a<12;a++){
    const b=stop(a/12),c=stop((a+1)/12);
    rod(p,blue,b,c,.79,.04,7);
    rod(p,white,[x,b[1]+.82,b[2]],[x,c[1]+.82,c[2]],.26,.03,5);
    if(b[1]>2)box(p,iron,x,b[1]/2,b[2],.28,b[1],.31)
   }
   const t=group(p,i*10.3,0,k*span*.48);
   box(t,stone,0,2,0,3.22,5.4,3.5);box(t,white,0,4.36,0,3.48,.49,3.81);
   hip(t,slate,0,4.62,0,3.54,3.54,3.5,.3,.3);
   crown(t,0,8,0,.24,1.34)
  }
  box(p,iron,i*8.93,.65,0,.33,1.48,span);
  for(const y of [.13,1.37])box(p,blue,i*8.93,y,0,.51,.26,span);
  const marks=Math.floor(span/1.81),unit=span/marks;
  for(let k=0;k<marks;k++){
   const z=-span*.5+unit*(k+.5),g=facade(p,i*8.7,0,z,-PI*i/2);
   for(const s of sides)quad(g,white,[-unit*.5,s<0?1.16:.31,.05],[-unit*.5,s<0?1.31:.46,.05],
    [unit*.5,s<0?.46:1.31,.05],[unit*.5,s<0?.31:1.16,.05])
  }
  for(let z=-span*.5+8;z<span*.5-5;z+=16){
   if(Math.abs(Math.abs(z)-offset)<8)continue;
   lamp(p,i*9,z,iron,false)
  }
 }
}
function lamp(p,x,z,c,triple){
 const q=group(p,x,0,z);
 cyl(q,c,0,2.37,0,.15,4.74,.1,6);cyl(q,c,0,1,0,.27,2,.16,7);
 for(const i of triple?[-1,0,1]:[0]){
  const a=i*.55,h=i?4.1:4.9;
  if(i)rod(q,c,[0,3.23,0],[a,h,0],.082,.02,4);
  cyl(q,0xffedaa,a,h+.39,0,.22,.72,.3,5,-1);
  cyl(q,c,a,h+.88,0,.37,.32,.02,6)
 }
}
function lowBridge(p,span,key){
 const west=key==='west',waterloo=key==='waterloo',n=west?7:5;
 const c=west?0x368574:waterloo?0xbeb8b4:0x116364,trim=waterloo?white:gold;
 for(const side of sides){
  const x=9.12*side;
  box(p,c,x,.78,0,.5,.98,span);
  for(const y of [.25,1.24])box(p,trim,x,y,0,.58,.11,span);
  for(let j=0;j<n;j++){
   const z=span*((j+.5)/n-.5),a=span/n;
   // Match seven green gothic arches or five shallower stone/iron spans.
   const g=facade(p,x,0,z,-side*PI/2);
   for(let h=-4;h<=4;h++){
    if(waterloo)panel(g,ash,h*a/9,.31,.27,.18,.85);
    else{
     arch(g,trim,h*a/9,.29,.27,a/12,.93,true);
     arch(g,c,h*a/9,.32,.29,a/14,.78,true)
    }
   }
   for(let h=-5;h<5;h++){
    const u=h*.2,v=(h+1)*.2;
    const e=t=>-(waterloo?1.24:1.39)-(waterloo?2.8:4.43)*(1-sqrt(Math.max(0,1-t*t)));
    quad(g,c,[u*a/2,e(u),0],[v*a/2,e(v),0],[v*a/2,-.14,0],[u*a/2,-.14,0])
   }
   if(j>0&&side>0){
    box(p,stone,0,-6.9,z-a*.5,19,6.5,2.42);
    for(const i of sides)cyl(p,waterloo?stone:c,i*9.2,-5,z-a*.5,1.64,9.76,1.15,8)
   }
   lamp(p,x,z-a*.5,c,west);lamp(p,x,z,c,west)
  }
 }
}

// The Palace of Westminster. The exposed river front has a low rhythm of
// square bays and pinnacles. Only the central spire and corner towers rise
// above it, leaving the Elizabeth Tower legible from the far end of the bridge.
const honey=0xd9a96a,sand=0xf6d694,ochre=0xae7041,lead=0x374258;
function clockDial(p){
 // The restored ironwork on the dials and hands is Prussian blue.
 const ink=0x082d66;
 disk(p,ink,0,0,.15,5.71,32);
 disk(p,gold,0,0,.19,5.31,32);
 disk(p,0xfffae4,0,0,.23,4.94,32);
 for(let i=0;i<12;i++){
  const q=group(p,0,0,.26);
  q.rotation.z=-i*TAU/12;
  const numeral=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][i];
  for(let k=0;k<numeral.length;k++){
   const x=(k-(numeral.length-1)/2)*.45;
   if(numeral[k]==='I')panel(q,ink,x,3.41,.01,.21,1.12);
   else for(const s of sides){
    const w= (numeral[k]==='V'?0:-s*.25)+x;
    quad(q,ink,[w-.093,3.41,.01],[w+.093,3.41,.01],[x+s*.25+.093,4.53,.01],[x+s*.25-.093,4.53,.01])
   }
  }
  panel(q,0xa2b7be,0,.5,.03,.098,2.62);
  panel(q,ink,0,4.67,.03,.21,.26)
 }
 disk(p,ink,0,0,.33,3.24,24);
 disk(p,0xe3f6f5,0,0,.36,3.03,24);
 for(let j=0;j<12;j++){
  const q=group(p);q.rotation.z=j*TAU/12;
  panel(q,0xc5b68a,0,.71,.38,.084,2.33)
 }
 for(const [a,l] of [[.91,2.86],[-1.05,4.31]]){
  const g=group(p);g.rotation.z=a;
  faces(g,ink,[[-.16,-.81,.44],[.16,-.81,.44],[.29,l*.69,.44],[0,l,.44],[-.29,l*.69,.44]],[0,1,2,0,2,3,0,3,4])
 }
 disk(p,ink,0,0,.47,.68,12);disk(p,gold,0,0,.51,.4,12)
}
function elizabeth(p){
 // 96m to the tip. Widened stonework and a bold dial make it readable
 // against the skyline while moving at racing speed.
 box(p,honey,0,27.5,0,14.7,58,14.7);
 box(p,ochre,0,3,0,15.57,6,15.57);
 for(const [y,w,h,c] of [[6,16,1,sand],[15,15.3,.57,sand],[26,15.3,.57,sand],[37,15.3,.57,sand],[48,15.3,.57,sand],[53,16.2,2,ochre],
  [54,17.35,1.16,sand],[61,16.3,13.37,honey],[68,17.52,1.21,gold],[69,17.87,.85,slate],[72.1,13.8,5.53,honey],[75,15.2,.98,sand]])
  box(p,c,0,y,0,w,h,w);
 for(const i of sides)for(const j of sides){
  box(p,sand,i*6.8,29.8,j*6.8,1.78,58,1.78);
  box(p,sand,i*7.41,62,j*7.41,2.27,15.65,2.27);
  hip(p,honey,i*7.41,69.82,j*7.41,2.5,2.5,3.65,.51,.51);
  crown(p,i*7.41,73,j*7.41,.46,2.55)
 }
 for(let i=0;i<4;i++){
  const q=facade(p,0,0,0,i*PI/2);
  for(let j=-2;j<=2;j++){
   const x=j*2.23;
   for(let y=7;y<43;y+=11){
    arch(q,ochre,x,y,7.37,1.54,9.37,true);
    arch(q,j%2===0?0x694d3b:deep,x,y+.93,7.43,.98,7.64,true);
    panel(q,sand,x,y+3.16,7.48,1.34,.28)
   }
   box(q,sand,x-1.1,29.6,7.43,.26,46,.41);
   arch(q,deep,x,69.7,7.02,1.45,4.56,true);
   box(q,gold,x,67.18,8.41,.72,1.37,.53)
  }
  for(const s of sides)for(const t of sides){
   const x=5.09*s,y=61+t*4.81;
   disk(q,slate,x,y,8.18,.89,8);disk(q,gold,x,y,8.23,.5,8)
  }
  clockDial(group(q,0,60.8,8.19))
 }
 hip(p,lead,0,75.48,0,16.2,16.2,9.3,5.9,5.9);
 for(const i of sides)for(const j of sides)
  rod(p,brass,[8.15*i,75.45,8.15*j],[3.05*i,84.76,3.05*j],.24,.15,5);
 box(p,gold,0,78.1,0,13.91,.36,13.91);
 box(p,gold,0,80,0,11.92,.31,11.92);
 box(p,sand,0,85,0,6.7,1.2,6.7);
 box(p,lead,0,86.72,0,4.91,3.32,4.91);
 for(const i of sides)for(const j of sides)box(p,gold,i*2.57,86.88,j*2.57,.58,3.7,.58);
 box(p,gold,0,88.3,0,5.63,.71,5.63);
 hip(p,slate,0,88.67,0,5.9,5.9,5.07,.52,.52);
 crown(p,0,93.55,0,.56,2.62)
}
function palace(p){
 box(p,honey,0,12.68,0,266,30.78,53);
 hip(p,lead,0,28,0,265,50,8.62,245,19);
 for(const y of [2.7,14.66,24.65,28.01])box(p,y===14.66?ochre:sand,0,y,0,268,1.12,56);
 for(const side of sides){
  const g=facade(p,0,0,side*26.65,side===1?0:PI);
  for(let i=-20;i<=20;i++){
   const x=i*6.28;
   const stoneBay=i%5===0;
   if(stoneBay){
    box(g,honey,x,15,2,7.45,34.1,6.2);
    box(g,sand,x,31.65,2,7.79,1.16,6.83);
    hip(g,lead,x,32,2,7.94,7.36,5.73,2.26,2.52);
    for(const s of sides){
     const a=x+s*3.49;
     box(g,sand,a,16,4.8,1.43,34,1.55);
     cyl(g,honey,a,36.04,4.82,1.22,6.18,.23,6);
     crown(g,a,38.88,4.82,.29,1.69)
    }
   }else{
    box(g,sand,x-3.05,13.89,.33,.7,30.66,1.77);
    cyl(g,honey,x-3.05,31.57,.25,.84,4.7,.12,5)
   }
   const face=stoneBay?5.24:.1;
   for(const y of [5.1,16.35]){
    arch(g,ochre,x,y-.82,face,4.75,9.49,true);
    for(const s of sides)arch(g,deep,x+s*.98,y,face+.12,1.57,7.75,true);
    panel(g,sand,x,y+4.29,face+.28,4.51,.34)
   }
   panel(g,ochre,x,26.27,face,4.59,1.07)
  }
 }
 // The river-facing edge of the northern transept comes into view
 // when the road sweeps west beside the clock.
 for(const s of sides){
  const g=facade(p,s*133.2,0,0,s*PI/2);
  for(let j=-3;j<=3;j++){
   arch(g,deep,j*6.47,5,.09,3.62,16,true);panel(g,sand,j*6.47,5,.15,.47,15);
   box(g,sand,j*6.47,12.2,.19,4.42,.46,.56)
  }
 }
 // Octagonal Central Tower with stone spire.
 const t=group(p,0,27,-13);
 cyl(t,honey,0,12.8,0,10.7,25.7,10.7,8);
 for(let i=0;i<8;i++){
  const a=i*PI/4,g=facade(t,0,0,0,a);
  cyl(g,sand,0,18,10.64,.98,21,.68,6);
  cyl(g,honey,0,32,10.64,1.43,8,.06,6);
  rod(g,sand,[.06,25.83,10.22],[.06,61,0],.42,.01,4)
 }
 cyl(t,sand,0,25,0,11.92,1.65,11.92,8);
 cyl(t,honey,0,42.5,0,10.72,35.37,.11,8);crown(t,0,59.95,0,.76,3.16);
 // Victoria Tower, the square tower with the Union Flag at the far end.
 const q=group(p,-114,0,-53);
 box(q,honey,0,39.5,0,25.45,83,25.45);
 for(const y of [26,47,68,79])box(q,sand,0,y,0,27.5,1.64,27.5);
 for(let i=0;i<4;i++){
  const g=facade(q,0,0,0,i*PI/2);
  for(const h of [27.93,48.84,69.38])for(let j=-2;j<=2;j++)
   arch(g,0x735342,j*3.43,h,12.79,2.12,h>65?8.67:16.64,true);
  for(let j=-3;j<=3;j++)box(g,sand,j*3.36,81.46,12,.89,4.82,1.51);
  const c=group(g,11.47,0,11.47);
  cyl(c,sand,0,40,0,3.01,86.07,3.01,8);
  cyl(c,honey,0,89,0,3.8,12.42,.75,8);
  crown(c,0,95.21,0,.76,3.29)
 }
 flag(q,0,80.4,0,24)
}

// St Paul's, viewed up Ludgate Hill. Elevations follow the City of London
// protected views drawing (36m drum base, 65.5m dome base, 111.6m cross).
function pauls(p){
 const marble=0xd8c8b1,relief=0x9c8e7a;
 function colonnade(g,n,w,h,lower){
  for(let i=0;i<n;i++){
   const x=(i-(n-1)*.5)*w/n;
   fluted(g,x,0,.32,.86,h);
   if(lower)fluted(g,x+1.56,0,.32,.69,h,marble)
  }
  box(g,marble,0,h+.56,0,w+1.22,1.4,3.82);
  box(g,white,0,h+1.52,0,w+2.52,.66,4.62)
 }
 function belfry(x){
  const q=group(p,x,0,60);
  box(q,marble,0,16,0,15.35,36,16.8);
  for(const i of sides)for(const z of sides){
   box(q,white,i*6.75,16.6,z*7.64,1.95,35,1.87);
   fluted(q,i*4.24,35.12,z*4.13,.92,9.77);
   ball(q,white,6.5*i,35.3,z*6.14,.92,1.52,.92,.04,6)
  }
  cyl(q,relief,0,39.33,0,5.32,11,5.32,12);
  for(const y of [17.13,31.46,33.92])box(q,white,0,y,0,16.74,1.15,17.72);
  for(let i=0;i<4;i++){
   const g=facade(q,0,0,0,i*PI/2),z=i%2?7.79:8.5;
   arch(g,ash,0,4.04,z,7.14,12.39);
   arch(g,deep,0,5.41,z+.11,5.28,10.13);
   panel(g,marble,0,5.42,z+.22,.43,9.56);
   if(x>0){
    disk(g,ash,0,24.2,z,5.52,18);disk(g,deep,0,24.2,z+.11,4.63,18);
    disk(g,brass,0,24.2,z+.23,.52,8);
    panel(g,gold,0,24.2,z+.26,.25,3.72);panel(g,gold,-1.22,24.1,z+.28,2.54,.32)
   }else{
    arch(g,ash,0,18.2,z,7.32,11.7);
    for(const s of sides)arch(g,slate,s*1.28,19.1,z+.16,1.76,9.3)
   }
   for(const j of sides)box(g,marble,j*3.65,40,4.64,1.12,9.67,1.13);
   arch(g,deep,0,35.9,5.4,3.39,7.96)
  }
  for(const [h,r] of [[34.5,7.49],[44.54,6.46],[46,6.05],[50.48,4.85],[55.24,3.12]])
   cyl(q,white,0,h,0,r,1.45,r*1.06,12);
  cyl(q,relief,0,48.22,0,4.72,5.41,4.38,12);
  cyl(q,marble,0,53.1,0,4.47,4.59,2.14,12);
  crown(q,0,55,0,1.22,4.85)
 }
 // Cruciform nave, projecting transepts and two levels of Corinthian columns.
 box(p,marble,0,15.46,1,38,34.34,143);
 box(p,relief,0,11.7,72.68,31,18.37,.32);
 for(let j=-2;j<=2;j++)arch(p,slate,j*5.11,18.22,72.65,2.04,9.68);
 box(p,marble,0,15,0,72,33,37);
 for(const y of [2.81,17.4,30.48,33.4]){
  box(p,white,0,y,1,40.28,1.16,144.42);
  box(p,white,0,y,0,73.44,1.16,39.17)
 }
 hip(p,slate,0,32,2,39,138,5.5,14,129);
 for(const s of sides){
  belfry(s*21);
  for(let j=-7;j<=5;j++){
   if(Math.abs(j)<3)continue;
   const g=facade(p,19.07*s,0,j*8.58,s*PI/2);
   for(let k=0;k<2;k++){
    const y=4+k*14.63;
    arch(g,relief,0,y,.04,4.55,11.67);arch(g,k===1?0xcac0af:glass,0,y+.41,.18,3.69,10.53);
    box(g,stone,-3.38,y+5.72,.43,1.35,12.25,1.46)
   }
  }
  const q=facade(p,s*34,0,0,s*PI/2);
  for(let a=-3;a<=3;a++){
   const u=a*.42;
   fluted(q,14*sin(u),1,14*cos(u),1.04,15.26)
  }
  for(const y of [1,16,17.5])cyl(q,marble,0,y,0,15.89,1.29,15.89,20);
  const g=group(q,0,0,2.33);
  for(let j=-2;j<=2;j++)arch(g,relief,j*6.73,18.53,.07,3.72,10.33)
 }
 for(let i=0;i<5;i++)box(p,relief,0,i*.59,74,43-i*1.46,.64,17-2*i);
 for(let j=-1;j<=1;j++)arch(p,deep,j*9.28,3.22,72.73,5.34,12.63);
 colonnade(group(p,-.65,3.1,74),6,28,12.42,true);
 colonnade(group(p,0,17.25,73.63),6,27,11.22,false);
 faces(p,relief,[[-15.59,30.03,75.1],[15.59,30.03,75.1],[0,38.16,75.1]],[0,1,2]);
 for(const i of sides)rod(p,white,[0,38.58,75.38],[i*16.13,30.31,75.38],.84,.01,4);
 for(let j=-3;j<=3;j++){
  const h=6.05-Math.abs(j)*1.52;
  cyl(p,marble,j*3.63,31+h*.38,75.5,.97,h*.72,.46,5);
  ball(p,white,j*3.63,31+h*.71,75.6,.67,.75,.67,.04,6)
 }
 crown(p,0,38,75.39,1.3,4.93);
 // Drum with a white peristyle and a dark lead dome. Thin raised meridians
 // reach the Lantern at the top of the dome.
 const q=group(p,0,0,-6);
 for(const [r,b,t,c] of [[25,33,37,stone],[24,37,41.58,marble],[25.38,41.58,42.02,white],[20,42,55.21,grey],
  [24.4,55.21,57.45,marble],[24.96,57.45,58.6,white],[21.4,58.6,64.69,marble],[22.08,64.69,65.5,white]])
  cyl(q,c,0,(b+t)*.5,0,r,t-b,r,32);
 for(let i=0;i<32;i++){
  const g=facade(q,0,0,0,i*PI/16);
  if(i%4===0)box(g,marble,0,48.63,21.65,4.03,13.41,3.52);
  else fluted(g,0,42.02,22.63,.92,13.21,white);
  panel(g,slate,0,60.4,21.47,1.81,2.74)
 }
 ball(q,0x536578,0,65.41,0,21.38,19.43,21.38,.055,28);
 for(let i=0;i<16;i++){
  const g=facade(q,0,0,0,i*PI/8);
  const a=t=>[0,65.41+19.53*sin(t*.212),21.52*cos(t*.212)];
  for(let j=0;j<6;j++)rod(g,grey,a(j),a(j+1),.28,.02,4)
 }
 cyl(q,white,0,85.02,0,7.19,1.56,7.19,16);
 cyl(q,slate,0,90.31,0,4.17,10.3,4.12,12);
 for(let j=0;j<8;j++)fluted(q,4.56*cos(j*PI/4),85.51,4.56*sin(j*PI/4),.68,9.77,white);
 cyl(q,white,0,95.47,0,5.89,1.43,5.89,12);
 cyl(q,slate,0,98.53,0,5.07,5.02,2.52,12);
 cyl(q,white,0,101.46,0,3.23,1.24,3.23,12);
 ball(q,gold,0,103.15,0,1.65,1.65,1.65,.25,9);
 cross(q,0,104.36,0,7.24)
}
function whiteTower(p){
 const chalk=0xece1c8,brick=0x956252;
 // The inner ward stands above the curtain walls and moat. The northeast
 // corner of the keep has the distinctive round Flamsteed turret.
 box(p,0x719943,0,.12,0,177,.34,151);
 box(p,0x8da548,0,2,0,156,5,123);
 const keep=group(p,0,3.68,0);keep.scale.setScalar(1.16);
 box(keep,stone,0,13.89,0,36,28,32);
 hip(keep,lead,0,27.8,0,36,32,3.62,23,14);
 for(let j=0;j<4;j++){
  const q=facade(keep,0,0,0,j*PI/2);
  const w=j%2?32:36,d=j%2?18:16;
  box(q,chalk,0,27.5,d,w,.86,1.67);
  for(let i=-6;i<=6;i++)box(q,chalk,i*w/14,28.51,d,1.51,1.68,1.41);
  for(let i=-2;i<=2;i++){
   box(q,chalk,i*5.98+2.96,13.6,d,.93,26.91,.99);
   for(const y of [5.4,13.79,20.76]){
    arch(q,ash,i*5.98,y,d+.1,2.48,4.72);
    arch(q,deep,i*5.98,y+.42,d+.23,1.27,3.88)
   }
  }
  const t=group(q,w*.5-2.08,0,d-1.75);
  if(j===3)cyl(t,chalk,0,17.52,0,3.64,35,3.64,12);
  else box(t,chalk,0,17.08,0,6.17,34.42,6.17);
  for(let k=0;k<4;k++)arch(facade(t,0,0,0,k*PI/2),deep,0,29.46,3.76,1.11,3.22);
  for(const y of [28.16,34.45])cyl(t,stone,0,y,0,4.45,.88,4.45,8);
  cyl(t,lead,0,35.38,0,4.07,1.23,2.89,8);
  ball(t,lead,0,37.43,0,3.33,2.76,3.33,.02,9);
  cyl(t,lead,0,40.46,0,2.09,3.21,.46,8);
  crown(t,0,41.77,0,.71,2.5)
 }
 flag(keep,-15,43.49,-14.64,12);
 for(const side of sides){
  const barracks=group(p,side*48,0,-21);
  box(barracks,brick,0,10.07,0,16.52,16.83,55);
  hip(barracks,slate,0,18.48,0,17.43,55.82,4.62,2.4,44.73);
  for(const z of [-20,-7,6,19])box(barracks,brick,0,22,z,2.44,5.22,3.19)
 }
 function turret(q,x,z){
  cyl(q,ash,x,6.3,z,8.23,16,8.23,12);
  cyl(q,stone,x,14.51,z,8.93,1.81,8.93,12);
  for(let j=0;j<10;j++){
   const g=facade(q,x,0,z,j*PI/5);
   box(g,stone,0,16.3,8.09,2.64,2,1.4);
   if(j%2===0)panel(g,deep,0,7.31,8.32,.88,4.24)
  }
 }
 for(let j=0;j<4;j++){
  const q=facade(p,0,0,0,j*PI/2),w=j%2?118:152,d=j%2?76:59;
  box(q,ash,0,5,d,w,11.61,3.91);
  box(q,stone,0,10.8,d,w+1,1.62,4.75);
  for(let i=1;i<30;i++){
   box(q,stone,w*(i/30-.5),12.06,d,w/55,1.16,3.7);
   if(i%3===0)panel(q,deep,w*(i/30-.5),4.73,d+2,.42,3.37)
  }
  turret(q,w/2,d);turret(q,0,d);
  if(j===0){
   arch(q,deep,0,0,d+8.54,8.31,9.08);
   for(let i=-2;i<=2;i++)panel(q,0x654a31,i*1.24,6,d+8.82,.23,2.03)
  }
 }
}

// The moving wheel and its support are two independent rigid meshes.
// Capsule glass is symmetrical about the wheel to avoid 32 animated batches.
function eye(city,p){
 const fixed=group(p),wheel=group(p,0,72,0);
 for(const side of sides){
  rod(fixed,white,[side*25,0,-22],[0,72,-6],1.91,.04,9);
  rod(fixed,white,[side*24,0,-48],[0,72,-9],.34,.03,5);
  box(fixed,stone,side*25,1,-22,8,3.72,13)
 }
 box(fixed,stone,0,1,-10,74,3,20);
 for(const x of [-31,-11,11,31])cyl(fixed,ash,x,-8.84,-4,1.97,18.18,1.97,7);
 box(fixed,white,0,5,-9,43,3,15);
 cyl(fixed,slate,0,72,-5,4.35,15,4.35,12).rotation.x=PI/2;
 cyl(wheel,white,0,0,0,5.58,8.51,5.58,14).rotation.x=PI/2;
 disk(wheel,blue,0,0,4.3,3.81,14);disk(wheel,white,0,0,4.43,2.91,14);
 for(let i=0;i<32;i++){
  const a=i*TAU/32,at=(r,t,z=0)=>[r*cos(a+t*TAU/32),r*sin(a+t*TAU/32),z];
  for(const side of sides){
   rod(wheel,white,at(59,0,side*1.72),at(59,1,side*1.72),.57,.03,5);
   rod(wheel,white,at(59,0,side*1.72),at(56.1,.5),.26,.03,4)
  }
  rod(wheel,white,at(56.1,0),at(56.1,1),.36,.03,4);
  rod(wheel,white,at(56.1,.5),at(4,.5,i%2?3:-3),.25,.03,4);
  rod(wheel,deep,at(58,0),at(61.5,0),.62,.03,6);
  const [x,y]=at(62.29,0);
  ball(wheel,i===9?red:0xa2e7fb,x,y,0,3.85,2.53,2.86,.28,8);
  ball(wheel,i===9?red:0x265379,x,y,.37,3.99,1.91,2.92,.3,8);
  box(wheel,white,x,y-1.59,0,5.82,.64,4.18)
 }
 batch(fixed);batch(wheel);
 city.animate(p,t=>{wheel.rotation.z=t*.039})
}
function shard(p){
 // Eight separate tapered planes lean at different angles. Their tips
 // project beyond the last occupied floor and reveal the spire's core.
 const tint=[0x4789b4,0x34678e,0x6cbade,0x437ba7,0x3f7396,0x66a5c6,0x31729d,0x8ac8e0];
 cyl(p,0x284e72,0,128.5,0,29,259,3.5,8);
 for(let i=0;i<8;i++){
  const a=i*PI/4,g=facade(p,0,0,0,a);
  const h=[285,308,289,263,310,267,295,283][i],w=16+i%3,b=29+(i%2)*3;
  const at=(u,y,e=0)=>{
   const t=y/h;
   return [u*(w*(1-t)+(i%2?1.08:2.21)*t)+t*(i%3-1)*3.31,y,b*(1-t)+3*t+e]
  };
  const face=(u,v,y,t,c,d=0)=>{
   quad(g,c,at(u,y,d),at(v,y,d),at(v,t,d),at(u,t,d)).gloss=.16
  };
  face(-1,1,-1,h,tint[i]);
  face(-.93,-.42,25,h*.93,i%2?0x5093bd:0x76b8de,.17);
  for(const s of sides){
   face(s*.93,s,-1,h,0xd3eef9,.44);
   rod(g,white,at(s,0,.18),at(s,h,.18),.33,.11,4)
  }
  for(let j=1;j<=5;j++)face(-1+j/3-.012,-1+j/3+.012,3,h*.89,0xa2d1e6,.37);
  for(let j=6;j<242;j+=7)face(-1,1,j,j+.79,0x285679,.49);
  for(const k of [83,139,215,234])face(-1,1,k,k+1.93,0xc5e4ec,.53)
 }
}
function gherkin(p){
 const n=24,L=17;
 const at=(i,j)=>{
  const a=i*TAU/n,t=j/L;
  const r=32*sqrt(Math.max(0,1-((t-.33)/.67)**2))*(.86+.19*Math.sin(t*PI));
  return [r*sin(a),180*t,r*cos(a)]
 };
 // Alternate light and dark spiral ribbons within the diamond diagrid.
 for(let i=0;i<n;i++)for(let j=0;j<L;j++){
  const m=i+j*.5;
  const tint=i%4===0?0x204567:(i+j)%2===1?0x6bb4d3:0x95cfe0;
  quad(p,tint,at(m,j),at(m+1,j),at(m+1.5,j+1),at(m+.5,j+1)).gloss=.18;
  quad(p,0xd0ebf4,at(m,j),at(m+.055,j),at(m+.555,j+1),at(m+.5,j+1));
  quad(p,0x326286,at(m+1,j),at(m+1.046,j),at(m+.546,j+1),at(m+.5,j+1))
 }
 ball(p,white,0,176,0,9.95,4.9,9.95,.25,10)
}
function walkie(p){
 // 20 Fenchurch Street. The roof fans out above a concave south face.
 function at(u,t,s=1,d=0){return [u*(22+13*t*t),160*t,s*(20+9*t*t-3.16*u*u)+d]}
 for(let i=0;i<13;i++){
  const a=i/13,b=(i+1)/13;
  for(const s of sides){
   for(let j=0;j<12;j++){
    const l=-1+j/6,r=l+1/6;
    quad(p,j%2?glass:0x5294b5,at(l,a,s),at(r,a,s),at(r,b,s),at(l,b,s)).gloss=.17
   }
   quad(p,0xb9d8e6,at(s,a,-1),at(s,b,-1),at(s,b,1),at(s,a,1)).gloss=.07;
   for(let j=-1;j<=1;j++)quad(p,0x436e88,at(s,a,.41*j),at(s,b,.41*j),at(s,b,.41*j+.17),at(s,a,.41*j+.17));
   for(let j=-5;j<=5;j++){
    const t=j/6;
    quad(p,white,at(t,a,s,s*.31),at(t+.022,a,s,s*.31),at(t+.022,b,s,s*.31),at(t,b,s,s*.31))
   }
  }
 }
 for(let j=-4;j<=4;j++)box(p,white,j*8.22,160.25,0,1.4,1.52,56);
 box(p,0xc4dce1,0,159.16,0,70.6,2.31,54.76)
}
function globe(p){
 const oak=0x51322b,r=21;
 // Twenty oak-framed bays and an open yard inside the ring of thatch.
 for(let i=0;i<20;i++){
  const q=facade(p,0,0,0,i*PI/10);
  box(q,white,0,6.55,r,6.71,13.84,1.05);
  box(q,oak,-3.25,6.55,r+.62,.38,13.58,.38);
  for(let y=0;y<=12.1;y+=4){
   panel(q,oak,0,y,r+.81,6.69,.48);
   if(y<12)for(const s of sides){
    panel(q,oak,s*1.51,y+.36,r+.77,.24,3.84);
    if(i%3===0)panel(q,deep,s*1.41,y+.84,r+.86,1.36,2.36);
    else if(y===4)rod(q,oak,[s*3.15,8,r+.84],[0,4.2,r+.84],.16,.01,4)
   }
  }
  quad(q,0xb87d34,[-3.68,13.2,22.91],[3.68,13.2,22.91],[3.03,19.72,18.84],[-3.03,19.72,18.84]).gloss=.07;
  quad(q,0x996d36,[-3.03,19.72,18.84],[3.03,19.72,18.84],[2.29,13.29,14.05],[-2.29,13.29,14.05]).gloss=.01;
  box(q,0xd7ac5a,0,13.5,22.63,7.28,.99,.68)
 }
 box(p,white,0,18,-10,16,11,8);hip(p,0x98452e,0,23.46,-10,17.65,9,4.12,12,.63);
 flag(p,0,27.21,-10,11,false);
 // A gabled timber entrance towards the bend on New Globe Walk.
 box(p,oak,0,5,22,15,10,6);
 for(let i=-1;i<=1;i++)arch(p,deep,i*4.4,0,25.1,3.43,6.66);
 lettering(p,'THE GLOBE',0,8.4,25.31,17,4.13,0xab1d2d,white);
 for(let s of sides){
  box(p,0x9c1c25,s*8,7.4,20.85,2,9,.31);
  disk(p,gold,s*8,8,21.14,.88)
 }
}
function tate(p){
 const brick=0x99563f;
 box(p,brick,0,14,0,183,33,50);box(p,slate,0,30.4,0,172,1.25,48);
 box(p,glass,0,34.11,0,152,6.3,24);
 for(let j=-11;j<=11;j++){
  const x=j*7.44;
  panel(p,deep,x,3,25.16,4.31,22);
  for(const s of sides)panel(p,grey,x+s*.77,3,25.26,.18,22);
  box(p,brick,x-3.35,14.47,25,1.07,29,2.68)
 }
 hip(p,brick,0,0,18,21,22,95,15,15);
 box(p,0x83bdcd,0,96.72,18,15,3.51,15);box(p,slate,0,98.64,18,15.41,.36,15.41)
}

export function london(city){
 city.bridge('Tower Bridge',towerBridge);
 city.bridge('Southwark Bridge',(p,s)=>lowBridge(p,s,'south'));
 city.bridge('Waterloo Bridge',(p,s)=>lowBridge(p,s,'waterloo'));
 city.bridge('Westminster Bridge',(p,s)=>lowBridge(p,s,'west'));
 city.landmark('The Shard',51.50450,-.08650,21,34,shard);
 city.landmark('Borough Market',51.50532,-.09098,356,16,market);
 city.landmark('Shakespeare’s Globe',51.50721,-.09698,120,23,p=>{
  const q=group(p);q.scale.set(1.61,2.08,1.61);globe(q)
 });
 city.landmark('Tate Modern',51.50764,-.09940,15,35,tate);
 city.landmark('London Eye',51.50330,-.11947,299,47,p=>eye(city,p));
 city.landmark('Palace of Westminster',51.49939,-.12455,103,46,palace);
 city.landmark('Big Ben',51.50066,-.12460,103,9,elizabeth);
 city.landmark('Westminster Abbey',51.49939,-.12744,356,43,abbey);
 city.landmark('Horse Guards',51.50472,-.12729,97,22,guards);
 city.landmark('Nelson’s Column',51.50782,-.12750,168,11,trafalgar);
 city.landmark('West fountain',51.50818,-.12762,168,12,fountain);
 city.landmark('East fountain',51.50822,-.12708,168,12,fountain);
 city.landmark('National Gallery',51.50906,-.12827,168,26,gallery);
 city.landmark('Charing Cross',51.50800,-.12479,339,21,charing);
 city.landmark('St Clement Danes',51.51311,-.11394,249,24,clement);
 city.landmark('Royal Courts of Justice',51.51372,-.11226,161,22,courts);
 city.landmark('St Paul’s Cathedral',51.51388,-.09834,259,43,pauls);
 city.landmark('Monument',51.5101,-.08594,160,6,monument);
 city.landmark('20 Fenchurch Street',51.51128,-.08353,208,35,walkie);
 city.landmark('The Gherkin',51.51444,-.08028,145,31,gherkin);
 city.landmark('Tower of London',51.50818,-.07627,342,73,whiteTower);
 // The closest point to the keep is on the bridge approach at the start.
 // Preserve the clear broadside view from Tower Hill on the return leg.
 const tower=city.sights.find(s=>s.name==='Tower of London');
 tower.s=city.data.stops.find(s=>s.name===tower.name).s;
 royalLondon(city);riverLondon(city);
 forecourts(city)
}

function market(p){
 // Painted iron and glazed spans, with handcarts and banks of produce.
 const enamel=0x155d40,jade=0x287f60;
 box(p,0x6b4939,0,4,-11,55,9.31,8);
 for(let j=-1;j<=1;j++){
  const g=group(p,j*18,0,0);
  for(const s of sides){
   box(g,enamel,s*8.55,4.49,0,.65,9.4,28);
   for(const z of [-14,-6,4,13.2]){
    box(g,jade,s*8.55,4.49,z,.86,10.16,.67);
    rod(g,enamel,[s*8.44,5.14,z],[0,11.1,z],.29,.04,4);
    rod(g,enamel,[s*8.71,8.99,z],[0,14.06,z],.27,.04,4)
   }
  }
  hip(g,0x73a5b8,0,9,0,17.51,28,5.1,.29,28);
  box(g,jade,0,9.52,13.84,17.82,1.47,.61);
  for(let i=-4;i<=4;i++){
   const x=i*1.78;
   box(g,enamel,x,11.3-Math.abs(x)*.29,13.91,.24,5.14-Math.abs(x)*.58, .3);
   box(g,jade,x,14.12-Math.abs(x)*.57,0,.33,.33,28.33)
  }
  if(j===0){
   lettering(g,'BOROUGH MARKET',0,9.66,14.24,24.14,3.07,enamel,white);
   box(g,gold,0,14.62,0,.88,.72,28.4)
  }else{
   lettering(g,j<0?'FRESH FRUIT':'BAKERY',0,8.12,14.03,10.94,2.19,enamel,white);
   box(g,0x935332,0,1.29,12.08,15,2.55,2.8);
   for(let b=0;b<11;b++){
    const x=(b-5)*1.33,c=j<0?[0xe95133,0x6c9f45,0xfaba38][b%3]:0xc17a29;
    box(g,c,x,2.95,12.07,1.14,.88,2.72);
    box(g,b%2?white:jade,x,5.66,12.11,1.36,.58,4.78)
   }
  }
 }
}
function monument(p){
 // The column's gilded fire basket is 202 ft above the pavement.
 for(const [y,r,h,c] of [[.87,11.5,2.8,ash],[2.21,9.88,.92,stone],[6.65,8.67,8.21,stone],[11.28,10,1,white]])
  box(p,c,0,y,0,r,h,r);
 cyl(p,stone,0,30.54,0,3.34,38.15,2.94,18);
 for(let i=0;i<14;i++){
  const g=facade(p,0,0,0,i*TAU/14);
  rod(g,white,[0,12,3.37],[0,49,2.97],.145,.06,4);
  box(g,deep,0,52.13,4.68,.17,2.55,.15)
 }
 for(const [y,r,h,c] of [[12.14,4.06,1.37,white],[49.09,3.62,1.03,ash],[50.32,4.94,1.81,white],[53.12,4.87,.32,deep],[53.58,1.87,5,stone]])
  cyl(p,c,0,y,0,r,h,r,16);
 cyl(p,gold,0,57.19,0,1.84,3.2,3.16,10);
 for(let i=0;i<9;i++){
  const g=facade(p,0,0,0,i*TAU/9);
  cyl(g,i%2?brass:gold,0,59.44,1.51,1.28,i%2?4.07:5.33,.13,5).rotation.z=.28
 }
}
function templeFront(p,y,z,w,h,n){
 const spacing=w/n;
 box(p,ash,0,y+h*.43,z-3,w+.55,h,3.46);
 for(let j=1;j<n;j++)arch(p,deep,(j-n*.5)*spacing,y,z-1.14,spacing*.66,h*.86);
 for(let j=0;j<n;j++){
  const x=spacing*(j-(n-1)*.5);
  fluted(p,x,y,z,spacing*.23,h,white)
 }
 box(p,stone,0,y+h+1,z-.32,w+1.47,2.32,4.27);
 box(p,white,0,y+h+2.13,z-.32,w+2,.66,5.33);
 const l=w*.51,k=y+h+2.4;
 faces(p,stone,[[-l,k,z+1.02],[l,k,z+1.02],[0,k+w*.17,z+1.02]],[0,1,2]);
 for(const s of sides)rod(p,white,[l*s,k,z+1.38],[0,k+w*.17,z+1.38],w*.021,.01,4)
}
function gallery(p){
 // Wilkins's eight-column portico, low linking bays and two flanking domes.
 box(p,stone,0,8,0,155,20,35);box(p,white,0,17,0,157,1.51,37);
 for(let j=-10;j<=10;j++){
  const x=j*7.22;
  arch(p,ash,x,2.25,17.59,4.19,10.5);arch(p,glass,x,2.8,17.74,3.22,9.11);
  panel(p,white,x,6.69,17.81,3.84,.59)
 }
 for(const s of sides){
  const g=group(p,s*58,0,0);
  box(g,stone,0,9,2,27.59,22,39);
  templeFront(g,5,23.61,21,10,4);
  cyl(g,white,0,21.72,3,8.07,4.44,8.07,12);
  ball(g,slate,0,23.68,3,8.16,5,8.12,.07,12);
  cyl(g,white,0,28.79,3,1.8,2.73,1.8,8)
 }
 box(p,stone,0,10,5.53,42,24,29.4);
 for(let i=0;i<6;i++)box(p,ash,0,i*.79,27,45-i*.89,.84,17-i*2.21);
 box(p,stone,0,2.03,22.79,39.21,4.44,5.73);
 templeFront(p,4.26,26.81,36,15,8);
 cyl(p,stone,0,25.13,0,13,8.23,13,20);
 for(let i=0;i<18;i++){
  const g=facade(p,0,0,0,i*PI/9);
  arch(g,deep,0,22.51,13.13,2.23,5.22)
 }
 cyl(p,white,0,29.57,0,14,1.4,14,18);
 ball(p,0x647480,0,29.56,0,13.46,9.87,13.46,.04,18);
 cyl(p,white,0,40,0,2.77,2.66,2.77,8);
 crown(p,0,41.26,0,.63,3.33)
}
function trafalgar(p){
 const bronze=0x384444;
 for(let i=0;i<3;i++)box(p,stone,0,i*.84,0,18-i*3,.96,18-i*3);
 box(p,ash,0,6,0,7.11,7.81,7.11);box(p,stone,0,10,0,8,1.61,8);
 cyl(p,grey,0,26.83,0,2.35,32.04,1.91,16);
 for(const [y,k,r,c] of [[11.23,1.42,3.42,stone],[42.46,1.55,2.61,bronze],[43.61,1.11,3.31,bronze],[44.55,.79,3.83,stone]])
  cyl(p,c,0,y,0,r,k,r,12);
 cyl(p,0x44414a,0,46.95,0,1.07,4.44,.69,7);
 ball(p,0x55525a,0,49.77,0,.86,1.01,.86,.02,7);
 box(p,0x343036,0,50.56,0,2.72,.79,.86);
 rod(p,bronze,[.71,47.95,0],[1.39,45.12,0],.34,.04,5);
 // Four recumbent bronze lions at diagonal corners of the plinth.
 for(let j=0;j<4;j++){
  const g=facade(p,0,0,0,PI/4+j*PI/2);
  box(g,ash,0,1.27,8.4,3.19,2.61,6.61);
  ball(g,bronze,0,3.46,8.06,1.38,1.25,2.53,.06,7);
  ball(g,bronze,0,4.87,9.68,1.52,1.73,1.24,.06,7);
  ball(g,green,0,4.7,10.5,.87,.75,.69,.09,6);
  for(const s of sides)box(g,bronze,s*.77,2.97,10,.62,.68,2.82)
 }
}
function fountain(p){
 cyl(p,ash,0,.46,0,11.82,.98,12.81,18);
 cyl(p,0x43bbd0,0,1.02,0,12.11,.26,12.11,18,-1);
 cyl(p,green,0,3,0,1.87,4,1.11,9);
 cyl(p,copper,0,4.89,0,1.41,1.72,4.27,15);
 cyl(p,0x7eeef7,0,5.81,0,4.32,.24,4.32,14,-1);
 for(let i=0;i<9;i++){
  const g=facade(p,0,0,0,i*TAU/9);
  rod(g,0xabf0f8,[0,5.81,4.26],[0,1.13,4.84],.16,-1,4);
  rod(g,white,[0,5.83,0],[0,9.45,1.16],.22,-1,4);
  rod(g,0xc7f2ff,[0,9.45,1.16],[0,7.22,2.74],.15,-1,4)
 }
}
function guards(p){
 // Horse Guards gate on Whitehall. A cupola, clock and twin sentry boxes.
 box(p,stone,0,8.63,0,71,18.04,19);
 for(let j=-7;j<=7;j++){
  for(const y of [2.22,10.21])
   arch(p,deep,j*4.61,y,9.7,2.16,5.95);
  panel(p,white,j*4.61,13.41,9.79,2.18,.26)
 }
 box(p,white,0,17.55,0,72.1,1.56,20.46);
 box(p,stone,0,10,10,19,22.3,9.5);
 arch(p,ash,0,0,14.83,11.96,13.78);
 arch(p,deep,0,0,15,9.69,12.51);
 box(p,white,0,20.23,10,20.09,1.04,10.59);
 hip(p,lead,0,21.15,9.91,21.18,11.12,4.39,14,2);
 cyl(p,stone,0,27.51,5.37,5.81,11.25,5.81,8);
 for(let j=0;j<4;j++){
  const q=facade(p,0,0,5.37,j*PI/2);
  disk(q,deep,0,27.8,5.92,3.36,14);
  for(const h of [-.74,1.19])rod(q,gold,[0,27.8,6.08],[2.51*sin(h),27.8+2.51*cos(h),6.08],.18,.03,4)
 }
 cyl(p,white,0,33.13,5.37,6.24,1.15,6.24,8);
 cyl(p,ash,0,36.13,5.37,3.69,5.48,3.69,8);
 ball(p,lead,0,38.88,5.37,4.26,4.41,4.26,.08,9);
 crown(p,0,42.92,5.37,.58,2.29);
 for(const s of sides){
  const q=group(p,s*9,0,19);
  box(q,slate,0,2.42,0,3.29,5.31,2.21);
  hip(q,white,0,5.08,0,3.41,2.45,1.07,.12,2.45);
  arch(q,deep,0,0,1.16,2.45,4.81);
  box(q,red,0,2.29,1.68,1.11,1.71,.86);
  box(q,white,0,2.39,2.09,1.15,.27,.23);
  ball(q,0xb2784e,0,3.44,1.72,.45,.52,.48,.05,6);
  cyl(q,gold,0,4.18,1.67,.65,1.06,.39,7)
 }
}

// Northern transept rose at Westminster and the Gothic tracery along
// the Strand. Radial copper bars carry the small stained-glass lobes.
function rose(p,x,y,z,r){
 const q=group(p,x,y,z);q.scale.setScalar(r);
 disk(q,ash,0,0,0,1.16,24);
 disk(q,white,0,0,.021,1.07,24);
 disk(q,deep,0,0,.04,1,24);
 for(let i=0;i<12;i++){
  const g=group(q);g.rotation.z=i*TAU/12;
  panel(g,stone,0,.23,.062,.068,.79);
  disk(g,i%2?0x3685ae:0x745481,.17,.68,.069,.142,7)
 }
 disk(q,white,0,0,.07,.27,12);disk(q,glass,0,0,.08,.17,10)
}
function gable(p,x,y,z,w,h,c){
 faces(p,c,[[x-w*.5,y,z],[x+w*.5,y,z],[x,y+h,z]],[0,1,2]);
 for(const s of sides)rod(p,white,[x-w*.51*s,y-.31,z+.17],[x,y+h+.3,z+.17],.42,.03,5)
}
function abbey(p){
 box(p,stone,0,15,0,138,32.32,31);box(p,stone,5,16.32,0,26,35.64,69);
 hip(p,slate,0,30.93,0,137,32,9.43,120,1);
 hip(p,lead,5,33.68,0,27,69,10.06,.5,68);
 // Henry VII's Lady Chapel is the first end seen from Westminster Bridge.
 // Wrap the tracery and projecting buttresses around its polygonal end.
 const chapel=facade(p,-66,0,0,-PI/2);
 cyl(chapel,stone,0,14.5,0,15.34,31,15.34,10);
 cyl(chapel,slate,0,34.53,0,15.46,9.06,2.6,10);
 for(const y of [3.7,19.8,29.16])cyl(chapel,white,0,y,0,15.86,.89,15.86,10);
 for(let j=0;j<6;j++){
  const wall=facade(chapel,0,0,0,(j-2.5)*TAU/10);
  for(const [y,h] of [[4.68,14.09],[20.94,7.28]]){
   arch(wall,ash,0,y,14.68,7.33,h,true);
   for(let i=-1;i<=1;i++){
    arch(wall,glass,2*i,y+.54,14.82,1.81,h-1.14-1.33*Math.abs(i),true);
    panel(wall,white,2*i,y+.46,14.93,.2,h-1.96-1.33*Math.abs(i))
   }
   panel(wall,stone,0,y+h*.45,14.95,6.33,.43)
  }
  const t=group(wall,-4.78,0,14.82);
  cyl(t,white,0,16,0,1.48,33,.91,6);
  cyl(t,stone,0,34,0,1.21,4.28,.06,6);
  cyl(t,stone,0,11,3.2,1.49,23,.92,6);
  rod(t,white,[0,29,0],[0,21,3.2],.84,.04,5);
  cyl(t,white,0,24,3.2,1.14,4.57,.05,6)
 }
 const g=group(p,5,0,34.72);
 gable(g,0,33.49,0,26,10.16,stone);
 for(const i of [-1,0,1]){
  const h=i===0?17.56:13.5;
  arch(g,ash,i*7.89,0,.14,8.22,h,true);
  arch(g,deep,i*7.89,0,.25,6.47,h-1.84,true);
  panel(g,stone,i*7.89,0,.41,.36,h-3)
 }
 rose(g,0,25.13,.64,6.62);
 for(const i of sides){
  const t=group(g,i*12.72,0,0);
  cyl(t,stone,0,17.64,0,2.71,37,2.71,8);
  cyl(t,white,0,36,0,3.14,1.25,3.14,8);
  cyl(t,slate,0,40.65,0,3.06,8.33,.2,8);
  crown(t,0,44.62,0,.46,2.34);
  const q=group(p,60.06,0,i*13.3);
  box(q,stone,0,28,0,15.16,58.79,16.19);
  for(const y of [23.61,38.17,54.21,57.32])box(q,white,0,y,0,16.56,1.31,17.12);
  for(let j=0;j<4;j++){
   const wall=facade(q,0,0,0,j*PI/2);
   for(const s of sides){
    arch(wall,deep,s*2.11,39.66,8.31,3.25,12.74,true);
    arch(wall,glass,s*2.11,24.95,8.33,3.63,10.18,true)
   }
   box(wall,white,6.69,31,7.52,1.77,62,1.66);
   cyl(wall,stone,6.69,64.4,7.52,1.53,5.89,.05,5)
  }
 }
 for(let j=-7;j<=6;j++){
  const x=j*8.34;
  if(x> -12&&x<20)continue;
  arch(p,ash,x,6,15.59,5.53,20.36,true);
  arch(p,deep,x,7,15.82,4.32,18.01,true);
  panel(p,white,x,6,15.94,.44,18.32);
  box(p,white,x-3.67,14.52,16.12,1.74,31.11,4.85);
  rod(p,white,[x-3.67,26,17],[x-3.67,16.62,23.46],.81,.02,4);
  box(p,stone,x-3.67,9.53,23.46,2.09,20.55,2.22);
  cyl(p,stone,x-3.67,23.82,23.46,1.8,8.36,.14,5)
 }
}
function courts(p){
 const sand=0xd8b985;
 box(p,stone,0,13,0,149,28,31);
 hip(p,lead,0,27,0,148,32,8.4,133,2.23);
 for(let i=-12;i<=12;i++){
  const x=i*5.84;
  if(Math.abs(i)<4)continue;
  for(const y of [2.32,13.1]){
   arch(p,ash,x,y,15.64,4.08,10.54,true);
   for(const s of sides)arch(p,deep,x+s*.94,y+.62,15.77,1.32,8.98,true)
  }
  box(p,white,x-2.64,12.98,15.79,.88,26.79,2.3);
  if(i%3===1||i%3===-2){
   const q=group(p,x,0,15.2);
   gable(q,0,26,.17,10.83,7.48,stone);
   arch(q,slate,0,26.65,.49,2.58,4.64,true);
   crown(q,0,33.42,.23,.43,1.91)
  }
 }
 const door=group(p,0,0,13);
 box(door,stone,0,16,0,34,35.34,12);
 gable(door,0,32.63,6.04,34,16.13,stone);
 arch(door,ash,0,0,6.16,22,26.14,true);
 arch(door,0x674532,0,0,6.27,19.84,24.27,true);
 arch(door,deep,0,0,6.41,17.73,22.76,true);
 rose(door,0,16,6.66,3.45);
 for(const s of sides){
  arch(door,0x774735,s*4.12,0,6.62,7.91,11.93,true);
  box(door,stone,s*3.86,11,6.87,8.43,.84,.75);
  const g=group(door,s*17,0,3.19);
  cyl(g,sand,0,17.2,0,4.27,36.25,4.27,10);
  cyl(g,white,0,35,0,4.95,1.66,4.95,10);
  cyl(g,slate,0,42.37,0,5.44,13.42,.33,10);
  for(const h of [7,18,29])for(const k of sides)arch(g,deep,k*1.13,h,4.21,1.14,4.27,true);
  crown(g,0,48.94,0,.5,3.05)
 }
 for(let j=-4;j<=4;j++)arch(door,deep,j*2.76,27,6.47,1.85,12.61-1.46*Math.abs(j),true);
 disk(door,white,0,42,6.62,1.79,8);
 const t=group(p,46,0,12);
 box(t,stone,0,23,0,13.2,48,13.2);
 for(const y of [23,34,44,47])box(t,white,0,y,0,14.39,1.1,14.39);
 for(let i=0;i<4;i++){
  const g=facade(t,0,0,0,i*PI/2);
  for(const s of sides)arch(g,slate,2.1*s,35.13,6.68,2.84,7.81,true);
  cyl(g,stone,6.33,47,6.33,1.43,11,.17,6)
 }
 hip(t,slate,0,47.2,0,14,14,16.34,.45,.45);crown(t,0,63,0,.72,3.14)
}
function clement(p){
 // Wren's rounded east end and Gibbs's late-Baroque stepped spire.
 box(p,stone,0,9.35,0,23.7,20.33,33);
 cyl(p,stone,0,9.35,-16.5,11.8,20.33,11.8,16);
 hip(p,lead,0,19.45,0,23.81,38,5.19,8.35,28);
 for(let j=0;j<2;j++){
  const g=facade(p,0,0,0,j?PI/2:-PI/2);
  for(let i=-2;i<=2;i++)arch(g,glass,i*6.53,3.44,11.92,3.41,12.62)
 }
 templeFront(p,.61,20.34,16,10,4);
 const q=group(p,0,0,12);
 box(q,stone,0,24,0,10.94,13,10.94);
 for(let j=0;j<4;j++){
  const g=facade(q,0,0,0,j*PI/2);
  disk(g,deep,0,25.59,5.59,3.77);
  for(const a of [-.92,.36])rod(g,gold,[0,25.59,5.71],[sin(a)*2.74,25.59+cos(a)*2.74,5.71],.19,.03,4)
 }
 for(let j=0;j<3;j++){
  const y=30.55+j*6.41,r=5.98-1.24*j;
  cyl(q,white,0,y,0,r+1,1.39,r+1,8);
  cyl(q,ash,0,y+3.19,0,r-.44,5.72,r-.88,8);
  for(let i=0;i<8;i++){
   const g=facade(q,0,0,0,i*PI/4);
   arch(g,deep,0,y+1,r-.49,r*.36,4.28);
   cyl(g,white,r*.37,y+3.19,r-.54,.45,5.8,.36,6)
  }
 }
 cyl(q,white,0,48.85,0,3.96,1.08,3.96,8);
 cyl(q,lead,0,53.23,0,3.38,8.82,.29,8);crown(q,0,57,0,.69,4.11)
}
function charing(p){
 const brick=0xac5b40;
 box(p,brick,0,14.11,-12,88,29.3,20);
 for(const y of [7,15,22,28])box(p,stone,0,y,-12,89,.99,21.33);
 hip(p,lead,0,28, -12,88,21,6.48,80,8.87);
 for(let i=-7;i<=7;i++){
  const x=i*5.61;
  for(const y of [8.19,16.26,23.6]){
   arch(p,stone,x,y,-1.87,3.57,4.72);
   arch(p,deep,x,y+.28,-1.73,2.93,4.06)
  }
  arch(p,deep,x,0,-1.53,4.72,6.55)
 }
 for(const i of sides){
  const q=group(p,31*i,0,-6);
  box(q,brick,0,15,0,13.87,33.59,14.45);
  hip(q,lead,0,31.32,0,15.68,15.68,6.87,10,10);
  for(const y of [9,16,24])for(let k=-1;k<=1;k++)arch(q,glass,k*3.61,y,7.34,2.19,4.06);
  box(q,stone,0,30.73,0,15.47,.96,15.78)
 }
 lettering(p,'CHARING CROSS',0,7.24,-.58,23.37,2.84,deep,white);
 // Eleanor Cross standing in the station forecourt.
 const q=group(p,0,0,12);
 for(let i=0;i<3;i++){
  const r=4.36-i*1.02;
  cyl(q,white,0,i*5.37+.67,0,r+.47,1.41,r+.47,8);
  cyl(q,stone,0,i*5.37+3.07,0,r,4.76,r-.38,8);
  for(let k=0;k<8;k++){
   const t=facade(q,0,0,0,k*PI/4);
   arch(t,ash,0,i*5.37+1.73,r-.09,r*.44,3.32,true);
   cyl(t,white,0,i*5.37+3.89,r,.34,5.9,.14,6)
  }
 }
 cyl(q,stone,0,18.27,0,2.52,5.49,.39,8);cross(q,0,20.77,0,3.8)
}

// At half-scale, the remaining space between a monument and a widened
// raceway varies. Test every garden element against both road and river
// before committing it to a short-range batch.
function forecourts(city){
 for(const sight of city.sights){
  const parent=city.root.children.find(c=>c.name===sight.name);
  if(!parent)continue;
  parent.updateWorldMatrix(true,false);
  const p=group(parent);
  const ok=(x,z,r=2)=>{
   const pos=V(x,0,z).applyMatrix4(parent.matrixWorld);
   return !city.nearest(pos,14+r*city.data.scale)&&!city.wet(pos,r*city.data.scale)
  };
  function paving(x,z,w,d,t=0xb8ab98){
   if(!sides.every(i=>sides.every(j=>ok(x+i*w*.5,z+j*d*.5,.1))))return;
   box(p,t,x,-.12,z,w,.23,d);
   for(let j=-Math.floor(w/9);j<=Math.floor(w/9);j++)box(p,0x958977,x+j*4.48,.013,z,.085,.026,d)
  }
  function hedge(x,z,len,h=1.45){
   if(!sides.every(i=>ok(x+i*len/2,z)))return;
   box(p,0x547238,x,h*.5,z,len,h,1.56);
   box(p,0x7d9c4b,x,h,z,len,.47,1.46)
  }
  function bench(x,z,yaw=0){
   if(!ok(x,z,3))return;
   const q=facade(p,x,0,z,yaw);
   for(const s of sides){
    box(q,deep,s*1.56,.43,0,.31,.89,1.38);
    box(q,deep,s*1.56,1.33,-.76,.24,1.85,.22)
   }
   for(let i=0;i<3;i++)box(q,0x9a4f26,0,1,i*.49-.49,4.44,.28,.39);
   for(let i=0;i<2;i++)box(q,0x9a4f26,0,1.55+i*.46,-.76,4.31,.31,.23);
   shade(q,0,.04,0,2.82,1.35,.4)
  }
  function tree(x,z,k=1){
   if(!ok(x,z,4*k))return;
   const q=group(p,x,0,z);q.scale.setScalar(k);
   shade(q,0,.05,0,5.91,4.81,.38);
   cyl(q,0x65422c,0,2.48,0,.54,6.8,.32,6);
   for(const s of sides){
    rod(q,0x684831,[0,2.5,0],[2*s,5.7,0],.25,.02,5);
    ball(q,s<0?0x376346:0x4c8039,s*1.37,6.55,0,2.73,3.26,3.08,.02,6)
   }
   ball(q,0x7fa541,0,9,0,2.93,3.06,2.91,.02,6)
  }
  function fence(x,z,len){
   if(!sides.every(i=>ok(x+i*len/2,z)))return;
   for(const y of [.4,1.65])box(p,deep,x,y,z,len,.12,.13);
   const n=Math.floor(len/.84);
   for(let i=0;i<=n;i++){
    const a=x+len*(i/n-.5);
    box(p,deep,a,.98,z,.13,1.98,.13);
    if(i%4===0)cyl(p,gold,a,2.02,z,.22,.52,.04,4)
   }
  }
  function planter(x,z,k=0){
   if(!ok(x,z,2.8))return;
   box(p,0x9c6746,x,.58,z,4.92,1.16,1.99);
   box(p,0x4f6f32,x,1.21,z,5.16,.51,2.25);
   for(let i=0;i<7;i++)ball(p,[0xff724b,0xffd32b,0xfff4d7,0xe64779][(i+k)%4],
    x+i*.69-2,1.61,z+(i%2-.5)*.77,.52,.37,.58,.01,5)
  }
  switch(sight.name){
   case 'Tower of London':
    // Grassy moat, path and low railings on the Tower Hill side.
    for(const s of sides){
     paving(s*42,79,79,7,0xb8a991);
     hedge(s*44,71.43,65,1.46);fence(s*41,75.4,67);
     for(const x of [18,46,72]){
      bench(x*s,78);planter((x+6)*s,78,(x/2)%4)
     }
     for(const x of [25,62,83])tree(s*x,69.5,.83);
     tree(82,s*23,1.25);tree(-82,s*40,1.34)
    }
    break;
   case 'St Paul’s Cathedral':
    for(const s of sides){
     for(let j=0;j<4;j++){
      const z=21+j*16;
      paving(35*s,z+4,26,15.88,0x93a764);
      if(j>1){tree(39*s,z,1.37);bench(35*s,z+4,s*PI/2)}
     }
     fence(s*30,80,18);planter(s*20,81);paving(s*17,80,33.6,6.1)
    }
    // Queen Anne faces Ludgate Hill from in front of the western steps.
    if(ok(0,88,4.6)){
     cyl(p,ash,0,1.27,88,3.1,2.72,2.76,8);
     cyl(p,white,0,2.89,88,3.28,.67,3.28,8);
     cyl(p,stone,0,5,88,1.29,3.74,.51,7);
     ball(p,white,0,7.56,88,.71,.83,.79,.07,6);
     crown(p,0,8,88,.62,1.08)
    }
    break;
   case 'Palace of Westminster':
    for(let i=-3;i<=3;i++){
     fence(i*35,34.92,34.82);hedge(i*35,32,32,.96)
    }
    break;
   case 'Westminster Abbey':
    for(let j=0;j<3;j++){
     const x=-89-j*13;
     paving(x,11,12.95,53,0x779e4a);
     hedge(x,37,13);tree(x,33,(j+3)*.28);tree(x,-9,1.1);
     bench(x,41)
    }
    for(let i=-1;i<=1;i++){
     paving(-52+i*22,59,21.96,26,0x719456);
     tree(-52+i*22,66,1.31);hedge(-52+i*22,72,22)
    }
    for(const s of sides){
     paving(42*s,34,48,21,0x89a54e);
     for(const a of [26,46,62]){
      tree(s*a,34,.92);planter(s*a,42)
     }
     fence(42*s,45,44)
    }
    break;
   case 'Shakespeare’s Globe':
    for(const s of sides){
     for(const z of [-14,0,13]){tree(27*s,z,.91);bench(31*s,z,PI*s/2)}
    }
    break;
   case 'Borough Market':
    for(let j=-3;j<=3;j++){
     const q=group(p,7*j,0,15);
     if(!ok(7*j,15,3.7))continue;
     for(const s of sides)box(q,0x166d58,s*3,2.89,0,.16,5.81,.17);
     box(q,j%2?0xe4b644:0x247548,0,5.9,0,6.83,.53,4.06);
     box(q,0x90582d,0,1,0,5.89,2.03,2.23);
     for(let i=0;i<6;i++)box(q,i%3?0xe1aa40:0xe14631,i*.89-2.22,2.49,0,.83,.82,1.66)
    }
    break;
   case 'National Gallery':
    for(const s of sides){
     for(const x of [28,40,62,74]){
      bench(s*x,28);planter(s*(x-5),28);tree(s*x,22,.96)
     }
     paving(42*s,29,75,6.61)
    }
    break;
   case 'London Eye':
    for(const s of sides)for(const i of [12,28,41]){
     tree(s*i,-32,1.4);bench(s*i,-37,PI);planter(s*(i-6),-39)
    }
    break;
   case 'The Shard':
    for(const s of sides){
     for(const x of [14,26,37])planter(s*x,36);
     tree(s*34,17,1.37);bench(s*38,17,s*PI/2)
    }
    break;
   case 'Horse Guards':
   case 'Charing Cross':
   case 'Royal Courts of Justice':
    for(const s of sides)for(let i=1;i<=Math.floor(sight.x/city.data.scale/15);i++){
     const z=sight.z/city.data.scale+3,x=14*s*i;
     bench(x,z);planter(x+s*5,z,i);if(i%2===0)tree(x-s*5,z,.91)
    }
    break
  }
  if(p.children.length){batch(p);p.range=210}else parent.remove(p)
 }
}
