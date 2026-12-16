import {V,group,box,cyl,rod,ball,quad,batch,PI,clamp} from './render.js';
import {frame,length,along,gantry,peak,onLoop} from './track.js';
import {ribbonBatch,seeded} from './ribbons.js';
import {lakeGap} from './nedpath.js';
import {himalaya} from './himalaya.js';
import {makeYeti} from './yeti.js';

const snow=0xe9f8ff,blue=0x185497,navy=0x162e54,red=0xf24528,gold=0xffbc24,cyan=0x60ffff;
const sides=[-1,1];
function road(root){
 const gap=peak.jumps[0],n=Math.ceil(length/2.35),steps=[];
 for(let i=0;i<=n;i++)steps.push(length*i/n);
 steps.push(gap,gap+lakeGap,peak.jumps[1]);
 steps.sort((a,b)=>a-b);
 let mesh,prev=frame(0);
 for(let i=1;i<steps.length;i++){
  if(i%40===1)mesh=ribbonBatch(root,500);
  const s=(steps[i-1]+steps[i])/2,next=frame(steps[i]),a=prev;
  prev=next;
  if(s<gap||s>gap+lakeGap){
   const loop=onLoop(s,6),fly=onLoop(s,39)||s>gap-49&&s<gap+175;
   const junction=peak.cross.some(x=>Math.abs(x-s)<10.5);
   const band=mesh.between(a,next);
   band(-8,8,0,0,loop?0x203964:0x424e66,-1.23);
   if(!junction){
    const ramp=gap-s>0&&gap-s<23||Math.abs(s-peak.jumps[1]+9)<9;
    if(i%4===0&&!ramp&&!loop)band(-.076,.076,.025,.025,0xbad5ed);
    for(const k of sides){
     const stripe=loop?cyan:ramp?gold:snow;
     band(k*6.38,k*6.55,.021,.021,stripe);
     band(k*6.58,k*7.28,0,.06,i%4<2?stripe:loop?0xe64075:blue);
     band(k*7.28,k*7.98,.06,0,navy);
     band(k*7.99,k*7.99,-.9,.72,navy);
     band(k*7.97,k*7.97,.2,.69,i%6<3?loop?0x466bfc:ramp?gold:red:stripe);
     band(k*7.97,k*8.45,.72,.72,stripe);
     band(k*8.45,k*8.45,.72,-.92,blue);
     if(loop)band(k*4.78,k*4.98,.02,.02,i%3?cyan:0x77acff);
     if(!fly&&!peak.cross.some(x=>Math.abs(x-s)<21)){
      band(k*8.45,k*14,-.08,.48,snow);
      band(k*14,k*17,.48,-3,0xa0c8e6);
      mesh.face(a.at(k*17,-3),a.at(k*17,-3).setY(-23),next.at(k*17,-3).setY(-23),next.at(k*17,-3),i%7===0?0x6184a7:0x7194b1)
     }
    }
    if(fly)band(-8.45,8.45,-.91,-.91,0x263759)
   }
  }
  if(i%40===0||i===steps.length-1)mesh.finish()
 }
 // Snow-dusted platforms leave all four entrances clear of rails.
 for(const x of peak.cross.slice(0,1)){
  const g=along(root,x);
  box(g,navy,0,-.58,0,23,1,23);
  box(g,0x46556e,0,-.08,0,21,.14,21);
  for(const k of sides)for(const l of sides){
   const p=group(g,k*9.5,0,l*9.5);
   cyl(p,red,0,1.6,0,.28,3.2,.28,8);
   for(let j=0;j<3;j++)cyl(p,snow,0,j+.58,0,.3,.42,.3,8);
   ball(p,gold,0,3.36,0,.55,.55,.55,-1,8);
   const b=group(g,k*2.35,.045,l*2.35);
   box(b,gold,0,0,0,5.9,.02,.38,0,-1).rotation.y=-k*l*PI/4
  }
  batch(g).range=215
 }
 // Braced supports connect the loop to the valley floor.
 for(let i=0;i<19;i++){
  const s=peak.loopIn+(peak.loopOut-peak.loopIn)*(i+.5)/19;
  const f=frame(s),g=group(root);
  for(const k of sides){
   const p=f.at(k*8.1,-.7),outer=f.at(k*8.1,-3.1);
   rod(g,red,p.toArray(),outer.toArray(),.4);
   if(i>2&&i<16&&i%2===1){
    const base=V(1155+k*34,-20,p.z);
    rod(g,navy,outer.toArray(),base.toArray(),.56);
    rod(g,blue,outer.toArray(),base.clone().add(V(k*6,0,14)).toArray(),.34)
   }
  }
  rod(g,blue,f.at(-8,-1.5).toArray(),f.at(8,-1.5).toArray(),.48);
  batch(g).range=450
 }
}
function lake(root){
 const r=seeded(500),g=group(root);
 const t=ribbonBatch(root,610);
 for(let x=-160;x<160;x+=10)for(let n=520;n<740;n+=10){
  const c=n<550||n>710||Math.abs(x)>130?0x25bbca:0x117eb0;
  t.face(V(x,-4,-n),V(x+10,-4,-n),V(x+10,-4,-n-10),V(x,-4,-n-10),c,-1.42)
 }
 t.finish();
 for(let i=0;i<122;i++){
  const x=r()*288-144,z=-535-r()*190;
  box(g,0x70dbf1,x,-3.93,z,1+r()*6,.035,.08+r()*.29,0,-1);
  if(Math.abs(x)<16||r()<.58)continue;
  const w=1+r()*6;
  cyl(g,0x78d7e9,x,-4,z,w,1.9,w*.8,6);
  cyl(g,snow,x,-2.98,z,w*.82,.28,w*.78,6)
 }
 for(const k of sides){
  for(const n of [544,684,716]){
   cyl(g,navy,k*6.5,-3,-n,.79,35,1.34,8);
   rod(g,blue,[k*6.5,2,-n],[k*6.5,15,-n+12],.52)
  }
  for(const n of [570,656]){
   cyl(g,red,k*8.6,19,-n,.26,9,.26,10);
   for(let j=0;j<6;j++){
    const c=[red,gold,cyan][j%3];
    box(g,c,k*9.9,23-j*.74,-n,2.66,.71,.1,0,-1)
   }
  }
 }
 batch(g).range=495;
 const spray=group(root);
 for(let i=0;i<35;i++){
  const u=2*PI*i/35,a=1+r()*2.5;
  ball(spray,i%2?snow:0x5fd3ff,Math.cos(u)*a,r()*2.5,Math.sin(u)*a,.29,.42+r(),.28,0,6)
 }
 batch(spray);
 return q=>{
  spray.visible=q.fall>0&&q.air<0;
  if(!spray.visible)return;
  spray.position.copy(frame(q.s).at(q.x)).y=-4;
  const t=clamp(1-q.fall/.72);
  spray.scale.set(.45+t*1.4,Math.sin(t*PI)*1.6,.45+t*1.4)
 }
}
function flags(root){
 const colours=[0x1564cd,snow,red,0x14b785,gold];
 for(const s of [65,225,355,1080,1420,peak.loopIn-68,peak.ridge+150,peak.summit-52,peak.last+107]){
  const g=along(root,s);
  for(const k of sides){
   rod(g,navy,[k*9,-1,0],[k*9,11,0],.16);
   ball(g,gold,k*9,11,0,.32,.36,.32,0,8)
  }
  const p=i=>[i-9,10.7-1.65*Math.sin(i/18*PI),0];
  for(let i=0;i<18;i++){
   const a=p(i),b=p(i+.92);
   rod(g,navy,a,p(i+1),.045);
   quad(g,colours[i%5],a,b,[b[0]+.16,b[1]-1.04,-.28],[a[0]+.16,a[1]-1.04,-.28])
  }
  batch(g).range=285
 }
}
export function nedWorld(root){
 himalaya(root);road(root);gantry(root);flags(root);
 const spray=lake(root),hands=peak.hands.map(h=>makeYeti(root,h.s,h.side));
 return {update(s,time,kart,home,cockpit,q){
  hands.forEach((tick,i)=>tick(peak.hands[i].s-s));spray(q)
 }}
}
