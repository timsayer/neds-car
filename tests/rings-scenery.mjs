// Regression coverage for the immersive literary scenery and shared race layout.
import assert from 'node:assert/strict';
import {RINGS,RINGS_JOURNEY,ringsRoutes,ringsStops,ringsChapters} from '../docs/rings.js';
import {chooseTrack,frame,length,grade,bend} from '../docs/track.js';
import {pads} from '../docs/drive.js';
import {group,box} from '../docs/render.js';
import {ringsWorld} from '../docs/ringsworld.js';
import {sealScene} from '../docs/ringsscenes.js';
import {sign} from '../docs/roadsigns.js';
import {terrainHeight} from '../docs/ringsterrain.js';
const outbound='hobbiton ferry oldforest bombadil barrows bree weathertop trolls ford rivendell caradhras westgate moria balrog lorien argonath amonhen emyn fangorn edoras helmsdeep isengard marsh blackgate ithilien dead minas osgiliath pelennor morgul shelob baraddur doom'.split(' ');
const home='eagles coronation returnvalley scouring havens home'.split(' ');
// Preserve already-batched 3D text when merging the rest of the scenery.
const parent=group(null,8,2,1),inner=group(parent,4,3,2);
const label=sign(inner,'BAG END',6,1);
box(parent,0x894425,0,0,0,1,1,1);
parent.updateWorldMatrix(true,true);
const original=label.matrixWorld.clone();
sealScene(parent);parent.updateWorldMatrix(true,true);
assert.equal(label.parent,parent);
assert(label.data.idx.length>0);
assert(label.matrixWorld.elements.every((v,i)=>Math.abs(v-original.elements[i])<1e-8));
for(const id of [RINGS,RINGS_JOURNEY]){
 chooseTrack(id);
 const loop=id===RINGS,chapters=ringsChapters(id);
 assert.equal(length,ringsRoutes[id].length);
 assert(length>(loop?8937:6820)&&length<(loop?10350:8200),'Immersive line remains a short scenic race');
 assert.deepEqual(chapters.map(c=>c.key),loop?[...outbound,...home]:outbound);
 assert(chapters.every((c,i)=>c.detail&&c.name&&c.realm&&(i===0||c.s>chapters[i-1].s)&&c.s<length));
 assert(ringsStops(id).every((c,i,a)=>c.s>=0&&c.s<length&&(!i||c.s>a[i-1].s)));
 const chapter=k=>chapters.find(c=>c.key===k),span=c=>(chapters[chapters.indexOf(c)+1]?.s??length)-c.s;
 for(const [key,gain] of [['weathertop',22],['caradhras',35],['doom',54]]){
  const c=chapter(key),start=frame(c.s).pos.y;
  let max=start;
  for(let station=c.s;station<c.s+span(c);station+=3)max=Math.max(max,frame(station).pos.y);
  assert(max-start>=gain,key+' must have a genuine climb');
 }
 for(let s=0;s<length;s+=3){
  assert(Math.abs(grade(s))<.50,'raceable grade');assert(Math.abs(bend(s))<.10,'raceable curvature')
 }
 const snow=chapter('caradhras'),s=snow.s+span(snow)*.5;
 assert(terrainHeight(snow,s,30)>20&&terrainHeight(snow,s,-30)<-15);
 assert(terrainHeight(snow,s,7)===0&&terrainHeight(snow,s,-7)===0);
 const expected=ringsStops(id).flatMap(({s},i)=>[78,274,462].map((offset,j)=>({s:s+offset,x:j===1?(i%2?1.3:-1.3):0,type:'boost',lanes:2,span:3.15})).filter(v=>v.s<length-45));
 assert.deepEqual(pads(null),expected);
 assert.deepEqual(pads(null,false),[]);
 // The new line actually bends in both directions at several sites.
 for(const key of ['hobbiton','oldforest','bree','fangorn','ithilien','minas']){
  const c=chapter(key),values=[];
  for(let s=c.s+4;s<c.s+span(c)-4;s+=2)values.push(bend(s));
  assert(Math.min(...values)<-.007&&Math.max(...values)>.007,key+' requires alternating bends');
 }
 const minas=chapter('minas');
 assert(frame(minas.s+span(minas)-2).pos.y-frame(minas.s).pos.y>17,'Citadel should climb to the upper city');
 const root=group(null),world=ringsWorld(root,id);
 root.updateWorldMatrix(true,true);
 let batches=0,vertices=0,movers=0;const seen=new Set();
 root.traverse(q=>{
  if(q.moving)movers++;
  if(!q.data)return;
  batches++;if(seen.has(q.data))return;seen.add(q.data);vertices+=q.data.v.length/11;
  assert(q.data.v.length%11===0);
  assert(q.data.idx.length%3===0);
  assert(Number.isFinite(q.data.sphere.radius));
  // Full finite-value regression, including meshes and character ribs.
  assert(q.data.v.every(Number.isFinite));
  assert(q.data.idx.every(i=>i<q.data.v.length/11));
 });
 assert(batches>chapters.length*50&&movers>chapters.length);
 assert(batches-seen.size>700,'Dense shared woodland geometry should cover multiple rows');
 for(const [i,c] of chapters.entries()){
  const end=chapters[i+1]?.s??length;
  for(const s of [c.s,(c.s+end)*.5,end-.01]){
   const view=world.vista(s),sky=world.sky(s).sky;
   assert(Number.isFinite(view.pan)&&Math.abs(view.pan)<=1);
   assert(sky.flat().every(x=>Number.isFinite(x)&&x>=0&&x<=255));
   world.update(3.4,{s,railTime:3.4},false);
  }
 }
 // Audit the new static drive-through scene vertices against the racing
 // envelope on each section. Moving actors and visual tokens are
 // separately animated and do not participate in collision detection.
 for(const [i,c] of chapters.entries()){
  const scenes=root.children.filter(q=>q.name==='quest-set:'+c.key||q.name==='theatre:'+c.key);
  assert(scenes.some(q=>q.name==='quest-set:'+c.key&&q.children.length>0),'missing set piece: '+c.key);
  const end=chapters[i+1]?.s??length,fs=[];
  for(let s=Math.max(0,c.s-22);s<=Math.min(length,end+22);s+=1.8)fs.push(frame(s));
  for(const scene of scenes)scene.traverse(q=>{
   if(!q.data)return;
   for(let d=q;d!==scene;d=d.parent)if(d.moving)return;
   const a=q.data.v,M=q.matrixWorld.elements;
   for(let j=0;j<a.length;j+=11){
    const x=a[j],y=a[j+1],z=a[j+2],X=M[0]*x+M[4]*y+M[8]*z+M[12],Y=M[1]*x+M[5]*y+M[9]*z+M[13],Z=M[2]*x+M[6]*y+M[10]*z+M[14];
    let best=Infinity,fr;
    for(const f of fs){const dx=X-f.pos.x,dz=Z-f.pos.z,d=dx*dx+dz*dz;if(d<best){best=d;fr=f}}
    if(best>64)continue;
    const dx=X-fr.pos.x,dy=Y-fr.pos.y,dz=Z-fr.pos.z,xx=dx*fr.right.x+dy*fr.right.y+dz*fr.right.z,yy=dx*fr.up.x+dy*fr.up.y+dz*fr.up.z;
    assert(!(Math.abs(xx)<6.3&&yy>.32&&yy<2.9),c.key+' static scenery in kart lane: '+xx+' '+yy)
   }
  })
 }
 console.log(id,chapters.length,'chapters,',batches,'scenery batches,',vertices,'vertices,',movers,'animated groups');
}
