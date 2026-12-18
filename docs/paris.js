// Original low-poly studies for the Paris race. Landmarks are authored in
// metres before the common city compression. The outward face is local +Z.
import {frame,along} from './track.js';
import {lettering} from './londonstreet.js';
import {PI,TAU,group,faces,box,cyl,ball,shade,batch} from './render.js';

const {sin,cos,hypot,sqrt}=Math,two=[-1,1];
const ivory=0xffefd2,stone=0xe2cdaf,cream=0xf9e0bc,sand=0xc1a17f,carve=0xad8767,
 slate=0x374669,zinc=0x658197,lead=0x46546e,ink=0x18253e,glass=0x406080,
 brass=0xd28322,gold=0xffc32c,lemon=0xffed83,bronze=0x38756f,verdigris=0x5bc0ab,
 iron=0x214048,white=0xfffeec,blue=0x114baa,red=0xdb3037;
const turn=(p,a,x=0,y=0,z=0)=>{const g=group(p,x,y,z);g.rotation.y=a;return g};
function disc(p,c,x,y,z,r,n=16){
 const v=[],idx=[];
 for(let j=0;j<n;j++){
  v.push([x+r*cos(TAU*j/n),y+r*sin(TAU*j/n),z]);
  if(j>=2)idx.push(0,j-1,j)
 }
 return faces(p,c,v,idx,.11)
}
const globe=(p,c,x,y,z,r,h=r,d=r)=>ball(p,c,x,y,z,r,h,d,.1,6);
const panel=(p,c,x,y,z,w,h,g=.02)=>faces(p,c,[[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]],[0,1,2,2,3,0],g);
const rect=(p,c,a,b,d,e,g=.02)=>faces(p,c,[a,b,d,e],[0,1,2,2,3,0],g);
const tri=(p,c,a,b,d)=>faces(p,c,[a,b,d],[0,1,2],.05);
function beam(p,c,a,b,r){
 // Four-sided hollow section. Eight vertices per brace or balcony rail.
 const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=hypot(dx,dy,dz),n=hypot(dx,dz);
 const u=n?[-dz/n,0,dx/n]:[1,0,0],v=n?[dx*dy/(n*l),-n/l,dz*dy/(n*l)]:[0,0,-1];
 const pts=[];
 for(const t of [a,b])for(const [i,j] of [[1,1],[-1,1],[-1,-1],[1,-1]])pts.push(t.map((x,k)=>x+r*(i*u[k]+j*v[k])));
 faces(p,c,pts,[0,1,5,5,4,0,1,2,6,6,5,1,2,3,7,7,6,2,3,0,4,4,7,3],.06)
}
function arch(p,c,x,y,z,w,h,point=false){
 const r=w/2,top=y+h-(point?1.74:1)*r;
 const v=[[x-r,y,z],[x+r,y,z]],idx=[];
 for(let i=0;i<=10;i++){
  const a=i*PI/10;
  v.push([x+r*cos(a),top+r*(sin(a)+(point?.74*(1-Math.abs(cos(a))):0)),z]);
  idx.push(0,i+1,i+2)
 }
 faces(p,c,v,idx,.05)
}
function hip(p,c,x,y,z,w,h,d,topW=w*.72,topD=d*.7){
 const a=w/2,b=d/2,u=topW/2,v=topD/2;
 const lo=[[-a,b],[a,b],[a,-b],[-a,-b]].map(([i,j])=>[x+i,y,z+j]);
 const hi=[[-u,v],[u,v],[u,-v],[-u,-v]].map(([i,j])=>[x+i,y+h,z+j]);
 for(let i=0;i<4;i++)rect(p,c,lo[i],lo[(i+1)%4],hi[(i+1)%4],hi[i]);
 if(u*v)rect(p,c,...hi)
}
function cutout(p,c,w,d,h,rise,rim){
 // Through-arch. The barrel actually opens to the opposite side.
 const yy=i=>h-rise+rise*sqrt(Math.max(0,1-(i/10)**2));
 for(let i=-10;i<10;i++){
  const a=w*i/20,b=w*(i+1)/20,t=yy(i),u=yy(i+1);
  rect(p,carve,[a,t,-d/2],[b,u,-d/2],[b,u,d/2],[a,t,d/2]);
  for(const k of two){
   const z=d/2;
   rect(p,c,[k*a,t,k*z],[k*b,u,k*z],[k*b,h+rim,k*z],[k*a,h+rim,k*z]);
   rect(p,i%2?cream:ivory,[k*a,t,k*(z+.2)],[k*b,u,k*(z+.2)],[k*1.11*b,u+.85,k*(z+.2)],[k*1.11*a,t+.85,k*(z+.2)])
  }
 }
}
function flag(p,x,y,z,k=1){
 cyl(p,iron,x,y+3*k,z,.11*k,6*k,.08*k,5);
 for(let i=0;i<3;i++){
  const a=x+i*1.25*k,b=a+1.25*k;
  rect(p,[blue,white,red][i],[a,y+k*3.3,z],[b,y+k*3.3,z],[b,y+k*5.9,z],[a,y+k*5.9,z],-1)
 }
}
function statue(p,x,y,z,k,c,wings=false){
 const g=group(p,x,y,z);g.scale.setScalar(k);
 cyl(g,c,0,.32,0,.21,.64,.103,6);
 cyl(g,c,0,.67,0,.11,.26,.18,6);
 globe(g,c,0,.904,0,.111,.129,.11);
 for(const side of two){
  beam(g,c,[side*.14,.72,0],[side*.34,side===1?.97:.49,0],.047);
  if(wings){
   for(let i=0;i<3;i++)tri(g,c,[side*.02,.53,-.095],[side*(.61+i*.097),1.26-.16*i,-.11],[side*.11,.81,-.19]);
  }
 }
}
function col(p,x,y,z,r,h,c=ivory){
 cyl(p,c,x,y+h*.5,z,r,h,r*.85,8);
 for(const j of [y+r*.35,y+h-r*.36])box(p,c,x,j,z,r*2.73,r*.72,r*2.73)
}
function clock(p,x,y,z,r,light=true){
 disc(p,brass,x,y,z,r*1.14,20);disc(p,light?ivory:ink,x,y,z+.15,r,20);
 for(let i=0;i<12;i++){
  const t=i*PI/6;
  panel(p,light?ink:gold,x+sin(t)*r*.82,y+cos(t)*r*.82,z+.28,r*.09,r*.16)
 }
 for(const [a,b] of [[-.48,.34],[.61,.4]])beam(p,light?slate:gold,[x,y,z+.36],[x+a*r,y+b*r,z+.36],r*.047)
}
function arcTriomphe(p){
 // Arc principal 29.42 m high, side passages 18.68 m. Four separate
 // piers let the open arches and vaults read from the Étoile roundabout.
 box(p,sand,0,-.27,0,53,.9,31);
 for(const i of two){
  const x=i*15.84;
  for(const j of two){
   box(p,stone,x,10.5,j*7.7,13.14,21,6.84);
   box(p,sand,x,1.62,j*7.7,13.65,3.24,7.22);
   box(p,ivory,x,3.3,j*7.7,13.8,.35,7.68)
  }
  cutout(turn(p,PI/2,x),stone,8.56,13.14,18.68,4.28,2.32)
 }
 cutout(p,stone,18.54,22.22,29.42,9.27,1.25);
 for(const i of two)box(p,stone,15.84*i,25.77,0,13.14,9.61,22.22);
 for(const [h,y,w,d,c] of [[3.2,32.1,44.84,22.25,cream],[1.12,34.21,45.85,22.94,ivory],[4.46,36.92,45.16,22.54,sand],[1.45,39.83,46.98,24.17,ivory],[.59,40.8,45.93,23.45,carve],[6.8,44.49,44.68,22.24,stone],[1.44,48.6,45.57,23.28,ivory],[.45,49.54,45.28,22.87,sand]])box(p,c,0,y,0,w,h,d);
 for(let i=0;i<4;i++){
  const g=turn(p,i*PI/2),front=!(i%2),z=front?11.15:22.44;
  for(let j=front?-7:-3;j<=(front?7:3);j++){
   const x=j*2.95;
   panel(g,sand,x,44.51,z,2.52,5.1);
   panel(g,cream,x,44.66,z+.13,2.08,4.57);
   disc(g,sand,x,44.77,z+.21,.81,7);
   disc(g,stone,x,44.77,z+.35,.58,7)
  }
  for(let j=front?-19:-9;j<=(front?19:9);j++)panel(g,j%2?stone:cream,j*1.13,36.86,z+.49,.84,2.45+(j*j%5)*.24);
  if(!front){
   panel(g,carve,0,26.38,z+.24,13.41,8.41);
   panel(g,stone,0,26.38,z+.37,12.98,8);
   panel(g,sand,0,26.38,z+.49,11.92,7.14);
   for(let j=-3;j<=3;j++)statue(g,j*1.52,23.16,z+.62,5.6+sin(j*7),j%2?ivory:cream);
   for(const k of two){
    statue(g,k*5.11,17.59,z+.27,4.68,ivory,true);
    box(g,cream,k*8.2,10.34,z+.22,1.16,19.72,.68);
    for(let j=0;j<13;j++)panel(g,0xcdb295,k*7.73,4+j*1.11,z+.32,5.85,.17)
   }
   continue
  }
  for(const side of two){
   const x=side*15.92;
   box(g,ivory,x,4.17,11.91,11.73,1.24,3.14);
   panel(g,sand,x,12.7,11.3,9.4,16.81);
   for(let j=-2;j<=2;j++)statue(g,x+j*1.75,4.67,12.31+cos(j)*.6,5.9+cos(j)*1.32,j%2?cream:stone);
   statue(g,x,11.28,12.45,6.7,ivory,true);
   box(g,ivory,x,20.49,11.67,13.1,.76,1.3);
   panel(g,carve,x,25.54,11.27,10.31,5.93);
   for(let j=-3;j<=3;j++)panel(g,j%2?cream:stone,x+j*1.32,25.54,11.49,1.18,3.52+sin(j*4));
   statue(g,side*7,28.23,11.51,3.2,ivory,true)
  }
 }
 // Ceremonial tricolour suspended inside the main arch.
 for(let i=0;i<3;i++){
  const x=(i-1)*4;
  rect(p,[blue,white,red][i],[x-2,13,.76*sin(i)],[x+2,13,.76*sin(i+1)],[x+2,26,.76*sin(i+1)],[x-2,26,.76*sin(i)],-1)
 }
 // Tomb of the Unknown Soldier and small eternal flame.
 box(p,bronze,0,.43,7,3.08,.5,4.5);cyl(p,brass,0,.84,7,.91,.4,.61,9);
 cyl(p,0xff8425,0,1.45,7,.43,1.2,.01,6,-1)
}
function eiffel(p,city){
 const rust=0x955539,warm=0xbf7747,dark=0x663928;
 // Height, half outer and half inner extents of a pier. The four
 // independent tapered box trusses converge at the second observation deck.
 box(p,0xd5bd92,0,-.65,0,147,1.32,147);
 shade(p,0,.13,0,101,88,.34,.28);
 for(let k=0;k<4;k++){
  const g=turn(p,k*PI/2);
  for(const j of two){
   box(g,j===-1?0x7ead4b:0x94bd54,j*21,.15,59,22,.26,22);
   box(g,0x497536,j*21,.64,70,22,1.13,2);
   box(g,0xff6464,j*21,1.21,70,15,.46,1.32);
   streetlamp(g,j*9,69,false)
  }
  for(let i=-3;i<=3;i++)cyl(g,iron,i*2.06,.72,42,.24,1.24,.24,6)
 }
 const steps=[[0,62.5,37.5],[9,57,33.7],[20,51.6,29.5],[32,46.6,25.2],[44,42,21.5],[57,37.47,18.6],[71,33.2,16.3],[85,29.45,14.6],[100,26.06,12.6],[115,23,10.68]];
 for(const i of two)for(const j of two){
  const foot=group(p,i*50,0,j*50);
  box(foot,stone,0,1.39,0,25.2,2.85,25.2);
  hip(foot,sand,0,2.8,0,25.05,3.35,25.05,20.52,20.52);
  const corner=(row,k)=>[i*row[1+(k&1)],row[0],j*row[1+(k>>1)]];
  for(let k=1;k<steps.length;k++){
   const a=steps[k-1],b=steps[k];
   for(let m=0;m<4;m++)beam(p,dark,corner(a,m),corner(b,m),1.07);
   for(const [s,t] of [[0,1],[0,2],[1,3],[2,3]]){
    beam(p,rust,corner(a,s),corner(b,t),.71);
    beam(p,warm,corner(a,t),corner(b,s),.59);
    beam(p,rust,corner(b,s),corner(b,t),.69)
   }
  }
  // Inclined lift with a red cabin inside one pier.
  if(i===-1&&j===1){
   beam(p,dark,[-50,0,50],[-26,57,26],1.32);

  }
 }
 for(let j=0;j<4;j++){
  const g=turn(p,j*PI/2);
  // Broad decorative iron arches below the first floor.
  const archPt=(i,b)=>{const a=i*PI/24,y=2+sin(a)*(b?47:42);return [cos(a)*(b?41:36),y,53-y*.46]};
  for(let i=0;i<24;i++){
   for(let k=0;k<2;k++)beam(g,dark,archPt(i,k),archPt(i+1,k),.88);
   beam(g,rust,archPt(i,0),archPt(i+1,1),.55);
   const a=archPt(i,1);
   beam(g,warm,a,[a[0],55,31.3],.48)
  }
  const row=(i,s)=>{const h=115+i*10,r=6.3+16.3*(1-i/16)**2.31;return [s*r,h,r]};
  for(let i=0;i<16;i++){
   beam(g,dark,row(i,1),row(i+1,1),1.02);
   beam(g,warm,row(i,1),row(i,-1),.65);
   for(const k of two)beam(g,rust,row(i,k),row(i+1,-k),.68)
  }
  for(const k of two)beam(g,warm,[k*10.72,115,10.72],[k*3.92,275,3.92],.8);
  for(const [y,r] of [[57,38.5],[115,24.7],[276,9.9]]){
   for(let x=-r+1;x<r;x+=2.7)panel(g,gold,x,y-.67,r+.28,.45,2.63,-1)
  }
 }
 for(const [h,r] of [[57,38.5],[115,24.7],[276,9.9]]){
  for(const [u,t,c,k] of [[-3.25,1.5,rust,1.04],[-.8,3.43,ink,1],[1.04,.64,lemon,1.02],[2.25,1.82,warm,.93]])box(p,c,0,h+u,0,2*r*k,t,2*r*k)
 }
 cyl(p,rust,0,281,0,8.5,7.4,7.85,16);
 cyl(p,glass,0,286,0,7.7,3.4,7.7,16);
 cyl(p,dark,0,290,0,7.45,4.9,3.14,16);
 cyl(p,stone,0,311,0,1.7,38,.53,7);
 for(let i=0;i<5;i++)cyl(p,white,0,294+i*3,0,5-i*.55,1.2,5-i*.55,12);
 globe(p,red,0,330,0,.81);
 if(city.animate)batch(p);
 const lift=group(p);
 box(lift,red,0,0,0,7,6,7);
 box(lift,glass,0,.8,0,7.16,2.74,7.16);
 for(const side of two)for(const end of two)box(lift,gold,side*3.43,.8,end*3.43,.43,3,.43);
 const incline=t=>{
  const y=28+22*sin(t*.91),x=50-y*24/57;
  lift.position.set(-x,y,x)
 };
 incline(0);
 if(city.animate){batch(lift);city.animate(p,incline)}
}
function dome(p,c,trim,x,y,z,r,h,n=16){
 const a=group(p,x,y,z);
 let b=r,k=0;
 for(let i=1;i<=5;i++){
  const angle=i*PI/11,w=r*cos(angle),v=h*sin(angle);
  cyl(a,c,0,(k+v)/2,0,b,v-k,w,n,.24);
  for(let j=0;j<n;j+=2){
   const t=j*TAU/n;
   beam(a,trim,[cos(t)*b,k,sin(t)*b],[cos(t)*w,v,sin(t)*w],r*.028)
  }
  k=v;b=w
 }
}
function parade(p,y,z,n,width,c=ink,h=6,arched=false){
 for(let i=0;i<n;i++){
  const w=width/n,x=(i+.5)*w-width*.5;
  if(arched)arch(p,c,x,y-h*.5,z,w*.65,h);
  else panel(p,c,x,y,z,w*.47,h);
  panel(p,stone,x,y-h*.094,z+.14,.22,h*.81);
  panel(p,ivory,x,y+h*.08,z+.16,w*.52,.27)
 }
}
function palaisGarnier(p){
 const amber=0xca934f,green=0x248580;
 // The fly tower sits behind the shallow copper auditorium dome.
 box(p,stone,0,16,-9,84,32,105);
 box(p,sand,0,40,-27,56,26,51);
 hip(p,slate,0,53,-27,58,11,53,1,48);
 tri(p,cream,[-29,53,0],[29,53,0],[0,64,0]);
 beam(p,brass,[-29,53,.4],[0,64,.4],.64);beam(p,brass,[29,53,.4],[0,64,.4],.64);
 statue(p,0,63.8,-3,8.8,bronze);for(let k of two)statue(p,k*3,63,-3,5,bronze);
 beam(p,gold,[-2.75,70,-2],[2.75,70,-2],.5);
 for(let k of two)beam(p,gold,[k*2.1,70,-2],[k*2.7,73.6,-2],.37);
 cyl(p,bronze,0,36,16,31.6,8,31.6,28);cyl(p,gold,0,40,16,32.3,.68,32.3,28);
 dome(p,green,verdigris,0,40,16,31.6,14.1,28);
 cyl(p,brass,0,55,16,5,3,4,12);
 for(const i of two){
  const q=turn(p,i*PI/2,i*42,0,-9);
  parade(q,7,.22,15,102,glass,7.5,true);parade(q,20,.22,15,102,lead,8);
  for(let k=-7;k<=7;k++)col(q,k*6.8,13,1,.57,14.6);
  box(q,gold,0,28,.24,105,.82,1.73);
  box(q,ivory,0,14,.2,105,.89,1.34);
  cyl(q,stone,0,13,0,16,26,16,18);
  for(let j=0;j<11;j++){
   const f=turn(q,(j-5)*PI/11);
   arch(f,ink,0,3,16.12,3.43,10);
   arch(f,glass,0,15.25,16.12,3.41,9.55);
   col(f,2.42,15,15.93,.51,10.5)
  }
  cyl(q,brass,0,14,0,16.67,1,16.67,18);
  cyl(q,ivory,0,26,0,17.4,2,17.4,18);
  dome(q,bronze,verdigris,0,27,0,17.3,9);
 }
 const f=group(p,0,0,44);
 for(let j=0;j<5;j++)box(f,cream,0,.19+j*.31,6,73,.34,16-j*2);
 box(f,cream,0,6,4,71,11,9.3);
 box(f,ink,0,19,1,58,15,4.6);
 for(const j of two){
  const x=j*35;
  box(f,stone,x,20,5,13.23,18,9.55);
  arch(f,ink,x,15,10.05,7.51,10.7);
  for(let k of two)col(f,x+k*4.24,13.8,10.6,.78,13.8);
  statue(f,x,17,10.81,7.3,ivory);
  box(f,ivory,x,31.73,5,13.36,8,10);
  box(f,amber,x,35.91,5,14.41,.8,11.22);
  panel(f,sand,x,32.2,10.15,9.41,4.25);
  disc(f,gold,x,32.23,10.46,1.91,10);
  statue(f,x,36.3,6,7.45,gold,true);
  for(let k of two)statue(f,x+k*2.43,36.3,5,3.8,lemon);
  statue(f,x,1.32,11.93,7.38,ivory,true)
 }
 for(let j=-3;j<=3;j++){
  const x=j*7.77;
  arch(f,sand,x,1.62,8.84,7.02,9.44);
  arch(f,ink,x,1.66,9.02,5.83,8.88);
  panel(f,bronze,x,4.48,9.13,4.94,5.43);
  for(let i of two){
   panel(f,brass,x+i*2.22,4.46,9.42,.24,5.3);
   col(f,x+i*2.55,14.32,6.88,.31,9.33,0xc55741)
  }
  panel(f,red,x,19.63,3.54,3.96,9);
  panel(f,ink,x,19.23,3.64,3.1,8.66);
  disc(f,ivory,x,25.27,6.8,1.93,14);disc(f,amber,x,25.28,6.98,1.64,14);
  globe(f,lemon,x,25.36,7.34,.65,.91,.63)
 }
 for(let i=0;i<8;i++){
  const x=(i-3.5)*7.77;
  for(let s of two)col(f,x+s*1.15,13.62,9.68,.84,14.06);
  box(f,gold,x,26.57,9.72,4,.52,2);
  box(f,sand,x,13.6,9.45,3.48,1.47,2.16)
 }
 for(const [y,h,w,c] of [[11.75,1.6,83,ivory],[13,.38,83.5,amber],[27.98,1.14,83.5,ivory],[29.21,1.54,57,sand],[30.57,.48,59,ivory],[32,2.42,56,cream],[33.65,.71,57,gold]])box(f,c,0,y,5,w,h,11.89);
 for(let i=-9;i<=9;i++)disc(f,amber,i*2.85,32,11.12,.84,8);
 for(let i=-3;i<=3;i++)statue(f,i*7.6,34,6,3.4,bronze)
}
function pavilion(p,x,z,w=23,h=25){
 const f=group(p,x,0,z);
 box(f,stone,0,h/2,0,w,h,19);
 hip(f,slate,0,h,0,w+1,10,20,w-8,10);
 box(f,lead,0,h+10,0,w-7.6,1,11);
 box(f,ivory,0,h-.45,0,w+2,1.44,20.5);
 parade(f,h-7,9.71,3,w,glass,7,true);
 parade(f,5.5,9.74,3,w,ink,8,true);
 for(let k=1;k<=3;k++){
  const q=turn(f,k*PI/2),l=k%2?19:w;
  const d=k%2?w*.5:9.5;
  parade(q,h-7,d+.13,3,l,glass,6.6,true);
  parade(q,5.5,d+.13,3,l,ink,7.7,true);
  panel(q,ivory,0,h*.45,d+.28,l+.14,.85);
  for(let i of two)panel(q,cream,i*l*.44,h*.5,d+.29,1.33,h)
 }
 for(let i of two){
  box(f,cream,i*(w/2-1),h*.49,9.91,2,h-.7,1.53);
  box(f,sand,i*(w/2-2.1),h+6,0,2.4,9.8,4.4);
  box(f,cream,i*(w/2-2.1),h+11,0,3.1,1,5)
 }
 for(let i=-1;i<=1;i++){
  const k=i*w*.25;
  box(f,ivory,k,h+1.4,9.2,3.5,4,1.65);
  arch(f,glass,k,h,10.2,2.36,3.2)
 }
}
function louvreWing(p,n){
 const w=n*5.8;
 box(p,stone,0,11,0,w,22,15);
 hip(p,slate,0,22,0,w+.5,6,16,w-7,9);
 for(const k of two){
  const q=turn(p,k===1?0:PI);
  parade(q,5.5,7.68,n,w,ink,8.17,true);parade(q,16,7.71,n,w,glass,6.2);
  for(let i=0;i<n;i++){
   const x=(i+.5)*w/n-w*.5;
   panel(q,ivory,x+2.88,16,7.81,.63,9.64);
   if(!(i%2)){
    panel(q,ivory,x,23.33,8.21,3.46,3.77);
    panel(q,slate,x,23.35,8.36,2.2,2.44)
   }
  }
 }
 for(const y of [10.82,21.48])box(p,ivory,0,y,0,w+1.24,.95,16.7);
 for(const i of two)pavilion(p,i*(w/2-3),0,19,23)
}
function glassPyramid(p,x,z,k){
 const g=group(p,x,.49,z);g.scale.setScalar(k);
 for(let i=0;i<4;i++){
  const f=turn(g,i*PI/2),a=17.5,b=21,n=k<1?5:12;
  // Each reflective facet has a separate metal grid of diamonds.
  faces(f,[0x245288,0x57c1dd,0xc5f3fc],[[-a,0,a],[a,0,a],[0,b,0]],[0,1,2],.38);
  for(const d of two){
   for(let j=0;j<n;j++){
    const v=j/n;
    beam(f,0xd5eff2,[(2*v-1)*a*d,0,a+.11],[d*a*v,b*(1-v),a*v+.11],.117)
   }
   beam(f,slate,[d*a,0,a],[0,b,0],.21)
  }
 }
}
function louvre(p){
 // Cour Napoléon. Keep the view from the Carrousel open, framing Pei’s
 // pyramid against the older, higher Pavillon Sully at the far end.
 box(p,sand,0,-.27,-17,143,.83,135);
 louvreWing(turn(p,0,0,0,-75),22);
 const g=group(p,0,0,-67);
 pavilion(g,0,0,29,32);clock(g,0,27.62,10.3,2.89);
 tri(g,ivory,[-12,31,12],[12,31,12],[0,36.6,12]);
 for(let k of two){
  louvreWing(turn(p,-k*PI/2,64*k,0,k>0?-40:-18),k>0?10:17);
  box(p,0x2fa8af,k*26,.27,2,14,.37,59);
  box(p,0x459ebe,k*13.55,.27,27.2,9,.37,13.42);
  glassPyramid(p,k*26,-.75,.27)
 }
 box(p,0x4587bd,0,.27,-31,35,.36,20);
 glassPyramid(p,0,-31,.27);glassPyramid(p,0,0,1);
 arch(p,0x1c3d56,0,.29,17.9,5.25,3.68);
 box(p,ivory,0,3.58,17.55,8,.48,3.11)
}
function rose(p,x,y,z,r){
 disc(p,stone,x,y,z,r*1.14,24);disc(p,slate,x,y,z+.17,r,24);
 for(let i=0;i<14;i++){
  const a=TAU*i/14;
  beam(p,cream,[x,y,z+.42],[x+r*cos(a),y+r*sin(a),z+.42],r*.032);
  const b=a+PI/14;
  tri(p,i%2?0xc14465:0x46a1d2,[x+.35*r*cos(a),y+.35*r*sin(a),z+.34],[x+.78*r*cos(b),y+.78*r*sin(b),z+.34],[x+.35*r*cos(a+PI/7),y+.35*r*sin(a+PI/7),z+.34])
 }
 disc(p,gold,x,y,z+.49,.19*r,10)
}
function notreDame(p){
 // Aisles, clerestory and the curving apse behind both transepts.
 box(p,stone,0,9,-4,35,18,96);
 box(p,ivory,0,25,-4,16,18,96);
 hip(p,lead,0,34,-3,18,10,97,.46,96);
 cyl(p,stone,0,9,-46,17.3,18,17.3,20);
 cyl(p,cream,0,25,-49,8.1,18,8.1,20);
 cyl(p,slate,0,39,-49,8.8,10,.28,20);
 box(p,cream,0,17,-9,48,34,14);
 hip(p,zinc,0,34,-9,48.8,10,15,47.9,.43);
 for(let i of two){
  const side=turn(p,i*PI/2,24*i,0,-9);
  rose(side,0,23.5,.28,6.52);
  arch(side,slate,0,0,.27,5.2,13.45,true);
  tri(side,cream,[-7.22,34,.33],[7.22,34,.33],[0,44,.33]);
  for(let j=-4;j<=4;j++){
   if(j===-1)continue;
   const z=j*10.6+1;
   const f=turn(p,i*PI/2,i*8,0,z);
   arch(f,glass,0,19.5,.22,5.1,11.74,true);
   panel(f,ivory,0,24,.39,.33,9.56);
   arch(f,slate,0,5.5,9.77,4.6,9.6,true);
   const g=group(p,i*20,0,z-4.51);
   box(g,cream,0,10,0,3.51,20,2.45);
   box(g,ivory,0,19.4,0,3.81,.98,3);
   hip(g,stone,0,20.11,0,3.22,6,2.21,.13,.13);
   beam(g,stone,[0,19,0],[-i*4,23.8,0],1);
   beam(g,cream,[-i*4,23.8,0],[-i*12,28.31,0],1)
  }
 }
 const g=group(p,0,0,-9);
 cyl(g,lead,0,46,0,6.81,12,3.5,8);
 cyl(g,slate,0,56,0,4.26,10,3.5,8);
 cyl(g,lead,0,77.5,0,3.87,34,.18,8);
 for(let j=0;j<8;j++){
  const x=4.2*cos(j*PI/4),z=4.2*sin(j*PI/4);
  cyl(g,slate,x,56,z,1.16,21,.13,5)
 }
 box(g,gold,0,94,0,.61,4,.61);box(g,gold,0,94.66,0,2.85,.51,.51);
 const a=group(p,0,0,54);
 box(a,stone,0,17.93,0,43.5,35.86,18.82);
 for(const i of two){
  const x=i*14.5;
  const tower=group(a,x,0,0);
  box(tower,stone,0,50.8,0,14.5,34.1,18.82);
  for(let k=0;k<4;k++){
   const q=turn(tower,k*PI/2),z=k%2?7.4:9.57,w=k%2?4.33:3.38;
   if(k%2){
    for(let j of two){
     arch(q,sand,j*3.62,1,z,5.33,13,true);
     arch(q,glass,j*3.62,21,z,6.41,10.53,true)
    }
    for(let i=-3;i<=3;i++)box(q,ivory,i*2.49,39.32,z,.78,11,.84);
    for(const h of [15.36,20.76,34.72,44.91])box(q,cream,0,h,z,18.92,1.2,1.61)
   }
   for(let j of two){
    arch(q,sand,j*w,46,z,w*1.75,20,true);
    arch(q,ink,j*w,46.81,z+.22,w*1.48,18.27,true);
    panel(q,carve,j*w,53.7,z+.36,.32,13.43);
    box(q,ivory,j*w*1.92,56.26,z,1.5,22,1.92)
   }
  }
  box(tower,ivory,0,68.33,0,15.57,1.15,20.56);
  box(tower,sand,0,69,0,14.74,.37,19.4)
 }
 for(let i=-1;i<=1;i++){
  const x=i*14.14;
  for(let j=0;j<4;j++)arch(a,[sand,cream,carve,ink][j],x,0,9.53+j*.18,12.2-1.63*j,14.64-1.25*j,true);
  panel(a,0x694637,x,3.16,10.31,6.32,6.43);
  box(a,ivory,x,3.7,10.45,.55,7.61,.62);
  if(i){
   for(let j of two)arch(a,glass,x+j*2.42,22.42,9.63,4.53,9.18,true);
   rose(a,x,31.84,9.8,1.86)
  }else rose(a,0,27.42,9.67,5.06)
 }
 box(a,sand,0,18.11,9.69,44,4.46,.78);
 for(let i=0;i<28;i++){
  const x=(i-13.5)*1.5;
  arch(a,carve,x,16.35,10.19,1.4,3.75,true);
  panel(a,ivory,x,17.88,10.35,.83,2.19);
  disc(a,cream,x,19.18,10.36,.4,6)
 }
 for(const y of [15.43,20.73,34.78,44])box(a,ivory,0,y,9.84,44.7,.93,2.27);
 for(const i of [-21,-7,7,21]){
  box(a,cream,i,17.5,10,1.61,35,3.34);
  box(a,stone,i,35,10,2,.78,4)
 }
 for(let i=-9;i<=9;i++){
  const x=i*2.24;
  box(a,ivory,x,39.91,9.66,.53,8.62,.73);
  for(let j of two)beam(a,stone,[x,41,9.66],[x+j*1.09,43.82,9.66],.23)
 }
}
function portico(p,w,n,rise=20){
 for(let j=0;j<6;j++)box(p,j%2?ivory:stone,0,(j+.5)*.46,-8,w+7-j*.89,.49,23-j*.94);
 box(p,sand,0,2.78,-9,w+1.8,.56,19.55);
 for(let i=0;i<n;i++){
  const x=w/(n-1)*(i-(n-1)/2);
  col(p,x,3,-1,1.1,rise);col(p,x,3,-9,1.07,rise,stone)
 }
 const y=rise+3;
 box(p,ivory,0,y+1,-9,w+4,2.24,21);
 panel(p,sand,0,y+1,1.56,w+.65,1.45);
 tri(p,stone,[-w/2-2,y+2,1.71],[w/2+2,y+2,1.71],[0,y+10,1.71]);
 for(let k of two)beam(p,ivory,[k*(w/2+2),y+2,2.23],[0,y+10,2.23],.58);
 for(let i=-5;i<=5;i++)statue(p,i*w/13,y+2,2.2,6.32-Math.abs(i),i%2?cream:ivory);
 box(p,cream,0,y+2,-8,w+5,.81,21)
}
function madeleine(p){
 box(p,carve,0,12,0,31,24,83);
 for(let k of two){
  portico(turn(p,k===1?0:PI,0,0,53*k),39,8);
  for(let i=0;i<15;i++)col(p,k*19.5,3,(i-7)*5.47,1.1,20);
  box(p,cream,21*k,1.41,0,5,3,85);
  panel(p,iron,0,9.56,k*41.61,9.8,15.8)
 }
 box(p,stone,0,24,0,43,3,100);
 hip(p,slate,0,25.45,0,43,7.9,102,.37,101.85)
}
function domeCrown(p,x,y,z,gilt){
 const g=group(p,x,y,z),col=gilt?gold:stone;
 cyl(g,col,0,0,0,4.51,1.82,4.32,12);
 cyl(g,gilt?brass:slate,0,5,0,3.04,8.96,2.82,12);
 for(let i=0;i<8;i++)cyl(g,gilt?lemon:ivory,cos(i*PI/4)*3.03,4.74,sin(i*PI/4)*3.03,.44,9,.44,6);
 cyl(g,col,0,10,0,4.5,1.24,4.5,12);
 cyl(g,gilt?gold:lead,0,12,0,3.66,3.5,.44,12,.36);
 cyl(g,gilt?gold:ink,0,15,0,.37,5,.28,6);
 box(g,gilt?gold:ink,0,16.5,0,3.29,.54,.54)
}
function pantheon(p){
 box(p,stone,0,14,-3,37,28,99);
 for(const k of two){
  const g=turn(p,k*PI/2,k*18.5,0,31.45);
  for(let j=-2;j<=2;j++){
   const x=j*5.27;
   panel(g,sand,x,10.67,.21,3.88,15.25);
   panel(g,stone,x,10.67,.37,3.42,14.67);
   box(g,cream,x-2.28,13,.51,.86,25.87,.69)
  }
  for(let i of [2.31,20,24.9,27.9])box(g,ivory,0,i,.48,37,.68,1.44);
  const f=turn(p,0,k*30.12,0,10.16);
  parade(f,12,.1,3,19,sand,15,true);
  for(let i of [2.31,20,24.9,27.9])box(f,ivory,0,i,.21,23,.68,1.38)
 }
 box(p,cream,0,14,-7,84,28,34);
 for(let j=0;j<4;j++){
  const g=turn(p,j*PI/2,0,0,-7);
  const z=j%2?42.21:45.8;
  for(let i=-2;i<=2;i++){
   arch(g,sand,i*5.88,6,z,3.19,12);
   panel(g,stone,i*5.88,11,z+.18,2.36,9.34)
  }
  for(let k=0;k<6;k++)col(g,(k-2.5)*5.86,3,z+.77,1.02,18.9,cream);
  box(g,stone,0,2,z,33,3,3.46);
  box(g,ivory,0,26.78,z,35.5,2,3.28);
  box(g,ivory,0,22,z,34,.85,1.53)
 }
 hip(p,lead,0,28,-3,39,7,99,.31,99);
 hip(p,lead,0,28,-7,84,7,35,84,.3);
 portico(group(p,0,0,59),39,8);
 const g=group(p,0,0,-7);
 cyl(g,stone,0,32,0,20.51,9,20.51,28);
 cyl(g,carve,0,44,0,15.84,17,15.84,32);
 for(let i=0;i<32;i++){
  const a=i*PI/16;
  col(g,cos(a)*18,36,sin(a)*18,.82,16.4)
 }
 for(const [y,r,h,c] of [[36,21,2,ivory],[53,20.28,2.7,ivory],[57.3,15.8,6.4,stone],[60.8,16.6,.98,ivory]])cyl(g,c,0,y,0,r,h,r,32);
 for(let i=0;i<16;i++)panel(turn(g,i*PI/8),slate,0,57.76,15.91,2.48,3.1);
 dome(g,0x7995ad,slate,0,61,0,16.02,5.66);
 dome(g,0x7592ab,0x566e88,0,63,0,15.53,12.32,24);
 domeCrown(g,0,74.58,0,false)
}
function invalides(p){
 // The river approach looks over the courtyard towards the gilt lantern.
 // Compress the hospital wings to reveal the drum from a low kart camera.
 const g=group(p,0,0,-60);
 for(let k of two){
  box(p,0x81a859,k*41,-.43,22,51,1,68);
  for(let z of [1,29]){
   box(p,0x38633b,k*41,.48,z,43,1.16,16.4);
   box(p,0xe3796b,k*41,1.14,z,40,.24,12.8)
  }
 }
 box(g,stone,0,14,0,70,28,68);
 for(let i=0;i<4;i++){
  const f=turn(g,i*PI/2);
  box(f,cream,0,16,34,38,32,8);
  parade(f,14,38.22,5,34,glass,15,true);
  for(let j=0;j<6;j++)col(f,(j-2.5)*6.42,1.55,39,1.09,28);
  tri(f,ivory,[-21,31,42],[21,31,42],[0,39,42]);
  for(let k of two)beam(f,sand,[k*21,31,42],[0,39,42],.68);
  box(f,ivory,0,30.76,38,42,1.7,9);
  hip(f,lead,22,27,23,24,7,23,13,13)
 }
 cyl(g,stone,0,33,0,23.54,13,22.52,24);
 cyl(g,sand,0,49,0,18.3,20,18.3,32);
 for(let i=0;i<16;i++){
  const f=turn(g,i*TAU/16);
  arch(f,glass,0,43,18.48,3.73,12.1);
  col(f,3.93,40,19.65,1.11,17.23);
  col(f,2.12,40,19.65,.82,17.23,stone)
 }
 for(const [y,h,c] of [[40,2,ivory],[57,1.72,ivory],[59,2.3,gold]])cyl(g,c,0,y,0,22.14,h,22.14,32,.28);
 dome(g,0xf6a91f,lemon,0,59,0,20.72,23.77,32);
 for(let i=0;i<12;i++){
  const f=turn(g,i*PI/6);
  disc(f,brass,0,64.55,20.64,1.9,10);disc(f,lead,0,64.55,20.75,1.29,10)
 }
 cyl(g,brass,0,85,0,4.36,7,3.7,12);
 domeCrown(g,0,88.69,0,true);
 for(let k of two){
  box(p,cream,k*76,7.5,0,16,15,134);
  hip(p,lead,k*76,15,0,17,6,135,8,124);
  const side=turn(p,k*PI/2,k*84,0,0);
  parade(side,9,.3,20,129,slate,6,true);
  const inner=turn(p,-k*PI/2,k*68,0,0);
  parade(inner,7,.29,16,124,carve,8,true)
 }
 louvreWing(turn(p,0,0,0,67),29);
 box(p,stone,0,12,71,24,24,14);
 arch(p,ink,0,0,78.3,11.45,14);
 tri(p,cream,[-12,24,78.7],[12,24,78.7],[0,29.9,78.7]);
 disc(p,sand,0,19,78.44,4.41,14);disc(p,brass,0,19,78.61,3.22,12);
 flag(p,0,29,73,2.12)
}
function fontaine(p){
 cyl(p,cream,0,.34,0,10.5,.75,10.5,24);
 cyl(p,0x45bbe8,0,.77,0,9.77,.31,9.77,24);
 cyl(p,bronze,0,3,0,2.43,4.2,1.13,10);
 for(let i=0;i<6;i++){
  const a=turn(p,TAU*i/6);
  statue(a,0,.83,2.02,3.2,bronze);
  statue(a,0,.78,7.31,2.34,verdigris);
  for(const [y,z] of [[5.37,4.2],[8.77,1.86]]){
   const pos=t=>[0,y+.12-3*t*t,z+(y<6?3.42:2.33)*t];
   for(let j=0;j<6;j++)beam(a,0xbdffff,pos(j/6),pos((j+1)/6),.095)
  }
 }
 for(const [y,r] of [[4.58,4.57],[8.27,2.27]]){
  cyl(p,bronze,0,y,0,1.38,1.17,r,18);
  cyl(p,gold,0,y+.62,0,r+.04,.24,r+.04,18);
  cyl(p,0x7adefb,0,y+.82,0,r*.93,.24,r*.93,18)
 }
 cyl(p,bronze,0,6.57,0,1.2,3.84,.89,10);
 globe(p,gold,0,9.36,0,.67)
}
function obelisk(p){
 for(let j=0;j<3;j++)box(p,j%2?cream:sand,0,.46+.85*j,0,9-1.47*j,.96,9-1.47*j);
 box(p,carve,0,4.72,0,5.22,5.16,5.22);
 box(p,stone,0,7.25,0,5.86,.63,5.86);
 hip(p,0xda9665,0,7.61,0,3.14,22.83,3.14,1.99,1.99);
 hip(p,gold,0,30.42,0,2.02,2.34,2.02,0,0);
 for(let i=0;i<4;i++){
  const g=turn(p,i*PI/2);
  panel(g,iron,0,4.68,2.66,4.41,3.52);
  for(let k=0;k<18;k++)panel(g,carve,0,9.56+1.13*k,1.56-.028*k,k%3?.58:1.03,k%2?.59:.33)
 }
}
function municipal(p){
 louvreWing(p,20);
 pavilion(p,0,6,26,32);
 for(let k of two){
  const x=k*16;
  box(p,cream,x,17.7,9.26,6.12,36,9.84);
  hip(p,slate,x,35,9.26,7,13.52,11,.24,.24);
  cyl(p,gold,x,49,9.26,.61,3,.26,6);
  for(let i=0;i<5;i++)statue(p,k*(21+i*5.65),21.88,8,3.68,ivory)
 }
 box(p,stone,0,18,17,19,32,5.27);
 tri(p,cream,[-10,33,20],[10,33,20],[0,42,20]);
 for(let k of two)beam(p,ivory,[k*10,33,20],[0,42,20],.55);
 clock(p,0,32.86,20.21,4);
 parade(p,8.51,20,3,19.78,ink,12.9,true);
 parade(p,21,20,3,18,glass,8.42,true);
 flag(p,0,41,18,1.9)
}
function luxembourg(p){
 louvreWing(turn(p,0,0,0,-16),18);
 pavilion(p,0,-8,27,27);
 for(let k of two){
  box(p,cream,47*k,10,0,13,20,32);
  hip(p,slate,k*47,20,0,14,8,37,7,30);
  pavilion(p,47*k,19,22,25);
  parade(turn(p,k*PI/2,k*53.7,0,0),11,.2,4,29,slate,8,true);
 }
 box(p,stone,0,5.7,18,85,11.52,7);
 parade(turn(p,0,0,0,22),5.16,.18,15,84,ink,8.73,true);
 pavilion(p,0,18,17,17);
 dome(p,slate,zinc,0,22,18,11.74,9.62);
 clock(p,0,17.32,28,3.42);flag(p,0,31.6,18,1.55)
}
function galleryRoof(g,h,r,d){
 // A glass and iron train shed in cross section with ribs and lanterns.
 const pt=(i,z,m=1)=>[m*r*cos(i*PI/12),h+m*r*.63*sin(i*PI/12),z];
 for(let j=0;j<12;j++){
  rect(g,j%2?0x9bdada:0x7ac4cc,pt(j,d/2),pt(j+1,d/2),pt(j+1,-d/2),pt(j,-d/2),.34);
  beam(g,bronze,pt(j,-d/2,1.01),pt(j,d/2,1.01),.32);
  for(let i=-5;i<=5;i++)beam(g,bronze,pt(j,i*d/10,1.02),pt(j+1,i*d/10,1.02),.44);
  for(const k of two)tri(g,verdigris,pt(j,d*k/2),pt(j+1,d*k/2),[0,h,d*k/2])
 }
}
function grandPalais(p){
 box(p,cream,0,11,0,125,22,80);
 box(p,stone,0,11,0,61,22,108);
 for(let k of two){
  const end=turn(p,k*PI/2,30.74*k,0,46.5);
  parade(end,11.65,.36,3,13.31,glass,13.46,true);
  const south=turn(p,k===1?0:PI,0,0,54*k);
  parade(south,12.34,.29,13,59.11,glass,15.92,true);
  box(south,ivory,0,20.76,1,63,1.67,2.71);
  for(let j=-3;j<=3;j++)col(south,j*8.7,0,1.55,1.05,20.46)
 }
 galleryRoof(turn(p,PI/2),22,24,126);
 galleryRoof(p,22,21,110);
 dome(p,verdigris,bronze,0,31,0,24,17,24);
 cyl(p,bronze,0,50,0,3.3,4,2.1,10);cyl(p,bronze,0,54,0,.64,5,.17,7);
 for(let k=0;k<4;k++){
  const q=turn(p,k*PI/2),w=k%2?80:126,z=k%2?62.5:40;
  const n=k%2?13:22;
  const f=group(q,0,0,z);
  parade(f,11,.26,n,w,glass,16,true);
  for(let i=0;i<=n;i++)col(f,w*(i/n-.5),2.22,2.84,.98,17.72,cream);
  box(f,ivory,0,20.92,2.44,w+4,2.21,5.51);
  box(f,sand,0,1.21,2.44,w+4,2.5,6.22);
  for(let j of two){
   const x=j*(w*.5-2);
   box(f,stone,x,12,.95,10,24,9);
   box(f,cream,x,24.84,.95,11,1.51,10);
   statue(f,x,25.56,1.8,6.57,bronze,true)
  }
 }
}
function orsay(p){
 box(p,cream,0,11,0,123,22,47);
 galleryRoof(turn(p,PI/2),21,17.45,113);
 for(let k of two){
  const s=turn(p,k*PI/2,k*61.5,0,0);
  parade(s,10,.25,7,45,glass,14.62,true);
  box(s,cream,0,21,.67,48,1.75,2.31);
  clock(s,0,16,2.1,4.42)
 }
 const g=group(p,0,0,23.5);
 hip(p,slate,0,22,18,124,4,15,121,9);
 parade(g,12.3,.22,15,114,glass,14,true);
 for(let k=0;k<16;k++)col(g,(k-7.5)*7.6,2,1.05,.75,18.5);
 box(g,stone,0,21,1.94,125,2.34,4.62);
 for(let k of two){
  const x=k*43.5;
  box(g,stone,x,14,1,19.6,28,7.84);
  box(g,ivory,x,28.42,1.11,21.53,1.3,8.91);
  clock(g,x,18.46,5.16,6.67);
  arch(g,ink,x,.28,5.3,10.31,9.29);
  hip(g,slate,x,28,0,21.53,5.92,10.51,18,7.91)
 }
}
function chaillot(p,direction){
 // The esplanade between the two wings stays open on the circuit.
 for(const k of [direction]){
  const g=turn(p,k*.11,k*(-37),0,2);
  box(g,cream,0,13,0,50,26,42);
  box(g,ivory,0,25.7,0,52.36,2,44.6);
  for(let i=-5;i<=5;i++){
   panel(g,glass,3.96*i,9.63,21.23,2.89,17.1);
   box(g,stone,3.96*i+2,10.87,21.77,.95,19.74,1.91)
  }
  box(g,sand,0,21,21.25,40,.49,.4);
  box(g,sand,0,22.53,21.25,32,.49,.4);
  for(let i=0;i<4;i++)statue(g,i*11.45-17.18,1.76,27.43,5.46,gold);
  for(let i=0;i<4;i++){
   const s=turn(g,-k*(i*.16+.16),k*(39.4+27.2*i),-1.9,1+2.41*i*i);
   box(s,stone,0,9,0,32,19.2,19);
   box(s,ivory,0,19.2,0,33,1.4,21);
   parade(s,8.2,9.73,7,32,glass,11.91)
  }
 }
}
function cheval(p,x,y,z,k,c,wings){
 const g=group(p,x,y,z);g.scale.setScalar(k);
 globe(g,c,0,1.62,0,.54,.56,1.18);
 beam(g,c,[0,1.6,.64],[0,2.79,1.08],.27);
 globe(g,c,0,2.78,1.27,.35,.34,.61);
 for(let i of two){
  beam(g,c,[i*.26,1.54,-.54],[i*.4,0,-.88+i*.35],.133);
  beam(g,c,[i*.26,1.54,.54],[i*.43,1.57,.95],.138);
  beam(g,c,[i*.43,1.57,.95],[i*.43,.94,1.18+i*.22],.113);
  if(wings)for(let j=0;j<4;j++)tri(g,c,[0,1.86,.36],[i*(1.83-j*.083),3.96-.24*j,-1.38-j*.18],[i*.39,1.74,-.66]);
  cyl(g,c,.21*i,3.06,1.12,.109,.51,.046,5)
 }
 beam(g,c,[0,1.87,-.89],[0,.9,-1.27],.14)
}
function streetlamp(p,x,z,ornate){
 const g=group(p,x,.24,z),metal=ornate?iron:slate;
 cyl(g,metal,0,1.92,0,.155,3.84,.076,7);
 cyl(g,metal,0,.45,0,.28,.9,.22,8);
 if(ornate){
  for(const h of [.84,1.26,2.84,3.54])cyl(g,gold,0,h,0,.207,.119,.207,7);
  for(let i=0;i<4;i++){
   const v=turn(g,i*PI/2);
   beam(v,iron,[0,2.16,0],[.6,2.91,0],.069);
   cyl(v,gold,.61,3,0,.149,.29,.24,7);
   globe(v,white,.61,3.33,0,.265,.317,.265)
  }
 }
 globe(g,white,0,4.04,0,.39,.47,.39);
 cyl(g,metal,0,4.47,0,.33,.24,.055,7)
}
function stoneBridge(p,d,n,colour){
 // In shadow, the intrados under the roadway sweeps down to each pier.
 const step=d/n;
 for(let i=0;i<n;i++){
  const z=(i+.5)*step-d*.5;
  for(let j=0;j<10;j++){
   const pt=(k,x,top=false)=>[x,top?-.93:-1.85-4.27*(k/5-1)**2,z+(k/10-.5)*step];
   rect(p,sand,pt(j,10.79),pt(j,-10.79),pt(j+1,-10.79),pt(j+1,10.79));
   for(const k of two)rect(p,j%2?colour:cream,pt(j,k*10.79),pt(j+1,k*10.79),pt(j+1,k*10.79,true),pt(j,k*10.79,true))
  }
  if(i)for(const j of two)cyl(p,colour,j*10.17,-4.42,z-step/2,1.14,4.27,.96,7)
 }
}
function seineBridge(p,d,kind){
 const imperial=kind==='alexandre',iena=kind==='iena',metal=imperial||kind==='arcole';
 if(!metal)stoneBridge(p,d,kind==='petit'?1:5,kind==='royal'?stone:ivory);
 for(const k of two){
  const x=10.26*k,paint=imperial?0x699da0:kind==='arcole'?0x2e7476:stone;
  box(p,paint,x,.5,0,.54,.57,d);box(p,metal?iron:ivory,x,1.35,0,.59,.19,d);
  const n=Math.floor(d/(imperial?1.23:1.73));
  for(let j=0;j<n;j++){
   const z=(j+.5)*d/n-d*.5;
   if(metal){
    for(const dir of two)beam(p,paint,[x,.62,z-dir*.55*d/n],[x,1.26,z+dir*.55*d/n],.043);
    if(imperial)globe(p,gold,x-.08*k,.93,z,.107)
   }else box(p,sand,x,1,z,.38,.58,.52);
  }
  const lights=imperial?8:Math.max(2,Math.ceil(d/14));
  for(let i=0;i<lights;i++)streetlamp(p,k*9.82,d*((i+.5)/lights-.5),imperial);
  if(metal){
   for(let i=0;i<24;i++){
    const seg=j=>[k*10.69,-1.5-4.5*(j/12-1)**2,d*(j/24-.5)];
    beam(p,paint,seg(i),seg(i+1),.42);
    beam(p,paint,seg(i),[k*10.68,-.42,seg(i)[2]],.14)
   }
   box(p,paint,k*10.64,-.51,0,.44,.92,d)
  }
  if(imperial){
   // Alexandre III, a bronze group and cartouche on each face, four
   // gilded winged horses at the abutments and clusters of globe lamps.
   box(p,gold,k*10.22,1.51,0,.32,.117,d);
   const q=turn(p,-k*PI/2,k*10.16,.47,0);
   disc(q,brass,0,1,.2,1.02,12);disc(q,blue,0,1,.37,.85,12);
   for(let j of two)statue(q,1.36*j,0,.12,2.62,bronze)
  }
  for(const end of two){
   const z=end*(d*.5-1.45);
   if(imperial){
    const q=turn(p,end>0?0:PI,k*11.34,0,z);
    box(q,sand,0,1.64,0,4.69,3.28,4.69);box(q,cream,0,6.75,0,3.44,7.21,3.44);
    for(let h of [3.22,9.6,10.41])box(q,ivory,0,h,0,4.29,.62,4.29);
    for(let j=0;j<4;j++){
     const side=turn(q,j*PI/2);
     panel(side,sand,0,6.41,1.74,2.27,4.56);
     panel(side,ivory,0,6.41,1.81,1.82,4.12);
     disc(side,gold,0,7.52,1.91,.52,10)
    }
    statue(q,0,2.28,1.86,3.9,stone);
    cheval(turn(q,-k*.61,0,10.6,0),0,0,0,1.31,gold,true);
    statue(q,1.12,11.3,-.54,3.46,lemon)
   }else if(iena){
    const g=turn(p,end>0?0:PI,k*11.35-(end>0?1.46:0),0,z);
    box(g,stone,0,1.28,0,3.72,2.59,4.12);
    box(g,ivory,0,2.76,0,4,.36,4.42);
    cheval(g,0,2.93,0,1.17,cream,false);
    statue(g,-k,2.91,.3,2.9,ivory)
   }else{
    box(p,paint,k*10.25,1.17,z,1.11,2.16,1.08);
    cyl(p,ivory,k*10.25,2.35,z,.77,.43,.6,8)
   }
  }
 }
}
export function parisStand(p,type){
 const baguette=!!type,tint=baguette?0xa23728:0x147864;
 for(let i of two){
  cyl(p,iron,1.26*i,.39,0,.38,.98,.38,9).rotation.x=PI/2;
  disc(p,gold,i*1.26,.39,.48,.21,8);
  for(let j of two)box(p,brass,i*1.42,1.48,j*.5,.076,2.31,.077)
 }
 box(p,tint,0,.87,0,3.08,.91,1.23);
 box(p,cream,0,1.32,0,3.27,.16,1.38);
 panel(p,sand,0,.86,.63,2.77,.63);
 for(let i=0;i<9;i++){
  const x=(i-4)*.4,c=(i%2)?ivory:tint;
  box(p,c,x,2.74,0,.4,.12,1.93).rotation.x=.24;
  box(p,c,x,2.41,.904,.4,.31,.096)
 }
 for(let i=0;i<2;i++)box(p,[red,lemon][i],-1.21+i*.22,1.62,.27,.135,.44,.14);
 if(baguette){
  for(let j=0;j<3;j++){
   const g=group(p,j*.81-.61,1.4,.13);
   cyl(g,carve,0,.29,0,.25,.58,.36,9);
   for(let i=-1;i<=1;i++){
    const a=group(g,i*.12,.26,0);a.rotation.z=-i*.27;
    globe(a,i?0xffab34:0xef8b24,0,.56,0,.123,.66,.11);
    for(let k=0;k<3;k++)box(a,lemon,0,.746+.14*k,.11,.14,.042,.016).rotation.z=.51
   }
  }
 }else{
  for(let k of two){
   const x=.54*k+.15;
   cyl(p,iron,x,1.51,0,.41,.23,.41,12);
   cyl(p,0xffc553,x,1.64,0,.35,.04,.35,12);
   beam(p,carve,[x-.14,1.68,0],[x+.23,1.69,.23],.03)
  }
  for(let i=0;i<3;i++)tri(p,i%2?gold:cream,[1.04,1.43,.19],[.96+i*.1,1.95,.19],[1.18+i*.1,1.95,.18])
 }
}
// The large octagonal basin by Concorde. Sailboats follow separate orbits,
// gentle enough that the little sails and their wakes read from the quay.
function tuileries(p,city){
 const s=turn(p,PI/8);
 box(p,0xa8bb60,0,-.27,0,97,.76,93);
 cyl(s,stone,0,.43,0,43,.93,43,8);
 cyl(s,0x2989ad,0,.92,0,40.46,.19,40.46,8,.32);
 cyl(s,cream,0,1.49,0,3.77,.98,3.11,8);
 cyl(s,0xc0f9ff,0,6.83,0,.5,10,.33,7);
 for(let i=0;i<8;i++){
  const g=turn(p,PI*i/4);
  const pt=t=>[0,1.15+21*t*(1-t),8*t];
  for(let j=0;j<7;j++)beam(g,0xa9f1ff,pt(j/7),pt((j+1)/7),.18);
  for(let k of two){
   const chair=group(g,k*10,.18,42.84);
   box(chair,bronze,0,.64,0,1.51,.27,1.41);
   box(chair,bronze,0,1.34,.62,1.51,1.44,.28);
   for(let side of two)box(chair,iron,.57*side,.35,0,.21,.84,1.06)
  }
 }
 for(let k of two)for(let j=-2;j<=2;j++){
  box(p,cream,j*18,1,k*44,3.22,2,3.22);
  statue(p,j*18,2.1,k*44,4.7,ivory)
 }
 if(city.animate)batch(p);
 const boats=[];
 for(let i=0;i<6;i++){
  const g=group(p),c=[red,blue,gold,0xf27e46,0x019e9c,0xa32f85][i];
  box(g,c,0,.32,0,4.12,.67,1.56);
  box(g,cream,0,.65,0,4.4,.24,1.61);
  box(g,stone,0,3.62,0,.13,6.91,.16);
  tri(g,c,[.12,1,0],[2.57,1,0],[.12,6.9,0]);
  tri(g,white,[-2.32,1,0],[-.19,1,0],[-.19,5.73,0]);
  for(let k of two)beam(g,white,[-1.5,0,.51*k],[-3.71,0,1.17*k],.14);
  if(city.animate){batch(g);g.range=188}
  boats.push(g)
 }
 const rock=t=>boats.forEach((q,i)=>{
  const a=i*TAU/6+t*(i%2?.084:.117),r=i%2?31:22;
  q.position.set(r*sin(a),1.09,r*cos(a));q.rotation.y=a;q.rotation.z=.12*sin(3*a+t)
 });
 rock(0);if(city.animate)city.animate(p,rock)
}
function fontaineSaintMichel(p){
 const pink=0xbc6652;
 // Recessed arch, reddish stone columns, dark bronze figures and tiers
 // of falling water in front of the apartment block at Place Saint-Michel.
 box(p,stone,0,11.04,-2.35,17.22,22.31,4.27);
 box(p,cream,0,14,-9,24.21,28.13,11.47);
 hip(p,slate,0,28,-9,25,5.72,13,20,6.22);
 parade(p,25,-3.08,6,23,ink,3.5);
 arch(p,carve,0,2,.12,10.73,15.21);
 arch(p,ink,0,2,.24,9.53,14.47);
 for(let i of two){
  for(let j=0;j<2;j++){
   const x=i*(5.72+j*2.66);
   col(p,x,3,.92,.77,14.39,pink);
   statue(p,x,17.81,.89,3.15,bronze);
   cyl(p,gold,x,16.61,.92,.79,.59,1.1,8)
  }
  statue(p,6*i,.77,6,3.5,iron,true);
  cyl(p,verdigris,6*i,.46,6,1.5,.77,1.5,10)
 }
 box(p,ivory,0,17.5,.22,19.4,.88,3.1);
 panel(p,0x913d32,0,19.58,.41,9.29,2.68);
 for(let i=0;i<3;i++)panel(p,gold,0,18.98+i*.62,.58,7-.73*i,.16);
 disc(p,gold,0,22.69,1,1.63,9);disc(p,blue,0,22.69,1.18,.97,8);
 statue(p,0,6.75,1.51,6.44,bronze,true);
 cyl(p,carve,0,5,1.86,3.22,4.2,1.21,7);
 for(let j=0;j<3;j++){
  const r=5-j*1.34;
  cyl(p,stone,0,.65+1.59*j,3.45,r*.77,1.11,r,12);
  cyl(p,0x6ebeca,0,1.13+1.59*j,3.45,r,.29,r,12);
  if(j<2)for(let k=-2;k<=2;k++)beam(p,0xc6ffff,[k*.62,2.74+1.59*j,1.67+r],[k*.83,1.05+1.59*j,2.68+r],.12)
 }
}
function ecoleMilitaire(p){
 for(const k of two){
  const wing=group(p,k*54,0,-7);
  box(wing,cream,0,7,0,72,14,16);
  hip(wing,lead,0,14,0,73,5.87,17,63,7);
  box(wing,ivory,0,13.46,0,73,1,17);
  parade(wing,4,8.22,12,71,ink,6,true);
  parade(wing,10.28,8.22,12,71,glass,3.42);
  pavilion(wing,k*29,0,18,18.33)
 }
 box(p,stone,0,13,0,48,26,24);
 parade(p,5,12.25,9,47,ink,9,true);
 parade(p,17,12.25,9,47,glass,11,true);
 for(let i=-2;i<=2;i++)col(p,i*5.88,2,14.31,1.11,21.32);
 for(let [i,c] of [[2,ivory],[23,cream],[25,ivory]])box(p,c,0,i,0,51,1.47,31);
 tri(p,cream,[-16,25.4,16],[16,25.4,16],[0,31.3,16]);
 for(let k of two)beam(p,ivory,[0,31.3,16],[k*16,25.4,16],.48);
 clock(p,0,27.21,16.43,2.81);
 hip(p,slate,0,25.1,0,40,11,28,27,18);
 hip(p,zinc,0,36,0,27,5.9,18,15,11);
 box(p,brass,0,42,0,15,.49,11);
 flag(p,0,42,0,1.33)
}
function bouquinistes(p){
 // Four traditional wagon-green book boxes hinged open on the quay wall.
 const green=0x174937,palette=[red,stone,0xdd8d35,blue,0x1a7666,0xe8ba58,0xac5277,white];
 box(p,sand,0,1.05,0,31,2.26,1.92);
 box(p,cream,0,2.28,0,31,.31,2.47);
 for(let j=0;j<4;j++){
  const g=group(p,(j-1.5)*7.47,2.36,0);
  box(g,green,0,.35,0,7.32,.71,2.66);
  box(g,green,0,1.71,-1.22,7.31,3,.35);
  box(g,green,0,3.42,-.21,7.41,.24,2.78).rotation.x=-.22;
  if(j===2){
   for(let i=0;i<3;i++){
    panel(g,ivory,i*2.06-2,1.92,-.97,1.88,2.32);
    panel(g,palette[i+2],i*2.06-2,1.96,-.86,1.48,1.99);
    tri(g,ink,[i*2.06-2.58,1.22,-.79],[i*2.06-1.42,1.22,-.79],[i*2.06-2,2.78,-.79])
   }
  }else for(let i=0;i<6;i++){
   const x=i*1.11-2.81;
   panel(g,palette[(j*5+i*3)%8],x,2.08,-.96,.91,1.53);
   panel(g,white,x,2.27,-.87,.65,.15)
  }
  for(let i=0;i<20;i++){
   const x=i*.33-3.15;
   box(g,palette[(i*3+j*2)%8],x,1.19,.46,.28,.88+.32*sin(i*5),1.32)
  }
 }
}
// The Champs-Élysées, Opéra and Palais-Royal. Model the landmarks as
// volumes so their backs also read from the second pass along the Seine.
function petitPalais(p){
 const jade=0x427b76;
 box(p,stone,0,9,-2,116,18,35);
 box(p,ivory,0,18,-2,118,1.4,37);
 hip(p,slate,0,18.5,-2,116,4,35);
 for(const d of two){
  const g=turn(p,d<0?PI:0,0,0,d<0?-19.6:15.6);
  for(const side of two){
   const x=48*side;
   box(g,cream,x,11,-8,20,22,26);
   box(g,ivory,x,21,-8,22,1.8,28);
   hip(g,jade,x,22,-8,22,8,27,12,12);
   arch(g,glass,x,4,5.1,12,14);
   for(const j of two)col(g,x+7.8*j,2,5.4,1,17);
   for(let j=0;j<5;j++){
    const u=side*(16+4.95*j);
    arch(g,glass,u,4,.04,4.5,12);
    col(g,u-2.3*side,3,1.4,.71,13.8)
   }
  }
  box(g,cream,0,13,-3,26,26,12);
  arch(g,carve,0,2,3.2,21,22);
  arch(g,ink,0,2,3.5,19,21);
  for(let j=-5;j<=5;j++){
   const x=j*1.6;
   panel(g,gold,x,11,3.8,.4,17.2-Math.abs(j)*1.2)
  }
  for(let j=0;j<8;j++)beam(g,gold,[0,12,3.9],[9*cos(j*PI/7),12+9*sin(j*PI/7),3.9],.22);
  box(g,gold,0,12,3.91,19,.66,.35);
  for(const side of two){
   col(g,side*11.7,1,4,1.29,23);
   statue(g,side*10,26,3,5.3,ivory,true)
  }
  for(let i=0;i<5;i++)box(g,ivory,0,i*.52,6-i*.57,26-i,.56,6-i*.72);
  tri(g,stone,[-14,26,3.6],[14,26,3.6],[0,32,3.6]);
  for(const k of two)beam(g,ivory,[k*14,26,4],[0,32,4],.72)
 }
 cyl(p,ivory,0,25,-2,16,6,16,16);dome(p,jade,verdigris,0,28,-2,16,13);
 cyl(p,gold,0,43,-2,2,5,.35,8)
}
function vendome(p){
 const patina=0x377979;
 for(let i=0;i<4;i++)box(p,i===2?bronze:stone,0,[.55,1.66,4.65,7.34][i],0,12-i,[1.1,1.16,5,.8][i],12-i);
 cyl(p,patina,0,22.7,0,2.45,30.6,2,14);
 const knot=i=>{const a=i*PI/6,r=2.55-i*.003;return [sin(a)*r,8+i*.206,cos(a)*r]};
 for(let i=0;i<144;i++)beam(p,0x8abf9a,knot(i),knot(i+1),.12);
 cyl(p,bronze,0,38.6,0,3.54,1.9,3.69,16);
 cyl(p,verdigris,0,40,0,2.36,1.5,1.12,12);
 statue(p,0,40.7,0,4,bronze)
}
function olympia(p){
 box(p,0xe8c09d,0,11,0,34,22,14);
 hip(p,lead,0,22,0,35,6,15);
 for(let y=12;y<22;y+=4)parade(p,y,7.11,7,32,glass,2.96);
 box(p,ink,0,4.8,7.4,34,9.9,2);
 for(let j=-3;j<=3;j++){
  box(p,j%2?0x8e2831:0xa4363d,j*4.6,2.3,8.48,4.15,4.7,.26);
  box(p,gold,j*4.6,2,8.68,4,.27,.24)
 }
 box(p,0xf62032,0,5.1,9,36,1,7);
 lettering(p,'OLYMPIA',0,8.14,8.59,30,4.66,0x130f1e,0xff2737);
 for(let j=-12;j<=12;j++)globe(p,lemon,1.36*j,5.2,12.52,.31);
 for(const d of two){
  const g=turn(p,d*PI/2,17.09,0,0);
  for(let y=4;y<22;y+=4)parade(g,y,.07,3,13,glass,3)
 }
}
function palaisRoyal(p){
 // Cour d’honneur with the black and white cylinders of Les Deux Plateaux.
 box(p,0xeee6d6,0,.12,0,84,.37,54);
 for(const side of [-1,0,1]){
  const g=side?turn(p,-side*PI/2,side*35,0,4):group(p,0,0,-20);
  const n=side?9:15,w=n*5.3;
  box(g,stone,0,9,-1,w,18,11);hip(g,zinc,0,18,-1,w,5.1,12);
  box(g,ivory,0,9,5,w+1,.7,3);
  for(const end of two){
   const face=turn(g,end*PI/2,end*(w*.5+.06),0,-1);
   parade(face,13,0,3,10,glass,5.1);
   for(const x of [-3,0,3])arch(face,slate,x,0,.12,2.61,7)
  }
  const back=turn(g,PI,0,0,-6.61);
  for(const y of [5,13])parade(back,y,0,n,w,glass,5.5);
  parade(g,13.41,4.63,n,w,ink,5.8);
  for(let i=0;i<n;i++){
   const x=(i+.5-n/2)*5.3;
   arch(g,slate,x,.29,4.65,4.52,7.96);
   col(g,x-2.5,0,5.1,.62,8.8)
  }
 }
 for(let j=0;j<4;j++)for(let i=-5;i<=5;i++){
  const h=3+2.2*cos(i*1.04+j);
  cyl(p,white,i*5.4,h/2,-5+8*j,1.49,h,1.49,10);
  for(let k=0;k<5;k++){
   const a=k*TAU/5;
   panel(turn(p,a,i*5.4,0,-5+8*j),ink,0,h/2,1.52,.88,h)
  }
 }
}
// Festival wheel above the Jardin des Tuileries. Every gondola hangs on
// its own pivot. The axle turns, but the floors stay horizontal.
function grandeRoue(p,city){
 const r=39,h=44,n=20;
 box(p,blue,0,1,0,35,2,15);
 for(const side of two)for(const k of two){
  const a=[side*14,2,k*6],b=[0,h,k*3.62];
  beam(p,white,a,b,.86);beam(p,red,[side*7,2,k*6],b,.4)
 }
 cyl(p,ink,0,h,0,1,9,1,8).rotation.x=PI/2;
 if(city.animate)batch(p);
 const wheel=group(p,0,h,0),pods=[];
 for(const z of [-2.1,2.1]){
  disc(wheel,red,0,0,z,4);
  disc(wheel,white,0,0,z*1.02,3);
  disc(wheel,blue,0,0,z*1.04,2);
  for(let j=0;j<n;j++){
   const pt=(i,a)=>[a*cos(i*TAU/n),a*sin(i*TAU/n),z];
   beam(wheel,white,pt(0,0),pt(j,r),.17);
   beam(wheel,white,pt(j,r),pt(j+1,r),.45);
   beam(wheel,j%2?blue:red,pt(j,r-3),pt(j+1,r-3),.26);
   beam(wheel,gold,pt(j,r-3),pt(j+1,r),.22)
  }
 }
 for(let i=0;i<n;i++){
  const cabin=group(wheel,r*cos(i*TAU/n),r*sin(i*TAU/n),0);
  const c=[red,blue,gold,verdigris][i%4];
  box(cabin,c,0,-3,0,3.7,1.35,3.65);
  box(cabin,glass,0,-1.48,0,3.41,1.72,3.46);
  box(cabin,white,0,-.49,0,3.94,.38,3.82);
  box(cabin,c,0,-.21,0,1.16,.58,5);
  pods.push(cabin)
 }
 if(city.animate){
  // Batch only the rigid trusses into the outer wheel.
  for(const cab of pods){wheel.remove(cab);batch(cab)}
  batch(wheel);wheel.add(...pods);
  city.animate(p,t=>{wheel.rotation.z=t*.208;for(const cab of pods)cab.rotation.z=-wheel.rotation.z})
 }
}
// Opposite the quays: the paired towers of the Conciergerie, western
// turret and tall square clock tower. The Sainte-Chapelle rises behind.
function conciergerie(p){
 box(p,stone,0,11,0,108,22,20);hip(p,slate,0,22,0,109,11,21,100,2);
 parade(p,14,10.1,15,105,glass,8,true);
 for(let i=-5;i<=5;i++){
  const x=i*8.22;
  arch(p,carve,x,.1,10.12,5.75,8,true);
  arch(p,ink,x,.06,10.31,4.3,7.23,true)
 }
 for(const x of [46,-4,-22]){
  cyl(p,stone,x,15,10,6.4,30,6.4,12);
  for(const h of [22,28,30])cyl(p,ivory,x,h,10,7,.7,7,12);
  cyl(p,slate,x,37,10,7.1,14,.48,12);
  cyl(p,gold,x,45,10,.46,3,.21,5);
  for(let j=0;j<5;j++){
   const g=turn(p,(j-2)*.68,x,0,10);
   for(const y of [9,18,25])arch(g,ink,0,y-2,6.43,1.9,3.64,true)
  }
 }
 box(p,cream,-50,18,9,13,36,14);
 box(p,ivory,-50,36,9,15,2,16);
 hip(p,slate,-50,37,9,15,9,16,4,4);
 clock(p,-50,24,16.05,4.3);cyl(p,gold,-50,47,9,1,3,.24,5)
}
function steChapelle(p){
 box(p,stone,0,15,0,40,30,17);
 hip(p,slate,0,30,0,42,12,18,38,1);
 for(const k of two){
  const g=turn(p,k<0?0:PI);
  for(let i=-3;i<=3;i++){
   const x=i*5.45;
   arch(g,ink,x,6,8.61,5.1,22,true);
   for(const side of two){
    arch(g,side>0?0x387ead:0xb2477c,x+side,7,8.72,1.65,17,true);
    box(g,cream,x+side*2.69,16,9,.58,32,2)
   }
   for(let j=0;j<5;j++)panel(g,stone,x,9+3.4*j,8.81,3.8,.34);
   cyl(g,cream,x+2.69,34,9,1,6,.03,4)
  }
  const end=turn(p,k*PI/2,20*k,0,0);
  rose(end,0,20,.08,6.53);
  arch(end,slate,0,0,.08,7,10,true)
 }
 cyl(p,ink,0,42,0,3.2,12,2.1,8);
 cyl(p,slate,0,60,0,2.9,25,.09,8);
 for(let i=0;i<6;i++)cyl(p,i%2?gold:lead,0,48+i*3,0,3.26-.47*i,1.12,2-.2*i,8);
 for(const k of two)cyl(p,slate,k*3.4,44,0,1,14,.1,6);
 cyl(p,gold,0,72,0,.31,4,.21,6);box(p,gold,0,72,0,2.9,.53,.47)
}
function stJacques(p){
 box(p,stone,0,25,0,14,50,14);
 for(let j=0;j<4;j++){
  const g=turn(p,j*PI/2);
  for(const x of [-3,3])for(const y of [6,25]){
   arch(g,carve,x,y,7.1,5.6,17,true);
   arch(g,ink,x,y+.53,7.2,4.7,15,true);
   for(const k of two)arch(g,glass,x+k,y+1,7.33,1.55,12,true);
   panel(g,cream,x,y+6,7.5,.43,13);
   rose(g,x,y+13,7.53,1.41)
  }
  for(const x of [-6.8,6.8]){
   box(g,ivory,x,25,7.6,1.8,50,2);
   for(const y of [8,24,40])statue(g,x,y,8.6,3.6,stone)
  }
  for(let i=-3;i<=3;i++){
   arch(g,ink,i*1.85,46,7.15,1.41,3,true);
   cyl(g,ivory,i*1.94,50.6,7.15,.46,3,.11,4)
  }
  statue(g,7,51,7,j?4:7,cream,j!==0)
 }
 for(const y of [5,23,43,45,50])box(p,ivory,0,y,0,17.2,1,17.2)
}
function sorbonne(p){
 box(p,stone,0,13,-4,23,26,44);
 for(const k of two){
  const g=turn(p,k<0?PI:0,0,0,k>0?18:-26);
  for(let i=-2;i<=2;i++){
   const x=i*5.3;
   arch(g,lead,x,.25,.14,4,10);
   col(g,x,0,2,.82,13.1);
   if(Math.abs(i)<2)col(g,x,14,2,.68,11.5)
  }
  box(g,ivory,0,13.2,1,25,1.5,4);
  rose(g,0,20,.25,3.81);
  tri(g,cream,[-9,26,3],[9,26,3],[0,31,3]);
  for(const d of two){
   statue(g,d*10,14,2,5.1,ivory);
   beam(g,ivory,[d*9,26,3.11],[0,31,3.11],.53)
  }
 }
 cyl(p,ivory,0,30,0,10,9,10,12);
 for(let i=0;i<12;i++)arch(turn(p,i*PI/6),slate,0,27,10,3.5,6);
 dome(p,lead,slate,0,34,0,11,11);
 domeCrown(p,0,45,0,false)
}
function institut(p){
 // Le Vau's two curved wings face the Pont des Arts.
 box(p,cream,0,12,-6,33,24,27);
 for(const k of two){
  for(let i=0;i<3;i++){
   const g=turn(p,-k*(.12+.36*i),k*(24+15*i),0,i*i*3.2);
   box(g,stone,0,9,0,19,18,14);hip(g,lead,0,18,0,20,6,15);
   parade(g,12,7.2,4,18,glass,6);
   for(let j=-1;j<=1;j++)arch(g,ink,j*5.17,.22,7.23,4,6.81)
  }
  pavilion(p,k*61,30,22,24)
 }
 const chapel=group(p,0,0,16);chapel.scale.setScalar(.75);portico(chapel,32,6,19);
 cyl(p,ivory,0,30,-3,12.5,12,12.5,16);
 for(let j=0;j<12;j++)arch(turn(p,j*PI/6,0,0,-3),ink,0,26,12.61,4,8);
 dome(p,lead,zinc,0,36,-3,13,16);domeCrown(p,0,52,-3,true)
}
function guimet(p){
 for(const k of two){
  const g=turn(p,.88*k,k*24,0,-13);
  box(g,stone,0,13,0,39,26,21);box(g,cream,0,26,0,40,1.54,22);
  hip(g,lead,0,27,0,40,5,21);
  for(let j=-3;j<=3;j++)arch(g,glass,j*5,10,10.62,3.63,12)
 }
 cyl(p,cream,0,14,0,16,28,16,16);
 for(const h of [2,9,25,28])cyl(p,ivory,0,h,0,17,1.02,17,16);
 for(let j=0;j<16;j++){
  const f=turn(p,j*PI/8);
  arch(f,glass,0,10,16.04,4.2,13);
  col(f,3,9,16.16,.59,15)
 }
 arch(p,ink,0,0,16.08,6,8);
 dome(p,zinc,slate,0,28,0,16,6)
}
function manege(p,city){
 cyl(p,stone,0,.48,0,9.4,.96,9.4,24);
 cyl(p,red,0,5,0,2.66,9,2.66,12);
 if(city.animate)batch(p);
 const g=group(p);
 cyl(g,brass,0,1,0,9,.51,9,24);
 cyl(g,red,0,9.32,0,10,1.85,10,24);
 for(let i=0;i<24;i++){
  const a=i*PI/12,b=(i+1)*PI/12;
  tri(g,i%2?red:cream,[10.6*sin(a),10,10.6*cos(a)],[10.6*sin(b),10,10.6*cos(b)],[0,15,0]);
  globe(g,lemon,10*sin(a),9.34,10*cos(a),.42);
  if(i%3)continue;
  const h=turn(g,a);
  cyl(h,gold,0,5,6.64,.14,8,.14,7);
  const horse=turn(h,PI/2,0,0,6.64),y=1.74+sin(a*3)*.48;
  cheval(horse,i%2?white:cream,0,y,0,1.32,false);
  box(horse,i%2?blue:red,0,y+2.7,.1,1.61,.6,1.31)
 }
 flag(g,0,14,0,1.22);
 if(city.animate){batch(g);city.animate(p,t=>{g.rotation.y=t*.72})}
}
function varsovie(p,city){
 box(p,ivory,0,.47,0,22,.95,68);
 box(p,0x2daec7,0,1.03,0,20,.19,66,0,-.85);
 if(city.animate)batch(p);
 const sets=[];
 for(let j=0;j<2;j++){
  const jets=group(p);sets.push(jets);
  for(let i=0;i<5;i++)for(const k of two){
   const z=i*12-27+j*5;
   const point=t=>[k*(9-t*9),1+4*t*(1-t)*(j?9:14),z+t*5];
   for(let n=0;n<9;n++)beam(jets,j?0xadf6f8:white,point(n/9),point((n+1)/9),.28);
   globe(jets,white,0,1.35,z+5,1.6,.69,1.5)
  }
  if(city.animate)batch(jets)
 }
 if(city.animate)city.animate(p,t=>sets.forEach((g,i)=>{g.scale.y=.85+.32*sin(3.6*t+i*PI);g.position.y=1-g.scale.y}))
}
function metro(p,jewels){
 const green=0x287966;
 box(p,ink,0,.05,0,6.72,.1,2.7);
 for(let i=-3;i<=3;i++)box(p,slate,i*.87,.135,0,.62,.1,2.46);
 for(const k of two){
  for(let i=-4;i<=4;i++)cyl(p,green,i*.84,.72,1.35*k,.061,1.44,.054,6);
  box(p,green,0,1.44,1.35*k,6.94,.12,.12);
  const x=k*3.41;
  if(jewels)continue;
  beam(p,green,[x,0,1.35],[x*1.06,4,1.35],.132);
  beam(p,green,[x*1.06,4,1.35],[x*.87,4.6,1.35],.128);
  globe(p,0xff5126,x*.88,4.15,1.35,.31,.48,.31);
  beam(p,green,[x,2.51,1.35],[x*.63,3.35,1.35],.118);
  for(let i=-2;i<=2;i++){
   const x=i*1.18;
   beam(p,green,[x-.45,.1,1.42*k],[x+.45,1.4,1.42*k],.053);
   beam(p,green,[x+.45,.1,1.42*k],[x-.45,1.4,1.42*k],.053)
  }
 }
 if(!jewels){
  lettering(p,'METROPOLITAIN',0,3.3,1.47,6.27,.84,cream,iron);
  return
 }
 // Place Colette, two crowns of coloured glass beads: day and night.
 for(const k of two){
  const c=k<0?[gold,red,0xff9046,0xff67aa]:[blue,0x279dce,0x8832c3,0x99d6ff];
  for(let i=0;i<8;i++){
   const g=turn(p,i*PI/4,k*1.93,0,0);
   if(i%2)box(g,zinc,0,1.68,1.68,.14,3.36,.14);
   for(let j=0;j<=6;j++){
    const a=j*PI/12;
    globe(g,c[(j*3+i)%4],0,3.14+2*sin(a),1.94*cos(a),.267)
   }
  }
  globe(p,c[2],1.93*k,5.73,0,.42,.55,.42)
 }
 lettering(p,'METRO',0,2.36,1.86,3.46,.91,blue,white)
}
function foodMarket(g,k){
 const c=[0xa92e36,0x156254,0x2869ab,0xdf8331][k];
 for(const side of two)for(const end of two)box(g,carve,3.35*side,1.7,end*1.6,.13,3.5,.13);
 for(let i=-5;i<=5;i++){
  const col=i%2?white:c;
  for(let k of two)box(g,col,i*.73,3.62,k*1.07,.74,.17,2.45).rotation.x=.39*k;
  box(g,col,i*.73,3.03,2.23,.736,.39,.13)
 }
 box(g,carve,0,.75,.95,7,1.5,1.7);
 for(let j=-2;j<=2;j++){
  const x=j*1.28;
  box(g,cream,x,1.51,1.12,1.23,.27,1.48);
  for(let m=0;m<7;m++){
   const dx=x+m%3*.34-.34,z=.7+.38*Math.floor(m/3),y=1.76+.19*(m%2);
   globe(g,[0xe34332,0x81c738,0xf49b22,0xfff2ae,0x7d619c][(j+2+k)%5],dx,y,z,.19,.22,.21)
  }
 }
 lettering(g,['FLEURS','MARCHE','FRUITS','EPICERIE'][k],0,2.71,2.13,5.46,.78,c,white)
}
function colonnade(p){
 // Rue de Rivoli: a continuous stone arcade below a slate roof.
 box(p,stone,0,7,-1.6,18.4,14,7);
 hip(p,lead,0,14,-1,18.6,3.8,9.54,17,4);
 for(let i=-2;i<=2;i++){
  const x=i*3.57;
  for(const y of [6.8,9.6,12.4]){
   panel(p,cream,x,y,2.02,2.11,2.45);panel(p,glass,x,y,2.07,1.72,2.15);
   panel(p,ivory,x,y,2.11,.098,2.16)
  }
 }
 for(let i=-1;i<=1;i++){
  const g=turn(p,0,6.12*i,0,3.6);
  panel(g,slate,0,2.08,-1.49,5.48,4.16);
  for(let k of two)box(g,cream,k*2.74,1.51,0,.65,3,3.15);
  const archway=group(g,0,0,0);cutout(archway,cream,5.03,3.14,5.22,2.25,.41);
  // The cornice sits just above the stone archivolt.
  box(g,cream,0,5.71,0,6.15,.47,3.13)
 }
 for(const k of two){
  const face=turn(p,k*PI/2,k*9.23,0,-1.6);
  for(const y of [2.56,6.8,9.6,12.4])parade(face,y,0,2,6.8,glass,2.18);
  box(face,ivory,0,5.67,.06,7.11,.34,.31);
  box(p,stone,k*8.89,4.18,3.6,.53,2.44,3.1)
 }
 const back=turn(p,PI,0,0,-5.16);
 for(const y of [2.56,6.8,9.6,12.4])parade(back,y,0,5,17.8,glass,2.2);
 box(p,ivory,0,14,0,18.56,.4,10.3)
}
function cannons(p){
 for(let i=-2;i<=2;i++){
  const g=turn(p,i*.18,5*i);
  for(let side of two){
   const x=1.12*side;
   cyl(g,0x464132,x,1.05,0,1.04,.22,1.04,12).rotation.z=PI/2;
   for(let j=0;j<6;j++)beam(g,gold,[x*1.1,1.05,0],[x*1.1,1.05+.93*sin(j*PI/3),.93*cos(j*PI/3)],.08)
  }
  box(g,0x546138,0,1.04,-.86,1.63,.51,3.54).rotation.x=-.27;
  cyl(g,bronze,0,1.68,.77,.29,4,.46,8).rotation.x=PI/2+.22;
  cyl(g,gold,0,2.08,2.67,.38,.17,.38,9).rotation.x=PI/2+.22;
  cyl(g,ink,0,2.12,2.8,.23,.1,.23,9).rotation.x=PI/2+.22
 }
}
// A small peloton rides in its own lane on the Champs-Élysées. The
// riders follow the actual curve. Thighs and shins pivot at the knees.
function peloton(city){
 const riders=[];
 for(let i=0;i<8;i++){
  const body=group(city.root),c=[gold,blue,white,red,verdigris,0xff644b,0x5b33bd,0x38b9df][i];
  body.name='Peloton '+(i+1);
  const skin=[0xf2af7e,0x8b5031,0xbc7153,0xe39b61][i%4];
  for(const k of two){
   const wheel=group(body,0,.42,k*.71);
   for(let j=0;j<12;j++){
    const pt=i=>[0,.39*cos(i*PI/6),.39*sin(i*PI/6)];
    beam(wheel,ink,pt(j),pt(j+1),.046);
    if(j%2===0)beam(wheel,zinc,[0,0,0],pt(j),.018)
   }
   const arm=[k*.21,1.45,-.32],elbow=[k*.26,1.12,-.32],hand=[k*.24,1,-.69];
   beam(body,c,arm,elbow,.102);beam(body,skin,elbow,hand,.072)
  }
  for(const [a,b] of [[[.42,-.71],[.97,-.69]],[[.9,-.69],[.51,.08]],[[.86,-.68],[1.09,.21]],[[.51,.08],[1.12,.2]],[[.51,.08],[.42,.71]],[[.42,.71],[.98,.16]]])
   beam(body,c,[0,...a],[0,...b],.039);
  box(body,ink,0,1,-.69,.63,.073,.076);
  globe(body,slate,0,1.11,.19,.23,.21,.19);
  beam(body,c,[0,1.16,.19],[0,1.51,-.32],.222);
  globe(body,skin,0,1.7,-.46,.227,.27,.23);
  globe(body,c,0,1.86,-.49,.27,.159,.338);
  box(body,ink,0,1.72,-.596,.45,.091,.18);
  box(body,white,0,1.51,.013,.25,.227,.081).rotation.x=-.63;
  batch(body);body.range=240;body.scale.setScalar(1.28);
  const legs=two.map(k=>{
   const thigh=group(body,k*.15,1.07,.16);
   box(thigh,ink,0,-.235,0,.179,.47,.17);batch(thigh);
   const shin=group(thigh,0,-.47,0);
   box(shin,skin,0,-.214,0,.117,.427,.12);
   box(shin,white,0,-.415,-.076,.155,.111,.283);batch(shin);
   return {thigh,shin,k}
  });
  riders.push({body,legs})
 }
 city.events.push((t,q)=>{
  const dist=q?.s??0;
  if(dist>480&&dist<city.data.stops.at(-1).s-180)return;
  const start=dist<480?dist:dist-city.data.stops.at(-1).s+14;
  riders.forEach(({body,legs},i)=>{
   const s=136+.35*start-i*4.6,f=frame(s);
   body.position.copy(f.at(-10.66+.24*sin(i*3+t),.24));
   body.rotation.y=f.yaw;body.rotation.z=.073*sin(i+9*t);
   for(const {thigh,shin,k} of legs){
    const a=t*8.4+i,dx=-.08+.21*k*sin(a),dy=.57+.21*k*cos(a);
    const bend=Math.acos((dx*dx+dy*dy-.47**2-.43**2)/(2*.47*.43));
    thigh.rotation.x=-Math.atan2(dx,dy)+Math.atan2(.43*sin(bend),.47+.43*cos(bend));
    shin.rotation.x=-bend
   }
  })
 })
}
// Paris's dark green street furniture. Each Morris advertising column
// has different playbills, with the venue facing the oncoming traffic.
function morris(p,play){
 const yellow=0xffdd76,plum=0xa32e4c,forest=0x125953;
 cyl(p,iron,0,2.32,0,1.21,4.64,1.21,12);
 for(const y of [.17,.72,4.17,4.73])cyl(p,forest,0,y,0,1.34,.24,1.34,12);
 cyl(p,brass,0,4.91,0,1.56,.17,1.56,12);
 dome(p,forest,iron,0,5.02,0,1.46,.86,12);
 globe(p,gold,0,6.1,0,.18);
 for(let j=0;j<6;j++){
  const g=turn(p,j*PI/3),c=[plum,blue,0x7d4d9e,0xe9692c][(j+play)%4];
  panel(g,c,0,2.49,1.223,1.42,3.11);
  disc(g,yellow,0,2.8,1.243,.57,12);
  tri(g,ink,[-.63,1.52,1.269],[.55,1.52,1.269],[.21,3.13,1.269]);
  lettering(g,['PARIS','JAZZ','OPÉRA','BAL'][play],0,3.69,1.26,1.38,.51,c,white);
  panel(g,cream,0,1.23,1.31,1,.137)
 }
}
function parterre(p,n){
 // Playing-card topiary, clipped box borders and ribbons of red tulips.
 box(p,0x98b45e,0,.024,0,15.8,.12,7.7);
 for(const side of two){
  box(p,0x427434,0,.38,3.35*side,15,.74,.6);
  box(p,0x427434,7.35*side,.38,0,.48,.74,7);
  if(n%3===0){
   cyl(p,carve,5.92*side,1.18,0,.13,2.36,.13,6);
   cyl(p,0x317539,5.92*side,2.52,0,1.29,3.8,.29,8)
  }
 }
 for(let i=0;i<3;i++){
  const g=turn(p,PI/4,(i-1)*3.64,0,0);
  box(g,0x527332,0,.38,0,2.64,.71,2.64);
  box(g,[0xed4545,0xffe9c6,0xffab38,0xe74684][(i+n)%4],0,.77,0,2.12,.25,2.12)
 }
}
function parisPromenade(city){
 const metres=Object.fromEntries(city.data.stops.map(a=>[a.name,a.s]));
 // All kerbside pieces are in kart-world units so road clearance and
 // readability are independent of the compressed geographic distances.
 function side(s,x,build,name,scale=1,angle=0,base=.23){
  const p=along(city.root,s,x,base);
  p.rotation.y+=(x>0?-1:1)*PI/2+angle;
  p.scale.setScalar(scale);p.name=name;
  build(p);batch(p);p.range=193;return p
 }
 const champs=metres['Rond-Point'];
 const beds=[
  ['Rond-Point',-1,0,9],['Rond-Point',1,38,7],
  ['La Madeleine',-1,-78,3],['Les Capucines',-1,-70,2],
  ['Jardin du Luxembourg',-1,-35,8],['Jardin du Luxembourg',1,42,3],
  ['Les Tuileries',1,-17,8],['Les Invalides',1,-80,7],
  ['Champ de Mars',1,-64,12],['Avenue Kléber',1,8,4]
 ];
 for(const [at,k,d,n] of beds)for(let i=0;i<n;i++){
  const s=metres[at]+d+17*i;
  if(city.free(frame(s).at(19.8*k),8.5)&&!city.wet(frame(s).at(19.8*k),9))
   side(s,k*19.8,p=>parterre(p,i),'Parterre',1,0,-.165)
 }
 for(const [s,k,id] of [[122,1,0],[634,-1,2],[896,-1,1],[979,1,2],[2050,-1,3],[2320,-1,1],[3535,1,0],[4150,-1,3]]){
  if(city.free(frame(s).at(13.01*k),1.65))side(s,k*13.01,p=>morris(p,id),'Colonne Morris',1.03,.51*k)
 }
 for(const k of two){
  for(let j=0;j<11;j++){
   const s=33+22*j;
   side(s,k*9.83,p=>{
    cyl(p,iron,0,4.63,0,.118,9.26,.088,6);
    globe(p,gold,0,9.42,0,.21);
    const g=turn(p,k*PI/2);
    for(let i=0;i<3;i++){
     const x=k*(.48+.88*i);
     panel(g,[blue,white,red][i],x,6.82,0,.9,4.57,-1)
    }
   },'Champs-Élysées • tricolore')
  }
 }
 peloton(city);
 const m=(s,x,j=false)=>side(s,x,p=>metro(p,j),j?'Kiosque des Noctambules':'Métropolitain',1.19,x>0?.53:-.53);
 m(champs-72,13.1);m(metres['Palais Royal']-16,-13.1,true);
 m(metres['Saint-Michel']-26,-13);m(metres['Avenue Kléber']+112,13.16);
 for(let i=0;i<4;i++)side(metres['La Tour-Maubourg']+19+i*11,13.23,p=>foodMarket(p,i),'Étal du marché',1.14);
 side(metres['Les Invalides']+17,-15.5,cannons,'Batterie des Invalides',1.02,-.18,0);
 for(const k of two)for(let i=0;i<4;i++){
  const s=metres['Arc de Triomphe']-99+15*i;
  side(s,k*10.8,p=>{
   box(p,iron,0,3.87,0,.16,7.82,.16);
   const g=turn(p,k*PI*.5);
   for(let i=0;i<3;i++)panel(g,[blue,white,red][i],k*(.48+i*.86),6.61,0,.89,2.38,-1)
  },'Étoile • drapeaux')
 }
}
export function paris(city){
 const {landmark,bridge}=city;
 if(city.root&&city.free&&city.data){parisPromenade(city);city.arcades=colonnade}
 // Slight vertical exaggeration restores the skyline when the city is
 // compressed for short laps. Ground footprints still use the map scale.
 function sight(name,lat,lon,heading,radius,model,k=1.32){
  const g=landmark(name,lat,lon,heading,radius,model);
  if(g)g.scale.y*=k
 }
 sight('Petit Palais',48.86604,2.31453,293,63,petitPalais);
 sight('L’Olympia',48.87028,2.32823,302,20,olympia);
 sight('Colonne Vendôme',48.86747,2.32945,18,7,vendome,1.56);
 sight('Palais-Royal',48.86359,2.33706,199,43,palaisRoyal);
 sight('Conciergerie',48.85591,2.34522,344,58,conciergerie,1.22);
 sight('Sainte-Chapelle',48.8554,2.34498,336,21,steChapelle);
 sight('Tour Saint-Jacques',48.858,2.34882,160,11,stJacques,1.47);
 sight('Chapelle de la Sorbonne',48.84825,2.34324,258,27,sorbonne);
 sight('Institut de France',48.85549,2.33682,24,72,institut,1.18);
 sight('Grande roue des Tuileries',48.86511,2.32303,296,44,p=>grandeRoue(p,city),1);
 sight('Carrousel du quai Branly',48.85774,2.29132,303,18,p=>manege(p,city),1.52);
 sight('Fontaines de Varsovie',48.86179,2.28984,135,36,p=>varsovie(p,city),1);
 sight('Musée Guimet',48.86512,2.29372,194,44,guimet);

 sight('Arc de Triomphe',48.873778,2.295028,145,30,arcTriomphe);
 sight('Place de la Concorde',48.865633,2.321236,205,5,obelisk);
 sight('Fontaine des Mers',48.865078,2.320865,205,10.5,fontaine);
 sight('Fontaine des Fleuves',48.86638,2.32081,205,10.5,fontaine);
 sight('La Madeleine',48.86999,2.32442,205,58,madeleine);
 sight('Palais Garnier',48.87194,2.33167,188,70,palaisGarnier);
 sight('Le Louvre',48.861,2.335861,308,94,louvre);
 sight('Hôtel de Ville',48.85643,2.35246,248,66,municipal);
 sight('Notre-Dame',48.85301,2.34994,308,64,notreDame);
 sight('Panthéon',48.84619,2.34598,296,61,pantheon);
 sight('Palais du Luxembourg',48.84833,2.33722,346,57,luxembourg);
 sight('Fontaine Saint-Michel',48.853144,2.34370,110,16,fontaineSaintMichel);
 sight('Grand Bassin octogonal',48.864524,2.32410,202,46,p=>tuileries(p,city),1);
 sight('École Militaire',48.8525,2.30361,314,96,ecoleMilitaire);
 sight('Bouquinistes',48.85203,2.34706,322,17,bouquinistes);
 sight('Quai Voltaire',48.85766,2.33119,23,17,bouquinistes);
 sight('Musée d’Orsay',48.85928,2.32607,24,69,orsay);
 sight('Grand Palais',48.8661,2.3125,112,69,grandPalais);
 sight('Les Invalides',48.85603,2.31251,5,93,invalides);
 sight('Tour Eiffel',48.858222,2.2945,314,89,p=>eiffel(p,city),1);
 for(const k of two)sight(k<0?'Musée de l’Homme':'Palais de Chaillot',48.86234+k*.00068,2.28807+k*.00101,134,80,g=>chaillot(g,k));
 for(const [name,type] of [['Pont d’Arcole','arcole'],['Petit Pont','petit'],['Pont Royal','royal'],['Pont Alexandre III','alexandre'],['Pont d’Iéna','iena']])bridge(name,(p,d)=>seineBridge(p,d,type))
}
