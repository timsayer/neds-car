// Shared parts of the houses, towers and headlands along the northern coast.
// The palette shifts from grey quartzite to sandstone to flat, broken limestone.
import {PI, TAU, group, box, cyl, ball, faces, rod, quad} from './render.js';
import {seeded} from './ribbons.js';
export const both=[-1,1],white=0xfff9df,red=0xca3026,gold=0xffc24f,navy=0x16273a,
 glass=0x224455,iron=0x384454,slate=0x465061,stone=0x998d7c,ash=0xb9b3a2,
 cream=0xefe1b9,grass=0x679438,moss=0x7d9f44;
export function child(p,x,y,z,yaw=0,k=1){
 const g=group(p,x,y,z);g.rotation.y=yaw;g.scale.setScalar(k);return g
}
export function pane(p,x,y,z,w,h,c){
 quad(p,c,[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z])
}
export function sash(p,x,y,z,w=1.1,h=1.9,edge=white){
 pane(p,x,y,z,w+.28,h+.31,edge);
 pane(p,x,y,z+.022,w,h,glass);
 pane(p,x,y,z+.044,w,.083,edge);
 pane(p,x,y,z+.064,.062,h,edge)
}
export function roof(p,y,w,d,h,c,wall=cream){
 for(const k of both){
  const a=[w*.5*k,y,d*.5],b=[w*.5*k,y,-d*.5],r=[w*.5*k,y+h,0];
  faces(p,wall,[a,b,r],[0,1,2]);
  box(p,c,0,y+h*.5,k*d*.25,w+.51,.28,Math.hypot(h,d*.5)+.45).rotation.x=k*Math.atan2(h,d*.5)
 }
 box(p,c,0,y+h+.09,0,w+.65,.22,.36)
}
export function cottage(p,x,y,z,colour=white,yaw=0,k=1,tiles=slate){
 const g=child(p,x,y,z,yaw,k),thatch=tiles===gold;
 box(g,colour,0,1,0,11,6.25,5.8);
 roof(g,4.1,11,6,2.2,thatch?0xbd8135:tiles,colour);
 for(const side of both){
  for(const u of [2.01,4.06])sash(g,side*u,2.19,2.93,.94,1.47,thatch?0x4e6e54:ash);
  box(g,colour,side*4.83,5.85,0,.87,2.63,1.03);
  box(g,thatch?white:navy,side*4.83,7.12,0,1.08,.28,1.26);
  if(thatch)box(g,gold,0,4.08,side*3.08,11.67,.48,.56)
 }
 box(g,thatch?0x00715c:red,0,1.47,2.94,1.48,3,.14);
 box(g,glass,0,2.36,3.02,1.15,.64,.08);
 box(g,stone,0,.04,3.33,1.91,.24,1.07);
 return g
}
export function shop(p,x,z,width,height,tone,trim){
 const g=child(p,x,0,z);
 box(g,tone,0,height/2-1,0,width,height+2,8.8);
 roof(g,height,width,8.91,2.27,slate,tone);
 box(g,tone,width*.34,height+1.94,0,1.27,2.46,1.46);
 box(g,iron,width*.34,height+3.21,0,1.45,.27,1.68);
 for(let y=height-1.91;y>4.7;y-=3.13)for(const j of [-1,0,1])sash(g,j*width*.29,y,4.42,1.08,1.66);
 box(g,trim,0,2,4.5,width-.18,4.3,.3);
 for(const k of both){
  sash(g,k*width*.287,1.98,4.68,width*.28,2.13,cream);
  box(g,cream,k*(width/2-.39),1.72,4.71,.23,3.71,.22)
 }
 pane(g,0,1.65,4.71,1.38,3.2,navy);
 pane(g,0,2.29,4.74,1.09,1.58,glass);
 box(g,gold,0,3.57,4.73,width-.29,.09,.23);
 box(g,trim,0,4.33,4.7,width-.12,.31,.63)
}
export function tower(p,x,h,z,w=7,d=w,colour=stone,rampart=true){
 const g=child(p,x,0,z);
 box(g,colour,0,h*.5-2,0,w,h+4,d);
 const sides=[d,w,d,w];
 for(let i=0;i<4;i++){
  const side=child(g,0,0,0,i*PI/2),r=sides[i]/2,b=sides[(i+1)%4];
  for(let y=2;y<h-1.6;y+=4.1){
   pane(side,0,y,r+.023,1.06,2.01,iron);
   pane(side,0,y,r+.047,.25,1.86,navy);
   box(side,ash,0,y-1.07,r+.04,1.53,.24,.27)
  }
  if(rampart){
   box(side,colour,0,h-.37,r,b+.87,1.13,.68);
   box(side,ash,0,h-1.02,r,b+.93,.23,.83);
   const n=Math.max(3,Math.round(b/2.32));
   for(let j=0;j<n;j++)box(side,colour,-b/2+b*j/n,h+.71,r,b*.56/n,1.32,.79)
  }
 }
 return g
}
export function steeple(p,x,z,h=17,round=false){
 if(round){
  cyl(p,stone,x,h/2-2,z,2.9,h+4,2.42,16);
  cyl(p,slate,x,h+3.27,z,2.78,6.56,.03,16);
  for(let i=0;i<8;i++){
   const side=child(p,x,h-2,z,i*TAU/8);pane(side,0,0,2.48,.83,2.06,iron)
  }
 }else{
  tower(p,x,h,z,5.73,5.73,ash);
  cyl(p,slate,x,h+5.24,z,4.02,10.52,.11,8);
  rod(p,iron,[x,h+10,z],[x,h+12.43,z],.12,0,5);
  rod(p,iron,[x-.82,h+11.61,z],[x+.82,h+11.61,z],.12,0,5)
 }
}
export function church(p,wall=ash,h=15){
 box(p,wall,0,3,0,18,10.2,8.4);
 roof(p,8,18,8.54,4.28,slate,wall);
 for(let i=-2;i<=2;i++){
  const x=i*3.42;
  box(p,stone,x-1.52,3,4.23,.47,8.63,.95);
  pane(p,x,4.5,4.23,1.41,4.21,navy);
  faces(p,navy,[[x-.705,6.6,4.23],[x+.705,6.6,4.23],[x,7.61,4.23]],[0,1,2]);
  pane(p,x,4.75,4.27,.12,4.67,cream);
  pane(p,x,5.6,4.29,1.43,.12,cream)
 }
 steeple(p,-8.83,.02,h)
}
export function cross(p,h,ring=false){
 box(p,stone,0,-.63,0,3.71,2.19,3.13);
 box(p,ash,0,h*.5,0,h*.155,h,h*.11);
 box(p,ash,0,h*.733,0,h*.56,h*.14,h*.115);
 if(ring)for(let i=0;i<16;i++){
  const v=j=>[Math.cos(j*PI/8)*h*.186,h*(.733+Math.sin(j*PI/8)*.186),0];
  rod(p,stone,v(i),v(i+1),h*.036,0,6)
 }
}
export function island(p,w,d,h,top=grass,seed=112){
 // A broken elliptical headland, flat enough to carry a building.
 const n=28,rng=seeded(seed),pts=Array.from({length:n},(_,j)=>[Math.sin(j*TAU/n)*(1+rng()*.23)*w,Math.cos(j*TAU/n)*(1+rng()*.19)*d]);
 function edge(j,a,y){const [x,z]=pts[j%n];return [x*a,y,z*a]}
 for(let j=0;j<n;j++){
  const a=edge(j,1,0),b=edge(j+1,1,0);
  faces(p,top,[a,b,[0,0,0]],[0,1,2]);
  quad(p,j%2?0x5c7935:0x729644,a,b,edge(j+1,1.06,-1),edge(j,1.06,-1));
  quad(p,[0x82725f,0x594f51,0x52494b,0x716562][j%4],edge(j,1.06,-1),edge(j+1,1.06,-1),edge(j+1,1.24,-h),edge(j,1.24,-h)).gloss=-1.04
 }
}
export function ledge(p,w,d,h,layers,seed=137,ice=false){
 // Sedimentary beds meet vertical fissures. Preserve the silhouette between
 // successive seams and vary the width on each separate rock face.
 const rng=seeded(seed),n=13;
 const tone=ice?[0x505c6a,0x67697b,0x928788,0x988d8b,0x727277,0xc9bb9f]:
 [0x6c595a,0x564e51,0x7a625b,0x85716a,0x654e49,0xab8e77];
 const vertices=Array.from({length:n},(_,j)=>{
  const a=TAU*(j+.4)/n;
  return [w*Math.sin(a)*(.88+rng()*.14),d*Math.cos(a)*(.89+rng()*.14),rng()]
 });
 let last;
 for(let j=0;j<=layers;j++){
  const y=j/layers,scale=(1-.21*y)*(j%2===0?1.01:1);
  const row=vertices.map(([x,z,u])=>[x*scale*(1+.02*rng()),h*(y+(1-y)*(.014*u+.012*x/w)),z*scale]);
  if(last)for(let i=0;i<n;i++){
   const k=(i+1)%n,c=j===layers?(i%2?moss:grass):j%5===2?tone[5]:tone[(i+Math.floor(rng()*3))%5];
   quad(p,c,last[i],last[k],row[k],row[i]).gloss=-1.04
  }
  else for(let i=0;i<n;i++)quad(p,tone[i%5],row[i],row[(i+1)%n],[row[(i+1)%n][0],-7,row[(i+1)%n][2]],[row[i][0],-7,row[i][2]]);
  last=row
 }
 for(let i=0;i<n;i++)faces(p,moss,[last[i],last[(i+1)%n],[0,h,0]],[0,1,2])
}
export function ship(p,hooker=false,hull=red){
 const sail=0xa53b24;
 // A deep black hull and two jibs distinguish the Galway hookers.
 const lower=hooker?0x1d2830:hull;
 for(const k of both){
  const a=[0,1.53,-6.4],b=[k*1.87,1.29,-2],c=[k*1.76,1.46,4.77];
  quad(p,lower,a,b,[k*1.47,-.49,-2],[0,-.2,-5.04]);
  quad(p,lower,b,c,[k*1.34,-.47,4.41],[k*1.47,-.49,-2]);
  rod(p,white,a,b,.071,0,5);rod(p,white,b,c,.08,0,5);
  if(!hooker)for(let j=-1;j<=2;j++)ball(p,navy,k*1.81,1,j*1.63,.27,.48,.29,.02,5)
 }
 box(p,lower,0,.46,4.63,3.34,1.99,.34);
 box(p,0x917151,0,1.09,1,3.25,.17,6.98);
 if(hooker){
  rod(p,0x5a4332,[0,1,-1.21],[0,13.08,-1.21],.134,0,6);
  rod(p,0x5a4332,[0,1.16,-4],[0,2.34,-9.08],.123,0,6);
  quad(p,sail,[0,2,-1],[0,12.87,-1],[0,7.99,5.36],[0,2.27,5.61]);
  for(let j=0;j<2;j++)faces(p,[0xbb5430,0x943921][j],[[0,2.18,-1.45-4.05*j],[0,11.86-j,-1.45-j],[0,2.31,-5.11-3.71*j]],[0,1,2]);
 }else{
  box(p,white,0,2.11,-1.29,3.03,2.05,3.43);
  box(p,glass,0,2.59,-1.29,3.07,.85,3.55);
  for(const s of both)box(p,white,s*1.26,2.6,-3.11,.1,1.04,.1);
  box(p,hull,0,3.21,-1.29,3.49,.39,3.72);
  cyl(p,iron,0,4.71,-1.43,.12,3.25,.11,6);
  rod(p,iron,[0,3.72,3.55],[0,1.39,4.73],.11,0,5);
  rod(p,iron,[0,3.72,3.55],[0,1.39,1.22],.11,0,5)
 }
}
