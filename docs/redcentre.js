// A compressed journey through the Top End, Central Australia and South Australia.
// Place buildings upright even on banked turns.  Only the causeway follows the road.
import {V,group,box,ball,cyl,rod,ring,quad,faces,batch,PI,TAU,clamp} from './render.js';
import {ghanSiding} from './ghansiding.js';
import {frame} from './track.js';
import {sign} from './coastsign.js';
import {ribbonBatch,seeded,stamp} from './ribbons.js';

const {sin,cos,abs,pow,min,max,floor}=Math,both=[-1,1];
const cream=0xffedca,white=0xf9f6ee,iron=0x594139,rust=0xb84123,wood=0x7e4026;
const dark=0x1b3547,blue=0x286986,azure=0x97d9ea,steel=0x9ea9a7,gold=0xf6b636,green=0x267058;
const stone=-1.275;
const pick=(r,a)=>a[floor(r()*a.length)];
function tint(c,f){
 const channel=i=>clamp((c>>i&255)*f,0,255)|0;
 return channel(16)<<16|channel(8)<<8|channel(0)
}
function base(root,s,x,y=0){
 const f=frame(s),p=f.at(x);
 const g=group(root,p.x,f.pos.y+y+Math.sin(f.bank)*Math.sign(x)*min(9,abs(x)),p.z);
 g.rotation.y=f.yaw;return g
}
function board(g,text,w,h,col,x,y,z,yaw=0){
 const v=sign(g,text,w,h,col,white);v.position.set(x,y,z);v.rotation.y=yaw;v.range=220;return v
}
function skyline(root,r,s,k,n){
 for(let i=0;i<n;i++){
  const h=16+r()*45,w=11+r()*9,d=10+r()*10,hotel=i%3===1;
  const g=base(root,s+i*18,k*(34+r()*37));
  const hue=pick(r,[0x447492,0x2e6976,0x2c4f72,0x477d98,0x628fa1]);
  box(g,hue,0,h/2-4,0,w,h+8,d,0,.24);
  const floors=floor(h/3.5);
  for(let j=1;j<=floors;j++){
   const y=j*h/floors;
   box(g,hotel?white:steel,0,y,0,w+(hotel?1.33:.2),hotel?.51:.18,d+(hotel?1.68:.22));
   if(j%3!==2)for(const b of both)box(g,0x76a8bc,-k*(w*.5+.02),y-1.46,b*d*.22,.16,1.92,d*.31,0,.33)
  }
  for(const b of both){
   box(g,cream,-k*w*.48,h/2,b*d*.48,hotel?2:.64,h+2,.89);
   box(g,hotel?cream:0x355263,b*w*.43,h/2,d*.51,.68,h+3,.9)
  }
  box(g,cream,0,h+1.54,1,w*.58,3.1,d*.55);
  if(i%3===0)cyl(g,steel,1,h+7,1,.25,13,.08,5);
  batch(g).range=440
 }
}
function palm(g,r,x,z,h){
 const a=x+.6*sin(x),y=h*.69;
 rod(g,0x916c46,[x,-2,z],[a,y,z+.45],.26,0,6);
 rod(g,0x846948,[a,y-.3,z+.45],[x,h,z],.22,0,6);
 for(let j=0;j<12;j++){
  const u=j*2.4,w=2.1+r()*1.67,l=.7+r()*1.56,col=pick(r,[0x57883b,0x3d7741,0x759b40,0x2e6240]);
  const leaf=(t,m)=>[x+w*t*cos(u)+m*sin(u),h+sin(PI*t)*1.12-t*t*l-.26*abs(m),z+w*t*sin(u)-m*cos(u)];
  for(let n=0;n<4;n++)for(const b of both){
   const t=n/4;
   quad(g,b<0?col:tint(col,1.12),leaf(t,0),leaf(t+.22,b*.47),leaf(t+.29,b*(n===3?.02:.29)),leaf(t+.25,0)).gloss=-.95
  }
 }
}
function darwin(root,r){
 skyline(root,r,35,1,9);
 const p=base(root,92,-35);
 // Crescent ribs and silver wings of the waterfront convention centre.
 box(p,blue,0,3,0,31,12,53);
 for(let i=0;i<8;i++){
  const z=i*6.7-23.5;
  for(let j=0;j<8;j++){
   const arch=(n,d)=>[(n-4)*4.48,9+sin(n*PI/8)*6.4+1.5*cos(i*.48),z+d];
   quad(p,j%2?0xc8dce3:0xf4f8f5,arch(j,-3.36),arch(j+1,-3.36),arch(j+1,3.36),arch(j,3.36));
   rod(p,steel,arch(j,3.3),arch(j+1,3.3),.12,.1,5)
  }
  box(p,white,15.6,5,z,.4,14,.22);
  box(p,azure,15.62,6.66,z,.26,.55,6.72)
 }
 for(const k of both)for(let j=-4;j<=4;j++)box(p,white,j*3.4,3,k*26.6,.37,12,.44);
 for(const j of [-1,1])box(p,cream,16.33,4.8,18*j,5.37,.43,16);
 for(let i=-3;i<=3;i++)palm(p,r,20,9*i,6+r()*3.4);
 batch(p).range=336;
 board(p,'DARWIN WATERFRONT',20,2.6,0x12638d,16.2,6,0,PI/2);
 board(p,'DARWIN',12,2.6,0x12638d,3,5,26.95)
}
// Cliff edges are built as shelves, with dark, recessed bands at the joints.
function gorge(root,r,animate){
 const wall=ribbonBatch(root,460);
 const rims=[0,0,.07,.09,.24,.253,.28,.51,.53,.54,.73,.75,.77,.98,1];
 const shade=[0x5d3834,0x7d4e3a,0xbb6338,0x583b2f,0xb3603b,0xc38851,0x733f2f,0xc47745,0xf0b86b,0x6e3628,0xb4613b,0xeb9c67,0x7c432f,0xd6834a,0x8e884b];
 function slice(s,k){
  const f=frame(s),t=clamp((s-1120)/54)*clamp((1440-s)/49);
  const pt=(x,y)=>f.at(x*k).setY(y);
  const ledge=31+4.7*sin(.051*s+k*2)+1.56*sin(s*.234)+1.87*r();
  const h=5+t*(37+8*sin(s*.13)+7*cos(.032*s+k)+r()*7);
  const points=[pt(0,-1.45),pt(ledge+4,-1.45),pt(ledge,-2.76)];
  let x=ledge;
  for(const [i,d] of rims.entries()){
   if(i%3===1)x+=r()*2.6-1;
   const lip=i%3===0?-.95:i%3===1?1.25:.12;
   points.push(pt(x+lip+.58*r(),i===0?-2.3:d*h+.65*sin(.054*s+i)-1))
  }
  points.push(pt(x+53,h*.57),pt(x+94,-12));
  return points
 }
 for(const k of both){
  let a=slice(1120,k);
  for(let s=1124;s<=1440;s+=4){
   const b=slice(s,k);
   wall.face(a[0],a[1],b[1],b[0],0x278b72,-1.42);
   const light=.87+.1*sin(.4*s)+r()*.13;
   for(let i=3;i<a.length;i++)wall.face(a[i-1],a[i],b[i],b[i-1],tint(shade[i-3]||0x676737,light),i>=a.length-2?-.95:stone);
   if(s===1124||s===1440){
    const edge=s===1124?a:b;
    const lip=frame(s===1124?1120:1440);
    wall.face(lip.at(8*k).setY(-.1),lip.at(66*k).setY(-.1),lip.at(66*k).setY(-2),lip.at(8*k).setY(-2),0x945339,stone);
    for(let i=3;i<edge.length;i++)wall.face(edge[i-1],edge[i],edge[i].clone().setY(-3),edge[i-1].clone().setY(-3),shade[i-3]||wood,stone)
   }
   a=b
  }
  for(let s=1130;s<1440;s+=15+r()*11){
   const f=frame(s),p=f.at(k*(24+r()*3));
   const g=group(root,p.x,-1.7,p.z);
   for(let i=0;i<6;i++){
    const w=1+r()*1.66;
    ball(g,pick(r,[0xad7246,0x723b29,0x8c5036]),r()*4-2,-1+r()*1.1,4*sin(i),w,w*.84,w*1.34,stone,6)
   }
   if(r()<.54)palm(g,r,0,0,4+r()*4);
   batch(g).range=188
  }
 }
 wall.finish();
 // Seasonal waterfall, mist and turbulent white runout.
 const p=frame(1270).at(27),fall=group(root,p.x,-1.45,p.z);fall.rotation.y=frame(1270).yaw;
 box(fall,0x975135,3,12,0,7,25,9.44,0,stone);
 for(let i=-4;i<=4;i++){
  const z=i*.85,wide=2.5-.28*abs(i);
  for(let j=0;j<8;j++){
   const a=(n,b)=>[1.4-wide*Math.sqrt(n),24.6-3*n,z+b*.59];
   quad(fall,i%3?0xb2eef0:white,a(j,-1),a(j,1),a(j+1,1),a(j+1,-1))
  }
 }
 for(let i=0;i<14;i++)ball(fall,0xb7e6db,-5+r()*3,.12,r()*8-4,2.1,.29,1.36,-1.46,6);
 batch(fall).range=220;
 const drops=group(null);
 for(let i=0;i<17;i++)ball(drops,i%3?white:azure,r()-.5,r()*2.87,r()*7.2-3.6,.23,.7+r()*1.44,.116,-1,4);
 batch(drops);
 for(let i=0;i<5;i++){
  const shower=stamp(fall,drops,V(),0,1,130);
  animate.push((t,s)=>{if(abs(s-1270)>160)return;const u=(i*.2+t*.65)%1;
   shower.position.set(1.44-7.45*u,23.5-23.5*u*u,0)})
 }
 for(const [s,k] of [[1190,-1],[1360,1]]){
  const boat=base(root,s,k*20);boat.position.y=-1.13;
  for(const d of both){
   ball(boat,0xf98125,0,0,d*1.32,.7,.43,2.16,.11,8);
   ball(boat,white,0,.36,d*.93,.42,.37,.4,0,7);
   ball(boat,0x974c2e,0,.95,d*.93,.25,.26,.24,0,6);
   cyl(boat,cream,0,1.18,d*.93,.45,.08,.4,8);
   rod(boat,dark,[1.42*d,-.2,d],[-1.42*d,1.42,d],.064,.1,6)
  }
  batch(boat).range=144;
  animate.push(t=>boat.rotation.z=.09*sin(t*2.67+s))
 }
}
function topEnd(root,r,animate){
 darwin(root,r);
 // Compass-shaped termite mounds among larger fluted cathedral mounds.
 for(const k of both){
  const mound=group(null);
  for(let j=-4;j<=4;j++){
   const h=3-abs(j)*.51;
   cyl(mound,tint(0x996c51,1+r()*.3),0,h*.5-.32,j*.38,.59,h+.72,.09,6,stone)
  }
  batch(mound);
  for(let i=0;i<49;i++){
   const s=408+r()*260,p=frame(s).at(k*(19+r()*34));p.y=frame(s).pos.y-.25;
   stamp(root,mound,p,0,.52+r()*.85,200)
  }
 }
 for(const at of [513,548,581]){
  const g=base(root,at,22);
  for(let j=0;j<24;j++){
   const a=j*2.4,h=10-j*.32;
   cyl(g,tint(0x985837,.68+r()*.55),cos(a)*j*.161,h*.41,sin(a)*j*.175,1.22,h*1.4,.15,7,stone)
  }
  batch(g).range=236
 }
 gorge(root,r,animate);
 const spring=base(root,1666,24);
 ball(spring,0xdec497,0,-.62,0,13.8,1.18,37,0,24);
 ball(spring,0x15b9ac,0,.18,0,12.7,.44,35,-1,24);
 for(let i=0;i<16;i++)palm(spring,r,8+r()*5,i*4.7-35,6+r()*6);
 box(spring,wood,-10.6,.98,0,1.86,.24,51);
 for(let i=-6;i<=6;i++)cyl(spring,iron,-10.3,.42,i*4,.11,3,.12,5);
 batch(spring).range=260
}

// Timber verandahs, galvanised iron roofs and old cattle-station pumps.
function mill(root,s,x,animate){
 const g=base(root,s,x),h=13;
 for(const k of both)for(const b of both){
  rod(g,iron,[k*2,-2,b*2],[k*.47,h,b*.47],.144,.07,6);
  for(let j=0;j<4;j++){
   const a=1.84-.35*j,d=3.2*j;
   rod(g,steel,[k*a,d,b*a],[k*(a-.35),d+3.2,-b*(a-.35)],.07,.1,5)
  }
 }
 box(g,iron,0,h,0,2,.46,1.63);
 rod(g,steel,[0,h,0],[0,h+3,0],.32);
 box(g,cream,0,h+3,-2,.17,1.92,4);
 batch(g).range=261;
 const wheel=group(g,0,h+3,.5);
 for(let i=0;i<16;i++){
  const a=i*TAU/16;
  const p=(u,d,z)=>[sin(a+u)*d,cos(a+u)*d,z];
  quad(wheel,i%2===1?steel:cream,p(0,2,.12),p(.18,2,-.16),p(.32,4.52,-.32),p(.02,4.52,.27)).gloss=.26;
  rod(wheel,steel,[0,0,0],p(0,3,.2),.061,.15,5)
 }
 ring(wheel,steel,0,0,0,3.74,.056,.2,28);
 batch(wheel).range=260;
 animate.push(t=>wheel.rotation.z=t*.42+s)
}
function station(root,s,k,title,colour,r){
 const g=base(root,s,k*20);
 // Local +Z faces the road with a slight turn towards the oncoming racers.
 g.rotation.y-=k*1.29;
 box(g,0xd3a877,0,1,0,24,7,8);
 box(g,0xaf8554,0,-.57,4.14,24.5,1.7,6);
 for(const b of both){
  box(g,colour,0,5.25,b*2.3,25,.35,5.22).rotation.x=b*.4;
  box(g,colour,b*7,5.99,0,1.18,3,1.07)
 }
 box(g,colour,0,4,5.43,25,.27,3.96).rotation.x=.21;
 for(let i=-3;i<=3;i++){
  const x=i*3.53;
  box(g,cream,x,2,4,2.52,3.25,.52);
  box(g,dark,x,i?2:1.78,4.28,1.88,i?2.24:2.97,.15);
  box(g,white,x,2,4.37,.17,2.54,.11);
  box(g,white,x,2,6.98,.24,4,.25);
  if(i){
   box(g,white,x,2,4.38,1.95,.11,.08);
   for(let j=0;j<6;j++)box(g,0xeac994,x-1.52+j*.58,.86,6.97,.14,1,.15);
   box(g,white,x,1.43,6.95,3.62,.16,.22)
  }
 }
 for(let i=0;i<16;i++){
  const x=i*1.55-11.5,y=3.65-.4*cos(x*.12);
  faces(g,pick(r,[rust,cream,gold,blue]),[[x,y,7.41],[x+.87,y,7.41],[x+.4,y-.72,7.42]],[0,1,2])
 }
 batch(g).range=300;
 board(g,title,18,2.47,colour,0,5.6,4.37);
 board(g,title,7.5,2,colour,12.06*k,2.53,0,k*PI/2)
}
function mining(root,s,k,opal,r){
 const g=base(root,s,k*23);
 const h=opal?10:15;
 for(const a of both)for(const b of both){
  const at=y=>[a*(3.5-y/h*2.3),y,b*(3.5-y/h*2.3)];
  rod(g,wood,at(-2),at(h),.31,0,7);
  for(let i=0;i<4;i++){
   const end=at((i+1)*h/4);end[0]*=-1;
   rod(g,iron,at(i*h/4),end,.123,.1,5);
   rod(g,wood,at((i+1)*h/4),end,.18,.04,5)
  }
 }
 box(g,iron,0,h,0,4.81,.54,4.8);
 ring(g,gold,0,h+1.56,0,1.87,.25,0,22);
 for(let i=0;i<4;i++)box(g,iron,0,h+1.53,0,.16,3.8,.17).rotation.z=i*.78;
 rod(g,iron,[0,h+3.42,0],[11*k,.1,8],.09);
 if(opal){
  // A faceted opal sign on a hoist, above the white spoil heaps.
  for(let i=0;i<24;i++){
   const a=i*TAU/24,b=a+TAU/24;
   const pt=u=>[3.3*sin(u),3.7+3*cos(u),1];
   faces(g,pick(r,[0x57dae0,0x00cda3,0x724cba,0x567afa,0xfbe085]),[[0,3.9,3.5],pt(a),pt(b)],[0,1,2])
  }
 }
 batch(g).range=290;
 board(g,opal?'OPALS':'GOLD',7,2.16,opal?blue:wood,0,h-1.29,2.5);
 for(const b of both)for(let i=0;i<16;i++){
  const d=base(root,s+r()*158-61,b*(28+r()*37));
  const w=r()*4+4;
  cyl(d,opal?pick(r,[0xf6dfb5,0xffebc3,0xdfb986]):0xa76432,0,w*.26,0,w,w*1.53,.36*w,8,stone);
  if(opal&&i%3===0)cyl(d,steel,0,w*.94,0,.36,4,.36,8);
  batch(d).range=258
 }
}
function balloons(root,animate){
 for(let i=0;i<5;i++){
  const k=i%2?1:-1,b=base(root,3310+i*58,k*(46+13*i),23+i*5);
  const pts=[[1.5,4],[5.32,9],[7.8,15],[7.14,19],[5.7,21],[3.7,22.4],[0,23]];
  for(let j=0;j<16;j++){
   const at=(i,a)=>[sin(a*PI/8)*pts[i][0],pts[i][1],cos(a*PI/8)*pts[i][0]];
   for(let h=1;h<pts.length;h++)quad(b,(j+h*2)%4<2?[rust,blue,green,0xe66722,0x722923][i]:gold,
    at(h-1,j),at(h-1,j+1),at(h,j+1),at(h,j)).gloss=.01
  }
  for(const a of both)for(const b1 of both)rod(b,iron,[a,0,b1],[a,5,b1],.056);
  box(b,0xa26732,0,0,0,2.64,1.78,2.64);
  batch(b).range=418;
  const y=b.position.y;
  animate.push(t=>{b.position.y=y+2.78*sin(i+.52*t);b.rotation.z=.054*sin(i+.46*t)})
 }
}
// Tapered longitudinal rock ribs with irregular colour bands, gullies and
// darkened vertical runnels.  Interleaved vertex colours survive software mode.
function rock(g,r,x,y,z,w,h,d,kind){
 const uluru=kind===0,dome=kind===1;
 const n=uluru?132:dome?27:15,m=uluru?19:dome?12:8;
 const pts=[],idx=[],col=[];
 const profile=uluru?[1,.94,.934,.912,.904,.895,.892,.89,.881,.87,.848,.832,.813,.789,.75,.69,.6,.51,.35,0]:null;
 for(let i=0;i<n;i++){
  const a=i*TAU/n,u=sin(a),v=cos(a),up=.93+.04*sin(a*5)+.03*cos(a*8);
  const crack=uluru?.18*pow(max(0,sin(34*a)),8)+.19*pow(max(0,sin(15*a+.7)),14):.07*r();
  const gouge=uluru?.13*pow(max(0,cos(a*9+.37)),9):.04*r();
  const flake=.015*sin(13*a);
  for(let j=0;j<=m;j++){
   const t=j/m;
   const width=uluru?profile[j]:dome?pow(1-t*t,.42)*(1-.146*t):pow(max(0,1-(2*t-1)**2),.32);
   const margin=width*(1+flake+(r()-.5)*.037-gouge*(1-t)-crack*.19);
   const height=t+(up-1)*t*width;
   const ax=uluru?Math.sign(u)*pow(abs(u),.72):u;
   const az=uluru?Math.sign(v)*pow(abs(v),.72):v;
   pts.push([x+w*(ax*margin+.07*t),y+h*height,z+d*(az*margin-.17*t)]);
   const c=uluru?0xde4f1c:dome?0xad381d:0xd56432;
   col.push(tint(c,.65+.54*height+.14*cos(a-.8)-.25*(1-t)*gouge-crack+min(.19,.18*r())));
   if(j>0){
    const a=i*(m+1)+j-1,b=((i+1)%n)*(m+1)+j-1;
    idx.push(a,b,b+1,a,b+1,a+1)
   }
  }
 }
 faces(g,col,pts,idx,stone)
}
function centre(root,r,animate){
 station(root,1995,-1,'DALY WATERS PUB',rust,r);
 mill(root,2074,-19,animate);
 mining(root,2495,1,false,r);
 station(root,2587,1,'BATTERY HILL',0x873f1e,r);
 for(let i=0;i<11;i++){
  const k=i%2?-1:1,w=i%3?5.2:7.8;
  const g=base(root,2738+18*i,k*(20+w+r()*7));
  rock(g,r,0,-2,0,w*1.41,w*1.48,w*1.18,2);
   if(i%4!==2)rock(g,r,w*.17,w*1.27-2,-w*.1,w*.97,w*1.83,w*1.19,2);
  rock(g,r,-k*w*.67,-1,7,w*.66,w*.97,w*.72,2);
  batch(g).range=329
 }
 balloons(root,animate);
 station(root,3491,-1,'TELEGRAPH STATION',green,r);
 station(root,3532,-1,'ALICE SPRINGS',rust,r);
 mill(root,3422,-22,animate);
 const big=base(root,4222,-160,-8);big.rotation.y=-.14;
 rock(big,r,0,0,0,127,46,61,0);
 batch(big).range=566;
 // Grouped Kata Tjuta conglomerate domes with deep channels in between.
 for(const [s,x,w,h] of [[4498,121,44,55],[4532,84,37,48],[4562,127,49,70],[4605,99,37,77],
 [4660,92,40,61],[4708,117,47,54],[4762,104,32,42]]){
  const g=base(root,s,x,-12);
  rock(g,r,0,0,0,w,h,w*1.12,1);
  rock(g,r,w*.8,0,w*.8,w*.74,h*1.14,w,1);
  rock(g,r,-w*.22,0,w*.83,w*.62,h*.68,w*.58,1);
  batch(g).range=469
 }
 station(root,4968,1,'ERLDUNDA',0x904029,r);
 mill(root,4920,-21,animate)
}

// Folded quartzite bands. Keep a clear rail corridor along the Flinders foothills.
function ridges(root,r,from,to,flinders){
 const band=ribbonBatch(root,438),cols=flinders?[0x854525,0xb64f23,0xd47843,0x613b3a,0xbe693f,0xe19255,0x663e35,0x6e6331,0x523d36]:
  [0xa75324,0x87391c,0xde7839,0x6a2f21,0xc45724,0xf49a57,0x8b3920,0x985530,0x623637];
 for(const k of both){
  let prev;
  for(let s=from;s<=to;s+=5){
   const f=frame(s);
   const t=clamp((s-from)/72)*clamp((to-s)/78);
   const d=(flinders?46:27)+sin(.045*s+k)*8+r()*3;
   const h=(flinders?76:57)*t*(.63+.24*sin(s*.05+k)+.19*cos(s*.031)+.15*r());
   const row=[[-4,-15],[2,.22],[7,.34],[8,.46],[10,.51],[12,.78],[15,.87],[18,1],[31,.72],[64,-.5]].map(([x,y])=>{
    // Keep long slices parallel in world space. Following the road normal
    // out past a bend's radius would fold distant cliffs over the track.
    const a=f.pos.clone();a.x+=k*(d+x+(flinders?17:5)*max(0,y)+r());
    return a.setY(f.pos.y-5+(y<0?-36:y*h+.94*r()))
   });
   if(prev)for(let j=0;j<row.length-1;j++)band.face(prev[j],prev[j+1],row[j+1],row[j],tint(cols[j],.89+r()*.25),stone);
   prev=row
  }
 }
 band.finish()
}
function salt(root,r){
 const lake=ribbonBatch(root,483);
 let prev;
 for(let s=6150;s<=6440;s+=5){
  const f=frame(s),y=f.pos.y;
  const row=[0,2,6,7,12,44,77,142].map((v,i)=>{
   const p=f.at(20+v+r()*1.4);
   return p.setY(y+(i===0?-4:i===1?1.12:i===3?.72:.47)+r()*.12)
  });
  if(prev)for(let j=1;j<row.length;j++)lake.face(prev[j-1],prev[j],row[j],row[j-1],
   [0xba8459,0xfae4ce,white,0xf5b7aa,0xf09391,0xf6b5c2,0xffdfde][j-1]);
  prev=row
 }
 lake.finish();
 for(let i=0;i<14;i++){
  const g=base(root,6176+i*17,24+3*r());
  for(let j=0;j<8;j++){
   const w=r()*2+.7;
   ball(g,pick(r,[white,0xffdcc8,0xe6d8b0]),j*1.3,w*.22,6*r(),w*1.6,w*.43,w*.97,0,5)
  }
  batch(g).range=203
 }
}
function port(root,r){
 const g=base(root,7038,52);
 for(const j of [-1,0,1]){
  const z=j*20;
  for(const b of both)for(const x of [0,9])cyl(g,cream,x,11,z+4*b,5.02,31,5.02,15);
  box(g,steel,4.5,27,z,19,.9,18.1);
  box(g,cream,4.5,29,z,12.1,3.6,7.8)
 }
 box(g,blue,4.5,31,0,4,2.41,53);
 for(const k of both){
  rod(g,gold,[-23,-1,-7+k*4],[-17,23,-7+k*4],.64);
  rod(g,gold,[-11,-1,-7+k*4],[-17,23,-7+k*4],.61);
  rod(g,gold,[-17,21,-7+k*2],[-17,27,21+k*2],.61)
 }
 box(g,blue,-17,19,-7,5,3,8);
 box(g,white,-17,23,-7,3,9,3);
 for(let i=0;i<9;i++)box(g,pick(r,[blue,rust,white,green]),-17,1+i%2*3,-30+floor(i/2)*12,4.2,3,11.8);
 batch(g).range=409
}
function vineyard(root,r){
 const vine=group(null);
 for(const b of both)box(vine,wood,0,.75,b*6,.19,2.92,.21);
 for(let j=0;j<6;j++){
  ball(vine,pick(r,[0x8e9933,0x6e932d,0x467140]),0,1.37,2*j-5,1.25,1.01,1.63,0,5);
  if(j%2===0)ball(vine,0x4c214e,1,.98,2*j-5,.19,.34,.23,0,5)
 }
 batch(vine);
 for(let s=7455;s<7660;s+=12)for(const k of both)for(let j=0;j<5;j++){
  const f=frame(s),p=f.at(k*(18+j*5.5));
  p.y=f.pos.y-.27;
  stamp(root,vine,p,f.yaw,1,210)
 }
 station(root,7683,1,'CELLAR DOOR',green,r)
}
function adelaide(root){
 const oval=base(root,7898,-64);
 for(let i=0;i<44;i++){
  const u=i*TAU/44,at=(d,y,v)=>[sin(v)*d,y,cos(v)*d*1.36],v=u+TAU/44;
  const panel=(c,d,h,w,y)=>quad(oval,c,at(d,h,u),at(d,h,v),at(w,y,v),at(w,y,u));
  panel(0x43566b,39,-6,39,17);
  for(let j=0;j<4;j++)panel(j===3?white:steel,39.31,2+j*4,39.31,2.7+j*4);
  rod(oval,white,at(39.51,-4,u),at(40.3,18,u),.31,.03,5);
  const deck=(d,y,u)=>at(d,y+3.7*abs(sin(u*6)),u);
  for(let j=0;j<4;j++){
   const p=(n,a)=>deck(46-n*5.5,17+3*sin(n*.7),a);
   quad(oval,j%2?white:0xe0e9ec,p(j,u),p(j+1,u),p(j+1,v),p(j,v));
   rod(oval,steel,p(j,u),p(j+1,u),.14,.1,5)
  }
 }
 // Banked light panels atop the four towers.
 for(const b of both)for(const d of both){
  const x=b*32,z=d*37;
  cyl(oval,steel,x,22,z,1.42,51,.8,9);
  const lamp=group(oval,x,48,z);lamp.rotation.y=PI/2+.34*d;
  box(lamp,steel,0,0,0,11,6,2);
  for(const k of both)for(let i=-3;i<=3;i++)for(let j=-1;j<=1;j++)box(lamp,white,i*1.52,j*1.79,k*1.22,1.29,1.42,.56,0,-1)
 }
 batch(oval).range=430;
 board(oval,'ADELAIDE OVAL',27,4.4,0x143343,41,13.7,0,PI/2);
 const church=base(root,7820,29);
 box(church,0xad7952,0,6,0,21,18,24);
 for(const k of both){
  const x=k*7;
  box(church,0xd69d61,x,13,10,6.3,32,7);
  cyl(church,0x435269,x,38,10,4.24,19,.16,8);
  for(let j=0;j<4;j++){
   box(church,cream,x,7*j+5,10,6.75,.67,7.45);
   box(church,dark,x,7*j+2.4,13.58,1.72,3.67,.28)
  }
 }
 ring(church,cream,0,10,12.48,3.21,.4);
 cyl(church,0x29687f,0,10,12.39,3.14,.3,3.14,16).rotation.x=PI/2;
 for(let i=0;i<6;i++)box(church,cream,0,10,12.69,.23,6.3,.21).rotation.z=i*PI/6;
 batch(church).range=353
}
function south(root,r,animate){
 mill(root,5290,-21,animate);
 station(root,5349,1,'MARLA',rust,r);
 mining(root,5790,-1,true,r);
 // Ventilators, dugout doors and roadside opal shops.
 for(const [s,k] of [[5856,-1],[5894,-1],[5928,1]]){
  const g=base(root,s,k*(k<0?21:29));
  ball(g,0xe6b678,k*7,0,0,13,10,17,stone,12);
  box(g,0xffe7c3,-k*4,1,0,5,8,16);
  box(g,blue,-k*6.65,2,0,.31,5.46,3);
  for(const b of both){
   box(g,iron,-k*6.7,2.22,b*5,.24,2.7,3.72);
   cyl(g,steel,3*k,9.9,b*2,.36,6,.36,8);
   cyl(g,white,3*k,13,b*2,.77,.62,.17,8)
  }
  box(g,0xae3f22,-k*6.8,5.3,0,4,.53,17);
  batch(g).range=279;
  board(g,'OPAL MINE',11,2.4,0xb74121,-k*6.7,6.66,0,-k*PI/2)
 }
 salt(root,r);
 ridges(root,r,6595,6915,true);
 port(root,r);
 vineyard(root,r);
 skyline(root,r,7838,1,9);
 adelaide(root)
}
export function redCentre(root){
 const r=seeded(198643),animate=[ghanSiding(root)];
 topEnd(root,r,animate);
 station(root,975,1,'KATHERINE',green,r);
 centre(root,r,animate);
 ridges(root,r,3625,3900,false);
 south(root,r,animate);
 return (t,q)=>{
  const s=q.s>8160?16320-q.s:q.s;
  for(const tick of animate)tick(t,s)
 }
}
