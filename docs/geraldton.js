// Champion Bay compressed into a waterfront run. The wreck recalls the
// Batavia on Morning Reef in the Abrolhos, brought inshore for the race.
import {PI,TAU,group,box,ball,ring,cyl,rod,faces,quad,batch,shade} from './render.js';
import {frame} from './track.js';
import {stamp,seeded,ribbonBatch} from './ribbons.js';
import {sign} from './coastsign.js';

const {sin,cos}=Math,both=[-1,1];
const white=0xfff8e7,sand=0xe9bb85,blue=0x004d79,teal=0x008481,ink=0x1b2c39,
 golden=0xffc02e,red=0xe13928,timber=0x8b5e38,oak=0x543b29,slate=0x345a67,
 zinc=0x92a8aa,glaze=0x21506a,clay=0xa95231,green=0x166141,pearl=0xe3eee9;
const sea=-3.5;
function site(root,s,x,turn=0,water=false){
 const f=frame(s),p=f.at(x);
 const g=group(root,p.x,water?sea:f.at(Math.sign(x)*8).y,p.z);
 g.rotation.y=f.yaw+turn;
 return g
}
function bake(g,range=280){batch(g).range=range;return g}
const line=(g,c,a,b,r=.09)=>rod(g,c,a,b,r,.025,6);
const dot=(g,c,x,y,z,w,h=w,d=w,n=8)=>ball(g,c,x,y,z,w,h,d,.061,n);
function label(g,name,x,y,z,w,h,bg=blue,fg=white,turn=0){
 const p=sign(g,name,w,h,bg,fg);
 p.rotation.y=turn;p.position.set(x,y,z);p.range=225
}
function plaque(root,s,x,name,bg=teal,w=9){
 const g=site(root,s,x);
 for(const k of both)box(g,zinc,k*w*.34,1.15,0,.16,5.12,.14);
 box(g,ink,0,3.43,0,w+.04,2.31,.28);
 bake(g,175);
 for(const k of both)label(g,name,0,3.43,k*.18,w,2.3,bg,white,k<0?PI:0);
}
function gateway(root,s,subtitle){
 const g=site(root,s,0);
 for(const k of both){
  const x=10.12*k;
  box(g,blue,x,3.2,0,1.46,8.8,2.47);
  for(let j=0;j<5;j++)box(g,j===4?white:teal,x,.59+j*.98,0,1.57,.74,2.57);
  cyl(g,white,11.49*k,6,0,.14,14,.095,8);
  dot(g,golden,11.49*k,13.12,0,.22);
  for(const l of both){
   line(g,white,[x,1.52,l*.85],[7.6*k,9.48,l*.85],.19);
   // Two stylised sails over the seaward piers.
   quad(g,l<0?red:golden,[11.66*k,12.9,l*.08],[14.34*k,6.77,l*.55],[14.97*k,4.8,l*.48],[11.66*k,6.3,l*.08]);
   quad(g,white,[11.32*k,11.66,l*.16],[11.32*k,6.12,l*.16],[8.78*k,7.7,l*.18],[9.87*k,9.76,l*.31])
  }
  for(let j=0;j<30;j++){
   const u=j/30,v=(j+1)/30;
   const y=t=>8.8+3.27*sin(PI*t);
   const p=(t,d=0)=>[(t-.5)*22,y(t)+d,k*.85];
   quad(g,teal,p(u),p(v),p(v,.4),p(u,.4));
   for(const d of [0,.4])line(g,d?golden:white,p(u,d),p(v,d),.075)
  }
 }
 box(g,blue,0,8.02,0,21.5,3.16,1.48);
 for(const k of both)box(g,golden,0,8.02+k*1.59,0,21.74,.17,1.62);
 bake(g,348);
 for(const k of both){
  label(g,'GERALDTON',0,8.03,k*.82,19.38,3.21,blue,white,k<0?PI:0);
  label(g,subtitle,0,10.52,k*.97,12.45,1.79,golden,ink,k<0?PI:0)
 }
}
function pointMoore(root,updates){
 const g=site(root,3186,-15.4);
 g.scale.setScalar(.94);
 cyl(g,0xb59d82,0,-.93,0,6,2.66,5.89,22);
 // The lowest of the four red bands is twice as high as the other six bands.
 const radius=h=>3.26-h*.051;
 const unit=29/16;
 for(let i=0;i<16;i++){
  const h=i*unit;
  cyl(g,i<4||i%4>1?red:white,0,h+.5*unit,0,radius(h),unit+.018,radius(h+unit),22);
  cyl(g,i<4||i%4>1?0xad2316:0xb3c1bf,0,h,0,radius(h)+.055,.074,radius(h)+.055,22)
 }
 for(const k of both){
  for(const h of [5.4,12.32,19.55,26.86]){
   const z=k*radius(h);
   box(g,white,0,h,z,.83,1.29,.26);
   box(g,ink,0,h,z+.14*k,.55,1.04,.13);
   box(g,white,0,h,z+.25*k,.56,.07,.1)
  }
 }
 box(g,white,3.4,1.64,0,2.4,3.8,2.97);
 box(g,green,4.62,1.58,0,.22,2.5,1.67);
 cyl(g,white,0,29,0,2.57,.44,2.64,20);
 cyl(g,white,0,29.64,0,1.74,.98,1.74,16);
 cyl(g,slate,0,30.92,0,1.61,1.77,1.61,16);
 for(let i=0;i<16;i++){
  const a=TAU*i/16,b=TAU*(i+1)/16;
  const p=(t,h)=>[2.54*cos(t),h,2.54*sin(t)];
  line(g,white,p(a,29),p(a,30.47),.076);
  for(const h of [29.78,30.47])line(g,white,p(a,h),p(b,h),.064);
  cyl(g,white,1.65*cos(a),30.97,1.65*sin(a),.087,1.97,.086,5)
 }
 cyl(g,white,0,31.93,0,2,.24,2,16);
 dot(g,white,0,32.05,0,1.83,1.11,1.83,14);
 cyl(g,ink,0,33.52,0,.11,1.27,.11,6);
 dot(g,white,0,34.14,0,.18);
 bake(g,408);
 const light=group(g,0,30.94,0);
 for(const k of both)ball(light,0xfff5a4,0,0,k*1.67,.82,.76,.38,-1,10);
 bake(light,360);
 updates.push(t=>light.rotation.y=t*.89);
 plaque(root,3124,14.2,'POINT MOORE');
}
function arch(g,x,bottom,z,w,h,edge,fill){
 const r=w/2,y=bottom+h-r;
 box(g,fill,x,(bottom+y)/2,z,w,y-bottom,.11);
 const p=(t,d,l)=>[x+d*cos(t),y+d*sin(t),z+l];
 for(let i=0;i<14;i++){
  const a=i*PI/14,b=(i+1)*PI/14;
  quad(g,fill,p(a,r,0),p(b,r,0),[x,y,z],[x,y,z]);
  quad(g,edge,p(a,r,.07),p(a,r+.19,.07),p(b,r+.19,.07),p(b,r,.07))
 }
 for(const k of both)box(g,edge,x+k*(r+.09),(bottom+y)/2,z+.06,.18,y-bottom,.18)
}
function cathedral(root){
 // The Hawes west front, its paired campaniles and the crossing dome.
 const g=site(root,3294,33,-.78);
 const stone=0xc59064,pale=0xe7c096,dark=0x845138;
 box(g,0xd2ab87,0,-1.4,-2,37,3.48,32);
 box(g,stone,0,7.22,-4,20.48,15.4,24);
 box(g,pale,0,5.34,-7,31,11.67,10.2);
 for(const k of both){
  const x=k*9.1;
  box(g,stone,x,10.62,6.55,6.13,22.34,6.31);
  for(const h of [1,6.44,11.91,15.2,20.91,21.71])
   box(g,h===20.91?dark:pale,x,h,6.55,6.59,.36,6.75);
  for(const orientation of [0,k*PI/2,PI]){
   const side=group(g,x,0,6.55);
   side.rotation.y=orientation;
   for(const x0 of both){
    arch(side,1.13*x0,16.1,3.21,1.53,3.93,pale,ink);
    box(side,pale,2.6*x0,7.65,3.18,.38,14.3,.35);
    box(side,dark,2.6*x0,2.08,3.21,.48,3.88,.4)
   }
   dot(side,slate,0,12.76,3.26,1.32,1.32,.09,14);
   ring(side,pale,0,12.76,3.39,1.34,.16,.03,18);
   for(let k=0;k<4;k++)box(side,golden,0,12.76,3.47,.064,2.51,.061).rotation.z=PI*k/4;
   arch(side,0,3.93,3.25,1.37,4.07,pale,glaze)
  }
  for(let j=-2;j<=2;j++){
   const side=group(g,15.58*k,0,-7+1.88*j);
   side.rotation.y=k*PI/2;
   arch(side,0,3.28,0,1.13,5.66,pale,ink)
  }
  for(let j=-2;j<=2;j++)box(g,stone,x+j*1.28,22.2,9.3,.76,.83,.89);
  for(let i=0;i<3;i++)box(g,pale,k*(3.2+i*1.02),3.79,8.69,.82,7.52,.9);
  box(g,dark,k*3.39,15.12,8,8.45,.47,1.28).rotation.z=-k*.45
 }
 for(let j=0;j<5;j++)box(g,pale,0,.48+j*.22,11.71-j*.67,11.8,.27,1.26);
 for(let j=0;j<5;j++){
  arch(g,0,1.25,8.28+j*.18,9-j*1.25,10.37-j*.64,j%2?dark:pale,j===4?0x206447:stone)
 }
 box(g,timber,0,4.36,9.16,.15,5.89,.21);
 dot(g,golden,.57,4.23,9.32,.19);
 for(let i=0;i<10;i++){
  const a=i*TAU/10;
  cyl(g,pale,7.82*cos(a),16,7.82*sin(a)-4,.31,5.23,.31,7);
  const side=group(g,7.96*cos(a+.314),0,7.96*sin(a+.314)-4);
  side.rotation.y=PI/2-a-.314;
  arch(side,0,15.45,0,1.51,3.08,pale,glaze)
 }
 cyl(g,stone,0,16.47,-4,7.74,5.54,7.74,24);
 cyl(g,pale,0,19.07,-4,8.1,.61,8.1,24);
 dot(g,0xe0b89e,0,19.44,-4,7.86,6.09,7.86,22);
 cyl(g,dark,0,25.91,-4,.74,1.31,.56,10);
 box(g,white,0,27.9,-4,.21,3,.21);
 box(g,white,0,28.45,-4,1.9,.2,.23);
 bake(g,369);
 plaque(root,3262,14.23,'ST FRANCIS XAVIER',clay,10.64)
}

// A silver canopy on the hillside, with a small silhouette for each person
// commemorated by Geraldton's memorial. The whole flock is one indexed mesh.
function memorial(root,updates){
 const g=site(root,3514,28.6,-.55);
 const steel=0xd5e2e9,bronze=0x654734,granite=0x36414d;
 cyl(g,0x919849,0,.26,0,19.19,4,14.67,34,0);
 cyl(g,white,0,2.41,0,14.86,.36,14.81,36);
 for(let i=0;i<11;i++)box(g,i%2?0xbcbeb2:0xada998,0,2.46-.22*i,11.8+.63*i,6.68,.35,.68);
 for(let j=0;j<7;j++){
  const a=(j+.35)*TAU/7;
  const x=8.92*cos(a),z=8.92*sin(a);
  cyl(g,granite,x,5.87,z,.46,7,.31,8);
  cyl(g,pearl,x,3.08,z,.69,1.09,.62,8);
  for(const k of both)line(g,white,[x,7.12,z],[8.98*cos(a+k*.34),9.4,8.98*sin(a+k*.34)],.093)
 }
 ring(g,steel,0,9.44,0,9.08,.129,.25,54).rotation.x=PI/2;
 const counts=[65,64,63,62,60,57,53,48,44,39,32,25,18,10,5];
 const v=[],col=[],ix=[];
 counts.forEach((n,j)=>{
  const t=(j+.4)*PI/30,r=9.15*cos(t);
  for(let i=0;i<n;i++){
   const a=TAU*(i+.37*j)/n,o=v.length;
   const point=(u,w,d)=>{
    const b=a+u/r;
    const x=r+.665*sin(t)*w+cos(t)*d,y=9.46+7.36*sin(t)-.665*cos(t)*w+sin(t)*d;
    return [x*cos(b),y,x*sin(b)]
   };
   const tone=[0xd3e6ef,0xf6faf9,0x9eafb5,0xc5d1dc,0xdee9ed][(i+3*j)%5];
   v.push(point(0,-.5,.01),point(-.52,-.23,.21),point(-.26,.03,.07),
    point(0,.65,.1),point(.26,.03,.07),point(.52,-.23,.21));
   col.push(tone,tone,steel,0x9fb8c7,tone,0xeef9ff);
   ix.push(o,o+1,o+2,o,o+2,o+3,o,o+3,o+4,o,o+4,o+5)
  }
 });
 faces(g,col,v,ix,-1);
 // Broad curving stone walls, central light and bronze figure facing the sea.
 for(let i=0;i<22;i++){
  const a=PI*(i/22+.08),curb=group(g,12*cos(a),3.8,-12*sin(a));
  curb.rotation.y=PI/2+a;
  box(curb,granite,0,0,0,1.79,2.38,.53);
  box(curb,steel,0,1.28,0,1.83,.2,.65)
 }
 cyl(g,slate,0,2.99,0,2.73,.88,2.62,20);
 rod(g,golden,[0,16.8,0],[0,7.1,0],.067);
 cyl(g,0xb98438,0,7.01,0,.69,.57,1.03,14);
 const person=group(g,-8.14,2.64,7.86);
 person.rotation.y=-.82;
 cyl(person,bronze,0,.84,0,.66,1.7,.36,10);
 dot(person,bronze,0,2,0,.51,.77,.32);
 dot(person,bronze,0,2.99,.1,.31,.41,.34);
 for(const k of both)line(person,bronze,[k*.39,2.39,0],[k*.61,1.48,.26],.18);
 bake(g,332);
 const fire=group(g,0,7.32,0);
 ball(fire,0xff9a20,0,.57,0,.59,1.03,.58,-1,9);
 ball(fire,0xffec81,0,.29,.31,.32,.73,.34,-1,9);
 bake(fire,125);
 updates.push(t=>{fire.scale.y=1+.15*sin(t*12);fire.rotation.y=t*3});
 plaque(root,3471,14.3,'HMAS SYDNEY II\nMEMORIAL',blue,9.78);
}
function wreck(root){
 const g=site(root,3370,-40,.91,true);
 const hull=group(g,0,1.02,0);
 hull.rotation.order='ZXY';hull.rotation.z=-.154;hull.rotation.x=-.29;
 const planks=[0x623420,0x7f482a,0x985d32,0x804022,0x664029],r=seeded(1629);
 // The chine is traced between progressively narrower frames. Missing planks
 // reveal the ribs along the broken bow.
 const half=(i,j)=>Math.max(.27,(6.23+.41*sin(.49*i))*Math.sqrt(Math.max(.014,1-((i-8)/10)**2))*(.74+.029*j));
 const pos=(i,j,k)=>[(i-9)*2.38+(i-9)*.022*j,-4.36+j*.88+.029*(i-9)**2,k*half(i,j)];
 for(let i=0;i<18;i++){
  const rows=i<3?11:i<7?9:i>11?6:8;
  for(const k of both){
   for(let j=0;j<rows;j++){
    if(i>9&&j>3&&r()<.41)continue;
    const c=j===6?0xd7a64f:j===7?0x26796a:planks[(j+i)%5];
    quad(hull,c,pos(i,j,k),pos(i+1,j,k),pos(i+1,j+1,k),pos(i,j+1,k))
   }
   const rim=rows+1+r()*2;
   line(hull,oak,pos(i,0,k),pos(i,rim,k),.22);
   if(i<9)line(hull,sand,pos(i,8,k),pos(i+1,8,k),.15)
  }
  if(i%3===0&&i<12)line(hull,oak,pos(i,rows,-1),pos(i,rows,1),.38);
  if(i<10)quad(hull,timber,pos(i,8,-1),pos(i+1,8,-1),pos(i+1,8,1),pos(i,8,1))
 }
 for(let j=0;j<11;j++)
  quad(hull,j%2?timber:oak,pos(0,j,-1),pos(0,j,1),pos(0,j+1,1),pos(0,j+1,-1));
 // A carved gallery over the stern and gilt mouldings.
 const stern=group(hull,-16.5,7.55,0);
 box(stern,0x215b62,0,0,0,8,4.24,9.62);
 for(const k of both){
  for(let j=-2;j<=2;j++){
   box(stern,0x522d1f,j*1.43,.2,k*4.86,1.17,2.34,.17);
   box(stern,0xf4bb48,j*1.43,.2,k*4.97,.116,2.44,.15)
  }
  for(let j=-2;j<=2;j++)box(stern,ink,-4.12,.2,j*1.54,.16,2.23,1.27);
  box(stern,0xe9ab42,0,k*1.71,0,8.53,.32,10.21)
 }
 box(stern,0x73432b,0,2.37,0,8.68,.82,10.2);
 for(const x of [-10,1,13]){
  const h=x===1?24:x===13?8:15;
  line(hull,timber,[x,-1,0],[x+1.71,h,0],.49);
  if(x===13)continue;
  for(const k of both){
   line(hull,oak,[x+k*7.95,3,k*4.33],[x+1.71,h,0],.07);
   line(hull,oak,[x-1,5,k*4.93],[x+1.39,h-3,0],.075)
  }
  line(hull,timber,[x-8,h-5,0],[x+10,h-2,.69],.32);
  cyl(hull,timber,x+1.48,h-1.67,0,1.81,1.22,2.15,11);
  cyl(hull,0xcc8636,x+1.48,h-1.17,0,2.26,.24,2.26,11);
  // Ragged torn canvas catches against the lower yard.
  for(let i=0;i<13;i++){
   const t=i/13,d=(i+1)/13,tear=i<6?.4+r()*.53:r()*.31;
   const p=(a,b)=>[x-8+18*a+.58*sin(4*b),h-5+3*a-b*9.72,.7*a+sin(b*PI)*2.2+.45];
   quad(hull,i%3?0xc5a77b:0xe6cca0,p(t,0),p(d,0),p(d,tear),p(t,tear*.88))
  }
 }
 line(hull,oak,[13,.67,0],[24,7.57,0],.48);
 line(hull,timber,[9,1,3],[19,14,10],.32);
 line(hull,oak,[24,7.57,0],[2.81,23.9,0],.058);
 for(let i=0;i<29;i++){
  const a=i*2.4,d=1.3+r()*3.48;
  const x=cos(a)*26,z=sin(a)*12.7;
  dot(g,0x725643,x,r()*.94-.79,z,d*1.11,d*.65,d*.78,6);
  for(let k=0;k<2;k++){
   const y=.138+r()*.18;
   quad(g,0xf6feff,[x-d*1.46,y,z],[x,y+.36,z+d],[x+d*1.23,y,z],[x-.65,y,z+d*1.52]).gloss=-1.46
  }
 }
 bake(g,342);
 plaque(root,3336,14.29,'BATAVIA\nABROLHOS',blue)
}

// Geraldton harbour silos, grain loader and moored rock lobster boats.
function harbour(root,updates){
 const g=site(root,3220,-52,.16,true);
 box(g,0x857d67,-11,.62,0,31,5.72,60);
 box(g,0xcab78f,-11,3.52,0,31.65,.62,60.3);
 for(let j=0;j<6;j++){
  const z=j*9-22;
  cyl(g,0xe3d7ba,-13,13.88,z,4.39,20.7,4.39,14);
  cyl(g,slate,-13,24.68,z,4.48,1.56,2.31,14);
  box(g,white,-13,25.71,z,3.92,1.54,9.56);
  cyl(g,0xb9af91,-8.61,14.3,z,.16,20,.16,5)
 }
 box(g,white,-2.8,18,-22.63,6.24,28.84,6.4);
 box(g,slate,-2.8,28,-22.63,6.41,2.19,6.47);
 for(const k of both){
  line(g,zinc,[-2,24.3,-22.63+2*k],[-34,18.24,-22.63+2*k],.69);
  box(g,0x688899,-14.21,21.94,-22.61+k*2,32,1.77,.29).rotation.z=.199
 }
 box(g,slate,-34,15.63,-22.63,2.73,7.87,3.81);
 for(let i=0;i<13;i++){
  const z=i*4.9-29.4;
  box(g,oak,4.45,1.67,z,.92,5.35,.8);
  box(g,white,4.45,4.36,z,.96,.55,.88)
 }
 bake(g,344);
 for(const k of both){
  const b=site(root,3215+k*15,-33.5,k*.41,true);
  const c=k<0?red:teal;
  const pillar=(n,h,side)=>[(n<3?2.54:0)*side*(1+.08*h),h+.19*n,n*4-5.37];
  for(let j=0;j<3;j++)for(const side of both){
   for(const [y,h,paint] of [[-.45,1.3,white],[1.3,1.63,c]])
    quad(b,paint,pillar(j,y,side),pillar(j+1,y,side),pillar(j+1,h,side),pillar(j,h,side));
   quad(b,timber,pillar(j,1.63,0),pillar(j+1,1.63,0),pillar(j+1,1.63,side),pillar(j,1.63,side))
  }
  box(b,white,0,3.27,1.72,4.23,2.71,3.88);
  box(b,glaze,0,3.93,1.72,4.37,1.13,3.99);
  box(b,c,0,4.78,1.73,4.95,.34,4.43);
  cyl(b,white,0,7,1.87,.14,6.56,.13,6);
  box(b,white,0,8.84,1.87,3.9,.22,.17);
  for(const side of both){
   line(b,zinc,[0,10.28,1.87],[side*2.36,1.8,-5.06],.064);
   line(b,zinc,[side*2.36,1.8,-5],[side*2.36,6.8,-5],.119);
   line(b,zinc,[side*2.36,6.8,-5],[side*2.36,6.8,.71],.119);
   for(let j=0;j<3;j++)box(b,0xd5ab65,side*1.08,2.54,-2-j*1.25,1.47,1.47,1.19)
  }
  bake(b,180);
  updates.push(t=>{b.rotation.z=.069*cos(t*2+k);b.position.y=sea+.19*sin(t*1.91+k)})
 }
 plaque(root,3191,14.25,'FISHING HARBOUR')
}
function cray(g){
 const shell=0xde4122,edge=0xff8c30;
 const p=group(g,0,9.79,6.29);
 dot(p,shell,0,.59,0,1.39,1.96,.81,10);
 for(let j=0;j<4;j++){
  const w=1.13-.068*j;
  dot(p,j%2?shell:edge,0,-1.08-.57*j,0,w,.43,.67)
 }
 for(const k of both){
  dot(p,shell,.47*k,-3.27,0,.55,.83,.24).rotation.z=k*.68;
  dot(p,ink,k*.57,2.12,.42,.28);
  dot(p,white,k*.61,2.19,.65,.092);
  line(p,edge,[k*.9,1.75,0],[k*2.1,3.98,.04],.134);
  line(p,shell,[k*2.1,3.98,.04],[k*4.8,5.13,.01],.086);
  for(let j=0;j<4;j++){
   const y=1.27-.67*j,x=k*(2.53+j*.29);
   line(p,edge,[k*.91,y,0],[x,y+.26,.32],.149);
   line(p,shell,[x,y+.26,.32],[x+k*.91,y-.63,.45],.14)
  }
 }
}
// Colourful two-storey terraces, shaded verandahs and stepped parapets.
function terrace(root,s,names,r){
 const accents=[0x187984,0xb43c41,0x3b6697,0xa46639,0xef8326];
 names.forEach((name,i)=>{
  const g=site(root,s+i*17.64,19.76,-PI/2);
  const c=accents[(i+Math.floor(s/100))%5],body=[0xe9b68b,0xeed6b0,0xedebce][i%3];
  const floors=name==='ROCK LOBSTER'?1:2+(r()>.68?1:0),h=floors*4.21+1;
  box(g,body,0,h*.5-1,0,16.72,h+2,10.8);
  box(g,c,0,h-.09,0,17,.41,11.08);
  box(g,body,0,h+.54,4.72,8.84,1.22,1.81);
  box(g,c,0,h+1.2,4.75,9.12,.24,1.89);
  for(let j=0;j<floors;j++){
   const y=2.02+j*4.21;
   for(const x of [-5.94,-2,2,5.94]){
    box(g,c,x,y,5.46,3.6,2.9,.21);
    box(g,glaze,x,y,5.59,3.2,2.49,.14);
    box(g,white,x,y,5.721,.13,2.49,.14);
    box(g,pearl,x,y+.48,5.704,3.35,.11,.11)
   }
   for(const k of both){
    for(let b=-1;b<=1;b++){
     box(g,glaze,k*8.42,y,b*3.16,.11,2.37,1.72);
     box(g,c,k*8.52,y-1.26,b*3.16,.31,.23,2.07)
    }
    box(g,white,k*7.81,y,7.71,.21,4.32,.21)
   }
   box(g,white,0,y+1.95,6.39,16.84,.28,3.28);
   box(g,c,0,y+2.03,8.01,16.95,.29,.24)
  }
  for(let j=0;j<18;j++)box(g,j%2?white:c,j*.92-7.82,3.62,8.05,.91,.72,.17);
  for(let j=-2;j<=2;j++)box(g,white,j*3.22,2.07,7.79,.14,4.34,.14);
  if(name==='ROCK LOBSTER')cray(g);
  box(g,0xc6b39c,0,-.52,4,17.26,1.26,9.51);
  bake(g,253);
  label(g,name,0,4.98,8.24,13.31,1.81,c);
  if(name==='ROCK LOBSTER')for(const k of both)
   label(g,'SEAFOOD',k*8.59,4.53,0,8.12,1.67,c,white,k*PI/2)
 })
}
function esplanade(root){
 const g=site(root,3425,-13.39);
 box(g,timber,-16.6,.53,0,41,.47,4.38);
 for(const k of both)for(let j=0;j<12;j++){
  const x=2-j*3.16;
  cyl(g,oak,x,-1.56,k*2.06,.19,6.98,.19,6);
  cyl(g,white,x,1.85,k*2.06,.211,.63,.21,6);
  box(g,white,x-1.58,1.83,k*2.06,3.22,.16,.18);
  box(g,zinc,x-1.58,1.42,k*2.06,3.22,.093,.094)
 }
 const tower=group(g,-31.5,.59,0);
 for(let i=0;i<10;i++){
  const a=i*TAU/10,b=(i+1)*TAU/10;
  const p=(t,y,r=4.74)=>[r*cos(t),y,r*sin(t)];
  line(tower,oak,p(a,-6),p(a,8.68),.29);
  line(tower,zinc,p(a,7.2),p(a,9.2),.16);
  for(const y of [8,8.57,9.2])line(tower,white,p(a,y),p(b,y),.081);
  line(tower,pearl,p(a,.21),p(b,7.02),.102)
 }
 cyl(tower,timber,0,.07,0,5.11,.66,5.11,16);
 cyl(tower,teal,0,7.07,0,5.11,.91,5.11,16);
 for(let i=0;i<31;i++){
  const a=i*.227;
  const step=box(tower,white,2.85*cos(a),i*.223,2.85*sin(a),1.96,.152,.83);
  step.rotation.y=-a
 }
 bake(g,267);
 plaque(root,3402,14,'ESPLANADE')
}
function sailboards(root,updates){
 for(const [i,s] of [3114,3446,3466,3588,3610,3631,3710].entries()){
  const g=site(root,s,-31-i%3*10,.6+i*.35,true);
  const c=[0xffb115,0xff5633,0xf8236d,0x2fb7ff][i%4];
  dot(g,white,0,.16,0,2.35,.21,.67);
  const rig=group(g,1,.36,0);rig.rotation.z=.29;
  const sail=(t,p)=>[p*(4.46-4.46*t),1+8.32*t,p*.52*sin(PI*t)];
  for(let j=0;j<7;j++){
   const a=j/7,b=(j+1)/7;
   quad(rig,j%3?c:white,sail(a,0),sail(a,1),sail(b,1),sail(b,0));
   line(rig,ink,sail(a,0),sail(a,1),.055)
  }
  line(rig,ink,[0,0,0],[0,9.47,0],.12);
  line(g,ink,[-.68,.27,0],[-1.28,1.27,.72],.29);
  line(g,teal,[-1.28,1.27,.72],[-1.1,2.36,.94],.37);
  line(g,ink,[-1.13,2.12,.94],[.48,2.18,0],.14);
  dot(g,0xcba27b,-1.11,2.8,.93,.36);
  for(const k of both)quad(g,0xffffff,[1.35,.29,k*.29],[-4.2,.34,k*.91],[-5.4,.19,k*1.51],[-.42,.31,k*.61]).gloss=-1.46;
  bake(g,196);
  const {x,z}=g.position;
  updates.push(t=>{
   const a=t*.54+i*3.3;
   g.position.set(x+4*sin(a),sea+.18+.19*cos(t*3.26+i),z+10*cos(a));
   g.rotation.x=.16*cos(t*2.5+i);
   g.rotation.z=.096*sin(a*4)
  })
 }
}

// City Beach and the shared path. Keep the palms in gaps between the
// landmarks so the rider gets an early view on both passes through town.
function palm(){
 const g=group();
 cyl(g,0x986444,0,4,0,.39,9.12,.27,7);
 for(let j=0;j<10;j++)cyl(g,0xd1a26a,0,.41+j*.86,0,.393-.011*j,.139,.41-.011*j,7);
 cyl(g,0x735322,0,8.61,0,.6,2,.39,7);
 for(let i=0;i<16;i++){
  const a=2.4*i,b=i/16,dx=cos(a),dz=sin(a);
  const p=(t,k)=>{
   const x=t*(3+1.8*sin(b*PI)),w=.56*sin(t*PI)*k;
   const h=9.13+(1.54-b)*t*4-4*t*t-.37*Math.abs(w);
   return [x*dx-w*dz,h,x*dz+w*dx]
  };
  for(let j=0;j<5;j++){
   const t=j/5,u=t+.2;
   for(const k of both)quad(g,k>0?[0x74a022,0x519221,0x2d6c31][i%3]:[0x599129,0x3b7e30,0x255333][i%3],
    p(t,0),p(t,k),p(u,k),p(u,0))
  }
 }
 return batch(g)
}
function shadeSails(root,s){
 const g=site(root,s,18.4);
 const cols=[0x00a5b8,white,golden];
 for(let j=0;j<3;j++){
  const z=j*12,x=j%2?5:-5;
  const p=[[-x,5.1,z-7.7],[x,6.72,z-.23],[-x,4.2,z+7.7]];
  const mid=[-x*.32,4.56,z];
  p.forEach((v,i)=>{
   const other=p[(i+1)%3];
   line(g,slate,[v[0],-.66,v[2]],v,.124);
   line(g,white,v,other,.07);
   faces(g,cols[j],[v,other,mid],[0,1,2])
  });
  for(const k of [-1,0,1]){
   box(g,timber,0,k?.64:1.19,z+1.06*k,4.26,.23,k?.46:1.08);
   for(const d of both)box(g,slate,d*1.72,.33,z+1.06*k,.17,k?.76:1.62,.21)
  }
 }
 bake(g,183)
}
function promenade(root,r){
 let f=frame(3030),walk=ribbonBatch(root,283);
 for(let s=3030;s<3818;s+=2){
  if(s!==3030&&(s-3030)%158===0){
   walk.finish();walk=ribbonBatch(root,283)
  }
  const next=frame(s+2),b=walk.between(f,next);
  for(const k of both){
   b(k*8.1,k*11.7,.12,.12,s%6?0xecd4ae:0xe6cfac,-1.32);
   b(k*8.1,k*8.44,.16,.16,0xdde1d7);
   b(k*8.46,k*8.88,.14,.14,0xb96c48);
   b(k*11.16,k*11.57,.14,.14,0xbd8061)
  }
  f=next
 }
 walk.finish();
 const tree=palm();
 function plant(s,x,model,size,range=226){
  const f=frame(s),p=f.at(x);
  p.y=f.at(Math.sign(x)*8).y;
  stamp(root,model,p,r()*TAU,size,range)
 }
 const left=[3040,3115,3131,3219,3254,3394,3450,3508,3545,3648,3722,3807];
 const right=[3052,3103,3149,3228,3320,3449,3550,3585,3678,3711,3759,3802];
 for(const s of left)plant(s,-13.32,tree,.8+r()*.42);
 for(const s of right)plant(s,13.58,tree,.8+r()*.42);
 const scrub=group();
 for(let j=0;j<5;j++)dot(scrub,[0x537a32,0x7e9738,0x54783d][j%3],
  sin(j*2)*1.33,-.09,cos(j*2)*1.33,1.25,1+r()*.7,1.33,6);
 batch(scrub);
 for(let s=3036;s<3810;s+=14+r()*18){
  plant(s,43+r()*9,tree,.78+r()*.78,280);
  if(Math.abs(s-3425)>6)plant(s,-15.3, scrub,.55+r()*.47,127)
 }
 for(let s=3043;s<3810;s+=18+r()*29)plant(s,12.8,scrub,.63+r()*.27,139);
 shadeSails(root,3706);
 shadeSails(root,3760)
}

export function geraldton(root){
 const r=seeded(6530),updates=[];
 gateway(root,3080,'CHAMPION BAY');
 pointMoore(root,updates);
 harbour(root,updates);
 terrace(root,3177,['ROCK LOBSTER','WHARF CAFE','FISH MARKET'],r);
 cathedral(root);
 wreck(root);
 esplanade(root);
 terrace(root,3361,['SURF SHOP','MARINE TERRACE','THEATRE','FORESHORE CAFE','GALLERY'],r);
 memorial(root,updates);
 sailboards(root,updates);
 terrace(root,3606,['CHAMPION BAY','ICE CREAM','BEACH CLUB'],r);
 gateway(root,3782,'CORAL COAST');
 promenade(root,r);
 return t=>{for(const tick of updates)tick(t)}
}
