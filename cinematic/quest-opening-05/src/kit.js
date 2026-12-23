import * as T from 'three';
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
export const V=(...p)=>new T.Vector3(...p)
export const solid=(color,params={})=>new T.MeshStandardMaterial({color,roughness:.91,...params})
export function model(p,g,m,x=0,y=0,z=0,cast=true){
 const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;p.add(o);return o
}
export function geometry(pos,idx,uv,colors){
 const g=new T.BufferGeometry()
 for(const [attr,arr,n] of [['position',pos,3],['uv',uv,2],['color',colors,3]])if(arr)g.setAttribute(attr,new T.Float32BufferAttribute(arr,n))
 g.setIndex(idx);g.computeVertexNormals();return g
}
const obj=new T.Object3D()
export function inst(p,g,m,list,cast=false){
 if(!list.length)return
 const a=new T.InstancedMesh(g,m,list.length)
 for(let [i,[x,y,z,sx,sy,sz,c,yaw,rx,rz]] of list.entries()){
  obj.position.set(x,y,z);obj.rotation.set(rx||0,yaw||0,rz||0,'YXZ');obj.scale.set(sx,sy??sx,sz??sx);obj.updateMatrix()
  a.setMatrixAt(i,obj.matrix);if(c!==undefined)a.setColorAt(i,new T.Color(c))
 }
 a.castShadow=cast;a.receiveShadow=true;a.computeBoundingSphere();p.add(a);return a
}
export function random(seed){
 const rnd=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296)
 return (a=0,b=1)=>a+rnd()*(b-a)
}
export function ring(p,c,x,y,z,r,w,n=32){
 return model(p,shape('r'+[r,w,n],()=>new T.TorusGeometry(r,w,6,n)),mat(c),x,y,z)
}
export function glow(c,i=2){
 const k=c+'glow'+i
 if(!paints.has(k))paints.set(k,new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}))
 return paints.get(k)
}
let spot
export function halo(p,c,x,y,z,w,opacity=.56,h=w){
 if(!spot){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=128
  const ctx=canvas.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
  for(const [a,b] of [[0,1],[.12,.7],[.42,.21],[1,0]])g.addColorStop(a,'rgba(255,255,255,'+b+')')
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128);spot=new T.CanvasTexture(canvas)
 }
 const a=new T.Sprite(new T.SpriteMaterial({map:spot,color:c,transparent:true,opacity,blending:T.AdditiveBlending,depthWrite:false}))
 p.add(a);a.position.set(x,y,z);a.scale.set(w,h,1);return a
}
// Combine fixed mesh instances by material, preserving UVs, GLB finishes and normals.
export function bake(root){
 root.updateWorldMatrix(true,true)
 const inv=root.matrixWorld.clone().invert(),draws=new Map(),v=V(),nm=new T.Matrix3()
 root.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.isSprite||Array.isArray(o.material))return
  const m=o.material,plain=m.type==='MeshLambertMaterial'&&!m.map&&!m.vertexColors
  const key=plain?paint:m
  if(!draws.has(key))draws.set(key,{p:[],n:[],uv:[],c:[],ix:[],nodes:[]})
  const {p,n,uv,c,ix,nodes}=draws.get(key),g=o.geometry,a=g.attributes,mx=inv.clone().multiply(o.matrixWorld),start=p.length/3
  nm.getNormalMatrix(mx)
  for(let j=0;j<a.position.count;j++){
   v.fromBufferAttribute(a.position,j).applyMatrix4(mx);p.push(v.x,v.y,v.z)
   if(a.normal)v.fromBufferAttribute(a.normal,j).applyNormalMatrix(nm);else v.set(0,1,0)
   n.push(v.x,v.y,v.z)
   if(a.uv)uv.push(a.uv.getX(j),a.uv.getY(j));else uv.push(0,0)
   if(plain)c.push(m.color.r,m.color.g,m.color.b)
   else if(a.color)c.push(a.color.getX(j),a.color.getY(j),a.color.getZ(j))
  }
  for(let j=0;j<(g.index?.count??a.position.count);j++)ix.push(start+(g.index?g.index.getX(j):j))
  nodes.push(o)
 })
 for(const [m,{p,n,uv,c,ix,nodes}] of draws){
  // Single meshes remain as authored, including their materials.
  if(nodes.length<2){nodes[0].castShadow=nodes[0].receiveShadow=true;continue}
  const g=new T.BufferGeometry()
  if(location.search.includes('test')){
   let j=0
   g.userData.tags=nodes.map(o=>{let p=V().setFromMatrixPosition(o.matrixWorld);j+=o.geometry.index?.count??o.geometry.attributes.position.count;return [j,(o.material.color?.getHexString()||'')+' '+p.toArray().map(a=>a.toFixed()).join('/')]})
  }
  for(const [name,arr,k] of [['position',p,3],['normal',n,3],['color',c,3],['uv',uv,2]])if(arr.length)g.setAttribute(name,new T.Float32BufferAttribute(arr,k))
  g.setIndex(ix);for(const node of nodes)node.removeFromParent()
  model(root,g,m,0,0,0,!m.isMeshBasicMaterial&&!m.transparent)
 }
 return root
}
