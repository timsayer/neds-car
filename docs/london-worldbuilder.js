// World Builder v0.1: original geographic scenery adapter for Ned's Car.
// The map database is separately licensed; see LONDON-WORLDBUILDER.md.
// All coordinates use the existing London circuit projection and renderer.
import {group,batch,faces,ball,cyl,V,T,clamp} from './render.js';
import {stamp,seeded} from './ribbons.js';
import {londonFootprints,londonGreen} from './london-footprints.js';
const hash=(id,s=0)=>{let n=(id+s*0x9e3779b9)|0;n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296};
const choose=(arr,id,s=0)=>arr[Math.floor(hash(id,s)*arr.length)];
const tint=(c,k)=>{const v=shift=>Math.min(255,Math.round(((c>>shift)&255)*k));return v(16)<<16|v(8)<<8|v(0)};
const framePalette=[0xe4d9c7,0xc4bba7,0xe8e0cc,0xc1b5a4];
const brick=[0xa65c48,0xb47a61,0x98644d,0xb68b6d,0xc79b80,0xa97460,0xc3a184];
const stone=[0xc8b896,0xdfd0b6,0xb5a693,0xd7cfbd,0xc0b4a4,0xdcbf9f];
const concrete=[0xb6bfc3,0xc4beb1,0x8b9a9f,0xb1b8b8,0xaaa59f,0xd2cbc1];
const glass=[0x31536b,0x477287,0x668c9a,0x517081,0x89a2ac,0x3d5a71];
const roofs=[0x514e53,0x655c59,0x675a50,0x7e6c5e,0x655e67,0x87796a];
function ringsOf(record){
 return record.map(raw=>{
  const points=[];
  for(let i=0;i<raw.length;i+=2){const pt=[raw[i]/10,raw[i+1]/10],last=points.at(-1);if(!last||pt[0]!==last[0]||pt[1]!==last[1])points.push(pt)}
  return points;
 }).filter(a=>a.length>=3)
}
function extent(rings){const pts=rings[0],xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]);return [Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]}
function ringArea(r){let a=0;for(let i=0;i<r.length;i++){const p=r[i],q=r[(i+1)%r.length];a+=p[0]*q[1]-q[0]*p[1]}return a*.5}
function centreOf(r){let cx=0,cz=0,a=0;for(let i=0;i<r.length;i++){let p=r[i],q=r[(i+1)%r.length],cross=p[0]*q[1]-q[0]*p[1];cx+=(p[0]+q[0])*cross;cz+=(p[1]+q[1])*cross;a+=cross}return Math.abs(a)>1e-5?[cx/(3*a),cz/(3*a)]:r[0]}
function inRing(x,z,r){let wet=false;for(let i=0,j=r.length-1;i<r.length;j=i++){let a=r[i],b=r[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])wet=!wet}return wet}
function inside(x,z,rings){return inRing(x,z,rings[0])&&!rings.slice(1).some(r=>inRing(x,z,r))}
function edgeDistance(x,z,r){let best=Infinity;for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length],dx=b[0]-a[0],dz=b[1]-a[1],den=dx*dx+dz*dz,t=den?clamp(((x-a[0])*dx+(z-a[1])*dz)/den):0;best=Math.min(best,(x-a[0]-dx*t)**2+(z-a[1]-dz*t)**2)}return Math.sqrt(best)}
function convex(r){let sign=0;for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length],c=r[(i+2)%r.length],k=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(k)<1e-4)continue;if(sign&&Math.sign(k)!==sign)return false;sign=Math.sign(k)}return true}
function samples(rings,step=3){const p=[];for(const r of rings)for(let i=0;i<r.length;i++){let a=r[i],b=r[(i+1)%r.length],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/step));for(let j=0;j<n;j++)p.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}return p}
function skin(root,name,x,z){
 const coords=[],colours=[],idx=[];const tile=group(root,x,0,z);tile.name=name;tile.range=370;
 function face(c,verts){const i=coords.length;for(const p of verts){coords.push([p[0]-x,p[1],p[2]-z]);colours.push(c)}for(let j=1;j<verts.length-1;j++)idx.push(i,i+j,i+j+1)}
 function flat(c,rings,y){let list=rings.flat(),base=coords.length;for(const p of list){coords.push([p[0]-x,y,p[1]-z]);colours.push(c)}
  const pointlist=r=>r.map(([a,b])=>new T.Vector2(a,b));
  let tri=T.ShapeUtils.triangulateShape(pointlist(rings[0]),rings.slice(1).map(pointlist));
  for(let [a,b,c] of tri){const u=list[a],v=list[b],w=list[c];if((v[0]-u[0])*(w[1]-u[1])-(v[1]-u[1])*(w[0]-u[0])>0)[b,c]=[c,b];idx.push(base+a,base+b,base+c)}
 }
 function finish(){if(!idx.length){root.remove(tile);return null}faces(tile,colours,coords,idx,.045);batch(tile);return tile}
 return {face,flat,finish};
}
// Generate a modest, deterministic architecture grammar on actual footprints.
// The compressed race projection is intentionally not a metre-perfect sim.
function building(out,record,rings,p,nearest,scale,sector){
 const dist=nearest.d;
 const [id,height,levels,kind,roof,material]=record;
 
 const estimate=height||levels?height||levels*3.3:kind===2?30:kind===1?16:10+Math.floor(hash(id,3)*11);
 const h=Math.max(3.8,Math.min(69,estimate*scale*1.44));
 const modern=material===3||kind===2&&h>11;
 const city=sector>3670||sector<180;
 const facade=material===1?choose(brick,id):material===2?choose(stone,id):modern?choose(concrete,id):city?choose([...stone,...brick,...concrete],id):choose([...brick,...brick,...stone],id);
 const roofColor=modern?tint(facade,.75):choose(roofs,id,2);
 const trim=choose(framePalette,id,5),base=-.255,top=h+base,first=Math.min(1.65,h*.23);
 const floors=Math.max(2,Math.min(dist<38?9:6,levels?Math.round(levels):Math.round(h/1.4)));
 const floorH=(h-first)/Math.max(1,floors-1);
 const close=dist<39;
 for(const r of rings)for(let i=0;i<r.length;i++){
  const a=r[i],b=r[(i+1)%r.length],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(len<.06)continue;
  const nx=dz/len,nz=-dx/len,side=tint(facade,.93+hash(id,i+12)*.10);
  const front=close&&(nx*(nearest.x-(a[0]+b[0])/2)+nz*(nearest.z-(a[1]+b[1])/2)>-.3);
  const at=(u,y,offset=0)=>[a[0]+dx*u+nx*offset,y,a[1]+dz*u+nz*offset];
  const panel=(c,u1,u2,y1,y2,o=.017)=>out.face(c,[at(u1,y1,o),at(u1,y2,o),at(u2,y2,o),at(u2,y1,o)]);
  panel(side,0,1,base,top,0);
  // Stone plinths, roof cornices, sash glazing and glass curtain-wall rhythm.
  panel(tint(side,.80),0,1,base,base+.35);
  panel(modern?tint(side,.70):trim,0,1,top-.22,top+.09,.029);
  if(len<1.0)continue;
  if(modern&&front){
   const bays=Math.max(1,Math.min(7,Math.floor(len/1.4)));
   for(let j=0;j<bays;j++){
    const u=(j+.5)/bays,rw=.35/bays;
    panel(choose(glass,id,i*31+j),u-rw,u+rw,base+first,top-.28,.021);
    if(j===0)for(let f=1;f<floors;f++){const y=base+first+f*floorH;panel(tint(side,.60),0,1,y-.055,y+.055,.043)}
   }
  }else{
   const cols=Math.max(1,Math.min(front?8:3,Math.floor(len/(front?1.45:2.8))));
   for(let f=0;f<floors;f++){
    const y=f===0?base+.28:base+first+(f-1)*floorH+.13;
    const fh=f===0?first-.43:floorH*.66;if(fh<.24||y+fh>top-.12)continue;
    for(let j=0;j<cols;j++){
     const u=(j+.5)/cols,rw=(f===0&&kind===1?.40:.27)/cols,reflection=choose(glass,id,i*117+j*17+f);
     if(front&&!modern)panel(trim,u-rw-.045/cols,u+rw+.045/cols,y-.055,y+fh+.055,.015);
     panel(reflection,u-rw,u+rw,y,y+fh,.034);
     if(front&&f!==0&&!modern)panel(trim,u-.014/cols,u+.014/cols,y,y+fh,.052);
    }
    if(front&&f>0&&f%2===1&&!modern)panel(tint(trim,.83),0,1,y-.15,y-.095,.031)
   }
  }
 }
 const outer=rings[0],area=Math.abs(ringArea(outer));
 const pitched=roof!==2&&!modern&&(roof===1||hash(id,7)>.52)&&rings.length===1&&outer.length<=7&&convex(outer)&&area>5;
 if(pitched){let [x,z]=centreOf(outer);let e=extent(rings),r=Math.max(.4,Math.min(2.25,Math.min(e[2]-e[0],e[3]-e[1])*.37));
  for(let i=0;i<outer.length;i++){const a=outer[i],b=outer[(i+1)%outer.length];out.face(tint(roofColor,.87+hash(id,41+i)*.19),[[a[0],top,a[1]],[x,top+r,z],[b[0],top,b[1]]])}
 }else out.flat(roofColor,rings,top);
 // Chimneys/skylights are intentionally original procedural details.
 if(close&&!modern&&area>18&&hash(id,31)>.45&&inside(p[0],p[1],rings)){
  const [x,z]=p,y=top+(pitched?.65:0),w=.42,h=.6;
  for(const [a,b] of [[[x-w,z-w],[x+w,z-w]],[[x+w,z-w],[x+w,z+w]],[[x+w,z+w],[x-w,z+w]],[[x-w,z+w],[x-w,z-w]]])out.face(tint(facade,.83),[[a[0],y,a[1]],[a[0],y+h,a[1]],[b[0],y+h,b[1]],[b[0],y,b[1]]]);
  out.face(roofColor,[[x-w,y+h,z-w],[x-w,y+h,z+w],[x+w,y+h,z+w],[x+w,y+h,z-w]])
 }
}
export function londonWorldBuilder(city,clearView){
 const chunks=new Map(),selected=[],parks=[],grid=new Map();
 let rejected=0,tagged=0,clipped=0;
 const key=(x,z)=>Math.floor(x/45)+':'+Math.floor(z/45);
 function index(item){const e=item.extent;for(let x=Math.floor(e[0]/45);x<=Math.floor(e[2]/45);x++)for(let z=Math.floor(e[1]/45);z<=Math.floor(e[3]/45);z++){let k=x+':'+z;if(!grid.has(k))grid.set(k,[]);grid.get(k).push(item)}}
 function occupies(p,r=0,includeParks=true){
  const seen=new Set();
  for(let x=Math.floor((p.x-r)/45);x<=Math.floor((p.x+r)/45);x++)for(let z=Math.floor((p.z-r)/45);z<=Math.floor((p.z+r)/45);z++)for(const item of grid.get(x+':'+z)||[]){
   if(seen.has(item)||item.park&&!includeParks)continue;seen.add(item);
   const e=item.extent;if(p.x+r<e[0]||p.x-r>e[2]||p.z+r<e[1]||p.z-r>e[3])continue;
   if(inside(p.x,p.z,item.rings)||edgeDistance(p.x,p.z,item.rings[0])<r)return true
  }
  return false
 }
 function chunk(x,z,green=false){const a=Math.floor(x/65),b=Math.floor(z/65),k=a+':'+b+':'+green;if(!chunks.has(k))chunks.set(k,skin(city.root,green?'Mapped London green space':'Mapped London street block',(a+.5)*65,(b+.5)*65));return chunks.get(k)}
 for(const record of londonFootprints){
  const rings=ringsOf(record[7]);if(!rings.length)continue;
  const e=extent(rings),p=centreOf(rings[0]),centre=V(p[0],-.25,p[1]),nearest=city.nearest(centre,145);
  if(!nearest||nearest.d>123||clearView(centre,Math.min(7,Math.sqrt(Math.abs(ringArea(rings[0])))*.4))||
   samples(rings).some(([x,z])=>!city.free(V(x,0,z),.37))||!city.free(centre,.37)){rejected++;continue}
  const out=chunk(p[0],p[1]);building(out,record,rings,p,nearest,city.data.scale,nearest.s);
  const item={id:record[0],rings,extent:e,sourceHeight:!!(record[1]||record[2]),clipped:!!record[6],s:nearest.s};
  selected.push(item);index(item);
  if(item.sourceHeight)tagged++;if(item.clipped)clipped++;
 }
 for(const record of londonGreen){
  const rings=ringsOf(record[1]);if(!rings.length)continue;
  const p=centreOf(rings[0]),e=extent(rings);
  if(samples(rings,5).some(([x,z])=>city.wet(V(x,0,z),.3)))continue;
  const item={id:record[0],rings,extent:e,park:true};parks.push(item);index(item);
  const color=choose([0x819c59,0x91aa6e,0x779453,0x9cb175],record[0]);
  chunk(p[0],p[1],true).flat(color,rings,-.176);
 }
 let count=0;
 const treeModels=[];
 for(let k=0;k<4;k++){const g=group(null),r=seeded(481+k*77);cyl(g,0x725842,0,2.05,0,.22,4.6,.12,6);
  for(let j=0;j<6;j++){const a=j*2.4,rr=.75+r()*.7,y=3.3+r()*1.4;ball(g,choose([0x497a45,0x5d8e4b,0x85a35b,0x729b56],k,j),Math.cos(a)*rr,y,Math.sin(a)*rr,1.37,1.66,1.35,0,6)}
  ball(g,0x719653,0,4.8,0,1.7,1.65,1.7,0,7);treeModels.push(batch(g))
 }
 const spots=[];
 for(const park of parks){
  if(count>=190)break;
  const e=park.extent,area=Math.abs(ringArea(park.rings[0]));if(area<120)continue;
  const rng=seeded(park.id|0),n=Math.min(65,Math.ceil(area/32));
  for(let j=0;j<n&&count<190;j++){
   const x=e[0]+rng()*(e[2]-e[0]),z=e[1]+rng()*(e[3]-e[1]),p=V(x,-.17,z);
   if(!inside(x,z,park.rings)||!city.free(p,2.4)||occupies(p,2.2,false)||clearView(p,2.7)||spots.some(v=>(v[0]-x)**2+(v[1]-z)**2<28))continue;
   spots.push([x,z]);const o=stamp(city.root,treeModels[j%4],p,rng()*6.28,.7+rng()*.55,245);o.name='London mapped park tree';count++
  }
 }
 let blocks=0,vertices=0;
 for(const c of chunks.values()){const t=c.finish();if(t){blocks++;vertices+=t.data.v.length/11;t.facade=t.name==='Mapped London street block'}}
 city.mappedScenery={occupies,selected,parks,stats:{mappedBuildings:selected.length,sourceHeight:tagged,estimatedHeight:selected.length-tagged,clippedBuildings:clipped,parks:parks.length,trees:count,blocks,vertices,rejected,candidates:londonFootprints.length}};
 return city.mappedScenery
}
