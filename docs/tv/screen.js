import {link,newKey,peer,read,save} from './link.js?v=5';
let cityLoading=false;
window.prepareCity=()=>{
 if(cityLoading)return;
 cityLoading=true;
 import('./city.js?v=1').then(module=>window.cityView=module.draw).catch(e=>console.warn('Light view selected',e));
};
const $=id=>document.getElementById(id);
const bar=$('bar'),grid=$('grid'),picker=$('picker'),prompt=$('prompt');
const accents=['#ffda40','#7dedff','#ff957c','#82ffc5','#e3aeff','#ffaacf','#b7f27a','#92aaff','#ffbd7a','#7afadb'];
const members=new Map(),session=read('viewer')||{};
let channel,selection=session.selection??null,stacked=!!session.stacked,fit=!!session.fit;
let focused=null,request,layout='',active=[],pending=[],quietTimer,toastTimer,online=false,stopped=false;
function persist(){save('viewer',{key:session.key,code:session.code,selection,stacked,fit})}
function formatted(){return session.code.slice(0,3)+' '+session.code.slice(3)}
function toast(text){
 clearTimeout(toastTimer);$('feedback').hidden=false;$('feedback').textContent=text;
 toastTimer=setTimeout(()=>$('feedback').hidden=true,3600);
}
function wake(){
 document.body.classList.remove('quiet');
 clearTimeout(quietTimer);
 if(active.length&&!request&&picker.hidden)quietTimer=setTimeout(()=>{
  if(!active.length||request||!picker.hidden)return;
  if(bar.contains(document.activeElement))document.activeElement.blur();
  document.body.classList.add('quiet');
 },3200);
}
function ask(text,yes,no,callback){
 request=callback;prompt.hidden=false;$('question').textContent=text;
 $('yes').textContent=yes;$('no').textContent=no;
 wake();$('yes').focus();
}
function dismiss(){
 request=null;prompt.hidden=true;wake();
}
function answer(ok){
 const fn=request;dismiss();fn?.(ok);
}
$('yes').onclick=()=>answer(true);$('no').onclick=()=>answer(false);
function approvals(){
 if(request||!pending.length)return;
 const p=pending[0];
 ask('Allow '+p.name+' on this TV?','Allow','Decline',ok=>{
  channel.send({t:ok?'allow':'remove',id:p.id});
 });
}
function stopMedia(p){
 p.peer?.close();p.peer=null;p.video.srcObject=null;p.video.hidden=true;p.img.hidden=true;
 if(p.url)URL.revokeObjectURL(p.url);
 p.loading=p.latest=null;p.feed='';p.url='';p.img.removeAttribute('src');p.mode='off';p.hasPicture=false;p.lastHeight=0;p.g=null;
}
function view(p,mode,small=false,solo=false){
 if(p.mode===mode&&p.small===small&&p.solo===solo&&p.hdRequest===p.hd)return;
 stopMedia(p);
 p.videoFrames=0;p.prevFrames=0;p.loadMs=p.peerMs=0;
 p.mode=mode;p.small=small;p.solo=solo;p.hdRequest=p.hd;p.fps=0;p.count=0;p.since=Date.now();p.started=Date.now();p.frames=-1;p.lastFrame=0;
 if(mode==='direct'&&p.local){p.directStatus='Direct connection pending';p.directAt=0;}
 channel.send({t:'watch',id:p.id,mode,small,solo,fast:solo&&mode==='lite',hd:solo&&p.hd});
}
function lite(p,reason){
 if(p.local){p.directStatus=reason||'Peer connection failed · relay';p.peerFailed=true;view(p,'off');return}
 if(p.mode==='direct')view(p,'lite',p.small,p.solo);
}
// Reparenting a tile can interrupt a pending play(), particularly in
// Chromium. Retry after the grid settles instead of abandoning a healthy peer.
function play(p){
 const v=p.video,g=p.g;
 if(!v.isConnected||!v.srcObject)return;
 v.play().catch(err=>{
  if(p.g===g&&err.name!=='AbortError')lite(p);
 });
}
function receiveSignal(p,m){
 if(!p||p.mode!=='direct')return;
 if(m.value?.lite)return lite(p);
 if(!p.peer){
  p.g=m.g;
  const g=m.g;
  try{
   p.peer=peer(value=>{if(p.g===g)channel.send({t:'signal',id:p.id,g,value})},()=>{if(p.g===g)lite(p)});
   p.peer.pc.ondatachannel=e=>{
    const dc=e.channel;
    if(dc.label!=='race-view'||!p.local){dc.close();return}
    let probe=0;
    p.peerMs=0;
    dc.onmessage=evt=>{
     if(p.g!==g||!p.local||typeof evt.data!=='string'||evt.data.length>1400)return;
     if(evt.data==='pong'){
      if(probe)p.peerMs=performance.now()-probe;
      return;
     }
     const now=performance.now();
     if(p.state.bench&&now-probe>2000&&dc.readyState==='open'){probe=now;dc.send('ping')}
     try{roadView.ingest(p,JSON.parse(evt.data),true);p.directStatus='Direct peer active';p.directAt=Date.now()}catch{}
    };
   };
   p.peer.pc.ontrack=e=>{
    if(p.local)return;
    if(p.g!==g||e.track.kind!=='video')return;
    const v=p.video;
    try{if('jitterBufferTarget' in e.receiver)e.receiver.jitterBufferTarget=0}catch{}
    v.srcObject=new MediaStream([e.track]);v.muted=true;v.hidden=false;
    play(p);
   };
  }catch{return lite(p)}
 }
 if(p.g===m.g)p.peer.accept(m.value);
}
function image(data){
 if(data.byteLength<36||data.byteLength>196645)return;
 const p=members.get(new TextDecoder().decode(data.slice(0,32)));
 if(!p||p.mode!=='lite')return;
 const bytes=new Uint8Array(data,32);
 const fast=bytes[0]===0||bytes[0]===1;
 if(fast&&(!p.solo||bytes.length<9||bytes[0]===1&&!p.hdRequest))return;
 const frame={data:data.slice(fast?37:32),seq:fast?new DataView(data).getUint32(33):0,hd:bytes[0]===1};
 if(p.loading)p.latest=frame;else decode(p,frame);
}
function decode(p,frame){
 p.loading=frame;p.loadingAt=performance.now();
 p.img.src=p.url=URL.createObjectURL(new Blob([frame.data],{type:'image/jpeg'}));
}
function loaded(p,ok){
 const f=p.loading;
 if(!f)return;
 URL.revokeObjectURL(p.url);p.url='';p.loading=null;
 if(ok&&p.mode==='lite'){
  p.receipts=(p.receipts||0)+1;p.loadMs=performance.now()-p.loadingAt;
  p.hasPicture=true;p.lastHeight=p.img.naturalHeight;p.img.hidden=false;p.lastFrame=Date.now();p.feed=f.hd?'HD':f.seq?'Fast':'Lite';
  p.count++;
  if(p.lastFrame-p.since>=1000){p.fps=Math.round(p.count*1000/(p.lastFrame-p.since));p.since=p.lastFrame;p.count=0}
  if(f.seq)channel.send({t:'shown',id:p.id,seq:f.seq});
 }
 if(p.latest){const next=p.latest;p.latest=null;decode(p,next)}
}
function create(data){
 const el=$('tile').content.firstElementChild.cloneNode(true);
 const get=q=>el.querySelector(q);
 const p={...data,el,mode:'off',video:get('video'),img:get('img'),status:get('.centre'),place:get('.name b'),
  timing:get('.timing'),speed:get('.speed'),track:get('.track'),progress:get('.progress'),state:{phase:'home'}};
 get('.name strong').textContent=p.name;el.setAttribute('aria-label','Focus '+p.name);
 p.img.onload=()=>loaded(p,true);p.img.onerror=()=>loaded(p,false);
 p.video.onplaying=()=>{if(p.mode==='direct'){p.hasPicture=true;p.lastFrame=Date.now()}};
 el.onclick=()=>{
  if(!focused&&active.length===1)return wake();
  focused=focused?null:p.id;refresh();wake();
 };
 return p;
}
function chosen(){return [...members.values()].filter(p=>selection===null||selection.includes(p.id))}
// The video feeds arrive independently. For all drivers in a given race,
// use a single server tick so two tiles never both claim the lead.
function places(){
 const boards=new Map();
 for(const p of active){
  const b=p.state.standings;
  if(!b||typeof b.race!=='string'||!Array.isArray(b.order)||b.order.length>10)continue;
  if(!boards.has(b.race)||b.at>boards.get(b.race).at)boards.set(b.race,b);
 }
 for(const p of active){
  const s=p.state,b=s.standings,place=boards.get(b?.race)?.order[b.slot]??s.place;
  p.place.textContent=place>0?'P'+place+(active.length<=4?' / '+s.total:''):'';
 }
}
function paint(p){
 const s=p.state,now=Date.now(),v=p.video;
 if(!p.local&&p.mode==='direct'&&p.hasPicture){
  if(s.bench&&p.peer&&now-(p.lastStats||0)>1000){
   p.lastStats=now;
   p.peer.pc.getStats().then(report=>report.forEach(x=>{
    if(x.type==='candidate-pair'&&x.nominated&&x.state==='succeeded')p.peerMs=1000*x.currentRoundTripTime;
    if(x.type==='inbound-rtp'&&x.framesDecoded)p.loadMs=1000*x.totalDecodeTime/x.framesDecoded;
   })).catch(()=>{});
  }
  const n=v.getVideoPlaybackQuality?.().totalVideoFrames??v.currentTime;
  p.videoFrames=v.getVideoPlaybackQuality?Math.max(0,n-v.getVideoPlaybackQuality().droppedVideoFrames):0;
  if(p.frames!==n){p.frames=n;p.lastFrame=now}
  if(now-p.since>=1000&&v.getVideoPlaybackQuality){
   p.fps=Math.round((n-p.count)*1000/(now-p.since));p.count=n;p.since=now;
  }
 }
 if(p.local&&s.phase==='drive'&&p.mode==='direct'&&now-Math.max(p.started,p.driving||0,p.directAt||0)>8000)lite(p,'Direct connection timed out · relay');
 if(!p.local&&s.phase==='drive'&&p.mode==='direct'&&now-Math.max(p.started,p.driving||0,p.lastFrame||0)>6500)lite(p);
 const flag=s.phase==='finish'||s.phase==='coast',count=s.phase==='ready'?s.count:0;
 const stalled=s.phase==='drive'&&now-(p.lastFrame||p.started)>3300;
 const waiting=!p.local&&(!p.hasPicture||stalled);

 p.timing.textContent=flag?s.time:s.unit+' '+s.lap+(active.length===1?'  ·  '+s.time:'');
 p.speed.textContent=flag?'FINISH':s.mph+' mph';
 const height=p.mode==='lite'?p.lastHeight:v.videoHeight;
 const feed=p.mode==='lite'?p.feed:'Direct';
 if(p.local)p.track.textContent=roadView.label(p);
 else p.track.textContent=(active.length===1&&height?feed+' · '+height+'p'+(p.fps?' · '+p.fps+' fps':'')+' · ':p.mode==='lite'?'Lite · ':'')+s.track+TVmeters.media(p,feed,height);
 p.progress.style.width=(s.progress||0)*100+'%';
 p.status.classList.toggle('count',!!count);
 p.status.classList.toggle('cue',!!s.cue&&!waiting&&!flag&&s.phase==='drive');
 p.status.textContent=now-p.seen>5000?'Signal lost':s.phase==='pause'?(s.kind==='Friends'?'Autopilot':'Paused'):
  count|| (s.phase==='finish'?'Finished  ·  '+s.time:waiting?(stalled?'Waiting for picture…':'Connecting…'):s.cue||'');
}
function refresh(){
 let list=chosen();
 if(focused&&!list.some(p=>p.id===focused&&p.state.phase!=='home'))focused=null;
 const watch=focused?list.filter(p=>p.id===focused):list;
 const small=watch.length>4;
 active=watch.filter(p=>p.state.phase!=='home');
 const n=active.length;
 for(const p of members.values()){
  if(!watch.includes(p)&&p.mode!=='off')view(p,'off');
  else if(p.mode==='lite'&&p.solo&&n===1&&active[0]!==p)view(p,'lite',small,false);
 }
 for(const p of watch){
  if(p.local){
   if(window.RTCPeerConnection&&!p.peerFailed)view(p,'direct',false,false);
   else view(p,'off');
   continue;
  }
  const mode=p.mode==='off'?(window.RTCPeerConnection?'direct':'lite'):p.mode;
  const solo=mode==='direct'?!!p.hd&&watch.length===1:n===1&&active[0]===p;
  view(p,mode,small,solo);
 }
 const key=active.map(p=>p.id+p.connection).join()+':'+stacked+':'+fit;
 if(key!==layout){
  layout=key;grid.replaceChildren();
  const widths=([[0],[1],stacked?[1,1]:[2],[2,1],[2,2],[3,2],[3,3],[3,2,2],[3,3,2],[3,3,3],[4,3,3]])[n];
  let i=0;
  for(const size of widths){
   const row=document.createElement('div');row.className='row';
   for(let j=0;j<size;j++)row.append(active[i++].el);
   grid.append(row);
  }
  grid.classList.toggle('stacked',n===2&&stacked);
  grid.classList.toggle('fit',fit);grid.dataset.size=Math.max(...widths);
  grid.hidden=!n;active.forEach(play);$('lobby').hidden=!!n;document.body.classList.toggle('playing',!!n);
  $('split').hidden=n!==2;$('split').textContent=stacked?'Side by side':'Stack views';
  $('fit').hidden=!n||n===2&&stacked;$('fit').textContent=fit?'Fill picture':'Fit picture';
  wake();
 }
 $('choose').hidden=!members.size;$('choose').textContent='Drivers  '+watch.length+'/'+members.size;
 $('event').textContent=focused?'Select the picture to return':n?'TV  '+formatted():'';
 if(online){
  $('headline').textContent='TV code';$('code').textContent=formatted();
  $('instructions').textContent=!members.size?'Open Ned’s Car on your phone or tablet. Tap the TV icon and enter this code.':
   !list.length?'Choose Drivers to select a view.':'Start a race on your device. Other drivers can still join with this code.';
 }
 places();for(const p of active)paint(p);
}
function roster(list){
 pending=list.filter(p=>!p.ok);
 if(request&&$('yes').textContent==='Allow')dismiss();
 for(const [id,p] of members){
  if(!list.some(a=>a.id===id&&a.ok&&a.connection===p.connection)){
   roadView.stop(p);TVmeters.lost(p);stopMedia(p);members.delete(id);
  }
 }
 for(const a of list)if(a.ok){
  if(!members.has(a.id))members.set(a.id,create(a));
  else members.get(a.id).hd=a.hd;
 }
 $('chips').replaceChildren();
 let i=0;
 for(const p of members.values()){
  p.el.style.setProperty('--accent',accents[i++]);
  const chip=document.createElement('span');chip.textContent=p.name;$('chips').append(chip);
 }
 refresh();if(!picker.hidden)options();approvals();
}
function receive(m){
 if(m instanceof ArrayBuffer)return image(m);
 if(m.t==='pong')return TVmeters.pong();
 if(m.t==='open'){online=true;persist();refresh();return}
 if(m.t==='roster')return roster(m.list);
 const p=members.get(m.id);
 if(m.t==='signal')return receiveSignal(p,m);
 if(!p||m.t!=='state'||!m.value||!['home','ready','drive','pause','coast','finish'].includes(m.value.phase))return;
 const prev=p.state.phase;
 p.state=m.value;p.seen=Date.now();
 if(m.value.bench)TVmeters.check(()=>channel.ping());
 const wasLocal=!!p.local;
 roadView.state(p,m.value.cam);
 if(wasLocal!==!!p.local){
  if(wasLocal){TVmeters.sample(p,'',0,0,0);TVmeters.lost(p);}
  p.peerFailed=false;
  if(p.mode!=='off')view(p,'off');
 }
 if(prev!=='drive'&&p.state.phase==='drive')p.driving=p.seen;
 if(prev!==p.state.phase||wasLocal!==!!p.local)refresh();
 else if(active.includes(p)){places();paint(p)}
}
function options(){
 const prior=document.activeElement?.dataset?.id;
 $('roster').replaceChildren();
 for(const p of members.values()){
  const row=document.createElement('div');row.className='person';
  const btn=document.createElement('button'),kick=document.createElement('button');
  btn.textContent=p.name;btn.dataset.id=p.id;btn.setAttribute('aria-pressed',chosen().includes(p));
  btn.onclick=()=>{
   const ids=new Set(chosen().map(x=>x.id));
   if(ids.has(p.id))ids.delete(p.id);else ids.add(p.id);
   select([...ids]);
  };
  kick.textContent='Remove';kick.setAttribute('aria-label','Remove '+p.name);
  kick.onclick=()=>ask('Disconnect '+p.name+'?','Remove','Cancel',ok=>{
   if(ok)channel.send({t:'remove',id:p.id});else kick.focus();approvals();
  });
  row.append(btn,kick);$('roster').append(row);
  if(prior===p.id)btn.focus();
 }
 $('all').setAttribute('aria-pressed',selection===null);
 $('four').disabled=members.size<=4;
 $('pairMore').textContent='TV code   '+formatted();
}
function select(ids){selection=ids;focused=null;persist();refresh();options()}
function closePicker(){picker.hidden=true;wake();if(!$('choose').hidden)$('choose').focus()}
$('choose').onclick=()=>{
 if(focused){focused=null;refresh()}
 picker.hidden=false;options();wake();$('done').focus();
};
$('done').onclick=closePicker;
$('all').onclick=()=>select(null);
$('four').onclick=()=>select([...members.keys()].slice(0,4));
$('clear').onclick=()=>select([]);
$('split').onclick=()=>{stacked=!stacked;persist();refresh()};
$('fit').onclick=()=>{fit=!fit;persist();refresh()};
$('full').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{toast('Use the full screen option in your browser.')}
};
document.onfullscreenchange=()=>$('full').textContent=document.fullscreenElement?'Exit full screen':'Full screen';
function reset(text){
 stopped=true;online=false;channel?.stop({t:'end'});dismiss();picker.hidden=true;roster([]);
 save('viewer',null);$('headline').textContent=text;$('code').textContent='';
 $('instructions').textContent='Open a new TV session to pair your devices.';
 $('retry').hidden=false;$('retry').textContent='New TV session';$('end').hidden=true;$('retry').focus();
}
$('end').onclick=()=>ask('Disconnect all drivers?','End session','Cancel',ok=>{
 if(ok)reset('Session ended');else approvals();
});
$('retry').onclick=()=>location.reload();
function start(fresh=false){
 if(fresh||!session.code){
  session.code=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);
  session.key=newKey();selection=null;
 }
 channel=link(session.code,()=>({t:'open',key:session.key}),receive,(fatal,e)=>{
  if(stopped)return;
  online=false;roster([]);
  if(e.code===4002)return start(true);
  if(fatal)return reset(e.reason||'TV unavailable');
  $('code').textContent='··· ···';$('instructions').textContent='Reconnecting to the race server…';
 });
}
window.addEventListener('pointermove',wake);
window.addEventListener('pointerdown',wake);
window.addEventListener('keydown',e=>{
 const key=e.key,asleep=document.body.classList.contains('quiet');wake();
 if(key==='Escape'||key==='Backspace'||e.keyCode===10009){
  if(request)answer(false);else if(!picker.hidden)closePicker();
  else if(focused){focused=null;refresh()}else return;
  e.preventDefault();return;
 }
 if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter',' '].includes(key))return;
 const scope=request?prompt:!picker.hidden?picker:document;
 const buttons=[...scope.querySelectorAll('button:not(:disabled),a')].filter(el=>el.getClientRects().length);
 const current=document.activeElement;
 if(asleep||!buttons.includes(current)){
  e.preventDefault();buttons[0]?.focus();return;
 }
 if(key==='Enter'||key===' ')return;
 e.preventDefault();
 const horizontal=key==='ArrowRight'||key==='ArrowLeft';
 const sign=key==='ArrowRight'||key==='ArrowDown'?1:-1;
 const box=current.getBoundingClientRect();
 let best,score=Infinity;
 for(const b of buttons){
  const r=b.getBoundingClientRect(),dx=r.x+r.width/2-box.x-box.width/2,dy=r.y+r.height/2-box.y-box.height/2;
  const distance=(horizontal?dx:dy)*sign,cross=Math.abs(horizontal?dy:dx);
  if(distance>2&&distance+cross*3<score){score=distance+cross*3;best=b}
 }
 best?.focus();
});
setInterval(()=>active.forEach(paint),1000);
start();
