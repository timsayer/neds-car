import assert from 'node:assert/strict';
import {RINGS,RINGS_JOURNEY,ringsRoutes} from '../docs/rings.js';
import {chooseTrack,length} from '../docs/track.js';
import {pads} from '../docs/drive.js';
import {questMarks,newQuest,advanceQuest,questHint,MARK_WIDTH} from '../docs/ringsmarks.js';
for(const id of [RINGS,RINGS_JOURNEY]){
 chooseTrack(id);
 const marks=questMarks(id),loop=id===RINGS;
 assert.equal(marks.length,18);
 assert(marks.every((m,i)=>Math.abs(m.x)+MARK_WIDTH<7.28&&m.s>0&&m.s<length&&(!i||m.s>marks[i-1].s)));
 // A mark is separate from a speed pad; rewards don't change physics.
 for(const m of marks)for(const boost of pads(null))assert(Math.abs(boost.s-m.s)>11,'mark clashes with a boost');
 const state=newQuest();
 const tick=(s,x,dist=s)=>advanceQuest(state,marks,{s,x,dist},length,loop,dist/20);
 const m=marks[0];tick(m.s-9,0);
 assert(questHint(state,marks,m.s-70).includes(m.label));
 assert(!tick(m.s+8,0),'incorrect lane cannot collect');
 assert(!tick(m.s-8,m.x),'reverse cannot collect');
 assert(tick(m.s+9,m.x),'frame-spanning passage must collect');
 assert.equal(state.count,1);tick(m.s-8,m.x);assert(!tick(m.s+8,m.x),'collect once');
 // Collection is independent from rank/speed. A complete quest is possible
 // on both layouts. Each test steers across its marker and leaves it.
 for(const p of marks.slice(1)){tick(p.s-14,p.x);assert(tick(p.s+9,p.x))}
 assert.equal(state.count,marks.length);
 assert.equal(state.collected.size,18);
 assert.equal(ringsRoutes[id].length,length);
}
console.log('Both routes: 18 distinct reachable quest marks, frame interpolation, wrong-way rejection, duplicate prevention and unchanged boosts');
