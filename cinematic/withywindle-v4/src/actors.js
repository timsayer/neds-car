import * as T from 'three';
// Preserve the artist's head, hand, garment and joint transforms while
// drawing a whole animated figure in one pass. All instances reuse a mesh.
const templates=new WeakMap();
const cloth=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,side:T.DoubleSide});
function compile(model){
 const pos=[],normals=[],colours=[],index=[],weights=[],joints=[],names=[];
 model.updateMatrixWorld(true);
 const p=new T.Vector3(),n=new T.Vector3(),xform=new T.Matrix3();
 model.traverse(o=>{
  if(!o.isMesh)return;
  let joint=o.parent;
  while(joint!==model&&!joint.name)joint=joint.parent;
  if(!names.includes(joint.name))names.push(joint.name);
  const j=names.indexOf(joint.name),g=o.geometry,base=pos.length/3;
  const colour=o.material.color;
  xform.getNormalMatrix(o.matrixWorld);
  for(let i=0;i<g.attributes.position.count;i++){
   p.fromBufferAttribute(g.attributes.position,i).applyMatrix4(o.matrixWorld);
   n.fromBufferAttribute(g.attributes.normal,i).applyNormalMatrix(xform);
   pos.push(p.x,p.y,p.z);normals.push(n.x,n.y,n.z);colours.push(colour.r,colour.g,colour.b);
   joints.push(j,0,0,0);weights.push(1,0,0,0)
  }
  if(g.index)for(let i=0;i<g.index.count;i++)index.push(base+g.index.getX(i));
  else for(let i=0;i<g.attributes.position.count;i++)index.push(base+i);
 });
 const geo=new T.BufferGeometry();
 for(const [attr,a,k] of [['position',pos,3],['normal',normals,3],['color',colours,3],['skinWeight',weights,4]])geo.setAttribute(attr,new T.Float32BufferAttribute(a,k));
 geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(joints,4));geo.setIndex(index);geo.computeBoundingSphere();
 const rig=model.clone(true),remove=[];
 rig.traverse(o=>{if(o.isMesh)remove.push(o)});for(const o of remove)o.removeFromParent();
 const data={geo,names,rig};templates.set(model,data);return data
}
export function actor(source){
 const {geo,names,rig}=templates.get(source)??compile(source);
 const g=rig.clone(true);g.updateMatrixWorld(true);
 const bones=names.map(name=>g.getObjectByName(name)),body=new T.SkinnedMesh(geo,cloth);
 body.bind(new T.Skeleton(bones));body.receiveShadow=true;
 body.boundingSphere=geo.boundingSphere.clone();body.boundingSphere.radius+=.65;g.add(body);
 return g
}
