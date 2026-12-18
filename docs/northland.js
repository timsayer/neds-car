import {group,V,box,clamp,batch} from './render.js';
import {frame,point,separation,wrap} from './track.js';
import {indexAt,WILD} from './northern.js';
import {sign} from './roadsigns.js';
import {ribbonBatch,seeded} from './ribbons.js';

const {sin,cos,abs,hypot,floor}=Math;
const smooth=v=>clamp(v)**2*(3-2*clamp(v));
const seaAt=(a,k)=>a.sea===k||a.sea===2;
const shore=a=>a.waterFrom??(/beach|strand|sands|trá |bay/i.test(a.name)?25:17);
const stone=[0x676664,0x767671,0x848078,0x6a6964,0x5b5e5d];
function finish(root,s,irish){
 const f=frame(s),parent=group(root,...f.pos.toArray()),g=group(parent);
 parent.rotation.set(f.pitch,f.yaw,f.bank,'YXZ');
 const tint=irish?0x036b76:0x173c70;
 for(const k of [-1,1]){
  box(g,tint,k*9,4,0,.6,8,1.1);
  for(let j=0;j<3;j++)box(g,0xf4f4e9,k*9,1+j*1.6,0,.64,.44,1.14)
 }
 sign(parent,irish?'WILD ATLANTIC WAY':'NORTH COAST 500',18.8,2.35,tint,0xfffcee).position.set(0,7.45,0);
 for(let j=0;j<32;j++){
  const x=-7.75+j*.5;
  box(g,j%2?0xfffaf0:0x182234,x,6.04,.01,.5,.5,.45);
  for(let i=-1;i<=1;i++)box(g,(i+j)%2?0xfcfaf5:0x233037,x,.035,i*.5,.5,.022,.50)
 }
 batch(g).range=410
}
export function northLand(root,data){
 const {length,route,bridges}=data,irish=data.id===WILD,span=length/120;
 const station=s=>irish?s:wrap(s);
 function vicinity(s){
  s=station(s);
  const i=indexAt(data,s),a=route[i],b=route[i+1];
  return s-a.s<=b.s-s?a:b
 }
 const hints=[];
 for(let s=irish?-270:0;s<length+(irish?280:0);s+=10){
  const f=frame(s),a=vicinity(s);
  hints.push({x:f.pos.x,y:f.pos.y,z:f.pos.z,s,a,dx:f.right.x,dz:f.right.z,span:!!a.span&&abs(s-a.s)<a.span/2})
 }
 // A single height field shared by both sides of a hairpin. Sample the
 // closest piece of road to avoid hills poking through the next valley.
 const cache=new Map();
 function near(x,z){
  const i=floor(x/80),j=floor(z/80),key=i*1e5+j;
  let list=cache.get(key);
  if(!list){
   const cx=i*80+40,cz=j*80+40;
   let r=1e12;
   for(const p of hints)r=Math.min(r,(cx-p.x)**2+(cz-p.z)**2);
   const limit=(Math.sqrt(r)+116)**2;
   list=hints.filter(p=>(cx-p.x)**2+(cz-p.z)**2<limit);cache.set(key,list)
  }
  let ref,d=1e12;
  for(const p of list){
   const r=(x-p.x)**2+(z-p.z)**2;
   if(r<d){ref=p;d=r}
  }
  return {ref,r:Math.sqrt(d)}
 }
 function vertex(x,z){
  const {ref:p,r}=near(x,z),a=p.a,side=(x-p.x)*p.dx+(z-p.z)*p.dz>0?1:-1;
  const salt=seaAt(a,side);
  const base=p.y-3.2,noise=sin(.023*x+.032*z)+.48*cos(.07*z-.031*x)+.21*sin(.168*z-.11*x);
  const ridge=Math.pow(.5+.22*noise+.13*sin(x*.034)+.08*cos(z*.022),2);
  const rise=irish?105:158;
  let y=base+smooth((r-16)/55)*(4+noise*4)+smooth((r-31)/202)*(rise*ridge+12*sin(z*.03)*cos(x*.02));
  if(salt)y=-11+smooth((r-175)/137)*Math.max(0,ridge-.25)*rise;
  if(p.span)y=-11;
  return V(x,y,z)
 }
 function tile(x,z){
  const g=group(root),m=ribbonBatch(g,780),rows=[];
  for(let i=0;i<=8;i++){
   const row=[];
   for(let j=0;j<=8;j++){
    const a=vertex(x+10*i,z+10*j);row.push(a);
    if(i&&j){
     const b=rows[i-1][j],c=rows[i-1][j-1],d=row[j-1];
     if(Math.max(a.y,b.y,c.y,d.y)<-5)continue;
     const h=(a.y+b.y+c.y+d.y)/4,slope=(c.y-a.y)*.6+(b.y-d.y)*.4;
     const moor=sin(a.x*.047)+cos(a.z*.04)>1;
     const green=irish?(moor?0x8fa846:0x6d9443):(moor?0x997343:0x818d48);
     const colour=h>110?0x877f80:h>72||abs(slope)>11?(slope>0?0x75756a:0x595f60):slope>4?0x526f48:green;
     m.face(a,b,c,d,colour,-.95)
    }
   }
   rows.push(row)
  }
  m.face(V(x,-4,z),V(x+80,-4,z),V(x+80,-4,z+80),V(x,-4,z+80),0x1c91a3,-1.42);
  m.finish();return g
 }
 function edge(f,s,k){
  const i=indexAt(data,station(s)),a=route[i],b=route[i+1],t=smooth((station(s)-a.s)/(b.s-a.s));
  const coast=p=>seaAt(p,k)?1:0;
  const wet=coast(a)*(1-t)+coast(b)*t;
  const w=shore(a)*(1-t)+shore(b)*t;
  const c=f.at(k*w,-.44),d=f.at(k*(w+4),-.74),e=f.at(k*(w+13),-2.8);
  d.y+=(-6-d.y)*wet;e.y+=(-9-e.y)*wet;
  if(near(e.x,e.z).r<21)e.y=-9;
  return [f.at(k*9.4,-.07),c,d,e]
 }
 function chunk(start){
  const g=group(root),m=ribbonBatch(g,768),r=seeded(4571+start);
  let f=frame(start),last=[edge(f,start,-1),edge(f,start,1)];
  for(let s=start;s<start+120;s+=4){
   const b=frame(s+4),band=m.between(f,b),h=station(s+2),p=vicinity(h);
   const bridge=bridges.find(p=>abs(h-p.s)<p.span/2);
   band(-8,8,0,0,0x59575a,-1.23);
   if(s%12===0)band(-.092,.092,.035,.035,0xfff9db);
   for(const k of [-1,1]){
    if(!irish||bridge||s%8===0)band(k*7.32,k*7.53,.035,.035,irish?0xffd756:0xfbf5e6);
    band(k*8,k*9.4,0,-.07,bridge?0x989698:p.kind==='town'?0xb5ae9a:0x978877);
    const j=k===1?1:0,newRow=edge(b,s+4,k),old=last[j];last[j]=newRow;
    if(bridge){
     band(k*9.4,k*9.4,-.07,-1.15,0x555d63);continue
    }
    const heath=irish?0x83a63e:p.height>32?0x9d7c4f:0x839649;
    m.face(old[0],old[1],newRow[1],newRow[0],heath,-.95);
    m.face(old[1],old[2],newRow[2],newRow[1],seaAt(p,k)?(shore(p)>20?0xe9ce95:stone[floor(r()*5)]):heath);
    m.face(old[2],old[3],newRow[3],newRow[2],heath,-.95)
   }
   f=b
  }
  m.finish();return g
 }
 const chunks=new Map(),tiles=new Map();
 finish(root,irish?34:14,irish);
 if(irish)finish(root,length+14,true);
 let known;
 function load(s){
  const bucket=floor(s/40);
  if(known===bucket)return;
  known=bucket;
  const n=floor(s/120),keys=new Set();
  for(let i=n-6;i<=n+6;i++){
   if(irish&&(i< -2||i>span+1))continue;
   const key=irish?i:(i+span)%span;
   keys.add(key);
   if(!chunks.has(key))chunks.set(key,chunk(key*120))
  }
  for(const [i,g] of chunks)if(!keys.has(i)){root.remove(g);chunks.delete(i)}
  keys.clear();
  const p=point(s),i=floor(p.x/80),j=floor(p.z/80);
  for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++){
   if(a*a+b*b>72)continue;
   const x=i+a,z=j+b,key=x*1e5+z;keys.add(key);
   if(!tiles.has(key))tiles.set(key,tile(x*80,z*80))
  }
  for(const [i,g] of tiles)if(!keys.has(i)){root.remove(g);tiles.delete(i)}
 }
 load(0);
 return (t,q)=>load(q.s)
}
