// Web City. Two rooftop districts, a double span over the harbour and a
// monorail sprint. Team Spidey swings into action on the elevated roads.
import {V,group,box,cyl,ball,rod,ring,faces,quad,batch,PI,TAU} from './render.js';
import {frame,length,bend,along,d2} from './track.js';
import {ribbonBatch,seeded,stamp} from './ribbons.js';
import {webOpponents} from './webfoes.js';
import {crew} from './spideycrew.js';
import {crest,relayMask} from './spidey.js';
const ink=0x15163c,steel=0x373469,ice=0xb5f8ff,lit=0xfff8da;
const gold=0xffbd26,aqua=0x30eff7,pink=0xff4187,red=0xf92741,white=0xfffeff;
const sides=[-1,1],{sin,cos,abs}=Math;
const railAxes=[418,516];
const isBridge=u=>u>.147&&u<.246||u>.555&&u<.644;
// Leave a clear line of sight between the kart and the overhead camera.
const clearOfCamera=(s,mark)=>s<mark||s>mark+14;
function road(root){
 const n=Math.round(length/1.65),step=length/n;
 let mesh,a=frame(0);
 for(let i=0;i<n;i++){
  if(i%36===0)mesh=ribbonBatch(root,295);
  const u=i/n,b=frame(step*(i+1)),strip=mesh.between(a,b),bridge=isBridge(u);
  const col=bridge?gold:u<.25||u>.89?aqua:u<.55?pink:0x87fcbb;
  strip(-6.2,6.2,0,0,bridge?0x44405e:0x454462,-1.25);
  for(const k of sides){
   const band=(x,v,y,w,c)=>strip(k*x,k*v,y,w,c);
   band(6.2,8.34,0,.02,ink);
   band(5.94,6.06,.021,.021,lit);
   band(6.31,6.94,.02,.054,i%6<3?col:steel);
   band(8.08,8.08,-.15,.82,0x292654);
   band(8.055,8.055,.18,.43,i%10===0?ink:col);
   band(8.07,8.56,.82,.82,bridge?red:0x7168a7);
   band(8.56,8.56,-1.6,.82,0x232047);
   band(8.58,8.58,-.9,-.62,col);
   if(i%7<3)band(2.02,2.14,.014,.014,0x9099ba);
   if(!bridge){
    band(8.57,14,-1.57,-1.58,0x55476b);
    band(14,14,-1.58,-78,0x292147);
    for(let j=0;j<4;j++)band(14.02,14.02,-4-j*4,-6.3-j*4,i%3?steel:col);
   }
  }
  strip(-8.57,8.57,-1.55,-1.55,0x191d48);
  if(i%36===35||i===n-1)mesh.finish();
  a=b
 }
 // Raised turn arrows on the outside of tight bends.
 for(let s=40;s<length-17;s+=10){
  const turn=bend(s);if(abs(turn)<.012)continue;
  const k=Math.sign(turn),g=along(root,s,-k*8.6);
  g.rotation.y-=k*.22;
  box(g,ink,0,1.74,0,2.6,2.03,.17);
  for(const j of sides)box(g,gold,0,1.74+j*.4,.1,.45,1.36,.04,0,-1).rotation.z=j*k*.84;
  batch(g).range=135
 }
}

// A lightweight, reusable skyline. Window strips are painted on each side
// of the towers so a whole building (including its crown) is one draw.
function tower(i,rand){
 const p=group(null);
 const t=[aqua,pink,gold,0x9fbaff,0x5ffff1,0xf681a3][i%6];
 const a=[0x4882bd,0x484584,0x5b72bc,0x5276b0,0x7ebbe4,0x7e5982][i%6];
 const b=[0x9dd8f3,0xe68b74,0x75c5d5,0x7c85bd,0xe0cdf9,0xecaa72][i%6];
 const w=i%2?18:21,half=w*.5;
 const loft=i%4===1;
 box(p,b,0,-69,0,w,138,w,0,.01);
 for(let side=0;side<4;side++){
  const face=group(p);face.rotation.y=PI*.5*side;
  function rect(x,y,sx,sy,c,z=.05){
   quad(face,c,[x,y,half+z],[x+sx,y,half+z],[x+sx,y+sy,half+z],[x,y+sy,half+z])
  }
  for(let j=0;j<15;j++){
   const v=-3.5-j*3.8;
   const shine=(10-j+side*2+i)%9;
   if(i%3===0){
    rect(-half+.65,v,w-1.3,2.91,j%4?a:0x6296cf);
    rect(-half+.65,v+2.83,w-1.3,.17,0xc2eeff,.083);
    if(shine>=0){
     const x=shine*1.4-half+1.2,z=half+.14;
     quad(face,0x90cbff,[x,v,z],[x+2.47,v,z],[x+3.4,v+2.791,z],[x+1.01,v+2.791,z])
    }
   }else{
    for(let k=0;k<4;k++){
     const x=-half+.7+k*w/4,sx=w/4-1.11,col=rand()<.16?(rand()<.43?t:0xffdf93):a;
     rect(x,v,sx,loft?2.66:3.22,col);
     if(loft){
      rect(x-.12,v-.19,sx+.24,.26,lit,.105);
      rect(x+.03,v+1.72,sx-.06,.14,0xbd856b,.115);
     }else if(shine===k||shine===k+3)rect(x,v+.34,sx,.61,0x95cce4,.128)
    }
   }
   if(loft&&j%4===0){
    // Small fire escape landings and the diagonals of their stairs.
    rect(-3,v-.5,6,.3,ink,.186);rect(-3,v+.75,6,.145,ink,.18);
    for(let h=-3;h<=3;h++)rect(h,v-.27,.14,1.06,ink,.173);
    const z=half+.2;
    quad(face,ink,[-3,v-.45,z],[-2.42,v-.45,z],[3,v-4.07,z],[2.42,v-4.07,z])
   }
  }
  for(const k of sides)rect(k*(half-.57),-54,.24,54,loft?lit:0xcaf7ff,.16);
 }
 box(p,loft?0xffc698:a,0,-.12,0,w+.46,.83,w+.46);
 box(p,loft?white:t,0,-.61,0,w+.53,.31,w+.53,0,-1);
 if(i%4===0){
  for(let j=0;j<3;j++){
   box(p,a,0,2+j*3.2,0,w-3-j*4,3.2,w-3-j*4);
   box(p,t,0,3.53+j*3.2,0,w-2.8-j*4,.23,w-2.8-j*4,0,-1)
  }
  cyl(p,b,0,15,0,1.45,11,.13,6);ball(p,pink,0,20.5,0,.69,.69,.69,-1,6)
 }else if(i%4===1){
  // Old quarter water drums and air-conditioning housings.
  box(p,steel,-3,1.2,3,8,2.8,5);
  for(const k of sides)for(const j of sides)box(p,b,3+k*2.25,1,-3+j*2.25,.38,4,.38);
  cyl(p,0xad5835,3,6,-3,3.87,6.4,3.87,10);
  for(let j=0;j<3;j++)cyl(p,ink,3,3.5+j*2.5,-3,3.96,.32,3.96,10);
  cyl(p,0x904b4d,3,10,-3,4.2,2,.17,10)
 }else{
  box(p,a,2,2.5,1,11,5,10);
  for(let j=0;j<3;j++)box(p,steel,2,1+j*1.3,6.08,10,.64,.2);
  box(p,ink,-6,6,-4,.39,12,.39);ball(p,pink,-6,12,-4,.47,.47,.47,-1,6)
 }
 return batch(p)
}
function skyline(root,rand){
 const shapes=Array.from({length:12},(_,i)=>tower(i,seeded(681+137*i)));
 for(let x=-153;x<670;x+=27)for(let z=-772;z<262;z+=27){
  if(z< -242&&z> -450)continue;
  const d=d2(x,z);
  if(d<25**2||d>166**2)continue;
  const high=z< -450?26:-3;
  const y=high-15+rand()*(d<50**2?49:82);
  const shape=shapes[Math.floor(rand()*12)],scale=.89+rand()*.19;
  if(z>=-544&&z<=-152&&railAxes.some(axis=>abs(x-axis)<21))continue;
  stamp(root,shape,V(x,y,z),0,scale,262)
 }
 // Recessed streets, with a lit chain of yellow city cabs down below.
 const ground=group(root);
 for(const z of [-613,19]){
  box(ground,0x242247,250,-57,z,1050,4,489,0,-1);
  for(let i=-6;i<=18;i++){
   box(ground,0x4d4267,i*27-4.5,-54.88,z,.6,.06,465,0,-1);
   for(let j=0;j<15;j++)box(ground,j%3?gold:ice,i*27-6,-54.6,z+(rand()-.5)*436,1.8,.92,3.9,0,-1)
  }
 }
 batch(ground)
}

// Curved strands radiating from a centre, used on bridges and street nets.
function web(g,x,y,z,r,colour,spokes=10){
 const point=(i,k)=>[x+k*r*sin(i*TAU/spokes),y+k*r*cos(i*TAU/spokes),z];
 for(let i=0;i<spokes;i++){
  rod(g,colour,[x,y,z],point(i,1),.0105*r,-1,4);
  for(let j=1;j<=3;j++){
   const a=point(i,j*.31),mid=point(i+.5,j*.263),b=point(i+1,j*.31);
   rod(g,colour,a,mid,.0085*r,-1,4);rod(g,colour,mid,b,.0085*r,-1,4)
  }
 }
}
function harbour(root,rand){
 const surface=ribbonBatch(root,1200);
 for(let x=-180;x<766;x+=30)for(let z=-470;z< -225;z+=25)
  surface.face(V(x,-18,z),V(x+30,-18,z),V(x+30,-18,z+25),V(x,-18,z+25),0x157eae,-1.42);
 surface.finish();
 const ferry=group(null);
 box(ferry,ink,0,1,0,24,3,8);
 box(ferry,red,0,2.3,0,24,.56,8.22);
 for(let i=0;i<2;i++){
  box(ferry,lit,0,4+i*2.7,0,21-i*5,2.86,7.64);
  box(ferry,0x124c76,0,4.58+i*2.7,0,21.2-i*5,1.34,7.8);
 }
 for(const k of sides)cyl(ferry,red,k*3,9.3,0,1.24,3.1,1.24,8);
 batch(ferry);
 for(let i=0;i<7;i++)stamp(root,ferry,V(20+i*91,-18,-307-rand()*88),.17*cos(i),1.26,230);
 for(const [start,end,tint] of [[.149,.244,red],[.557,.64,0x147ca0]]){
  let prev;
  for(let j=0;j<=24;j++){
   const s=length*(start+(end-start)*j/24),f=frame(s);
   const p=group(root),pairs=[];
   for(const k of sides){
    const foot=f.at(9.44*k,.32),tip=foot.clone(),peak=26*(1-abs(j-12)/12)**2;
    tip.y+=peak+2.45;
    if(prev)rod(p,ink,prev[pairs.length],tip.toArray(),.30,0,7);
    if(j%2===0)rod(p,ice,foot.toArray(),tip.toArray(),.113,-1,5);
    if(j%12===0){
     const mast=group(p,...foot.toArray());mast.rotation.y=f.yaw;
     box(mast,tint,0,-11,0,2.62,90,3.3);
     box(mast,lit,0,33.72,0,2.81,.57,3.58,0,-1);
     for(let m=0;m<5;m++)box(mast,gold,0,3+m*6.2,1.69,.65,3.84,.12,0,-1)
    }
    pairs.push(tip.toArray())
   }
   if(j%12===0){
    const top=group(p,...f.at(0,17).toArray());top.rotation.y=f.yaw;
    box(top,tint,0,0,0,20,1.2,2.6);
    for(const k of sides)rod(top,tint,[9*k,12,0],[0,.43,0],.52,0,6);
    web(top,0,6,.8,5.4,lit);
   }
   if(p.children.length)batch(p).range=270;
   prev=pairs
  }
 }
}

// Chunky, slanted comic lettering. Endpoints are on a 6 x 8 grid. Layers
// of strokes form the deep drop shadow and the highlight on each letter.
const glyphs={
 A:['0802306068','0464'],B:['08004061524303','4364675808'],
 C:['601001071868'],E:['60000868','0454'],G:['601001071858676434'],
 H:['0008','6068','0464'],I:['1050','3038','1858'],J:['6067581807'],
 O:['105061675818070110'],P:['08005061635404'],S:['60100103145466675808'],
 T:['0060','3038'],W:['0018345860'],Y:['003460','3438'],
 Z:['00600868'],'!':['2025','2728'],' ':[]
};
function lettering(p,msg,y,z,size,tint,shadow=ink){
 function stroke(tint,width,offset,depth){
  for(let i=0;i<msg.length;i++)for(const seq of glyphs[msg[i]]){
   let prev;
   const pts=[],tri=[];
   for(let j=0;j<seq.length;j+=2){
    const v=4-Number(seq[j+1]);
    const x=i*9+Number(seq[j])-3-(msg.length-1)*4.5+v*.159;
    const at=(x,h)=>pts.push([size*x,y+size*(h+offset),z+depth]);
    // Bevel the stroke corners with small regular octagons.
    let n=pts.length;
    for(let k=0;k<8;k++){
     at(x+width*cos(k*PI/4),v+width*sin(k*PI/4));
     if(k>1)tri.push(n,n+k-1,n+k)
    }
    if(prev){
     const [a,b]=prev,l=Math.hypot(x-a,v-b)||1;
     const dx=width*(b-v)/l,dy=width*(x-a)/l;
     n=pts.length;
     at(a+dx,b+dy);at(a-dx,b-dy);at(x-dx,v-dy);at(x+dx,v+dy);
     tri.push(n,n+1,n+2,n,n+2,n+3)
    }
    prev=[x,v]
   }
   faces(p,tint,pts,tri)
  }
 }
 stroke(shadow,1.46,-.72,0);stroke(tint,1.112,0,.046)
}

function banner(root){
 const line=along(root,14);
 for(let j=0;j<3;j++)for(let i=0;i<24;i++)
  box(line,(i+j)%2?lit:ink,(i-11.5)*.5,.02,(j-1)*.5,.501,.014,.501,0,-1);
 batch(line).range=126;
 const g=along(root,14);
 for(const k of sides){
  box(g,ink,k*7.69,3.35,0,1.04,6.89,1.1);
  box(g,red,k*7.69,3.35,.58,.77,6.9,.12,0,-1);
  box(g,ice,k*7.42,3.35,.62,.11,6.9,.19,0,-1);
  for(let j=0;j<4;j++)box(g,white,k*7.69,1.07+.64*j,.69,.68,.18,.1,0,-1).rotation.z=k*.36
 }
 box(g,ink,0,7.12,0,16.5,3.4,1.15);
 box(g,0x2047aa,0,7.12,.62,16.16,3.11,.23,0,-1);
 box(g,aqua,0,5.5,0,16.74,.23,1.22,0,-1);
 box(g,red,0,8.84,0,16.74,.31,1.22,0,-1);
 for(const k of sides){
  const p=group(g,6.91*k,7.12,.82);
  cyl(p,ink,0,0,0,1.87,.53,1.87,23).rotation.x=PI/2;
  cyl(p,red,0,0,.29,1.64,.11,1.64,23,-1).rotation.x=PI/2;
  ring(p,white,0,0,.38,1.58,.083,-1,24);
  crest(p,white,5.45).position.z=.61
 }
 lettering(g,'WEB CITY',7.24,.797,.144,white);
 batch(g).range=240
}

function comic(root,u,k,label,tint){
 const q=along(root,u*length,k*12.67,5.91);
 q.rotation.y-=k*.61;q.rotation.z-=k*.15;
 const star=(w,h,z,col)=>{
  const points=[[0,0,z]],idx=[];
  for(let i=0;i<28;i++){
   const r=i%2?.71:1;
   points.push([r*w*cos(i*TAU/28),r*h*sin(i*TAU/28),z]);
   idx.push(0,i+1,(i+1)%28+1)
  }
  faces(q,col,points,idx)
 };
 star(6.73,4.47,0,ink);star(6.35,4.23,.09,white);star(5.91,3.95,.16,tint);
 if(label==='WEBS'){
  lettering(q,'GO WEBS',.88,.23,.114,ink,white);
  lettering(q,'GO!',-.95,.23,.18,ink,white)
 }else lettering(q,label,.12,.23,label.length>4?.152:.215,ink,white);
 batch(q).range=160
}

// Three rooftop relays lean out over corners. The team badges are built
// from the same curved masks and eye surfaces used by the animated cast.
function relays(root){
 for(const [id,u,k,col,tint] of [[0,.085,-1,red,0x2063ce],[2,.322,1,pink,0x6445a3],[1,.74,-1,red,ink]]){
  const p=along(root,u*length,k*14.83,8.74);
  p.rotation.set(0,frame(u*length).yaw-k*.658,0,'YXZ');
  const g=group(p);
  cyl(g,tint,0,-41,0,5.92,74,5.92,12);
  for(const y of [-5,-7,-9,-12,-15])cyl(g,col,0,y,0,6.09,.8,6.09,12);
  cyl(g,ink,0,0,0,6.53,2.79,6.53,20).rotation.x=PI/2;
  cyl(g,tint,0,0,1.47,6.12,.36,6.12,20,-1).rotation.x=PI/2;
  ring(g,col,0,0,1.49,5.89,.409,-1,30);
  ring(g,white,0,0,1.69,5.49,.165,-1,30);
  web(g,0,0,1.9,5.47,ice,12);
  for(const v of sides){
   rod(g,steel,[v*2.33,4,0],[v*4.97,8.8,0],.19);
   ball(g,col,v*4.97,8.8,0,.6,.6,.6,-1,10)
  }
  batch(g).range=179;
  const badge=relayMask(p,id);
  badge.position.set(0,-id*.28,2.2);
  badge.rotation.set(.073,k*.093,-k*.16);badge.scale.setScalar(id===2?3.42:4.12);
  badge.range=172
 }
}

// The high ridge is a web tunnel. Every bay follows the road's elevation,
// including the crest and the beginning of the descent. The centre of the
// curved silk roof stays clear of both the cockpit and high chase cameras.
function tunnel(root){
 const bays=9,span=[.363,.415];
 const at=(i,x,y)=>frame(length*(span[0]+(span[1]-span[0])*i/bays)).at(x,y).toArray();
 const profile=[[-10.76,-1],[-10.76,4],[-10.76,9],[-9,13],[-5,15],[0,16.5],[5,15],[9,13],[10.76,9],[10.76,4],[10.76,-1]];
 for(let i=0;i<bays;i++){
  const g=group(root);
  const hue=i<3?0xff3355:i<6?0xff56a8:0x09e3ec;
  const wire=(a,b,c,r)=>rod(g,c,a,b,r,-1,5);
  for(let j=0;j<profile.length-1;j++){
   const a=at(i,...profile[j]),b=at(i,...profile[j+1]);
   const d=at(i+1,...profile[j]),c=at(i+1,...profile[j+1]);
   const mid=at(i+.5,profile[j][0]*.941,profile[j][1]*.938);
   // Partial glass panes leave glimpses into the skyline.
   if((i+j)%3||j===0||j===9)quad(g,(i+j)%2?0x443181:0x251b59,a,b,c,d);
   wire(a,b,hue,.169);wire(a,mid,ice,.069);wire(mid,d,ice,.069);
   if(i===bays-1)wire(d,c,hue,.24);
   if(j%3===0||j===2){
    const centre=at(i+.5,(profile[j][0]+profile[j+1][0])*.46,(profile[j][1]+profile[j+1][1])*.46);
    for(const point of [a,b,c,d])wire(point,centre,white,.047)
   }
  }
  for(const k of sides){
   wire(at(i,k*9.7,-1),at(i,k*9.7,12),ink,.42);
   wire(at(i,k*9.27,-1),at(i,k*9.27,12),hue,.139);
   wire(at(i,k*9.65,1.46),at(i+1,k*9.65,1.46),ice,.137)
  }
  batch(g).range=162
 }
}

function streetNets(root){
 const unit=group(null);
 for(const k of sides){
  const q=group(unit,k*9.22,0,0);q.rotation.y=-k*.89;
  box(q,ink,0,6,0,.62,15,.66);
  box(q,pink,0,5,.36,.18,9,.04,0,-1);
  web(q,k*2.57,5,.32,4.11,ice,9);
  rod(unit,steel,[9.3*k,10,0],[6.5*k,15.63,0],.29);
 }
 box(unit,ink,0,15.52,0,14,.76,.54);
 web(unit,0,10.81,.4,5.44,lit);
 batch(unit);
 const nets=[.039,.109,.26,.49,.528,.683,.761,.878,.946].map(u=>{
  const mark=u*length,g=along(root,mark);
  g.data=unit.data;g.range=178;
  return {mark,g}
 });
 return s=>{for(const {mark,g} of nets)g.visible=clearOfCamera(s,mark)}
}

// The return bridge is flanked by raised commuter tracks. Each harbour
// crossing starts and ends inside a covered terminal.
function monorail(root){
 const track=group(root),car=group(null);
 for(const x of railAxes){
  box(track,steel,x,14,-348,4,1.3,366);
  box(track,aqua,x,14.12,-348,4.12,.28,366,0,-1);
  for(let z=-505;z< -155;z+=34)box(track,ink,x,-6,z,2.52,40,2.5);
  for(const j of sides){
   const station=group(root,x,0,-348+j*149);
   box(station,steel,0,-19,0,14,66,68);
   box(station,ink,0,20,0,16,2,68);
   box(station,aqua,0,20.1,0,16.1,.4,68.14,0,-1);
   box(station,ink,0,16,j*33.66,14,7,.6);
   for(const k of sides){
    box(station,steel,k*5.13,16,0,3.74,6,68);
    box(station,red,k*7.1,16,0,.3,1.1,68);
    box(station,gold,k*4,16,-j*34.05,.48,6,.19,0,-1);
    for(let i=0;i<11;i++)box(station,ink,k*7.18,16,i*6-30,.42,5.9,1.46)
   }
   batch(station).range=240
  }
 }
 batch(track);
 box(car,lit,0,1.72,0,3.88,3.46,14.2,.27);
 box(car,0x0e4366,0,2,0,3.98,1.39,14.3,.13);
 box(car,red,0,.78,0,4,.63,14.36,.14);
 for(const k of sides){
  box(car,gold,k*1.31,.94,7.23,.62,.32,.13,0,-1);
  for(let j=-2;j<=2;j++)box(car,lit,k*2.01,2,j*2.65,.11,1.48,.22)
 }
 batch(car);
 const trains=railAxes.map((x,i)=>{
  const g=group(root,x,14.75);g.rotation.y=i?0:PI;
  for(let i=0;i<4;i++)stamp(g,car,V(0,0,-15*i),0,1,202);
  return g
 });
 return t=>trains.forEach((g,i)=>{g.position.z=-348+(i?1:-1)*(((t*34+147*i)%298)-124)})
}

function planetarium(root){
 const g=along(root,.357*length,-29,-8);
 g.rotation.set(0,0,0);
 cyl(g,steel,0,-51,0,14,107,11,12);
 for(let i=0;i<4;i++)cyl(g,i%2?pink:ink,0,i*1.9,0,13,1.8,13,14);
 ball(g,0x224b99,0,6,0,12,12,12,.38,14);
 for(let j=0;j<5;j++)ring(g,aqua,0,6,0,12,.24,-1,24).rotation.y=j*PI/5;
 const globe=group(g,0,24,0);
 ball(globe,gold,0,0,0,4.54,4.54,4.54,.31,14);
 ring(globe,lit,0,0,0,7.25,.6,-1,30).rotation.set(1.21,.2,-.56);
 ring(globe,pink,0,0,0,8.52,.23,-1,30).rotation.set(1.21,.2,-.56);
 batch(g).range=258
}

export function jesseWorld(root){
 const rand=seeded(2817);
 road(root);skyline(root,rand);harbour(root,rand);planetarium(root);banner(root);
 relays(root);tunnel(root);
 const nets=streetNets(root);
 const trains=monorail(root),team=crew(root);
 for(const [u,k,msg,col] of [[.024,1,'JESSE',gold],[.102,-1,'WEBS',aqua],[.266,1,'THWIP!',gold],
  [.423,-1,'WEBS',pink],[.541,1,'JESSE',gold],[.723,-1,'THWIP!',pink],[.85,-1,'WEBS',aqua],[.972,1,'JESSE',gold]]){
  comic(root,u,k,msg,col)
 }
 const hazards=webOpponents(root);
 return {intro:team.intro,backdrop:team.backdrop,update(s,t,kart,home,cockpit,q,high,boosts){
  trains(t);nets(s);team.update(s,t,high,q);hazards(t,q,high,boosts)
 }}
}
