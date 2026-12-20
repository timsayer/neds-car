// Exercise the shared game and worker simulation independently of WebGL.
import assert from 'node:assert/strict';
import {capitals,LONDON,squareCentre,globeCentre,junctions,londonLimit} from '../docs/capitals.js';
import {chooseTrack,length,frame} from '../docs/track.js';
import {advance,fresh,pads} from '../docs/drive.js';
chooseTrack(LONDON);
const route=capitals[LONDON];
const at=name=>route.stops.find(o=>o.name===name).s;
assert(at('Westminster Bridge')<at('Parliament Square'));
assert(at('Parliament Square')<at('Westminster Abbey')&&at('Westminster Abbey')<at('Parliament exit'));
assert(at('West Gate')<at('Tower of London')&&at('Tower of London')<at('East Gate'));
for(const [j,centre] of [globeCentre,squareCentre].entries()){
 const [x,n]=route.project(...centre),{start,end}=route.slowZones[j];
 // The inner and outer limits as well as the racing line must make a full
 // anticlockwise turn. An ambiguous shared tangent cannot skip a circuit.
 for(const offset of [-7,0,7]){
  let previous,rotation=0;
  for(let s=start;s<=end;s+=.25){
   const p=frame(s).at(offset),angle=Math.atan2(-p.z-n,p.x-x);
   if(previous!==undefined){
    const d=angle-previous;rotation+=Math.atan2(Math.sin(d),Math.cos(d))
   }
   previous=angle
  }
  assert(Math.abs(rotation-2*Math.PI)<.19,'Complete anticlockwise lap '+j+' offset '+offset+' radians '+rotation)
 }
}
for(const {start,end,speed} of route.slowZones){
 assert(!pads(null).some(p=>p.s>=start&&p.s<=end));
 for(const mode of [0,1,2])for(const side of [-1,0,1]){
  const q=Object.assign(fresh(),{dist:start-80,s:start-80,speed:85,boost:20});
  let frames=0;
  while(q.s<end&&++frames<2000){
   const before=q.s;
   advance(q,side*.38,1/60,mode,false,true);
   assert(q.s-before<2,'No shortcut at merge');
   if(before>=start&&q.s<=end)assert(q.speed<=speed+.001,'Approach must slow even with boost')
  }
  assert(q.s>=end&&q.lap===1);
  assert.equal(londonLimit(start),speed)
 }
}
assert.equal(junctions(LONDON).filter(o=>o.police).length,1);
assert.deepEqual(new Set(junctions(LONDON).map(o=>o.kind)),new Set(['Taxi','Fruit cart','Bus','Crossing','Police','Delivery van']));
console.log('London',length,'both loops verified on three lines, three braking zones, normal and boosted karts');
