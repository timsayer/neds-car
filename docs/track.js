import {ringsCurves} from './rings.js';
import {EIGHT,indexEight} from './eight.js';
import {NORTH,northern,coastSamples as northernSamples} from './northern.js';
import {gpCourses} from './gptracks.js';
import {prepareJunctions,POZNAN} from './capitals.js';
import {expeditions,expeditionSamples,LEG,TURN,REFLECT} from './expeditions.js';
import {courses,SUMMIT,MOON,RING,NED} from './courses.js';
import {nedMarkers} from './nedpath.js';
import {SILVERSTONE,GOODWOOD,ukCourses} from './uktracks.js';
import {GREAT_OCEAN,greatOcean,coastSamples} from './australia.js';
import {journeys,journeySamples} from './journeys.js';
import {T,V,group,quad,box,ball,mesh,rod,cyl,shade,batch,faces,PI,TAU,clamp} from './render.js';
const day=new T.CatmullRomCurve3([[0,0],[0,-38],[19,-76],[57,-89],[96,-73],[135,-69],[173,-85],[210,-75],[228,-40],[215,0],[169,15],[137,51],[91,79],[42,81],[7,57],[0,29]].map(([x,z])=>V(x,0,z)),true);
const dark=new T.CatmullRomCurve3([[0,0],[0,-52],[-26,-104],[10,-143],[57,-115],[77,-64],[113,-45],[153,-74],[158,-132],[203,-147],[246,-104],[226,-55],[191,-15],[207,33],[174,76],[122,58],[91,39],[60,52],[27,66],[3,50],[0,26]].map(([x,z])=>V(x,0,z)),true);
const curves=courses.map(({path,journey},id)=>ringsCurves[id]??(journey||northern[id]||expeditions[id]?{}:path?new T.CatmullRomCurve3(path.map(([x,n,h=0])=>V(x,h,-n)),true):id===5?day:dark));
export let length,current,openRoad;
export function station(s){return openRoad?Math.max(-36,s):wrap(s)}
export function separation(from,to){return openRoad?to-from:wrap(to-from+length/2)-length/2}
export const wrap=s=>(s%length+length)%length;
const paths=new Map();
let count;
let path,turns,banks,slopes;
// Distance along the central racing line, shared by both simulations.
export let lip,ramps,peak;
export function onLoop(s,margin=0){
 return current===NED&&s>=peak.loopIn-margin&&s<=peak.loopOut+margin
}
export function nearestRamp(s){
 return ramps.length===2&&Math.abs(s-ramps[1])<Math.abs(s-lip)?ramps[1]:lip
}
export const pools=[595,1495];
export function slime(s,x){
 if(current!==MOON)return 0;
 const middle=Math.abs(x)<2.12;
 return pools.some(start=>s>=start&&s<start+(middle?8:35))?(middle?.28:1):0
}
export function ringBank(s){
 const bowl=(c,r)=>{const u=clamp((r-Math.abs(s-c))/57);return u*u*(3-2*u)};
 return Math.max(1.43*bowl(12101,92),1.34*bowl(17012,84))
}
export function altitude(s){if(openRoad)return point(s).y;const u=wrap(s)/length*count,i=Math.floor(u);return path[i%count].y*(1-u+i)+path[(i+1)%count].y*(u-i)}
export function grade(s){return sample(s,slopes)}
export function banking(s){return sample(s,banks)}
export function chooseTrack(id){
 current=typeof id==='boolean'?(id?6:5):id;
 count=current===RING||gpCourses[current]?8192:(current===MOON?3072:((current===SILVERSTONE||current===GOODWOOD||current===GREAT_OCEAN||journeys[current])?3072:2048));
 openRoad=!!journeys[current];
 if(openRoad)count=Math.ceil(journeys[current].length/2);
 const trip=expeditions[current];
 if(trip)count=trip.length/2;
 if(current===NORTH)count=northern[current].length/2;
 if(current===NED)count=8192;
 if(courses[current].city)count=6144;
 const curve=curves[current];curve.arcLengthDivisions=ringsCurves[current]?24000:courses[current].city?12000:current===RING||gpCourses[current]||current===NED?8192:2000;
 length=northern[current]?.length??(trip?trip.length:current===RING?20832:(gpCourses[current]?.length||ukCourses[current]?.length||(current===GREAT_OCEAN?greatOcean.length:(journeys[current]?.length||curve.getLength()))));
 if(!paths.has(curve)){
  path=current===NORTH?northernSamples(northern[current],count,T):trip?expeditionSamples(trip,T):openRoad?journeySamples(journeys[current],count,T):current===GREAT_OCEAN?coastSamples(count,T):
   Array.from({length:count},(_,i)=>curve.getPointAt(i/count));
  ramps=[];lip=Infinity;peak=null;
  if(current===EIGHT)indexEight(path,length);
  if(current===NED){
   peak=nedMarkers(path,length);ramps=peak.jumps;lip=ramps[0];
   for(let i=0;i<count;i++){
    const d=i*length/count-ramps[1];
    if(Math.abs(d)<18)path[i].y+=3.9*(1-Math.abs(d)/18)**2
   }
  }
  if(current===MOON){
   for(const [x,n] of [[0,202],[404,277]]){
    const top=path.findIndex(p=>Math.abs(p.x-x)<1&&Math.abs(p.z+n)<.5);
    if(top<0)throw Error('Missing lunar ramp');
    ramps.push(top*length/count);
    for(let k=-42;k<=42;k++){
     const d=k*length/count,u=clamp(1-Math.abs(d)/20);
     path[top+k].y+=4.25*(d<=0?u*u:u*u*(3-2*u))
    }
   }
   lip=ramps[0]
  }
  if(current===SUMMIT){
   // The scoop is part of the continuous road. Slow or reversing karts can
   // drive the whole way down its far side, including with boosts disabled.
   const launch=path.findIndex(p=>Math.abs(p.x-252)<1&&Math.abs(p.z+4)<.45);
   if(launch<0)throw new Error('Ramp station missing');
   lip=launch*length/count;ramps=[lip];
   for(let i=-36;i<=36;i++){
    const d=i*length/count;
    const u=clamp(1-Math.abs(d)/15);
    path[launch+i].y+=2.8*(d<=0?u*u:u*u*(3-2*u))
   }
  }
  if(ukCourses[current]||gpCourses[current]){
   const scale=courses[current].length/curve.getLength();
   path.forEach(p=>{p.x*=scale;p.z*=scale;p.y*=scale*(gpCourses[current]?1:.18)})
  }
  if(courses[current].city){
   const data=courses[current];
   // Filter the close-spaced corner controls over a fixed world distance.
   // Redistribute samples by arc length to keep the speed and HUD honest.
   const radius=current===POZNAN?25.5:current===29?11.4:12;
   const windowSize=current===POZNAN?Math.ceil(3*radius*count/length):40;
   const smooth=path.map((_,i)=>{
    const p=V();let total=0;
    for(let j=-windowSize;j<=windowSize;j++){
     const w=Math.exp(-.5*(j*length/count/radius)**2);
     p.addScaledVector(path[(i+j+count)%count],w);total+=w
    }
    return p.divideScalar(total)
   });
   const acc=[0];
   for(let i=0;i<count;i++)acc.push(acc[i]+smooth[i].distanceTo(smooth[(i+1)%count]));
   length=data.length=acc[count];
   let k=0;
   path=path.map((_,i)=>{
    const t=i*length/count;
    while(acc[k+1]<t)k++;
    return smooth[k].clone().lerp(smooth[(k+1)%count],(t-acc[k])/(acc[k+1]-acc[k]))
   });
   for(const e of [...data.stops,...data.bridges]){
    let distance=Infinity;
    for(let j=0;j<count;j++){
     // At a shared entry/exit use travel order to disambiguate the two passes.
     if(e.fraction!=null&&Math.abs(j/count-e.fraction)>.016)continue;
     const d=(path[j].x-e.anchor[0])**2+(path[j].z+e.anchor[1])**2;
     if(d<distance){distance=d;e.s=j*length/count}
    }
   }
   data.stops.push({s:length+14,name:'Finish line',anchor:data.stops[0].anchor});
   prepareJunctions(data)
  }
  const tangents=path.slice(0,count).map((_,i)=>point(length*i/count+1).sub(point(length*i/count-1)).normalize());
  slopes=tangents.map(p=>p.y);
  const step=Math.max(1,Math.round(3*count/length));
  turns=tangents.map((_,i)=>{
   if(onLoop(i*length/count,5))return 0;
   const a=tangents[(i+count-step)%count],b=tangents[(i+step)%count];
   return (a.x*b.z-a.z*b.x)*count/(2*step*length)
  });
  banks=turns.map((_,i)=>{
   if(onLoop(i*length/count,18))return 0;
   const d=Math.min(i,count-i)*length/count;
   const roll=(turns[i]+turns[(i+16)%count]+turns[(i+count-16)%count])/3;
   if(current===RING){
    const s=i*length/count,bowl=ringBank(s);
    const k=(turns[i]+turns[(i+5)%count]+turns[(i+count-5)%count])/3;
    const base=-clamp(k*11,-.27,.27)*clamp((d-35)/25);
    return base+(Math.max(bowl,base)-base)*clamp(bowl/.2)
   }
   if(current===SUMMIT){
    const bowl=path[i].z< -65&&path[i].x<145;
    const maxAngle=bowl?.52:.32;
    return -clamp(roll*(bowl?15.8:9),-maxAngle,maxAngle)*clamp((d-43)/24)
   }
   if(ukCourses[current]||gpCourses[current])
    return -clamp(roll*(courses[current].banks||3),-.20,.20)*clamp((d-30)/24);
   if(trip){
    const s=2*i,near=Math.min(d,Math.abs(s-LEG),Math.abs(s-LEG-TURN),Math.abs(s-REFLECT));
    const loop=s>LEG&&s<LEG+TURN||s>=REFLECT;
    return -clamp(roll*(loop?7.5:3.4),-.15,.15)*clamp((near-44)/28)
   }
   if(current===GREAT_OCEAN){
    const s=i*length/count,near=Math.min(...[0,2752,3072,5824,length].map(x=>Math.abs(s-x)));
    return -clamp(roll*greatOcean.banks,-.22,.22)*clamp((near-47)/26)
   }
   if(northern[current])return -clamp(roll*4.2,-.13,.13)*clamp((d-28)/24);
   if(openRoad)return -clamp(roll*9,-.42,.42)*clamp((d-54)/32);
   return -clamp(roll*(courses[current]?.banks||0),-.245,.245)*clamp((d-32)/21)*(1-clamp((27-fordDistance(i/count*length))/12))
  });
  paths.set(curve,{path,turns,banks,slopes,lip,ramps,peak})
 }else ({path,turns,banks,slopes,lip,ramps,peak}=paths.get(curve));
 if(courses[current].city)length=courses[current].length;
}
export function fordDistance(s){return Math.abs(s-(courses[current]?.ford??-1)*length)}
export function depthAt(s,x){
 const wet=clamp((12-fordDistance(s))/4);
 return wet*(.56+(current===4?-x:x)*.056)
}
chooseTrack(false);
export function point(s){
 if(openRoad){
  const u=s/length*count,i=clamp(Math.floor(u),0,count-1);
  return path[i].clone().lerp(path[i+1],u-i)
 }
 let u=wrap(s)/length*count,i=Math.floor(u);return path[i%count].clone().lerp(path[(i+1)%count],u-i);
}
function sample(s,a){if(openRoad&&(s<=0||s>=length))return 0;let u=wrap(s)/length*count,i=Math.floor(u);return a[i%count]*(1-u+i)+a[(i+1)%count]*(u-i)}
export function bend(s){return sample(s,turns)}
export function frame(s){
 const pos=point(s),dir=point(s+1).sub(point(s-1)).normalize(),bank=sample(s,banks);
 if(onLoop(s,4)){
  // Maintain a continuous road normal through vertical and inverted sections.
  const up=V(1,0,0).cross(dir).normalize(),right=dir.clone().cross(up);
  return {pos,dir,right,up,bank,loop:true,pitch:Math.atan2(dir.y,-dir.z),yaw:0,
   at:(x,h=0)=>pos.clone().addScaledVector(right,x).addScaledVector(up,h)}
 }
 const right=V(-dir.z,0,dir.x).normalize().applyAxisAngle(dir,-bank),up=right.clone().cross(dir);
 return {pos,dir,right,up,bank,pitch:Math.asin(dir.y),yaw:Math.atan2(-dir.x,-dir.z),at:(x,h=0)=>pos.clone().addScaledVector(right,x).addScaledVector(up,h)};
}
export function pose(obj,f,x,height,yaw=0,roll=0){
 obj.position.copy(f.at(x,height));
 if(f.loop)obj.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(f.right,f.up,f.dir.clone().negate()));
 else obj.rotation.set(f.pitch,f.yaw,f.bank,'YXZ');
 obj.rotateY(-yaw);obj.rotateZ(roll)
}
const scarlet=0xf7313c,white=0xfff9e9,navy=0x16274f,gold=0xffbd18,teal=0x08bcb8;
let seed=43242;
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const pick=arr=>arr[Math.floor(rand()*arr.length)];
export function along(p,s,x=0,y=0){const f=frame(s),q=group(p,...f.at(x,y).toArray());q.rotation.set(f.pitch,f.yaw,f.bank,'YXZ');return q}
export function d2(x,z){
 let best=1e8;for(let i=0;i<count;i+=8)best=Math.min(best,(path[i].x-x)**2+(path[i].z-z)**2);return best;
}
function course(scene){
 const N=2*Math.round(length/3.6),size=length/N;
 let g;
 for(let i=0;i<N;i++){
  if(i%16===0)g=group(scene);
  const a=frame(i*size),b=frame((i+1)*size);
  function band(x,dx,h,h2,c){
   quad(g,c,a.at(x,h).toArray(),a.at(dx,h2).toArray(),b.at(dx,h2).toArray(),b.at(x,h).toArray());
  }
  band(-6,6,0,0,0x65677a);
  for(let s of [-1,1]){
   band(5.56*s,5.75*s,.009,.009,white);
   band(5.75*s,6*s,.009,.009,0x474b60);
   const col=i%2===0?scarlet:white;
   band(6*s,6.59*s,0,.085,col);
   band(6.59*s,6.75*s,.085,0,i%2?0xc8c6bf:0xb91338);
   band(6.75*s,8.4*s,0,0,i%6<3?0x99d943:0x8fd13a);
   band(8.15*s,8.22*s,.002,.002,0x648c37);
   band(8.2*s,8.2*s,-.02,.145,0x3d5474);
   band(8.2*s,8.2*s,.145,.648,i%8<4?0xf54145:0xf2f4ee);
   band(8.2*s,8.2*s,.646,.755,i%8<4?0xff6964:0xffffff);
   band(8.2*s,8.62*s,.755,.755,i%8<4?0xff8372:0xffffff);
   band(8.62*s,8.62*s,0,.755,i%8<4?0xc92a41:0xcedee1);
   if(i%4===0)box(along(g,i*size,s*8.183),navy,0,.39,0,.04,.72,.08);
   if(i%3===0){
    let y=along(g,i*size,s*5.14,.012);
    box(y,0xd8dfdf,0,0,0,.16,.006,1.56,0,-1);
   }
  }
  if(i%16===15||i===N-1)batch(g);
 }
 let base=group(scene);
 for(let x=-160;x<390;x+=20)for(let z=-235;z<235;z+=20)
  quad(base,0x88cd40,[x,-.04,z],[x+20,-.04,z],[x+20,-.04,z+20],[x,-.04,z+20]);
 batch(base);
 gantry(scene);
}
export function gantry(scene,signs=true){
 // Starting grid
 let start=along(scene,14);
 for(let i=0;i<20;i++)for(let j=0;j<3;j++)box(start,(i+j)%2?white:0x202540,-5.51+i*.58,.016,(j-1)*.58,.582,.008,.582,0,-1);
 for(let s of [-1,1]){
  box(start,navy,7.38*s,3,0,.75,6,1.03);
  box(start,scarlet,7.38*s,2.1,0,.81,3.93,1.08);
  for(let i=0;i<3;i++)box(start,white,s*7.38,1.12+i*.4,0,.83,.17,1.11);
  rod(start,navy,[s*7.38,3.77,0],[s*5.11,5.87,0],.24);
  ball(start,gold,s*7.38,6.63,0,.3,.3,.3,.15);
 }
 box(start,navy,0,5.834,0,15.7,1.56,1.17,.18);
 box(start,scarlet,0,6.588,0,15.5,.127,1.2,.051);
 for(let side of [-1,1]){
 const face=group(start);if(side<0)face.rotation.y=PI;
 for(let s of [-1,1])for(let i=0;i<8;i++)for(let j=0;j<3;j++){
  box(face,(i+j)%2?white:navy,(3.81+i*.457)*s,5.86+(j-1)*.417,.597,.46,.42,.04,0,-1);
 }
 // Hand-lettered marquee built from painted strips
 const letters={N:[[0,0,0,1],[0,1,.64,0],[.64,0,.64,1]],E:[[0,0,0,1],[0,0,.61,0],[0,.5,.46,.5],[0,1,.61,1]],D:[[0,0,0,1],[0,1,.43,1],[.43,1,.66,.76],[.66,.76,.66,.24],[.66,.24,.43,0],[.43,0,0,0]],"'":[[.1,1,.03,.74]],S:[[.6,1,0,1],[0,1,0,.5],[0,.5,.6,.5],[.6,.5,.6,0],[.6,0,0,0]],C:[[.64,1,0,1],[0,1,0,0],[0,0,.64,0]],A:[[0,0,.31,1],[.31,1,.62,0],[.1,.34,.52,.34]],R:[[0,0,0,1],[0,1,.6,1],[.6,1,.6,.51],[.6,.51,0,.51],[.28,.51,.64,0]]};
 let x=-3.36;
 for(let ch of "NED'S CAR"){
  for(let [a,b,c,d] of letters[ch]||[]){
   let w=Math.hypot(c-a,d-b);
   box(face,x<.5?white:gold,x+(a+c)/2,5.35+(b+d)/2,.62,w+.148,.18,.081,0,-1).rotation.z=Math.atan2(d-b,c-a);
  }
  x+=ch==="'"?.29:ch===' '?.31:.899;
 }
 }
 batch(start);
 if(!signs)return;
 // Direction signs face the approaching driver on the outside of each corner.
 for(let s=28;s<length;s+=10){
  let turn=bend(s);if(Math.abs(turn)<.016)continue;
  let sign=Math.sign(turn),q=along(scene,s,-sign*8.58);
  q.rotateY(sign*.99);
  box(q,navy,0,1.42,0,2.82,1.34,.149,.052);
  for(let k of [-1,1]){
   box(q,navy,k*.94,.78,0,.1,1.54,.12);
   for(let t of [-1,1])box(q,gold,k*.64,t*.245+1.42,.09,.72,.241,.023,0,-1).rotation.z=-t*sign*.742;
  }
  batch(q);
 }
}
function pine(g,x,z,h){
 let q=group(g,x,0,z),col=pick([[0x087963,0x0a9d67,0x33ba62],[0x197450,0x31a354,0x8acb36],[0x096558,0x108964,0x10ac7c]]);
 cyl(q,0x754638,0,.16*h,0,h*.047,h*.32,h*.04,7,0);
 for(let j=0;j<3;j++)cyl(q,col[j],0,(.415+j*.18)*h,0,(.24-.036*j)*h,(.46-.005*j)*h,.01*h,9,0);
 shade(q,0,.002,0,h*.345,h*.27,.28);
}
function broad(g,x,z,h){
 let q=group(g,x,0,z);
 cyl(q,0x87462c,0,.32*h,0,h*.064,.64*h,.04*h,8,0);
 let pal=pick([[0x268f44,0x60bb31,0x98d225],[0x11a372,0x4ebf48,0x9cda33],[0xff7333,0xffa113,0xffc814]]);
 for(let i=0;i<4;i++)ball(q,pal[i===3?2:i%2],Math.sin(i*2.1)*.205*h,(i===3?.793:.603)*h,Math.cos(i*2.1)*.162*h,.263*h,.268*h,.255*h,0,9);
 shade(q,-.3,.003,.18,h*.51,h*.47,.33);
}
function balloon(g,x,y,z,size,c){
 let q=group(g,x,y,z);
 const levels=[[0,.165],[.22,.23],[.62,.57],[1.03,.77],[1.39,.795],[1.69,.662],[1.92,.394],[2,0]];
 for(let j=0;j<16;j++){
  let a=j*TAU/16,b=(j+1)*TAU/16;
  let v=[],idx=[];
  for(let i=0;i<levels.length;i++){
   let [h,r]=levels[i];v.push([r*Math.sin(a),h,r*Math.cos(a)],[r*Math.sin(b),h,r*Math.cos(b)]);
   let k=2*i;if(i)idx.push(k-2,k-1,k,k,k-1,k+1);
  }faces(q,j%2?c:white,v,idx,.01);
 }
 cyl(q,gold,0,.202,0,.19,.134,.268,16);
 for(let i of [-1,1])rod(q,navy,[i*.145,.104,0],[i*.09,-.359,0],.012,0,5);
 box(q,0x9e5634,0,-.409,0,.295,.209,.275);
 box(q,0xdd8937,0,-.32,0,.316,.061,.298);
 q.scale.setScalar(size);
}
function mountain(g,x,z,h,w){
 let q=group(g,x,0,z),n=12,rings=[[],[],[],[]];
 for(let i=0;i<n;i++){
  let a=i*TAU/n,r=w*(.8+.22*rand()),y=.51+rand()*.27;
  for(let k=0;k<4;k++){
   let f=[0,y,.92+rand()*.062,1][k],rad=r*(1.1-f);
   rings[k].push([Math.sin(a)*rad+h*.16*f,h*f,Math.cos(a)*rad]);
  }
 }
 for(let i=0;i<n;i++)for(let j=0;j<3;j++){
  let l=(i+1)%n;
  quad(q,j?i%3===0?0xd3ebff:white:pick([0x537fc4,0x337bbb,0x6ca4e6,0x558bc7]),rings[j][i],rings[j][l],rings[j+1][l],rings[j+1][i]);
 }
 cyl(q,white,h*.16,h,0,w*.114,.045,w*.114,12);
}
function pennants(scene,s){
 let q=along(scene,s);
 for(let i of [-1,1]){cyl(q,navy,8.68*i,3.52,0,.066,7.05,.05,8);ball(q,gold,8.68*i,7.08,0,.13,.13,.13)}
 let height=x=>5.79+.015*x*x;
 for(let j=0;j<24;j++){
  let x=-8.68+j*17.36/24,a=x+17.36/24,y=height(x);
  rod(q,navy,[x,y,0],[a,height(a),0],.018,0,5);
  faces(q,[scarlet,gold,white,teal][j%4],[[x+.036,y,0],[a-.036,height(a),0],[x+.362,y-.897,-.069]],[0,1,2]);
 }
 batch(q);
}
function flag(scene,s,side,c){
 let q=along(scene,s,side*9.53);q.rotation.y+=side*.61;
 cyl(q,navy,0,2.378,0,.049,4.756,.036,8);
 for(let j=0;j<5;j++){
  let x=j*.291;
  quad(q,c,[x,1.52,.071*Math.sin(j)],[x+.294,1.52,.071*Math.sin(j+1)],[x+.294,4.62,.071*Math.sin(j+1)],[x,4.62,.071*Math.sin(j)]);
 }
 for(let i=0;i<4;i++)for(let j=0;j<2;j++)if((i+j)%2===0)box(q,white,.184+i*.363,1.705+j*.363,0,.364,.364,.16,0,-1);
 for(let i of [-1,1])box(q,white,.726+.171*i,3.348,.026,.566,.203,.147,0,-1).rotation.z=-i*.77;
 batch(q);
}
function windmill(scene,x,z,angle){
 let q=group(scene,x,0,z);q.rotation.y=angle;
 cyl(q,white,0,4,0,2.72,8,1.72,16);
 cyl(q,scarlet,0,9.18,0,2.31,2.84,.15,16);
 for(let i=0;i<8;i++){
  let u=group(q);u.rotation.y=TAU*i/8;
  box(u,navy,0,4,2.147,.64,1.31,.23);
 }
 shade(q,0,.002,0,4,4,.33);
 batch(q);
 const hub=group(q,0,7.557,2.62);
 for(let i=0;i<4;i++){
  let u=group(hub);u.rotation.z=i*PI/2;
  box(u,0x704431,0,2.84,0,.197,5.68,.15);
  box(u,white,.525,3.666,0,1.046,4,.116);
  box(u,scarlet,.525,5.49,0,1.059,.37,.145);
 }
 ball(hub,gold,0,0,0,.59,.59,.49);batch(hub);return hub;
}
export function buildTrack(scene){
 course(scene);
 for(let i=0;i<24;i++){
  let a=i*TAU/24,g=group(scene),x=Math.cos(a),z=Math.sin(a);
  let r=230+rand()*36;
  mountain(g,104+x*r,z*r,29+rand()*41,42+rand()*41);
  for(let j=0;j<3;j++){
   let d=182+rand()*26;
   ball(g,pick([0x46b573,0x55bd40,0x20a36a]),110+x*d+rand()*7,-5,z*d+rand()*8,34,13+rand()*18,38,0,14);
  }
  batch(g);
  let sky=group(scene,108+x*174,20+rand()*25,z*174);
  sky.rotation.y=-a+PI/2;
  for(let j=-2;j<=2;j++)ball(sky,0xffffff,j*7,j===0?4:0,rand()*2,7+rand()*7,4+rand()*9,9,-1,14);
  batch(sky);
 }
 for(let [x,y,z,r,c] of [[53,10,58,3.26,scarlet],[73,13,39,4.64,gold],[-39,14,-63,5,scarlet],[69,16,-134,7,teal],[249,10,39,5,scarlet],[124,11,16,4,gold],[160,14,-25,4.2,scarlet]]){
  let g=group(scene);balloon(g,x,y,z,r,c);batch(g)
 }
 for(let i=0;i<60;i++){
  let g=group(scene);g.range=164;let cx=-60+(i%10)*38,cz=-112+Math.floor(i/10)*41;
  for(let j=0;j<16;j++){
   let x=cx+rand()*38,z=cz+rand()*41;
   let d=d2(x,z);if(d<150)continue;
   if(d>800&&j%6===0)ball(g,pick([0x78c837,0x6fc342,0x38ab60]),x,-1,z,13,4+rand()*7,14,0,12);
   else (j%5===1?broad:pine)(g,x,z,(3.74+rand()*6)*(x>0&&x<30&&z>0&&z<40?.51:1));
  }batch(g)
 }
 for(let i=0;i<length;i+=21){
  let g=group(scene);g.range=71;
  for(let s of [-1,1]){
   for(let j=0;j<10;j++){
    let f=frame(i+rand()*21),{x,z}=f.at(s*(9.55+rand()*4)),h=.49+rand()*1.35;
    ball(g,pick([0x1ea553,0x77c824,0x43b031,0x98d535]),x,.065,z,h,h*.79,h,0,8);
   }
   for(let j=0;j<30;j++){
    let f=frame(i+rand()*21),{x,z}=f.at(s*(6.91+rand()*1.08)),h=.09+rand()*.17;
    let c=pick([white,gold,0xff868d,0xffde36]);
    faces(g,c,[[x-h*.52,h,z],[x,h*.35,z-h*.43],[x+h*.52,h,z],[x,h*1.48,z],[x,h,z+h*.45]],[0,1,3,3,1,2,0,4,3,3,4,2,0,1,4,4,1,2]);
   }
  }batch(g)
 }
 for(let s of [0,38,145,275,390,545,length-33])for(let j=0;j<3;j++)for(let t of [-1,1])flag(scene,s+7*j,t,[scarlet,gold,teal][j]);
 for(let s of [55,222,351,518,length-32])pennants(scene,s);
 return [windmill(scene,34,-31,-1.45),windmill(scene,184,-9,2.73),windmill(scene,58,49,.7)];
}
