// Exercise the actual shipped skins, including their inverse bind matrices
// on moving ground. The browser tests handle image decode and lighting.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {Group,Box3,Vector3} from 'three'
import {releases,stagesFor,performer,plant,libraryPerson} from '../src/cast-library.js'
import {elderCrown} from '../src/elder-crown.js'
import {attackTower} from '../src/elder-action.js'
import {stages,at} from '../src/route.js'
globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:1,height:1})
globalThis.ProgressEvent??=class {}
const loader=new GLTFLoader(),models={}
let motions=0
for(const [key,[file,count]] of Object.entries(releases)){
 const b=gunzipSync(readFileSync(new URL('../public/actors/'+file+'.glb.gz',import.meta.url)))
 assert.ok(file.endsWith(createHash('sha256').update(b).digest('hex').slice(0,8)),file)
 const {scene,animations}=await loader.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 assert.equal(animations.length,count,file)
 assert.ok(stagesFor[key].every(i=>i>0&&i<=39),key)
 if(key==='t01')for(const a of animations)a.tracks=a.tracks.filter(t=>scene.getObjectByName(t.name.split('.')[0]))
 scene.animations=animations
 const p=new Group(),a=performer(scene,p)
 for(let i=0;i<count;i++){
  a.play(i,.48,true);p.updateMatrixWorld(true)
  a.body.traverse(o=>assert.ok(o.matrixWorld.elements.every(Number.isFinite),file+' '+i+' '+o.name))
  motions++
 }
 models[key]=scene
}
const circle={bearer:1.2,friend:1.21,music:1.18,keeper:1.19,legolas:1.87,gimli:1.3,aragorn:1.89,elder:1.88}
const vertex=new Vector3()
for(const [role,height] of Object.entries(circle)){
 const ctx={id:10,models,anim:[]},base=new Group()
 const actor=libraryPerson(ctx,role,.5,0,'idle',3,0,.183,base)
 assert.equal(actor.body.userData.heightMetres,height)
 for(const time of [.01,.24,.46,.78]){
  base.position.set(1200,3.14+time*5,-132.3)
  base.rotation.set(0,time*2.41,0)
  actor.sample('Run',time,true)
  plant(actor.body)
  base.updateMatrixWorld(true)
  const box=new Box3().setFromObject(base,true)
  const feet=box.min.y-base.position.y
  // A swinging tool may hang below the feet. Check sole height separately.
  let low=Infinity
  actor.body.traverse(m=>{
   if(!m.isSkinnedMesh)return
   const joint=m.geometry.attributes.skinIndex
   const sole=m.skeleton.bones.map(b=>/foot|toe|ankle|shin/i.test(b.name))
   for(let i=0;i<joint.count;i++)if(sole[joint.getX(i)])
    low=Math.min(low,m.getVertexPosition(i,vertex).applyMatrix4(m.matrixWorld).y-base.position.y)
  })
  assert.ok(Math.abs(low)<.046,role+' sole '+low)
  assert.ok(Number.isFinite(feet)&&feet<.046,role+' ground '+feet)
 }
 console.log(role,height,'m, moving platform contact passed')
}
const crown=elderCrown().geometry
assert.ok(crown.index.count>30000&&crown.attributes.position.array.every(Number.isFinite))
const g=stages[21],root=new Group(),p=new Group(),anim=[],j={}
const u=.602,f=at(g,u,-15.17)
root.add(p);p.position.set(f.x,f.y,f.z)
for(const n of ['Trunk','Crown','Reach','Elbow','Bough']){j[n]=new Group();p.add(j[n])}
j.Reach.add(j.Elbow);j.Elbow.position.y=-4
function site(v,x,h){
 const node=new Group(),f=at(g,v,x,h)
 node.position.set(f.x,f.y,f.z)
 root.add(node)
 return node
}
attackTower({root,anim,g,id:22,site},p,j,new Group(),u,-1,false)
const rock=root.getObjectByName('Boulder'),impact=root.getObjectByName('Tower impact')
function sample(d){anim[0](.555+d/g.len,1);return rock.position.clone()}
const balcony=at(g,.705,14.8,4.65)
assert.ok(Math.hypot(impact.position.x-balcony.x,impact.position.z-balcony.z)<.01)
const first=sample(13),release=sample(-.001)
assert.ok(j.Reach.rotation.x>Math.PI)
assert.ok(release.distanceTo(sample(.001))<.01)
assert.ok(first.distanceTo(sample(13))<.0001)
assert.ok(sample(33.99).distanceTo(impact.position)<.05)
sample(34.01);assert.ok(!rock.visible&&impact.visible)
console.log('Release, replay, tower impact and',motions,'motions across',Object.keys(releases).length,'exports passed')
