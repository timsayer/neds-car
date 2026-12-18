// Full profile requests through the Worker and a local, in-memory Durable Object.
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {JESSE,standard} from '../docs/courses.js';
import {digest,internal} from '../multiplayer/board.js';
import worker,{RaceRoom} from '../multiplayer/worker.js';

const db=new DatabaseSync(':memory:');
const storage={sql:{exec:(q,...args)=>({toArray:()=>db.prepare(q).all(...args)})},transactionSync:f=>f()};
const league=new RaceRoom({storage},{});
const env={ROOMS:{idFromName:name=>name,get:name=>{
 assert.equal(name,'league-v1');
 return {fetch:(url,options)=>league.fetch(new Request(url,options))}
}}};
const profile=async(secret,data={})=>{
 const body=JSON.stringify({secret,...data});
 const headers={Origin:'http://127.0.0.1:8080','Content-Length':String(Buffer.byteLength(body))};
 const res=await worker.fetch(new Request('http://127.0.0.1:8877/profile',{method:'POST',headers,body}),env);
 assert.equal(res.headers.get('Cache-Control'),'no-store');
 return res.json()
};
const [a,b,c,phone,tablet]=['a','b','c','1','2'].map(x=>x.repeat(32));
const save=(extra,secret=a)=>profile(secret,{action:'garage',device:phone,laps:5,web:1,santa:false,...extra});
assert.equal((await profile(a)).garage,null);
for(const invalid of [{device:'ranked'},{device:null},{web:-1},{laps:0.5},{laps:'3'},{web:null},{santa:1},{secret:'no'}])
 assert((await save(invalid)).error);
assert.equal((await profile(a)).garage,null);
assert.deepEqual((await save()).garage,{laps:5,web:1,santa:false});
assert.equal((await profile(a)).name,'');
await Promise.all([save({laps:9,santa:true}),save({laps:2,web:0}),save({device:tablet,laps:4}),save({device:tablet,laps:4})]);
const solo=await profile(a);
assert.deepEqual(solo.garage,{laps:13,web:2,santa:true});
assert.equal(solo.coins,0);
assert.equal(solo.all.laps,0);
assert.deepEqual(solo.rows,[]);
assert((await profile(a,{action:'buy',colour:8})).error);
assert.equal((await profile(b)).garage,null);
assert.deepEqual((await save({web:12,laps:5000,name:'OTHER'},c)).garage,{laps:50,web:3,santa:false});
assert.equal((await profile(c)).name,'OTHER');
assert.deepEqual((await profile(a)).garage,solo.garage);
assert(!db.prepare('SELECT * FROM garage WHERE device IN (?,?)').get(phone,tablet));

// The first matching result owns progress. DNF, repeated deliveries, or a second
// seat for the same driver cannot award an extra lap or a win.
const drivers=await Promise.all([a,b].map(digest));
const match={id:'race1',drivers,game:{at:Date.now(),count:1,track:JESSE,rows:[{name:'ALPHA',laps:[40000]},{name:'BETA',laps:[50000]}]}};
const flag=body=>internal(env,'flag',body);
await flag({...match,id:'dnf',game:{...match.game,rows:[match.game.rows[0],{name:'BETA',laps:[]}]}});
await flag({...match,id:'duplicate',drivers:[drivers[0],drivers[0]]});
assert.deepEqual((await profile(a)).garage,solo.garage);
await flag(match);
await flag(match);
assert.deepEqual((await profile(a)).garage,{laps:14,web:3,santa:true});
assert.deepEqual((await profile(b)).garage,{laps:1,web:0,santa:false});
await flag({...match,id:'race2',game:{...match.game,track:0}});
const ranked=await save({name:'OLD',laps:12,pts:900,paints:3,wins:9});
assert.deepEqual(ranked.garage,{laps:18,web:3,santa:true});
assert.equal(ranked.name,'ALPHA');
assert.equal(ranked.coins,26);
assert.equal(ranked.paints,0);
assert.equal(ranked.all.pts,24);
assert.equal(ranked.all.wins,2);
assert.equal(ranked.all.laps,2);
assert.deepEqual((await profile(a,{action:'buy',colour:8})).garage,ranked.garage);
assert.equal((await profile(a)).coins,1);
const other=await profile(c);
assert.equal(other.rows.length,2);
assert(!JSON.stringify(other.rows).includes('garage'));
for(const key of [a,b,c,phone,tablet,...drivers])assert(!JSON.stringify(other).includes(key));
assert.deepEqual((await internal(env,'lookup',{id:'race1'})).race,match.game);
db.close();

// The multiplayer grid carries the new body and head IDs without sharing keys.
const room=new RaceRoom({},{});
room.owner='host';
const messages=[];
try{
 for(const [i,design] of [[0,[29,9]],[1,[28,5]],[2,[99,99]]]){
  const ws={send:data=>messages.push(JSON.parse(data)),close:(_,reason)=>assert.fail(reason)};
  room.join(ws,{t:'join',ticket:i?'':room.owner,track:JESSE,name:'CAR'+i,secret:[a,b,c][i],design,level:0,night:false,count:1,boosts:true,series:15});
 }
 room.start=Date.now();
 room.launch(room.players[0]);
 const grid=messages.at(-1);
 assert.deepEqual(grid.designs.map(d=>d.slice(0,2)),[[29,9],[28,5],standard.slice(0,2)]);
 for(const key of [a,b,c])assert(!JSON.stringify(grid).includes(key))
}finally{clearInterval(room.timer)}
console.log('Offline retries, profile restore, ranked progress, privacy and 3D grid designs passed');
