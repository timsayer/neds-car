import {Social} from './social.js';
import {RINGS,ringsFormat,RINGS_LAYOUT} from '../docs/rings.js';
import {twoWay} from '../docs/expeditions.js';
import {POZNAN} from '../docs/capitals.js';
import {League,digest,internal,newCode as code,validKey} from './board.js';
import {journeys} from '../docs/journeys.js';
import {GREAT_OCEAN,SUMMIT,MOON,RING,isClassic,trackId,trimDesign,lapsAllowed,nick,points} from '../docs/courses.js';
import {LONDON_LAYOUT} from '../docs/capitals.js';
import {validCode,londonServerVersion,journeyVersion,journeySeats} from '../docs/net.js';
import {grid,neutral,simulate,order,frame} from './race.js';
const endpoint='https://script.google.com/macros/s/AKfycbxzTkNxF-XN3BnWv8Fra2xjYwnKdA4Lu6Xjdmx2RYS86Ed-jfrzNuqaMyJIHYr_kIUU/exec';
const random=()=>crypto.randomUUID().replaceAll('-','');
const allowed=(origin,url)=>origin==='https://timsayer.github.io'||
 (['localhost','127.0.0.1'].includes(url.hostname)&&/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin));
const send=(s,m)=>{try{s.send(JSON.stringify(m))}catch{}};
const close=(s,reason)=>{try{s.close(4000,reason)}catch{}};
async function scores(env,token,game){
 if(!env.MATCH_KEY)return {ok:false};
 try{
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token));
  const id=Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
  const body=JSON.stringify({auth:env.MATCH_KEY,id,action:game?'save':'read',...game});
  let r=await fetch(endpoint,{method:'POST',body,redirect:'manual',signal:AbortSignal.timeout(12000)});
  if([302,303].includes(r.status)){
   const next=new URL(r.headers.get('location'));
   if(next.origin!=='https://script.googleusercontent.com')return {ok:false};
   // Older Worker compatibility dates reject redirect: error before any I/O.
   // This fresh GET carries no credentials and accepts only a direct success.
   r=await fetch(next.href,{method:'GET',redirect:'manual',signal:AbortSignal.timeout(10000)});
  }
  if(r.ok)return await r.json();
 }catch{}
 return {ok:false};
}
export default {
 async fetch(req,env){
  const url=new URL(req.url),origin=req.headers.get('Origin');
  if(url.pathname==='/health')return Response.json(
   {game:'Ned’s Car',version:londonServerVersion,social:1,seats:8,journey:journeyVersion,journeySeats,scores:!!env.MATCH_KEY},
   {headers:allowed(origin,url)?{'Access-Control-Allow-Origin':origin,'Vary':'Origin'}:{}}
  );
  if(!allowed(origin,url))return new Response('Origin unavailable',{status:403});
  const room=k=>env.ROOMS.get(env.ROOMS.idFromName(k));
  const json=x=>Response.json(x,{headers:{'Access-Control-Allow-Origin':origin,'Cache-Control':'no-store','Vary':'Origin'}});
  const route=url.pathname.slice(1);
  if(req.method==='POST'&&route==='social'){
   const size=+req.headers.get('Content-Length');
   if(!size||size>24000)return json({error:'Invalid social request'});
   try{return json(await internal(env,'social',await req.json()))}catch{return json({error:'Friends service unavailable. Try again.'})}
  }
  if(req.method==='POST'&&route==='profile'){
   const size=+req.headers.get('Content-Length');
   if(!size||size>768)return json({error:'Invalid profile request'});
   try{return json(await internal(env,'profile',await req.json()))}catch{return json({error:'Rankings unavailable. Try again.'})}
  }
  if(req.method==='POST'&&route==='create'){
   for(let i=0;i<3;i++){
    const key=code(),ticket=random();
    const out=await room(key).fetch('https://room/init',{method:'POST',body:ticket});
    if(out.ok)return json({code:key,ticket});
   }
   return json({error:'Busy. Please try again.'});
  }
  if(req.method==='POST'&&route==='scores'&&+req.headers.get('Content-Length')===32){
   const token=await req.text();
   if(validKey(token)){
    const data=await internal(env,'lookup',{id:await digest(token)}).catch(()=>null);
    return json(data?.ok?data:await scores(env,token))
   }
  }
  if(validCode(route)&&req.headers.get('Upgrade')?.toLowerCase()==='websocket')return room(route).fetch(req);
  return new Response('No race here',{status:404});
 }
};
export class RaceRoom {
 constructor(ctx,env){this.env=env;this.ctx=ctx;this.players=[];this.unclaimed=0}
 async fetch(req){
  if(req.method==='POST'){
   if(new URL(req.url).hostname==='league'){
    this.league??=new League(this.ctx.storage);
    const path=new URL(req.url).pathname.slice(1),body=await req.json();
    if(path==='social'){
     this.social??=new Social(this.ctx.storage,this.env);
     return Response.json(await this.social.serve(body));
    }
    return Response.json(await this.league.serve(path,body))
   }
   if(new URL(req.url).pathname==='/public-init'){
    const {pair}=await req.json();
    if(!Array.isArray(pair)||pair.length!==2||pair.some((x,i)=>!validKey(x.ticket)||x.alias!=='RACER-'+(i+1)))return new Response(null,{status:400});
    if(this.owner&&Date.now()<this.expires)return new Response(null,{status:this.publicMatch&&this.owner===pair[0].ticket?200:409});
    if(this.owner)this.end();
    this.publicMatch=pair;this.owner=pair[0].ticket;this.expires=Date.now()+90000;
    return new Response(null,{status:201});
   }
   const ticket=await req.text();
   if(this.owner&&Date.now()<this.expires)return new Response(null,{status:409});
   if(this.owner)this.end();
   this.owner=ticket;this.expires=Date.now()+60000;
   return new Response(null,{status:201});
  }
  if(!this.owner||Date.now()>this.expires||this.unclaimed>=journeySeats)return new Response(null,{status:404});
  const [client,ws]=Object.values(new WebSocketPair());
  ws.accept();this.unclaimed++;
  let p=null,budget=55,stamp=Date.now(),pending=true,closed=false;
  const clear=()=>{if(pending){pending=false;this.unclaimed--}};
  const timeout=setTimeout(()=>{if(!p){clear();close(ws,'Join timed out')}},10000);
  const disconnect=()=>{
   if(closed)return;
   closed=true;clear();clearTimeout(timeout);
   if(!p||p.ws!==ws)return;
   p.ws=null;p.gone=Date.now();p.input=neutral();p.ready=false;
   if(!this.race)this.roster();
  };
  ws.addEventListener('close',disconnect);ws.addEventListener('error',disconnect);
  ws.addEventListener('message',e=>{
   const now=Date.now();budget=Math.min(55,budget+(now-stamp)*.032)-1;stamp=now;
   if(closed)return;
   if(budget<0||typeof e.data!=='string'||e.data.length>512)return close(ws,'Check your connection');
   let m;try{m=JSON.parse(e.data)}catch{return close(ws,'Invalid message')}
   if(!m||typeof m!=='object')return;
   if(!p){
    clear();clearTimeout(timeout);
    p=this.join(ws,m);
    if(!p)closed=true;
    return;
   }
   if(p.ws!==ws)return;
   if(m.t==='leave'){
    disconnect();
    if(this.race){const q=this.race.field[this.players.indexOf(p)];if(q&&q.finish==null)q.dnf=true}
    else{this.players=this.players.filter(a=>a!==p);this.roster()}
    return close(ws,'Left race');
   }
   if(m.t==='input'&&this.race&&Number.isFinite(m.steer)){
    p.input={input:Math.max(-1,Math.min(1,m.steer)),gas:m.gas===true,brake:m.brake===true,reverse:m.reverse===true,auto:m.auto===true};p.last=now;if(m.gas||m.reverse||Math.abs(m.steer)>.11)p.recoverUntil=0;
   }
   if(m.t==='ready'&&!this.race){p.ready=!!m.value;this.roster()}
   if(m.t==='start'&&this.host()===p&&!this.race&&this.players.length>=2&&this.players.every(a=>a.ws&&(a===p||a.ready))){
    this.race=grid(this.players.map(a=>a.name),this.night,this.level,this.track,this.count,this.boosts);
    this.start=now+3400;this.expires=Infinity;
    for(const a of this.players)this.launch(a);
    clearInterval(this.timer);this.timer=setInterval(()=>this.tick(),50)
   }
  });
  return new Response(null,{status:101,webSocket:client});
 }
 host(){return this.players.find(a=>a.ws)}
 join(ws,m){
  const deny=reason=>{close(ws,reason);return null};
  if(m.t!=='join'||!this.owner)return deny('Room expired');
  const circuit=this.publicMatch?0:this.players.length?this.track:trackId(m.track,m.night);
  if(circuit===RINGS&&m.journey!==journeyVersion)return deny('Refresh to join the 39-stage race');
  if(circuit===29&&m.london!==LONDON_LAYOUT)return deny('Refresh to race the new London circuit');
  if(ringsFormat(circuit)&&m.rings!==RINGS_LAYOUT)return deny('Refresh the game to race Lord of the Rings');
  if(circuit===48&&m.series!==16)return deny('Refresh the game to race Monaco');
  if((circuit>=45||[29,30,31,36,37,38].includes(circuit))&&![15,16].includes(m.series))return deny('Refresh to race the new tracks and shorter city circuits');
  if((circuit===21||circuit>=43)&&![14,15,16].includes(m.series))return deny('Refresh to race Web City and the new coastal routes');
  if(circuit>=32&&![13,14,15,16].includes(m.series))return deny('Refresh the game for the new tracks');
  if((twoWay(circuit)||circuit===POZNAN)&&![12,13,14,15,16].includes(m.series))return deny('Refresh to race the updated Poznań and Australian routes');
  if((circuit===10||circuit===11||circuit>=29||(this.players.length?this.level:m.level)===2)&&![10,11,12,13,14,15,16].includes(m.series))return deny('Refresh the game for city circuits and updated steering');
  if((journeys[circuit]||circuit>=23)&&![9,10,11,12,13,14,15,16].includes(m.series))return deny('Refresh the game to load the shorter road trips');
  if((journeys[circuit]||circuit===GREAT_OCEAN)&&![7,8,9,10,11,12,13,14,15,16].includes(m.series))return deny('Refresh to load the new road trips');
  if(circuit>=19&&![6,7,8,9,10,11,12,13,14,15,16].includes(m.series))return deny('Refresh to load the family circuits');
  if((circuit===MOON||circuit===RING)&&![5,6,7,8,9,10,11,12,13,14,15,16].includes(m.series))return deny('Refresh the game to load this circuit');
  if(circuit===SUMMIT&&![4,5,6,7,8,9,10,11,12,13,14,15,16].includes(m.series))return deny('Refresh to race Summit Rush');
  let p=this.players.find(a=>a.ticket===m.ticket);
  if(this.publicMatch&&!p){
   const assigned=this.publicMatch.find(x=>x.ticket===m.ticket);
   if(!assigned||m.name!==assigned.alias||!validKey(m.secret))return deny('Private matchmaking room');
   // Both assigned racers may arrive first; the server fixes identical settings.
   if(!this.players.length){this.track=0;this.night=false;this.level=0;this.count=1;this.boosts=true;this.modern=true;this.expires=Date.now()+120000;this.timer=setInterval(()=>this.clean(),2000)}
  }
  if(!p){
   if(this.race)return deny('The race has started');
   if(!this.players.length&&!this.publicMatch){
    if(m.ticket!==this.owner||typeof m.night!=='boolean'||![0,1,2].includes(m.level))return deny('Create another room');
    this.level=m.level;this.track=trackId(m.track,m.night);this.night=this.track===6;
    this.count=journeys[this.track]?1:lapsAllowed.includes(m.count)?m.count:3;this.boosts=m.boosts!==false;
    this.modern=validKey(m.secret);this.expires=Date.now()+900000;
    this.timer=setInterval(()=>this.clean(),2000);
   }
   if(this.players.length>=(this.publicMatch?2:this.track===RINGS?journeySeats:this.modern?8:4))return deny('Room full');
   if(this.modern!==validKey(m.secret))return deny('Refresh the game to join');
   if(this.modern&&this.players.some(a=>a.secret===m.secret))return deny('This driver is already racing');
   if(typeof m.name!=='string'||!m.name||m.name!==nick(m.name))return deny('Choose a racing tag');
   if(this.players.some(a=>a.name===m.name))return deny('Tag taken. Try another');
   p={name:m.name,secret:this.modern?m.secret:null,design:trimDesign(m.design),ticket:this.publicMatch?m.ticket:random(),ready:false,input:neutral()};this.players.push(p);
  }
  if(this.race?.field[this.players.indexOf(p)]?.dnf)return deny("You left the race");
  if(p.ws)close(p.ws,'Seat reopened');
  p.ws=ws;p.gone=0;
  send(ws,{t:'seat',ticket:p.ticket,name:p.name});
  if(this.race){this.launch(p);if(this.final)this.sendResult(p)}
  else this.roster();
  return p;
 }
 roster(){
  if(!this.players.length)return this.end();
  const host=this.host();
  this.players.forEach((p,i)=>{
   if(p.ws)send(p.ws,{t:'room',journey:this.track===RINGS?journeyVersion:undefined,me:i,track:this.track,count:this.count,boosts:this.boosts,night:this.night,level:this.level,host:this.players.indexOf(host),
    seats:this.players.map(a=>({name:a.name,online:!!a.ws,ready:a.ready}))});
  });
 }
 clean(){
  if(Date.now()>this.expires)return this.end();
  if(this.race)return;
  const count=this.players.length;
  this.players=this.players.filter(a=>a.ws||Date.now()-a.gone<15000);
  if(count!==this.players.length)this.roster();
 }
 launch(p){
  send(p.ws,{t:'grid',journey:this.track===RINGS?journeyVersion:undefined,me:this.players.indexOf(p),track:this.track,count:this.count,boosts:this.boosts,designs:this.players.map(a=>a.design),names:this.players.map(a=>a.name),night:this.night,
   level:this.level,wait:Math.max(0,this.start-Date.now())});
 }
 tick(){
  const r=this.race,now=Date.now();
  if(!r||now>this.expires)return this.end();
  if(now<this.start)return;
  const inputs=this.players.map((p,i)=>{
   const q=r.field[i];
   if(!p.ws&&now-p.gone>=15000&&q.finish==null)q.dnf=true;
   let c=now-p.last<850?p.input:neutral();
   if(q.dist>(p.progress??-10)+1){
    p.progress=q.dist;p.moving=now;
   }
   if(!p.ws)return {...neutral(),offline:true};
   // A live connection may go hands-free. Disconnections get a short
   // reconnect window, then retire without touching career totals.
   if(now-(p.moving||this.start)>8500)p.recoverUntil=now+3500;
   if(now<p.recoverUntil||now-(p.last||this.start)>2200)c={...neutral(),auto:true};
   return c;
  });
  // Reject client clocks. Catch up in bounded chunks if the host was busy.
  if(!this.players.some(p=>p.ws)&&r.field.every(q=>q.dnf))return this.end();
  simulate(r,Math.min((now-this.start)/1000,r.elapsed+.75),inputs);
  const cars=frame(r);
  this.players.forEach((p,i)=>{
   const q=r.field[i];
   if(p.ws)send(p.ws,{t:'frame',time:r.elapsed,cars,events:q.feedback??q.events});
   if(q.feedback)q.feedback={};else q.events={};
  });
  if(!this.final&&r.field.every(q=>q.finish!=null||q.dnf)){
   const sorted=order(r);
   const ranked=!this.publicMatch&&this.modern&&sorted.filter(q=>q.finish!=null).length>=2;
   this.final={at:now,night:this.night,track:this.track,level:this.level,count:this.count,ranked,
    rows:sorted.map(({name,laps,finish},i)=>({name,laps,points:ranked&&finish!=null?points[i]:0}))};
   this.ended=now;this.expires=now+120000;
   const token=random(),match=this.final;
   this.players.forEach(a=>this.sendResult(a));
   const keys=sorted.map(q=>this.players[r.field.indexOf(q)].secret);
   if(this.publicMatch){this.resultKey=null;this.players.forEach(a=>this.sendResult(a))}else this.ctx.waitUntil(this.save(match,token,keys));
  }
  if(this.final&&now-this.ended>=3000){
   clearInterval(this.timer);this.timer=setInterval(()=>this.clean(),3000);
  }
 }
 async save(game,token,keys){
  const id=await digest(token);
  const drivers=await Promise.all(keys.map(k=>k?digest(k):null));
  // The original Google archive understands classic three-lap grids only.
  if(isClassic(game.track)&&game.count===3&&game.rows.length<=4&&game.rows.every(r=>/^[A-Z0-9]{1,3}$/.test(r.name))){
   this.ctx.waitUntil(scores(this.env,token,game))
  }
  for(let i=0;i<4;i++){
   const saved=await internal(this.env,'flag',{id,game,drivers}).catch(()=>null);
   if(saved?.ok){if(this.final===game)this.resultKey=token;break}
   await new Promise(ok=>setTimeout(ok,300*(1<<i)))
  }
  if(this.final!==game)return;
  this.resultKey??=null;
  this.players.forEach(p=>this.sendResult(p));
 }
 sendResult(p){if(p.ws)send(p.ws,{t:'result',game:this.final,key:this.resultKey,cars:frame(this.race),time:this.race.elapsed})}
 end(){
  clearInterval(this.timer);
  for(const a of this.players)if(a.ws)close(a.ws,'Room expired');
  this.owner=this.race=this.final=this.publicMatch=null;this.resultKey=undefined;this.players=[];
 }
}
