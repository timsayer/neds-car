// Exercise the shipped skinned meshes and chapter camera, including a
// backwards seek across the dismount and a fresh drive at every pace.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Box3,Group,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {performer,plant,releases,stagesFor} from '../src/cast-library.js'
import {homecoming} from '../src/homecoming.js'
import {duelists} from '../src/dismount.js'
import {at,stages} from '../src/route.js'
import {grid,tick,step} from '../src/race.js'
import {strikes,hit} from '../src/amon-hen.js'

globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:1,height:1})
globalThis.ProgressEvent??=class {}
globalThis.location??={search:''}
const models={},loader=new GLTFLoader()
for(const key of ['t02','t09travel','t10travel','t25','t20','t14duel']){
 const file=releases[key][0]
 const b=gunzipSync(readFileSync(new URL('../public/actors/'+file+'.glb.gz',import.meta.url)))
 const {scene,animations}=await loader.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')
 scene.animations=animations;models[key]=scene
 assert.ok(stagesFor[key].includes(['t20','t14duel'].includes(key)?28:39))
}
const colours=()=>Object.values(models).flatMap(o=>{
 const a=[];o.traverse(m=>{if(m.isMesh)a.push(m.material.color.getHex(),m.visible)});return a
})
const original=colours()
const g=stages[38],anim=[],stands=[]
function site(u,x){
 const p=new Group(),f=at(g,u,x)
 p.position.set(f.x,f.y,f.z);p.rotation.y=f.yaw
 stands.push(p)
 return p
}
const person=(who,u,x)=>{
 const p=site(u,x),a=performer(models.t02,p,2.8*1.21/1.438)
 a.play(0,.1);plant(a.body)
 return {...a,tailored:true,p}
}
homecoming({g,site,person,anim,models})
assert.equal(stands.length,4)
for(const v of [.59,.634,.66,.68,.706,.61]){
 for(const move of anim)move(v,10*v)
 for(const [i,p] of stands.entries()){
  p.updateMatrixWorld(true)
  const b=new Box3().setFromObject(p,true)
  const sole=b.min.y-p.position.y
  assert.ok(Math.abs(sole)<.037,[i,v,sole])
  const height=(b.max.y-p.position.y)/2.8
  assert.ok(Math.abs(height-[1.21,1.18,.89,.71][i])<.08,[i,v,height])
 }
}
assert.deepEqual(colours(),original)
console.log('Homecoming passed family heights, ground contact and original wardrobe isolation')

const stage=new Group(),mount=new Group(),act=duelists(models,stage)
const [rider,hero]=stage.children
mount.scale.setScalar(1.62);mount.position.set(1.25,4.04,-10.8);mount.rotation.set(-.15,Math.PI,0,'YXZ')
const point=(o,key)=>o.getObjectByName(key).getWorldPosition(new Vector3())
const sample=v=>{
 act(v,21,mount);stage.updateMatrixWorld(true)
 assert.equal(stage.children.length,2)
 assert.equal(stage.children[0],rider);assert.equal(stage.children[1],hero)
 assert.ok(rider.visible&&hero.visible)
 return [point(rider,'hips'),point(rider,'head'),point(rider,'weaponsword'),point(hero,'RHand')]
}
const ride=sample(.787)
assert.ok(ride[0].distanceTo(mount.localToWorld(new Vector3(0,1.18,.17)))<.035)
let prev=ride
for(let n=7871;n<=8310;n++){
 const now=sample(n/10000)
 now.forEach((p,i)=>assert.ok(p.distanceTo(prev[i])<.17,[n,i,p.distanceTo(prev[i])]))
 prev=now
}
const contact=sample(.830+.061*.68)
assert.ok(contact[1].distanceTo(ride[1])>5)
sample(.895)
for(const [v,ref] of [[.787,ride],[.830+.061*.68,contact]]){
 sample(v).forEach((p,i)=>assert.ok(p.distanceTo(ref[i])<.0001))
}
console.log('Same rider, weapons and defender through saddle, landing, counterattack and reverse seek')
const {start,end,len}=stages[16]
for(let mode=0;mode<4;mode++){
 const field=grid(start,0)
 let remaining=0
 for(let t=0;t<25&&!field[0].done;t+=step){
  const u=(field[0].s-start)/len
  if(u>=hit&&u<=.617)remaining+=step
  tick(field,null,mode,t,start,end)
 }
 assert.ok(field[0].done&&strikes[0]<.35&&remaining>(mode===0?5:3.3))
 console.log('Amon Hen',mode,'seconds after impact before camera release',remaining.toFixed(2))
}
