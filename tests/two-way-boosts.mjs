import assert from 'node:assert/strict';
import {courses,GREAT_OCEAN,NULLARBOR} from '../docs/courses.js';
import {checkpoint,expeditions,meetingAt,strand,twoWay} from '../docs/expeditions.js';
import {railSections,stationOnRail} from '../docs/ghan.js';
import {chooseTrack,frame,length} from '../docs/track.js';
import {advance,fresh,pads} from '../docs/drive.js';
import {glass} from '../docs/roadplay.js';
import {group} from '../docs/render.js';
import {grid,simulate,neutral} from '../multiplayer/race.js';

// Compare the number of boosts against the old courses, including both
// single-direction turnarounds. The same driving line should work online.
const totals=new Map([[GREAT_OCEAN,34],[23,72],[24,76],[25,72]]);
assert.deepEqual([...courses.keys()].filter(twoWay),[...totals.keys()]);
const kart=(s,x)=>Object.assign(fresh(),{s,dist:s,x,speed:36});
const centre=p=>frame(p.s).at(p.x);
for(const [id,total] of totals){
 chooseTrack(id);
 const scene=group(),items=pads(scene),turn=checkpoint(id);
 assert.equal(items.length,total);
 assert.deepEqual(items,pads(null));
 const shared=items.filter(p=>meetingAt(id,p.s)!=null);
 const out=shared.filter(p=>p.s<turn),back=shared.filter(p=>p.s>=turn);
 assert.equal(out.length,total/2-1);
 assert.equal(back.length,out.length);
 for(const a of out)for(const b of back){
  // Measure in both station coordinates and the actual world. Comparing
  // the two race distances directly would miss a side-by-side pair.
  assert(Math.abs(a.s-meetingAt(id,b.s))>=48);
  assert(centre(a).distanceTo(centre(b))>45)
 }
 for(const p of shared){
  assert(p.x+p.span<0);
  if(id===GREAT_OCEAN)assert(!glass(p.s));
  if(expeditions[id]?.region==='west')assert(!strand(p.s));
  if(expeditions[id]?.region==='red'){
   for(const r of railSections)for(const c of r.crossings)
    assert(Math.abs(c-stationOnRail(p.s))>=55)
  }
  const driver=kart(p.s,p.x),opposing=kart(meetingAt(id,p.s),-p.x);
  assert.equal(advance(driver,0,1/120,0,false,false,false,items).effect,'boost');
  assert(driver.used.has(p)&&driver.boost>0);
  advance(opposing,0,1/120,0,false,false,false,items);
  assert.equal(opposing.boost,0)
 }
 // Verify actual rendered strip positions, including rejoining after the
 // turn and starting another lap. Visibility must never consume an item.
 for(const s of [0,turn-1,turn+1,length-200,length-10,0]){
  scene.showLeg(s);
  const visible=[];
  scene.traverseVisible(o=>{if(o.data)visible.push(o.data.sphere.center)});
  assert.equal(visible.length,out.length+2);
  for(const p of items){
   const returning=s>=turn&&s<length-160;
   const expected=meetingAt(id,p.s)==null||(p.s>=turn)===returning;
   const at=centre(p);
   assert.equal(visible.some(v=>v.distanceTo(at)<1),expected)
  }
 }
 const room=grid(['Out','Back'],false,0,id,1,true);
 assert.deepEqual(room.items,items);
 for(const [i,p] of [out[0],back[0]].entries())Object.assign(room.field[i],kart(p.s,p.x));
 simulate(room,1/120,[neutral(),neutral()]);
 assert(room.field.every(q=>q.events.effect==='boost'&&q.boost>0));
 scene.clear();
 assert.deepEqual(pads(scene,false),[]);
 assert.equal(scene.showLeg,undefined);
 assert.equal(scene.children.length,0);
 assert.deepEqual(grid(['A','B'],false,0,id,1,false).items,[]);
 console.log(courses[id].name,total,'boosts, both directions passed')
}

// One-way trips, including the Nullarbor with its oncoming traffic and
// roadhouse exit pads, do not have a second set to hide.
for(const id of [NULLARBOR,26,27,28]){
 chooseTrack(id);
 const scene=group(),items=pads(scene);
 assert.equal(scene.showLeg,undefined);
 assert.equal(scene.children.length,items.length);
 assert.deepEqual(items,pads(null))
}
