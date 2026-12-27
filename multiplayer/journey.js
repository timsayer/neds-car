// The Worker owns the road, ferries, hazard clocks, contacts and results.
// Only the view of a story beat is local to an individual driver.
import {prepare,stepFieldAt} from '../cinematic/quest-opening-05/src/map-rules.js';
import {step} from '../cinematic/quest-opening-05/src/race.js';

export function journeyGrid(names,track,level,count,boosts){
 const field=names.map((name,slot)=>({slot,name,human:true,lap:1,laps:[],ms:0,finish:null,feedback:{},boost:0}));
 const r={online:true,type:'race',track,level,count,field,ticks:0,elapsed:0};
 prepare(r,boosts,Math.random()*4294967296>>>0);
 const formations={},slides={};
 for(const c of field)Object.assign(c,{formations,slides,skill:1});
 return r;
}
export function simulateJourney(r,target,inputs){
 const stop=Math.floor(target/step+1e-7);
 const active=[],controls=[];
 for(const q of r.field){
  const c=inputs[q.slot];
  q.offline=!!c.offline;
  if(q.offline||q.dnf){q.speed=0;continue}
  active.push(q);
  // Hands-free assistance is limited to a deliberate pause or timeout.
  controls[q.slot]=c.auto?null:{steer:c.input,brake:c.brake,reverse:c.reverse,gas:c.gas};
  q.throttle=(!c.brake&&!c.reverse&&(r.level===0||c.gas||c.auto))?1:0;
  q.previousTouches=q.touches;
 }
 while(r.ticks<stop){
  stepFieldAt(r,active,controls,r.elapsed,null);
  r.elapsed=++r.ticks*step;
 }
 for(const q of active)if(q.touches>q.previousTouches){
  q.feedback.bump=Math.sign(q.recoil)||1;
  q.feedback.intensity=q.jolt;
 }
}
export function journeyFrame(q){
 // Most seats are driving normally most of the time. Keep transient
 // objects off the wire after the car passes their stretch of road.
 const state={seed:q.seed,heading:+q.heading.toFixed(4)};
 for(const key of ['wedged','waiting','clutch','offline','incident'])if(q[key])state[key]=q[key];
 if(q.grace>0)state.grace=+q.grace.toFixed(3);
 if(Math.abs(q.recoil)>.002)state.recoil=+q.recoil.toFixed(3);
 if(q.deck!=null)state.deck=q.deck;
 if(q.trip&&q.s<1500)state.trip=q.trip;
 if(q.cleared)state.cleared=q.cleared.key;
 if(q.battle&&q.s<11300)state.battle={start:q.battle.start,fell:q.battle.fell};
 for(const k of ['orthanc','volcanic']){
  const rock=q[k];
  if(rock&&Math.abs(q.s-rock.h.centre)<110)state[k]=rock;
 }
 return state;
}
