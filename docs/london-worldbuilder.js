// World Builder v0.3: original geographic scenery adapter for Ned's Car.
// The map database is separately licensed; see LONDON-WORLDBUILDER.md.
// All coordinates use the existing London circuit projection and renderer.
import {group,V,T,clamp,batch} from './render.js';
import {londonProp} from './londonstreet.js';
import {stamp} from './ribbons.js';
import {sign} from './roadsigns.js';
import {frontDistricts,rearDistricts,outerDistricts,mapTotals} from './london-footprints.js';
const hash=(id,s=0)=>{let n=(id+s*0x9e3779b9)|0;n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296};
const choose=(arr,id,s=0)=>arr[Math.floor(hash(id,s)*arr.length)];
const tint=(c,k)=>{const v=shift=>Math.min(255,Math.round(((c>>shift)&255)*k));return v(16)<<16|v(8)<<8|v(0)};
const framePalette=[0xe4d9c7,0xc4bba7,0xe8e0cc,0xc1b5a4];
const brick=[0xa65c48,0xb47a61,0x98644d,0xb68b6d,0xc79b80,0xa97460,0xc3a184];
const stone=[0xc8b896,0xdfd0b6,0xb5a693,0xd7cfbd,0xc0b4a4,0xdcbf9f];
const concrete=[0xb6bfc3,0xc4beb1,0x8b9a9f,0xb1b8b8,0xaaa59f,0xd2cbc1];
const roofs=[0x514e53,0x655c59,0x675a50,0x7e6c5e,0x655e67,0x87796a];
function extent(rings){const pts=rings[0],xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]);return [Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]}
function ringArea(r){let a=0;for(let i=0;i<r.length;i++){const p=r[i],q=r[(i+1)%r.length];a+=p[0]*q[1]-q[0]*p[1]}return a*.5}
function centreOf(r){let cx=0,cz=0,a=0;for(let i=0;i<r.length;i++){let p=r[i],q=r[(i+1)%r.length],cross=p[0]*q[1]-q[0]*p[1];cx+=(p[0]+q[0])*cross;cz+=(p[1]+q[1])*cross;a+=cross}return Math.abs(a)>1e-5?[cx/(3*a),cz/(3*a)]:r[0]}
function inRing(x,z,r){let wet=false;for(let i=0,j=r.length-1;i<r.length;j=i++){let a=r[i],b=r[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])wet=!wet}return wet}
function inside(x,z,rings){return inRing(x,z,rings[0])&&!rings.slice(1).some(r=>inRing(x,z,r))}
function edgeDistance(x,z,r){let best=Infinity;for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length],dx=b[0]-a[0],dz=b[1]-a[1],den=dx*dx+dz*dz,t=den?clamp(((x-a[0])*dx+(z-a[1])*dz)/den):0;best=Math.min(best,(x-a[0]-dx*t)**2+(z-a[1]-dz*t)**2)}return Math.sqrt(best)}
function convex(r){let sign=0;for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length],c=r[(i+2)%r.length],k=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(k)<1e-4)continue;if(sign&&Math.sign(k)!==sign)return false;sign=Math.sign(k)}return true}
// The files contain signed, delta-encoded decimetres. A negative OSM ID
// means a multipolygon relation. Ring zero is the exterior.
export function* districtFeatures(data){
 const bytes=atob(data);let k=0;
 function get(){
  let n=0,m=1,b;
  do{b=bytes.charCodeAt(k++);n+=(b&127)*m;m*=128}while(b>=128);
  return n
 }
 const signed=()=>{const n=get();return n%2?-(n+1)/2:n/2};
 while(k<bytes.length){
  const type=get(),id=signed(),height=get()/10,flags=get(),rings=[];
  let x=0,z=0;
  for(let i=get();i;i--){
   const r=[];for(let j=get();j;j--){x+=signed();z+=signed();r.push([x/10,z/10])}
   rings.push(r)
  }
  yield {type,id,height,flags,rings}
 }
}
// Pack directly into the game's indexed terrain format. One opaque draw
// per visible block, including the window pattern on the walls.
function tile(root,x,z,distant){
 const v=[],idx=[],bounds=new T.Box3(),tmp=V();
 function vertex(a,b,c,nx,ny,nz,color,spec=.035,alpha=1){
  bounds.expandByPoint(tmp.set(a-x,b,c-z));
  v.push(a-x,b,c-z,nx,ny,nz,color>>>16,color>>8&255,color&255,spec,alpha)
 }
 function face(color,points){
  const i=v.length/11,a=points[0],b=points[1],c=points[2];
  const nx=(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),
   ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),
   nz=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  const n=Math.hypot(nx,ny,nz)||1;
  for(const p of points)vertex(...p,nx/n,ny/n,nz/n,color);
  for(let j=1;j<points.length-1;j++)idx.push(i,i+j,i+j+1)
 }
 function flat(c,rings,y,spec=.03){
  const first=v.length/11;
  for(const r of rings)for(const [a,b] of r)vertex(a,y,b,0,1,0,c,spec);
  const list=r=>r.map(([a,b])=>new T.Vector2(a,b));
  if(rings.length===1&&rings[0].length===4&&convex(rings[0]))idx.push(first,first+2,first+1,first,first+3,first+2);
  else for(const [a,b,c] of T.ShapeUtils.triangulateShape(list(rings[0]),rings.slice(1).map(list)))idx.push(first+a,first+c,first+b)
 }
 function wall(a,b,base,top,nx,nz,col,style,bays,floors){
  const i=v.length/11;
  vertex(a[0],base,a[1],nx,0,nz,col,style,0);
  vertex(a[0],top,a[1],nx,0,nz,col,style,floors);
  vertex(b[0],top,b[1],nx,bays,nz,col,style,floors);
  vertex(b[0],base,b[1],nx,bays,nz,col,style,0);
  idx.push(i,i+1,i+2,i,i+2,i+3)
 }
 function finish(){
  if(!idx.length)return 0;
  const g=group(root,x,0,z);g.name='London district';g.facade=true;
  g.data={v:new Float32Array(v),idx:new Uint32Array(idx),sh:new Uint32Array(),sphere:bounds.getBoundingSphere(new T.Sphere())};
  g.range=740+g.data.sphere.radius;
  return v.length/11
 }
 return {wall,face,flat,finish}
}
const shops=[
 ['BAKERY',0x713344],['BOOKS',0x174943],['COFFEE',0x864223],['THE FOX',0x1e3a34],
 ['FLOWERS',0x663757],['DELI',0x315b68],['TEA ROOM',0x1a5260],['BISTRO',0xa6392f],
 ['TAILOR',0x19344b],['RECORDS',0x3a4667],['THE BELL',0x683547],['MARKET',0x397255],
 ['PIE & MASH',0x24435a],['CHEMIST',0x1e675a],['GALLERY',0x242a32],['THE STAG',0x1d3930]
];
const shopSigns=new Map();
function shopfront(out,root,id,length,at,nx,nz,stats){
 const [label,c]=choose(shops,id,57),w=Math.min(12,length-.35),u0=.5-w/length/2,uw=w/length;
 const pt=(u,h,o)=>at(u0+u*uw,h,o+.067);
 const plate=(paint,l,r,y,t,o)=>out.face(paint,[pt(l,y,o),pt(l,t,o),pt(r,t,o),pt(r,y,o)]);
 plate(c,0,1,-.25,3.06,.044);
 for(let i=0;i<5;i++){
  plate(i===2?0x1d2e38:0x365063,i/5+.015,(i+1)/5-.015,i===2?.04:.52,2.11,.072);
  plate(0xf6d797,i/5+.015,(i+1)/5-.015,1.8,1.9,.086)
 }
 plate(0xe9c88c,0,1,2.2,2.25,.09);
 if(!shopSigns.has(label))shopSigns.set(label,sign(null,label,5,.79,c,0xffe6b2));
 const centre=pt(.5,2.64,.096);
 const g=stamp(root,shopSigns.get(label),V(...centre),Math.atan2(nx,nz),1,120);
 g.name='London shopfront';g.scale.x=Math.min(w/5,1.25);
 if(hash(id,59)>.32){
  const n=Math.round(w*1.4)|1;
  for(let j=0;j<n;j++)out.face(j%2?0xffefce:c,[pt(j/n,2.23,.09),pt(j/n,1.9,.84),pt((j+1)/n,1.9,.84),pt((j+1)/n,2.23,.09)])
 }
 stats.shops++
}
function building(out,o,city,near,stats,clearView){
 const {rings,id,height,flags}=o,r=rings[0],p=centreOf(r);
 const site=near?city.nearest({x:p[0],z:p[1]},150):null;
 const close=site&&site.d<48,small=flags&16,short=flags&8,business=flags&4,mat=flags&3;
 const modern=mat===3,cityCore=p[0]>-590&&p[1]<-65;
 const fallback=small?3.4:short?9+hash(id,1)*5:business?18+hash(id,2)*15:cityCore?17+hash(id,3)*17:13+hash(id,3)*10;
 let h=clamp((height||fallback)*city.data.scale*(height>95?1.04:1.61),1.7,111);
 if(close&&!small&&!short)h=Math.max(h,7.1);
 // Retain the footprint even on a monument's approach. Step down only
 // the roof in a tight viewing corridor, leaving the rest of the block.
 if(close&&clearView({x:p[0],z:p[1]},0)&&h<39)h=Math.min(h,6.4+hash(id,43)*3.6);
 const base=-.27,top=base+h,floors=clamp(Math.round(h/(modern?1.8:1.92)),1,59);
 const paint=mat===1?brick:mat===2?stone:modern?concrete:cityCore||business?hash(id,2)>.4?stone:concrete:hash(id,8)>.34?brick:stone;
 const color=choose(paint,id),trim=choose(framePalette,id,8),roof=modern?tint(color,.74):choose(roofs,id,4);
 let store=null;
 for(const ring of rings)for(let i=0;i<ring.length;i++){
  const a=ring[i],b=ring[(i+1)%ring.length],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
  if(len<.04)continue;
  const nx=dz/len,nz=-dx/len,c=tint(color,.905+hash(id,i+9)*.13);
  const bays=Math.max(1,Math.round(len/(modern?1.26:1.73+hash(id,6)*.56)));
  out.wall(a,b,base,top,nx,nz,c,modern?12:business||mat===2?11:10,bays,floors);
  if(!close||len<1.15)continue;
  const at=(u,y,o)=>[a[0]+dx*u+nx*o,y,a[1]+dz*u+nz*o];
  const strip=(color,y,t,o)=>out.face(color,[at(0,y,o),at(0,t,o),at(1,t,o),at(1,y,o)]);
  strip(modern?0x485c69:trim,top-.23,top+.06,.066);
  strip(tint(c,.72),base,.21,.04);
  const front=nx*(site.x-(a[0]+b[0])*.5)+nz*(site.z-(a[1]+b[1])*.5);
  if(front<=0)continue;
  if(!modern&&h>5)strip(trim,3.04,3.22,.082);
  if(small||h<4.2||site.d>38)continue;
  // Scale doorways and shop windows to the kart. Emphasise the face
  // closest to the road rather than the longest wall of a deep plot.
  const mid=at(.5,0,0),toRoad=Math.hypot(site.x-mid[0],site.z-mid[2]);
  const score=front/Math.max(1,toRoad)*8+Math.min(len,9)-toRoad*.59;
  if(!short&&len>3.7&&(!store||store.score<score))store={at,nx,nz,len,score};
  if(len>2.45&&toRoad<31){
   const panel=(paint,l,r,y,t,o)=>out.face(paint,[at(l,y,o),at(l,t,o),at(r,t,o),at(r,y,o)]);
   const trimColor=modern?0x7695a5:trim;
   const width=Math.min(.12,.2/len);
   panel(trimColor,0,width,.02,top,.046);
   panel(trimColor,1-width,1,.02,top,.046);
   if(!modern&&hash(id,18)>.47)panel(trimColor,0,1,top-.57,top-.44,.09);
   const door=choose([0x284535,0x722c32,0x233648,0x1c312c,0x564134],id,4);
   const u=hash(id,12)>.5?.32:.68,w=Math.min(.22,.78/len);
   panel(trimColor,u-w*1.17,u+w*1.17,-.18,2.59,.047);
   panel(modern?0x234357:door,u-w,u+w,-.17,2.3,.063);
   panel(0x7693a0,u-w*.81,u+w*.81,modern?.26:1.72,2.11,.076);
   panel(0xf4c879,u+w*.54,u+w*.69,.92,1.06,.084);
   if(!modern&&len>5&&hash(id,14)<.5){
    const x=.12+.73*hash(id,29),t=.31/len;
    for(const offset of [-t,t])panel(tint(c,.78),x+offset-t*.72,x+offset+t*.72,top-.24,top+1.16,.06);
    panel(0x593b36,x-t*2,x+t*2,top+1.11,top+1.29,.075)
   }
  }
 }
 if(store&&hash(id,54)<(business?.95:.76))shopfront(out,city.root,id,store.len,store.at,store.nx,store.nz,stats);
 const pitched=!modern&&(flags&32||short||hash(id,82)<.23)&&rings.length===1&&r.length<=8&&convex(r);
 if(pitched){
  const rise=Math.min(2.5,Math.sqrt(Math.abs(ringArea(r)))*.23);
  for(let i=0;i<r.length;i++){
   const a=r[i],b=r[(i+1)%r.length];
   out.face(tint(roof,.88+hash(id,i)*.25),[[a[0],top,a[1]],[p[0],top+rise,p[1]],[b[0],top,b[1]]])
  }
 }else out.flat(roof,rings,top);
 if(close&&!pitched&&!small&&inside(p[0],p[1],rings)&&edgeDistance(p[0],p[1],r)>1.7){
  const [x,z]=p,w=modern?1.4:.65,y=top+(modern?.83:1.18),c=modern?0x839399:color;
  const cap=[[x-w,z-w],[x+w,z-w],[x+w,z+w],[x-w,z+w]];
  for(let j=0;j<4;j++){let a=cap[j],b=cap[(j+1)%4];out.face(c,[[a[0],top,a[1]],[a[0],y,a[1]],[b[0],y,b[1]],[b[0],top,b[1]]])}
  out.flat(0x655b59,[cap],y+.02)
 }
}
function street(out,points,size){
 const width=[.38,.77,1.26,2.03][size],h=-.184+.009*size;
 for(let j=1;j<points.length;j++){
  const a=points[j-1],b=points[j],x=b[0]-a[0],z=b[1]-a[1],l=Math.hypot(x,z);
  if(l<.1)continue;
  const v=(p,w,y)=>[p[0]+z*w/l,y,p[1]-x*w/l];
  function strip(w,y,c){out.face(c,[v(a,-w,y),v(b,-w,y),v(b,w,y),v(a,w,y)])}
  if(size)strip(width+.34,h-.014,0xc5bbab);
  strip(width,h,[0xd4c5ab,0x99918a,0x73737b,0x686c73][size]);
  if(size>2)strip(.032,h+.025,0xe8ddbf)
 }
}
function tree(out,o){
 const [x,z]=o.rings[0][0],id=o.id,h=3.6+hash(id,54)*4.25,w=h*.33,c=choose([0x416d3c,0x77994b,0x658238,0x8ba95b,0x54844e],id);
 const v=(i,rad,y)=>[x+Math.cos(i*PI2/6)*rad,y,z+Math.sin(i*PI2/6)*rad];
 for(let j=0;j<6;j++){
  const a=v(j,w,h*.64),b=v(j+1,w,h*.64),l=v(j,.19,h*.35),r=v(j+1,.19,h*.35);
  out.face(0x735643,[v(j,.19,-.28),l,r,v(j+1,.19,-.28)]);
  out.face(tint(c,.72),[l,a,b,r]);
  out.face(tint(c,.91+hash(id,j)*.21),[a,[x,h,z],b])
 }
}
// Nested lawns and water often cover the same ground. Keep their
// elevations ordered in both the chase camera and the high aerial view.
function greenSpace(out,{id,rings,type}){
 const lake=type===2;
 const colour=lake?0x49889b:choose([0x819c59,0x91aa6e,0x779453,0x9cb175],id);
 out.flat(colour,rings,lake?-.202:-.25+hash(id,13)*.038,-.95)
}
const PI2=2*Math.PI;
export function londonWorldBuilder(city,clearView){
 const stats={...mapTotals,mappedBuildings:0,sourceHeight:0,estimatedHeight:0,clippedBuildings:0,parks:0,blocks:0,vertices:0,shops:0,loadedTrees:0,loadedMeshes:0};
 const ids=new Set(),grid=new Map(),selected=[],parks=[],roads=[];
 function index(item){
  const e=item.extent;
  for(let x=Math.floor(e[0]/45);x<=Math.floor(e[2]/45);x++)
   for(let z=Math.floor(e[1]/45);z<=Math.floor(e[3]/45);z++){
    let k=x+':'+z;if(!grid.has(k))grid.set(k,[]);grid.get(k).push(item)
   }
 }
 function occupies(p,r=0,includeParks=true){
  for(let x=Math.floor((p.x-r)/45);x<=Math.floor((p.x+r)/45);x++)
   for(let z=Math.floor((p.z-r)/45);z<=Math.floor((p.z+r)/45);z++)for(const item of grid.get(x+':'+z)||[]){
    if(item.park&&!includeParks)continue;
    const e=item.extent;if(p.x+r<e[0]||p.x-r>e[2]||p.z+r<e[1]||p.z-r>e[3])continue;
    if(inside(p.x,p.z,item.rings)||edgeDistance(p.x,p.z,item.rings[0])<r)return true
   }
  return false
 }
 const pause=()=>new Promise(done=>setTimeout(done,0));
 const attached=!!city.root.parent;
 async function install(data,near){
  const buckets=new Map();
  let start=performance.now();
  for(const o of districtFeatures(data)){
   const [a,b]=o.rings[0][0],x=Math.floor(a/80),z=Math.floor(b/80),key=x+':'+z;
   if(!buckets.has(key))buckets.set(key,{x,z,features:[]});
   buckets.get(key).features.push(o)
  }
  for(const {x,z,features} of buckets.values()){
   if(!near&&performance.now()-start>7){
    await pause();if(attached&&!city.root.parent)return;
    start=performance.now()
   }
   const out=tile(city.root,(x+.5)*80,(z+.5)*80,!near);
   for(const o of features){
    const {rings,id,type,flags}=o;
   if(type===0){
    if(!ids.has(id)){
     ids.add(id);stats.mappedBuildings++;
     if(flags&64)stats.sourceHeight++;else stats.estimatedHeight++;
     if(flags&128)stats.clippedBuildings++
    }
    building(out,o,city,near,stats,clearView);stats.loadedMeshes++;
    if(near){
     const item={id,rings,extent:extent(rings),sourceHeight:!!(flags&64),clipped:!!(flags&128)};
     selected.push(item);index(item)
    }
   }else if(type===1||type===2){
    const item={id,rings,extent:extent(rings),park:true};
    if(near)index(item);
    if(type===1){parks.push(item);stats.parks++}
    greenSpace(out,o)
   }else if(type===3){street(out,rings[0],flags);if(near&&flags>=2)roads.push(o)}
   else if(type===4){tree(out,o);stats.loadedTrees++}
   }
   stats.vertices+=out.finish();stats.blocks++
  }
 }
 const front=frontDistricts.map(data=>install(data,true));
 stats.sideTraffic=sideTraffic(city,roads,occupies);
 // Keep the near blocks synchronous with street furniture. Fetch and build
 // the remaining boroughs progressively without holding up the race.
 const ready=(async()=>{
  await Promise.all(front);
  const pending=rearDistricts.map(load=>load().catch(e=>({error:e})));
  for(const request of pending){
   const module=await request;
   if(attached&&!city.root.parent)return;
   if(module.error)throw module.error;
   await install(module.default,false)
  }
  stats.complete=true
 })().catch(e=>{stats.error=String(e);console.error('London district load failed',e)});
 // A module is a 400-unit district. Only extrude 80-unit blocks within
 // sight of the active camera. Drop distant geometry, including its parent
 // node, so the renderer's weak buffer cache can release it.
 const neighbourhood=new Map(),districts=outerDistricts.map((d,i)=>({...d,i}));
 let lastEye=null,serial=0,task=Promise.resolve();
 function focus(eye,force=false){
  if(!force&&lastEye&&Math.hypot(eye.x-lastEye.x,eye.z-lastEye.z)<75)return task;
  const x=eye.x,z=eye.z,request=++serial;
  lastEye={x,z};
  const distance=o=>Math.hypot(o.x-x,o.z-z);
  const relevant=h=>Math.hypot(Math.max(0,Math.abs(h.x-x)-200),Math.max(0,Math.abs(h.z-z)-200))<805;
  async function refresh(){
   if(request!==serial||!stats.complete)return;
   for(const [key,block] of neighbourhood)if(distance(block)>916){
    city.root.remove(block.node);neighbourhood.delete(key)
   }
   let time=performance.now();
   const stale=()=>request!==serial||(attached&&!city.root.parent);
   for(const district of districts.filter(relevant).sort((a,b)=>distance(a)-distance(b))){
    if(stale())return;
    // Keep an index of the encoded features for nearby districts. Once
    // the camera moves away the import stays cached but its index can go.
    if(!district.groups){
     const data=await district.load();
     if(stale())return;
     const groups=new Map();
     for(const item of districtFeatures(data.default)){
      const [a,b]=item.rings[0][0],i=Math.floor(a/80),j=Math.floor(b/80),key=i+':'+j;
      if(!groups.has(key))groups.set(key,{x:i*80+40,z:j*80+40,items:[]});
      groups.get(key).items.push(item)
     }
     district.groups=groups
    }
    for(const [id,block] of district.groups){
     const key=district.i+':'+id;
     if(neighbourhood.has(key)||distance(block)>805)continue;
     if(performance.now()-time>5){await pause();if(stale())return;time=performance.now()}
     const node=group(city.root),out=tile(node,block.x,block.z,true);
     node.name='Outer London';
     let buildings=0;
     for(const item of block.items){
      const {rings,type,flags,id}=item;
      if(type===0){building(out,item,city,false,stats,clearView);buildings++}
      else if(type===3)street(out,rings[0],flags);
      else greenSpace(out,item)
     }
     out.finish();
     neighbourhood.set(key,{x:block.x,z:block.z,node,buildings})
    }
   }
   for(const h of districts)if(!relevant(h))delete h.groups;
   stats.activeOuterBlocks=neighbourhood.size;
   stats.activeOuterMeshes=Array.from(neighbourhood.values()).reduce((n,o)=>n+o.buildings,0)
  }
  task=ready.then(refresh).catch(e=>{stats.outerError=String(e);console.error('London skyline load failed',e)});
  return task
 }
 city.mappedScenery={stats,occupies,selected,parks,ready,focus};
 return city.mappedScenery
}
// On the adjacent roads short stretches of traffic wait at the kerb.
// Keep these visual vehicles on the mapped streets, off the kart route.
function sideTraffic(city,roads,occupies){
 const models={};
 for(const kind of ['bus','taxi']){
  const g=group(null);londonProp(g,kind);models[kind]=batch(g)
 }
 const fleet=[];
 for(const {rings,id,flags} of roads){
  const r=rings[0];
  for(let j=1;j<r.length;j++){
   const a=r[j-1],b=r[j],dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);
   if(length<10.5)continue;
   const u=dx/length,v=dz/length;
   const kind=flags===3&&length>17&&hash(id,j)<.44?'bus':'taxi';
   const k=kind==='bus'?.52:.46,side=hash(id,44+j)<.5?1:-1;
   const offset=side*(flags===3?.89:.52),cx=(a[0]+b[0])*.5+v*offset,cz=(a[1]+b[1])*.5-u*offset;
   const gap=kind==='bus'?3.35:1.58;
   if(!city.nearest({x:cx,z:cz},65)||fleet.some(o=>(cx-o.cx)**2+(cz-o.cz)**2<12*12))continue;
   const reach=Math.min(length*.5-gap,7);
   const at=d=>V(cx+u*d,-.164,cz+v*d);
   let valid=true;
   for(let t=-reach-gap;t<=reach+gap;t+=1){
    const point=at(t);
    if(occupies(point,.84,false)||!city.free(point,.91)||city.nearest(point,15.55)){valid=false;break}
   }
   if(!valid)continue;
   const heading=Math.atan2(-u*side,-v*side);
   const car=stamp(city.root,models[kind],at(-reach*side),heading,k,145);
   car.name='London side street '+kind;car.moving=true;
   // A queue rolls forward and waits. Reset only when well behind
   // the player, so no vehicle turns or teleports in the camera view.
   fleet.push({cx,cz,car,at,phase:hash(id,59),side,reach,s:city.nearest({x:cx,z:cz},65).s,start:null})
  }
 }
 city.events.push((t,q)=>{
  if(!q)return;
  for(const row of fleet){
   const delta=Math.abs(row.s-q.s);
   if(Math.min(delta,city.data.length-delta)>180){row.start=null;continue}
   if(row.start===null)row.start=t;
   const u=clamp((t-row.start-.9*row.phase)/3.7);
   row.car.position.copy(row.at((u*u*(3-2*u)*2-1)*row.reach*row.side))
  }
 });
 return fleet.length
}
