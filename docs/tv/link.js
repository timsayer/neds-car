// Session credentials stay in this tab. Only the six digit rendezvous
// code belongs in the address of a socket.
const local=['localhost','127.0.0.1'].includes(location.hostname);
const base=local?'ws://127.0.0.1:8877':'wss://neds-car-racing.tim-sayer.workers.dev';
export const newKey=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
export function save(k,value){
 try{if(value)sessionStorage.setItem('kart.tv.'+k,JSON.stringify(value));else sessionStorage.removeItem('kart.tv.'+k)}catch{}
}
export function read(k){
 try{return JSON.parse(sessionStorage.getItem('kart.tv.'+k))}catch{return null}
}
export function link(code,hello,receive,offline){
 let socket,stopped=false,timer,attempt=0,last;
 function send(m){
  if(socket?.readyState!==1||socket.bufferedAmount>((m instanceof Blob||m instanceof ArrayBuffer)?90000:300000))return false;
  try{socket.send(m instanceof Blob||m instanceof ArrayBuffer?m:JSON.stringify(m));return true}catch{return false}
 }
 function connect(){
  if(stopped)return;
  const ws=socket=new WebSocket(base+'/tv/'+code);
  ws.binaryType='arraybuffer';
  last=Date.now();
  ws.onopen=()=>{if(ws===socket)send(hello())};
  ws.onmessage=e=>{
   if(ws!==socket||stopped)return;
   last=Date.now();attempt=0;
   const m=typeof e.data==='string'?JSON.parse(e.data):e.data;
   receive(m);
  };
  ws.onclose=e=>{
   if(stopped||ws!==socket)return;
   const fatal=e.code===4000||e.code===4002||attempt>=8;
   if(fatal)stop();
   offline(fatal,e);
   if(!fatal)timer=setTimeout(connect,Math.min(4000,450*2**attempt++));
  };
 }
 function stop(message){
  if(message)send(message);
  stopped=true;clearInterval(ping);clearTimeout(timer);
  socket?.close();
 }
 const ping=setInterval(()=>{
  if(Date.now()-last>26000)socket.close();
  else send({t:'ping'});
 },10000);
 connect();
 return {send,stop,ping:()=>send({t:'ping'})};
}

// Both peers use trickle ICE. A candidate can arrive while an SDP
// description is still being applied, so buffer it until that completes.
export function peer(signal,failed){
 const pc=new RTCPeerConnection({iceServers:local?[]:[{urls:'stun:stun.cloudflare.com:3478'}]});
 const waiting=[];
 let closed=false;
 pc.onicecandidate=e=>{if(!closed&&e.candidate)signal({candidate:e.candidate})};
 const check=()=>{if(!closed&&(pc.connectionState==='failed'||pc.iceConnectionState==='failed'))failed()};
 pc.onconnectionstatechange=check;
 pc.oniceconnectionstatechange=check;
 async function describe(description){
  await pc.setLocalDescription(description);
  if(!closed)signal({description:pc.localDescription});
 }
 async function accept(value){
  if(closed)return;
  try{
   if(value.description){
    await pc.setRemoteDescription(value.description);
    for(const x of waiting.splice(0))await pc.addIceCandidate(x);
    if(value.description.type==='offer')await describe(await pc.createAnswer());
   }else if(value.candidate){
    if(pc.remoteDescription)await pc.addIceCandidate(value.candidate);
    else waiting.push(value.candidate);
   }
  }catch{if(!closed)failed()}
 }
 return {pc,accept,offer:async()=>describe(await pc.createOffer()),close(){closed=true;pc.close()}};
}
