// Volcanic island, from the plates of cooling lava to the ash column.
import {group,V,faces,batch,ball,TAU,clamp} from './render.js';
import {seeded,stamp} from './ribbons.js';
import {d2} from './track.js';
const {sin,cos}=Math;
// A flat-shaded mesh with optional hot-to-cold colour ramps on individual faces.
export function stone(g){
 const v=[],c=[],ix=[];
 function face(a,b,d,e,col,col2=col){
  const i=v.length;
  v.push(a,b,d); c.push(col,col,col2);ix.push(i,i+1,i+2);
  if(e){v.push(e);c.push(col2);ix.push(i,i+2,i+3)}
 }
 function bake(){if(ix.length)faces(g,c,v,ix)}
 return {face,bake}
}
export function basalt(geo,x,y,z,r,h,phi,rnd,hot=false){
 const n=6,cap=[],base=[];
 const lean=r*(rnd()-.5)*.48;
 const col=[0x342239,0x473044,0x40304a,0x513142,0x653541,0x532a35];
 for(let i=0;i<n;i++){
  const a=phi+TAU*i/n,dx=cos(a)*r,dz=sin(a)*r;
  cap.push([x+dx*.8+lean,y+h+r*.21*(rnd()-.5),z+dz*.8]);
  base.push([x+dx,y,z+dz])
 }
 for(let i=0;i<n;i++){
  const j=(i+1)%n;
  geo.face(cap[i],cap[j],base[j],base[i],col[i],hot?0xcc421a:0x211c32);
  geo.face(cap[i],cap[j],[x+lean,y+h+.05*r,z],null,hot?0x9f4935:0x7f4b4a,hot?0x592b3e:0x61404b)
 }
}
function island(root,rnd){
 // Broad lava lake. Draw irregular, drifting-looking rafts of frozen crust
 // surrounded by broken seams of glowing rock, with no repeated texture.
 for(let u=-4;u<4;u++)for(let w=-4;w<4;w++){
  const g=group(root),geo=stone(g);
  for(let i=0;i<9;i++)for(let j=0;j<9;j++){
   const x=(u*9+i)*24,z=(w*9+j)*24-320;
   const y=-11.5,t=()=>y+rnd()*.5;
   const centre=[x+9+rnd()*6,t()+.5,z+9+rnd()*6];
   const edge=(x,z)=>[x+8.8*sin(x*7.33-z*.193),y,z+8.8*cos(x*.49+z*2.43)];
   const p=[edge(x,z),edge(x+24,z),edge(x+24,z+24),edge(x,z+24)];
   const crust=rnd()<.51,ash=crust?0x602239:rnd()<.5?0xca2916:0xa9211c;
   const ring=p.map(a=>a.map((b,k)=>b+(centre[k]-b)*(.09+.32*rnd())));
   for(let l=0;l<4;l++){
    const k=(l+1)%4;
    geo.face(p[l],p[k],ring[k],ring[l],rnd()<.2?0xffb92a:0xff7111,crust?0xd33510:0xff5811);
    geo.face(ring[l],ring[k],centre,null,crust?0x762536:0xff4811,ash)
   }
   if(rnd()<.087&&d2(x,z)>44**2)basalt(geo,x,-14,z,3+rnd()*8,6+rnd()**2*36,rnd(),rnd,true)
  }
  geo.bake();batch(g).range=685
 }
}
function cone(root,rnd,x,z,base,scale,main){
 const g=group(root,x,base,z),geo=stone(g);
 g.scale.setScalar(scale);
 const spokes=main?88:50;
 const flow=[],noise=[];
 for(let i=0;i<spokes;i++){
  noise[i]=rnd();
  flow[i]=rnd()<.24?Math.ceil(rnd()*6)+3:0
 }
 // Crater lip, rills and a progressively widening talus fan. Each patch
 // shares its four corners with its neighbours, even along the lava runs.
 let previous;
 const rings=[[2,149],[34,163],[44,153],[56,130],[68,114],[77,98],[95,79],[126,56],[167,25],[214,-13],[238,-32]];
 const rock=[0x332038,0x412641,0x542843,0x682e3c,0x5a3544,0x7e3c40];
 for(let j=0;j<rings.length;j++){
  const [r,h]=rings[j];
  const row=noise.map((v,i)=>{
   const a=i*TAU/spokes+.024*sin(i*.27+j*1.7);
   const radius=r*(.945+v*.086+rnd()*.056);
   return [cos(a)*radius,h+(v-.5)*9+rnd()*4,sin(a)*radius]
  });
  if(previous)for(let i=0;i<spokes;i++){
   const k=(i+1)%spokes;
   const hot=j<=flow[i],near=flow[k]>=j||flow[(i+spokes-1)%spokes]>=j;
   const c=rock[Math.floor(noise[k]*rock.length)];
   const a=previous[i],b=previous[k],d=row[k],e=row[i];
   if(j===1)geo.face(a,b,d,e,0xffd736,0xff4110);
   else if(hot){
    geo.face(a,b,d,e,0xf4390b,0xfd1e00);
    const strand=(p,r,t)=>[p[0]+(r[0]-p[0])*t,p[1]+1.1,p[2]+(r[2]-p[2])*t];
    geo.face(strand(a,b,.19),strand(a,b,.76),strand(e,d,.76),strand(e,d,.19),j<5?0xffe356:0xffa519,0xff7d13)
   }else{
    geo.face(a,b,d,null,j<3?0xe43e1a:near?0x9a362d:c,c);
    geo.face(e,d,a,null,near?0x802937:c,j<3?0xee4721:c)
   }
  }
  previous=row
 }
 geo.bake();batch(g).facade=true
}
function eruption(root,rnd){
 const smoke=[],embers=[];
 const shape=(colour,n)=>{
  const g=group(null);
  for(let i=0;i<n;i++)ball(g,colour,i?rnd()-.5:0,i?rnd()-.5:0,i?rnd()-.5:0,1,.89,.87,.0,7);
  return batch(g)
 };
 const coal=shape(0x453145,4),soot=shape(0x302439,4),hot=shape(0x8d352c,3);
 for(let i=0;i<22;i++){
  const obj=stamp(root,i<6?hot:i%2?soot:coal,V(),0,1,1080);obj.facade=true;obj.moving=true;
  smoke.push({obj,a:rnd()*TAU,i})
 }
 const spark=group(null);
 ball(spark,0xff5810,0,-.85,0,1,1.47,1,-1,6);
 ball(spark,0xffdd39,0,0,0,1.08,1.15,1.08,-1,6);
 batch(spark);
 for(let i=0;i<53;i++){
  const obj=stamp(root,spark,V(),0,1,940);obj.facade=true;obj.moving=true;
  embers.push({obj,a:rnd()*TAU,s:rnd()*.6+.4,f:.17+rnd()*.2})
 }
 return t=>{
  for(const {obj,a,i} of smoke){
   const life=(i*.618+t*.105)%1;
   const h=life*(i<6?60:193)+7,wind=.31*h;
   const w=(i<6?11:15)+h*.202;
   obj.position.set(cos(a)*w+wind,153+h,-506+sin(a)*w);
   obj.rotation.y=a+t*.22;
   obj.scale.setScalar(w*(.73+.25*cos(a+t))*clamp((1-life)*4)*clamp(life*5))
  }
  for(const {obj,a,s,f} of embers){
   const u=(a+f*t)%1,r=(35+138*u)*s;
   const h=158+s*(375*u*(1-u)-49*u*u);
   obj.position.set(cos(a)*r,h,-506+sin(a)*r);
   obj.quaternion.setFromUnitVectors(V(0,1,0),V(138*cos(a),375-848*u,138*sin(a)).normalize());
   obj.scale.setScalar(s*(2.75+sin(t+a))*clamp((1-u)*5)*clamp(u*10))
  }
 }
}
export function lavaIsland(root){
 const rnd=seeded(7453);
 island(root,rnd);
 cone(root,rnd,0,-506,0,1,true);
 for(const [x,z,k] of [[795,-553,1.3],[-815,-364,1.45],[235,-1065,1.55],[-472,330,1.2],[-754,-1122,1.25],[377,264,.84],[-51,502,.71],[-146,-1207,1.2]])cone(root,rnd,x,z,-4,k,false);
 return eruption(root,rnd)
}
