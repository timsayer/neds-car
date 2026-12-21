import {test} from 'node:test'
import assert from 'node:assert/strict'
import {frame,finish,gates,starts,crossings,ferry,layout} from '../../../docs/phase2/route.js'
import {tick,spawn,step,pace,order,contact,snapshot,restore,recover} from '../../../docs/phase2/race.js'
import {readFileSync} from 'node:fs'
const near=(a,b)=>assert.ok(Math.abs(a-b)<.001, [a,b].join(' vs '))
test('Ten sequential chapters, 129 s budget, separate layout and five real crossovers',()=>{
 assert.notEqual(layout,'bellwick-p1.1')
 assert.equal(starts.length,10)
 assert.equal(finish/34,129)
 assert.equal(gates.at(-1),finish)
 for(const s of starts)assert(gates.includes(s))
 for(const [a,b,name] of crossings){
  const u=frame(a),v=frame(b)
  near(u.x,v.x);near(u.z,v.z);near(Math.abs(v.y-u.y),11)
  const pair=[spawn(0,a),spawn(1,b)]
  assert.equal(contact(...pair),false);assert.equal(order(pair)[0].id,1)
  for(const c of pair){
   const orig=c.s;recover(c);assert.equal(c.s,orig)
   assert.deepEqual(restore(snapshot(c)),c)
  }
 }
 const line=Array.from({length:finish+1},(_,i)=>frame(i))
 let found=new Set()
 for(let i=0;i<finish;i++)for(let j=i+35;j<=finish;j++){
  let a=line[i],b=line[j]
  if((a.x-b.x)**2+(a.z-b.z)**2>=16**2)continue
  const id=crossings.findIndex(([u,v])=>Math.abs(u-i)<25&&Math.abs(v-j)<25)
  assert(id>=0&&Math.abs(a.y-b.y)>9.5,'conflict '+i+' '+j);found.add(id)
 }
 assert.equal(found.size,5)
})
for(const mode of [0,1,2]){
 test('Five AI at '+pace[mode]+' m/s, no skipped gates, deterministic restore',t=>{
  const cars=Array.from({length:5},(_,i)=>spawn(i,-5*Math.floor(i/2),i%2?2.25:-2.25))
  let n=0,clone,prev=-1,transits=[],chapters=[]
  while(cars.some(c=>c.done===null)&&n<230/step){
   if(n%2400===0)clone=cars.map(c=>restore(snapshot(c)))
   const p=cars.map(c=>c.gate)
   tick(cars,[],mode,n*step);tick(clone,[],mode,n*step)
   n++
   const chap=starts.findLastIndex(x=>x<=cars[0].s)
   if(chap!==prev){assert.equal(chap,prev+1);prev=chap;chapters.push(+(n*step).toFixed(2))}
   for(const c of cars){
    assert(c.gate===p[c.id]||c.gate===p[c.id]+1)
    assert(c.s===clone[c.id].s)
    if(ferry(c.s)===1)transits[c.id]=(transits[c.id]||0)+step
   }
  }
  assert.equal(chapters.length,10)
  for(const c of cars){assert(c.done>0);assert.equal(c.gate,gates.length-1);assert(transits[c.id]>1.5)}
  assert.deepEqual(cars,clone)
  t.diagnostic(JSON.stringify({chapters,times:cars.map(c=>+c.done.toFixed(3)),rails:cars.map(c=>c.rail),touches:cars.map(c=>c.touches)}))
 })
 for(const x of [-5.5,5.5])test('Hold edge '+x+' at '+pace[mode]+' m/s',()=>{
  let c=spawn(0,0,x)
  for(let i=0;i<190/step&&c.done===null;i++){
   const steer=(x-c.x)*.42-c.side*.065+frame(c.s).k*c.speed*c.speed*.065/11.8
   tick([c],[{gas:1,steer}],mode,i*step)
   assert(Math.abs(c.x)<6)
  }
  assert.equal(c.rail,0);assert(c.done>0)
 })
}
test('Ferry has no queue or artificial timing effect, including recovery',()=>{
 const pair=[spawn(0,781,-3),spawn(1,781,3)],solo=spawn(0,781,-3)
 const input=[{gas:1,steer:0},{gas:1,steer:0}]
 for(let i=0;i<720;i++){
  tick(pair,input,1,i*step);tick([solo],input,1,i*step)
  near(pair[0].s,pair[1].s);near(pair[0].s,solo.s)
  if(i===360){const b=restore(snapshot(solo));assert.equal(ferry(b.s),1);recover(b);near(b.s,solo.s)}
 }
 assert(pair.every(c=>c.s>900))
})
test('Register covers every discipline and matches all timing allocations',()=>{
 const rows=readFileSync(new URL('register.md',import.meta.url),'utf8').split('\n').filter(x=>/^\| \[\d\d ·/.test(x))
 assert.equal(rows.length,39)
 const sec=rows.map((row,i)=>{
  assert.equal(Number(row.slice(3,5)),i+1)
  assert.equal(row.split('|').filter(x=>/^[PDARITY]$/.test(x.trim())).length,13)
  return Number(row.split('|')[2])
 })
 for(const [a,b,n] of [[0,10,129],[0,33,447],[11,14,52],[0,39,514]])assert.equal(sec.slice(a,b).reduce((x,y)=>x+y),n)
})
