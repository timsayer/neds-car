import * as T from '../three.js';
import {frame} from './route.js';
export {clamp,ease} from './route.js';
const paints=new Map(),shapes=new Map();
export function mat(c){if(c?.isMaterial)return c;if(!paints.has(c))paints.set(c,new T.MeshLambertMaterial({color:c}));return paints.get(c)}
function shape(key,fn){if(!shapes.has(key))shapes.set(key,fn());return shapes.get(key)}
function place(p,o,x,y,z){p?.add(o);o.position.set(x,y,z);return o}
export function group(p,x=0,y=0,z=0){return place(p,new T.Group(),x,y,z)}
export function anchor(p,s,x=0,h=0){const f=frame(s,x,h),q=group(p,f.x,f.y,f.z);q.rotation.y=f.yaw;return q}
function mesh(p,g,c,x,y,z,w,h,d){const m=place(p,new T.Mesh(g,mat(c)),x,y,z);m.scale.set(w,h,d);return m}
export function box(p,c,x,y,z,w,h,d){return mesh(p,shape('b',()=>new T.BoxGeometry()),c,x,y,z,w,h,d)}
export function ball(p,c,x,y,z,w,h,d,n=9){return mesh(p,shape('s'+n,()=>new T.SphereGeometry(1,n,Math.max(4,n*.65|0))),c,x,y,z,w,h,d)}
export function cone(p,c,x,y,z,r,t,h,n=9){const a=Math.max(r,t)||1;return mesh(p,shape([r/a,t/a,n].join(),()=>new T.CylinderGeometry(t/a,r/a,1,n)),c,x,y,z,a,h,a)}
export function rod(p,c,a,b,r,n=7){let v=new T.Vector3(...b).sub(new T.Vector3(...a)),m=cone(p,c,...a.map((x,i)=>(x+b[i])/2),r,r,v.length(),n);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m}
const paint=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
export function merge(g){
 const pos=[],col=[],nor=[],idx=[],v=new T.Vector3();
 g.updateWorldMatrix(true,true);
 const inv=g.matrixWorld.clone().invert();
 g.traverse(q=>{
  if(!q.isMesh)return;
  const m=inv.clone().multiply(q.matrixWorld),nm=new T.Matrix3().getNormalMatrix(m),{position,normal,color}=q.geometry.attributes,c=q.material.color,j=pos.length/3;
  for(let i=0;i<position.count;i++){
   v.fromBufferAttribute(position,i).applyMatrix4(m);pos.push(v.x,v.y,v.z);
   v.fromBufferAttribute(normal,i).applyMatrix3(nm).normalize();nor.push(v.x,v.y,v.z);
   if(color){v.fromBufferAttribute(color,i);col.push(v.x*c.r,v.y*c.g,v.z*c.b)}else col.push(c.r,c.g,c.b)
  }
  const ix=q.geometry.index;for(let i=0;i<(ix?ix.count:position.count);i++)idx.push(j+(ix?ix.array[i]:i));
 });
 g.clear();if(!idx.length)return g;
 const geo=new T.BufferGeometry();
 for(const [key,data] of [['position',pos],['normal',nor],['color',col]])geo.setAttribute(key,new T.Float32BufferAttribute(data,3));
 geo.setIndex(idx);g.add(new T.Mesh(geo,paint));return g
}
