import {fields,validCode,course,journeyVersion,journeySeats,ringsServerVersion,londonServerVersion} from './net.js';
import {fresh} from './drive.js';
import {ringsFormat,RINGS} from './rings.js';
import {journeys} from './journeys.js';
import {station,separation,length} from './track.js';
import {LINE,LAPS,timeString} from './race.js';
import {courses,nick,trackId,paint,SUMMIT,MOON,RING} from './courses.js';
import {driver,setName} from './season.js';
import {difficulty} from './net.js';
import {socialRequest} from './social.js';
// Preserve lobby colours independently of the changing solo grid.
const seatsPalette=[0x00cfaa,0xff3847,0x2288ff,0xffad12,0xc99bff,0xff82b9,0xe8f8ff,0x91b8ff,0xffcd58,0x41ffea];
const eventTitle=g=>courses[trackId(g.track,g.night)].name+'  ·  '+difficulty[g.level]+'  ·  '+(journeys[g.track]?'One way':(g.count||3)+' lap'+(g.count===1?'':'s'));
const $=id=>document.getElementById(id);
const local=['127.0.0.1','localhost'].includes(location.hostname);
const enabled=local||location.origin==='https://timsayer.github.io';
const resultText=game=>['Ned’s Car · '+eventTitle(game),...game.rows.map(({name,laps},i)=>{
 const total=laps.length===(game.count||3)?timeString(laps.reduce((a,b)=>a+b,0)):'DNF';
 return (i+1)+'. '+name+'  '+total+'  ('+laps.map(timeString).join(' / ')+')';
})].join('\n');
export const service=local?'http://127.0.0.1:8877':'https://neds-car-racing.tim-sayer.workers.dev';
const url=key=>location.origin+location.pathname+'#'+key;
const show=(id,text)=>$(id).textContent=text;
const notice=s=>show('networkStatus',s);
const read=(k,session=false)=>{try{return (session?sessionStorage:localStorage).getItem('kart.'+k)||''}catch{return ''}};
const save=(k,s,session=false)=>{try{(session?sessionStorage:localStorage).setItem('kart.'+k,s)}catch{}};
const waitFor=ms=>AbortSignal.timeout(ms);
const copy=async(link,button,label)=>{
 try{await navigator.clipboard.writeText(link);button.textContent='Copied!';setTimeout(()=>button.textContent=label,1700)}
 catch{window.prompt('Copy to share',link)}
};
function clearHash(){history.replaceState(null,'',location.pathname+location.search)}
export function friends(api){
 let preparing,prepared=false,delayedGrid,delayedFrame;
 let room,me,code='',name='',ticket='',socket,starting=false,run,latest,events={},at=0,sent=0,attempts=0,timer,session=0,received=0,publicMatch=false,searching=false,searchDriver=null;
 const post=async(path,body)=>await (await fetch(service+'/'+path,{method:'POST',body,signal:waitFor(15000)})).json();
 const send=m=>{if(socket?.readyState===1&&socket.bufferedAmount<4000)socket.send(JSON.stringify(m))};
 function panel(page){
  $('social').hidden=!page;
  $('home').inert=!!page;document.querySelector('nav').inert=!!page;
  for(const id of ['connect','lobby','archive'])$(id).hidden=id!==page;
  show('socialTitle',page==='lobby'?'STARTING GRID':page==='archive'?'RACE RESULTS':'TEAM PLAY · RACE FRIENDS');
  notice('');
 }
 function open(){
  api.host();panel('connect');
  const {night,level}=api.settings();
  show('socialTrack','Choose a map or join with a code');
  $('lastRace').hidden=!read('result');
  $('tag').value=driver.name||nick(read('tag'));
  $('joinCode').value=code;
  busy(false);onlineFriends();
 }
 async function onlineFriends(){
  const el=$('friendsOnline');el.textContent='';if(!driver.name)return;
  const key=driver.secret;
  try{const data=await socialRequest(driver,{action:'view'});if(key!==driver.secret||$('connect').hidden)return;
   const active=data.rows.filter(x=>!x.me&&['online','playing'].includes(x.online));
   el.textContent=active.length?active.length+' friend'+(active.length===1?'':'s')+' online · '+active.map(x=>x.name+(x.online==='playing'?' (playing)':'')).join(', '):'No connected friends online right now.';
  }catch{el.textContent=''}
 }
 setInterval(()=>{if(!$('social').hidden&&!$('connect').hidden&&!searching)onlineFriends()},45000);
 function busy(v){starting=v;$('hostRace').disabled=$('joinRace').disabled=$('findMatch').disabled=v}
 function stop(){
  if(searchDriver){socialRequest(searchDriver,{action:'match_cancel'}).catch(()=>{});searchDriver=null}
  publicMatch=searching=false;$('cancelMatch').hidden=true;
  preparing=delayedGrid=delayedFrame=null;prepared=false;
  session++;clearTimeout(timer);clearInterval(received);send({t:'leave'});socket?.close();socket=null;
  if(code)save(code,'',true);
  clearHash();code=name=ticket='';room=run=latest=null;events={};attempts=0;panel(null);busy(false);
  document.body.classList.remove('connected');
 }
 function fail(msg){
  const prev=code;stop();api.exit();open();$('joinCode').value=prev;notice(msg);
 }
 function prepareRoom(track){
  if(track!==RINGS){api.preload(track);return}
  if(preparing)return;
  const id=session;
  preparing=api.preload(track).then(()=>{
   if(id!==session)return;
   prepared=true;
   if(delayedGrid){
    const grid=delayedGrid;delayedGrid=null;
    start({...grid,wait:Math.max(0,grid.deadline-performance.now())});
    if(delayedFrame){got(delayedFrame);delayedFrame=null}
   }else if(room)roster(room)
  }).catch(e=>{
   if(id!==session)return;
   console.error(e);fail('Could not load Hobbiton. Check your connection and WebGL 2, then rejoin.');
  });
 }
 function roster(m){
  panel('lobby');room=m;me=m.me;
  // Build the larger circuits before the guest taps Ready on a slower device.
  if([SUMMIT,MOON,RING].includes(m.track)||m.track>=12)prepareRoom(m.track);
  $('copyRoom').hidden=publicMatch;$('roomCodeLabel').textContent=publicMatch?'Random race':'Room code';$('roomCode').textContent=publicMatch?'Anonymous match':code;show('socialTrack',eventTitle(m)+(m.boosts?'  ·  Boosts':'  ·  No boosts'));
  const seats=$('players');seats.replaceChildren();
  m.seats.forEach((p,i)=>{
   const el=document.createElement('span'),tag=document.createElement('b'),status=document.createElement('small');
   tag.style.color=i===me?'#fff':'#'+seatsPalette[i].toString(16).padStart(6,'0');
   tag.textContent=p.name+(i===me?' · You':'');
   status.textContent=!p.online?'Offline':i===m.host?'Host':p.ready?'Ready':'Waiting';
   el.append(tag,status);seats.append(el);
  });
  if(m.track===RINGS){
   show('socialTrack','Map 47 · Hobbiton to Home · '+m.seats.length+' / '+journeySeats+' drivers · '+m.count+' lap'+(m.count===1?'':'s'));
   if(!prepared){
    $('readyBtn').disabled=true;show('readyBtn','Loading…');notice('Preparing the 39-stage route…');return
   }
  }
  const host=m.host===me,ready=m.seats.every((p,i)=>p.online&&(i===me||p.ready));
  $('readyBtn').disabled=host&&(m.seats.length<2||!ready);
  show('readyBtn',host?'Start race':m.seats[me].ready?'Cancel ready':'Ready');
  notice(host?(m.seats.length<2?(publicMatch?'Waiting for the matched player…':'Share the link or code with a friend.'):ready?'All set. Hold your device sideways.':'Waiting for everyone to tap Ready.'):'The host starts the race. Hold your device sideways.');
 }
 function start(m){
  if(m.track===RINGS&&!prepared){
   delayedGrid={...m,deadline:performance.now()+m.wait};
   prepareRoom(m.track);return
  }
  me=m.me;panel(null);document.body.classList.add('connected');
  if(run)return;
  const field=m.names.map((tag,i)=>Object.assign(fresh(),{x:i%2?2.2:-2.2,dist:9-5*(i>>1),s:9-5*(i>>1),design:m.designs?.[i],
   slot:i,bot:i===me?null:{name:tag,id:i,paint:paint[m.designs?.[i]?.[2]??i]}}));
  const player=field.splice(me,1)[0];field.unshift(player);
  api.select(m.track,m.level,m.boosts);
  run={online:true,publicMatch,displayId:m.displayId,count:m.count,track:m.track,name:m.names[me],type:'race',night:m.night,level:m.level,field,elapsed:0,
   place:me+1,laps:[],lineTime:0,lastSplit:0,finishLine:LINE+length*m.count,waitingUntil:performance.now()+m.wait};
  api.start(run);
 }
 function got(m){
  if(m.t==='seat'){
   attempts=0;lastSteer=undefined;ticket=m.ticket;name=m.name;if(!publicMatch){save(code,ticket,true);save('tag',name)}
   if(!publicMatch)history.replaceState(null,'','#race='+code);
   return;
  }
  if((m.t==='room'||m.t==='grid')&&m.track===RINGS&&m.journey!==journeyVersion)
   return fail('This room uses the older route. Start a new 39-stage Team Play room.');
  if(m.t==='room')return roster(m);
  if(m.t==='grid')return start(m);
  if(!run&&delayedGrid&&m.cars&&delayedFrame?.t!=='result')delayedFrame=m;
  if(!run||!m.cars)return;
  latest=m;at=performance.now();Object.assign(events,m.events);
  if(m.t==='result'){
   run.final=m.game;run.key=m.key;
   // A player can still check and copy the last race if the optional archive is offline.
   save('recent',JSON.stringify({...m.game,at:Date.now()}));
   save('result',m.key||'local');
  }
  if(run.done){apply(1);api.update(run)}
 }
 function connect(){
  let opened=false;
  const ws=socket=new WebSocket(service.replace(/^http/,'ws')+'/'+code);
  clearTimeout(timer);
  timer=setTimeout(()=>{if(socket===ws&&starting)ws.close()},10000);
  ws.onopen=()=>{opened=true;if(socket===ws)send({t:'join',seats:journeySeats,journey:journeyVersion,name,ticket,...api.settings()})};
  ws.onmessage=e=>{
   if(socket!==ws)return;
   clearTimeout(timer);busy(false);got(JSON.parse(e.data));
  };
  ws.onclose=e=>{
   if(socket!==ws||run?.final)return;
   if(e.code===4000)return fail(e.reason||'Room closed');
   // A new guest has no ticket until the first handshake completes.
   // Retry a dropped connection only if no join could have been sent.
   const retries=ticket?5:!opened&&e.code===1006?2:0;
   if(attempts++>=retries)return fail('Room unavailable. Check the code and try again.');
   if(run)api.note('Reconnecting…',1800);else notice('Reconnecting…');
   timer=setTimeout(connect,900+attempts*230)
  };
 }
 async function join(create){
  if(starting)return;
  name=nick($('tag').value);setName(name);
  if(!name){notice('Choose a made-up racing tag.');$('tag').focus();return}
  code=create?'':$('joinCode').value.trim().toUpperCase();
  if(!create&&!validCode(code)){notice('Enter the six-character room code.');return}
  const id=++session;
  busy(true);notice(create?'Creating a room…':'Joining your friends…');
  try{
   await api.prepare();if(id!==session)return;
   if(create){
    const {track}=api.settings(),london=track===29;
    if(london||ringsFormat(track)){
     // A cold connection can take as long as the room request itself.
     // Only a valid reply can tell us that a course is out of date.
     const response=await fetch(service+'/health',{cache:'no-store',signal:waitFor(15000)});
     if(!response.ok)throw Error('Race server unavailable');
     const server=await response.json();
     if(id!==session)return;
     if(!Number.isFinite(server.version))throw Error('Invalid race server response');
     const supported=server.version>=(london?londonServerVersion:ringsServerVersion)&&
      (track!==RINGS||server.journey===journeyVersion&&server.journeySeats>=journeySeats);
     if(!supported&&london)return fail('London is updating on the race server. You can drive the new circuit in Solo.');
     if(!supported)return fail('The race server needs the 39-stage update before you can host this map.');
    }
    const m=await post('create');if(id!==session)return;
    if(!validCode(m.code)||!m.ticket)throw Error();
    code=m.code;ticket=m.ticket;
   }else ticket=read(code,true);
   connect();
   received=setInterval(()=>{
    if(run&&latest&&!run.final&&at&&performance.now()-at>5000&&socket?.readyState===1){at=performance.now();socket.close()}
   },2000)
  }catch{if(id===session)fail('Could not reach the race server. Please try again.')}
 }
 async function findMatch(){
  if(starting||searching)return;
  name=nick($('tag').value);setName(name);
  if(!name){notice('Choose a made-up racing tag first.');return}
  if(!confirm('Find an anonymous opponent? This is a casual one-lap Alpine Blue race in Beginner mode. No profile or chat is shared.'))return;
  const id=++session;searchDriver={secret:driver.secret,name:driver.name};searching=true;
  $('cancelMatch').hidden=false;busy(true);notice('Looking for another player…');
  try{
   await api.prepare();
   if(id!==session)return;
   const deadline=Date.now()+60000;
   while(id===session&&Date.now()<deadline){
    const m=await socialRequest(searchDriver,{action:'match'});
    if(id!==session)return;
    if(m.room&&m.ticket){
     publicMatch=true;searching=false;$('cancelMatch').hidden=true;
     code=m.room;ticket=m.ticket;name=m.alias;
     api.select(0,0,true);notice('Opponent found! Connecting…');connect();
     received=setInterval(()=>{if(run&&latest&&!run.final&&at&&performance.now()-at>5000&&socket?.readyState===1){at=performance.now();socket.close()}},2000);
     return
    }
    await new Promise(r=>setTimeout(r,3000))
   }
   if(id===session){stop();open();notice('No players found yet. Try again or race friends / computer.')}
  }catch(e){if(id===session){stop();open();notice('Could not find a match. Please try again.')}}
 }
 function apply(dt){
  if(!latest||!run)return;
  const age=Math.min(.10,(performance.now()-at)/1000);
  const k=1-Math.exp(-Math.max(0,dt)*32);
  for(const q of run.field){
   const snap=latest.cars[q.slot],v=snap.v;
   const oldX=q.x,oldS=q.s,oldYaw=q.yaw,oldAir=q.air;
   fields.forEach((key,i)=>q[key]=v[i]??0);
   q.railTime=latest.time+age;
   q.finish=snap.finish;q.roll=snap.roll;q.dnf=snap.dnf;
   // Only visual interpolation lives here. Times, positions and collisions
   // always use the server snapshot, even when the connection stalls.
   if(run.track===RINGS){
    run.course.snapshot(q,snap,latest.time);
    const gap=q.s+q.speed*age-oldS;
    if(!q.dnf&&!q.offline&&!q.incident&&q.done==null&&q.deck==null&&Math.abs(gap)<5&&k<1){
     q.s=oldS+gap*k;q.x=oldX+(q.x+q.side*age-oldX)*k
    }
   }else if(!snap.dnf&&!snap.finish){
    const gap=separation(oldS,q.s+q.speed*age);
    if(Math.abs(gap)<5&&k<1){
     if(q.air>0&&oldAir>0)q.air=Math.max(0,oldAir+(q.air+q.vy*age-oldAir)*k);
     q.s=station(oldS+gap*k);q.x=oldX+(q.x+q.side*age-oldX)*k;q.yaw=oldYaw+(q.yaw-oldYaw)*k
    }
   }
  }
  const mine=latest.cars[me];
  run.place=mine.pos;run.laps=mine.laps;run.lastSplit=mine.laps.reduce((s,x)=>s+x,0);
  run.elapsed=mine.finish??latest.time;run.done=mine.finish!=null;
  if(mine.dnf&&!run.retired){run.retired=true;queueMicrotask(()=>{if(run?.retired)fail('You disconnected from this race.')})}
 }
 let lastSteer,lastGas,lastBrake;
 let lastReverse,lastAuto;
 function step(dt,steer,gas,brake,reverse=false,auto=false){
  const now=performance.now(),value=Math.round(steer*1000)/1000;
  // Repeat held inputs well before the server's 850 ms timeout. A change
  // is sent at the next 50 ms opportunity, including the release of a pedal.
  if(now-sent>=48&&(value!==lastSteer||gas!==lastGas||brake!==lastBrake||reverse!==lastReverse||auto!==lastAuto||now-sent>=320)){
   send({t:'input',steer:value,gas,brake,reverse,auto});lastReverse=reverse;lastAuto=auto;sent=now;
   lastSteer=value;lastGas=gas;lastBrake=brake;
  }
  apply(dt);
  const e=events;events={};return e;
 }
 async function results(key){
  panel('archive');show('socialTrack','Friends');$('archive').replaceChildren();notice('Loading results…');
  const id=session;
  try{
   let data;
   if(key!=='local')try{data=await post('scores',key)}catch{}
   if(!data?.ok&&key===read('result')&&read('recent'))data={ok:true,race:JSON.parse(read('recent'))};
   if(session!==id)return;
   if(!data?.ok)throw Error();
   const game=data.race;
   show('socialTrack',eventTitle(game)+' · '+new Date(game.at).toLocaleDateString('en-GB'));
   game.rows.forEach(({name,laps},i)=>{
    const line=document.createElement('div');line.className='scoreLine';
    const rank=document.createElement('b'),splits=document.createElement('small'),total=document.createElement('span');
    rank.textContent=(i+1)+'  '+name;splits.textContent=laps.map(timeString).join('  /  ');
    total.textContent=laps.length===(game.count||3)?timeString(laps.reduce((a,b)=>a+b,0)):'DNF';
    line.append(rank,splits,total);$('archive').append(line);
   });notice('Lap times and total race time');
  }catch{if(session===id)notice('Results unavailable. The link may have expired.')}
 }
 $('friends').hidden=!enabled;$('friends').onclick=open;
 $('tag').oninput=e=>e.target.value=nick(e.target.value);
 $('joinCode').oninput=e=>e.target.value=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);
 $('hostRace').onclick=()=>join(true);$('joinRace').onclick=()=>join(false);
 $('findMatch').onclick=findMatch;$('cancelMatch').onclick=()=>{stop();open();notice('Search cancelled.')};
 $('lastRace').onclick=()=>results(read('result'));
 $('readyBtn').onclick=()=>send(room.host===me?{t:'start'}:{t:'ready',value:!room.seats[me].ready});
 $('copyRoom').onclick=()=>copy(url('race='+code),$('copyRoom'),'Copy invite');
 $('backOnline').onclick=()=>{stop();api.exit()};
 function invite(){
  if(!enabled)return;
  const match=location.hash.slice(1);
  if(match==='team'){open();return}
  if(match.startsWith('race=')&&validCode(match.slice(5))){code=match.slice(5);open();notice('Choose your racing tag and tap Join race.')}
  if(/^result=[a-f0-9]{32}$/.test(match))results(match.slice(7));
 }
 return {invite,stop,open,step,apply,
  standings:()=>run?.displayId&&latest?{race:run.displayId,slot:me,at:latest.time,order:latest.cars.map(c=>c.pos)}:null,
  get rolling(){return !!latest},
  share:r=>copy(r.key?url('result='+r.key):resultText(r.final),$('compare'),'Copy results')};
}
