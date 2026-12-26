/* Keep this file ES5 and free of modern-only DOM APIs. The existing race
 * service carries the same approved, silent JPEG feeds as modern Lite mode. */
(function () {
 'use strict';
 var $ = function(id){return document.getElementById(id);};
 var bar=$('bar'),grid=$('grid'),picker=$('picker'),dialog=$('prompt');
 var storageKey='kart.tv.viewer',session={},members=[],pending=[],active=[],request=null;
 var selected=null,focused=null,stacked=false,fit=false,layout='',ws=null,online=false,stopped=false;
 var connectTimer,heartbeat,quietTimer,toastTimer,attempt=0,last=0;
 var preferFast=true;
 var accents=['#ffda40','#7dedff','#ff957c','#82ffc5','#e3aeff','#ffaacf','#b7f27a','#92aaff','#ffbd7a','#7afadb'];
 var local=location.hostname==='localhost'||location.hostname==='127.0.0.1';
 var base=local?'ws://127.0.0.1:8877':'wss://neds-car-racing.tim-sayer.workers.dev';
 document.body.setAttribute('data-tv-mode','legacy');
 try{session=JSON.parse(sessionStorage.getItem(storageKey))||{};}catch(e){}
 if(!/^\d{6}$/.test(session.code)||!/^[a-f0-9]{32}$/.test(session.key))session={};
 preferFast=session.fast!==false;
 selected=Array.isArray(session.selection)?session.selection:null;
 stacked=!!session.stacked;fit=!!session.fit;
 function persist(){
  try{sessionStorage.setItem(storageKey,JSON.stringify({key:session.key,code:session.code,selection:selected,stacked:stacked,fit:fit,fast:preferFast}));}catch(e){}
 }
 function forget(){try{sessionStorage.removeItem(storageKey);}catch(e){}}
 function formatted(){return session.code?session.code.slice(0,3)+' '+session.code.slice(3):'';}
 function setText(id,text){$(id).textContent=text;}
 function toggle(el,cls,yes){if(yes)el.classList.add(cls);else el.classList.remove(cls);}
 function empty(el){while(el.firstChild)el.removeChild(el.firstChild);}
 function hide(el,yes){if(yes)el.setAttribute('hidden','');else el.removeAttribute('hidden');}
 function hidden(el){return el.hasAttribute('hidden');}
 function array(list){return Array.prototype.slice.call(list);}
 function find(id){for(var i=0;i<members.length;i++)if(members[i].id===id)return members[i];return null;}
 function chosen(){return members.filter(function(p){return selected===null||selected.indexOf(p.id)!==-1;});}
 function send(msg){
  if(!ws||ws.readyState!==1||ws.bufferedAmount>90000)return false;
  try{ws.send(JSON.stringify(msg));return true;}catch(e){return false;}
 }
 function toast(message){
  clearTimeout(toastTimer);setText('feedback',message);hide($('feedback'),false);
  toastTimer=setTimeout(function(){hide($('feedback'),true);},4200);
 }
 function wake(){
  toggle(document.body,'quiet',false);clearTimeout(quietTimer);
  if(active.length&&!request&&hidden(picker))quietTimer=setTimeout(function(){
   if(!active.length||request||!hidden(picker))return;
   if(bar.contains(document.activeElement))document.activeElement.blur();
   toggle(document.body,'quiet',true);
  },5000);
 }
 function ask(message,yes,no,callback){
  request=callback;setText('question',message);setText('yes',yes);setText('no',no);
  hide(dialog,false);wake();$('yes').focus();
 }
 function dismiss(){request=null;hide(dialog,true);wake();}
 function answer(ok){var callback=request;dismiss();if(callback)callback(ok);}
 function approvals(){
  if(request||!pending.length||!online)return;
  var p=pending[0];
  ask('Allow '+p.name+' on this TV?','Allow','Decline',function(ok){
   if(!send({t:ok?'allow':'remove',id:p.id}))toast('Connection interrupted. Please try again.');
  });
 }
 function release(p){
  if(p.url){window.URL.revokeObjectURL(p.url);p.url=null;}
 }
 function pictureOff(p){
  release(p);p.pending=p.decoding=null;p.frames=0;p.fps=0;p.isFast=false;p.isHD=false;p.height=0;p.raceFrames=0;p.mean=0;p.since=Date.now();
  p.img.removeAttribute('src');hide(p.img,true);p.picture=false;p.lastFrame=0;
 }
 function watch(p,on,small,fast){
  var hd=!!(fast&&p.wantsHD);
  if(p.mode===on&&(!on||p.small===small&&p.fast===fast&&p.hd===hd))return;
  pictureOff(p);p.mode=on;p.small=small;p.fast=fast;p.hd=hd;p.started=Date.now();
  send({t:'watch',id:p.id,mode:on?'lite':'off',small:small,fast:fast,hd:hd});
 }
 function make(a){
  var el=document.createElement('button');el.className='tile';
  el.innerHTML='<img hidden alt=""><span class="name"><b></b><strong></strong></span><span class="timing"></span><span class="centre"></span><span class="footer"><span class="track"></span><span class="speed"></span></span><span class="progress"></span>';
  var p={id:a.id,name:a.name,connection:a.connection,el:el,mode:false,state:{phase:'home'},picture:false,lastFrame:0,started:Date.now(),seen:Date.now(),
   img:el.querySelector('img'),place:el.querySelector('.name b'),timing:el.querySelector('.timing'),status:el.querySelector('.centre'),track:el.querySelector('.track'),speed:el.querySelector('.speed'),progress:el.querySelector('.progress')};
  el.querySelector('.name strong').textContent=a.name;el.setAttribute('aria-label','Focus '+a.name);
  p.img.onload=function(){complete(p,true);};
  p.img.onerror=function(){complete(p,false);};
  el.onclick=function(){if(active.length>1||focused){focused=focused?null:p.id;refresh();}wake();};
  return p;
 }
 // Decode at most one JPEG at a time. Slow sets skip straight to the
 // newest pending frame. Keep the data URI path for older webOS builds.
 function decode(p,frame){
  var bytes=frame.bytes,raw='',i;
  p.decoding=frame;p.loadingAt=performance.now();
  if(!p.dataOnly&&window.URL&&window.URL.createObjectURL&&window.Blob){
   try{
    p.url=window.URL.createObjectURL(new Blob([bytes],{type:'image/jpeg'}));
    p.img.src=p.url;return;
   }catch(e){release(p);p.dataOnly=true;}
  }
  for(i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode.apply(null,bytes.subarray(i,i+8192));
  p.img.src='data:image/jpeg;base64,'+window.btoa(raw);
 }
 function complete(p,ok){
  var frame=p.decoding,now=Date.now(),next=p.pending;
  if(!frame)return;
  if(!ok&&p.url){release(p);p.dataOnly=true;decode(p,frame);return;}
  release(p);p.decoding=p.pending=null;
  if(ok&&p.mode){
   p.receipts=(p.receipts||0)+1;p.loadMs=performance.now()-p.loadingAt;
   p.picture=true;p.isFast=!!frame.seq;p.isHD=frame.hd;p.height=p.img.naturalHeight;
   if(p.state.phase==='drive'){
    if(!p.raceFrames)p.driveStart=now;
    p.raceFrames++;
    if(now-p.driveStart>=1000)p.mean=Math.round((p.raceFrames-1)*1000/(now-p.driveStart));
   }
   p.lastFrame=now;hide(p.img,false);
   if(!p.frames&&now-p.since>1500)p.since=now;
   p.frames++;
   if(now-p.since>=1000){p.fps=Math.round(p.frames*1000/(now-p.since));p.since=now;p.frames=0;}
   if(frame.seq)send({t:'shown',id:p.id,seq:frame.seq});
  }
  if(next&&p.mode)decode(p,next);
 }
 function image(data){
  if(!(data instanceof ArrayBuffer)||data.byteLength<36||data.byteLength>196645)return;
  var head=new Uint8Array(data,0,32),id='',i,bytes,p,seq=0,frame,hd=false;
  for(i=0;i<32;i++)id+=String.fromCharCode(head[i]);
  p=find(id);if(!p||!p.mode||p.state.phase==='home')return;
  bytes=new Uint8Array(data,32);
  if((bytes[0]===0||bytes[0]===1)&&bytes.length>=9){
   hd=bytes[0]===1;if(hd&&!p.hd)return;
   if(!p.fast)return;
   seq=new DataView(data).getUint32(33);bytes=bytes.subarray(5);
  }
  if(bytes[0]!==255||bytes[1]!==216||bytes.length>(hd?196608:49152))return;
  frame={bytes:bytes,seq:seq,hd:hd};
  if(p.decoding)p.pending=frame;else decode(p,frame);
 }
 function places(){
  var boards=Object.create(null),i,p,b,s,place;
  for(i=0;i<active.length;i++){
   b=active[i].state.standings;
   if(b&&typeof b.race==='string'&&Array.isArray(b.order)&&b.order.length<=10){
    if(!Object.prototype.hasOwnProperty.call(boards,b.race)||b.at>boards[b.race].at)boards[b.race]=b;
   }
  }
  for(i=0;i<active.length;i++){
   p=active[i];s=p.state;b=s.standings;place=s.place;
   if(b&&Object.prototype.hasOwnProperty.call(boards,b.race)&&boards[b.race].order[b.slot]!=null)place=boards[b.race].order[b.slot];
   p.place.textContent=place>0?'P'+place+(active.length<=4&&s.total?' / '+s.total:''):'';
  }
 }
 function paint(p){
  var s=p.state,now=Date.now(),flag=s.phase==='finish'||s.phase==='coast',count=s.phase==='ready'?s.count:0;
  var stalled=s.phase==='drive'&&now-(p.lastFrame||p.started)>3600,waiting=!p.picture||stalled;
  p.timing.textContent=flag?(s.time||''):(s.unit||'LAP')+' '+(s.lap||'')+(active.length===1&&s.time?'  ·  '+s.time:'');
  p.speed.textContent=flag?'FINISH':(s.mph||0)+' mph';
  var label=p.isHD?(p.height>=720?'HD':'Adaptive'):p.isFast?'Fast':p.picture?'Lite':'Connecting';
  if(active.length===1&&p.picture){
   if(p.height)label+=' · '+p.height+'p';
   if(flag&&p.mean)label+=' · '+p.mean+' fps avg';
   else if(s.phase==='drive'&&p.fps&&!stalled)label+=' · '+p.fps+' fps';
   if(p.isFast&&s.tvRoundTrip>0&&s.phase==='drive')label+=' · '+Math.round(s.tvRoundTrip)+' ms RTT';
   if(p.fast&&!p.isFast&&now-p.started>1800)label+=' · Reload phone game';
  }
  if(p.local){
   waiting=false;p.track.textContent=roadView.label(p);
  }else p.track.textContent=label+TVmeters.media(p,label.split(' · ')[0],p.height)+' · '+(s.track||'');
  p.progress.style.width=Math.max(0,Math.min(100,(Number(s.progress)||0)*100))+'%';
  toggle(p.status,'count',!!count);toggle(p.status,'cue',!!s.cue&&!waiting&&!flag&&s.phase==='drive');
  p.status.textContent=now-p.seen>5000?'Signal lost':s.phase==='pause'?(s.kind==='Friends'?'Autopilot':'Paused'):
   count||(s.phase==='finish'?'Finished · '+(s.time||''):waiting?(stalled?'Waiting for picture…':'Connecting…'):(s.cue||''));
 }
 function refresh(){
  var list=chosen(),i,j,n,widths,key,row,p,idx=0,watchList;
  if(focused&&!list.some(function(p){return p.id===focused&&p.state.phase!=='home';}))focused=null;
  watchList=focused?list.filter(function(p){return p.id===focused;}):list;
  active=watchList.filter(function(p){return p.state.phase!=='home';});n=active.length;
  // Release an old fast slot before giving it to another driver.
  for(i=0;i<members.length;i++){
   p=members[i];
   if(p.local){watch(p,false,false,false);continue;}
   if(!(preferFast&&n===1&&p===active[0]))watch(p,watchList.indexOf(p)!==-1,watchList.length>4,false);
  }
  if(preferFast&&n===1&&!active[0].local)watch(active[0],true,false,true);
  hide($('fast'),n!==1||!!active[0].local);setText('fast',preferFast?'Use Lite':n===1&&active[0].wantsHD?'Use HD':'Use Fast');
  key=active.map(function(p){return p.id+p.connection;}).join()+':'+stacked+':'+fit;
  if(key!==layout){
   layout=key;empty(grid);
   widths=[[0],[1],stacked?[1,1]:[2],[2,1],[2,2],[3,2],[3,3],[3,2,2],[3,3,2],[3,3,3],[4,3,3]][n]||[0];
   for(i=0;i<widths.length;i++){
    row=document.createElement('div');row.className='row';row.style.top=(100*i/widths.length)+'%';row.style.height=(100/widths.length)+'%';
    for(j=0;j<widths[i];j++){p=active[idx++];p.el.style.left=(100*j/widths[i])+'%';p.el.style.width=(100/widths[i])+'%';row.appendChild(p.el);}
    grid.appendChild(row);
   }
   toggle(grid,'stacked',n===2&&stacked);toggle(grid,'fit',fit);
   grid.setAttribute('data-size',Math.max.apply(null,widths));
   hide(grid,!n);hide($('lobby'),!!n);toggle(document.body,'playing',!!n);
   hide($('split'),n!==2);setText('split',stacked?'Side by side':'Stack views');
   hide($('fit'),!n||n===2&&stacked);setText('fit',fit?'Fill picture':'Fit picture');wake();
  }
  hide($('choose'),!members.length);setText('choose','Drivers '+watchList.length+'/'+members.length);
  setText('event',focused?'Select picture to return':n?'TV '+formatted():'Compatibility mode · HD ready');
  if(online){
   setText('headline','TV code');setText('code',formatted());
   setText('instructions',!members.length?'Open Ned’s Car on your phone or tablet. Tap the TV icon and enter this code.':
    !list.length?'Choose Drivers to select a view.':list.length===1&&list[0].supportsFast===false?'Update the phone game by reloading it. Pair again if asked.':'Start a race on your device. Other drivers can still join with this code.');
  }
  places();active.forEach(paint);
 }
 function roster(list){
  pending=list.filter(function(p){return !p.ok;});
  if(request&&$('yes').textContent==='Allow')dismiss();
  members=members.filter(function(p){
   var keep=list.some(function(a){return a.id===p.id&&a.ok&&a.connection===p.connection;});
   if(!keep){roadView.stop(p);TVmeters.lost(p);pictureOff(p);if(p.el.parentNode)p.el.parentNode.removeChild(p.el);}return keep;
  });
  list.forEach(function(a){if(a.ok&&!find(a.id)&&members.length<10)members.push(make(a));});
  list.forEach(function(a){var p=find(a.id);if(p){p.wantsHD=!!a.hd;p.supportsFast=a.fast;}});
  empty($('chips'));members.forEach(function(p,i){
   p.el.querySelector('.name').style.borderColor=accents[i];p.place.style.color=accents[i];p.progress.style.background=accents[i];
   var chip=document.createElement('span');chip.textContent=p.name+(p.supportsFast===false?' · Reload phone game':p.wantsHD?' · HD requested':'');$('chips').appendChild(chip);
  });
  refresh();if(!hidden(picker))options();approvals();
 }
 function receive(data){
  if(data instanceof ArrayBuffer){image(data);return;}
  var m,p,prev;try{m=JSON.parse(data);}catch(e){return;}
  if(!m)return;
  if(m.t==='pong'){TVmeters.pong();return;}
  if(m.t==='open'){online=true;hide($('retry'),true);hide($('end'),false);persist();refresh();return;}
  if(m.t==='roster'&&Array.isArray(m.list)){roster(m.list);return;}
  if(m.t!=='state'||!m.value||['home','ready','drive','pause','coast','finish'].indexOf(m.value.phase)===-1)return;
  p=find(m.id);if(!p)return;prev=p.state.phase;p.state=m.value;p.seen=Date.now();
  if(m.value.bench)TVmeters.check(function(){return send({t:'ping'});});
  var wasLocal=!!p.local;
  roadView.state(p,m.value.cam);
  if(!p.local&&wasLocal){TVmeters.sample(p,'',0,0,0);TVmeters.lost(p);}
  if(p.state.phase==='drive'&&prev!=='drive'){p.frames=0;p.since=Date.now();p.raceFrames=0;p.mean=0;}
  if(prev!==p.state.phase||wasLocal!==!!p.local)refresh();else if(active.indexOf(p)!==-1){places();paint(p);}
 }
 function select(ids){selected=ids;focused=null;persist();refresh();options();}
 function options(){
  var prior=document.activeElement&&document.activeElement.getAttribute('data-id');
  var list=chosen();empty($('roster'));
  members.forEach(function(p){
   var row=document.createElement('div'),btn=document.createElement('button'),kick=document.createElement('button');
   row.className='person';btn.textContent=p.name;btn.setAttribute('data-id',p.id);btn.setAttribute('aria-pressed',list.indexOf(p)!==-1?'true':'false');
   btn.onclick=function(){
    var ids=chosen().map(function(x){return x.id;}),i=ids.indexOf(p.id);
    if(i===-1)ids.push(p.id);else ids.splice(i,1);select(ids);
   };
   kick.textContent='Remove';kick.setAttribute('aria-label','Remove '+p.name);
   kick.onclick=function(){ask('Disconnect '+p.name+'?','Remove','Cancel',function(ok){if(ok)send({t:'remove',id:p.id});else kick.focus();approvals();});};
   row.appendChild(btn);row.appendChild(kick);$('roster').appendChild(row);
   if(prior===p.id)btn.focus();
  });
  $('all').setAttribute('aria-pressed',selected===null?'true':'false');
  $('four').disabled=members.length<=4;setText('pairMore','TV code '+formatted());
 }
 function closePicker(){hide(picker,true);wake();if(!hidden($('choose')))$('choose').focus();}
 $('choose').onclick=function(){if(focused){focused=null;refresh();}hide(picker,false);options();wake();$('done').focus();};
 $('done').onclick=closePicker;$('all').onclick=function(){select(null);};
 $('four').onclick=function(){select(members.slice(0,4).map(function(p){return p.id;}));};
 $('clear').onclick=function(){select([]);};
 $('fast').onclick=function(){preferFast=!preferFast;persist();refresh();wake();};
 $('split').onclick=function(){stacked=!stacked;persist();refresh();};
 $('fit').onclick=function(){fit=!fit;persist();refresh();};
 $('yes').onclick=function(){answer(true);};$('no').onclick=function(){answer(false);};
 $('full').onclick=function(){
  var d=document,el=d.documentElement,exit=d.exitFullscreen||d.webkitExitFullscreen||d.webkitCancelFullScreen;
  var enter=el.requestFullscreen||el.webkitRequestFullscreen||el.webkitRequestFullScreen;
  try{
   if(d.fullscreenElement||d.webkitFullscreenElement||d.webkitIsFullScreen){if(exit)exit.call(d);else toast('Use the browser full-screen button.');}
   else if(enter){var result=enter.call(el);if(result&&result.catch)result.catch(function(){toast('Use the browser full-screen button.');});setTimeout(function(){if(!d.fullscreenElement&&!d.webkitFullscreenElement&&!d.webkitIsFullScreen)toast('Use the four-arrow full-screen icon on the browser toolbar.');},800);}
   else toast('Use the four-arrow full-screen icon on the browser toolbar.');
  }catch(e){toast('Use the four-arrow full-screen icon on the browser toolbar.');}
 };
 function fullLabel(){setText('full',document.fullscreenElement||document.webkitFullscreenElement||document.webkitIsFullScreen?'Exit full screen':'Full screen');}
 document.addEventListener('fullscreenchange',fullLabel);document.addEventListener('webkitfullscreenchange',fullLabel);
 function reset(title,message,end){
  stopped=true;online=false;clearTimeout(connectTimer);clearInterval(heartbeat);
  if(end)send({t:'end'});
  if(ws)try{ws.close();}catch(e){}
  ws=null;dismiss();hide(picker,true);roster([]);forget();
  setText('headline',title);setText('code','');setText('instructions',message);
  setText('retry','New TV session');hide($('retry'),false);hide($('end'),true);$('retry').focus();
 }
 $('end').onclick=function(){ask('Disconnect all drivers?','End session','Cancel',function(ok){if(ok)reset('Session ended','Open a new TV session to pair your devices.',true);else approvals();});};
 $('retry').onclick=function(){location.reload();};
 function newSession(){
  var cryptoSource=window.crypto||window.msCrypto,key='',bytes,i;
  if(!cryptoSource||!cryptoSource.getRandomValues)throw new Error('Secure random numbers unavailable');
  bytes=cryptoSource.getRandomValues(new Uint8Array(16));
  for(i=0;i<bytes.length;i++)key+=('0'+bytes[i].toString(16)).slice(-2);
  session={code:String(100000+cryptoSource.getRandomValues(new Uint32Array(1))[0]%900000),key:key};selected=null;
 }
 function connect(){
  if(stopped)return;
  var socket;
  try{socket=new WebSocket(base+'/tv/'+session.code);socket.binaryType='arraybuffer';}
  catch(e){reset('Connection unavailable','This TV could not open a secure connection. Try again or use a streaming device.',false);return;}
  ws=socket;last=Date.now();
  socket.onopen=function(){if(ws===socket&&!stopped)send({t:'open',key:session.key});};
  socket.onmessage=function(e){if(ws!==socket||stopped)return;last=Date.now();attempt=0;receive(e.data);};
  socket.onclose=function(e){
   if(ws!==socket||stopped)return;
   online=false;roster([]);
   if(e.code===4002){try{newSession();connect();}catch(err){reset('Browser unsupported','Secure pairing is unavailable on this TV.',false);}return;}
   if(e.code===4000||attempt>=5){reset(e.code===4000?'TV session closed':'Connection unavailable',e.code===4000?'Open a new TV session to pair your devices.':'Unable to reach the race server. Check Wi-Fi or try another browser.',false);return;}
   setText('code','··· ···');setText('instructions','Reconnecting to the race server… ('+(attempt+1)+'/6)');
   connectTimer=setTimeout(connect,Math.min(4000,450*Math.pow(2,attempt++)));
  };
  socket.onerror=function(){if(ws===socket&&!stopped){setText('instructions','Connecting to the race server… check your internet connection if this persists.');}};
 }
 window.addEventListener('mousemove',wake);window.addEventListener('mousedown',wake);
 window.addEventListener('keydown',function(e){
  var k=e.keyCode,scope,buttons,current,box,r,dx,dy,distance,cross,best,score=Infinity,i;
  var asleep=document.body.classList.contains('quiet');wake();
  if(k===27||k===8||k===461||k===10009){
   if(request)answer(false);else if(!hidden(picker))closePicker();else if(focused){focused=null;refresh();}else return;
   e.preventDefault();return;
  }
  if([37,38,39,40,13,32].indexOf(k)===-1)return;
  scope=request?dialog:!hidden(picker)?picker:document;
  buttons=array(scope.querySelectorAll('button:not(:disabled),a')).filter(function(el){return el.getClientRects().length>0;});
  current=document.activeElement;
  if(asleep||buttons.indexOf(current)===-1){if(buttons[0])buttons[0].focus();e.preventDefault();return;}
  if(k===13||k===32)return;
  e.preventDefault();box=current.getBoundingClientRect();
  for(i=0;i<buttons.length;i++){
   r=buttons[i].getBoundingClientRect();dx=(r.left+r.right-box.left-box.right)/2;dy=(r.top+r.bottom-box.top-box.bottom)/2;
   distance=(k===37||k===39?dx:dy)*(k===39||k===40?1:-1);cross=Math.abs(k===37||k===39?dy:dx);
   if(distance>2&&distance+cross*3<score){score=distance+cross*3;best=buttons[i];}
  }
  if(best)best.focus();
 });
 setInterval(function(){active.forEach(paint);},1000);
 try{
  if(!window.WebSocket||!window.ArrayBuffer||!window.btoa)throw new Error('Web APIs missing');
  if(!session.code)newSession();
  // A socket can hang before either onopen or onclose; bound that wait.
  heartbeat=setInterval(function(){
   if(stopped||!ws)return;
   if(Date.now()-last>26000){try{ws.close();}catch(e){}}
   else if(ws.readyState===1)send({t:'ping'});
  },5000);
  setText('event','Compatibility mode · HD ready');connect();
 }catch(e){reset('Browser unsupported','This TV cannot securely connect to Race TV. Try a different browser or streaming device.',false);}
}());
