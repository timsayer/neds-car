// Pick heel/toe contact samples from each rig once, then use the current
// lower-leg matrices after posing. This also works when a dancer changes feet.
import * as T from 'three'
const contacts=new WeakMap(),v=new T.Vector3(),m=new T.Matrix4()
function samples(mesh){
 const g=mesh.geometry
 if(contacts.has(g))return contacts.get(g)
 const {position:p,skinIndex:j}=g.attributes,feet=[]
 mesh.skeleton.bones.forEach((bone,index)=>{
  if(!bone.name.startsWith(mesh.skeleton.bones.some(j=>j.name==='FootL')?'Foot':'Shin'))return
  const pts=[]
  for(let i=0;i<p.count;i++)if(j.getX(i)===index)pts.push(new T.Vector3().fromBufferAttribute(p,i))
  if(!pts.length)return
  const row=new Set()
  for(let a=-1.2;a<1.25;a+=.17)for(let k of [-.19,.19]){
   const h=q=>q.y*Math.cos(a)+q.z*Math.sin(a)+k*q.x
   row.add(pts.reduce((a,b)=>h(a)<h(b)?a:b))
  }
  feet.push({index,points:[...row]})
 })
 contacts.set(g,feet)
 return feet
}
export function plantFeet(person,hop=0){
 if(person.custom){person.hop=hop;return}
 const {body,p}=person
 const mesh=body.children.find(o=>o.isSkinnedMesh&&samples(o).length)
 if(!mesh||body.userData.gandalfMotion?.startsWith('Run'))return
 const feet=samples(mesh)
 if(!feet.length)return
 body.position.y=0
 p.updateWorldMatrix(true,true)
 let y=Infinity
 for(let {index,points} of feet){
  m.multiplyMatrices(mesh.skeleton.bones[index].matrixWorld,mesh.skeleton.boneInverses[index])
  for(let a of points)y=Math.min(y,v.copy(a).applyMatrix4(m).y)
 }
 body.position.y=p.matrixWorld.elements[13]-y+hop
}
