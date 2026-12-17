// Roadside landmarks on the Mother Road and Eyre Highway. The pivot of
// each diorama is on the road's local tangent, so hills and turns can vary.
import {group,box,cyl,ball,rod,ring,quad,batch,PI,TAU} from './render.js';
import {along,frame} from './track.js';
import {sign} from './roadsigns.js';

const ink=0x172340,white=0xfff4da,steel=0x728498,ch=0xc8e2df,red=0xe1342b,
 sky=0x7bd3f3,sea=0x036f93,green=0x147564,jade=0x27d9ad,gold=0xffbd22,
 rose=0xff447c,wood=0x8f4934,clay=0xb65235,sand=0xf4bf7a,lemon=0xfff369;
const pair=[-1,1],{sin,cos}=Math;
function text(g,label,x,y,z,w,h,bg=ink,fg=white){
 const t=sign(g,label,w,h,bg,fg);
 t.position.set(x,y,z);t.range=270;
 return t
}
function bar(p,c,x,y,z,w,h,d){
 return box(p,c,x,y,z,w,h,d,0,-1)
}
function orb(p,c,x,y,z,w,h=w,d=w){return ball(p,c,x,y,z,w,h,d,.06,9)}
function strut(p,c,a,b,r=.13){return rod(p,c,a,b,r,.08,6)}
function star(p,x,y,z,c,r){
 for(let i=0;i<5;i++){
  const q=group(p,x,y,z);q.rotation.z=TAU*i/5;
  quad(q,c,[-r*.33,0,0],[0,r,0],[r*.33,0,0],[0,-r*.2,0])
 }
}
function palm(p,x,z,h){
 const g=group(p,x,0,z);
 cyl(g,wood,0,h/2-1,0,.59,h+2,.32,7).rotation.z=.087;
 for(let i=0;i<10;i++){
  const l=group(g,-h*.087,h,0);l.rotation.y=i*2.4;
  const y=i%2?.2:-2.8;
  quad(l,i%2?0x2b8959:0x287441,[0,0,0],[-1.25,1.7,2.5],[0,y,5.5],[1.25,1.7,2.5]);
  strut(l,green,[0,0,0],[0,1.74,2.5],.105)
 }
 for(let i=-1;i<=1;i++)orb(g,0x91462c,i*.46-h*.087,h-.36,.36,.42)
}
// Streamlined two-tone saloons, also used as the nose-buried cars in Texas.
function coupe(p,x,y,z,c,a=0,truck=false){
 const g=group(p,x,y,z);g.rotation.y=a;
 box(g,c,0,.75,0,2.5,.84,5.55);
 box(g,white,0,1.16,0,2.53,.095,5.49);
 box(g,sea,0,1.56,truck?.72:-.29,2.15,.8,truck?1.53:2.67);
 box(g,white,0,2,truck?.72:-.29,2.38,.14,truck?1.71:2.87);
 if(truck)box(g,ink,0,1.19,-1.36,2.19,.12,2.29);
 for(let k of pair){
  box(g,c,1.06*k,1.61,truck?.12:-.34,.14,.8,.16);
  box(g,ch,0,.56,k*2.8,2.64,.25,.2);
  box(g,c,1.17*k,1.22,-1.95,.18,.49,1.76).rotation.x=.28;
  bar(g,red,1.04*k,1.13,-2.785,.42,.25,.061);
  orb(g,lemon,.93*k,.94,2.77,.25,.25,.08);
  for(let j of pair){
   cyl(g,ink,k*1.14,.5,j*1.72,.5,.43,.5,10).rotation.z=PI/2;
   cyl(g,ch,k*1.37,.5,j*1.72,.26,.04,.26,9).rotation.z=PI/2
  }
 }
 return g
}
function facade(p,w,h,c){
 box(p,c,0,h/2-1,0,w,h+2,8);
 box(p,white,0,h,0,w+.64,.46,8.65);
 bar(p,sea,0,2.48,4.05,w-.92,3.1,.1);
 for(let i=-3;i<=3;i++)box(p,white,i*(w-1)/6,2.5,4.12,.17,3.28,.22);
 for(let i=-5;i<=5;i++)box(p,i%2?white:red,w*i/11,4.5,4.89,w/11,.28,2.14).rotation.x=.18;
 for(let y=8;y<h-1;y+=4.64)for(let i=-2;i<=2;i++){
  box(p,sand,i*w/5.27,y,4.04,w*.119,3.24,.29);
  bar(p,ink,i*w/5.27,y,4.21,w*.10,2.9,.09);
  bar(p,sky,i*w/5.27,y+.48,4.27,w*.088,1.47,.08)
 }
}
function marquee(p,g,label,c){
 facade(p,19,21,clay);
 box(p,ink,0,8,6,17,4,4);
 for(let k of pair){
  bar(p,c,0,8+k*1.89,8.02,17.37,.32,.23);
  for(let i=-9;i<=9;i++)bar(p,lemon,i*.874,8+k*1.48,8.11,.26,.27,.24);
  bar(p,gold,7.8*k,15,4.25,.34,11,.42)
 }
 text(g,label,0,8,8.18,16.46,2.53,ink,lemon);
 for(let x of [-5,0,5])star(p,x,15.7,4.39,c,x?2.1:3.7)
}
function shield(p,g){
 box(p,steel,0,1,0,.29,5.64,.24);
 for(const [c,w,z] of [[ink,1,0],[white,.91,.04]]){
  const v=(x,y)=>[x*w,4.5+y*w,z];
  quad(p,c,v(-1.9,.8),v(-1.46,2.16),v(1.46,2.16),v(1.9,.8));
  quad(p,c,v(-1.9,.83),v(1.9,.83),v(1.6,-1.2),v(-1.6,-1.2));
  quad(p,c,v(-1.6,-1.18),v(1.6,-1.18),v(.02,-2.05),v(-.02,-2.05))
 }
 text(g,'US',0,5.83,.13,2.47,.73,white,ink);
 text(g,'66',0,4.31,.14,2.88,1.95,white,ink)
}
// A pair of long stencilled highway shields. In the chase camera their
// road-plane projection reads like a regular US route badge.
function stencil(p){
 const v=(x,z)=>[x,.038,z];
 const outline=[[-2.86,-4.1],[-2.13,-6],[-1,-5.59],[0,-6.32],[1,-5.59],[2.13,-6],[2.86,-4.1],[2.61,-1.8],[2.78,2.1],[2,4.54],[0,6],[-2,4.54],[-2.78,2.1],[-2.61,-1.8]];
 for(let i=0;i<outline.length;i++) {
  const [x,y]=outline[i],[u,z]=outline[(i+1)%outline.length];
  quad(p,white,v(x,y),v(u,z),v(u*.92,z*.92),v(x*.92,y*.92))
 }
 function stroke(x,y,w,h){quad(p,white,v(x,y),v(x+w,y),v(x+w,y+h),v(x,y+h))}
 for(let k of pair){
  const a=k*1.1-.85;
  for(let i=0;i<3;i++)stroke(a,-2.3+i*2.46,1.7,.82);
  stroke(a,-2,.41,5);
  stroke(a+1.29,.44,.41,2.55)
 }
 stroke(-1.62,-4.8,.33,1.86);stroke(-.71,-4.8,.33,1.86);stroke(-1.62,-3.43,1.24,.49);
 for(let i=0;i<3;i++)stroke(.31,-4.8+i*.73,1.31,.39);
 stroke(.31,-4.56,.37,.66);stroke(1.25,-4.03,.37,.65)
}
function derrick(p,x,z,h){
 const q=group(p,x,0,z),t=h/6;
 for(let i=0;i<4;i++){
  const f=group(q);f.rotation.y=PI*i/2;
  strut(f,wood,[4,-1,4],[1,h,1],.25);
  for(let j=0;j<6;j++){
   const d=4-j*.5;
   strut(f,ink,[d,t*j,d],[-d+.5,t*(j+1),d-.5],.11);
   strut(f,ink,[-d,t*j,d],[d-.5,t*(j+1),d-.5],.11);
   strut(f,steel,[-d,t*j,d],[d,t*j,d],.18)
  }
 }
 box(q,gold,0,h,0,4,.69,4);
 orb(q,red,0,h+1,0,.57)
}
function silo(p,x,z,c){
 cyl(p,white,x,7,z,3.75,18,3.75,12);
 cyl(p,c,x,17.25,z,4.1,2.5,.34,12);
 for(let y=2;y<=15;y+=3) cyl(p,steel,x,y,z,3.79,.18,3.79,12);
 for(let k of pair)strut(p,c,[x+k*.45,0,z+3.85],[x+k*.45,17,z+3.85],.083);
 for(let j=0;j<30;j++)box(p,steel,x,j*.56,z+3.86,1,.08,.12)
}
function diner(p,g,title,c){
 box(p,ch,0,2.08,0,17,5.82,8);
 box(p,ink,0,2.9,0,17.12,2,8.1);
 for(let i=-4;i<=4;i++)box(p,white,2*i,2.9,4.1,.23,2,.25);
 box(p,c,0,5.12,0,18,.54,9);
 for(let y of [1.23,5.35])bar(p,lemon,0,y,0,18.17,.15,9.2);
 text(g,title,0,6.96,1,14,3.13,c,white);
 for(let k of pair)box(p,steel,6*k,6,1,.3,3,.4);
 coupe(p,-2,.03,6,gold,-1.23)
}
function windmill(p,g,animate,x,z,h,c){
 for(let i=0;i<4;i++){
  const q=group(p,x,0,z);q.rotation.y=i*PI/2;
  const w=h/7;
  strut(q,steel,[w,-1,w],[.3,h,.3],.19);
  for(let k of pair)strut(q,steel,[k*w,0,w],[-k*.45,h*.85,.5],.1)
 }
 const vanes=group(g,x,h,z+1),r=h*.38;
 for(let i=0;i<14;i++){
  const b=group(vanes);b.rotation.z=i*TAU/14;
  strut(b,ch,[0,0,0],[0,r,0],.085);
  quad(b,i%3?white:c,[-r*.057,r*.4,.2],[-r*.16,r,.21],[r*.15,r,.1],[r*.06,r*.4,.1])
 }
 ring(vanes,steel,0,0,0,r*.78,.11,.08,20);
 orb(vanes,c,0,0,.17,r*.17);
 batch(vanes);vanes.moving=true;animate(t=>vanes.rotation.z=t*15/h)
}
function train(p,g,animate){
 for(let k of pair){
  box(p,steel,0,13,1.41*k,126,1,1.6);
  for(let i=-2;i<=2;i++){
   box(p,steel,15*k,5.2,i,1.44,15,.68);
   strut(p,steel,[k*15,8.6,i],[k*10,12.8,i],.45)
  }
 }
 const cars=group(g,0,13.5,0);
 for(let i=-2;i<=2;i++){
  box(cars,ch,i*12,2.3,0,11.65,3.4,3.7);
  box(cars,sea,i*12,1.12,0,11.73,.39,3.78);
  for(let j=-3;j<=3;j++)bar(cars,ink,i*12+j*1.58,2.65,1.91,1.23,1.55,.12);
  for(let j of pair)box(cars,ink,i*12+4.3*j,.48,0,2.4,.95,2.96)
 }
 batch(cars);cars.moving=true;animate(t=>cars.position.x=31*sin(t*.84))
}
function arch(p){
 let a;
 for(let i=0;i<=56;i++){
  const t=(i-28)*.036,point=[19*sin(t*1.5),37*(1-t*t),0];
  if(a){
   strut(p,ch,a,point,1.27);
   strut(p,white,[a[0],a[1],1],[point[0],point[1],1],.42);
   strut(p,steel,[a[0],a[1],-1],[point[0],point[1],-1],.54)
  }
  a=point
 }
}
function rockingChair(p){
 for(const k of pair){
  for(let j=-6;j<6;j++){
   const base=i=>[k*5,.083*i*i,i*1.42];
   strut(p,wood,base(j),base(j+1),.68)
  }
  strut(p,clay,[k*5,1.1,-4],[k*5,20,-6],.79);
  strut(p,wood,[k*5,1.1,4],[k*5,9.5,4],.73);
  box(p,wood,k*5,9.4,-.57,1.77,.85,11);
  box(p,sand,k*5,3.3,0,.69,.79,8)
 }
 for(let j=-3;j<=3;j++){
  box(p,wood,1.31*j,6.28,0,1.21,.66,9.04);
  box(p,sand,1.26*j,12.4,-5.16,.87,11.86,.64).rotation.x=-.1
 }
 box(p,wood,0,18.43,-5.8,11,2.5,1.27)
}
function rocketGiant(p,g){
 for(let k of pair){
  box(p,ink,k*1.21,.45,0,2.15,1.23,3.52);
  cyl(p,green,k*1.21,3.24,0,.83,5.18,1.16,8);
  strut(p,green,[k*2.27,10.5,0],[k*3.21,7.59,.03],.96);
  strut(p,jade,[k*3.21,7.59,.03],[k*2.19,7.12,2.63],.74);
  orb(p,white,2.19*k,7.12,2.84,.93)
 }
 cyl(p,green,0,8.06,0,2.19,5.07,2.64,9);
 cyl(p,ink,0,6.1,0,2.28,.7,2.31,9);
 orb(p,jade,0,12.47,0,2.36,2.67,2.29);
 orb(p,ink,0,12.6,1.37,2.13,1.55,1.12);
 orb(p,sky,-.61,13.27,2.19,.88,.32,.16);
 const jet=group(p,0,8.22,3.04);jet.rotation.z=1.31;
 cyl(jet,white,0,0,0,1.04,7,1.04,11);
 cyl(jet,red,0,5,0,1.04,3,.01,11);
 for(let k of pair)box(jet,red,k*1.12,-2.76,0,1.71,1.71,.32).rotation.z=-k*.69;
 text(g,'LAUNCH',0,2.41,3.2,7,1.89,red)
}
function blueWhale(p,g,animate){
 orb(p,0x21bade,0,-.3,0,11.8,.62,7);
 const b=0x0378cb;
 orb(p,b,-1.8,3,0,6.65,3.71,4.22);
 orb(p,b,4.31,2.53,0,5.52,1.62,2.23);
 strut(p,b,[8,2.37,0],[9.83,6.59,0],1.19);
 for(let k of pair)orb(p,b,9.81+k*1.34,6.49,0,2.07,.83,1.42).rotation.z=k*.58;
 orb(p,white,-4,3.23,3.31,1.04,1.26,.71);
 orb(p,ink,-4.31,3.39,3.94,.37,.69,.27);
 orb(p,ink,-6,2.13,2.86,2.13,1.03,.53);
 for(let i=0;i<6;i++)orb(p,white,-7.43+i*.61,1.44,3.23,.31,.43,.19);
 const spray=group(g,-1,6.72,0);
 for(let k of pair)for(let j=1;j<7;j++)orb(spray,ch,k*j*.46,j*1.6-j*j*.22,0,.23,.53,.22).rotation.z=-k*.12*j;
 batch(spray);animate(t=>spray.scale.y=.04+.96*Math.pow(sin(t*1.84),4))
}
function ferris(p,g,animate){
 const w=group(g,0,16,0);
 ring(w,red,0,0,0,12.96,.48,.03,40);
 ring(w,white,0,0,0,11.45,.26,.03,40);
 ring(w,gold,0,0,.31,5,.34,-1,28);
 for(let j=0;j<20;j++){
  const a=TAU*j/20,x=sin(a)*12.91,y=cos(a)*12.91;
  strut(w,j%2?lemon:white,[0,0,.57],[x,y,0],.147);
  const c=[sky,gold,red,jade,rose][j%5];
  cyl(w,c,x,y,0,1.45,3.34,1.45,8).rotation.x=PI/2;
  cyl(w,ink,x,y,1.72,.94,.2,.94,8).rotation.x=PI/2
 }
 cyl(w,ink,0,0,2,3.42,1,3.42,18).rotation.x=PI/2;
 star(w,0,0,2.59,lemon,2.56);
 batch(w);animate(t=>w.rotation.z=t*.38);
 for(let k of pair)for(let j of pair)
  strut(p,red,[k*8,-2,j*3],[0,16,j*1.89],.67);
 box(p,wood,0,.42,0,29,1.3,9);
 for(let x=-14;x<=14;x+=2)for(const z of [-3,3])box(p,white,x,-2.4,z,.48,6,.63);
 for(let x=-12;x<=12;x+=4)strut(p,wood,[x-2,.32,3],[x+2,-3.4,3],.17);
 for(let i=0;i<=30;i++){
  const t=i/30,x=30*t-15,y=6.5+4.2*sin(t*PI);
  strut(p,gold,[x-1,y-.2,4.56],[x,y,4.56],.11);
  bar(p,i%2?lemon:rose,x,y-.35,4.57,.27,.36,.34)
 }
 text(g,'PACIFIC PIER',0,3.6,4.73,22,3.84,0x09699f)
}
function balloons(p,g,animate){
 for(let i=0;i<8;i++){
  const h=18+i*4.95,r=i===1?7.62:5.4;
  const b=group(g,0,h,-i*16);
  const c=[jade,gold,rose,0xf44b20,0x1781ce][i%5];
  cyl(b,wood,0,-r*1.43,0,1.4,1.69,1.67,6);
  for(let k of pair)strut(b,ink,[k,-1.31*r,0],[k*1.21,-r*.9,0]);
  for(let m=0;m<9;m++){
   const y=j=>cos(j*PI/9)*r*1.1,rx=j=>.13+r*sin(j*PI/9);
   cyl(b,[c,white,c,ink,lemon,ink,c,white,c][m],0,(y(m)+y(m+1))/2,0,rx(m+1),y(m)-y(m+1),rx(m),13)
  }
  batch(b);b.moving=true;animate(t=>{
   b.position.x=(i%2?-1:1)*(.7+i*5.73)+19*sin(t*.36+i*4);
   b.position.y=h+1.45*cos(t*.8+i);b.rotation.z=.12*sin(t+i)
  })
 }
}
function shamrock(p,g){
 box(p,white,0,2,0,19,6.84,10);
 for(let k of pair){
  box(p,green,6*k,2,5.1,5.85,5,.16);
  bar(p,sky,6*k,2.7,5.27,5,3.24,.11);
  for(let i=-1;i<=1;i++)box(p,green,6*k+1.31*i,2.7,5.4,.13,3.48,.14)
 }
 box(p,white,0,5,6,10,.71,11);
 for(let k of pair){
  box(p,green,k*4,2,11,.53,5.5,.56);
  box(p,red,k*3,1,10,1.03,2,.89);
  bar(p,white,k*3,1.39,10.5,.79,.54,.23)
 }
 for(let i=0;i<4;i++){
  box(p,white,0,8+2.4*i,7,5-i,5,5-i);
  bar(p,jade,0,10.1+2.4*i,7,5.27-i,.41,5.27-i)
 }
 for(let k of pair){
  bar(p,green,1.78*k,9,9.62,.49,6.76,.27);
  bar(p,jade,k*.54,12.42,9.18,.28,8,.41)
 }
 bar(p,green,0,5.2,6,10.28,.33,11.36);
 text(g,'TOWER',0,6.65,11.64,9.3,2.47,green,lemon);
 star(p,0,18.95,7.37,red,2.6)
}
function neon(p,g,animate){
 cyl(p,green,0,6,0,.45,14,.32,9);
 bar(p,rose,0,9,0,6,11,.73);
 bar(p,ink,0,9,.42,5.63,10.48,.31);
 text(g,'MOTEL',0,10,.78,9.8,3.15,ink,jade);
 text(g,'VACANCY',0,6,.78,9.48,2.85,ink,lemon);
 star(p,0,15,.63,rose,3.78);
 star(p,0,15,.68,lemon,2.78);
 const blink=group(g,0,0,1);
 for(let k of pair)for(let j=0;j<6;j++)bar(blink,white,k*2.53,j*1.8+4.3,.021,.36,.4,.19);
 batch(blink);animate(t=>blink.visible=sin(t*7)>-.53)
}
function locomotive(p,g){
 const l=group(p);l.rotation.y=1.15;
 box(l,ink,0,1.66,0,4.7,1.04,16);
 box(l,red,0,2.16,0,4.8,.24,16);
 cyl(l,ink,0,4,1.66,1.94,11.17,1.94,14).rotation.x=PI/2;
 for(let i of [-3,0,3,6.9])cyl(l,steel,0,4,i,2,.26,2,15).rotation.x=PI/2;
 box(l,ink,0,4.19,-5,4.67,5.73,4);
 box(l,sea,0,5.77,-5,4.75,1.78,3.08);
 box(l,red,0,7.19,-5,5.4,.5,4.8);
 cyl(l,steel,0,6.71,4,.73,2,1,8);
 orb(l,lemon,0,4.1,7.31,.81,.8,.19);
 for(let k of pair){
  for(let j=0;j<5;j++){
   cyl(l,ink,k*2.24,1.21,4.53-j*2.49,1.21,.42,1.21,12).rotation.z=PI/2;
   cyl(l,red,k*2.51,1.21,4.53-j*2.49,.87,.23,.87,11).rotation.z=PI/2
  }
  box(l,ch,k*2.69,1.25,-.41,.18,.32,11)
 }
 text(g,'KINGMAN',0,2.08,8.42,12,2.5,ink,gold)
}
// Tie the pass to the distance to the viewpoint, so even a fast
// approaching kart sees the aircraft bank across the windscreen.
function flypast(site,s,banner,c){
 site(s,0,(p,g,animate)=>{
  const pass=group(g),plane=group(pass),rotor=group(pass,-6.05,0,0);
  orb(plane,c,0,0,0,6.17,1.28,1.19);
  orb(plane,ink,-1.53,1.03,0,1.71,.86,1);
  box(plane,white,4.8,.18,0,2.37,.17,5.96);
  box(plane,c,4.95,1.04,0,1.77,2.06,.22).rotation.z=.37;
  for(let k of pair){
   box(plane,c,-1.45,k*1.67,0,2.55,.28,15.5);
   box(plane,white,-1.45,k*1.67,0,2.59,.32,14.31);
   box(plane,c,-1.45,k*1.67,0,2.62,.35,12.17);
   box(plane,white,-1.8,0,k*5.46,.27,3.5,.27);
   box(plane,white,-.98,0,k*5.46,.27,3.5,.27);
   strut(plane,ink,[-2.42,-.55,0],[-2.84,-2.34,k*1.22]);
   cyl(plane,ink,-2.84,-2.37,k*1.23,.56,.4,.56,8).rotation.x=PI/2;
   strut(plane,white,[5.36,.16,0],[12,k*2.41,0],.13)
  }
  box(rotor,ink,0,0,0,.29,5,.31);
  orb(rotor,white,0,0,0,.73,.52,.52);
  batch(rotor);batch(plane);pass.moving=true;
  text(pass,banner,24,0,0,24,5,white,ink);
  animate((t,q)=>{
   rotor.rotation.x=48*t;
   pass.position.set((s-q.s-113)*.54-12,20+1.4*sin(t*2),0);
   pass.rotation.x=.5+.33*cos(t*1.4);
   pass.rotation.z=.065*cos(t)
  })
 })
}
// The St Louis crossing compresses the Chain of Rocks spans. The two water
// intakes are very different buildings, a limestone turret and a tiled villa.
function intake(p,x,z,turret){
 const g=group(p,x,-3.46,z),stone=0xe5c494;
 g.rotation.y=.48;
 cyl(g,0x916048,0,2,0,6,7,4.8,12);
 cyl(g,steel,0,5.4,0,5.8,.7,5.8,14);
 if(turret){
  cyl(g,stone,0,10,0,4.52,9,4.47,14);
  for(let i=0;i<14;i++){
   const f=group(g);f.rotation.y=i*TAU/14;
   box(f,ink,0,10.32,4.43,1,4.14,.27);
   box(f,white,0,10,4.64,.15,3.7,.1);
   box(f,ch,0,12.57,4.48,1.59,.41,.44);
   box(f,white,0,8.12,4.48,1.49,.29,.6)
  }
  cyl(g,green,0,17.68,0,5.05,7.1,.35,14);
  orb(g,gold,0,21.28,0,.43)
 }else{
  box(g,stone,0,10,0,8.7,10,8.7);
  for(let i=0;i<4;i++){
   const w=group(g);w.rotation.y=i*PI/2;
   for(let j=-1;j<=1;j++){
    const x=j*2.47;
    box(w,ink,x,10.41,4.37,1.48,5,.21);
    box(w,sky,x,11.88,4.49,.88,1.57,.07);
    box(w,ch,x,8.01,4.48,1.92,.4,.45)
   }
   box(w,white,0,14.81,4.33,9.18,.65,.57)
  }
  cyl(g,clay,0,16.51,0,7.46,3.71,1.26,4).rotation.y=PI/4;
  box(g,white,0,18.98,0,2.12,1.72,2.12);
  cyl(g,clay,0,20.57,0,2.18,2.07,.04,4).rotation.y=PI/4
 }
}
function mississippi(root,s){
 const base=along(root,s),p=group(base);
 base.rotation.x=base.rotation.z=0;
 box(p,0x327586,0,-4.5,0,440,1.26,171,0,-1.42);
 // Water streaks and masonry along the banks.
 for(let j=-10;j<=10;j++){
  for(let i=-3;i<=3;i++){
   const x=j*19+sin(i*6+j*2.4)*7,z=i*17+cos(j*7.6+i*2)*7;
   bar(p,(i+j)%2?0x529297:0x879e91,x,-3.79,z,2+8*Math.abs(cos(j+i)),.07,.47)
  }
 }
 for(let k of pair){
  box(p,0x8c785b,0,-2.55,k*69,366,4.6,12);
  box(p,0x638340,0,-.59,k*97,366,.57,43)
 }
 intake(p,-46,-29,true);
 intake(p,-28,12,false);
 const truss=group(root),rail=0x44776b,light=0x7ab2a4;
 for(let i=0;i<16;i++){
  const z=-60+7.5*i;
  const a=frame(s+z),b=frame(s+z+7.5);
  const h=t=>10.28+2.32*Math.sin(PI*(t%8)/8),A=h(i),B=h(i+1);
  for(let k of pair){
   const x=k*8.39;
   const u=a.at(x,.39).toArray(),v=a.at(x,A).toArray(),w=b.at(x,B).toArray(),l=b.at(x,.39).toArray();
   strut(truss,rail,u,l,.27);
   strut(truss,rail,u,v,.18);
   strut(truss,light,i%2?u:v,i%2?w:l,.203);
   strut(truss,rail,v,w,.34);
   if(i%2===0){
    strut(truss,rail,v,a.at(-x,A).toArray(),.25);
    strut(truss,light,v,frame(s+z+15).at(-x,h(i+2)).toArray(),.13)
   }
   if(i%8===0){
    strut(truss,light,a.at(x,A-3.4).toArray(),a.at(x*.59,A).toArray(),.22);
    strut(truss,rail,a.at(x,-5.4).toArray(),v,.4)
   }
   if(i===15)strut(truss,rail,w,l,.37)
  }
 }
 // Three portals span the road, leaving full clearance for all camera views.
 for(let d of [-60,0,60]){
  const portal=along(root,s+d),g=group(portal);
  box(g,rail,0,10.28,0,17.1,.5,.7);
  for(let k of pair)strut(g,light,[k*8.35,6.85,0],[k*5.13,10.28,0],.31);
  if(d===-60)text(portal,'CHAIN OF ROCKS',0,10.27,.45,13.8,2.44,0x115749);
  batch(g).range=420
 }
 batch(truss).range=440;
 batch(p).range=505
}

// The red half-car and the big record are signatures of Joplin's Mural
// Park. The sunburst, skyline and ribbon of road are our own tile design.
function muralPark(p,g){
 box(p,clay,0,5,0,22,15,2);
 bar(p,ink,0,6.04,1.07,20.63,11.4,.23);
 bar(p,0xffc051,0,6,1.21,19.91,10.77,.12);
 for(let i=0;i<13;i++){
  const a=PI*i/13,b=a+PI/26;
  const point=t=>[6*cos(t),5+6*sin(t),1.29];
  quad(p,0xff8641,[0,5,1.29],point(a),point(b),[0,5,1.29])
 }
 cyl(p,white,0,5,1.35,2.77,.11,2.77,24,-1).rotation.x=PI/2;
 for(let i=-8;i<=8;i++){
  const h=2.28+Math.abs(i)*.17+1.55*sin(i*4);
  bar(p,i%3?0x914634:0x903944,i*1.13,4+h*.5,1.5,1.14,h,.05)
 }
 bar(p,0x47887e,0,2.54,1.59,19.7,3.65,.1);
 quad(p,ink,[-.73,4.44,1.73],[.73,4.44,1.73],[6.81,.75,1.73],[-6.81,.75,1.73]);
 for(let i=0;i<3;i++)bar(p,white,0,4.07-i*1.27,1.85,.25+i*.15,.63,.05);
 cyl(p,ink,6.77,8.93,1.72,3,.28,3,24).rotation.x=PI/2;
 cyl(p,rose,6.77,8.93,1.89,1.16,.08,1.16,16).rotation.x=PI/2;
 cyl(p,white,6.77,8.93,1.98,.23,.14,.23,12).rotation.x=PI/2;
 text(g,'JOPLIN',-3.16,9.62,1.79,11.66,2.85,0xb62d2b);
 coupe(p,-1,.1,2.01,red,1.71).scale.setScalar(1.77);
 box(p,ch,0,-.16,1.9,23,.43,8);
}
function serviceStation(p,g){
 box(p,white,0,3,0,15,7,8);
 box(p,0xc72d24,0,6.25,.08,15.66,.77,8.73);
 bar(p,0xb91e21,0,1.03,.1,15.16,1.76,8.14);
 for(let k of pair){
  box(p,ink,k*4.25,3.32,4.19,5.04,3.01,.31);
  for(let i=-1;i<=1;i++)box(p,0x6897ad,k*4.25+i*1.58,3.37,4.37,1.43,2.68,.19);
  box(p,white,k*4.36,3,10,.54,6,.54);
  box(p,0xc6212b,k*4.36,1.06,10,.66,2.21,.66);
  cyl(p,0xbe2321,k*2.86,1.56,9.31,.82,3.21,.7,12);
  orb(p,white,k*2.86,3.72,9.31,.71);
  bar(p,white,k*2.86,2.19,10.09,1.15,.92,.16);
  bar(p,ink,k*2.86,2.36,10.21,.79,.46,.09);
 }
 box(p,ink,0,2.21,4.1,2.5,4.7,.31);
 box(p,0xfdcc64,0,2.55,4.28,1.78,2.55,.22);
 box(p,white,0,5.87,7.86,10.64,.47,8);
 box(p,red,0,6.32,7.86,10.74,.54,8.2);
 text(g,'GALENA',0,7.28,11.97,10.5,2.54,red);
}
function blueDome(p,g){
 const blue=0x046ad4;
 // Curved service station entrance beneath the tiled cupola.
 for(let k of pair){
  box(p,white,k*6.75,2.91,-1,10.21,7,8.44);
  box(p,0x0e707c,k*7.49,3.01,3.32,7.88,3.12,.28);
  for(let i=-2;i<=2;i++)box(p,white,k*7.49+1.41*i,3.09,3.53,.18,3.33,.18);
  box(p,blue,k*6.75,6.27,-1,10.38,.24,8.82)
 }
 cyl(p,white,0,3.6,2,5.43,8.5,5.43,20);
 cyl(p,sea,0,3.2,2,5.49,3.6,5.49,20);
 for(let i=-5;i<=5;i++){
  const f=group(p,0,0,2);f.rotation.y=i*.314;
  box(f,white,0,3,5.47,.32,4.09,.27);
  box(f,blue,0,7.5,5.46,.77,.82,.24)
 }
 box(p,ink,0,2.52,7.38,2.72,5.11,.31);
 for(let k of pair)bar(p,sky,k*.59,2.74,7.61,.99,3.43,.14);
 cyl(p,white,0,8.03,2,5.63,.44,5.63,20);
 for(let j=0;j<9;j++){
  const a=PI*j/18,b=PI*(j+1)/18;
  cyl(p,[0x03498b,0x1057a6,blue][j%3],0,8.26+2.72*(sin(a)+sin(b)),2,5.44*cos(a),5.44*(sin(b)-sin(a)),5.44*cos(b),20)
 }
 orb(p,white,0,13.85,2,.37);
 text(g,'BLUE DOME',0,6.18,7.62,9,1.99,0x053f68);
}
function milkBottle(p,g){
 // A wedge-shaped brick shop at the split in Oklahoma City's street grid.
 const top=[[-7,5.6,5],[7,5.6,5],[0,5.6,-8]];
 for(let i=0;i<3;i++){
  const a=top[i],b=top[(i+1)%3];
  quad(p,0x974331,a,b,[b[0],-.52,b[2]],[a[0],-.52,a[2]]).gloss=.04;
  strut(p,ch,a,b,.24)
 }
 quad(p,ink,...top,top[0]);
 for(let i=-2;i<=2;i++){
  box(p,white,i*2.55,2.16,5.18,2.37,3.26,.33);
  bar(p,0x243951,i*2.55,2.23,5.36,1.95,2.93,.14);
  bar(p,0x729cb5,i*2.55,2.91,5.45,1.76,1.38,.08)
 }
 for(let k of pair){
  strut(p,steel,[k*2.77,5.6,1],[k*2.23,7.37,1],.18);
  strut(p,steel,[k*2.77,5.6,1],[-k*2.23,7.37,1],.11)
 }
 cyl(p,white,0,10.31,1,2.6,6.1,2.6,20);
 cyl(p,white,0,14.66,1,2.6,2.62,1.26,20);
 cyl(p,white,0,16.95,1,1.26,2.12,1.26,17);
 cyl(p,red,0,18.13,1,1.49,.52,1.49,18);
 text(g,'MILK',0,10.51,3.72,4.31,2.05,0x146ca8);
 text(g,'GROCERY',0,4.73,5.43,9.44,1.94,0x243951)
}
function casaDelDesierto(p,g){
 const brick=0xa04d39,bone=0xffddb0;
 box(p,brick,0,5,0,38,12,9);
 for(let k of pair){
  box(p,0xb44526,0,12,k*2.74,39,.63,6).rotation.x=k*.35;
  for(const x of [k*5,k*18]){
   box(p,brick,x,6.3,3.7,4.3,14.2,5.29);
   box(p,bone,x,13.58,3.71,4.86,.47,5.76);
   box(p,0x263044,x,10.82,6.4,2.65,3.52,.19);
   for(let j of pair)box(p,bone,x+j*1.7,7.57,6.49,.44,12,.27);
   if(Math.abs(x)>10)cyl(p,0xbd4022,x,15.34,3.74,3.78,3.42,.19,4).rotation.y=PI/4;
   else{
    orb(p,0xeabc62,x,13.9,3.74,2.4,2.91,2.4);
    orb(p,white,x,16.91,3.74,.36)
   }
  }
 }
 for(let i=-4;i<=4;i++){
  const x=i*3.49;
  box(p,0x472b31,x,2.66,6.33,3.52,6.46,.26);
  box(p,bone,x,7.44,6.37,3.54,.44,.46);
  box(p,0x63929e,x,8.98,4.59,1.79,2.2,.22);
  box(p,bone,x+1.73,2.11,6.73,.48,5,.53);
  const arc=j=>[x+1.73*cos(PI*j/9),4.5+1.87*sin(PI*j/9),6.76];
  for(let j=1;j<=9;j++){
   const a=arc(j-1),b=arc(j);
   quad(p,bone,a,b,[b[0],7.32,b[2]],[a[0],7.32,a[2]]);
   strut(p,bone,a,b,.21)
  }
 }
 box(p,bone,-15.71,2.11,6.73,.48,5,.53);
 text(g,'BARSTOW',0,8.64,7.21,9.6,2,brick);
 box(p,bone,0,.072,6.79,41,.37,6);
}

function route66(site,stops){
 const station=i=>stops[i].s;
 const stop=(i,side,scene,yaw=-Math.sign(side)*.42,d=48)=>site(station(i)+d,side,scene,yaw);
 // Vintage shields alternate with each town's larger green highway board.
 for(let i=1;i<24;i++)stop(i,11.86,shield,-.37,-69);
 for(let i=0;i<23;i++)for(const k of pair)stop(i,3.65*k,stencil,0,48);
 for(const [i,label,c] of [[2,'ILLINOIS',red],[10,'ROAD TRIP',sky],[16,'WESTBOUND',gold],[22,'PACIFIC',rose]]){
  flypast(site,(station(i)+station(i-1))/2,label,c)
 }
 stop(0,-22,(p,g)=>marquee(p,g,'CHICAGO',red),.43,28);
 stop(0,0,train,0,65);
 stop(0,22,(p)=>{
  for(let [x,z,h] of [[-4,3,54],[2,3,60],[6,-3,73],[0,-3,73],[-5,-3,63]]){
   box(p,ink,x,h/2-2,z,6,h+4,6);
   for(let j=4;j<h;j+=2.7)bar(p,0x43809f,x,j,z,6.03,1.02,6.03);
   if(h===73)cyl(p,white,x,82,z,.55,19,.18,7)
  }
 },-.37,59);
 stop(1,16.8,rocketGiant);
 stop(1,-21,(p,g)=>diner(p,g,'MILKSHAKES',red),.54,25);
 stop(2,-22,(p,g)=>{
  facade(p,20,14,clay);
  text(g,'ROUTE 66',0,9.15,4.43,15.87,6.47,ink,white);
  coupe(p,-2,0,6.67,red,1.83)
 });
 stop(3,23,(p)=>{
  box(p,sand,0,4,0,20,13,11);
  for(let j=-4;j<=4;j++)cyl(p,white,j*2.14,6,6.53,.66,12,.62,9);
  for(let j=0;j<3;j++)box(p,white,0,11.59+j,0,23-j*1.8,.8,16-j);
  cyl(p,white,0,17,0,6.24,8,6.1,15);
  for(let j=0;j<14;j++)cyl(p,ch,6.03*sin(j*TAU/14),17,6.03*cos(j*TAU/14),.37,8,.37,7);
  orb(p,steel,0,21,0,6.9,8.7,6.9);
  cyl(p,white,0,30,0,1.6,4,1.4,8);orb(p,gold,0,32,0,1.62)
 });
 stop(4,-36,arch,.23,87);
 stop(5,-20,rockingChair,.91);
 stop(6,22,muralPark,-.55,24);
 stop(6,-16,neon);
 stop(7,-22,serviceStation,.41,7);
 stop(7,16,(p,g)=>{
  derrick(p,0,0,25);coupe(p,1,0,6,clay,-1,true);
  text(g,'GALENA MINE',0,8.67,4.26,13,2.74,wood)
 });
 stop(8,22,blueWhale,-.31);
 stop(9,23,blueDome,-.45,18);
 stop(9,-18,(p,g)=>{
  derrick(p,0,0,30);
  text(g,'OIL TOWN',0,10,4,11.42,3.1,ink,lemon)
 });
 stop(10,-18,milkBottle,.43,32);
 stop(10,22,(p,g)=>{
  for(let x of [-8,0,8])silo(p,x,0,red);
  text(g,'OKLAHOMA',0,10,4.46,20,3.33,red)
 },-.12);
 stop(11,-23,shamrock,.29);
 // Ten painted, nose-down cars slant in the same direction.
 for(let j=0;j<10;j++)stop(12,14+j*.79,p=>{
  const t=coupe(p,0,1.86,0,[red,rose,gold,sky,jade][j%5],1.07);
  t.rotation.x=.99;t.scale.setScalar(1.66);
  for(let k of pair)star(t,k*.57,1.13,-2.83,lemon,.52)
 },0,15+j*6.4);
 stop(13,-16.5,neon,.35,17);
 stop(13,-23,(p,g)=>diner(p,g,'BLUE SKY',sea));
 stop(14,0,balloons,0,26);
 stop(15,22,(p,g)=>{
  facade(p,20,8,sand);
  for(let i=-4;i<=4;i++)strut(p,wood,[i*2.13,7.1,4],[i*2.13,7.1,5.64],.18);
  text(g,'TRADING POST',0,5.94,5,19,2.14,clay,white)
 });
 for(let i=0;i<5;i++)stop(16,i%2?21:-21,p=>{
  cyl(p,white,0,6,0,5.9,14,.17,15);
  for(let j=0;j<4;j++)cyl(p,j%2?ink:red,0,3+j*1.64,0,4.42-j*.67,.59,4.22-j*.67,15);
  box(p,wood,0,1.69,4.12,2.26,3.75,2.03);
  for(let k of pair)strut(p,wood,[-k,11.1,0],[k,14.4,0]);
  coupe(p,5,0,7.5,i%2?red:jade,.54)
 },i%2?-.49:.49,10+i*15.3);
 stop(17,21,(p,g)=>{
  facade(p,19,10,clay);
  text(g,'THE CORNER',0,7.29,4.29,16,3.75,0x623331,white);
  coupe(p,-1,.03,7.94,red,-1.33,true).scale.setScalar(1.57)
 });
 stop(18,-19,p=>{
  cyl(p,white,0,4.2,0,8.25,11,8.25,18);
  orb(p,ch,0,10,0,8.42,8.4,8.42);
  cyl(p,ink,0,9.68,0,8.49,.65,8.49,18);
  strut(p,ink,[0,11,2],[0,19,12.4],1.19);
  strut(p,sea,[0,18,11],[0,19,12.43],1.53)
 },.24);
 stop(19,18,locomotive);
 stop(20,-17,(p,g)=>{
  for(let k of pair)for(let l of pair){
   strut(p,red,[4*k,-1,4*l],[k*2.75,10,l*2.75],.29);
   strut(p,steel,[4*k,0,4*l],[-k*2.75,10,l*2.75],.14)
  }
  cyl(p,ch,0,12,0,5.4,7,5.4,14);
  cyl(p,red,0,16.91,0,6,3,.11,14);
  text(g,'NEEDLES',0,11.69,5.48,11.8,3.4,red)
 });
 stop(21,31,casaDelDesierto,-.62,24);
 stop(22,-22,(p,g)=>marquee(p,g,'HOLLYWOOD',gold));
 for(let i=0;i<8;i++)for(let k of pair)stop(22,14*k,p=>palm(p,0,0,10+i%3*2),0,-52+i*17.7);
 stop(23,25,ferris,-.19,-33);
 stop(23,-19,(p,g)=>{
  for(let k of pair)box(p,wood,k*6,1.74,0,.55,7.4,.43);
  text(g,'END OF TRAIL',0,6.48,0,16.2,4.27,0x0363a3);
  for(let k of pair)palm(p,k*5,-5,14+k*2)
 },.32,-55)
}

// Align the gate and the two pump islands with the actual racing surface.
// The turn-in bends with the road before it reaches the flat forecourt.
function approach(root,stop){
 const paint=group(root);
 for(let i=0;i<10;i++){
  const d=137-i*11;
  const z=stop.s-d,x=-14+8.3*Math.max(0,d-85)/60;
  const arrow=along(paint,z,x,.135);
  if(d>85)arrow.rotateY(.145);
  for(const k of pair){
   const w=1.31*k;
   quad(arrow,0x102f38,[0,0,-2.9],[w*1.24,0,0],[w*1.24,0,2.67],[0,0,-.08]);
   quad(arrow,i<5?gold:jade,[0,.027,-2.56],[w,.027,-.15],[w,.027,1.94],[0,.027,-.42])
  }
 }
 batch(paint).range=280
}
function roadhouse(p,g,animate,stop,i){
 const colour=[red,green,0x0c62a4,0xd03f1a,0x057784,0xb33436][i%6];
 const trim=i%2?lemon:white;
 const lane=group(p,-14,0,0);
 // Separate rows keep a clear six-metre corridor between bowsers.
 for(let side of pair){
  const x=4*side;
  box(lane,ch,x,.12,0,1.85,.32,31.3);
  box(lane,ink,x,.28,0,1.67,.095,31.1);
  for(const z of [-11,0,11]){
   box(lane,white,x,4,z,.57,8,.68);
   box(lane,colour,x,1.98,z,.61,3.96,.76);
   strut(lane,ch,[x,6.43,z],[x-side*2.53,7.92,z],.15);
   for(let k of pair){
    const u=z+k*2.09;
    box(lane,colour,x,1,u,1.21,1.5,1.38);
    box(lane,white,x,2.32,u,1.29,1.4,1.38);
    bar(lane,ink,x-side*.657,2.27,u,.047,.89,1.08);
    bar(lane,jade,x-side*.695,2.49,u,.04,.25,.84);
    bar(lane,gold,x-side*.695,2.15,u-.32,.04,.11,.17);
    box(lane,trim,x,2.98,u,1.45,.31,1.55);
    bar(lane,colour,x,2.33,u+.7,.99,.97,.09);
    // White petrol-pump pictogram on the faces towards the entry.
    bar(lane,white,x-.09,2.34,u+.76,.44,.61,.048);
    bar(lane,colour,x-.09,2.43,u+.79,.28,.18,.042);
    bar(lane,white,x+.22,2.23,u+.78,.21,.09,.04);
    bar(lane,white,x+.31,2.32,u+.78,.078,.26,.04);
    const hose=[[x,2.79,u+.88*k],[x-.59*side,2.43,u+1.15*k],[x-.83*side,.75,u+.97*k],
     [x-.95*side,.57,u+.54*k],[x-.88*side,1.91,u+.36*k]];
    for(let j=1;j<hose.length;j++)strut(lane,ink,hose[j-1],hose[j],.064);
    box(lane,green,x-.85*side,1.85,u+.36*k,.21,.48,.23)
   }
  }
  for(let k of pair){
   const z=15*k;
   cyl(lane,gold,x,.99,z,.19,1.6,.19,8);
   for(const y of [.89,1.39])cyl(lane,ink,x,y,z,.2,.23,.2,8)
  }
  bar(lane,white,2.38*side,.09,0,.16,.03,35.6);
  // Overhead tube lighting and a continuous, visible exit corridor.
  bar(lane,white,side*2.1,7.83,0,.36,.12,28.4);
  for(let j=0;j<7;j++)bar(lane,lemon,2.04*side,.09,12-4*j,.38,.03,.94)
 }
 box(lane,white,0,8.18,0,12.8,.62,32.2);
 box(lane,colour,0,8.99,0,12.94,1.19,32.36);
 bar(lane,trim,0,9.58,0,13,.21,32.43);
 text(g,'FUEL',-14,8.8,16.34,7.4,2.69,green,white);
 for(const k of pair){
  const x=4.98*k;
  for(const d of pair)bar(lane,lemon,x+d*.42,8.71,16.28,1.16,.44,.18).rotation.z=.67*d;
  bar(lane,lemon,x,9.21,16.28,.38,.69,.18)
 }
 // Use a tall pump glyph for the first-time player well before the split.
 const marker=group(p,-22.4,0,26);
 box(marker,steel,0,3,0,.5,9,.5);
 box(marker,ink,0,7.34,0,5.8,6,.4);
 bar(marker,jade,0,7.34,.24,5.4,5.6,.15);
 bar(marker,green,0,7.34,.36,5.1,5.28,.14);
 bar(marker,white,-.49,7.3,.51,2.11,3.74,.25);
 bar(marker,green,-.5,8.18,.67,1.5,1.22,.19);
 bar(marker,white,-.49,5.55,.52,2.9,.58,.27);
 strut(marker,white,[.35,7,.53],[1.24,6.39,.53],.19);
 strut(marker,white,[1.24,6.39,.53],[1.69,6.86,.53],.19);
 strut(marker,white,[1.69,6.86,.53],[1.69,8.15,.53],.19);
 strut(marker,white,[1.69,8.15,.53],[1.04,8.88,.53],.19);
 text(g,i===14?'LAST FUEL':'PIT LANE',-22.4,3.28,26.35,7.66,2.28,i===14?red:green);
 // Tin verandah, diner and an outback supply tank or touring caravan.
 const porch=group(p,-5,0,0);
 box(porch,sand,-25,-.13,0,19.48,.27,23);
 box(porch,i%2?white:sand,-26,2.5,0,9,6,19);
 box(porch,sea,-21.39,2.72,0,.34,2.84,17.55);
 for(let j=-4;j<=4;j++)box(porch,colour,-21.16,2.71,j*2.12,.31,3,.17);
 box(porch,colour,-19.53,4.68,0,4.8,.41,20.71).rotation.z=-.16;
 for(let k of pair){
  box(porch,colour,-17.4,2,k*9,.31,4.62,.32);
  box(porch,colour,-26,6,k*5,10,.52,10.6).rotation.x=k*.15;
  box(porch,wood,-19,1.15,k*4.6,2.4,.21,1.27);
  cyl(porch,steel,-19,.55,k*4.6,.16,1.19,.17,6)
 }
 text(g,stop.name,-30.64,6.54,9.84,16.74,3.39,colour,trim).rotation.y=.42;
 text(g,stop.name==='Yalata'?'SELF SERVE':i%2?'CAFE':'DINER',-23.5,5.76,0,11.93,2.49,colour).rotation.y=PI/2;
 coupe(porch,-23.4,.03,-16,i%2?red:gold,1.28,true);
 if(i%2){
  cyl(porch,ch,-25,2,18,4,5,4,11);
  for(let j=0;j<4;j++)cyl(porch,steel,-25,j+1,18,4.06,.125,4.06,11);
  cyl(porch,colour,-25,5,18,4.21,1,.42,11)
 }else{
  box(porch,ch,-27,2.1,18,5,4.2,11);
  box(porch,ink,-27,2.57,18,5.03,1.34,10.5);
  box(porch,colour,-27,1.14,18,5.2,.57,11.07)
 }
}
function kangaroo(p){
 const q=group(p);q.rotation.y=.12;
 const fur=0xc77545,cream=0xffdc91;
 box(q,wood,0,-.08,0,8,1.3,6);
 orb(q,fur,.7,5.4,0,2.56,4.7,2.21).rotation.z=.27;
 orb(q,cream,-.6,5.66,1.14,1.71,3.24,1.1).rotation.z=.24;
 strut(q,fur,[1.65,3.91,-.44],[4.02,1.16,0],1.13);
 strut(q,fur,[4.02,1.16,0],[7.72,.17,.59],.59);
 for(let k of pair){
  orb(q,fur,-.15,3,k*1.47,2.25,2.71,1.09).rotation.z=-.58;
  orb(q,fur,-1.19,.88,k*1.57,2.64,.55,1.13);
  strut(q,fur,[-.57,7.65,k*1.43],[-2.14,6.17,k*1.79],.61);
  strut(q,fur,[-2.14,6.17,k*1.79],[-3.54,7,k*1.25],.42)
 }
 orb(q,fur,-1.65,10,0,1.96,2.1,1.54);
 orb(q,cream,-3.05,9.81,.91,1.55,.97,1.4);
 orb(q,ink,-4.2,10,1.35,.66,.48,.76);
 orb(q,white,-2.13,10.58,1.33,.64,.78,.34);
 orb(q,ink,-2.39,10.63,1.55,.31,.5,.21);
 for(let k of pair){
  orb(q,fur,-1.35+k,13,.1,.62,2.18,.5).rotation.z=-k*.29;
  orb(q,cream,-1.35+k,13,.54,.34,1.46,.22).rotation.z=-k*.29
 }
 // The Border Village statue holds an oversized jar of yeast spread.
 cyl(q,0x462b21,-3.68,7.71,.34,1.28,2.88,1.24,14);
 cyl(q,gold,-3.68,7.64,.34,1.31,1.88,1.28,14);
 cyl(q,lemon,-3.68,9.19,.34,1.23,.54,1.23,14);
 box(q,red,-3.68,7.66,1.65,1.03,1.03,.05).rotation.z=PI/4
}
function camel(p,x,z,c){
 const q=group(p,x,0,z);q.rotation.y=.38;
 for(let k of pair)for(let i of pair){
  strut(q,c,[1.79*k,3,.59*i],[k*2.24,-.22,i*.88],.23);
  orb(q,ink,k*2.26,.05,i*.89,.52,.18,.34)
 }
 orb(q,c,0,3.08,0,2.84,1.29,1.1);
 orb(q,c,.22,4,0,1.57,1.21,.72);
 strut(q,c,[-1.93,3.1,0],[-3.46,3.86,.24],.57);
 strut(q,c,[-3.46,3.86,.24],[-3.99,6.56,.51],.44);
 orb(q,c,-4.19,6.69,.55,1,.72,.64);
 orb(q,sand,-4.99,6.54,.49,.63,.45,.55);
 orb(q,ink,-4.39,6.87,1.1,.15)
}
function roadTrain(p,g){
 const q=group(p);q.rotation.y=.16;
 box(q,red,0,2,0,4.36,4.3,4);
 box(q,ink,0,3.51,1.81,4.41,1.53,.64);
 box(q,red,0,1.74,3.46,2.87,2.61,3.8);
 box(q,ch,0,1.64,5.53,2.59,2.44,.39);
 box(q,ink,0,1.61,5.8,2.13,2,.24);
 for(let x=-3;x<=3;x++)bar(q,white,.30*x,1.68,5.94,.081,2,.09);
 for(let k of pair){
  box(q,ch,k*1.78,1.79,4.82,1.02,1.05,1.41);
  bar(q,lemon,k*1.78,1.84,5.6,.72,.41,.21);
  cyl(q,ch,1.93*k,4,-2.41,.29,6,.29,8);
  cyl(q,ink,k*1.89,.84,3.84,.91,.85,.91,9).rotation.z=PI/2;
  strut(q,steel,[1.9*k,2.41,6.21],[1.9*k,.63,6.21],.15)
 }
 box(q,steel,0,1.02,6.23,4.81,.48,.3);
 for(let i=0;i<3;i++){
  const d=-10-i*15;
  box(q,steel,0,1.33,d,4.59,.72,15);
  box(q,white,0,3.21,d,4.4,3.55,13.89);
  box(q,red,0,3.21,d,4.56,.57,13.91);
  for(let k of pair)for(let j of [-5,-3,5])
   cyl(q,ink,k*1.91,.76,d+j,.87,.76,.87,9).rotation.z=PI/2
 }
 text(g,'ROAD TRAIN',1.05,1.29,6.65,5.79,1.23,gold,ink).rotation.y=.16
}
function raptors(p,g,animate){
 for(let j=0;j<4;j++){
  const v=group(g,0,0,0);
  orb(v,wood,0,0,0,.43,.4,1.01);
  orb(v,sand,0,.18,.81,.29);
  for(let k of pair){
   quad(v,ink,[k*.14,0,.58],[k*2,.23,1],[k*4.22,.58,-.07],[k*.23,0,-.57]);
   quad(v,wood,[k*.14,0,-.43],[k*.51,0,-1.74],[k*.1,0,-1.81],[0,0,-.57])
  }
  batch(v);v.moving=true;animate(t=>{
   const a=t*(.37+j*.14)+j*4.71;
   v.position.set(25*cos(a),13+j*2.7+sin(2*a),19*sin(a)-j*13);
   v.rotation.set(.1*sin(a),-a,.53+.18*sin(a*.77),'YXZ')
  })
 }
}
function whale(s){return (p,g,animate)=>{
 const b=group(g,0,-2.7,0);
 orb(b,ink,0,0,0,7.1,2.4,2.21);
 orb(b,ch,-1.15,-1,1.54,5.09,1.51,1.19);
 orb(b,ink,6.23,0,0,3.75,1.14,1.35);
 orb(b,0x374a63,-1.56,-1,2.49,1.09,3.92,.34).rotation.z=-.73;
 for(let k of pair)orb(b,ink,9,-.14,k*1.54,1.74,.44,2.23).rotation.y=-k*.57;
 orb(b,white,-5,.4,1.57,.21);
 batch(b);
 const spray=group(g);
 for(let j=0;j<16;j++){
  const t=j*.64;
  orb(spray,j%2?sky:ch,3.1*sin(t),.97+j*.23,1.53*cos(t),.54,.8,.56)
 }
 batch(spray);
 b.moving=spray.moving=true;
 // Stagger the breaches so even a fast pass sees one rise and fall.
 animate((t,q)=>{
  const phase=Math.min(PI,Math.max(0,(q.s-s+95)*PI/73));
  const a=Math.pow(sin(phase),.8);
  b.position.y=-4.52+6.82*a+.17*sin(t*2.8);b.rotation.z=-.83*a;
  spray.position.y=-6.48+3.39*a;spray.scale.y=1.21-.37*a+.11*sin(t*5)
 })
}}
function tower(p,g,animate){
 const pod=group(g,0,10,0);pod.rotation.z=.57;
 cyl(pod,ch,0,0,0,2.11,8,2.11,14);
 cyl(pod,white,0,4.59,0,2.11,1.2,1.16,14);
 for(let j=0;j<4;j++){
  cyl(pod,steel,0,-3+j*2,0,2.21,.32,2.21,14);
  const a=group(pod,0,3.42,0);a.rotation.y=j*PI/2;
  strut(a,steel,[0,0,0],[10,0,0],.13);
  for(let i=0;i<4;i++)box(a,0x26497e,4+i*2.25,0,0,2.14,.24,3.35);
  box(a,ch,7.27,.14,0,8.82,.091,.17)
 }
 strut(p,steel,[0,0,0],[0,10,0],.62);
 batch(pod);
 animate(t=>pod.rotation.y=t*.34);
 text(g,'SKYLAB',0,4,4,12,3.77,ink,lemon)
}
function telegraph(p,g){
 for(let i=-2;i<=2;i++)box(p,clay,i*4.67,2,0,1.76,7+cos(i*2),1.34);
 box(p,sand,0,4.76,0,18.34,2,1.56);
 for(let k of pair){
  box(p,clay,k*9.28,2,-3,1.24,7,6.96);
  box(p,sand,k*9.28,4.39,-5.1,1.7,6.4,1.83);
  for(let i=0;i<5;i++)orb(p,white,k*(1+i*2.14),0,i%2?1.89:-1.29,3.69,2.41+.55*i,4)
 }
 for(let i=-1;i<=1;i++){
  const x=10*i,z=-12;
  strut(p,wood,[x,0,z],[x,14,z],.37);
  for(let y of [11,13]){
   box(p,wood,x,y,z,4.11,.32,.36);
   if(i<1)for(let k of pair)strut(p,ink,[x+1.68*k,y,z],[x+10+1.68*k,y,z],.079)
  }
 }
 text(g,'TELEGRAPH',0,5.34,1.24,15,2.81,wood)
}
function outback(p,g,animate){
 const signpost=group(p);
 box(signpost,steel,0,2,0,.33,6,.32);
 const panel=group(signpost,0,5,0);
 box(panel,ink,0,0,0,5.94,5.94,.25).rotation.z=PI/4;
 box(panel,gold,0,0,.16,5.6,5.6,.16).rotation.z=PI/4;
 // A kangaroo silhouette on a yellow Australian warning diamond.
 const q=group(panel,0,0,.34);
 orb(q,ink,0,0,0,.79,1.27,.12).rotation.z=.57;
 orb(q,ink,-1,1.16,0,.57,.42,.1);
 strut(q,ink,[-.87,1.27,0],[-.53,1.98,0],.13);
 strut(q,ink,[-.69,.26,0],[-1.46,.43,0],.16);
 strut(q,ink,[.53,-.6,0],[2.26,-.57,0],.23);
 strut(q,ink,[.64,-.68,0],[-.62,-1.07,0],.41);
 strut(q,ink,[-.62,-1.07,0],[.43,-1.88,0],.22);
 strut(q,ink,[.42,-1.88,0],[-.76,-1.88,0],.13);
 text(g,'WILDLIFE',0,1.78,.51,7,1.8,gold,ink)
}
function sheep(p,x,z){
 const y=1.23;
 for(let k of pair)for(let i of pair)
  strut(p,wood,[x+k*.64,0,z+i*.4],[x+k*.61,1.19,z+i*.37],.12);
 orb(p,white,x,y,z,1.37,.88,.87);
 orb(p,wood,x-1.12,y+.29,z,.46,.62,.48);
 for(let k of pair)orb(p,sand,x-1.11,y+.52,z+k*.47,.19,.18,.27);
 orb(p,ink,x-1.34,y+.45,z+.39,.074)
}
// These are exaggerated in scale to read from a kart. The golf destinations
// belong to the Nullarbor Links and the giant wombat is our Wombat Hole mascot.
function oyster(p,g){
 const shell=group(p,0,1.39,0);
 // Irregular, layered oyster valves. Each band has its own fluted rim.
 for(const k of pair){
  const leaf=group(shell,0,0,-3.76);
  leaf.rotation.x=k<0?-1.16:.094;
  const ring=(i,r)=>{
   const t=i*TAU/58,groove=.33*cos(t*12)+.17*sin(t*9);
   const w=(4.49+.54*sin(t)+.29*cos(3*t)+groove)*r;
   return [w*cos(t)*1.22,(-k*groove*r*.58+k*r*r*1.3)-.18,4.18+sin(t)*w]
  };
  const hues=[0xffdcb7,0xffefd7,0xfdf3e9,0xf9dce3,0xcfadb6,0x8e7491,0xfffcf3,0x987972,0x625565];
  for(let i=0;i<58;i++){
   for(let j=0;j<9;j++){
    const a=j?Math.sqrt(j/9):0,b=Math.sqrt((j+1)/9);
    quad(leaf,hues[j],ring(i,a),ring(i+1,a),ring(i+1,b),ring(i,b)).gloss=.04
   }
  }
 }
 orb(p,0xeda06b,0,1.86,.25,3.64,1.28,2.95);
 orb(p,0xffe5b1,-.35,2.52,-.13,2.86,1.08,2.37);
 for(let i=0;i<4;i++)orb(p,0xe6b789,-3.2+i*1.86,2.18,1.58,1.26,.64,.85);
 box(p,0x2f8082,0,.23,0,9.4,1.26,8);
 text(g,'BIG OYSTER',0,1,5.04,12.5,2.26,0x04658b)
}
function coastalSculpture(p,g,eucla){
 const plinth=eucla?0x74878b:0xc96c43;
 box(p,plinth,0,.25,0,eucla?15:11,1.5,6);
 const b=group(p,eucla?-1:0,eucla?3.2:4.79,0);
 if(!eucla)b.rotation.z=-.94;
 const c=eucla?0xfaf8e7:0x253352,cream=eucla?0xb2c8ce:0x96b4c2;
 orb(b,c,-.89,0,0,5.69,2.69,2.37);
 orb(b,cream,-2.23,-1.14,0,4.17,1.8,2.04);
 orb(b,c,3.58,.04,0,4.59,1.32,1.41);
 for(let k of pair){
  orb(b,c,-.1,-.94,k*2.14,2.55,.51,.78).rotation.z=-.61;
  orb(b,ink,-4.21,.26,k*1.91,.32);
  orb(b,white,-4.35,.38,k*2.13,.115);
  for(let i=0;i<4;i++)
   strut(b,c,[-6.23+1.12*i,-.57,k*(.68+.373*i)],[-5.11+1.12*i,-.56+.08*i,k*(1.06+.343*i)],.084)
 }
 if(eucla){
  strut(b,c,[6.44,.09,0],[8.21,1.98,0],.89);
  for(let k of pair)orb(b,c,8.26,2.1,k*1.6,1.32,.32,2.36).rotation.x=-.24*k;
  // Blue tender alongside the white Leeuwin Way whale.
  const bow=group(p,-1,1.18,3.4);
  for(let k of pair){
   quad(bow,0x086493,[-2,-.2,0],[2,-.2,0],[3,.55,k],[-3,.55,k]);
   box(bow,white,0,.57,k,6.1,.14,.17)
  }
  for(let x=-2;x<3;x+=2)box(bow,wood,x,.34,0,.68,.11,1.8);
  text(g,'LEEUWIN WAY',-.6,.84,4.6,7.15,1.26,sea)
 }else{
  for(let i=0;i<14;i++)orb(p,i%2?white:sky,4.7*sin(i*1.39),1.52+.39*cos(i),2.19*cos(i*1.39),1.23,.77,1.13)
 }
}
function forecourtDingo(s){
 return (p,g,animate)=>{
  const goldFur=0xcd742b,pale=0xffedcc,ochre=0xab5026;
  const dog=group(g),torso=group(dog),legs=[];
  const head=group(dog,-1.85,2.37,0),tail=group(dog,1.39,1.98,0);
  orb(torso,goldFur,0,1.69,0,1.73,.69,.61);
  orb(torso,goldFur,-1.13,2,0,.74,.95,.63).rotation.z=.67;
  orb(torso,pale,-1.19,1.58,0,.53,.59,.61).rotation.z=.56;
  orb(torso,pale,-.21,1.31,0,1.1,.32,.57);
  orb(head,goldFur,0,.09,0,.73,.62,.56);
  orb(head,pale,-.56,-.13,0,.72,.32,.37);
  orb(head,ink,-1.11,.014,0,.25,.17,.24);
  strut(tail,goldFur,[0,0,0],[.79,-.47,0],.28);
  strut(tail,goldFur,[.79,-.47,0],[1.19,-1.16,0],.26);
  strut(tail,pale,[1.19,-1.16,0],[1.58,-1.38,0],.19);
  for(let k of pair){
   cyl(head,goldFur,.15,.74,k*.33,.32,1.13,.05,6).rotation.z=-.19;
   quad(head,ochre,[-.11,.44,k*.59],[.24,1.14,k*.41],[.33,.51,k*.53],[.22,.46,k*.57]);
   orb(head,ink,-.41,.24,k*.41,.14,.13,.13);
   orb(head,white,-.49,.29,k*.49,.04);
   for(let side of pair){
    const limb=group(dog,side*1.08,1.74,k*.37);
    orb(limb,goldFur,0,-.24,0,side>0?.44:.32,.61,.33);
    strut(limb,goldFur,[0,-.44,0],[side*.18,-1.13,0],.185);
    strut(limb,pale,[side*.18,-1.13,0],[0,-1.59,0],.143);
    orb(limb,pale,-.11,-1.6,0,.3,.14,.188);
    batch(limb);legs.push([limb,side*k])
   }
  }
  dog.moving=true;
  const spot=group(dog);
  orb(spot,0x393239,0,.042,0,1.86,.032,.57);
  for(const part of [spot,head,tail,torso])batch(part);
  animate((t,q)=>{
   const d=s-q.s,u=Math.max(0,Math.min(1,(107-d)/93));
   const step=TAU*5*u,pace=Math.min(1,u*9,(1-u)*9);
   // Keep the dingo on the broad sandy verge, clear of the competitive
   // lanes, the petrol station, and passing road trains.
   dog.position.x=17.88-7.21*Math.sin(u*PI*.56);
   dog.position.z=8-21.3*u;
   dog.rotation.y=-.65-.77*sin(PI*u)+.79*u;
   const leap=.23*pace*Math.abs(sin(step));
   torso.position.y=leap;
   head.position.y=2.37+leap+.068*sin(t*3);
   head.rotation.y=.27*sin(t*2)*(1-pace);
   tail.rotation.z=.48+pace*.42+.25*sin(t*4);
   for(const [limb,k] of legs){
    limb.rotation.z=pace*k*.75*cos(step);
    limb.position.y=1.74+leap
   }
  })
 }
}
function warning(p,g){
 box(p,steel,0,2,0,.25,5,.25);
 const diamond=group(p,0,5,0);
 box(diamond,ink,0,0,0,5.17,5.17,.24).rotation.z=PI/4;
 box(diamond,gold,0,0,.18,4.89,4.89,.16).rotation.z=PI/4;
 const dog=group(diamond,0,0,.31);
 orb(dog,ink,0,0,0,1.25,.58,.13);
 orb(dog,ink,-1.16,.54,0,.49,.44,.13);
 orb(dog,ink,-1.55,.39,0,.53,.21,.11);
 cyl(dog,ink,-1.03,1.04,0,.24,.65,.03,5);
 for(let k of pair){
  strut(dog,ink,[k*.83,0,0],[k*.97,-1.14,0],.16);
  strut(dog,ink,[k*.4,0,0],[k*.39,-1.24,0],.14)
 }
 strut(dog,ink,[1,.21,0],[1.65,-.57,0],.19);
 strut(dog,ink,[1.61,-.55,0],[2,-.73,0],.13);
 text(g,'DINGO CROSSING',0,1.31,.54,10.65,1.86,gold,ink)
}
function tinCamels(p,g){
 cyl(p,white,0,-.14,0,11,1,11,32);
 cyl(p,clay,0,.2,0,10.62,.52,10.62,32);
 for(let j=0;j<4;j++){
  const a=-.61+j*.62;
  const q=group(p,7.5*sin(a),.5,7.5*cos(a));
  q.rotation.y=a;
  // The real Norseman roundabout has corrugated metal cut-outs.
  const contour=[[-3.74,4.06],[-3.57,4.41],[-2.99,4.69],[-2.73,4.7],[-2.31,3.13],
   [-1.79,2.88],[-1.03,3.08],[-.33,3.74],[.21,3.73],[1.03,3.13],[1.92,2.78],[2.2,2.09]];
  for(let i=1;i<contour.length;i++){
   const [x,y]=contour[i-1],[u,v]=contour[i];
   const lower=a=>a< -2.9?4.02:a< -2.4?3.74:a< -1.81?2.36:1.76;
   const n=Math.ceil((u-x)/.081);
   for(let k=0;k<n;k++){
    const node=(j,top)=>{
     const xx=x+(u-x)*j/n;
     return [xx,top?y+(v-y)*j/n:lower(xx),j%2*.063]
    };
    quad(q,k%2?0xacbac0:0xf0edea,node(k,false),node(k,true),node(k+1,true),node(k+1,false))
   }
  }
  for(let k of pair)for(let m of pair){
   const x=k*1.41+m*.33;
   quad(q,ch,[x-.21,1.79,0],[x+.23,1.79,0],[x+m*.28+.12,0,0],[x+m*.28-.16,0,0])
  }
  strut(q,ch,[2,2.43,0],[2.44,.76,0],.096)
 }
}

function directionPost(p,g){
 cyl(p,steel,0,6,0,.34,14.8,.28,8);
 for(const [i,place] of ['PERTH','CEDUNA','LONDON','SYDNEY','EUCLA','ADELAIDE'].entries()){
  const side=i%2?1:-1,y=2.2+i*1.88;
  const pole=group(g,0,y,0);
  pole.rotation.y=side*.15*sin(i*2);
  text(pole,place,side*4,0,.21,7.6,1.62,white,0x184885);
  const head=group(p,0,y,0);head.rotation.y=pole.rotation.y;
  quad(head,white,[7.7*side,-.8,.2],[8.9*side,0,.2],[7.7*side,.8,.2],[7.65*side,0,.2]);
 }
}
function golfTee(p,x,z){
 const g=group(p,x,0,z);
 orb(g,0x508553,0,.11,0,4,.23,3);
 cyl(g,white,0,3.8,0,.089,7.6,.085,7);
 quad(g,red,[0,7.6,0],[2.9,7.11,0],[2.75,6.29,0],[0,6.61,0]);
 orb(g,white,-1,.34,1,.24)
}
function animalBoard(p,g){
 // Three familiar silhouettes on the Eyre Highway west of Yalata.
 for(let k of pair)box(p,steel,5*k,2,0,.27,5,.21);
 box(p,ink,0,5.18,0,15,7,.26);
 bar(p,gold,0,5.18,.17,14.46,6.46,.14);
 const roo=group(p,4.69,5.96,.42);
 orb(roo,ink,0,0,0,.62,1.27,.23).rotation.z=.62;
 orb(roo,ink,-.85,1.11,0,.51,.39,.19);
 strut(roo,ink,[-.83,1.27,0],[-.51,1.88,0],.16);
 strut(roo,ink,[-.53,.33,0],[-1.4,.2,0],.14);
 strut(roo,ink,[.33,-.71,0],[2,-.88,0],.19);
 strut(roo,ink,[.53,-.69,0],[-.54,-1.07,0],.32);
 strut(roo,ink,[-.54,-1.07,0],[.17,-1.71,0],.19);
 strut(roo,ink,[.17,-1.71,0],[-.95,-1.71,0],.14);
 const wombat=group(p,.03,5.47,.42);
 orb(wombat,ink,0,0,0,1.54,.91,.22);
 orb(wombat,ink,-1.26,.15,0,.79,.63,.18);
 for(const k of pair)orb(wombat,ink,k*.94,-.71,0,.44,.61,.21);
 const c=group(p,-4.48,5.42,.75);
 c.scale.setScalar(.4);camel(c,0,0,ink);
 text(g,'WATCH FOR WILDLIFE',0,3.04,.36,13.42,1.79,gold,ink)
}
function airstrip(p,g,animate){
 // The tarmac doubles as an emergency landing strip before Balladonia.
 for(let k of pair){
  for(let j=0;j<5;j++)bar(p,white,k*(1.83+j*1.09),.087,41,.69,.026,14);
  for(let j=-5;j<=5;j++)bar(p,white,k*6.64,.087,6.54*j,.17,.026,6.57)
 }
 box(p,steel,-12.8,2.2,55,.19,5.3,.19);
 text(g,'AIRSTRIP',-12.8,4.54,55.1,8.83,2.67,gold,ink).rotation.y=.15;
 const mast=group(p,13,0,-8);
 cyl(mast,ch,0,5,0,.18,11,.15,7);
 const sock=group(g,13,10.3,-8);
 for(let i=0;i<7;i++){
  cyl(sock,i%2?white:0xff4d00,.88*i,0,0,.97-i*.096,.9,.87-i*.096,11).rotation.z=-PI/2
 }
 batch(sock);
 animate(t=>{sock.rotation.z=-.16+.083*sin(t*4);sock.rotation.y=.32*cos(t*2.4)})
}

// Two observation platforms branching off the Head of Bight boardwalk.
function boardwalk(p){
 for(let i=0;i<24;i++)box(p,i%2?wood:0x996340,-.57*i,.14,0,.56,.41,4.1);
 for(let k of pair){
  for(let i=0;i<=5;i++){
   const x=-i*2.1;
   strut(p,wood,[x,-10,1.93*k],[x,1.8,1.93*k],.15)
  }
  for(let y of [.92,1.7])box(p,sand,-5.25,y,1.93*k,10.63,.16,.17);
  const a=group(p,-12.8,0,k*1.83);a.rotation.y=-k*.39;
  for(let j=0;j<15;j++)box(a,j%2?wood:0x996340,0,.14,j*.81*k,4.4,.4,.806);
  for(let side of pair){
   const x=2*side;
   for(let i=0;i<5;i++)strut(a,wood,[x,-10,k*i*2.93],[x,1.81,k*i*2.93],.15);
   for(let y of [.92,1.7])box(a,sand,x,y,k*5.84,.17,.16,11.73)
  }
  for(let y of [.92,1.7])box(a,sand,0,y,k*11.69,4,.16,.17)
 }
}
// The horse that gave Norseman its name, pawing a nugget from the earth.
function horse(p){
 const bronze=0x865138,dark=0x4a302c;
 box(p,0xb89069,0,.14,0,14,1.26,7.9);
 box(p,0x699443,0,.85,0,13.8,.22,7.7);
 for(let i=-3;i<=3;i++)box(p,0x936645,1.95*i,.39,3.99,1.85,.66,.16);
 orb(p,bronze,-.36,5.2,0,3.84,1.68,1.45);
 orb(p,bronze,2.24,5.98,0,1.38,2.35,1.16).rotation.z=-.67;
 orb(p,bronze,4.07,6.33,0,1.02,1.85,.87).rotation.z=.55;
 orb(p,dark,4.78,5.21,0,.85,.74,.75);
 for(let i=0;i<8;i++)orb(p,dark,1.26+i*.27,7.08+i*.13,0,.34,.62,.54).rotation.z=-.46;
 orb(p,dark,-4.17,4.14,0,.57,2.4,.66).rotation.z=-.44;
 for(let k of pair){
  const z=k*.79;
  orb(p,bronze,3.29,7.94,k*.46,.24,.69,.25).rotation.z=.18;
  orb(p,ink,4.24,6.81,k*.8,.17);
  orb(p,bronze,-2.42,4.76,z,1.33,1.93,.89);
  for(let f of pair){
   const paw=f>0&&k>0,x=2.35*f,foot=x+(paw?1.42:k*.49),h=paw?1.97:1.25;
   const knee=[x+(f>0?(paw?1.17:0):-.52),paw?3.35:2.83,z];
   strut(p,bronze,[x,5.32,z],knee,.51);
   strut(p,bronze,knee,[foot,h,z],.33);
   orb(p,dark,foot+.15,h,z,.57,.39,.45)
  }
 }
 orb(p,gold,4.33,1.23,1.16,.59,.45,.47)
}
function maduraPass(p,g){
 // Low, striated escarpment framing the pull-off above the Roe Plains.
 for(let i=0;i<7;i++){
  const x=17+3*sin(i*3.69),z=-10*i+21,h=9+3*cos(i*3.9);
  const a=group(p,x,0,z);a.rotation.y=.13*sin(i*3);
  box(a,0xa15738,0,1.1,0,16,7,11.6);
  box(a,0xd99151,.49,4.17,0,16,1.28,11.6);
  box(a,0x994e35,1,h/2+2,0,16,h-4,11.6);
  box(a,0xcd8050,1,h+.15,0,16.3,.84,11.8);
  for(let j=-1;j<=1;j++)orb(a,j%2?0x7e8842:0x9c9d54,-5+j*2,h+.6,j*2.8,2.55,1.58,2.24)
 }
 box(p,0xd8a373,0,.14,0,15.9,.72,24);
 for(let j=-4;j<=4;j++)box(p,wood,-7,1.13,2.87*j,.39,2.05,.44);
 for(let y of [1,1.96])box(p,white,-7,y,0,.31,.17,23.1);
 for(let k of pair)box(p,steel,3.71*k,2.86,8.2,.31,5.9,.38);
 text(g,'MADURA PASS',0,4.64,8.61,13.2,2.91,wood);
 for(let i=0;i<3;i++){
  cyl(p,ink,-5.23,1.71,i*3.26-3.43,.16,2.65,.16,7);
  strut(p,steel,[-5,3,i*3.26-3.43],[-6.32,3.1,i*3.26-3.43],.35)
 }
}
// At abrupt inland turns the dry shoulder needs an exposed face above
// the sea. Match the 4 m road sampling, including Eucla's dry fuel bay.
function headlands(root,stops){
 const boundaries=[];
 for(let i of [0,4,6,8]){
  const current=stops[i],deep=i===4||i===6;
  if(i>0)boundaries.push([(current.s+stops[i-1].s)/2,deep]);
  boundaries.push([(current.s+stops[i+1].s)/2,deep]);
  if(current.fuel)boundaries.push([current.s-170,false],[current.s+170,false])
 }
 for(const [boundary,deep] of boundaries){
  const s=Math.ceil((boundary-2)/4)*4,shore=along(root,s);
  const face=[[8.26,-.045],[54,-.24],[95,-1.4],[242,-23]];
  const layers=[[0,0xe6bd86],[.21,0xb77f54],[.38,0xf2ce92],[.72,0x95694b],[1,0]];
  for(let j=1;j<face.length;j++){
   const [a,u]=face[j-1],[b,v]=face[j];
   const point=(x,y,t)=>[-x,y-(deep?23:10)*t,0];
   for(let n=1;n<layers.length;n++){
    const [h,c]=layers[n-1],d=layers[n][0];
    quad(shore,c,point(a,u,h),point(b,v,h),point(b,v,d),point(a,u,d));
   }
  }
  batch(shore).range=590
 }
}
function nullarbor(site,stops){
 const stop=(i,x,build,d=39,yaw=-.28)=>site(stops[i].s+d,x,build,yaw);
 for(const [i,s] of stops.entries()){
  if(s.fuel)stop(i,0,(p,g,animate)=>roadhouse(p,g,animate,s,i),0,0)
 }
 stop(0,16,oyster,77,-.51);
 stop(0,24,(p,g)=>{
  for(let x of [-8,0,8])silo(p,x,0,sea);
  text(g,'CEDUNA',0,11,4,19,4.56,sea)
 },32,-.07);
 stop(0,-14,p=>{
  box(p,wood,-25,.23,0,58,.75,4.3);
  for(let j=0;j<18;j++)for(let k of pair){
   cyl(p,white,-j*3.1,-1,k*1.89,.21,5.5,.21,6);
   if(j===0)box(p,white,-26,1.45,k*1.88,54,.14,.24)
  }
 },34,0);
 // Penong's collection includes Bruce, the largest windmill.
 for(let i=0;i<6;i++)stop(1,i===2?24:16+i%2*4,(p,g,a)=>{
  windmill(p,g,a,0,0,[8,14,24,10,13,8.5][i],i===2?red:sea);
  if(i===2)text(g,'BRUCE',0,7.8,3,10.3,2.83,red)
 },i*18-22);
 stop(1,30,(p,g)=>{
  for(let j=0;j<6;j++)cyl(p,steel,0,2.9,j*7,3.5,6.9,3.46,12);
  box(p,sky,0,1,17,7.4,1,42);
  for(let j=0;j<6;j++)cyl(p,white,0,6.32,j*7,3.67,1,.4,12);
 },60,0);
 stop(2,19,(p,g)=>{
  box(p,wood,0,.25,0,13,1,9);
  orb(p,0x815042,0,4,0,5.42,3.7,3.62);
  for(let i of pair)for(let k of pair)orb(p,wood,2.67*i,1.54,1.93*k,1.5,1.76,1.06);
  orb(p,0xae7654,-4,4.79,2.13,3,2.62,2.78);
  for(let k of pair){
   orb(p,wood,-4+k*1.89,6.81,2.31,.83,1.24,.67);
   orb(p,ink,-4+k*1.26,5.24,4.56,.46);
   orb(p,white,-4.14+k*1.26,5.4,4.94,.12)
  }
  orb(p,ink,-4,4.1,4.88,1.06,.79,.55);
  text(g,'WOMBAT HOLE',0,1.18,5.63,14,2.52,wood);
  golfTee(p,5,3)
 });
 stop(3,18,animalBoard,62);
 stop(4,-10.5,boardwalk,-12,0);
 stop(4,-38,whale(stops[4].s+13),13,0);
 stop(4,-24,whale(stops[4].s+62),62,-.53);
 stop(4,0,raptors,8,0);
 stop(5,20,(p,g)=>coastalSculpture(p,g,false),-38,-.34);
 stop(5,26,(p,g)=>{
  // One of the desert links. Tiny flags and a giant golf ball.
  orb(p,0x508553,0,.12,0,10,.31,6);
  cyl(p,white,4.22,4,0,.14,8,.14,7);
  quad(p,red,[4.22,7.99,0],[8,7.13,0],[4.22,6.3,0],[4.22,7.9,0]);
  orb(p,white,-1,3,0,3.28);
  for(let i=0;i<11;i++)orb(p,ch,-1+2.71*cos(i*2.4),1.54+(i%4)*.82,1.24+.79*sin(i*2.4),.36);
  text(g,"DINGO'S DEN",0,1.47,5.29,15,2.74,green)
 },49);
 stop(5,15,warning,-71,-.28);
 stop(5,0,forecourtDingo(stops[5].s+65),65,0);
 stop(6,-13,p=>{
  box(p,wood,-7,.17,0,16,.47,8.78);
  for(let k of pair)for(let i=0;i<6;i++){
   strut(p,steel,[-i*2.83,-8,k*4],[-i*2.83,1.54,k*4],.19);
   if(!i)strut(p,white,[0,1.36,k*4],[-14.2,1.36,k*4],.13)
  }
  for(let i=0;i<4;i++){
   cyl(p,ink,-7,1.23,i*1.71-2.51,.14,1.92,.14,7);
   strut(p,steel,[-7,2,i*1.71-2.51],[-8.1,2,i*1.71-2.51],.28)
  }
 },27,0);
 stop(6,-26,whale(stops[6].s+64),64,-.3);
 stop(7,18,(p,g)=>{
  kangaroo(p);
  text(g,'ROOEY II',0,1.07,3.27,8.86,2.21,green)
 },26);
 stop(7,23,directionPost,69,-.12);
 stop(8,22,(p,g)=>coastalSculpture(p,g,true),-28,-.56);
 stop(8,23,telegraph);
 stop(9,19,(p,g)=>{
  cyl(p,wood,0,1,0,6,3,4,9);
  for(let j=0;j<8;j++)orb(p,[0x583c2e,0x814e3c,0x442d2b][j%3],2.54*cos(j*2.4),3.29+sin(j*3),2.54*sin(j*2.4),2.68,3+j*.32,2.32);
  text(g,'METEORITE',0,2,6,13,3,wood)
 });
 stop(10,21,maduraPass,53,0);
 stop(11,0,raptors);
 stop(11,19,(p,g)=>{
  box(p,wood,0,3,0,14,7,8);
  for(let k of pair){
   box(p,red,k*4.03,8,0,10,.78,10).rotation.z=-k*.46;
   for(let i=0;i<3;i++)bar(p,sky,k*4.5,2+i*1.47,4.08,3.1,1.1,.17)
  }
  text(g,'BIRD WATCH',0,6.74,4.35,14,2.78,green)
 });
 stop(12,21,roadTrain,20,0);
 // Australia's long straight gets its own sequence of landmark vignettes.
 stop(13,18,(p,g)=>{
  for(let k of pair)box(p,steel,k*4,2,0,.5,7,.47);
  text(g,'90 MILE\nSTRAIGHT',0,6,0,15,7,0x134926)
 });
 const a=stops[13].s,b=stops[14].s;
 flypast(site,a+(b-a)*.77,'OUTBACK',red);
 flypast(site,(stops[8].s+stops[9].s)/2,"G'DAY!",gold);
 for(let i=1;i<9;i++){
  const s=a+(b-a)*i/9;
  if(i===1||i===7)site(s,-14,outback,.31);
  if(i===2)site(s,18,(p,g,a)=>windmill(p,g,a,0,0,12,sea),-.14);
  if(i===6)site(a+(b-a)*.804,0,airstrip,0);
  if(i===3||i===5)site(s,0,raptors,0);
  if(i===4||i===8)site(s,-22,p=>{
   for(let j=0;j<4;j++)camel(p,2.69*j,-j*6,[sand,wood,clay][j%3])
  },0)
 }
 stop(14,21,tower);
 stop(15,20,(p,g)=>{
  for(let i=0;i<10;i++)sheep(p,6*sin(7.6*i),6*cos(7.6*i)-i*1.69);
  for(let i=-4;i<5;i++)box(p,wood,-9,1,i*4,.19,2.8,.27);
  for(let y of [.8,1.89])box(p,sand,-9,y,0,.14,.17,32)
 },23,0);
 stop(15,-20,(p,g,animate)=>windmill(p,g,animate,0,0,15,red),39,.24);
 stop(16,22,tinCamels,-39,-.47);
 stop(16,-17,horse,-82,.21);
 stop(16,-18,(p,g)=>{
  derrick(p,0,0,29);
  text(g,'GOLD FIELDS',0,8,4.41,16,2.76,ink,lemon);
  for(let j=0;j<12;j++)box(p,gold,(j%4)*2-3,.57+Math.floor(j/4),6,1.9,.97,2.51)
 },-32,.22);
}
export function west(root,id,stops){
 const sites=[];
 function site(s,x,build,yaw=0){
  const g=along(root,s,x),p=group(g),ticks=[];
  g.rotation.x=g.rotation.z=0;
  g.rotation.y+=yaw;
  build(p,g,fn=>ticks.push(fn));
  if(p.children.length)batch(p);
  sites.push({s,g,ticks})
 }
 if(id===13){
  route66(site,stops);
  mississippi(root,stops[4].s)
 }
 if(id===17){
  nullarbor(site,stops);
  headlands(root,stops);
  for(const stop of stops)if(stop.fuel)approach(root,stop)
 }
 return (t,q)=>{
  for(const {s,g,ticks} of sites){
   if(!(g.visible=Math.abs(s-q.s)<445))continue;
   for(let tick of ticks)tick(t,q)
  }
 }
}
