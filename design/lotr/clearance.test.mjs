// Downward rays from camera height. These catch scenery and support intrusions
// that a station-only simulation cannot detect. No GPU or texture fetch needed.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../../docs/three.js';
import {world} from '../../docs/phase1/world.js';
import {frame,finish,air} from '../../docs/phase1/route.js';
test('Five sight and driving lines clear of static scenery',t=>{
 const load=T.TextureLoader.prototype.load;
 T.TextureLoader.prototype.load=()=>new T.Texture();
 const scene=new T.Scene();scene.fog=new T.Fog(0,60,240);
 try{world(scene)}finally{T.TextureLoader.prototype.load=load}
 scene.updateMatrixWorld(true);
 const bucket=new Map(),key=(x,z)=>Math.floor(x/12)*1024+Math.floor(z/12);
 const v=new T.Vector3(),u=new T.Vector3(),w=new T.Vector3();
 scene.traverse(m=>{
  if(!m.isMesh||m.material.isShaderMaterial)return;
  const geo=m.geometry,ix=geo.index,attr=geo.attributes.position;
  const read=(p,j)=>p.fromBufferAttribute(attr,ix?ix.getX(j):j).applyMatrix4(m.matrixWorld);
  for(let i=0;i<(ix?.count??attr.count);i+=3){
   read(v,i);read(u,i+1);read(w,i+2);
   if(Math.max(v.y,u.y,w.y)<.06)continue;
   const tri=[v.clone(),u.clone(),w.clone()];
   const x0=Math.floor(Math.min(v.x,u.x,w.x)/12),x1=Math.floor(Math.max(v.x,u.x,w.x)/12);
   const z0=Math.floor(Math.min(v.z,u.z,w.z)/12),z1=Math.floor(Math.max(v.z,u.z,w.z)/12);
   for(let a=x0;a<=x1;a++)for(let b=z0;b<=z1;b++){
    let k=a*1024+b;if(!bucket.has(k))bucket.set(k,[]);bucket.get(k).push(tri)
   }
  }
 });
 let bad=[],count=0;
 const ray=new T.Ray(new T.Vector3(),new T.Vector3(0,-1,0));
 for(let s=0;s<=finish;s++)for(const lane of [-6,-3,0,3,6]){
  const p=frame(s,lane),h=p.y+air(s);ray.origin.set(p.x,h+5.6,p.z);count++;
  for(const tri of bucket.get(key(p.x,p.z))||[]){
   if(ray.intersectTriangle(...tri,false,v)&&v.y>h+.09){
    bad.push([s,lane,+(v.y-h).toFixed(2)]);break
   }
  }
 }
 t.diagnostic(count+' samples, '+bad.length+' obstructions');
 assert.equal(bad.length,0,JSON.stringify(bad.slice(0,25)))
})
