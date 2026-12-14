import assert from 'node:assert/strict';
import {chooseTrack,length} from '../docs/track.js';
import {group} from '../docs/render.js';
import {fresh,advance,pads} from '../docs/drive.js';
import {startRun,stepRun,finishOrder,contact,liveLap,LINE,timeString} from '../docs/race.js';
import {garage} from '../docs/rivals.js';
import {record,board,rename,fastest,driverName} from '../docs/records.js';

const data=new Map();
globalThis.localStorage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
assert.equal(timeString(59999),'0:59.999');
assert.equal(timeString(120001),'2:00.001');
assert.equal(driverName(),'NED');
const rivals=group(),draw=garage(rivals);
assert.equal(rivals.children.length,4);
for(const night of [false,true]){
 chooseTrack(night);
 const items=pads(group());
 for(const level of [0,1,2]){
  for(const type of ['practice','trial','race']){
   const q=fresh(),r=startRun(q,type,level,night,items);
   const grid=type==='race',free=type==='practice';
   const target=free?7:3;
   let bumps=0,passes=0,crossed=0;
   assert.equal(r.field.length,grid?5:1);
   assert.equal(r.place,r.field.length);
   draw(r,q,0,0,false);
   assert.equal(rivals.children.filter(c=>c.visible).length,grid?4:0);
   assert.equal(liveLap(r),0);
   assert.equal(record(r),null);
   assert.deepEqual(board(r).top,[]);
   if(level===2){
    stepRun(r,1,0,false,false);
    assert.equal(q.dist,0);
    if(!free)assert.equal(liveLap(r),grid?1000:0);
   }
   for(let i=0;!r.done&&crossed<target&&i<30*620;i++){
    const place=r.place;
    const e=stepRun(r,1/30,level===0?0:Math.sin(i*.046)*.56,true,false);
    if(place!==r.place)passes++;
    if(e.bump)bumps++;
    assert.equal(r.place,1+finishOrder(r).findIndex(c=>!c.bot));
    for(const car of r.field){
     assert(car.speed>=0&&Math.abs(car.x)<7&&Number.isFinite(car.dist));
    }
    if(e.lap){
     crossed++;
     assert(q.dist>=LINE+crossed*length);
     assert(q.dist<LINE+crossed*length+2.5);
     if(!free){
      assert.equal(r.laps.length,crossed);
      assert(r.laps.at(-1)>10000);
      assert(liveLap(r)<35);
     }
    }
    if(!free)assert.equal(r.done,crossed===3);
   }
   assert.equal(crossed,target);
   if(free){
    assert(!r.done&&q.lap===8);assert.equal(record(r),null);
    assert.deepEqual(r.laps,[]);
   }else{
    assert(r.done);
    assert.equal(r.lastSplit,r.laps.reduce((a,b)=>a+b,0));
    assert.equal(r.lastSplit,Math.round((q.finish-r.lineTime)*1000));
    if(grid){
     assert.equal(r.lineTime,0);
     if(!level)assert(bumps&&passes);
     assert.equal(finishOrder(r)[r.place-1].ms,r.lastSplit);
    }else assert(r.lineTime>0);
    const was=[q.dist,r.elapsed,r.lastSplit,r.place];
    stepRun(r,2,0,true,false);
    assert.deepEqual([q.dist,r.elapsed,r.lastSplit,r.place],was);
    const a=record(r);assert(a.persistent&&a.rank===1&&a.lapBest);
    assert.equal(record(r),a);
    assert.deepEqual(board(r).top,[a.entry]);
   }
   console.log(night?'Halloween':'Sunny',level,type,crossed,'laps',grid?bumps+' contacts, '+passes+' changes of position':'');
  }
 }
}
draw(null,fresh(),0,0,false);
assert(!rivals.children.some(c=>c.visible));
assert.equal(data.size,12);
chooseTrack(false);
const items=pads(group()),gravel=items.find(item=>item.type==='gravel');
const newCar=(s,x,speed,side)=>Object.assign(fresh(),{s,dist:s,x,speed,side});
const p=newCar(gravel.s-3.5,1.28,23,-4),other=newCar(gravel.s-3.5,-.68,18,0);
other.bot={lane:0,targetSpeed:18,accel:7};
assert(Math.abs(other.x-gravel.x)>2.04);
assert(contact(p,other,false));
assert(p.speed<23&&other.speed<18&&other.side<0&&p.side>0);
assert.equal(advance(other,0,.16,0,false,true,false,items).effect,'gravel');
assert(other.grit>0&&other.speed<13);
const fast=newCar(length-1,0,23,0),slow=newCar(1.8,0,16,0);
assert(contact(fast,slow,false));
assert(fast.speed<23&&slow.speed>16);
assert(!contact(fast,slow,false,true));
console.log('Side contact into gravel, rear impact across the circuit seam and contact cooldown passed');

data.clear();
const sample=(laps,level=0)=>({type:'trial',level,night:false,place:1,done:true,laps,lastSplit:laps.reduce((s,x)=>s+x,0)});
for(const n of [5,4,3,2,1,0])record(sample([30000,33000,32000+n]));
let out=sample([26591,59000,61000]),result=record(out);
assert(result.rank>5&&result.lapBest);
rename(out,'t!im7');
assert.equal(driverName(),'TIM');
let saved=board(out);
assert.deepEqual(saved.top.map(e=>e.total),[95000,95001,95002,95003,95004]);
assert(saved.top.every(e=>e.name==='NED'));
assert.equal(saved.quick.name,'TIM');assert.equal(fastest(saved.quick),26591);
let tied=sample([30000,33000,32000]);assert.equal(record(tied).rank,2);
assert.equal(board(tied).top[1].name,'TIM');
rename(tied,'abc');
assert.equal(board(tied).top[1].name,'ABC');
assert.equal(board(tied).quick.name,'TIM');
assert.equal(record({...sample([1,1,1]),done:false}),null);
assert.equal(record({...sample([1,1,1]),type:'practice'}),null);
const bad=sample([30000,33000,31000],1);
localStorage.getItem=localStorage.setItem=()=>{throw new Error('Browser storage disabled')};
assert(!record(bad).persistent);
assert.equal(board(bad).top[0].total,94000);
console.log('Top five, separate fastest lap, initials, tied runs and blocked-storage fallback passed');

// Repeat the same inputs and racing lines on slow, fast and uneven displays.
for(let type of ['trial','race']){
 chooseTrack(true);
 const marks=pads(group());
 const simulate=frames=>{
  let r=startRun(fresh(),type,1,true,marks,2.37),i=0;
  while(!r.done&&r.elapsed<300)stepRun(r,frames[i++%frames.length],.13,true,false);
  assert(r.done);
  return [r.laps,r.lastSplit,r.place,...r.field.map(c=>c.dist)]
 };
 const slow=simulate([1/30]);
 assert.deepEqual(simulate([1/120]),slow);
 assert.deepEqual(simulate([.008,.09,1/75,.0167]),slow);
 console.log(type,'matching splits and positions with 30 Hz, 120 Hz and irregular frame delivery');
}
