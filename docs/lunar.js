import {group,box,cyl,rod,ball,ring,faces,PI,TAU,batch,V,clamp} from './render.js';
import {frame,along,gantry,length,ramps,nearestRamp,pools,d2,bend} from './track.js';
import {landingDust} from './summit.js';
import {ribbonBatch,seeded,stamp} from './ribbons.js';
const {sin,cos,abs}=Math;
const cyan=0x47f5ff,pink=0xff50aa,gold=0xffc63d,lime=0xb4ff41,navy=0x10132e,steel=0x687798,white=0xf4faff,violet=0x955aff;
const sides=[-1,1],lanes=[cyan,gold,pink];
const cave=s=>s>676&&s<824,station=s=>s>1680&&s<1845;
function raceway(root){
 const n=Math.round(length/1.29),h=length/n;
 let mesh;
 for(let i=0;i<n;i++){
  if(i%36===0)mesh=ribbonBatch(root,380);
  const s=i*h,a=frame(s),b=frame(s+h),strip=mesh.between(a,b),d=s-nearestRamp(s),jump=d>0&&d<232;
  const base=cave(s)?0x313052:station(s)?0x435477:jump?0x292948:0x424461;
  strip(-6.26,6.26,0,0,base,-1.25);
  const energy=station(s)?gold:cave(s)?violet:s<1100?cyan:pink;
  for(const k of sides){
   if(i%7<4)strip(k*2.05,k*2.17,.018,.018,d< -12&&d> -135?white:0x9999b7);
   strip(k*5.95,k*6.19,.025,.025,energy);
   strip(k*6.26,k*8.38,0,.06,navy);
   strip(k*6.38,k*7.12,.008,.083,i%6<3?0xc1cde5:0x475479);
   strip(k*8.22,k*8.22,-1,.87,0x313863);
   strip(k*8.19,k*8.19,.29,.53,i%11?energy:navy);
   strip(k*8.17,k*8.54,.87,.87,steel);
   strip(k*8.54,k*8.54,.87,-1.5,navy);
   if(jump){
    strip(k*4.96,k*5.61,.02,.02,i%6<3?0x8b96c1:0x323551);
    strip(k*8.05,k*8.05,.9,1.02,energy)
   }else{
    for(let j=0;j<3;j++){
     const outer=(f,t)=>{
      const p=f.at(8.28*k,-.39);
      return p.addScaledVector(V(-f.dir.z,0,f.dir.x).normalize(),k*[0,8,22,51][t]).add(V(0,[0,.44+sin(p.z*.072+p.x*.037),-1.3+2*sin(p.x*.098),-25][t],0))
     };
     mesh.face(outer(a,j),outer(a,j+1),outer(b,j+1),outer(b,j),[0x777696,0x6a6c91,0x505374][j],-.94)
    }
   }
  }
  if(jump)strip(-8.58,8.58,-1.48,-1.48,navy);
  if(d> -20&&d<0){
   for(let k of sides){
    strip(k*.01,k*5.93,.055,.055,0x102250);
    strip(k*5.45,k*5.84,.08,.08,white);
    if(i%3===0){
     const c=frame(s+1.24),e=frame(s+2.38);
     mesh.face(a.at(k*5.43,.124),c.at(0,.124),e.at(0,.124),c.at(k*5.43,.124),d> -6?gold:cyan)
    }
   }
  }
  if(i%36===35||i===n-1)mesh.finish()
 }
 gantry(root)
}
function runway(root){
 for(const jump of ramps){
  for(const dist of [-138,-111,-71,-37,-17,-9,-1,22,53,84,115,146,177,208]){
   const g=along(root,jump+dist);
   const high=dist>=-17&&dist<0,colour=dist<0?cyan:gold;
   for(const k of sides){
    const post=group(g,8.57*k,-.6,0);
    box(post,navy,0,2.5,0,1.01,high?9:6,1.16);
    box(post,colour,0,high?3.38:2.33,.62,.57,high?6.88:4.55,.1,0,-1);
    box(post,white,0,high?7:5.4,0,1.21,.28,1.39);
    if(dist>0)for(let i=0;i<1+Math.floor(dist/53);i++)box(post,gold,0,1.07+i*.83,.72,.85,.29,.1,0,-1)
   }
   if(dist===-111){
    box(g,navy,0,7.95,0,18,3.3,1.61);
    for(let k of sides)box(g,steel,k*8.51,5.42,0,.87,5,1.2);
    for(let lane=0;lane<3;lane++){
     const x=(lane-1)*4.24,tint=lanes[lane];
     box(g,tint,x,6.57,.92,4.02,.15,.17,0,-1);
     for(let j=0;j<=lane;j++){
      const dx=x+1.31*(j-lane/2);
      box(g,tint,dx,7.89,.99,.31,1.48,.12,0,-1);
      for(let k of sides)box(g,tint,dx+.25*k,8.39,.99,.3,.93,.13,0,-1).rotation.z=k*.64
     }
    }
   }
   batch(g).range=265
  }
 }
}
function goo(root,r){
 const bubbles=[];
 for(const start of pools){
  const mesh=ribbonBatch(root,172);
  for(let lane=-1;lane<=1;lane++){
   const end=start+(lane?35:8),x=lane*4.24;
   for(let s=start;s<end;s++){
    const f=frame(s),g=frame(s+1),strip=mesh.between(f,g);
    strip(x-2.12,x+2.12,.065,.065,lane?0x4cc934:0x8ee936,-.89);
    for(let k of sides)strip(x+1.93*k,x+2.12*k,.08,.08,lime);
    if(s===start||s===end-1)strip(x-2.12,x+2.12,.079,.079,0xceff47,-.89)
   }
   const g=group(root);
   for(let i=0;i<(lane?35:7);i++){
    const f=frame(start+1+r()*(end-start-2)),size=.08+.27*r(),p=f.at(x-1.81+3.62*r(),.061);
    ball(g,i%2?0x9fee22:0xc3ff36,p.x,p.y,p.z,size,size*.63,size,.36,7)
   }
   batch(g).range=115;
   for(let i=0;i<3;i++){
    const p=frame(start+r()*(end-start)).at(x+r()*3-1.5,.08);
    const b=group(root,...p.toArray());ball(b,lime,0,0,0,.15,.15,.15,.3,7);batch(b).range=72;
    bubbles.push({b,y:p.y,phase:r()*5})
   }
  }
  mesh.finish()
 }
 return t=>bubbles.forEach(({b,y,phase})=>{const u=(phase+t*.82)%1;b.position.y=y+u*.72;b.scale.setScalar(1-u*.84)})
}
function passage(root,start,end,hangar){
 const n=hangar?10:15;
 const points=(s)=>{
  const f=frame(s);
  return Array.from({length:n+1},(_,i)=>{
   const a=i*PI/n;
   let x=-11*cos(a),y=sin(a)*14-1;
   if(hangar){x=clamp(x*1.26,-11,11);y=Math.min(y*1.19,13)}
   else {x*=1+.06*sin(s+i);y+=.68*cos(s*.3+i*2)}
   return f.at(x,y)
  })
 };
 const palette=hangar?[0x818da8,0x525979,0x576485,0x9faeca]:[0x353052,0x4f466b,0x65527c,0x413d64];
 for(let s=start;s<end;s+=4){
  const mesh=ribbonBatch(root,220),a=points(s),b=points(s+4);
  for(let i=0;i<n;i++){
   mesh.face(a[i],a[i+1],b[i+1],b[i],palette[(hangar?i+Math.floor(s/16):i*3+Math.floor(s/4))%4]);
   if(s===start||s+4>=end){
    const front=s===start?a:b,f=frame(s===start?s:s+4);
    const outer=p=>p.clone().sub(f.pos).multiplyScalar(hangar?1.38:2.34).add(f.pos);
    mesh.face(front[i],front[i+1],outer(front[i+1]),outer(front[i]),palette[(i+2)%4])
   }
  }
  mesh.finish();
  if((s-start)%12)continue;
  const g=along(root,s),tint=hangar?gold:cyan;
  for(const k of sides){
   const x=k*9;
   box(g,navy,x,3.53,0,.77,8.67,1.16);
   box(g,tint,x,3.78,.61,.35,6.54,.11,0,-1);
   rod(g,navy,[x,7.35,0],[5*k,11.48,0],.54,0,6);
   rod(g,tint,[x,7.35,.56],[5*k,11.48,.56],.19,-1,6);
   if(hangar){
    for(let j=0;j<4;j++)box(g,j%2?0x1f3363:0x88dffc,x*1.11,4.75,2+j*2.54,.38,4.83,2.43,0,-1);
    for(let j=0;j<4;j++)box(g,j%2?gold:navy,x,1.11+j*.49,.68,1.07,.42,.11,0,-1).rotation.z=k*.39
   }else for(let j=0;j<3;j++)cyl(g,j%2?pink:violet,x,2.3,2+j*1.6,.62,3.9-j*.61,.014,5,-1).rotation.z=k*.27
  }
  box(g,navy,0,11.52,0,11,.91,.85);
  for(let k of [-1,0,1])box(g,hangar?white:violet,k*3.39,11.14,.4,2.96,.27,.6,0,-1);
  batch(g).range=193
 }
}
function regolith(root,r){
 const field=ribbonBatch(root,1700);
 // Raised crater rims and a terraced floor are visible on the long flights.
 const rim=(x,y,z,w,h)=>{
  const n=27,amount=Array.from({length:n},()=>.91+r()*.16);
  let last;
  for(const [radius,level,col] of [[1.42,-.74,0x4b4667],[1,.16,0x706e90],[.87,.19,0x9b9cb4],[.67,-.2,0x55516f],[.36,-.48,0x3e3b60],[0,-.48,0x353458]]){
   const row=amount.map((v,i)=>V(x+w*v*radius*cos(i*TAU/n),y+h*(level+(r()-.6)*radius*.097),z+w*v*radius*sin(i*TAU/n)));
   if(last)for(let i=0;i<n;i++){const j=(i+1)%n;field.face(row[i],row[j],last[j],last[i],col,-.94)}
   last=row
  }
 };
 field.face(V(-750,-37,-1160),V(990,-37,-1160),V(990,-37,710),V(-750,-37,710),0x514c6a,-.94);
 rim(0,-11,-309,108,33);rim(404,-11,-173,122,38);
 for(let i=0;i<68;i++){
  const x=r()*960-270,z=212-r()*940,w=15+r()*78;
  if(d2(x,z)<(w+10)**2)continue;
  rim(x,-19,z,w,32)
 }
 field.finish();
 for(let i=0;i<75;i++){
  const a=i*2.4,g=group(root,192+530*cos(a),-39,-208+554*sin(a)),h=48+r()*82;
  cyl(g,0x46426d,0,h*.5,0,94+r()*58,h,6+r()*31,7);batch(g)
 }
 const stones=[0x585673,0x9595b8,0x777699].map(c=>{
  const g=group(null);
  for(let j=0;j<5;j++)cyl(g,c,r()*3-1.5,.37,r()*3-1.5,1.34,1.17+r()*2,.33+r()*.6,6).rotation.z=r()-.5;
  return batch(g)
 });
 for(let s=1;s<length;s+=3+r()*6){
  const d=s-nearestRamp(s);
  if(d>0&&d<225)continue;
  for(const k of sides){
   const p=frame(s).at(k*(13+r()*17),-1.8);
   if(d2(p.x,p.z)>168)stamp(root,stones[s%3|0],p,r()*6,.4+r()*1.76);
   if(cave(s)||station(s))continue;
   if(r()>.73){
    const q=frame(s).at(k*(44+r()*40),-19);
    if(d2(q.x,q.z)>1700)stamp(root,stones[s%3|0],q,r()*6,8+r()*7,420)
   }
  }
 }
}
function alien(tint){
 const g=group(null);
 for(const k of sides){
  ball(g,navy,k*.41,.27,.16,.37,.28,.51,.08,9);
  rod(g,white,[k*.53,1.23,0],[k*1.24,1.73+.45*k,0],.17);
  ball(g,tint,k*1.26,1.73+.45*k,0,.24,.24,.25,.15,9)
 }
 ball(g,white,0,1,0,.81,.94,.74,.2,14);
 box(g,navy,0,1,.73,.76,.46,.08,.05);
 for(const k of [-1,0,1])box(g,lanes[k+1],k*.23,1,.79,.16,.19,.02,0,-1);
 cyl(g,steel,0,1.53,0,.91,.25,.89);
 ball(g,tint,0,2.31,0,1.26,1.03,1,.18,18);
 for(const k of sides){
  ball(g,0x141131,k*.48,2.39,.81,.32,.47,.16,.12,12).rotation.z=-k*.39;
  ball(g,white,k*.48-.06,2.57,.97,.096,.115,.057,-1,8);
  rod(g,tint,[k*.45,3.02,0],[k*.83,3.66,0],.07);
  ball(g,gold,k*.83,3.66,0,.19,.19,.19,-1,9);
  ball(g,navy,k*.087,1.96,.91,.124,.041,.073,0,8).rotation.z=k*.37
 }
 return batch(g)
}
function colony(root){
 const spectators=[lime,pink,cyan].map(alien),crowd=[],craft=[];
 for(const [s,k] of [[50,-1],[97,1],[179,-1],[401,1],[491,-1],[565,1],[668,-1],[879,1],[963,-1],[1098,1],[1192,1],[1445,-1],[1616,1],[1660,-1],[1868,1],[1978,-1]]){
  const f=frame(s),p=f.at(k*10.41,-.44);
  const pod=group(root,...p.toArray());
  cyl(pod,navy,0,0,0,2.4,2.57,2.31,12);cyl(pod,cyan,0,1.12,0,2.39,.22,2.42,12,-1);batch(pod).range=155;
  for(let j=0;j<2;j++){
   const position=p.clone().addScaledVector(f.dir,1.14*(j?1:-1));position.y+=1.29;
   const a=stamp(root,spectators[(s+j)%3],position,f.yaw-k*.57,j?1:.72,147);
   crowd.push({a,y:position.y,phase:s+j})
  }
 }
 for(const [s,k] of [[58,1],[294,-1],[474,1],[868,-1],[1060,1],[1310,1],[1590,-1],[1877,1]]){
  const f=frame(s),p=f.at(k*27,15),g=group(root,...p.toArray());
  ball(g,steel,0,0,0,8.6,1.34,8.6,.36,23);
  cyl(g,navy,0,-.53,0,6.75,.92,8.49,24);
  ring(g,cyan,0,.13,0,8.56,.22,-1,32).rotation.x=PI/2;
  ball(g,0x64dbf9,0,1.06,0,4.32,3.12,4.32,.59,19);
  for(let j=0;j<12;j++)ball(g,j%2?gold:pink,7.71*cos(j*PI/6),-.82,7.71*sin(j*PI/6),.4,.4,.4,-1,6);
  craft.push({g:batch(g),p,phase:s})
 }
 for(const [s,k] of [[118,-1],[533,1],[936,-1],[1084,-1],[1143,1],[1560,1],[1660,1],[1836,-1],[1916,1]]){
  const f=frame(s),p=f.at(k*28,-.5),g=group(root,...p.toArray());g.rotation.y=f.yaw;
  cyl(g,steel,0,-4,0,12,18,10,12);
  cyl(g,white,0,5,0,11,3.69,11,12);
  cyl(g,navy,0,6.9,0,10.81,2.91,10.81,12);
  for(let j=0;j<12;j++){
   const a=group(g);a.rotation.y=j*PI/6;
   box(a,cyan,0,7.23,10.93,4.6,1.39,.3,0,-1);
   box(a,white,0,6.26,10.93,.33,3,.43)
  }
  ball(g,0xc5d9ff,0,8,0,10.63,6.21,10.63,.32,16);
  if(k<0){
   const dish=group(g,0,15,0);dish.rotation.z=-.81;
   cyl(dish,white,0,2,0,1.1,4,7.8,18);rod(dish,gold,[0,2,0],[0,8,0],.34);
   ball(dish,pink,0,8,0,.9,.9,.9,-1,9)
  }else for(let t of sides){
   const panel=group(g,t*12,15,0);panel.rotation.x=-.35;
   box(panel,0x283a87,0,0,0,20,5,.55);
   for(let i=-5;i<=5;i++)box(panel,0x91bdff,i*1.94,0,.36,.18,5,.1);
   box(panel,white,0,0,.4,20,.18,.12)
  }
  batch(g).range=344
 }
 return t=>{
  crowd.forEach(({a,y,phase})=>{a.position.y=y+.85*abs(sin(t*1.8+phase));a.rotation.z=.14*cos(t*3.6+phase)});
  craft.forEach(({g,p,phase})=>{g.position.y=p.y+3*sin(t*.62+phase);g.rotation.y=t*.49;g.rotation.z=.12*cos(t+phase)})
 }
}
export function moonWorld(root){
 const r=seeded(59123);
 raceway(root);regolith(root,r);runway(root);passage(root,676,824,false);passage(root,1680,1844,true);
 const move=colony(root),foam=goo(root,r),dust=landingDust(root,r);
 return {update(t,q){move(t);foam(t);dust(q)}}
}
