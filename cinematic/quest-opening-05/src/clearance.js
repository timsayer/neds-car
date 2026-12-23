// Five lines through each metre of the visible road. Mesh-to-lane broad phase
// keeps this check affordable even for instanced, textured scenery.
import * as T from 'three'
import {limit,inside} from './opening.js'
import {frame,stages} from './route.js'
export function clearance(id,scene,show,camera,progress){
 const g=stages[id-1],bad=[],cells=new Map(),key=(x,z)=>Math.floor(x/8)*10000+Math.floor(z/8)
 let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity
 // Whole-stage survey, or use a moving six-metre window for transient effects.
 const centre=g.start+g.len*(progress??.45)
 const first=progress==null?g.start:Math.max(g.start,Math.floor(centre-3))
 const last=progress==null?g.end:Math.min(g.end,Math.ceil(centre+3))
 show.update(centre,g.seconds*(progress??.45),.016,camera)
 scene.updateMatrixWorld(true)
 for(let s=first;s<last;s++)for(let lane of [-6,-3,0,3,6]){
  const {x,y,z}=frame(s,lane*Math.min(1,limit(s)/6)),k=key(x,z)
  if(!cells.has(k))cells.set(k,[])
  cells.get(k).push({x,y,z,lane,s,ceiling:inside(s)>0?3.35:5.97})
  x0=Math.min(x0,x);z0=Math.min(z0,z);x1=Math.max(x1,x);z1=Math.max(z1,z)
 }
 const v=new T.Vector3(),u=v.clone(),w=v.clone(),r=v.clone(),matrix=new T.Matrix4()
 const ray=new T.Ray(v.clone(),new T.Vector3(0,-1,0))
 scene.traverseVisible(m=>{
  if(!m.isMesh||m.isSkinnedMesh||m.material?.isShaderMaterial||m.material?.transparent||m.userData.car||m.userData.weather)return
  // A streaming cloak can cross the empty road behind the ferry.
  // Check fabric against occupied lanes in the moving survey.
  if(m.userData.movingCloth&&progress==null)return
  const geo=m.geometry,ix=geo.index,attr=geo.attributes.position
  if(!geo.boundingSphere)geo.computeBoundingSphere()
  const read=(p,j)=>p.fromBufferAttribute(attr,ix?ix.getX(j):j).applyMatrix4(matrix)
  for(let inst=0;inst<(m.isInstancedMesh?m.count:1);inst++){
   if(m.isInstancedMesh){m.getMatrixAt(inst,matrix);matrix.premultiply(m.matrixWorld)}else matrix.copy(m.matrixWorld)
   v.copy(geo.boundingSphere.center).applyMatrix4(matrix)
   const R=geo.boundingSphere.radius*matrix.getMaxScaleOnAxis()
   if(v.x<x0-R||v.x>x1+R||v.z<z0-R||v.z>z1+R)continue
   for(let i=0;i<(ix?.count??attr.count);i+=3){
    read(v,i);read(u,i+1);read(w,i+2)
    const a=Math.floor(Math.min(v.x,u.x,w.x)/8),b=Math.floor(Math.max(v.x,u.x,w.x)/8)
    const c=Math.floor(Math.min(v.z,u.z,w.z)/8),d=Math.floor(Math.max(v.z,u.z,w.z)/8)
    for(let j=a;j<=b;j++)for(let k=c;k<=d;k++){
     const list=cells.get(j*10000+k);if(!list)continue
     for(const q of list){
      if(q.hit||Math.max(v.y,u.y,w.y)<q.y+.17||Math.min(v.y,u.y,w.y)>q.y+q.ceiling)continue
      ray.origin.set(q.x,q.y+q.ceiling,q.z)
      if(ray.intersectTriangle(v,u,w,false,r)&&r.y>q.y+.17){
       q.hit=1;bad.push([q.s-g.start,q.lane,+(r.y-q.y).toFixed(1),m.userData.land?'terrain':m.isInstancedMesh?'inst-'+(m.material.name||m.geometry.type):geo.userData.tags?.find(([j])=>j>i)?.[1]||(m.material.name||m.material.color.getHexString())])
      }
     }
    }
   }
  }
 })
 return bad
}
