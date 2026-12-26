// Shared ES5 diagnostics for the old LG browser and modern viewers.
// Report picture delivery, never infer input-to-panel latency from a ping.
(function(){
 'use strict';
 var $=function(id){return document.getElementById(id);}, panel=$('report'),last='',driver=null;
 var caps='Canvas',supportsPeer=!!window.RTCPeerConnection;
 try{
  var probe=document.createElement('canvas'),gl=probe.getContext('webgl2')||probe.getContext('webgl');
  if(gl){caps=gl.getParameter(gl.VERSION).split(' (')[0];var ext=gl.getExtension('WEBGL_lose_context');if(ext)ext.loseContext();}
  last=sessionStorage.getItem('race.tv.test')||localStorage.getItem('race.tv.lastTest.v5')||'';
 }catch(e){}
 var features=caps+'  ·  '+(supportsPeer?'WebRTC available':'Relay only')+'  ·  Browser '+innerWidth+' × '+innerHeight;
 function display(s){
  $('results').textContent=s||'On your phone, select 60-second performance test in Play on TV. Start Practice and drive for one minute.';
  $('device').textContent=features;
  panel.hidden=false;$('closeReport').focus();
 }
 $('details').onclick=function(){display(last);};
 $('closeReport').onclick=function(){panel.hidden=true;};
 window.addEventListener('keydown',function(e){
  if(panel.hidden)return;
  if([8,27,461,10009,13].indexOf(e.keyCode)>=0){panel.hidden=true;e.preventDefault();}
  e.stopImmediatePropagation();
 },true);
 function add(m,key,v){
  if(!(v>0&&v<60000))return;
  var a=m[key]||(m[key]=[0,0]);a[0]+=v;a[1]++;
 }
 function avg(m,k,u){return m[k]?Math.max(.1,Math.round(m[k][0]/m[k][1]*10)/10)+u:'—';}
 function finish(p,m,show){
  if(!m||m.done||!m.ms)return;
  m.done=true;driver=null;
  var fps=Math.round(1000*m.frames/m.ms),n=0,h='—',key;
  for(key in m.sizes)if(m.sizes[key]>n){n=m.sizes[key];h=key+'p';}
  var cam=m.local,via=m.via||'Waiting for picture',sizes=Object.keys(m.sizes).sort(function(a,b){return +a-+b;});
  last=m.name+'   /   '+via+'   /   '+Math.round(m.ms/1000)+' s\n'+
   h+' typical    ·    '+fps+' fps '+(cam?'drawn':'received')+'    ·    '+avg(m,'source',' fps')+' '+(cam?'game loop':'phone')+'\n'+
   (cam?Math.round(m.updates*1000/m.ms)+' position updates/s    ·    '+avg(m,'draw',' ms')+' JS draw/frame    ·    '+avg(m,'callbacks',' fps')+' render callbacks'+(m.peer?'    ·    Peer RTT '+avg(m,'peer',' ms'):''):
   m.video?'Direct peer RTT   '+avg(m,'peer',' ms')+'    ·    Video decode   '+avg(m,'decode',' ms'):
   'JPEG encode   '+avg(m,'encode',' ms')+'    ·    TV image load   '+avg(m,'decode',' ms')+'    ·    Picture RTT   '+avg(m,'ack',' ms'))+
   '\nPhone ↔ server   '+avg(m,'ping',' ms')+'    ·    TV ↔ server   '+avg(m,'tv',' ms')+'    ·    Longest frame gap   '+Math.round(m.gap)+' ms'+(cam?'\nCanvas sizes '+(sizes.length?sizes.join('p, ')+'p':'—')+'    ·    '+(m.directStatus||'Relay / compatibility'):'');
  try{sessionStorage.setItem('race.tv.test',last);localStorage.setItem('race.tv.lastTest.v5',last);}catch(e){}
  if(show)display(last);
  else{var b=$('feedback');b.textContent='Test saved  ·  '+h+'  ·  '+fps+' fps  ·  Open Results';b.hidden=false;setTimeout(function(){b.hidden=true;},4200);}
 }
 function sample(p,via,height,frames,updates){
  var s=p.state,b=s.bench,now=performance.now(),m=p.test;
  if(!Array.isArray(b)||s.phase==='home'||s.phase==='finish'||s.phase==='coast'){
   if(m&&m.ms>=1000&&!m.done)finish(p,m,s.phase==='finish'||s.phase==='coast');
   if(driver===p)driver=null;
   p.test=null;return '';
  }
  if(driver&&driver!==p&&driver.test&&now-driver.test.last<2400)return '';
  if(s.phase!=='drive'){if(m){m.last=now;m.at=now;}return '';}
  if(!m||m.local!==!!p.local){
   driver=p;
   m=p.test={last:now,ms:0,at:now,frames:0,updates:0,gap:0,sizes:{},name:String(s.track).slice(0,30),local:!!p.local};
  }
  if(m.done)return ' · Test saved';
  var delta=now-m.last;m.last=now;
  if(delta<0){m.at=now;return '';}
  m.ms+=delta;m.frames+=frames;m.updates+=updates;
  if(frames){m.gap=Math.max(m.gap,now-m.at);m.at=now;
   if(height)m.sizes[height]=(m.sizes[height]||0)+frames;
   m.via=via;m.video=via==='Direct';
  }
  add(m,'source',+b[0]);add(m,'encode',+b[1]);add(m,'ping',+b[2]);add(m,'decode',p.loadMs);
  if(p.local){add(m,'callbacks',p.local.callbackRate);m.directStatus=p.directStatus||'Relay / compatibility';}
  add(m,'tv',tvMs);add(m,'draw',p.drawMs);add(m,'ack',s.tvRoundTrip);add(m,'peer',p.peerMs);
  if(m.ms>=60000){finish(p,m,false);return ' · Test saved';}
  return ' · Test '+Math.floor(m.ms/1000)+'/60';
 }
 var stamp=0,asked=0,tvMs=0;
 window.TVmeters={
  webgl2:caps.indexOf('WebGL 2')===0,
  check:function(send){
   var now=performance.now();
   if(driver&&now-asked>2000){asked=now;stamp=send()?now:0;}
  },
  pong:function(){if(stamp){tvMs=performance.now()-stamp;stamp=0;}},
  sample:sample,
  lost:function(p){if(p.test&&p.test.ms>=1000&&!p.test.done)finish(p,p.test,false);if(p===driver)driver=null;p.test=null;},
  media:function(p,via,h){
   var direct=via==='Direct',n=direct?p.videoFrames:p.receipts;
   n=n||0;
   var f=p.prevMode===via?Math.max(0,n-(p.prevFrames||0)):0;
   p.prevFrames=n;p.prevMode=via;
   return sample(p,via,h,f,0);
  }
 };
}());
