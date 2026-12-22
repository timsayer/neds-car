// Compare neutral and sampled driving at the same starting stations.
// The pilot sees bends, banks and marked obstacles and has no robot() input.
import assert from 'node:assert/strict'
import {tick,spawn,step,checkpoint} from '../src/race.js'
import {frame,stages,clamp,windowed,raft} from '../src/route.js'
import {hazards,exposed} from '../src/hazards.js'
import {table,limit} from '../src/opening.js'
function drive(mode,first,last,active) {
 const c=spawn(0,first),cars=[c]
 let command={gas:true,steer:0},old=command,worst=0,braking=0
 for(let i=0;i<730/step&&!c.done&&!(!active&&c.wedged);i++){
  if(active&&i%12===0){
   const {s,x,speed}=c,f=frame(s),id=f.seg.id
   const near=frame(s+speed*.24),turn=near.k*.66+f.k*.34
   const water=raft(id,f.u)
   let lane=0
   if(Math.abs(s-table)<70)lane=4.6*windowed(s,table-23,table+16,25)
   for(const h of hazards)if(h.R&&s>h.from-45&&s<h.to+5)lane=-3.4*h.side
   const corner=water?0:turn*speed*speed*[.21,.28,.32,.355][mode]+4.3*Math.sin(f.bank)
   const steer=c.wedged?-c.wedged:c.incident?-c.incident.sign:
    clamp((lane-x)*.34-c.side*.05+clamp(corner/10,-.84,.84),-1,1)
   const brake=mode>=2&&Math.abs(turn)>.029&&speed>33&&id!==21&&id!==22
   if(brake)braking++
   command=old
   old={steer:Math.round(steer*8)/8,brake,gas:!brake}
  }
  tick(cars,command,mode,step*i,first,last)
  assert.equal(c.gate,checkpoint(c.s))
  worst=Math.max(worst,Math.abs(c.x)/limit(c.s))
 }
 return {finish:c.done?.toFixed(2)??'DNF',metres:Math.round(c.s-first),edges:c.rail,events:c.events,resets:c.resets,braking,used:+worst.toFixed(2)}
}
for(const mode of [0,1,2,3]){
 const test=drive(mode,0,stages.at(-1).end,true)
 console.log('independent',mode,test)
 assert.notEqual(test.finish,'DNF')
 assert.equal(test.edges+test.events+test.resets,0)
 if(mode>1)assert.ok(test.braking>0)
 for(const id of [7,20,22,29,31,33,36,37,39]){
  const g=stages[id-1]
  const free=drive(mode,g.start,g.end,false),steered=drive(mode,g.start,g.end,true)
  console.log('stage',mode,id,free.finish,free.edges,free.events,steered.finish,steered.edges,steered.events)
  assert.notEqual(steered.finish,'DNF')
  assert.equal(steered.edges+steered.events,0)
  if(id===29||id===22||id===33)assert.ok(free.edges>0||free.events>0)
 }
 const costs=[]
 for(const h of hazards){
  const trial=hit=>{
   const start=h.from+.1,end=h.from+25
   const c=spawn(0,start,hit?h.R?h.x:(h.side||1)*(h.edge+.2):h.R?-h.side*3:0)
   c.speed=h.key==='door'?11.5:h.key==='rim'?19:18
   const line=h.R?-h.side*3:0
   for(let i=0;i<1800&&!c.done;i++){
    const steer=c.incident?-c.incident.sign:clamp(.36*(line-c.x)-.04*c.side,-1,1)
    tick([c],{gas:true,steer},mode,step*i,start-12,end)
   }
   assert.ok(c.done&&c.events===Number(hit),h.key+' '+mode+' '+hit)
   return c.done
  }
  costs.push([h.key,+(trial(true)-trial(false)).toFixed(2)])
  if(h.outer)assert.ok(!exposed(spawn(0,h.from+1,11.2*h.side),h,mode))
 }
 console.log('cost',mode,JSON.stringify(Object.fromEntries(costs)))
}
