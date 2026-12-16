// Web City. Two rooftop districts, a double span over the harbour and a
// monorail sprint. The Web Crew are original animal rescue robots.
import {V,group,box,cyl,ball,rod,ring,faces,quad,batch,shade,PI,TAU} from './render.js';
import {frame,length,bend,along,d2} from './track.js';
import {ribbonBatch,seeded,stamp} from './ribbons.js';
import {webHazards} from './jessepath.js';
const ink=0x15163c,steel=0x373469,ice=0xb5f8ff,lit=0xfff8da;
const gold=0xffbd26,aqua=0x30eff7,pink=0xff4187,red=0xf14230,lime=0xbbfb31;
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
 const p=group(null),tints=[aqua,pink,gold,0x9fbaff,0x5bfff1,0xf289c1],t=tints[i%6];
 const a=[0x2c2665,0x452562,0x302751,0x223165][i%4],b=i%2?0x2c1f4d:0x171c4c;
 const w=i%2?18:21,half=w*.5;
 box(p,b,0,-69,0,w,138,w,0,0);
 for(let side=0;side<4;side++){
  const face=group(p);face.rotation.y=PI*.5*side;
  function rect(x,y,sx,sy,c,z=.05){
   quad(face,c,[x,y,half+z],[x+sx,y,half+z],[x+sx,y+sy,half+z],[x,y+sy,half+z])
  }
  for(let j=0;j<15;j++){
   const v=-3.5-j*3.8;
   if(i%3===0){
    rect(-half+.65,v,w-1.3,2.45,j%4?a:0x655c96);
    if(rand()<.5)rect(rand()*9-7,v+.11,4.8,2.2,rand()<.5?t:lit,.1)
   }else{
    for(let k=0;k<4;k++){
     const col=rand()<.22?(rand()<.6?t:0xffcd84):a;
     rect(-half+.77+k*w/4,v,w/4-1.18,i%2?2.25:2.95,col)
    }
   }
  }
  for(const k of sides)rect(k*(half-.57),-36,.24,36,i%2?t:0x716096,.16);
 }
 box(p,a,0,-.12,0,w+.46,.83,w+.46);
 box(p,t,0,-.61,0,w+.53,.31,w+.53,0,-1);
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
  cyl(p,0x995045,3,6,-3,3.87,6.4,3.87,10);
  for(let j=0;j<3;j++)cyl(p,ink,3,3.5+j*2.5,-3,3.96,.32,3.96,10);
  cyl(p,0x633860,3,10,-3,4.2,2,.17,10)
 }else{
  box(p,a,2,2.5,1,11,5,10);
  for(let j=0;j<3;j++)box(p,steel,2,1+j*1.3,6.08,10,.64,.2);
  box(p,ink,-6,6,-4,.39,12,.39);ball(p,pink,-6,12,-4,.47,.47,.47,-1,6)
 }
 return batch(p)
}
function skyline(root,rand){
 const shapes=Array.from({length:12},(_,i)=>tower(i,rand));
 for(let x=-153;x<670;x+=27)for(let z=-772;z<262;z+=27){
  if(z< -242&&z> -450)continue;
  const d=d2(x,z);
  if(d<25**2||d>166**2)continue;
  const high=z< -450?27:0;
  const y=high-15+rand()*(d<50**2?49:82);
  const shape=shapes[Math.floor(rand()*12)],scale=.89+rand()*.19;
  if(z>=-544&&z<=-152&&railAxes.some(axis=>abs(x-axis)<21))continue;
  stamp(root,shape,V(x,y,z),0,scale,262)
 }
 // Dark recessed streets, with a lit chain of yellow city cabs down below.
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

const font={
 A:['010','101','111','101','101'],B:['110','101','110','101','110'],
 C:['111','100','100','100','111'],E:['111','100','110','100','111'],
 I:['111','010','010','010','111'],J:['111','001','001','101','111'],
 O:['111','101','101','101','111'],P:['111','101','111','100','100'],
 S:['111','100','111','001','111'],T:['111','010','010','010','010'],
 W:['10001','10001','10101','10101','01010'],Y:['101','101','010','010','010'],
 Z:['111','001','010','100','111'],'!':['1','1','1','0','1'],' ':['0','0','0','0','0']
};
function lettering(g,msg,x,y,z,scale,tint){
 const width=[...msg].reduce((w,c)=>w+font[c][0].length+1,-1);
 let offset=x-width*scale*.5;
 for(const c of msg){
  font[c].forEach((row,j)=>{
   for(const m of row.matchAll(/1+/g)){
    const a=offset+m.index*scale,b=a+scale*m[0].length,h=y+(2.5-j)*scale;
    quad(g,tint,[a,h,z],[b,h,z],[b,h-1.01*scale,z],[a,h-1.01*scale,z])
   }
  });
  offset+=(font[c][0].length+1)*scale
 }
}
function banner(root){
 const line=along(root,14);
 for(let j=0;j<3;j++)for(let i=0;i<24;i++)
  box(line,(i+j)%2?lit:ink,(i-11.5)*.5,.02,(j-1)*.5,.501,.014,.501,0,-1);
 batch(line).range=126;
 const g=along(root,14,0,-1.18);
 for(const k of sides){
  box(g,ink,k*7.69,3.45,0,.83,6.9,1.1);
  box(g,pink,k*7.69,3.45,.58,.41,6.9,.12,0,-1);
  for(let j=0;j<3;j++)box(g,gold,k*7.69,1.47+.58*j,.67,.7,.26,.1,0,-1);
 }
 box(g,ink,0,7.43,0,16.5,3.3,1.15);
 box(g,aqua,0,5.88,0,16.74,.23,1.22,0,-1);
 box(g,pink,0,9.04,0,16.74,.23,1.22,0,-1);
 lettering(g,'WEB CITY',0,7.46,.63,.44,gold);
 batch(g).range=240;
}
function comic(root,u,k,label,tint){
 const q=along(root,u*length,k*12.1,5.15);
 q.rotation.y-=k*.55;q.rotation.z-=k*.18;
 const star=(w,h,z,col)=>{
  const points=[[0,0,z]],idx=[];
  for(let i=0;i<28;i++){
   const r=i%2?.71:1;
   points.push([r*w*cos(i*TAU/28),r*h*sin(i*TAU/28),z]);
   idx.push(0,i+1,(i+1)%28+1)
  }
  faces(q,col,points,idx)
 };
 star(6,4,0,ink);star(5.5,3.65,.09,tint);
 lettering(q,label,0,0,.14,label.length>4?.31:.41,ink);
 batch(q).range=160
}

// Oversized ceramic shells, little articulated metal boots and a scarf.
// Fox, rabbit and owl use different ears, muzzles and illuminated faceplates.
function hero(id){
 const g=group(null),colour=[0xff761b,0x9d50ed,0x07b6ac][id],accent=[aqua,gold,pink][id];
 const sphere=(c,x,y,z,r,h,d)=>ball(g,c,x,y,z,r,h,d,.22,10);
 for(const k of sides){
  quad(g,accent,[0,.3,-.52],[k*.35,.61,-.48],[k*1.54,.15,-2.53],[k*.26,.21,-2.15]);
  rod(g,ink,[.31*k,-.37,0],[.66*k,-1.03,.43*k],.21);
  sphere(colour,k*.68,-1.12,.52*k,.34,.36,.51);
  sphere(lit,k*.67,-1.24,.52*k+.11,.31,.19,.52)
 }
 sphere(ink,0,0,0,.87,.86,.63);
 sphere(colour,0,.04,.09,.79,.79,.63);
 box(g,accent,0,.05,.735,.49,.49,.09,0,-1).rotation.z=PI*.25;
 cyl(g,accent,0,.54,0,.85,.27,.87,12);
 rod(g,ink,[-.51,.25,0],[-1.31,-.11,.21],.21);
 sphere(accent,-1.31,-.12,.2,.37,.32,.34);
 rod(g,ink,[.52,.27,0],[1.38,1.72,.09],.21);
 sphere(accent,1.36,1.72,.09,.35,.36,.39);
 sphere(colour,0,1.51,0,1.23,1.04,.99);
 sphere(ink,0,1.48,.47,1.14,.81,.63);
 for(const k of sides){
  if(id===1){
   sphere(colour,k*.62,2.79,.06,.35,.96,.29).rotation.z=-k*.23;
   sphere(0xff9ebf,k*.64,2.85,.21,.2,.71,.19).rotation.z=-k*.23
  }else{
   const h=id===0?1.03:.52;
   cyl(g,colour,k*.82,2.11+h*.31,0,.51,h,.04,6).rotation.z=-k*.41;
   faces(g,id?gold:ink,[[k*1.12,2.13+h*.66,.14],[k*.63,2.02,.45],[k*1.01,2,.34]],[0,1,2])
  }
  if(id===2)ring(g,gold,k*.48,1.54,1.02,.432,.074,-1,12);
  sphere(accent,k*.45,1.58,1.012,.205,.31,.115);
  sphere(lit,k*.45-.053,1.71,1.113,.079,.089,.047);
  if(id!==2)sphere(lit,k*.21,1.09,1.01,.32,.216,.155);
 }
 if(id===2)cyl(g,gold,0,1.23,1.1,.04,.42,.25,5);
 else sphere(ink,0,1.23,1.17,.15,.11,.1);
 return batch(g)
}
function rescue(root,u,id,k,model){
 const g=along(root,u*length);
 const frame=group(g),tint=[0xff761b,0x9d50ed,0x07b6ac][id];
 // The low point of the arc clears even the tallest avatar.
 const cable=15.6,anchor=22.8;
 box(frame,ink,k*10,9,0,1.1,28,1);
 box(frame,tint,k*10,11,.54,.46,22,.12,0,-1);
 box(frame,steel,k*8.5,anchor,0,4.1,1.22,1.2);
 rod(frame,ink,[k*10,anchor-3,0],[k*6.8,anchor,0],.23);
 web(frame,k*12,11,.55,3.71,ice,8);
 batch(frame).range=205;
 const swing=group(g,k*6.8,anchor,0);
 rod(swing,lit,[0,0,0],[0,-cable,0],.064,-1,5);
 for(let i=0;i<3;i++)rod(swing,ice,[k*(1+i),i-2,0],[0,-4.1,0],.032,-1,4);
 batch(swing).range=178;
 const arm=group(swing,0,-cable,0),scale=1.09;
 const unit=stamp(arm,model,V(-k*1.36*scale,-1.72*scale,-.09*scale),0,scale,152);
 unit.scale.x*=k;
 return (s,t)=>{
  swing.visible=clearOfCamera(s,u*length);
  const theta=t*1.75+u*18;
  swing.rotation.z=-k*(.185+.221*sin(theta));
  swing.rotation.x=.12*cos(theta);
  arm.rotation.z=-swing.rotation.z*.49;
  arm.rotation.y=-k*(.21+.17*sin(theta+.32))
 }
}

// Malfunctioning harbour robots. Warning marks line up with each kart's
// simulated lane, regardless of render speed or a player's connection.
function rogue(root,h,i){
 const g=along(root,h.u*length,h.x),warning=group(g),id=i%3;
 const armour=[0x9f2fd2,0xff6f18,0xed3062][id],core=[lime,0xff3744,0xffdc44][id];
 shade(warning,0,.095,0,1.89,1.54,.69);
 for(const k of sides){
  box(warning,pink,k*1.65,.085,0,.14,.045,3.51,0,-1);
  for(let j=0;j<3;j++)box(warning,gold,k*.77,.11,2.17+j*.81,1.47,.05,.36,0,-1).rotation.y=k*.32;
 }
 batch(warning).range=130;
 const bot=group(g);
 const bulb=(c,x,y,z,r,rh,d)=>ball(bot,c,x,y,z,r,rh,d,.19,10);
 bulb(ink,0,0,0,1.37,1.05,.96);
 bulb(armour,0,.16,0,1.34,.99,.95);
 bulb(ink,0,.135,.43,1.21,.73,.66);
 for(const k of sides){
  box(bot,core,k*.41,.27,1.05,.65,.23,.14,0,-1).rotation.z=k*.46;
  if(id===0){
   // A construction claw with double pincers.
   rod(bot,ink,[.68*k,.09,0],[1.61*k,-.21,.16],.22);
   bulb(armour,k*1.64,-.2,.18,.39,.46,.42);
   for(const j of sides)rod(bot,lime,[k*1.64,-.1,.25],[k*(1.64+j*.33),-.68,.61],.103);
   cyl(bot,armour,k*.81,1,0,.32,1,.01,6).rotation.z=-k*.36
  }else if(id===1){
   cyl(bot,ink,k*1.44,.04,0,.56,.61,.56,9);
   cyl(bot,gold,k*1.44,.36,0,.59,.14,.59,9,-1);
   rod(bot,steel,[k*.47,.6,0],[k*1.57,1.07,0],.11);
   bulb(red,k*1.57,1.07,0,.19,.21,.19)
  }else{
   for(let j=0;j<3;j++){
    const a=[k*(.7+j*.5),-.84+j*.36,.4-j*.23];
    rod(bot,ink,[k*.54,-.18,0],a,.19);
    bulb(core,...a,.25,.25,.23)
   }
   if(k===1)ring(bot,core,0,.94,0,.65,.115,-1,14).rotation.x=PI/2
  }
 }
 for(let j=-1;j<=1;j++)box(bot,lit,j*.23,-.34,1.01,.17,.15,.09,0,-1);
 batch(bot).range=174;
 let hit=-Infinity,spent=false;
 return (t,q)=>{
  const used=!!(q?.webMask&(1<<i));
  if(used&&!spent)hit=t;
  spent=used;
  const phase=t*3.54+i*2,age=t-hit;
  const kick=age>=0&&age<.86?sin(PI*age/.86):0;
  bot.position.y=1.53+.16*sin(phase)+kick*5.5;
  bot.rotation.z=.14*cos(phase*.77)+(kick?TAU*age/.86:0);
  bot.rotation.y=.27*sin(phase*.43)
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
 const nets=[.039,.109,.26,.363,.39,.415,.49,.528,.683,.761,.878,.946].map(u=>{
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
 const nets=streetNets(root);
 const trains=monorail(root),models=[0,1,2].map(hero);
 const swings=[.029,.084,.13,.196,.277,.35,.446,.512,.601,.704,.804,.91,.987]
  .map((u,i)=>rescue(root,u,i%3,i%2?1:-1,models[i%3]));
 for(const [u,k,msg,col] of [[.024,1,'JESSE',gold],[.116,-1,'ZIP!',aqua],[.297,1,'ZAP!',gold],
  [.429,-1,'ZIP!',pink],[.541,1,'JESSE',gold],[.728,-1,'ZAP!',pink],[.85,-1,'ZIP!',aqua],[.972,1,'JESSE',gold]]){
  comic(root,u,k,msg,col)
 }
 const drones=webHazards.map((h,i)=>rogue(root,h,i));
 return {update(s,t,kart,home,cockpit,q){
  trains(t);nets(s);
  for(const swing of swings)swing(s,t);
  for(const drone of drones)drone(t,q)
 }}
}
