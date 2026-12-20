import {RINGS,RINGS_JOURNEY} from '../docs/rings.js';
import assert from 'node:assert/strict';
import {courses,menuIds,tours,family,isClassic,GREAT_OCEAN,NULLARBOR} from '../docs/courses.js';
import {expeditions} from '../docs/expeditions.js';
import {categories,trackOrder,listing,baseId,description,adjacentTrack} from '../docs/catalogue.js';

assert.deepEqual(categories.map(x=>x.label),['Themed','Classics','Race circuits','City races','Road trips','Australia','Family Race']);
assert.deepEqual(categories.map(x=>x.ids.length),[10,2,6,8,12,5,4]);
const au=categories.find(x=>x.key==='australia');
assert.deepEqual(au.ids,[GREAT_OCEAN,NULLARBOR,23,24,25]);
assert.deepEqual(au.ids.map(id=>listing(id).number),['39','40','41','42','43']);
for(const trip of Object.values(expeditions)){
 assert.equal(listing(trip.id).category,au);
 assert.equal(listing(trip.id),listing(trip.base))
}
assert.deepEqual(categories.find(x=>x.key==='family').ids,[...family,RINGS]);
assert.deepEqual(categories.find(x=>x.key==='classic').ids,menuIds.filter(isClassic));
assert.deepEqual(categories.find(x=>x.key==='city').ids,menuIds.filter(id=>courses[id].city||id===46||id===48));
assert.equal(listing(31).name,'Poznań');
assert.equal(listing(31).number,'21');
assert.equal(tours.length,5);
assert.deepEqual([...trackOrder].sort((a,b)=>a-b),[...menuIds].sort((a,b)=>a-b));
assert.equal(new Set(trackOrder).size,trackOrder.length);

const previews=new Set();
for(const [index,id] of trackOrder.entries()){
 const row=listing(id);
 assert.equal(row.id,id);
 assert.equal(row.number,String(index+1).padStart(2,'0'));
 assert.ok(row.category.ids.includes(id));
 assert.ok(row.name);
 assert.equal(description(id).includes('Original kart only'),isClassic(id));
 assert.equal(adjacentTrack(id,1),trackOrder[(index+1)%trackOrder.length]);
 assert.equal(adjacentTrack(id,-1),trackOrder.at(index-1));
 assert.ok(Number.isInteger(row.preview)&&row.preview>=0&&row.preview<trackOrder.length);
 previews.add(row.preview)
}
assert.equal(previews.size,trackOrder.length);
for(const id of courses.keys()){
 const map=baseId(id);
 assert.equal(map,id===RINGS_JOURNEY?RINGS:expeditions[id]?.base??id);
 assert.equal(listing(id).id,map);
 assert.equal(adjacentTrack(id,1),adjacentTrack(map,1));
 assert.equal(adjacentTrack(id,-1),adjacentTrack(map,-1))
}
console.log(`${courses.length} course IDs, ${trackOrder.length} maps, ${categories.length} categories and both ways round the picker passed`);
