// An old client on the longer Poznań course or the old shared-road pads
// cannot mix with this server, even when joining an existing host by code.
import {ringsFormat,RINGS_LAYOUT} from '../docs/rings.js';
import assert from 'node:assert/strict';
import {RaceRoom} from '../multiplayer/worker.js';
import {courses} from '../docs/courses.js';
import {POZNAN} from '../docs/capitals.js';
import {twoWay} from '../docs/expeditions.js';
let revised=0;
for(const track of courses.keys()){
 const sprint=track>=45||[29,30,31,36,37,38].includes(track);
 const fresh=sprint||track===21||track>=43;
 const changed=track===POZNAN||twoWay(track);
 if(changed)revised++;
 const room=new RaceRoom({},{});
 room.owner='host';
 function join(series,host,rings=false,london=3){
  let issue;
  const ws={send(){},close(code,reason){issue=reason}};
  const player=room.join(ws,{t:'join',ticket:host?room.owner:'new'+series,track:host?track:0,
   secret:(host?'aa':rings?'ab':series.toString(16).padStart(2,'0')).repeat(16),name:host?'RED':rings?'OLIVE':series===11?'BLUE':series===12?'LIME':series===13?'GOLD':series===14?'PINK':series===15?'JADE':'SILVER',level:0,night:track===6,count:1,boosts:true,series,rings,london});
  return {player,issue}
 }
 try{
  if(changed||track>=32||fresh)assert.match(join(11,true).issue,/Refresh/);
  if(fresh)assert.match(join(13,true).issue,/Refresh/);
  if(sprint)assert.match(join(14,true).issue,/Refresh/);
  if(ringsFormat(track)){
   assert.match(join(16,true).issue,/Refresh/);
   assert.match(join(16,true,true).issue,/Refresh/);
   assert.match(join(16,true,2).issue,/Refresh/);
   assert(join(16,true,RINGS_LAYOUT).player);
   assert.equal(room.track,track);
   assert.match(join(16,false).issue,/Refresh/);
   assert.match(join(16,false,true).issue,/Refresh/);
   assert.match(join(16,false,2).issue,/Refresh/);
   assert(join(16,false,RINGS_LAYOUT).player);
   continue
  }
  if(track===29)assert.match(join(16,true,false,2).issue,/Refresh/);
  if(track===48)assert.match(join(15,true).issue,/Refresh/);
  assert(join(16,true).player,'current client can host '+track);
  assert.equal(room.track,track);
  if(track===29)assert.match(join(16,false,false,2).issue,/Refresh/);
  if(fresh||track>=32)assert.match(join(12,false).issue,/Refresh/);
  else assert(join(12,false).player,'previous client can still join '+track);
  const old=join(11,false);
  if(changed||track>=32||fresh)assert.match(old.issue,/Refresh/);
  else assert(old.player,'existing client can join '+track);
  if(fresh)assert.match(join(13,false).issue,/Refresh/);
  else assert(join(13,false).player);
  if(sprint)assert.match(join(14,false).issue,/Refresh/);
  else assert(join(14,false).player);
  if(track===48)assert.match(join(15,false).issue,/Refresh/);
  else assert(join(15,false).player,'previous client can join '+track);
  assert(join(16,false).player,'previous client can join '+track);
  assert(join(16,false,true).player,'current client can join '+track)
 }finally{clearInterval(room.timer)}
}
assert.equal(revised,5);
console.log('Checked host and guest compatibility for',courses.length,'layouts')
