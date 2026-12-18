// The verge is regenerated in short strips from its station, so restarts,
// camera changes and crossing the lap seam all reproduce the same landscape.
import {group,T,TAU} from './render.js';
import {frame,point} from './track.js';
import {WILD,indexAt} from './northern.js';
import {seeded} from './ribbons.js';
const {floor,sin,cos,min,max}=Math;
const sides=[-1,1],ash=[0x88847b,0x626466,0xa79f91,0x76736a,0x888885,0xa49f93],
 lilac=[0x9b538b,0xbe71a4,0x834a79,0xe58ac0],bloom=[0xffc329,0xffe37b,0xe99d07],
 olive=[0x517330,0x59792d,0x789335,0x7b8432],green=[0x365d35,0x476c2f,0x43602a,0x456935];
const chunkLength=60;
export function heath(root,data){
 const {route,stops,id,length}=data,irish=id===WILD,N=Math.ceil(length/chunkLength);
 // A one-metre mask reserves left (1), right (2) or both verges (3).
 const reserved=new Uint8Array(length);
 function reserve(s,r,mask=3){
  for(let i=floor(s-r);i<=s+r;i++){
   if(irish&&(i<0||i>=length))continue;
   reserved[(i+length)%length]|=mask
  }
 }
 reserve(14,34);reserve(length-1,21);
 for(const p of stops){
  if(p.open||p.span)reserve(p.s,(p.open||p.span/2)+2);
  if(irish){
   reserve(p.s-(p.kind==='signature'?19:7),6,1);
   if(p.passport)reserve(p.s,5,2)
  }
 }
 for(const g of root.children)if(g.northSign){
  const {s,side}=g.northSign;
  reserve(s,6,side===1?2:1)
 }
 // Reject the inside of a tight hairpin even if the local cross-section
 // would be clear. The neighbouring arm of the road can be much closer.
 const path=new Map(),key=(a,b)=>a*1e5+b;
 for(let j=0;j<length;j+=3){
  const p=point(j),x=floor(p.x/18),z=floor(p.z/18);
  for(let u=x-1;u<=x+1;u++)for(let v=z-1;v<=z+1;v++){
   const tag=key(u,v);
   if(!path.has(tag))path.set(tag,[]);
   path.get(tag).push(p)
  }
 }
 function safe(p,r){
  const list=path.get(key(floor(p.x/18),floor(p.z/18)));
  for(const v of list)if((p.x-v.x)**2+(p.z-v.z)**2<(r+9.54)**2)return false;
  return true
 }
 function chunk(start){
  const blades=seeded(847393+start*23),random=seeded(200971+start*117+id*6384),pick=a=>a[floor(random()*a.length)];
  const g=group(root),v=[],ix=[],bounds=new T.Box3();
  let centre,c,d,grade=0;
  function anchor(f,k,x,offset=0){
   centre=f.at(x*k,-.09-(x-9.4)*.047);
   const a=f.yaw+offset;
   c=cos(a);d=sin(a);grade=0
  }
  function add(x,y,z,nx,ny,nz,col,tint=1){
   const px=centre.x+x*c+z*d,py=centre.y+y+grade*z,pz=centre.z-x*d+z*c;
   bounds.min.x=min(bounds.min.x,px);bounds.min.y=min(bounds.min.y,py);bounds.min.z=min(bounds.min.z,pz);
   bounds.max.x=max(bounds.max.x,px);bounds.max.y=max(bounds.max.y,py);bounds.max.z=max(bounds.max.z,pz);
   v.push(px,py,pz,nx*c+nz*d,ny,nz*c-nx*d,(col>>16)*tint,(col>>8&255)*tint,(col&255)*tint,0,1)
  }
  // Two offset rings, with a shaded foot and a lit crown. A six-sided
  // crown uses only fourteen vertices, including the poles.
  function mass(col,x,y,z,w,h,l,n=5,lean=0,wobble=.15){
   const base=v.length/11,startAngle=random()*.7,top=base+2*n+1;
   add(x,y-h,z,0,-1,0,col,.65);
   for(let k=0;k<n;k++){
    const a=startAngle+TAU*k/n,b=a+.27;
    const r=1+wobble*(random()-.5);
    add(x+.93*w*cos(a)*r,y-.33*h,z+l*sin(a)*r,.9*cos(a),-.43,.9*sin(a),col,.86);
    add(x+.85*w*cos(b)*r+lean*.6,y+.43*h,z+.85*l*sin(b)*r,.78*cos(b),.63,.78*sin(b),col);
    const i=base+1+2*k,j=base+1+2*((k+1)%n);
    ix.push(base,i,j,i,i+1,j,i+1,j+1,j,top,j+1,i+1)
   }
   add(x+lean,y+h,z,0,1,0,col,1.045)
  }
  function branch(col,x,y,z,u,b,t,r,cap){
   const base=v.length/11;
   for(let k=0;k<5;k++){
    const a=k*TAU/5,m=cos(a),n=sin(a),i=base+k*2,j=base+(k+1)%5*2;
    add(x+m*r,y,z+n*r,m,0,n,col,.8);
    add(u+cap*m,b,t+cap*n,m,0,n,col);
    ix.push(i,i+1,j,j,i+1,j+1)
   }
  }
  function tree(k){
   const h=(irish?3.7:5.6)+random()*2.9,lean=k*(.27+.54*random()),bark=irish?0x554c39:0x955335;
   branch(0x544737,0,-.6,0,lean*.35,h*.43,0,.28,.19);
   branch(bark,lean*.35,h*.41,0,lean,h*.92,0,.2,.09);
   for(let i=0;i<5;i++){
    const a=i*2.39,u=lean+(1.47-i*.22)*cos(a),z=(1.71-i*.23)*sin(a),
     y=h*(.63+.088*i)+.34*random(),color=irish?i<2?0x336139:pick(olive):[0x214c3a,0x295a43,0x315f40,0x427141,0x508342][i];
    branch(bark,lean*.55,h*(.37+.088*i),0,u,y,z,.12,.048);
    mass(color,u,y,z,1.45,irish?1.43:.76,1.55,7,k*.47,.37)
   }
  }
  function shrub(flowers,palette,h){
   mass(pick(green),0,h*.25,0,1.08,h*.62,1.66,6,0,.33);
   for(let i=0;i<4;i++){
    const y=h*(.46+random()*.26),z=i*.69-1.03,x=random()*.62-.31;
    mass(pick(palette),x,y,z,.8,h*.49,.81,5,.24,.39);
    if(flowers)for(let j=0;j<3;j++){
     const offset=random()-.5;
     mass(pick(flowers),x+offset,y+h*(.33+random()*.12),z+random()*.6-.3,.27,flowers===lilac?.24:.15,.26,4,.07)
    }
   }
  }
  // Small broken clumps leave the view open between the larger bushes.
  function grasses(high){
   const flower=blades()<.32;
   for(let j=0;j<3;j++){
    const x=blades()-.5,z=blades()*2-1,h=.27+blades()*.38;
    for(let i=-2;i<=2;i++){
     const a=v.length/11,y=h*(1-.11*Math.abs(i)),w=i*.07,t=i*.235+.04;
     const color=high?0xb39959:0x92ab49;
     add(x+w-.065,-.08,z,0,.7,.71,color,.5);
     add(x+w+.065,-.08,z,0,.7,.71,color,.62);
     add(x+t,y,z+blades()*.22,0,.7,.71,color,1.14);
     ix.push(a,a+1,a+2);
     if(!i&&flower){
      const col=high?0xcc85ab:0xffedb3;
      add(x-.084,y*.94,z,0,.7,.71,col);
      add(x+.133,y,z,0,.7,.71,col);
      add(x+.092,y+.19,z,0,.7,.71,col);
      ix.push(a+3,a+4,a+5)
     }
    }
   }
  }
  // Uneven, squared stone faces, with upright coping on the top course.
  function block(col,x,y,z,w,h,l){
   const base=v.length/11;
   for(let k=0;k<4;k++){
    const a=k<2?1:-1,b=k===0||k===3?1:-1,i=base+2*k,j=base+2*((k+1)%4);
    add(x+a*w,y-h,z+b*l,a*.7,-.13,b*.7,col,.79);
    add(x+a*w*(.68+random()*.3),y+h*(.81+random()*.3),z+b*l*.94,a*.54,.65,b*.54,col);
    ix.push(i,i+1,j,j,i+1,j+1)
   }
   ix.push(base+1,base+3,base+5,base+1,base+5,base+7)
  }
  function wall(k,f){
   grade=-f.dir.y;
   const tint=irish?0x545652:0x5a5755;
   mass(tint,0,.29,0,.52,.89,2.1,6);
   for(let row=0;row<3;row++){
    const n=row===2?6:3;
    for(let j=0;j<n;j++){
     const cap=row===2,z=(j+.5)*3/n-1.5+(row===1?.15:0);
     block(pick(ash),-k*(cap?.04:.18),.13+.375*row,z,cap?.47:.41,cap?.27+.14*random():.229,1.54/n)
    }
   }
   grade=0
  }
  function sheep(graze){
   const dark=0x343137,wool=0xfffbe7;
   for(const u of sides)for(const n of sides)branch(dark,.29*u,-.2,.53*n,.28*u,.75,.5*n,.086,.1);
   mass(wool,0,.93,0,.67,.64,1.03,7);
   mass(0xefeacf,0,1.03,-.81,.28,.29,.33);
   const h=graze?.48:1.37;
   mass(wool,0,(1+h)*.5,.72,.42,.49,.47);
   mass(dark,0,h,.99,.365,.39,.39,6);
   mass(wool,0,h+.28,.94,.378,.23,.38,5);
   mass(0x2e2830,0,h-.18,1.27,.25,.21,.21);
   for(const u of sides){
    mass(dark,u*.41,h+.16,1,.21,.088,.12,4);
    mass(0xfffbe7,u*.19,h+.038,1.302,.069,.065,.064,4)
   }
  }
  for(const k of sides){
   const landMask=k===1?2:1,choice=random();
   let flock=0;
   for(let s=start+1;s<min(length,start+chunkLength);s+=3){
    if(reserved[s]&landMask)continue;
    const i=indexAt(data,s),a=route[i],b=route[i+1],p=s-a.s<b.s-s?a:b;
    const sea=p.sea===k||p.sea===2,high=p.height>32,urban=p.kind==='town';
    const f=frame(s),u=random(),x=12.5+random()*2.34;
    if(!urban&&blades()<.44){
     anchor(f,k,10.97+blades()*1.83,blades()*.9);
     if(safe(centre,1.39))grasses(high)
    }
    anchor(f,k,x);
    if(!safe(centre,2.2))continue;
    if(choice<(irish?.29:.21)&&!high&&(!sea||irish)&&!urban){
     anchor(f,k,12.6);
     if(safe(centre,2.04))wall(k,f);
     continue
    }
    if(!sea&&!high&&!urban&&choice<.45&&u<.9){
     shrub(null,green,.88+random()*.76);continue
    }
    if(!sea&&!urban&&choice>.72&&p.height<40&&u<.41&&safe(centre,4.15)&&!reserved[s+3]&&!reserved[s-3]){
     tree(k);continue
    }
    if(!sea&&!urban&&choice>.46&&choice<.77&&!high&&(flock||u<.12)){
     anchor(f,k,x,k*(.64+random()*.97));
     sheep(random()<.49);flock=flock?flock-1:floor(random()*3);continue
    }
    if(u>.62)continue;
    if(high||u<.15){
     const h=.48+random()*(high?1.26:.43);
     mass(pick(ash),0,.07,0,1.14,h,1.38,6,.27,.42);
     mass(pick(ash),-k*.65,.06,.9,.59,h*.59,.8);
     if(u<.32)continue
    }
    const flowers=high||!irish&&choice<.66?lilac:bloom;
    shrub(random()<.68?flowers:null,flowers===lilac?green:olive,(sea?.52:.72)+random()*.37)
   }
  }
  if(v.length){
   g.data={v:new Float32Array(v),idx:new Uint32Array(ix),sh:new Uint32Array(),sphere:bounds.getBoundingSphere(new T.Sphere())};
   g.range=235
  }
  return g
 }
 const active=new Map();
 let prev;
 function load(s){
  const n=floor(s/chunkLength);
  if(n===prev)return;
  prev=n;
  const keep=new Set();
  for(let j=n-5;j<=n+5;j++){
   if(irish&&(j<0||j>=N))continue;
   const key=(j+N)%N;keep.add(key);
   if(!active.has(key))active.set(key,chunk(key*chunkLength))
  }
  for(const [key,g] of active)if(!keep.has(key)){root.remove(g);active.delete(key)}
 }
 load(0);
 return (t,q)=>load(q.s)
}
