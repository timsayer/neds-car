// A floodlit twin-bowl stunt arena. Keep every solid object clear of both
// branches at the at-grade diamond. The yellow box is paint, not a pad.
import {PI,TAU,group,box,ball,cyl,ring,rod,batch,V} from './render.js';
import {length,frame,along} from './track.js';
import {seeded,ribbonBatch,stamp} from './ribbons.js';
import {sign} from './roadsigns.js';
import {eight,atCross} from './eight.js';
const ink=0x121236,steel=0x354679,hot=0xff3365,ice=0x39f4ff,gold=0xffcb35,white=0xfffbe9,blue=0x3770fb,purple=0x9840ed;
const both=[-1,1];
function light(p,c,x,y,z,w,h,d){return box(p,c,x,y,z,w,h,d,0,-1)}
function road(root){
 const n=672,r=ribbonBatch(root,670);
 let a=frame(0);
 for(let j=1;j<=n;j++){
  const s=(j-.5)*length/n,b=frame(length*j/n),band=r.between(a,b);
  const centre=eight.cross.some(c=>Math.abs(c-s)<21);
  const warm=s>eight.cross[0]&&s<eight.cross[1],c=warm?hot:ice;
  band(-8.6,8.6,0,0,0x363750,centre?-1:-1.23);
  if(!centre){
   if(j%7<3)band(-.094,.094,.026,.026,white);
   for(const k of both){
    const stripe=(x,w,y,col)=>band(k*x,k*(x+w),y,y,col);
    stripe(7.53,.16,.022,white);
    stripe(7.88,.72,.023,j%4<2?white:warm?hot:blue);
    band(k*8.6,k*8.6,-.52,1.03,ink);
    stripe(8.6,.48,1.04,steel);
    band(k*8.61,k*8.61,.72,.94,c);
    band(k*8.61,k*8.61,.12,.31,warm?0xcd2443:0x1f74c3);
    band(k*9.08,k*9.08,-.34,1,steel);
    stripe(9.1,4.26,-.1,j%12<6?0x202048:0x2c245f);
    stripe(13.1,.54,-.08,c);
    stripe(9.26,.46,-.068,c)
   }
  }
  a=b
 }
 r.finish();
 const pad=group(root);
 box(pad,0x3c3a4a,0,-.126,0,43,.208,39);
 // Diamond lattice clipped to the crossing, plus four sets of stop bars.
 for(const k of both)for(let j=-4;j<=4;j++){
  const a=group(pad,j*1.85,.029,0);a.rotation.y=k*.61;
  light(a,gold,0,0,0,.19,.026,17.5-Math.abs(j)*1.76);
 }
 for(const c of eight.cross)for(const k of both){
  const b=along(pad,c+k*16.9);
  for(let i=-5;i<=5;i++)light(b,gold,1.34*i,.037,0,1,.036,.43)
 }
 batch(pad);
 const grid=along(root,14),arch=group(grid);
 for(let i=-8;i<8;i++)for(let j=0;j<3;j++)light(arch,(i+j)%2?white:ink,i+.5,.035,j-1,1,.033,1);
 for(const k of both){
  box(arch,ink,k*9.55,5,0,2.2,10,2);
  for(let j=0;j<6;j++)light(arch,j%2?white:k<0?ice:hot,k*9.5,1.2+j*1.2,1.04,1.49,.47,.1).rotation.z=k*.26;
  light(arch,k<0?ice:hot,k*8.43,4.19,0,.12,8.46,1.79);
  const name=sign(grid,'CRASH EIGHT',20.2,3.67,ink,white);name.position.set(0,10.12,k*1.13);name.rotation.y=k<0?PI:0
 }
 box(arch,steel,0,10.12,0,21.4,4.15,2.18);
 for(let j=-2;j<3;j++)light(arch,0x7aff80,j*1.29,7.71,.72,.94,.44,.43);
 batch(arch)
}
function stand(){
 const g=group(),rng=seeded(8377),hues=[ice,hot,gold,blue,purple,white,0x50ffa2];
 box(g,ink,0,3.5,-4.7,27,7.6,3);
 for(let j=0;j<6;j++){
  const y=j*1.05+1.48,z=4.6-j*1.62;
  box(g,steel,0,y-.51,z,27.1,1.08,1.7);
  for(let i=-11;i<=11;i++){
   if(!i||rng()<.15)continue;
   const x=i*1.13,c=hues[Math.floor(rng()*hues.length)];
   box(g,c,x,y+.51,z,.7,1,.52);
   box(g,rng()<.5?0xa96245:0xffb78e,x,y+1.23,z,.49,.53,.48);
   if(rng()>.54)box(g,rng()>.5?ink:c,x,y+1.51,z+.06,.57,.15,.65);
   if(rng()>.68)for(const k of both)box(g,c,x+.43*k,y+.97,z,.17,.77,.21).rotation.z=-k*.41
  }
 }
 for(const k of both){
  box(g,steel,k*12,5,-5,.66,11,.51);
  rod(g,white,[k*12,7.1,-5],[k*12,11.6,4.4],.106);
 }
 box(g,ink,0,11.18,0,27.2,.67,13.1).rotation.x=-.092;
 light(g,white,0,11.58,6.53,27.2,.23,.28);
 box(g,ink,0,1,5.62,27.1,2.14,.6);
 return batch(g)
}
function flood(){
 const p=group();
 for(const k of both)rod(p,steel,[k*1.6,0,0],[k*.92,21,0],.21);
 for(let j=0;j<7;j++)rod(p,steel,[j%2?-1:1,j*3,0],[j%2?1:-1,j*3+3,0],.12);
 box(p,ink,0,21,0,8.5,4,.66);
 for(let i=-3;i<=3;i++)for(let j=-1;j<=1;j++)light(p,white,i*1.15,21+j*1.19,.51,1,.96,.4);
 return batch(p)
}
function arrow(){
 const p=group();
 box(p,ink,0,0,0,6.6,3.8,.42);
 for(const x of [-2,0,2])for(const j of both)light(p,gold,x,j*.68,.24,1.93,.63,.16).rotation.z=-j*.79;
 return batch(p)
}
function arena(root){
 const seats=stand(),lamp=flood(),turn=arrow(),flags=[];
 const field=group(root);
 // Subdivide the infield so the software renderer shades each tile at
 // the correct distance. The lanes stand out even at the far side.
 const ground=ribbonBatch(root,575);
 for(let i=-40;i<40;i++)for(let j=-26;j<26;j++){
  const x=i*10,z=j*10,c=(i+j)%2?0x181836:0x161733;
  ground.face(V(x,-.3,z),V(x+10,-.3,z),V(x+10,-.3,z+10),V(x,-.3,z+10),c)
 }
 ground.finish();
 for(let j=0;j<56;j++){
  const t=j*TAU/56,x=220*Math.cos(t),z=104*Math.sin(t),yaw=Math.atan2(-x*.473*.473,-z);
  const section=stamp(root,seats,V(x,0,z),yaw,1,465);
  section.scale.x=Math.hypot(220*Math.sin(t),104*Math.cos(t))*TAU/(56*27.1)*1.01;
  if(j%3===0)stamp(root,lamp,V(x*.91,0,z*.91),yaw,1.37,440);
  const paint=j%4===0?hot:j%4===1?ice:j%4===2?gold:purple;
  light(field,paint,x,12,z,26*section.scale.x,.33,.43).rotation.y=yaw;
  if(j%3===1){
   cyl(field,steel,x,15,z,.1,9);
   const flag=group(root,x,18,z);
   light(flag,paint,2.1,0,0,4.2,2.25,.13);
   for(let y=0;y<3;y++)for(let m=0;m<5;m++)if((m+y)%2)light(flag,white,m*.84+.42,.75*(y-1),0,.84,.75,.16);
   batch(flag);flags.push({flag,yaw})
  }
 }
 for(let j=0;j<2;j++){
  const side=j?1:-1,c=j?ice:hot;
  const apex=eight.cross[j]+length*.25;
  for(let d=-85;d<=75;d+=16){
   const f=frame(apex+d),p=f.at(side*10.63,3.17);
   const chevron=stamp(root,turn,p,f.yaw-side*.96,1,175);
   if(j)chevron.rotation.z=PI;
   cyl(field,steel,p.x,1.64,p.z,.17,3.25)
  }
  const x=-side*104;
  cyl(field,ink,x,.16,0,32,1,31.4,48);
  for(const r of [14,22,30])ring(field,c,x,.71,0,r,.33,-1,48).rotation.x=PI/2;
  cyl(field,steel,x,4.5,0,6,8,3,12);
  const emblem=group(root,x,20,0);
  for(const k of both){
   ring(emblem,ink,0,k*6,0,6.21,2.18,.1,32);
   for(const z of both)ring(emblem,c,0,k*6,z*1.98,6.21,.81,-1,32);
  }
  batch(emblem);flags.push({flag:emblem,spin:side});
  for(const k of both){
   const panel=group(root,x,6,k*22);panel.rotation.y=k<0?PI:0;
   sign(panel,j?'ICE BOWL':'FIRE BOWL',29,6.8,ink,c);
   for(const l of both)box(field,steel,x+l*10,1.36,k*22,.62,3.42,.62);
  }
 }
 batch(field);
 return flags
}
function signals(root){
 const poles=group(root),lamps=[];
 for(const cross of eight.cross)for(const k of both){
  const b=along(poles,cross-27,k*9.9);
  box(b,ink,0,3.21,0,.44,6.71,.44);
  box(b,ink,0,5.22,0,3.24,3.24,.53).rotation.z=PI/4;
  for(const j of both)light(b,gold,0,5.22,.31,.51,3.1,.2).rotation.z=j*PI/4;
  for(const j of both){
   const lamp=along(root,cross-27.5,k*9.9+j*.68,8.1);
   ball(lamp,hot,0,0,0,.58,.58,.58,-1,9);
   batch(lamp);lamps.push({lamp,cross,j})
  }
 }
 batch(poles);return lamps
}
export function eightWorld(root){
 road(root);
 const flags=arena(root),lamps=signals(root);
 return {backdrop:{tour:true,sky:[[36,18,96],[133,80,206],[255,124,134],[255,195,91]],night:.16},
  // Reveal how the two approaches cross before dropping to the grid.
  intro(camera,elapsed,practice){
   if(practice||elapsed>=2.21)return false;
   const u=Math.max(0,(elapsed-.54)/1.67),v=u*u*(3-2*u);
   const target=camera.position.clone(),rotation=camera.quaternion.clone();
   const y=Math.max(191,377/camera.aspect);
   camera.position.set(-3-22*u,y,39+25*u);
   camera.lookAt(0,0,0);
   camera.position.lerp(target,v);camera.quaternion.slerp(rotation,v);
   camera.fov=61+(camera.fov-61)*v;
   return true
  },
  update(t,q,home,cockpit,driving,fx,run){
   for(const {flag,yaw,spin} of flags)flag.rotation.y=spin?spin*t*.67:yaw+.34*Math.sin(t*4+yaw);
   for(const {lamp,cross,j} of lamps){
    const busy=run?.field.some(c=>c!==q&&!c.dnf&&c.finish==null&&atCross(q,c,92)&&Math.abs(q.s-cross)<92);
    lamp.visible=!!busy||j*Math.sin(t*7)>0
   }
  }
 }
}
