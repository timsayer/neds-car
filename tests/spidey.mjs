import assert from 'node:assert/strict';
import {group,V,T} from '../docs/render.js';
import {JESSE} from '../docs/courses.js';
import {length,chooseTrack} from '../docs/track.js';
import {jesseWorld} from '../docs/jesse.js';
import {names} from '../docs/spidey.js';
import {assistX,assistY,assistLead,webHazards,webX} from '../docs/jessepath.js';
import {webHit} from '../docs/familydrive.js';
import {fresh} from '../docs/drive.js';

chooseTrack(JESSE);
const root=group(),scene=jesseWorld(root);
const cam=new T.PerspectiveCamera(53,844/390,.1,450);
const entry=root.getObjectByName('Go Webs Go!');
const swings=[],helps=[],tokens=[],storage=new Set();
root.traverse(o=>{
 if(o.name==='Shield assist')helps.push(o);
 if(o.name==='Team shield')tokens.push(o);
 if(o.name==='Swing')swings.push(o);
 if(o.data)storage.add(o.data)
});
assert.equal(helps.length,webHazards.length);
assert.equal(tokens.length,helps.length);
assert(swings.length>=13);
for(const data of storage){
 assert(data.v.every(Number.isFinite));
 assert(data.idx.every(i=>i<data.v.length/11))
}
const q=fresh();
function draw(s,t,high=false){
 q.s=q.dist=s;q.railTime=t;
 scene.update(s,t,null,false,false,q,high);
 root.updateMatrixWorld();
 root.traverseVisible(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
}
// The starting shot should move limbs independently and finish cleanly.
// A skipped intro, including reduced motion, must leave no actors at the grid.
draw(0,0);assert(!entry.visible);
for(const practice of [false,true]){
 const people=names.map(name=>entry.getObjectByName(name));
 const arms=people.map((o,i)=>i===3?o.getObjectByName('hydraulic'):o.children.find(limb=>limb.name.startsWith('glove')));
 const snapshots=[];
 for(const t of [.04,.37]){
  assert(scene.intro(cam,t,practice));
  draw(0,t);
  assert(entry.visible);
  assert(cam.quaternion.toArray().every(Number.isFinite));
  snapshots.push(arms.map(o=>o.quaternion.clone()))
 }
 for(let i=0;i<4;i++)assert(snapshots[0][i].angleTo(snapshots[1][i])>.01,names[i]+' static');
 const before=cam.position.clone(),end=practice?1.15:2.4;
 scene.intro(cam,end,practice);draw(0,end);
 assert(!entry.visible);assert(cam.position.equals(before))
}
// All shield assists are fired at the actual pickup, and the simulation
// consumes it at the matching moving hazard, including the centre lane.
for(const [i,h] of webHazards.entries()){
 const mark=h.u*length-assistLead;
 const assist=helps[i],award=Object.assign(fresh(),{x:assistX(h),s:mark,speed:35});
 draw(mark-25,i+.74);
 assert(assist.visible);
 const web=assist.children[2];
 assert(web.visible&&web.scale.y>1);
 const target=V(0,1,0).applyMatrix4(web.matrix);
 assert(target.distanceTo(V(award.x,assistY(i+.74),0))<1e-4);
 assert(tokens[i].visible);
 const impact=target.clone().applyMatrix4(assist.matrixWorld);
 const pickup=tokens[i].children[0].getWorldPosition(V());
 assert(impact.distanceTo(pickup)<1e-4,'strand misses moving shield');
 assert.equal(webHit(award),'cover');
 assert(!webHit(award));
 q.webMask=award.webMask;
 draw(mark-25,i+1.57);
 assert(!web.visible&&!tokens[i].visible,'no duplicate cast on reversing');
 q.webMask=0;
 award.s=mark+assistLead;award.x=webX(h,i,award.railTime);
 assert.equal(webHit(award),'save');
 assert.equal(award.shield,0);assert.equal(award.speed,35)
}
// Sample a full lap with tight enough intervals to see each swing and
// roll. A bob is constrained to a winch, and even its shins clear the kart.
const seen=new Set();
let peak=0;
for(let s=0;s<length;s+=2.25){
 draw(s,s/31);
 let count=0;
 for(const sw of [...helps,...swings]){
  if(!sw.visible)continue;
  seen.add(sw);count++;
  const [actor,rope]=sw.children;
  const end=V(0,1,0).applyMatrix4(rope.matrix);
  assert(Math.abs(Math.abs(end.x)-8)<1e-4&&Math.abs(end.y-23)<1e-4,'web detached');
  for(const part of actor.children){
   const p=part.data.sphere;
   const centre=p.center.clone().applyMatrix4(part.matrix).applyMatrix4(actor.matrix);
   assert(centre.y-p.radius*actor.scale.y>2.25,actor.name+' low over road at '+s);
  }
 }
 peak=Math.max(peak,count)
}
assert.equal(seen.size,helps.length+swings.length);assert(peak>=2);
draw(0,89,true);
assert(!entry.visible);
console.log('Web City — countdown, arm poses, team swings, web anchors, clearance and '+helps.length+' linked shields verified');

// Verify both the moving contact patch and the visible, one-use rescue.
for(const [i,h] of webHazards.entries()){
 const bot=root.getObjectByName(h.name),s=h.u*length;
 const [shadow,body]=bot.children;
 draw(s-16,.8);const matrices=[];body.traverseVisible(n=>matrices.push(n.matrix.clone()));
 assert(shadow.visible&&Math.abs(shadow.position.x-webX(h,i,.8))<1e-6);
 draw(s-16,1.3);
 let j=0,movement=0;body.traverseVisible(n=>{if(!n.matrix.equals(matrices[j++]||body.matrix))movement++});
 assert(movement>1,h.name+' articulation');
 assert.equal(body.position.x,shadow.position.x);
 const other=Object.assign(fresh(),{s,x:shadow.position.x+h.radius+.2,railTime:1.3,speed:24});
 assert(!webHit(other));other.x-=.3;assert.equal(webHit(other),'web');
 const award=Object.assign(fresh(),{s,x:body.position.x,railTime:1.3,speed:24,shield:1});
 assert.equal(webHit(award),'save');assert.equal(award.speed,24);assert.equal(award.shield,0);
 assert(!webHit(award))
}
