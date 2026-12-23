import {prepare,advance,strips} from '../src/map-rules.js'
import {end,stages,frame} from '../src/route.js'
import {robot} from '../src/race.js'
import assert from 'node:assert/strict'
function begin(type='race',count=1,n=9,level=0,power=true){
 const run={type,level,count,elapsed:0,carry:0,done:false,lineTime:type==='trial'?null:0,laps:[],lastSplit:0,
  field:Array.from({length:type==='race'?n+1:1},()=>({lap:1,boost:0}))}
 prepare(run,power,7124)
 return run
}
for(let n=1;n<=9;n++){
 const r=begin('race',1,n)
 advance(r,1,0,false,false,false)
 assert.equal(r.field.length,n+1)
 assert(r.field.every(c=>Number.isFinite(c.speed+c.s+c.x)&&c.speed>0))
}
for(let level=0;level<3;level++){
 const r=begin('practice',3,9,level)
 advance(r,3,0,false,false,false)
 assert.equal(r.field.length,1)
 assert.equal(r.field[0].s>0,level===0)
 advance(r,2,0,true,false,false)
 assert(r.field[0].speed>0)
 advance(r,3,0,false,true,false)
 assert(r.field[0].speed<1)
 if(level===2){advance(r,1,0,false,false,true);assert(r.field[0].speed<0)}
}
for(let on of [true,false]){
 const r=begin('trial',1,9,1,on),q=r.field[0]
 assert.equal(r.lineTime,null)
 advance(r,2,0,true,false,false)
 assert(r.lineTime>0&&r.lineTime<2)
 Object.assign(q,{s:strips[0].s-1,x:0,speed:20})
 advance(r,.1,0,true,false,false)
 assert.equal(q.boost>0,on)
 advance(r,1,0,true,false,false)
 console.log('Boost',on,'speed',q.speed)
}
for(let count of [1,3,5,10]){
 for(let type of ['race','trial','practice']){
  const r=begin(type,count,1),q=r.field[0]
  advance(r,2,0,true,false,false)
  for(let lap=1;lap<=count;lap++){
   Object.assign(q,{s:end-1,speed:22})
   advance(r,.1,0,true,false,false)
   assert.equal(q.lap,type==='practice'?lap+1:Math.min(count,lap+1))
   assert.equal(r.done,type!=='practice'&&lap===count)
   assert.equal(r.laps.length,type==='practice'?0:lap)
  }
  if(r.done){
   assert.equal(r.lastSplit,r.laps.reduce((a,b)=>a+b))
   assert.equal(r.lastSplit,Math.round((q.finish-r.lineTime)*1000))
   if(type==='race'){
    const before=JSON.stringify([r.place,q.finish,r.lastSplit,r.elapsed])
    Object.assign(r.field[1],{lap:count,s:end-1,speed:22})
    advance(r,.2)
    assert(r.field[1].finish)
    assert.equal(JSON.stringify([r.place,q.finish,r.lastSplit,r.elapsed]),before)
   }
  }
 }
}
console.log('Passed all grid sizes, pedals, boost switch, trial line, practice, lap counts and locked finish')
if(!process.argv.includes('--quick')){
 for(const [level,n,count,power] of [[0,9,1,true],[1,3,1,false],[2,1,3,true]]){
  const r=begin('race',count,n,level,power),q=r.field[0],seen=new Set()
  while(!r.done&&r.elapsed<750*count){
   seen.add((q.lap-1)*39+frame(q.s).seg.id)
   advance(r,1/30,robot(q,level,r.field).steer,true,false,false)
  }
  assert(r.done)
  assert.equal(seen.size,39*count)
  for(let sec=0;sec<240&&r.field.some(c=>!c.finish);sec++)advance(r,1)
  assert(r.field.every(c=>c.finish&&Number.isFinite(c.finish)))
  console.log({level,n,count,power,stages:seen.size,lapTimes:r.laps,place:r.place,finished:r.field.length})
 }
}
