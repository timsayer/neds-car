// Run with node tools/boromir.js from the cinematic project.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {Group,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {boromir,captainKey} from '../src/boromir.js'
import {plantFeet} from '../src/feet.js'
import {strikes as marks,release,hit,kneel} from '../src/amon-hen.js'
import {stride} from '../src/stride.js'

const file=new URL('../public/actors/'+captainKey+'.glb.gz',import.meta.url)
const bytes=gunzipSync(readFileSync(file))
const {scene,animations}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
assert.deepEqual(animations.map(a=>a.name),['Idle','Walk','Run','Shield guard','Horn call','Overhead','Sweep','Rising cut'])
scene.animations=animations
const models={[captainKey]:scene}
const actor=(id,act,scale)=>boromir({id,models},.5,0,act,scale,0,0,new Group())
const council=actor(10,'sit',3.87),runner=actor(10,'run',3.73),guard=actor(17,'idle',4.54)
const triangles=f=>f.body.children.reduce((n,m)=>n+(m.geometry?.index.count??0)/3,0)
assert.deepEqual([council,runner,guard].map(triangles),[40462,40462,50262])
assert.notEqual(runner.joint('Head'),council.joint('Head'))
const point=(fig,name,y=0)=>fig.joint(name).localToWorld(new Vector3(0,y,0))
council.council(1,1.36,0,0,0,0)
const seated=point(council,'Head')
council.council(1,1.36,1,0,0,0)
assert.ok(point(council,'Head').y>seated.y+.9)
stride(runner,8.1)
const foot=point(runner,'FootR')
stride(runner,8.5)
assert.ok(foot.distanceTo(point(runner,'FootR'))>.6)
function seek(u,fall=kneel(u)){
 guard.defend(u,marks,fall)
 plantFeet(guard)
 return point(guard,'Sword',-.888)
}
for(const [i,u] of marks.entries()){
 const tip=seek(u)
 assert.equal(guard.body.userData.boromirMotion,['Sweep','Rising cut','Overhead'][i])
 // Check the moving blade against the attacker's upper-body contact zone.
 let nearest=Infinity
 for(let d=.07;d<.89;d+=.005){
  const p=point(guard,'Sword',-d)
  nearest=Math.min(nearest,Math.hypot(p.x-[-1,1,-.24][i]*2.19,p.z-(i===2?4:3.22),Math.max(0,p.y-4.86,3.23-p.y)))
 }
 assert.ok(nearest<.22)
 assert.ok(seek(.606,1).y>0)
 assert.ok(tip.distanceTo(seek(u))<.0001)
}
assert.ok(marks[2]+.039<=release&&hit>release)
seek(.6)
const final=point(guard,'Head')
seek(.563)
const bent=point(guard,'Head')
seek(hit)
assert.ok(point(guard,'Head').y>bent.y+.55)
assert.ok(bent.y>final.y+.18)
seek(.616)
assert.ok(point(guard,'Head').distanceTo(final)<.001)
seek(release)
assert.equal(guard.body.userData.boromirMotion,'Shield guard')
console.log('V5.2 passed Council, stride, equipment, attack contact and repeatable seek checks')
