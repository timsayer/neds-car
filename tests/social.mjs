import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import worker,{RaceRoom} from '../multiplayer/worker.js';
import {digest,internal} from '../multiplayer/board.js';
const db=new DatabaseSync(':memory:');
const storage={sql:{exec:(q,...a)=>({toArray:()=>db.prepare(q).all(...a)})},transactionSync:f=>{db.exec('BEGIN');try{const r=f();db.exec('COMMIT');return r}catch(e){db.exec('ROLLBACK');throw e}}};
const rooms=new Map();
const env={ROOMS:{idFromName:n=>n,get:n=>({fetch:(url,options)=>{
 if(!rooms.has(n))rooms.set(n,new RaceRoom({storage},env));
 return rooms.get(n).fetch(new Request(url,options));
}})}};
const [a,b,c]=['a','b','c'].map(x=>x.repeat(32));
const names={[a]:'ALPHA',[b]:'BETA',[c]:'GAMMA'};
const call=async(secret,extra={})=>{
 const body=JSON.stringify({secret,name:names[secret],...extra});
 const res=await worker.fetch(new Request('http://127.0.0.1:8877/social',{method:'POST',headers:{Origin:'http://127.0.0.1:8080','Content-Length':String(Buffer.byteLength(body))},body}),env);
 assert.equal(res.headers.get('Cache-Control'),'no-store');return res.json()
};
const alpha=await call(a),beta=await call(b),gamma=await call(c);
assert.equal(alpha.rows.length,1);
assert.equal(alpha.rows[0].online,'offline');
assert(!JSON.stringify(alpha).includes(a));
await call(a,{action:'friend_request',invite:beta.invite});
assert.equal((await call(a)).rows.length,1);
const pending=(await call(b)).pending[0];assert.equal(pending.name,'ALPHA');assert(pending.incoming);
assert.equal((await call(c)).pending.length,0);
await call(b,{action:'friend_accept',ref:pending.ref});
assert.equal((await call(a)).rows.length,2);
assert.equal((await call(b)).rows.length,2);
await call(b,{action:'heartbeat',playing:true});
assert.equal((await call(a)).rows.find(r=>r.name==='BETA').online,'playing');
await call(b,{action:'visibility',visible:false});
assert.equal((await call(a)).rows.find(r=>r.name==='BETA').online,'hidden');
const progress={races:4,wins:2,laps:12,trials:1,stars:[3,2,1,0,0],bests:[[0,0,1,40000],[29,0,5,79800],[29,0,6,86100]]};
await call(b,{action:'progress',device:'1'.repeat(32),progress});
await call(b,{action:'progress',device:'1'.repeat(32),progress:{...progress,races:2,wins:1,laps:5,bests:[[0,0,1,50000]]}});
const shared=(await call(a)).rows.find(r=>r.name==='BETA');
assert.deepEqual(shared.solo,{races:4,wins:2,laps:12,trials:1});
assert.deepEqual(shared.bests.filter(x=>x.track===29).map(x=>[x.layout,x.ms]),[[5,79800],[6,86100]]);
assert.equal(shared.bests[0].ms,40000);assert.deepEqual(shared.stars,progress.stars);assert.equal(shared.ranked.pts,0);
assert.equal((await call(c)).rows.some(r=>r.name==='BETA'),false);
assert((await call(b,{action:'progress',device:'1'.repeat(32),progress:{...progress,wins:999}})).error);
const family=(await call(a,{action:'group_create',title:'Family',kind:'family'})).groups[0];
const team=(await call(a,{action:'group_create',title:'Australia',kind:'team'})).groups.find(g=>g.title==='Australia');
assert.equal((await call(a)).groups.length,2);
await call(b,{action:'group_join',invite:family.invite});
await call(c,{action:'group_join',invite:team.invite});
assert.equal((await call(a,{group:family.id})).rows.length,2);
assert.equal((await call(c,{group:family.id})).rows.length,1);
assert.equal((await call(c,{group:team.id})).rows.length,2);
assert.equal((await call(c)).groups[0].invite,null);
await call(a,{action:'group_remove',group:team.id,ref:gamma.rows[0].ref});
assert.equal((await call(c)).groups.length,0);
assert((await call(c,{action:'group_join',invite:team.invite})).error);
await call(a,{action:'friend_remove',ref:shared.ref});
assert.equal((await call(b)).rows.length,1);
assert.equal((await call(a)).rows.length,1);
assert.equal((await call(a,{group:family.id})).rows.length,2);
assert.equal((await call(c)).rows.length,1);
// Rank points still only originate in server-verified finishes, and new months are indexed.
const drivers=await Promise.all([a,b].map(digest));
const game={at:Date.now(),count:1,track:0,rows:[{name:'ALPHA',laps:[40000]},{name:'BETA',laps:[50000]}]};
await internal(env,'flag',{id:'test-race',game,drivers});
assert.equal((await call(a,{group:family.id,period:'month'})).rows[0].ranked.pts,12);
// Matchmaking: only two assigned tickets work; the other driver cannot enter.
assert((await call(a,{action:'match'})).waiting);
const m2=await call(b,{action:'match'});
const m1=await call(a,{action:'match'});
assert.equal(m1.room,m2.room);assert.notEqual(m1.ticket,m2.ticket);
const room=rooms.get(m1.room),msgs=[];
const socket=()=>({send:s=>msgs.push(JSON.parse(s)),close:(_,reason)=>msgs.push({reason})});
const join=(m,secret)=>room.join(socket(),{t:'join',ticket:m.ticket,name:m.alias,secret,night:false,level:0,series:16,track:0});
try{
 assert(!join({...m1,ticket:'0'.repeat(32)},c));
 assert(join(m2,b)); // second requester can arrive first
 assert(join(m1,a));assert.equal(room.players.length,2);assert.equal(room.track,0);assert.equal(room.count,1);
 assert(!room.join(socket(),{t:'join',ticket:'',name:'OTHER',secret:c,night:false,level:0,track:0}));
 assert(!JSON.stringify(msgs).includes(a));assert(!JSON.stringify(msgs).includes(b));
 await call(a,{action:'match_cancel'});
 assert((await call(c,{action:'match'})).waiting);
 await call(c,{action:'match_cancel'});
}finally{room.end();db.close()}
console.log('Mutual friendship, private group permissions, presence opt-out, offline-safe solo stats, monthly rankings and reserved anonymous room passed');
