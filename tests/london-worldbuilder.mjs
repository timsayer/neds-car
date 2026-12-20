import assert from 'node:assert/strict';
import {chooseTrack,length,frame} from '../docs/track.js';
import {cityWorld} from '../docs/cityworld.js';
import {group,V} from '../docs/render.js';
import {londonFootprints,londonGreen} from '../docs/london-footprints.js';
chooseTrack(29);
assert(Math.abs(length-4471.683734211)<1e-6,'London circuit length changed');
const world=cityWorld(group(null)),map=world.mappedScenery,s=map.stats;
assert(s.mappedBuildings>=600&&s.mappedBuildings<=s.candidates);
assert.equal(s.candidates,londonFootprints.length);
assert.equal(s.sourceHeight+s.estimatedHeight,s.mappedBuildings);
assert(s.sourceHeight>0&&s.estimatedHeight>0);
assert(s.parks>=50&&s.parks<=londonGreen.length);
assert(s.trees>0&&s.trees<=190);
assert(s.vertices<500000,'Mapped geometry budget exceeded');
assert(s.clippedBuildings>0);
assert(new Set(map.selected.map(b=>Math.floor(b.s/90))).size>=35,'Mapped buildings must cover the circuit');
// Sample real building boundaries against the unchanged circuit geometry.
const route=[];for(let d=0;d<length;d+=1.5)route.push(frame(d).pos);
for(const b of map.selected){
 assert(Number.isSafeInteger(b.id)&&b.id>0);
 for(const ring of b.rings)for(let i=0;i<ring.length;i++){
  const a=ring[i],c=ring[(i+1)%ring.length],n=Math.max(1,Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/2));
  for(let j=0;j<n;j++){
   const x=a[0]+(c[0]-a[0])*j/n,z=a[1]+(c[1]-a[1])*j/n;
   assert(Number.isFinite(x)&&Number.isFinite(z));
   assert(!world.isWater(V(x,0,z)),'Building boundary in Thames');
   assert(!route.some(p=>(p.x-x)**2+(p.z-z)**2<14.6**2),'Building intrudes on road envelope');
  }
 }
}
chooseTrack(30);
assert.equal(cityWorld(group(null)).mappedScenery,undefined,'London scenery must not appear in Paris');
console.log('London mapped scenery checks passed',s);
