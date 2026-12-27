import './replay.js'
// Fast deterministic checks of the live collision and gate code.
import assert from 'node:assert/strict'
import {spawn,step,tick,grid} from '../src/race.js'
import {crossings,board,pier,docks,far,nextBoat,lash,slides,rockAt,throwAt} from '../src/encounters.js'
import {door,mergeAt,singleFile,limit} from '../src/opening.js'
import {hazards,capture,detect,threshold} from '../src/hazards.js'
import {resolve} from '../src/contacts.js'
import {riders} from '../src/field.js'
import {stages} from '../src/route.js'
for(let n=1;n<=4;n++){
 const cars=docks.slice(0,n).map((x,i)=>spawn(i,pier,x))
 for(const c of cars)board(c,0,cars,capture)
 const trips=crossings(cars)
 assert.deepEqual(trips.map(c=>c.deck),docks)
 assert.equal(cars.length,n)
 assert.equal(trips.filter(c=>c.extra).length,4-n)
 for(const c of cars){c.s=far;board(c,0,cars,capture,6)}
 assert.ok(crossings(cars).every(c=>c.deck==null&&c.trip.landed===6))
}
for(let mode=0;mode<=3;mode++){
 const boats=docks.map((d,i)=>spawn(i,pier,d))
 for(const c of boats)board(c,mode,boats,capture)
 assert.deepEqual(boats.map(c=>c.deck),docks)
 assert.deepEqual(boats.map(c=>c.trip.rank),[0,1,2,3])
 assert.deepEqual(boats.map(c=>c.trip.dock),docks)
 const next=spawn(4,pier,docks[0]);board(next,mode,boats,capture)
 assert.ok(next.waiting&&!next.deck&&!next.trip)
 boats[0].s=pier+nextBoat+.1;next.s=pier;board(next,mode,boats,capture)
 assert.equal(next.deck,docks[0])
 const miss=spawn(0,pier,0);miss.speed=17
 board(miss,mode,[miss],capture)
 assert.equal(miss.lastEvent,'ferry');assert.ok(!miss.trip)
 for(let i=0;miss.incident&&i<300;i++)tick([miss],{},mode,i*step)
 assert.equal(miss.resets,1);assert.equal(miss.s,pier-10)
 for(let i=0;miss.s<far&&i<1550;i++)tick([miss],null,mode,i*step)
 assert.ok(miss.s>=far&&miss.deck==null&&miss.events===1)
 const ten=grid(pier-58,9,51)
 for(let i=0;i<4600&&ten.some(c=>c.s<far);i++){
  tick(ten,null,mode,i*step)
  for(const c of ten)if(c.s>pier+.01&&c.s<far-.01)assert.ok(c.deck!=null||c.incident?.h.key==='ferry')
 }
 assert.ok(ten.every(c=>c.s>=far&&c.trip.landed>c.trip.boarded))
 const departures=[...ten].sort((a,b)=>a.trip.rank-b.trip.rank)
 assert.deepEqual(departures.map(c=>c.trip.rank),Array.from({length:10},(_,i)=>i))
 for(let i=1;i<10;i++)assert.ok(departures[i].trip.boarded>=departures[i-1].trip.boarded)
 for(const hazard of hazards.filter(h=>h.label==='Tentacle')){
  const phases=new Set()
  for(let n=0;n<160;n++){
   const t=n/32,seed=17+mode,move=lash(hazard,t,seed)
   const c=spawn(0,hazard.from+.13,hazard.side*4)
   assert.equal(!!detect(c,12,mode,t,seed),move.live)
   if(move.hide>.98){assert.ok(!move.live);phases.add('underwater')}
   if(move.lift>.82){assert.ok(!move.live);phases.add('raised')}
   if(move.slam>.75){assert.ok(move.live);phases.add('slamming')}
  }
  assert.equal(phases.size,3)
 }
 const tie=[spawn(1,door-20,1.23),spawn(0,door-20,-1.23)]
 tie.forEach(c=>c.speed=13)
 for(const remaining of [20,10,7,5.01]){
  tie.forEach(c=>c.s=mergeAt+5-remaining)
  singleFile(tie)
  assert.ok(tie.every(c=>c.speed===13&&!c.clutch&&c.s===mergeAt+5-remaining&&limit(c.s)===6.04))
 }
 tie.forEach(c=>c.s=mergeAt)
 singleFile(tie)
 assert.ok(tie[0].speed===13&&tie[1].speed<7&&!tie[0].clutch)
 for(let i=0;i<1200;i++)tick(tie,null,mode,i*step)
 assert.ok(tie.every(c=>c.s>door+30))
 for(const lane of [-5.5,5.5]){
  const kart=spawn(0,mergeAt-.3,lane)
  kart.speed=15
  for(let i=0;i<360&&kart.s<door;i++)tick([kart],{gas:true,steer:0},mode,i*step)
  assert.ok(kart.s>=door&&Math.abs(kart.x)<.5&&!kart.events)
 }
 for(const h of hazards.filter(h=>['club','reach','hook','lash'].includes(h.key)||h.horse)){
  const q=spawn(0,(h.from+h.to)/2,h.x||-h.side*2.81)
  if(!h.horse)assert.ok(!detect(q,h.id,mode))
  q.x=h.x||h.side*3;assert.equal(detect(q,h.id,mode),h)
 }
 for(const key of ['river','harbour','rim','lake','ledge']){
  const h=hazards.find(h=>h.key===key)
  for(const u of [.05,.48,.98]){
   const station=h.from+(h.to-h.from)*u,edge=threshold(h,mode,21)
   const a=spawn(0,station,h.side*(edge-1.93)),b=spawn(1,station,h.side*(edge-.06))
   a.speed=b.speed=21;a.side=6.1*h.side
   assert.ok(!detect(b,h.id,mode))
   resolve(a,b);assert.equal(detect(b,h.id,mode),h)
   assert.ok(b.grace>0&&Math.abs(b.side)<=6.2)
   for(let i=0;b.incident&&i<720;i++)tick([b],{},mode,i*step)
   assert.equal(b.resets,1);assert.ok(b.s<station&&b.grace>0&&Math.abs(b.x)<limit(b.s))
  }
 }
 for(const h of slides){
  const lanes=new Set()
  for(let seed=0;seed<32;seed++){
   lanes.add(throwAt(h,seed,0))
   const z={...rockAt(h,seed,2.4),h}
   for(const side of [0,1]){
    const q=spawn(0,z.s,side?(z.x>0?-4.35:4.35):z.x)
    q[h.key]=z
    assert.equal(detect(q,h.id,mode),side?undefined:h)
   }
  }
  assert.equal(lanes.size,3)
 }
 assert.equal(riders.length,126)
 assert.ok(limit(stages[27].start+.37*stages[27].len)>21)
 console.log('level',mode,'10 ferries cleared, misses',ten.map(c=>c.resets).join(''),'5 exposed edges × 3 locations, two rock courses × 32 seeds')
}
