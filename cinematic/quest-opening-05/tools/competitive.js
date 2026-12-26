import assert from 'node:assert/strict'
import {spawn,grid,tick,step,robot,order,contact,checkpoint} from '../src/race.js'
import {stages,frame,end,clamp} from '../src/route.js'
import {hazards} from '../src/hazards.js'
import {resolve} from '../src/contacts.js'
// A sample-and-hold driver: 10 updates/s, quantised thumb input, 100ms delay.
// No changes to physics, timing, position, race order or camera during a run.
function drive(mode,kind){
 const c=spawn(0),cars=[c],seen=new Set()
 let next={gas:true,steer:0},input=next
 for(let i=0;i<760/step&&!c.done;i++){
  if(kind==='driver'&&i%12===0){
   input=next
   const u=robot(c,mode,cars)
   next={gas:true,steer:Math.round(8*u.steer)/8}
  }
  tick(cars,input,mode,i*step)
  seen.add(frame(c.s).seg.id)
  if(kind==='neutral'&&i>120*90)break
  assert.equal(c.gate,checkpoint(c.s))
 }
 console.log(JSON.stringify({mode,kind,metres:+c.s.toFixed(2),time:c.done,rails:c.rail,stops:c.stops,events:c.events,resets:c.resets,held:c.lost,stages:seen.size}))
 if(kind==='neutral'){
  assert.ok(c.wedged&&c.s<500&&!c.done&&c.speed===0)
  const s=c.s,turn=-c.wedged
  for(let i=0;i<95;i++)tick(cars,{steer:turn,gas:true},mode,91+i*step)
  assert.ok(!c.wedged&&c.s>s+1)
 }else{
  assert.ok(c.done&&seen.size===39&&c.launches===3)
  assert.equal(c.events,0); assert.equal(c.stops,0)
  assert.equal(c.rail,0)
  if(mode===0)assert.ok(c.done>580&&c.done<660)
 }
}
function fleet(mode,seed){
 const cars=grid(0,8,seed),history=[],incidents=[],prev=Array(9).fill(0)
 let overtakes=0
 for(let i=0;i<760/step&&cars.some(c=>c.done===null);i++){
  tick(cars,null,mode,i*step)
  for(const c of cars){
   if(c.events>prev[c.id]){
    incidents.push({kart:c.id,what:c.lastEvent,where:c.s,rank:order(cars).indexOf(c)+1})
    prev[c.id]=c.events
   }
   if(i%12===0)assert.equal(c.gate,checkpoint(c.s))
   for(const b of cars)if(c.id<b.id)assert.ok(!contact(c,b),'overlap '+[mode,seed,i,c.id,b.id,c.s])
  }
  if(i%120===0){
   const row=order(cars).map(c=>c.id)
   for(const event of incidents)if(event.after===undefined&&cars[event.kart].s>event.where+12)event.after=row.indexOf(event.kart)+1
   if(history.length)for(let a=0;a<9;a++)for(let b=a+1;b<9;b++)
    if(history.at(-1).indexOf(row[a])>history.at(-1).indexOf(row[b]))overtakes++
   history.push(row)
  }
 }
 assert.ok(cars.every(c=>c.done&&c.s===end))
 assert.ok(overtakes>10)
 const rank=order(cars).map(c=>c.id).join('')
 console.log(JSON.stringify({mode,seed,rank,overtakes,time:cars[0].done,incidents,rails:cars.map(c=>c.rail)}))
 return {rank,incidents}
}
function obstacle(h,mode){
 const c=spawn(0,h.from+.05,h.R||h.horse?h.x:h.side?h.side*(h.edge+.19):2.7)
 if(h.R)c.s=h.z-h.R+.1
 if(h.horse)c.s=(h.from+h.to)*.5
 c.speed=16
 const entry=c.s,group=[c],start=stages[h.id-1].start
 let min=entry,elapsed=0
 for(let i=0;i<120*10;i++){
  tick(group,{gas:true,steer:c.incident?-c.incident.sign:0,reverse:h.R&&mode>=2&&i>1&&i<50},mode,i*step,start)
  elapsed=(i+1)*step
  if(!i)assert.equal(c.lastEvent,h.key,h.key+' strike')
  min=Math.min(min,c.s)
  assert.ok(c.s>=start&&c.gate===checkpoint(c.s))
  if(i>5&&!c.incident)break
 }
 assert.equal(c.events,1)
 assert.equal(c.incident,null)
 assert.ok(c.s<=entry+.3)
 if(h.R&&mode>=2)assert.ok(min<entry-1)
 if(h.back){assert.equal(c.resets,1);assert.ok(Math.abs(c.s-entry+h.back)<.3)}
 assert.ok(c.grace>0)
 for(let j=0;j<240;j++)tick(group,robot(c,mode,group),mode,elapsed+j*step,start)
 assert.equal(c.events,1,h.key+' chain')
 assert.ok(c.s>entry+1,h.key+' recovery')
}
function bump(h,mode){
 const sign=h.side
 const s=h.from+2
 const b=spawn(1,s,sign*(h.edge-.27)),a=spawn(0,s,b.x-sign*2.25)
 a.speed=b.speed=17;a.side=sign*9;b.side=0
 assert.ok(resolve(a,b))
 assert.ok(sign*b.side>2&&sign*b.side<6.3)
 for(let i=0;i<45&&!b.events;i++)tick([a,b],{gas:true,steer:sign},mode,i*step)
 assert.equal(b.lastEvent,h.key,'bump into '+h.key+' '+mode)
 assert.ok(!a.events&&b.events===1)
}
for(const mode of [0,1,2,3]){
 drive(mode,'neutral');drive(mode,'driver')
 for(const h of hazards)obstacle(h,mode)
 for(const h of hazards.filter(h=>['pond','bog','rim','lake','ledge'].includes(h.key)))bump(h,mode)
 if(mode>=2){
  const c=spawn(0)
  for(let j=0;j<1200;j++)tick([c],{steer:0,gas:false},mode,j*step)
  assert.equal(c.s,0)
 }
}
for(const offset of [0,1.8]){
 const a=spawn(0,50),b=spawn(1,50+offset,2.25)
 a.mass=1.25;b.mass=1;a.side=6
 resolve(a,b)
 assert.ok(Math.abs(a.side*a.mass+b.side-7.5)<1e-6)
 assert.ok(offset?b.side<2.2:b.side>3)
}
console.log(`Passed all ${4*hazards.length} hazard strikes and recoveries, 24 edge bumps, mass and glancing impact`)
if(!process.argv.includes('--quick')){
 const incidents=[]
 for(let mode=0;mode<4;mode++){
  const orders=new Set()
  for(const seed of [1,2,3]){
   const r=fleet(mode,seed);orders.add(r.rank);incidents.push(...r.incidents)
  }
  assert.ok(orders.size>1)
 }
 assert.ok(incidents.some(e=>e.kart&&e.after>e.rank),'at least one natural loss of place')
}
