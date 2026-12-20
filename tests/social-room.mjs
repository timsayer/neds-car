import assert from 'node:assert/strict';
import {RaceRoom} from '../multiplayer/worker.js';
class Socket extends EventTarget {
 messages=[];closed='';accept(){}
 send(data){if(this.closed||this.peer.closed)return;this.peer.messages.push(JSON.parse(data));this.peer.dispatchEvent(new MessageEvent('message',{data}))}
 close(code,reason){if(this.closed)return;this.closed=this.peer.closed=reason||'closed';this.dispatchEvent(new Event('close'));this.peer.dispatchEvent(new Event('close'))}
}
globalThis.WebSocketPair=class{constructor(){const a=new Socket(),b=new Socket();a.peer=b;b.peer=a;return {0:a,1:b}}};
const Native=Response;globalThis.Response=class extends Native{constructor(body,init){if(init?.status===101){super(null,{status:200});Object.defineProperty(this,'status',{value:101});this.webSocket=init.webSocket}else super(body,init)}};
let archived=0;const room=new RaceRoom({waitUntil(){archived++}},{});
const pair=[{ticket:'1'.repeat(32),alias:'RACER-1'},{ticket:'2'.repeat(32),alias:'RACER-2'}];
const init=()=>room.fetch(new Request('https://room/public-init',{method:'POST',body:JSON.stringify({pair})}));
assert.equal((await init()).status,201);assert.equal((await init()).status,200);
const connect=async (i,ticket=pair[i].ticket)=>{
 const res=await room.fetch(new Request('https://room/ABCDEFG',{headers:{Upgrade:'websocket'}}));assert.equal(res.status,101);
 const s=res.webSocket;s.post=m=>s.send(JSON.stringify(m));
 s.post({t:'join',name:pair[i].alias,secret:(i?'b':'a').repeat(32),ticket,series:16,night:true,track:9,level:2,count:10,boosts:false});
 return s
};
try{
 const outsider=await connect(0,'0'.repeat(32));assert.match(outsider.closed,/Private matchmaking/);
 const first=await connect(1),second=await connect(0);
 const lobby=first.messages.findLast(m=>m.t==='room');assert.equal(lobby.track,0);assert.equal(lobby.level,0);assert.equal(lobby.count,1);assert.equal(lobby.boosts,true);
 second.post({t:'ready',value:true});first.post({t:'start'});
 assert(first.messages.find(m=>m.t==='grid'));assert(second.messages.find(m=>m.t==='grid'));
 room.start=Date.now()-1000;room.tick();
 assert.deepEqual(first.messages.findLast(m=>m.t==='frame').cars,second.messages.findLast(m=>m.t==='frame').cars);
 // Complete both seats at deterministic times and check that casual races
 // never persist a profile result or award ranked points.
 for(const [i,q] of room.race.field.entries()){q.finish=40000+i*5000;q.laps=[q.finish]}
 room.tick();assert.equal(room.final.ranked,false);assert(room.final.rows.every(r=>r.points===0));assert.equal(room.resultKey,null);assert.equal(archived,0);
 console.log('Reserved anonymous WebSocket room: fixed settings, guest-first connection, ready/start, shared frames and unranked finish passed')
}finally{room.end()}
