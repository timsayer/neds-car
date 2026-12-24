// Check the actual gzip payloads used by both entries. A misplaced hand
// or a missing leg otherwise just falls back to the root in cast.js.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Box3,Vector3} from 'three'
import {clone} from 'three/addons/utils/SkeletonUtils.js'
const loader=new GLTFLoader()
for(const key of ['axe-v2','bow-v1','shield-v1','regent-iron']){
 const payload=readFileSync(new URL('../public/actors/'+key+'.glb.gz',import.meta.url))
 assert.ok(payload.length<550000)
 const bytes=gunzipSync(payload)
 const {scene}=await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
 const actor=clone(scene)
 actor.updateMatrixWorld(true)
 const volume=new Box3().setFromObject(actor,true),size=volume.getSize(new Vector3())
 assert.ok(size.y>1.19&&size.y<2.2&&size.x<1.3)
 const mesh=actor.children.find(o=>o.isMesh)
 assert.ok(mesh.geometry.index.count<125000)
 if(key==='regent-iron'){
  assert.equal(mesh.name,'CrownAndCuirass')
  assert.equal(actor.children.length,1)
  assert.ok(volume.min.y>.4)
 }else{
  const vertex=mesh.geometry.attributes
  for(const k of ['Torso','Head','HandR','HandL','ForearmL','UpperArmR','ThighL','ThighR','FootL','FootR','ShinR','ShinL']){
   const bone=actor.getObjectByName(k)
   assert.ok(bone?.isBone&&mesh.skeleton.bones.includes(bone),key+' '+k)
   assert.notEqual(bone,scene.getObjectByName(k))
  }
  const left=actor.getObjectByName('HandL'),right=actor.getObjectByName('HandR')
  assert.ok(left.getWorldPosition(new Vector3()).x>.2&&right.getWorldPosition(new Vector3()).x<-.2)
  for(let n=0;n<vertex.position.count;n++){
   const w=new Vector3().fromBufferAttribute(vertex.skinWeight,n)
   assert.ok(Math.abs(w.x+w.y+w.z+vertex.skinWeight.getW(n)-1)<.001)
  }
 }
 console.log(key,mesh.geometry.index.count/3,'triangles,',payload.length,'bytes')
}
