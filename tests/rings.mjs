import assert from 'node:assert/strict';
import {RINGS,RINGS_JOURNEY,ringsRoutes,ringsStops} from '../docs/rings.js';
import {chooseTrack,frame,length,openRoad} from '../docs/track.js';
import {fresh,pads} from '../docs/drive.js';
import {startRun,stepRun,LINE} from '../docs/race.js';
import {grid,simulate} from '../multiplayer/race.js';

for(const id of [RINGS,RINGS_JOURNEY]){
 chooseTrack(id);
 const oneWay=id===RINGS_JOURNEY;
 assert.equal(openRoad,oneWay);
 assert.equal(ringsRoutes[id].stops.at(-1).s,length+LINE);
 assert.equal(ringsStops(id)[0].name,'The Shire');
 assert.equal(ringsStops(id)[8].name,'Mount Doom');
 const finish=frame(length+LINE).pos;
 assert.equal(finish.distanceTo(frame(LINE).pos)>100,oneWay);

 for(const level of [0,1,2]){
  const player=fresh(),run=startRun(player,'trial',level,false,pads(null,false),0,1);
  const events=stepRun(run,490,0,true,false);
  assert(run.done);
  assert(!events.hit&&!events.crash);
  assert.equal(run.laps.length,1);
  if(!level)console.log(id,run.laps[0]/1000,'s Beginner, boosts off');
 }

 const room=grid(['RED','BLUE'],false,2,id,oneWay?5:1,false);
 simulate(room,355,[{input:0,gas:true},{input:0,gas:true}]);
 assert.equal(room.count,1);
 for(const car of room.field){
  assert(car.finish>0&&car.laps.length===1);
  assert(!car.events.hit&&!car.events.crash);
 }
}
