// References for the models from Clare to the Old Head.
// https://visitclare.ie/great-ideas/clares-17-wild-atlantic-way-discovery-points/
// https://www.discoverireland.ie/clare/bridges-of-ross
// https://www.irishlights.ie/tourism/our-lighthouses/loop-head.aspx
// https://www.irishlights.ie/safety-navigation/our-lighthouses/old-head-of-kinsale.aspx
// https://www.discoverireland.ie/kerry/bray-head
// https://www.discoverireland.ie/kerry/kerry-cliffs
// https://www.discoverireland.ie/cork/dursey-island-cable-car
// https://www.buildingsofireland.ie/buildings-search/building/20915204/mizen-bridge-mizen-head-cloghane-cork
// https://www.discoverireland.ie/cork/old-head-signal-tower-signature-discovery-point
import {group,box,cyl,ball,rod,faces,TAU,PI} from './render.js';
import {seeded} from './ribbons.js';
const {sin,cos}=Math, both=[-1,1],rock=0x776c61,brown=0x5e4c3c,grey=0x927e68,slate=0x474953,white=0xfff9df,
 red=0xba322d,dark=0x19253b,grass=0x77a733,glass=0x35495a;
const shale=[0x655652,0x493e42,0x7d6e62,0x4a4347,0x826f5b,0x8e7f6d,0x60524d];
const granite=[0x756e62,0x61585c,0x878073,0x79746e,0x948475,0x938574,0xa9a393];
function facets(g,c,p,ix){
 const v=ix.map(i=>p[i]);
 faces(g,c.flatMap(col=>[col,col,col]),v,v.map((_,i)=>i),-1.04)
}
// Uneven strips of rock. A level top accepts a tower or ruin while the
// lower rings are irregular, leaning and fluted along the vertical seams.
export function reef(g,x,y,z,w,h,d,top=grass,palette=shale,seed=3){
 const random=seeded(seed*1119),n=29,u=Array.from({length:n},(_,i)=>[TAU*i/n,.83+.32*random(),random()-.5]);
 const p=[],c=[],ix=[];
 function layer(yy,size,crag){
  for(const [a,r,b] of u)p.push([x+cos(a)*w*r*size,y-h*yy+b*crag,z+sin(a)*d*r*size])
 }
 layer(1,1.21,1);layer(.56,1.14,h*.11);layer(.53,1.13,h*.11);
 layer(.31,1.06,h*.085);layer(.29,1.04,h*.085);
 layer(.14,1,h*.045);layer(.123,.98,h*.045);
 layer(.032,.95,h*.033);layer(0,.84,0);
 for(let i=0;i<n;i++){
  const j=(i+1)%n;
  for(let k=0;k<8;k++){
   const a=k*n+i,b=k*n+j;
   const col=k===7?top:k===1||k===3||k===5?palette[1]:palette[Math.floor(random()*7)];
   ix.push(a,a+n,b,b,a+n,b+n);c.push(col,k===2||k===4||k===6?palette[(i+seed+k)%7]:col)
  }
  ix.push(8*n+i,9*n,8*n+j);c.push(top)
 }
 p.push([x,y,z]);facets(g,c,p,ix)
}
export function quay(g,w,d){
 box(g,0x857e71,0,-3.4,0,w,6.5,d);
 box(g,0xb4b2a4,0,-.25,0,w+.5,.57,d+.5);
 for(let i=-1;i<=1;i++){
  cyl(g,dark,i*w*.41,.28,d*.46,.23,.64,.29,7);
  cyl(g,0xffbe2a,i*w*.41,.66,d*.46,.33,.17,.33,7)
 }
}
function lintel(g,x,y,z,w,h,c){
 box(g,c,x,y,z,w,h,.29)
}
function cornice(g,x,h,r,c){
 cyl(g,c,x,h,0,r*1.12,.55,r*1.12,17);
 const n=11;
 for(let i=0;i<n;i++){
  const t=i*TAU/n;
  box(g,c,x+r*cos(t),h+.87,r*sin(t),.75,1.41,r*.34).rotation.y=-t
 }
}
export function obrien(g){
 // O'Brien's paired circular towers with the narrower stair turret.
 for(const [x,h,r] of [[0,12.5,4.5],[-3.98,14.7,2.04]]){
  cyl(g,0xba9977,x,h/2-1,0,r*1.05,h+2,r,17);
  cornice(g,x,h,r,0xc6aa87);
  for(let i=0;i<4;i++){
   const a=.5+i*.95;
   for(let y of [4,8.5]){
    box(g,0x42352a,x+r*1.01*cos(a),y,r*1.01*sin(a),.22,2,.61).rotation.y=-a;
    box(g,0xd9c19c,x+r*1.025*cos(a),y-1,r*1.025*sin(a),.27,.27,.88).rotation.y=-a
   }
  }
 }
 lintel(g,0,1.8,4.54,2.34,3.86,brown);
 box(g,0xb99e80,7.12,1.93,-.17,6.84,6,1.31);
 for(let j=0;j<4;j++)box(g,0xbd9c74,4.83+j*1.74,5.32,-.17,.87,1.29,1.31);
 for(let j=0;j<12;j++)box(g,0xcabea3,7.23,.36-j*.088,1.1+.54*j,3.5,.48,1.1);
 lintel(g,7.1,1.72,.56,1.69,3.5,brown);
 for(let i=0;i<9;i++)box(g,i%3?grey:rock,6.7*sin(i*.7),-.34,6.7*cos(i*.7),2,.75,1.4).rotation.y=i*.7
}
export function tower(g,type='bray'){
 const signal=type==='kinsale',w=signal?8.8:7.1,h=signal?14:10.5;
 const wall=signal?0x9e8973:0x867566;
 box(g,wall,0,h/2-1,0,w,h+2,w);
 box(g,grey,0,h-.27,0,w+.64,.61,w+.64);
 for(const k of both){
  box(g,rock,w*.5*k,h+.3,0,.62,1.25,w);
  box(g,rock,0,h+.3,w*.5*k,w,1.25,.62);
  box(g,wall,w*.44*k,h/2,0,.85,h,w+.21);
  box(g,wall,w*.41*k,h+.15,w*.41,1.69,1.97,1.69);
  box(g,wall,w*.41*k,h+.15,-w*.41,1.69,1.97,1.69);
  for(const t of [.28,.68]){
   box(g,dark,k*w*.5,t*h,-.53,.23,1.95,.98);
   lintel(g,1.84*k,t*h,w*.5,.8,1.95,dark)
  }
 }
 lintel(g,0,1.53,w*.5,1.92,3.2,dark);
 if(signal){
  rod(g,white,[.24,h,0],[.24,h+8,0],.112);
  rod(g,white,[-3.2,h+5,0],[3.2,h+5,0],.112);
  for(let i=0;i<3;i++)box(g,[0x259258,white,0xff8b22][i],.9+i*1.2,h+6.93,.02,1.2,1.89,.11)
 }
}
export function cottage(g,x,z,col,doors=red,roof=slate){
 box(g,col,x,1.82,z,8.4,5.6,5.9);
 for(let k of both){
  box(g,roof,x,5.29,z+k*1.72,9.12,.43,3.93).rotation.x=k*.44;
  for(let y of [1.57,3.47])lintel(g,x+2.65*k,y,z+3,1.27,1.23,glass)
 }
 faces(g,col,[[x-4.2,4.56,z-3],[x-4.2,4.56,z+3],[x-4.2,6.2,z],[x+4.2,4.56,z-3],[x+4.2,4.56,z+3],[x+4.2,6.2,z]],[0,1,2,3,5,4]);
 box(g,col,x+3.44,6,z-.51,.86,2.21,1.02);
 lintel(g,x,1.22,z+3,1.42,2.61,doors)
}
export function light(g,striped=false){
 const h=striped?26:19,base=4.4;
 for(let i=0;i<5;i++){
  const c=striped&&i%2===0?0x202028:white;
  cyl(g,c,0,(i+.5)*h*.2,0,base-.31*i,h*.2+.012,base-.31*(i+1),20);
  box(g,striped&&i%2===0?0xcdd9dd:glass,0,(i+.5)*h*.2,base-.31*(i+.5),.84,1.38,.24)
 }
 cyl(g,striped?dark:white,0,-1,0,4.65,2.12,4.65,16);
 cyl(g,white,0,h,0,2.85,1.14,3.8,20);
 cyl(g,slate,0,h+.71,0,3.99,.31,3.99,20);
 cyl(g,striped?dark:red,0,h+1.27,0,2.73,1,2.73,20);
 cyl(g,0xffe093,0,h+3.2,0,2.39,3,2.39,16,-1);
 for(let i=0;i<16;i++){
  const a=i*TAU/16;
  cyl(g,0x612e30,2.51*cos(a),h+3.1,2.51*sin(a),.124,3,.124,5);
  cyl(g,grey,3.78*cos(a),h+1.37,3.78*sin(a),.085,1.2,.085,4);
  rod(g,slate,[3.78*cos(a),h+1.96,3.78*sin(a)],[3.78*cos(a+PI/8),h+1.96,3.78*sin(a+PI/8)],.065,0,4)
 }
 cyl(g,striped?dark:red,0,h+4.57,0,2.94,.44,2.94,16);
 ball(g,0xeae8dc,0,h+4.97,0,2.76,1.45,2.76,0,10);
 rod(g,dark,[0,h+6,0],[0,h+8,0],.12);
 cottage(g,8,-1.69,white);cottage(g,-7.7,-2.6,white)
}
export function pierArch(g){
 // The last of the Bridges of Ross with an open centre.
 const p=[],ix=[],c=[];
 for(let i=0;i<=12;i++){
  const t=i*PI/12,x=-14*cos(t),y=8.8*sin(t)-1.45,z=4+.8*sin(1.4*i),top=11+sin(i*.69);
  p.push([x,y,z],[x,top,z],[x,top,-z],[x,y,-z],[x,top+.61,z-.01],[x,top+.61,-z+.01]);
  if(i)for(const [j,k,col] of [[0,1,shale[i%7]],[1,4,grass],[4,5,grass],[5,2,grass],[2,3,shale[(i+1)%7]],[3,0,slate]]){
   const a=(i-1)*6;
   ix.push(a+j,a+k,a+j+6,a+k,a+k+6,a+j+6);c.push(col,col)
  }
 }
 facets(g,c,p,ix);
 for(let s of both)reef(g,16*s,11,0,5.23,33,8.11)
}
export function mizen(g){
 // Twin ribs span the cleft. The keeper's buildings sit beyond the cut.
 for(const [x,w] of [[-24,10],[28,16]])reef(g,x,-.2,0,w,46,13,0x769035,granite,x+55);
 for(let k of both){
  let last;
  for(let i=0;i<=24;i++){
   const u=i/24,x=31*u-15.5,y=-.9-15*(u*2-1)**2;
   const a=[x,y,k*1.92];
   if(last)rod(g,white,last,a,.58,.02,6);
   last=a;
   if(i%2===0){
    rod(g,white,a,[x,-.41,k*1.92],.23,.02,5);
    rod(g,dark,[x,0,k*1.92],[x,1.73,k*1.92],.067,0,5)
   }
  }
  for(let y of [.74,1.7])box(g,slate,0,y,k*1.92,33,.104,.11)
 }
 box(g,white,0,-.29,0,34,.88,4.5);
 const p=group(g,28,0,0);cottage(p,0,0,white,red,red);
 cyl(p,white,4,3,2,1.91,6,1.91,11);
 cyl(p,red,4,6.87,2,1.42,1.78,1.42,11);
 rod(p,white,[-1,5,-3],[-1,13,-3],.12);
 box(p,red,2.2,12.1,-3,5.89,1.2,.14)
}
export function beacon(g){
 // The Baltimore Beacon, known locally as Lot's Wife, is solid, unlit and white.
 cyl(g,white,0,2.8,0,5.16,9,3.51,22);
 cyl(g,white,0,9.79,0,3.51,5,1.29,22);
 cyl(g,white,0,13.2,0,1.29,1.9,.65,22)
}
export function hut(g,x,y,z){
 for(let j=0;j<6;j++){
  const r=3.23*(1-(j/6)**1.5),rt=3.23*(1-((j+1)/6)**1.5);
  cyl(g,j%2?0x988775:0xafa390,x,y+.46+j*.86,z,r,.89,Math.max(.32,rt),12)
 }
 box(g,0x282427,x,y+.86,z+3.03,1.12,1.83,.25)
}
export function skellig(g){
 const crag=[0x575357,0x47404a,0x978d80,0x726766,0x52474d,0x77747a,0x73695e];
 for(let i=0;i<5;i++){
  const x=[-27,-17,-1,11,25][i],h=[15,46,27,36,13][i];
  reef(g,x,1,0,14,6,12,crag[i],crag,i+30);
  const rng=seeded(9*i+283),n=12,v=[];
  for(let j=0;j<n;j++){
   const a=j*TAU/n,r=.79+rng()*.39;
   v.push([15*r*cos(a)+x,-.73,15*r*sin(a)])
  }
  for(let j=0;j<n;j++){
   const a=j*TAU/n;
   v.push([4*cos(a)+x+3*rng(),h*(.92+rng()*.08),4*sin(a)])
  }
  v.push([x+1,h,0]);
  for(let j=0;j<n;j++){
   const k=(j+1)%n;
   facets(g,[crag[(j+i)%7],j%6?crag[(j+2+i)%7]:grass,j%4?crag[j%7]:grass],v,
    [j,j+n,k,k,j+n,k+n,j+n,2*n,k+n])
  }
 }
 reef(g,11,32,5,10,22,6,0x658b3f,crag,14);
 hut(g,7,32,5);hut(g,13,32,7);hut(g,14.2,32,1.22);
 for(let i=0;i<19;i++){
  const t=i/18;
  box(g,0xe1c3a1,-6+16*t,8+t*23,12.8-4*t,1.73,1.74,1.66)
 }
}
export function dursey(g){
 // A rectangular carrier hangs on the moving bogie below the hauling cable.
 for(const s of both){
  const x=s*33;
  reef(g,x,0,0,s<0?11:17,44,11,0x709540,granite,s+5);
  for(let z of both){
   const p=s=>[x+s*3.71,0,z*2.89];
   for(let k of both){
    rod(g,slate,p(k),[x+k*1.14,25,z*1.11],.42,.04,5);
    rod(g,slate,[x+3.71*k,0,z*2.89],[x-1.9*k,17,z*1.75],.21,.01,5);
    rod(g,slate,[x+k*2,17,z*1.75],[x-1.19*k,24,z*1.15],.21,.01,5)
   }
   for(let j=0;j<4;j++)box(g,slate,x,j*7.5+2,z*(2.75-j*.5),7.02-1.55*j,.32,.35);
   box(g,0xad4529,x,25,0,3.2,.83,5)
  }
 }
 for(let k of both)for(let j=0;j<24;j++){
  const p=t=>[t*2.75-33,21+4*((t-12)/12)**2,1.32*k];
  rod(g,slate,p(j),p(j+1),.112,0,5)
 }
}
export function cabin(g){
 box(g,0x4681b7,0,0,0,5.4,3.35,3.11);
 box(g,glass,0,.67,0,5.48,1.44,3.18);
 box(g,white,0,1.85,0,5.65,.33,3.42);
 for(const k of [-2,-1,0,1,2])box(g,white,k*1.31,.66,0,.16,1.56,3.25);
 for(const k of both)rod(g,slate,[k*2,2,0],[0,4,k*1.32],.13);
 box(g,slate,0,4,0,1.18,.62,3.24)
}

// https://www.irishlights.ie/media/51975/Fastnet-Fact-Sheet-FINAL.pdf
export function fastnet(g){
 // Pale granite bell tower on the high black crag. The short, dark
 // cylindrical stump on its shoulder is the foot of the former iron tower.
 const lead=0x474248,stone=0xd2c9b5;
 for(let i=0;i<5;i++){
  const x=6*i-10,h=[3,8,12,17,7][i];
  reef(g,x,h,i%2*3,8,h+3,9,shale[2],shale,i+341)
 }
 cyl(g,lead,8,19,2,3.66,4.2,3.29,10);
 cyl(g,stone,-3,14,1,6.1,10,4.1,18);
 cyl(g,stone,-3,29,1,4.1,20,3.22,18);
 for(let j=0;j<4;j++)box(g,dark,-3,20.8+j*4.6,5.02-j*.2,.9,1.67,.25);
 cyl(g,stone,-3,39,1,3.22,1.81,4.67,18);
 cyl(g,lead,-3,40.21,1,4.74,.71,4.72,18);
 cyl(g,lead,-3,40.93,1,3.29,1.11,3.29,18);
 cyl(g,0xffdf86,-3,43.44,1,2.81,4.02,2.81,18,-1);
 for(let i=0;i<12;i++){
  const a=TAU*i/12;
  cyl(g,lead,-3+2.91*cos(a),43.4,1+2.91*sin(a),.13,4.16,.13,5)
 }
 cyl(g,lead,-3,46,1,3.5,1,3.4,18);
 ball(g,lead,-3,46.3,1,3.2,1.9,3.22,.03,9)
}
// The pale nesting ledges of Little Skellig, apart from the monastic island.
// https://heritageireland.ie/assets/uploads/2020/03/7147-OPW-SkelligMichael-A5-visitor-guide_ENG_v8_spreads.pdf
export function littleSkellig(g){
 for(let i=0;i<7;i++){
  const x=i*6-18,h=[6,14,25,18,28,12,8][i];
  reef(g,x,h,0,5,h+5,7,0xdcd4c3,granite,i+76);
  if(h>9)for(let j=0;j<8;j++){
   const y=h*(.63+.31*(1+cos(j+.31*i))*.5);
   box(g,0xe8e0db,x+3.7*sin(2.91*j),y,5.26+1.5*cos(j),1.84,1.28,1.07).rotation.y=j*.72
  }
 }
}
