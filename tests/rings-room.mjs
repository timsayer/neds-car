// In-process integration of the actual Durable Object WebSocket handshake,
// ready/start messages and frame delivery with two local test connections.
// The native Cloudflare transport is mocked: this makes no external rooms
// or persistent ranking entries.
import assert from 'node:assert/strict';
import {RaceRoom} from '../multiplayer/worker.js';
import {RINGS,RINGS_JOURNEY,RINGS_LAYOUT,ringsRoutes} from '../docs/rings.js';
import {ringsServerVersion,fields} from '../docs/net.js';
class Socket extends EventTarget{
 messages=[];closed='';
 accept(){}
 send(data){if(this.closed||this.peer.closed)return;this.peer.messages.push(JSON.parse(data));this.peer.dispatchEvent(new MessageEvent('message',{data}))}
 close(code,reason){this.closed=this.peer.closed=reason||'closed';this.dispatchEvent(new Event('close'));this.peer.dispatchEvent(new Event('close'))}
}
globalThis.WebSocketPair=class{constructor(){const a=new Socket(),b=new Socket();a.peer=b;b.peer=a;return {0:a,1:b}}};
const Native=globalThis.Response;
globalThis.Response=class extends Native{constructor(body,init){if(init?.status===101){super(null,{status:200});Object.defineProperty(this,'status',{value:101});this.webSocket=init.webSocket}else super(body,init)}};
assert.equal(ringsServerVersion,22);
for(const track of [RINGS,RINGS_JOURNEY]){
 const room=new RaceRoom({waitUntil(){}},{});
 const prepare=await room.fetch(new Request('https://room/init',{method:'POST',body:'test-ticket'}));assert.equal(prepare.status,201);
 const connect=async(name,ticket,secret,rings=RINGS_LAYOUT)=>{
  const res=await room.fetch(new Request('https://room/123456',{headers:{Upgrade:'websocket'}}));
  assert.equal(res.status,101);const ws=res.webSocket;
  ws.post=m=>ws.send(JSON.stringify(m));
  ws.post({t:'join',name,ticket,secret,series:16,rings,track,night:false,level:2,count:1,boosts:false});
  return ws
 };
 const host=await connect('RED','test-ticket','aa'.repeat(16));
 assert.equal(host.messages.find(m=>m.t==='room').track,track);
 const stale=await connect('OLD',undefined,'cc'.repeat(16),RINGS_LAYOUT-1);
 assert.match(stale.closed,/Refresh/);
 const guest=await connect('BLUE',undefined,'bb'.repeat(16));
 assert.equal(guest.messages.find(m=>m.t==='room').seats.length,2);
 guest.post({t:'ready',value:true});host.post({t:'start'});
 assert.equal(host.messages.find(m=>m.t==='grid').track,track);
 assert.equal(guest.messages.find(m=>m.t==='grid').count,1);
 try{
  room.start=Date.now()-1000;
  host.post({t:'input',steer:.10,gas:true});
  guest.post({t:'input',steer:-.10,gas:true});
  room.tick();
  const a=host.messages.findLast(m=>m.t==='frame'),b=guest.messages.findLast(m=>m.t==='frame');
  assert(a.time>0&&a.cars.length===2);
  assert.deepEqual(a.cars,b.cars);
  assert(a.cars.every(c=>c.v.length===fields.length&&c.v.every(Number.isFinite)));
  assert(room.race.field.every(c=>c.speed>0));
  assert(ringsRoutes[track].length>7000);
  console.log(track,'two local clients: compatible room, stale layout rejected, ready/start, shared frames and acceleration')
 }finally{clearInterval(room.timer);host.close(1000,'done');guest.close(1000,'done')}
}
