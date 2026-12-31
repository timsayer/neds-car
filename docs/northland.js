import {highlandsY,noise} from './atlantic.js';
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
  if(irish){
   const j=indexAt(data,p.s),lo=route[j],hi=route[j+1];
   const q=smooth((p.s-lo.s)/(hi.s-lo.s));
   const water=(1-q)*Number(seaAt(lo,side))+q*Number(seaAt(hi,side));
   const y=p.span?-10:highlandsY(x,z,r,p,water);
   const v=V(x,y,z);
   v.surf=water>.08?r-(shore(lo)*(1-q)+shore(hi)*q):110;
   return v
  }
  const base=p.y-3.2,noise=sin(.023*x+.032*z)+.48*cos(.07*z-.031*x)+.21*sin(.168*z-.11*x);
  const ridge=Math.pow(.5+.22*noise+.13*sin(x*.034)+.08*cos(z*.022),2);
  const rise=irish?105:158;
  let y=base+smooth((r-16)/55)*(4+noise*4)+smooth((r-31)/202)*(rise*ridge+12*sin(z*.03)*cos(x*.02));
  if(salt)y=-11+smooth((r-175)/137)*Math.max(0,ridge-.25)*rise;
  if(p.span)y=-11;
  return V(x,y,z)
 }
 // Clustered windbreaks, outcrops and skerries grow out of the same
 // underlying field used by the rendered triangles. No separate scene nodes.
 function scatter(m,a,b,c,d,rock,rand){
  const midX=.5*(a.x+c.x),midZ=.5*(a.z+c.z);
  const midY=.5*(b.y+d.y);
  const patch=noise(midX*.013+7,midZ*.013);
  const q=near(midX,midZ);
  if(q.r<39||q.r>240||q.ref.span)return;
  const shore=midY<-4&&q.r<92&&q.r>42&&q.ref.a.sea!==0;
  if(shore&&patch<.714||!shore&&(midY<.3||midY>51||rock||patch<.52))return;
  const coast=shore,exposed=coast||patch<.61;
  if(exposed&&!coast&&rand()<.45)return;
  const y=coast?-4.24:midY-.26;
  const h=coast?1+rand()*2.2:exposed?1.14+rand():4.5+rand()*5.6;
  const w=coast?1.41+rand()*2.91:exposed?1.26:1.55+rand()*1.34;
  const seed=rand()*6.28;
  // Dark, broken cypress crowns merge into soft groups at a distance.
  function layer(k,r){
   const pts=[];
   for(let j=0;j<6;j++){
    const angle=j*1.0472+seed+.24*k;
    const rad=w*r*(.84+.37*rand());
    pts.push(V(midX+rad*cos(angle)-h*k*.1,y+h*k+rand()*h*.12,midZ+rad*sin(angle)))
   }
   return pts
  }
  if(!exposed){
   // The lower half of a distant copse is dark and irregular. Stagger
   // branch tips to break the outline above the grass.
   const deep=patch>.68?0x152921:0x26301f,mid=patch>.68?0x233d30:0x34472d;
   let prev=layer(-.43,.57);
   for(let j=0;j<4;j++){
    const ring=layer([.33,.45,.72,.95][j],[1,.59,.79,.22][j]);
    for(let i=0;i<6;i++)m.face(prev[i],ring[i],ring[(i+1)%6],prev[(i+1)%6],j===0||j===2?deep:mid,-1);
    prev=ring
   }
   m.face(prev[0],prev[1],prev[2],prev[3],mid,-1);
   m.face(prev[0],prev[3],prev[4],prev[5],mid,-1);
   for(let i=0;i<21;i++){
    const t=i/21,v=2.4*i+seed,dx=cos(v)*w,dz=sin(v)*w,r=(1.34-t*.76)*(.78+rand()*.45);
    const x=midX-.1*h*t,z=midZ,u=y+h*(.12+t*.86);
    m.face(V(x-.48*dz,u,z+.48*dx),V(x+dx*r,u-h*.14,z+dz*r),V(x+.48*dz,u,z-.48*dx),V(x,u+h*.15,z),i%3===0?0x44583b:mid,-1)
   }
   return
  }
  let last=layer(-.6,.65);
  const palette=coast?[0x464446,0x64605a,0x7d786b]:exposed?[0x494739,0x5d6037,0x878452]:
   patch>.68?[0x172e29,0x284234,0x455b3e]:[0x1d3324,0x374e2e,0x62723e];
  for(let j=0;j<3;j++){
   const row=layer([.27,.68,.96][j],[1,.81,exposed?.54:.17][j]);
   for(let i=0;i<6;i++)m.face(last[i],row[i],row[(i+1)%6],last[(i+1)%6],palette[j],coast?-1.04:-1);
   last=row
  }
  m.face(last[0],last[1],last[2],last[3],palette[2],coast?-1.04:-1);
  m.face(last[0],last[3],last[4],last[5],palette[2],coast?-1.04:-1)
 }
 function tile(x,z){
  const g=group(root),m=ribbonBatch(g,780),rows=[];
  const count=irish?12:8,step=80/count;
  const rand=seeded(x*97+z*7347+17);
  for(let i=0;i<=count;i++){
   const row=[];
   for(let j=0;j<=count;j++){
    const a=vertex(x+step*i,z+step*j);row.push(a);
    if(i&&j){
     const b=rows[i-1][j],c=rows[i-1][j-1],d=row[j-1];
     if(irish&&Math.min(a.y,b.y,c.y,d.y)<-3.6){
      const sea=t=>{const v=V(t.x,-4,t.z);v.foam=t.surf;return v};
      m.face(sea(a),sea(b),sea(c),sea(d),0x1b5460,-1.42)
     }
     if(irish&&rand()<.54)scatter(m,a,b,c,d,Math.abs(a.y-c.y)>3.8||Math.abs(b.y-d.y)>3.8,rand);
     if(Math.max(a.y,b.y,c.y,d.y)<-5)continue;
     const h=(a.y+b.y+c.y+d.y)/4,slope=(c.y-a.y)*.6+(b.y-d.y)*.4;
     const moor=sin(a.x*.047)+cos(a.z*.04)>1;
     const green=irish?(moor?0x8fa846:0x6d9443):(moor?0x997343:0x818d48);
     const colour=h>110?0x877f80:h>72||abs(slope)>11?(slope>0?0x75756a:0x595f60):slope>4?0x526f48:green;
     if(irish){
      const rock=abs(slope)>7||h>83;
      m.face(a,b,c,d,rock?0x655f57:moor?0x88854a:0x66773c,rock?-1.04:-.95)
     }else m.face(a,b,c,d,colour,-.95)
    }
   }
   rows.push(row)
  }
  if(!irish)m.face(V(x,-4,z),V(x+80,-4,z),V(x+80,-4,z+80),V(x,-4,z+80),0x1c91a3,-1.42);
  m.finish();return g
 }
 function edge(f,s,k){
  const i=indexAt(data,station(s)),a=route[i],b=route[i+1],t=smooth((station(s)-a.s)/(b.s-a.s));
  const coast=p=>seaAt(p,k)?1:0;
  const wet=coast(a)*(1-t)+coast(b)*t;
  let w=shore(a)*(1-t)+shore(b)*t;
  if(irish)w=Math.max(12.75,w+wet*(1.9*sin(s*.13)+.79*sin(s*.38)+.42*cos(s*.81)));
  const c=f.at(k*w,-.44),d=f.at(k*(w+4),-.74),e=f.at(k*(w+13),-2.8);
  d.y+=(-6-d.y)*wet;e.y+=(-9-e.y)*wet;
  if(near(e.x,e.z).r<21)e.y=-9;
  if(irish){
   const path=f.at(k*9.4,-.07);
   const rock=c.clone().lerp(d,.32);
   rock.x+=.66*sin(s*1.63);rock.z+=.52*cos(s*2.7);
   rock.y+=.49*sin(s*.73);
   return [path,c,d,e,rock]
  }
  return [f.at(k*9.4,-.07),c,d,e]
 }
 function chunk(start){
  const g=group(root),m=ribbonBatch(g,768),r=seeded(4571+start);
  let f=frame(start),last=[edge(f,start,-1),edge(f,start,1)];
  for(let s=start;s<start+120;s+=4){
   const b=frame(s+4),band=m.between(f,b),h=station(s+2),p=vicinity(h);
   const bridge=bridges.find(p=>abs(h-p.s)<p.span/2);
   band(-8,8,0,0,irish?0x484749:0x59575a,-1.23);
   if(s%12===0)band(-.092,.092,.035,.035,0xfff9db);
   for(const k of [-1,1]){
    if(!irish||bridge||s%8===0)band(k*7.32,k*7.53,.035,.035,irish?0xffd756:0xfbf5e6);
    band(k*8,k*9.4,0,-.07,bridge?0x989698:p.kind==='town'?0xb5ae9a:0x978877,irish?-1.09:-1);
    const j=k===1?1:0,newRow=edge(b,s+4,k),old=last[j];last[j]=newRow;
    if(bridge){
     band(k*9.4,k*9.4,-.07,-1.15,0x555d63);continue
    }
    const heath=irish?0x727d37:p.height>32?0x9d7c4f:0x839649;
    m.face(old[0],old[1],newRow[1],newRow[0],heath,-.95);
    if(irish){
     const marine=seaAt(p,k),beach=shore(p)>20;
     const c=marine?(beach?0xc1aa80:0x605953):heath,spec=marine?(beach?-1.11:-1.04):-.95;
     m.face(old[1],old[4],newRow[4],newRow[1],c,spec);
     m.face(old[4],old[2],newRow[2],newRow[4],c,spec)
    }else m.face(old[1],old[2],newRow[2],newRow[1],seaAt(p,k)?(shore(p)>20?0xe9ce95:stone[floor(r()*5)]):heath);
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
