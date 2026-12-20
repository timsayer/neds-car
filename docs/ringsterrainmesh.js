// A single-valued world-space ground mesh. Road-following ribbons fold
// across one another on the theatrical loops; each ground point instead
// belongs to its nearest road sample. The exact, banked road and shoulder
// are laid separately on top of this continuous landscape.
import {frame,length,openRoad} from './track.js';
import {V} from './render.js';
import {terrainHeight,terrainColour} from './ringsterrain.js';
import {ribbonBatch} from './ribbons.js';
const cell=8,tile=cell*8,reach=182;
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
export function theatreTerrain(root,stops,pal){
 const tiles=new Map(),start=openRoad?-34:0,end=length+(openRoad?56:0);
 const key=(x,z)=>x+':'+z;
 function ix(x){return Math.floor(x/tile)}
 // A candidate list for each tile (including its boundary), then nearest
 // point projection onto the short road tangent for smooth hill contours.
 for(let s=start;s<=end;s+=5.5){
  const f=frame(s),ch=stops[Math.max(0,stops.findLastIndex(c=>c.s<=s))],p=f.pos;
  const q={s,p,dx:f.dir.x,dz:f.dir.z,dy:f.dir.y,right:f.right,up:f.up,ch};
  for(let a=ix(p.x-reach-tile);a<=ix(p.x+reach+tile);a++)for(let b=ix(p.z-reach-tile);b<=ix(p.z+reach+tile);b++){
   const k=key(a,b);let v=tiles.get(k);if(!v){v={a,b,items:[]};tiles.set(k,v)}v.items.push(q)
  }
 }
 const cache=new Map();
 function vertex(x,z){
  const k=key(x,z);let cached=cache.get(k);if(cached)return cached;
  const items=tiles.get(key(ix(x),ix(z)))?.items??[];
  let best=Infinity,near;
  for(const q of items){const dx=x-q.p.x,dz=z-q.p.z,d=dx*dx+dz*dz;if(d<best){near=q;best=d}}
  if(!near||best>(reach+tile)**2)return {d:Infinity,p:V(x,-30,z),c:0x587751};
  const {s,p,dx,dz,dy,right,ch}=near,ux=x-p.x,uz=z-p.z,h=Math.hypot(dx,dz)||1;
  const off=(ux*(-dz)+uz*dx)/h,forward=(ux*dx+uz*dz)/h,d=Math.abs(off),[land,hill]=pal[ch.realm];
  const u=(s-ch.s)/Math.max(1,ch.end-ch.s);
  const water=(ch.realm==='river'&&(ch.key==='havens'?off<0:u>.12&&u<.84)||ch.realm==='marsh');
  let h0=terrainHeight(ch,s,off),c=terrainColour(ch,s,off,land,hill);
  if(water&&d>12){h0=Math.max(h0,ch.realm==='marsh'?-.65:-1.45);c=ch.realm==='marsh'?0x49665e:0x559fb0}
  // Keep grid triangles below the road even on a sharp bend. The nearby
  // exact shoulder covers this shallow inset. Avoid extrapolating banking
  // far from the road, where it turns into a floating wall.
  const bank=right.y*Math.max(-11,Math.min(11,off)),inset=2.7*(1-smooth((d-14)/18));
  const altitude=p.y+dy*forward/h+h0+bank-inset;
  const v={p:V(x,altitude,z),c,d:Math.sqrt(best)};cache.set(k,v);return v
 }
 const batches=new Map();
 for(const {a,b} of tiles.values()){
  const id=key(Math.floor(a/2),Math.floor(b/2)),x0=a*tile,z0=b*tile;
  let r=batches.get(id);
  for(let j=0;j<8;j++)for(let i=0;i<8;i++){
   let x=x0+i*cell,z=z0+j*cell,A=vertex(x,z),B=vertex(x+cell,z),C=vertex(x+cell,z+cell),D=vertex(x,z+cell);
   if(Math.min(A.d,B.d,C.d,D.d)>reach)continue;
   // Vertex samples share one global grid; no visible radial seams.
   if(!r){r=ribbonBatch(root,360);batches.set(id,r)}
   r.face(A.p,B.p,C.p,D.p,A.c,.009)
  }
 }
 for(const r of batches.values())r.finish()
}
