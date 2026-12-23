import assert from 'node:assert/strict'
import {tick,spawn,step,contact} from '../src/race.js'
import {limit} from '../src/opening.js'
for(let level=0;level<4;level++){
 for(let sign of [-1,1]){
  for(let offset of [0,3.55]){
   const a=spawn(0,168,offset*sign),b=spawn(1,168,(offset+2.32)*sign)
   a.speed=b.speed=19;a.side=sign*8;b.side=-sign*5
   for(let j=0;j<47;j++){
    tick([a,b],{steer:sign,gas:true},level,j*step)
    assert.ok(!contact(a,b),'side overlap')
    assert.ok(Math.abs(a.x)<=limit(a.s)&&Math.abs(b.x)<=limit(b.s))
    if(Math.abs(a.s-b.s)<2.7)assert.ok((b.x-a.x)*sign>2.24)
   }
   assert.ok(a.touches>=1)
  }
 }
 const a=spawn(0,250),b=spawn(1,253.25)
 a.speed=38;b.speed=9
 for(let j=0;j<22;j++){
  tick([a,b],{gas:true},level,j*step)
  assert.ok(b.s>a.s&&!contact(a,b))
 }
 assert.ok(a.touches===1&&a.speed<22)
 // Neutral steering must incur consequences before the single-file merge.
 const field=()=>[spawn(0),spawn(1,-4,3),spawn(2,-4,-3)]
 const manual=field()
 for(let t=0;manual[0].s<520&&t<65;t+=step)tick(manual,{steer:0,gas:true},level,t)
 assert.ok(manual[0].s<520&&manual[0].wedged)
 assert.ok(manual[0].rail>0)
 assert.equal(manual[0].speed,0)
 const cars=field()
 for(let t=0;cars[0].s<540&&t<65;t+=step){
  tick(cars,null,level,t)
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)assert.ok(!contact(cars[i],cars[j]),'pond '+cars[i].s)
 }
}
console.log('Side, wall, rear and three-kart pond runs passed on all four levels')

import {stages} from '../src/route.js'
import {beats} from '../src/markers.js'
for(let {id} of stages){
 let end=0
 for(let [from,to,caption] of beats[id]){
  assert.ok(from>=end&&to>from&&to<=1)
  assert.ok(caption.replace(' · ',' ').split(' ').length<=3)
  end=to
 }
}
for(const mode of [0,1,2,3]){
 for(const [n,u] of [[7,.297],[20,.326],[29,.747],[31,.316],[33,.575]]){
  const stage=stages[n-1],s=stage.start+u*stage.len
  for(const side of [-1,1]){
   const player=spawn(0,s,0),rival=spawn(3,s-5,side*3.53)
   player.speed=29;rival.speed=37
   for(let j=0;j<173;j++){
    tick([player,rival],{gas:true},mode,j*step)
    assert.ok(rival.s>s-5&&player.s>s&&!contact(player,rival),'clear movement in stage '+n)
   }
  }
 }
}
console.log('Caption coverage and forty slow-zone approaches (no position lock) passed')
