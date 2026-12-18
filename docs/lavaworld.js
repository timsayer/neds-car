import {mountainPass} from './lavapass.js';
import {lavaFlows} from './lavaflows.js';
import {rescue} from './lavarescue.js';
import {group,box,batch,clamp,rod} from './render.js';
import {frame,bend,length,gantry,along} from './track.js';
import {ribbonBatch,seeded} from './ribbons.js';
import {stone,basalt,lavaIsland} from './lavarock.js';
import {escapes,vents} from './volcano.js';
const {sin,cos,abs}=Math;
const steel=0x3b3d57,dark=0x202238,ore=0xb84327,cream=0xffebb4,yellow=0xffb629,ice=0x6df5ef;
const sides=[-1,1];
const bridges=[[320,549],[1022,1160],[1839,2078],[2485,2685],[3310,3455],[3720,3823]];
const span=s=>bridges.find(([a,b])=>s>a&&s<b);
const lava=s=>vents.find(([a])=>abs(s-a)<10);
const gate=(s,k)=>escapes.some(([a,b,side])=>k===side&&(abs(s-a)<18||abs(s-b)<18));
function camber(s,k){
 // Taper the cliff to the ground level on the approaches to bridges.
 const span=Math.min(...bridges.map(([a,b])=>Math.max(0,a-s,s-b)));
 const height=(.52+.35*sin(s*.037+k)+.22*sin(s*.092+k*4))*(13+9*cos(s*.029));
 const ridge=sin(s*.031+k*2.26)+.24*cos(s*.042)>.17;
 return clamp(span/32)*(ridge?Math.max(1,height):.57)
}
function road(root){
 const n=Math.round(length/1.63),h=length/n;
 let mesh,last=frame(0);
 for(let i=0;i<n;i++){
  if(!(i%32))mesh=ribbonBatch(root,463);
  const s=i*h,a=last,b=last=frame(s+h),strip=mesh.between(a,b),bridge=span(s);
  const hazard=lava(s),rescue=escapes.find(([start,end])=>s>=start-14&&s<end+14);
  const road=bridge?0x454456:hazard?0x63383d:0x373443;
  strip(-6.43,6.43,0,0,road,-1.23);
  if(i%8<3)strip(-.075,.075,.019,.019,bridge?0xffb33f:0x9b8791);
  for(const k of sides){
   const open=gate(s,k)||hazard?.[1]===k,colour=rescue?ice:bridge?cream:yellow;
   strip(k*6.1,k*6.31,.019,.019,colour);
   strip(k*6.43,k*8.22,0,.09,dark);
   strip(k*6.54,k*7.16,.017,.106,i%6<3?0xd44c27:0xffd7a4);
   strip(k*8.1,k*8.1,.08,-2.08,bridge?ore:steel);
   if(!open){
    strip(k*8.13,k*8.13,.015,.68,dark);
    strip(k*8.11,k*8.11,.45,.54,i%5?colour:steel);
    strip(k*8.13,k*8.62,.68,.68,steel);
    strip(k*8.62,k*8.62,.68,-.33,dark)
   }
   if(bridge){
    strip(k*8.07,k*8.07,-1.98,-1.69,dark);
    strip(k*7.7,k*7.7,.11,.15,i%2?steel:dark)
   }else{
    const terrain=(f,t)=>{
     const top=camber(t,k),at=f.at(8.13*k,0),p=f.at(k*12.3,.13);
     p.y=at.y+.12*sin(t*.48)-.02;
     const q=f.at(k*(20+sin(t*.32)),0);q.y=p.y+top*.74;
     const r=f.at(k*(30+2*sin(t*.27)),0);r.y=p.y+top-4;
     const base=r.clone();base.y=-17;
     return [at,p,q,r,base]
    };
    const x=terrain(a,s),y=terrain(b,s+h);
    for(let m=0;m<4;m++)mesh.face(x[m],x[m+1],y[m+1],y[m],
     (i%3===0&&m===2?0x5f3c45:[0x613a41,0x734144,0x65404b,0x382438][m]),-1)
   }
  }
  strip(-8.13,8.13,-2.08,-2.08,dark);
  if(i%32===31||i===n-1)mesh.finish()
 }
 // Keep the shared start line. Warning diamonds replace default turn
 // markers at the lava channels.
 gantry(root,false)
}
function columns(root){
 const rnd=seeded(176);
 for(let section=0;section<length;section+=90){
  const g=group(root),geo=stone(g);
  for(let s=section+1;s<Math.min(section+91,length);s+=3.8+rnd()*3.73){
   if(span(s))continue;
   for(const k of sides){
    if(gate(s,k)||lava(s)?.[1]===k)continue;
    const wall=camber(s,k),f=frame(s);
    for(let j=0;j<2;j++){
     const size=j?2.5+rnd()*4.4:.72+rnd()*2.36;
     const p=f.at(k*(size+9.7+(j?7:0)+rnd()*1.7));
     const y=f.at(8.1*k).y;
     const h=(j?.7:.28)*wall+size*(.27+rnd()**2*.92);
     basalt(geo,p.x,y-5,p.z,size,h+5,rnd()*.56,rnd,lava(s)!==undefined)
    }
   }
  }
  geo.bake();batch(g).range=366
 }
}
function suspension(root){
 for(const [a,b] of bridges){
  const g=group(root),n=Math.round((b-a)/7),h=(b-a)/n;
  const truss=a>3000||a===1022,gate=Math.round(.21*n),height=truss?9.5:16.3;
  const pillar=i=>i===gate||i===n-gate;
  const top=i=>height*(1-(i<=gate?.89*(gate-i)/gate:i>=n-gate?.89*(i-n+gate)/gate:.8*(1-((2*i-n)/(n-2*gate))**2)));
  for(let i=0;i<=n;i++){
   const s=a+i*h,f=frame(s),p=along(g,s);
   if(pillar(i)){
    box(p,ore,0,height-.38,0,20.7,1.7,2.55);
    box(p,dark,0,height-1.12,0,21,.44,2.69);
    for(let j=-5;j<=5;j++)box(p,yellow,j*1.7,height-.37,1.32,.62,.52,.08,0,-1)
   }
   for(const k of sides){
    const x=k*8.97;
    box(p,dark,k*8.51,.24,0,1.08,1.6,.48);
    box(p,yellow,k*8.51,.94,.28,.62,.22,.12,0,-1);
    if(pillar(i)){
     const y=f.pos.y+22;
     box(p,ore,x,(height-y)/2,0,2.17,height+y+5,2.67);
     for(const m of [-1,1]){
      box(p,steel,x+.84*m,(height-y)/2,1.35,.21,height+y+5,.24);
      box(p,cream,x,height+1.8*m,0,2.22,.39,2.71)
     }
     box(p,dark,x,height+2.52,0,2.4,.35,2.92);
     box(p,yellow,x,height+2.98,0,.85,.65,.8,0,-1);
     rod(p,ore,[x,height-6.7,0],[k*4.3,height-1,0],.42,.12,6)
    }
    if(i<n){
     const next=frame(s+h);
     const cable=(a,b,y,w,r,c)=>rod(g,c,a.at(x,y).toArray(),b.at(x,w).toArray(),r,.04,5);
     cable(f,next,-.3,-1.97,.29,ore);
     cable(f,next,top(i),top(i+1),.2,truss?ore:cream);
     if(!pillar(i))cable(f,truss&&i<n-gate&&i>=gate?next:f,top(i),.2,truss?.18:.085,truss?ore:steel)
    }
   }
  }
  batch(g).range=526
 }
}
function guide(root){
 for(let j=0;j<length;j+=140){
  const g=group(root);
  for(let s=j+5;s<Math.min(j+140,length);s+=14){
   const turn=bend(s);
   for(const k of sides){
    if(span(s)||gate(s,k)||vents.some(([a])=>a-s>=-13&&a-s<40))continue;
    const p=along(g,s,8.56*k);
    box(p,steel,0,1.02,0,.46,2.14,.46);
    box(p,yellow,0,1.82,0,.51,.34,.51,0,-1);
    if(Math.abs(turn)>.009&&Math.sign(turn)===-k){
     p.rotateY(-k*.48);
     box(p,dark,0,2.81,0,2.6,1.83,.34);
     for(const d of sides)for(const u of sides){
      box(p,yellow,u*.53,2.81+d*.34,.2,.38,1.04,.09,0,-1).rotation.z=-d*k*.74
     }
    }
   }
  }
  batch(g).range=222
 }
}
export function lavaSky(s){return {lava:true,tour:true,sky:[[40,25,65],[154,54,89],[250,117,78],[255,199,132]]}}
export function lavaWorld(root){
 const erupt=lavaIsland(root),people=rescue(root),jets=lavaFlows(root),rescueAir=mountainPass(root);
 road(root);columns(root);suspension(root);guide(root);
 return {update(t,q){erupt(t);people(q);jets(q);rescueAir(t,q)}}
}
