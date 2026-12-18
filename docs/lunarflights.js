// Small, shared saucers. The canopy, lights and tractor cones are genuine
// depth-tested geometry so the same flight reads from all four cameras.
import {group,box,cyl,rod,ball,faces,PI,TAU,batch,V,clamp} from './render.js';
import {frame,ramps,length,wrap} from './track.js';
import {stamp} from './ribbons.js';
const {cos,sin}=Math;
const ink=0x15132e,alloy=0xbdcfea,white=0xfaffff;
const palette=[
 {hull:0x3569f2,edge:0x32f6ff,pilot:0xa5f44b},
 {hull:0xbc2782,edge:0xff61ac,pilot:0x63e8ff},
 {hull:0xe86c24,edge:0xffca35,pilot:0xd39aff}
];
function glow(o,a){
 o.alpha=new Float32Array(o.geo.attributes.position.count).fill(a);return o
}
function vessel({hull,edge,pilot},small){
 const g=group(null),res=small?12:26;
 const band=(c,y,r,y2,r2,lustre=.13)=>cyl(g,c,0,(y+y2)*.5,0,r,y2-y,r2,res,lustre);
 // Stacked bevels frame a spinning belt of navigation lights.
 band(ink,-1.78,2.04,-.78,5.67);
 band(hull,-.78,5.67,-.34,6.08);
 band(ink,-.34,6.08,.24,6.08);
 band(edge,.24,6.13,.39,6.12,-1);
 band(alloy,.39,6.12,.92,4.06,.35);
 band(hull,.92,4.07,1.18,3.14);
 band(ink,1.18,3.2,1.43,3.14);
 band(edge,-1.94,1.92,-1.65,2.22,-1);
 band(white,-2.03,1.42,-1.94,1.92,-1);
 if(small){
  ball(g,0x67e0ff,0,1.4,0,3,2.36,3,.46,11);
  return batch(g)
 }
 // The driver's bright forehead, eyes and glints remain visible at speed.
 ball(g,pilot,0,2.8,.23,1.71,1.46,1.44,.21,16);
 for(const k of [-1,1]){
  ball(g,ink,k*.68,2.82,1.39,.5,.69,.29,.23,11).rotation.z=-k*.29;
  ball(g,white,k*.68-.11,3.1,1.64,.13,.15,.075,-1,7);
  rod(g,pilot,[k*.58,3.9,.13],[k*1.04,4.5,.2],.08,.17,6);
  ball(g,edge,k*1.04,4.5,.2,.23,.23,.23,-1,7);
  rod(g,ink,[0,2.08,1.48],[k*.24,2.16,1.48],.056,-1,6);
  ball(g,pilot,k*1.58,1.62,1.63,.35,.25,.32,.15,8)
 }
 // Thin cyan glass with a painted crescent that catches the light at distance.
 glow(ball(g,0x7ce6ff,0,1.51,0,3.04,3.51,3.04,.51,17),.125);
 ball(g,white,-1.83,3.81,1.47,.21,.71,.15,-1,8).rotation.z=-.57;
 ball(g,white,-2.15,3.13,1.62,.13,.16,.11,-1,6);
 return batch(g)
}
function belt({edge}){
 const g=group(null);
 for(let i=0;i<16;i++){
  const r=group(g);r.rotation.y=i*TAU/16;
  box(r,i%4?edge:white,0,-.07,6.102,i%4?1.2:1.63,.28,.1,0,-1);
  if(i%2)ball(r,edge,0,-1.29,4.27,.42,.29,.42,-1,7)
 }
 return batch(g)
}
function ray(c){
 const g=group(null),v=[],a=[],tri=[];
 const n=16;
 for(const [y,r,opacity] of [[0,1.44,.41],[-.45,3.09,.19],[-1,5.86,0]]){
  for(let i=0;i<n;i++){
   const phi=i*TAU/n;
   v.push([r*cos(phi),y,r*sin(phi)]);a.push(opacity)
  }
 }
 for(let i=0;i<n*2;i++){
  let j=(i+1)%n+Math.floor(i/n)*n;tri.push(i,j,i+n,j,j+n,i+n)
 }
 faces(g,c,v,tri).alpha=a;return batch(g)
}
// Two flights launch as the karts cross their respective craters. The support
// gantry stays behind. A long exhaust plume clears the pad as the ship rises.
function spaceport(root,index){
 const {hull,edge}=palette[index?0:1],base=group(root,index?468:60,-4,index?-51:-429);
 base.rotation.y=index?PI:0;
 const pad=group(base),rocket=group(base),flame=group(base);
 cyl(pad,0x555579,0,-18,0,26,35,16,16);
 cyl(pad,ink,0,-.39,0,17,1.75,17,16);
 cyl(pad,edge,0,.56,0,17.2,.31,17.2,16,-1);
 cyl(pad,0x495173,0,1.05,0,17,.7,15,16);
 for(let k of [-1,1]){
  box(pad,alloy,k*12.7,16,0,.56,31,.68);
  box(pad,hull,k*10.1,16,0,.59,31,.68);
  box(pad,ink,k*11.4,31,0,3.6,.67,2);
  ball(pad,edge,k*11.4,31.7,0,.54,.54,.54,-1,7);
  for(let i=0;i<9;i++){
   box(pad,alloy,k*11.4,3.25+3.16*i,0,.35,4.18,.38).rotation.z=(i%2?1:-1)*.72;
   if(i%3===2)box(pad,edge,k*11.4,4.65+3.16*i,.61,3.32,.39,.41,0,-1)
  }
  for(let t of [7,20,25])box(pad,ink,k*9.2,t,0,6,.84,1.25);
  const tank=group(rocket,k*4.34,0,0);
  cyl(tank,hull,0,10,0,1.43,14.5,1.43,12);
  cyl(tank,white,0,18.98,0,1.43,3.46,.25,12);
  cyl(tank,white,0,5.75,0,1.47,1.16,1.47,12);
  cyl(tank,ink,0,2.64,0,1.64,1.65,.96,12);
  cyl(flame,edge,k*4.34,-4.4,0,.06,8.9,1.09,9,-1)
 }
 cyl(rocket,0x464467,0,3.92,0,3.67,4.62,2.54,16);
 cyl(rocket,white,0,14,0,3.52,18.5,3.52,21,.42);
 for(const y of [6,18,22.8])cyl(rocket,hull,0,y,0,3.58,1.1,3.58,21);
 cyl(rocket,ink,0,20.4,0,3.58,2.68,3.58,21);
 for(let j=0;j<11;j++){
  const p=group(rocket);p.rotation.y=j*TAU/11;
  box(p,edge,0,20.4,3.61,1.36,1.59,.2,0,-1)
 }
 cyl(rocket,white,0,25.5,0,3.52,4.7,2.26,21);
 cyl(rocket,hull,0,30.73,0,2.26,5.82,.07,21);
 ball(rocket,white,0,32.86,0,.38,.72,.38,.31,7);
 cyl(flame,0xffac26,0,-6,0,.03,15,3.42,11,-1);
 cyl(flame,0xffec78,0,-3.11,0,.38,8.6,3.8,11,-1);
 cyl(flame,white,0,-1.73,0,.49,5.8,3.92,11,-1);
 batch(pad).range=482;batch(rocket).range=480;batch(flame).range=330;
 pad.facade=rocket.facade=flame.facade=true;
 const launch=ramps[index]+52;
 return (t,q)=>{
  const approach=wrap(q.s-launch+length*.5)-length*.5,u=clamp(approach/105);
  // Continue out past the draw distance even if an expert hits maximum
  // speed. Reset only on the far side of the circuit.
  const rise=approach>760?0:98*(Math.max(0,approach)/105)**2;
  rocket.position.y=rise;
  flame.visible=approach> -16&&rise<330&&approach<760;
  if(flame.visible){
   flame.position.y=rise+1.79;
   flame.scale.y=(.06+1.31*u)*clamp((approach+16)/16)*(1+.055*sin(t*19))
  }
 }
}
export function flights(root){
 const templates=palette.map(c=>({disc:vessel(c,false),wing:vessel(c,true),belt:belt(c),ray:ray(c.edge)}));
 const fleet=ramps.map((_,i)=>spaceport(root,i)),pilots=[];
 function craft(index,k,small=false){
  const t=templates[index],o=group(root);o.scale.setScalar(k);
  const hull=stamp(o,small?t.wing:t.disc,V(),0,1,small?316:395);
  if(!small)pilots.push({o,hull,near:t.disc.data,far:t.wing.data});
  const lights=small?null:stamp(o,t.belt,V(),0,1,177);
  return {o,lights}
 }
 // Moving formations arc across the road, with the wingmen banking a
 // moment later than the leader. Heights clear the gates even at full tilt.
 for(const [s,index,radius,altitude,wings] of [
  [57,0,23,12,2],[470,1,31,15,0],[623,2,34,18,2],
  [891,0,33,17,2],[1032,1,35,18,0],[1460,2,26,16,2],
  [1586,0,28,17,0],[1896,1,33,17,2],[2018,2,27,15,0]
 ]){
  const base=frame(s),yaw=base.yaw,u=V(cos(yaw),0,-sin(yaw)),d=V(-sin(yaw),0,-cos(yaw));
  for(let i=0;i<=wings;i++){
   const {o,lights}=craft((index+i)%3,i?.65:s===57?1.32:1.12,i>0);
   const side=i===1?-1:i===2?1:0;
   fleet.push(t=>{
    const a=t*.77+s*.073-i*.094,bank=.29*cos(a);
    o.position.copy(base.pos).addScaledVector(u,radius*sin(a)+side*16+(s===57?16:0)).addScaledVector(d,8*cos(a)+(i?10:0));
    o.position.y+=altitude+side*2.66+1.47*sin(2*a);
    o.rotation.set(.16*Math.sin(a+.37),yaw-.34*sin(a),-bank,'YXZ');
    if(lights)lights.rotation.y=t*1.9
   })
  }
 }
 // Rock samples rise through a beam over the verge, never on the kart's line.
 const rock=group(null);
 cyl(rock,0x827492,0,0,0,.97,1.24,.76,5).rotation.z=-.36;
 cyl(rock,0xa397b4,-.36,.39,.23,.78,.68,.25,6);batch(rock);
 for(const [s,k,index] of [[168,1,2],[560,-1,0],[978,1,1],[1169,-1,0],[1493,1,1],[1947,-1,2]]){
  const f=frame(s),p=f.at(k*20),{o,lights}=craft(index,1.12);
  const cone=stamp(root,templates[index].ray,p,0,1,170);
  const rocks=[.73,.48,.91].map(scale=>stamp(root,rock,p,0,scale,121));
  fleet.push(t=>{
   const a=t*1.19+s,bob=11.53+1.51*sin(a);
   o.position.copy(p).addScaledVector(f.dir,2.35*cos(a*.51));
   o.position.y=p.y+bob;
   o.rotation.set(.095+.04*sin(a),f.yaw-.46*k,.07*cos(a),'YXZ');
   lights.rotation.y=-t*1.67;
   cone.position.copy(o.position);cone.position.y-=2.17;
   cone.scale.y=bob+.1;
   rocks.forEach((stone,j)=>{
    const lift=(t*.23+j/3)%1;
    stone.position.copy(cone.position);
    stone.position.y-=bob*(1-lift);
    stone.position.x+=1.58*cos(a+j)*(1-lift);
    stone.rotation.set(a,j+2*lift,a*.49)
   })
  })
 }
 // Match the kart through each crater. Rise from inside the rim, escort the
 // jump, then peel out. The progression uses race distance, so waiting or
 // reversing at a lip won't let either flight disappear down the straight.
 for(let i=0;i<ramps.length;i++){
  const start=ramps[i],f=frame(start+62),v=f.dir.clone();v.y=0;v.normalize();
  const lateral=V(-v.z,0,v.x);
  for(const side of [-1,1]){
   const {o,lights}=craft(side===1?i:2,.92);
   fleet.push((t,q)=>{
    const delta=wrap(q.s-start+length*.5)-length*.5;
    o.visible=delta> -132&&delta<290;if(!o.visible)return;
    const u=clamp(delta/171),a=t*1.8+side*1.57;
    const dive=clamp(-delta/97),exit=clamp((delta-134)/93);
    const x=side*(18.5+57*dive*dive+96*exit*exit+2.2*cos(a));
    const z=delta*.874-24+side*5+24*dive+27*exit;
    o.position.copy(f.pos).addScaledVector(v,z).addScaledVector(lateral,x);
    o.position.y+=5+5.5*sin(u*PI)+1.4*sin(a)-12*dive+46*exit*exit;
    o.rotation.set(.16+.11*cos(a),f.yaw-side*.48,side*(.16+.13*sin(a)-.46*exit),'YXZ');
    lights.rotation.y=t*2.4*side
   })
  }
 }
 return (t,q)=>{
  for(const update of fleet)update(t,q);
  // Keep the rotating lights and transparent cockpits for nearby ships.
  // Far silhouettes reuse the wingmen's opaque hull, saving a blend pass.
  const here=frame(q.s).pos;
  for(const {o,hull,near,far} of pilots)
   hull.data=o.position.distanceToSquared(here)<175*175?near:far
 }
}
