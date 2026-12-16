// Scenery for the snow circuit. All heights are absolute metres above the grid.
import {V,group,cyl,rod,box,quad,batch,PI,TAU,clamp} from './render.js';
import {frame,length,d2,peak} from './track.js';
import {ribbonBatch,seeded,stamp} from './ribbons.js';

const base=-20,snow=0xeefaff,gold=0xffbf3e,red=0xb62b27,ink=0x29233b;
const flags=[0x0869cb,0xfff7e7,0xe63a35,0x05ad86,0xffc829];
const lake=(x,z,r=0)=>Math.abs(x)<150+r&&z< -530+r&&z> -730-r;
const {cos,sin,abs}=Math;

// Break the ridge line into alternating spurs and shaded gullies. The snow
// fingers reach further down the shaded side of each shoulder.
function mountain(mesh,r,x,z,w,peak,near){
 const n=near?12:10,azimuth=r()*TAU,lean=r()*.31-.155,skew=r()*.32-.16;
 const cols=[
  [0x253652,0x3b4b6b,0x526b84,0x7792ad],
  [0x30425d,0x4b6083,0x637c96,0x89a5bd],
  [0x405883,0x6387b5,0x94bed9,0xb7d8f7],
  [0x598ac5,0x86b9e5,0xc9edff,0xf2faff],
  [0x89bde9,0xafd8ff,0xecfcff,0xfff7e9],
  [0x98caff,0xc6eaff,0xf5fcff,0xfff2dd]
 ];
 const ribs=[];
 for(let i=0;i<n;i++){
  const a=azimuth+TAU*i/n;
  const reach=(i%2?.68:.88)+r()*.11;
  const snowLine=.54+.17*r()-(i%2?.14:0);
  const ridge=[];
  for(const u of [0,.18*r()+.12,snowLine-.08,snowLine,snowLine+.11,.79+r()*.09,1]){
   const rad=reach*w*(1-u)*(u?.81+.34*r():1),angle=a+.13*u;
   ridge.push(V(x+rad*cos(angle)+lean*w*u,base-2+(peak-base+2)*u,z+rad*sin(angle)+skew*w*u))
  }
  ribs.push(ridge)
 }
 for(let i=0;i<n;i++){
  const a=ribs[i],b=ribs[(i+1)%n],angle=azimuth+(i+.5)*TAU/n;
  const light=.48+.33*cos(angle+.74)+(i%2?.19:-.19);
  for(let j=0;j<6;j++){
   const level=clamp(Math.floor(4*light+r()*.54),0,3);
   const color=cols[j][level],other=cols[j][clamp(level+(r()<.5?-1:1),0,3)];
   if((!near&&j!==3)||j===5)mesh.face(a[j],b[j],b[j+1],a[j+1],color);
   else{
    mesh.face(a[j],b[j],a[j+1],a[j+1],color);
    mesh.face(b[j],b[j+1],a[j+1],a[j+1],other)
   }
  }
 }
}
function ridges(root,r){
 // Localised tiles let the renderer discard ranges behind the camera.
 for(let x=-500;x<1700;x+=220)for(let z=-1500;z<600;z+=220){
  const tile=ribbonBatch(root,740);
  // A pale snowfield under the crags is visible through the loop and gaps.
  for(let a=x;a<x+220;a+=55)for(let b=z;b<z+220;b+=55){
   tile.face(V(a,base,b),V(a+55,base,b),V(a+55,base,b+55),V(a,base,b+55),0xadcce1,-1.25)
  }
  for(let i=0;i<6;i++){
   const X=x+110*(i%2)+r()*90,Z=z+73*(i%3)+r()*72;
   const d=Math.sqrt(d2(X,Z));
   if(d<60||d>545)continue;
   const w=Math.min(160+r()*78,(d-26)*.92);
   if(lake(X,Z,w))continue;
   const h=Math.min(440,(d-28)*(.88+r()*.98));
   mountain(tile,seeded(Math.round(X*611+Z*377)),X,Z,w,h,false)
  }
  tile.finish()
 }
 // Landmark spires to frame the first climb, jump landing and inversion.
 for(const [x,n,w,h] of [
  [-88,208,65,220],[140,270,108,287],[-162,82,119,185],
  [65,-206,90,198],[-103,-106,63,159],[220,608,64,130],
  [-255,650,99,220],[-86,855,68,184],[86,830,57,149],
  [693,489,65,147],[1030,450,81,180],[1289,557,89,259],
  [1205,1150,157,339],[762,981,94,225],[400,59,131,282]
 ]){
  const radius=Math.min(w,Math.sqrt(d2(x,-n))-23);
  if(radius<15)continue;
  const tile=ribbonBatch(root,625);
  mountain(tile,r,x,-n,radius,h,true);
  tile.finish()
 }
}

function grove(r){
 const g=group(null);
 for(let i=0;i<4;i++){
  const x=(r()-.5)*6,z=i*3.9-5.5,h=6+r()*8;
  cyl(g,0x453445,x,h*.115,z,.28,h*.43,.21,5);
  for(let j=0;j<3;j++){
   const y=h*(.37+.195*j),width=h*(.227-.041*j);
   cyl(g,[0x143955,0x195665,0x288793][j],x,y,z,width,h*.44,.04,7);
   cyl(g,[0x90c8ee,0xc0e5fd,0xfafcff][j],x,y+h*.067,z,width*.96,h*.388,.02,7,0)
  }
 }
 return batch(g)
}
function bunting(g,a,b,y,z){
 const point=t=>[a+(b-a)*t,y-1.3*sin(t*PI),z];
 for(let x of [a,b]){
  cyl(g,ink,x,y*.5,z,.105,y+.3,.075,6);
  cyl(g,gold,x,y+.25,z,.25,.55,.025,6)
 }
 for(let i=0;i<20;i++){
  const [x,h]=point(i/20),[u,v]=point((i+.85)/20);
  rod(g,ink,point(i/20),point((i+1)/20),.032,.01,4);
  quad(g,flags[i%5],[x,h,z],[u,v,z],[u+.31,v-.95,z+.39],[x+.22,h-.89,z+.34])
 }
}
function terrace(g,x,y,z,w,h,d,paint){
 const p=group(g,x,y,z);
 box(p,paint,0,h/2,0,w,h,d);
 box(p,ink,0,h-.68,0,w+.33,.36,d+.42);
 box(p,red,0,h-.31,0,w+.78,.42,d+.75);
 box(p,snow,0,h+.03,0,w+1,.29,d+.93);
 const n=Math.floor(w/2.8);
 for(let i=0;i<n;i++){
  const dx=(i-(n-1)/2)*2.8;
  box(p,ink,dx,h-2.31,d/2,1.47,1.76,.19);
  box(p,i%3?0xffb439:0xffeb95,dx,h-2.29,d/2+.11,.98,1.21,.14,0,-1);
  box(p,ink,dx,h-2.31,d/2+.2,.112,1.42,.095);
  box(p,ink,dx,h-1.39,d/2+.11,1.92,.27,.5)
 }
 for(let k of [-1,1])for(let i=-1;i<=1;i++){
  box(p,ink,k*w*.5,h-2.31,i*2.08,.21,1.71,1.36);
  box(p,0xffbd52,k*(w*.5+.11),h-2.32,i*2.08,.14,1.27,.87,0,-1)
 }
}
function temple(){
 const g=group(null);
 for(let k of [-1,1]){
  terrace(g,12*k,-1,1,9,6,9,0xfff2d4);
  terrace(g,9*k,4,-3,8,5,8,0xffe2b5)
 }
 terrace(g,0,-1,0,16,7,13,0xfffcf1);
 terrace(g,0,6,-1,13,4.8,10,0xc9322a);
 terrace(g,0,10.8,-1,10,4,8,0xb13125);
 box(g,ink,0,2.09,6.67,3.65,4.24,.3);
 for(let i=0;i<5;i++)box(g,0xa9c4da,0,.1-i*.24,7.1+i*.7,6+i*.3,.38,.84);
 for(let k of [-1,1]){
  cyl(g,red,k*2.15,2.2,7.26,.24,4.37);
  box(g,gold,k*2.15,3.84,7.26,.64,.19,.61)
 }
 box(g,gold,0,4.4,7.14,6,.45,2.71);
 for(let j=0;j<2;j++){
  const p=group(g,0,15+1.72*j,-1);
  p.scale.setScalar(1-.23*j);
  for(let k of [-1,1]){
   box(p,0xdc741d,k*3.4,.09,0,7.47,.38,10.6).rotation.z=-k*.23;
   box(p,gold,k*3.4,.38,0,7.66,.31,10.85).rotation.z=-k*.23;
   for(let b of [-1,1])cyl(p,gold,k*7,-.14,5.24*b,.34,1.12,.05,6)
  }
  box(p,red,0,1.14,0,8,1.83,6)
 }
 for(let i=-1;i<=1;i++){
  cyl(g,gold,i*3,18.7,-1,.5,2.01,.11,7);
  cyl(g,gold,i*3,19.3,-1,.34,.42,.04,8)
 }
 bunting(g,-14,14,7.9,9);
 return batch(g)
}
function shrine(){
 const g=group(null);
 for(let j=0;j<3;j++)box(g,j===1?red:0xfff5e4,0,j*.76,0,6-j*.81,.85,6-j*.81);
 cyl(g,snow,0,3.33,0,1.81,3.22,2.25,10);
 cyl(g,0xfffaf0,0,5.25,0,2.25,.74,1.3,10);
 box(g,red,0,6.1,0,2.88,1.27,2.88);
 for(let j=0;j<7;j++)cyl(g,gold,0,6.95+j*.44,0,1.61-.19*j,.49,1.12-.18*j,10);
 cyl(g,gold,0,10.42,0,1.16,.32,.17,9);
 cyl(g,gold,0,11.16,0,.28,1.2,.03,9);
 bunting(g,-8,8,5.84,3.4);
 return batch(g)
}

// Flat-topped outcrops hold the treeline and the stepped monastery compounds.
// Skirts extend all the way to the valley floor, even along the highest ridge.
function outcrop(mesh,r,p,w){
 const row=[];
 for(let j=0;j<10;j++){
  const a=j*TAU/10;
  const point=(u,y)=>V(p.x+w*cos(a)*u,y,p.z+w*sin(a)*u);
  row.push([
   point(1.25+r()*.19,base-1),
   point(1.18+r()*.1,base+.71*(p.y-base)+r()*2),
   point(.98+r()*.21,p.y-1-r()*2),
   point(.93+r()*.13,p.y)
  ])
 }
 for(let i=0;i<10;i++){
  const a=row[i],b=row[(i+1)%10],dark=i%3===0;
  mesh.face(a[0],b[0],b[1],a[1],dark?0x273858:0x405779);
  mesh.face(a[1],b[1],b[2],a[2],dark?0x47628a:0x627b9d);
  mesh.face(a[2],b[2],b[3],a[3],dark?0x8eb8de:0xc5e8f8);
  mesh.face(a[3],b[3],p,p,dark?0xd0edfc:0xdff6ff,-1.25)
 }
}
function ice(r){
 const g=group(null);
 for(let i=0;i<6;i++){
  const x=4*r()-2,z=(i-2.5)*1.83,h=5+10*r(),a=.18*r()-.09;
  const p=group(g,x,-1,z);p.rotation.z=a;
  cyl(p,0x428bb9,0,h*.33,0,2.2,h*.74,1.63,5,.13);
  cyl(p,0x79cdf4,0,h*.78,0,1.66,h*.19,1.52,5,.09);
  cyl(p,0xc2f7ff,0,h*.935,0,1.53,h*.13,.03,5,.03)
 }
 return batch(g)
}
function settlements(root,r){
 const hall=temple(),stupa=shrine(),plots=[];
 for(const [s,side,scale,main] of [
  [49,-1,.85,true],[97,1,.91],[194,-1,.84],[315,1,1.05,true],
  [875,1,1.21,true],[1100,-1,.9],[1190,-1,1.19,true],
  [1560,1,1.08],[1752,-1,.9],[2225,1,1,true],[2340,-1,.9],
  [2560,1,1.14,true],[2722,-1,.78],[3490,1,1.08],[3620,1,1.23,true],
  [3840,-1,.9],[4120,-1,1.02],[4380,1,1.05,true],[4608,-1,.86],
  [4990,1,.83,true],[5210,-1,1.09],[5360,1,.88]
 ]){
  const f=frame(s),w=(main?21:11)*scale;
  const p=f.at(side*(w+18));p.y=f.pos.y+(main?2:-1.16);
  if(d2(p.x,p.z)<(w+13)**2||lake(p.x,p.z,w))continue;
  const tile=ribbonBatch(root,455);
  outcrop(tile,r,p,w);tile.finish();
  stamp(root,main?hall:stupa,p,f.yaw-side*PI*.37,scale,435);
  plots.push({p,w})
 }
 return plots
}
function flanks(root,r,plots){
 const woods=[grove(r),grove(r),grove(r)],seracs=ice(r);
 for(let start=0;start<length;start+=145){
  const tile=ribbonBatch(root,429);
  let count=0;
  for(let s=start+6;s<Math.min(length,start+145);s+=14+7*r()){
   if(s>peak.loopIn-67&&s<peak.loopOut+67||peak.hands.some(h=>abs(h.s-s)<35)
    ||peak.cross.some(t=>abs(t-s)<37))continue;
   const f=frame(s);
   for(const k of [-1,1]){
    // Leave occasional open sides on the descents for a view down to the lake.
    if((s>335&&s<618||s>3730&&s<4040)&&k===1||r()<.26)continue;
    const w=8.2+3*r(),p=f.at(k*(w+13+r()*5));
    if(d2(p.x,p.z)<(w+12)**2||lake(p.x,p.z,w*1.6))continue;
    if(plots.some(t=>(t.p.x-p.x)**2+(t.p.z-p.z)**2<(w+t.w)**2))continue;
    p.y=f.pos.y-3+r()*5;
    outcrop(tile,r,p,w);count++;
    const icy=p.y>95||s>1310&&s<1640||s>4190&&s<4400;
    if(icy&&r()<.4)continue;
    stamp(root,icy?seracs:woods[Math.floor(r()*3)],p,f.yaw+r()*.3,.69+r()*.55,275)
   }
  }
  if(count)tile.finish()
 }
}
export function himalaya(root){
 const r=seeded(15384);
 ridges(root,r);
 const plots=settlements(root,r);
 flanks(root,r,plots)
}
