// Run from the repository root with node --test design/lotr/phase1.test.mjs
// Exercises the same fixed-step ES modules as the trial. No DOM or dependencies.
import test from 'node:test';
import assert from 'node:assert/strict';
import {frame,rocks,gates,finish,raft,gap,air,clamp,crossings} from '../../docs/phase1/route.js';
import {checkpoint,pace,spawn,step,order,recover,contact,tick,snapshot,restore} from '../../docs/phase1/race.js';

const gas = {gas:1,steer:0}, brake = {brake:true,steer:0};
const line = (x,c)=>({...gas,steer:clamp((x-c.x)*.53-c.side*.08,-1,1)});
const seconds = n=>n.toFixed(3)+'s';
function near(actual,want,eps=1e-7){assert.ok(Math.abs(actual-want)<=eps,actual+' vs '+want)}
function drive(cars,mode,inputs,end=finish,limit=165){
 const t=Array(cars.length).fill(0);
 for(let i=0;i<limit/step;i++){
  const before=cars.map(c=>[c.s,c.gate]);
  tick(cars,inputs(cars),mode,i*step);
  for(const [j,c] of cars.entries()){
   const [s,g]=before[j];
   assert.ok(c.s>=s&&c.s-s<.5,'progress jumped at '+s);
   assert.ok(g===c.gate||c.gate===g+1);
   assert.equal(c.gate,checkpoint(c.s));
   assert.ok(Math.abs(c.x)<=6);
   for(const r of rocks)if(Math.abs(c.s-r.s)<4)
    assert.ok(Math.hypot(c.s-r.s,c.x-r.x)>=r.r+1.4-1e-8,'physical overlap with rock');
   if(s<end&&end<=c.s)t[j]=(i+(end-s)/(c.s-s))*step;
  }
  if(cars.every(c=>c.s>=end))return t;
 }
 assert.fail('stalled '+JSON.stringify(cars));
}

test('Centreline, gates and stacked surfaces',t=>{
 assert.equal(gates[0],0);assert.equal(gates.at(-1),finish);
 gates.slice(1).forEach((v,i)=>assert.ok(v>gates[i]));
 const pts=Array.from({length:finish+1},(_,s)=>frame(s));
 let min=Infinity;
 for(let i=1;i<pts.length;i++){
  const a=pts[i],prev=pts[i-1];
  near(Math.hypot(a.x-prev.x,a.z-prev.z),1,.001);
  assert.ok(Math.abs(a.y-prev.y)<.25);
  for(let j=0;j<i-20;j++){
   const b=pts[j];
   if((a.x-b.x)**2+(a.z-b.z)**2<=225)min=Math.min(min,Math.abs(a.y-b.y));
  }
 }
 assert.ok(Number.isFinite(min)&&min>=8);
 t.diagnostic('Overlapping 15m corridors at 1m samples, minimum surface clearance '+min.toFixed(2)+'m');
});

test('Crossing ranks, independent recovery and contact on each deck',()=>{
 for(const [s1,s2] of [...crossings,[2660,2660+2*Math.PI*62]]){
  const f=frame(s1),g=frame(s2);
  near(f.x,g.x);near(f.z,g.z);assert.ok(Math.abs(f.y-g.y)>8);
  for(const x of [-6,0,6]){
   const a=spawn(1,s1,x),b=spawn(2,s2,x);
   assert.equal(contact(a,b),false);
   assert.deepEqual(order([a,b]),[b,a]);
   for(const c of [a,b]){
    const twin=spawn(3,c.s+.4,c.x);
    assert.equal(contact(c,twin),true);
    const {s,gate}=c;recover(c);
    assert.equal(c.gate,gate);assert.equal(c.s,s);
    assert.equal(contact(c,twin),false);
    assert.equal(c.x,0);
   }
   for(let j=0;j<180;j++)tick([a,b],{1:gas,2:gas},2,j*step);
   assert.equal(a.touches+b.touches,0);
   assert.equal(order([a,b])[0],b);
  }
 }
});

test('Contact separates without awarding progress, with a larger envelope on rafts',()=>{
 for(const s of [45,1160]){
  const a=spawn(0,s,-.5),b=spawn(1,s,.5);
  a.speed=b.speed=28;
  tick([a,b],[gas,gas],0,0);
  assert.ok(a.side<0&&b.side>0);near(a.s,b.s);
  assert.equal(a.touches,1);assert.equal(b.touches,1);
  assert.equal(contact(spawn(0,s),spawn(1,s+4,2.5)),s===1160);
 }
});

test('Steering tracks both directions and neutral straight input does not drift',()=>{
 for(const mode of pace.keys()){
  const straight=spawn(0,490);straight.speed=pace[mode];
  for(let i=0;i<120;i++)tick([straight],[gas],mode,i*step);
  near(straight.x,0);
  for(const k of [-1,1]){
   const c=spawn(0,550);c.speed=pace[mode];
   for(let n=0;n<30;n++)tick([c],[{...gas,steer:k}],mode,n*step);
   assert.ok(k*c.x>1);
   for(let n=30;n<90;n++)tick([c],[{...gas,steer:-k}],mode,n*step);
   assert.ok(k*c.x<0);
  }
 }
});

test('Snapshots reproduce subsequent fixed steps including crossing, mid-air and water',()=>{
 for(const s of [144,385.6,1096,1199,1474,1715,1974,gap,2538,2910,3344]){
  const original=spawn(0,s,1);original.speed=33;
  const saved=snapshot(original),copy=restore(saved);
  for(let i=0;i<360;i++){
   const input=[{gas:i<200,steer:Math.cos(i*.05)}];
   for(const c of [original,copy])tick([c],input,2,i*step);
  }
  assert.deepEqual(original,copy);
  const data=JSON.parse(saved);
  assert.throws(()=>restore(JSON.stringify({...data,layout:'different'})));
  for(const bad of [{x:null},{s:'0'},{steer:undefined},{speed:-1},{x:6.01}])
   assert.throws(()=>restore(JSON.stringify({...data,state:{...data.state,...bad}})));
  data.state.gate++;assert.throws(()=>restore(JSON.stringify(data)));
 }
});

for(const [mode,cap] of pace.entries()){
 test(cap+' m/s · five AI complete all gates and retain finish order',t=>{
  const cars=Array.from({length:5},(_,i)=>spawn(i,-5*i,i%2?3:-3));
  drive(cars,mode,()=>({}));
  for(const c of cars){
   assert.equal(c.hits,0);assert.equal(c.rail,0);
   assert.ok(c.done>0);assert.equal(c.gate,gates.length-1);
  }
  const ranked=order(cars);
  for(let i=1;i<cars.length;i++)assert.ok(ranked[i].done>ranked[i-1].done);
  t.diagnostic('5 finishers · '+ranked.map(c=>seconds(c.done)).join(' · '));
  const end=cars.map(snapshot);tick(cars,{},mode,170);
  assert.deepEqual(cars.map(snapshot),end);
 });
 test(cap+' m/s · both edges and recovery can traverse the complete course',()=>{
  for(const k of [-1,1]){
   const c=spawn(0,0,k*6);
   drive([c],mode,()=>[{...gas,steer:k}]);
   assert.ok(c.done>0&&c.rail>0);assert.equal(c.hits,0);
   for(const r of rocks){
    const a=spawn(0,r.s,r.x);recover(a);
    assert.ok(Math.abs(a.x-r.x)>r.r+1.4);
    drive([a],mode,()=>[gas],r.s+10,2);assert.equal(a.hits,0);
   }
  }
 });
 test(cap+' m/s · left/right active river, car-specific entry and docking',t=>{
  const times=[];
  for(const k of [-1,1]){
   const c=spawn(0,1030,k*4.5);c.speed=cap;
   const [dt]=drive([c],mode,()=>[line(k*4.5,c)],1290,12);
   assert.ok(dt>5&&dt<10);times.push(seconds(dt));
   assert.equal(c.rail+c.hits,0);
   drive([c],mode,()=>[gas],1310,2);assert.equal(raft(c.s),0);
  }
  t.diagnostic('1030–1290m, left/right · '+times.join(' / '));
  const a=spawn(0,1000,-4.5),b=spawn(1,980,4.5);
  a.speed=b.speed=cap;
  const [first,second]=drive([a,b],mode,()=>[line(-4.5,a),line(4.5,b)],1310,16);
  near(second-first,20/cap,.01);assert.equal(a.touches+b.touches+a.hits+b.hits,0);
  for(const r of rocks){
   const c=spawn(0,r.s-6,r.x);c.speed=cap;
   drive([c],mode,()=>[gas],r.s,2);
   assert.equal(c.hits,1);assert.ok(c.speed<cap&&c.speed>=17);
   drive([c],mode,()=>[gas],r.s+30,2);assert.equal(c.hits,1);
  }
 });
 test(cap+' m/s · approach from rest, braking, and top speed across the full gap',t=>{
  const times=[];
  for(const x of [-6,0,6])for(const [v,cmd] of [[0,gas],[10,brake],[cap,gas]]){
   const c=spawn(0,gap-20,x);c.speed=v;
   drive([c],mode,()=>[cmd],gap-10,2);
   let n=0;
   while(c.s<gap+10&&n<125){
    assert.ok(c.speed>=25-.4&&c.speed<=cap);
    assert.ok(air(c.s)>=0&&air(c.s)<=1.32);
    tick([c],[cmd],mode,n++*step);
   }
   assert.ok(n<125);near(air(c.s),0);
   times.push(n*step);
  }
  near(air(gap),1.32);
  t.diagnostic('Flight at 120Hz · '+seconds(Math.min(...times))+'–'+seconds(Math.max(...times)));
 });
}
