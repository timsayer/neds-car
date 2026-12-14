import {friends} from './online.js?v=5.1';
import {darkWorld} from './night.js';
import {reaperKart} from './monsters.js';
import {weather} from './weather.js';
import {sound} from './sound.js';
import {T,group,renderer,clamp,V} from './render.js';
import {makeKart} from './kart.js';
import {buildTrack,frame,bend,chooseTrack} from './track.js';
import {fresh,newMotion,pads} from './drive.js';
import {startRun,stepRun,timeString,liveLap,placeNo,LAPS,CELEBRATION} from './race.js';
import {finishCamera,startFinish,showFinish} from './finish.js';
import {circuitMap} from './map.js';
import {board,fastest,record} from './records.js';
import {garage} from './rivals.js';
import {results} from './results.js?v=5.1';
const $=id=>document.getElementById(id);
const mobile=navigator.maxTouchPoints>0||matchMedia('(pointer: coarse)').matches;
const available=mobile&&!!(window.DeviceMotionEvent||window.DeviceOrientationEvent);
let useTilt=available,first=false,enabled=true;
document.body.classList.toggle('mobile',mobile);
document.body.classList.toggle('noSensor',!useTilt);
let r;
try {r=renderer($('game'))} catch {
 const freshCanvas=$('game').cloneNode();
 $('game').replaceWith(freshCanvas);
 r=renderer(freshCanvas,true);
}
$('game').addEventListener('webglcontextlost',e=>{e.preventDefault();pause()});
$('game').addEventListener('webglcontextrestored',()=>{r=renderer($('game'));size()});
const scene=group(null),camera=new T.PerspectiveCamera(55,1,.05,700);
const tilt=newMotion(),audioMix=sound(),worlds=[],paint=weather($('sky'),$('mist'));
let kart,mills=[],night=true,level=0,items,world,flash=0,storm=0,thunder=0,clock=0;
function selectTrack(dark){
 night=dark;chooseTrack(night);
 if(world)world.root.visible=false;
 let id=night?1:0;
 if(!worlds[id]){
  let root=group(scene);
  let detail=night?darkWorld(root):{mills:buildTrack(root)};
  worlds[id]={root,...detail,kart:night?reaperKart(root):makeKart(root),items:pads(root)};
 }
 world=worlds[id];kart=world.kart;items=world.items;mills=world.mills||[];
 world.root.visible=true;reset();dirty=true;
 document.body.classList.toggle('night',night);
 $('dark').setAttribute('aria-pressed',night);$('day').setAttribute('aria-pressed',!night);
}
function mode(n){
 level=n;document.body.dataset.mode=n;
 document.querySelectorAll('[data-level]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.level===n));
 if(mobile){
  $('hint').textContent=[useTilt?'Tilt or tap to steer':'Tap to steer','Auto drive · Brake for bends','Hold GO · Brake for bends'][n];
 }else $('hint').textContent=['←  →   to steer','←  →   steer    ·    ↓   brake','←  →   steer    ·    ↑   go    ·    ↓   brake'][n];
}
document.querySelectorAll('[data-level]').forEach(el=>el.onclick=()=>mode(+el.dataset.level));
$('dark').onclick=()=>selectTrack(true);$('day').onclick=()=>selectTrack(false);

if(mobile)$('keys').textContent='Tap left or right to steer';
let state='home',q=fresh(),last=performance.now(),nowTime=0,dirty=true,startTime=0,ready=false,pausedPortrait=false,noticeTimeout,actual=0;
const keys=new Set(),touch=new Map();
let run=null,eventType='race',drawRivals,previousBest,shownPlace,count=0;
const mini=circuitMap(),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const screens=results({getRun:()=>run,config:()=>({type:eventType,night,level}),
 retry:()=>{if(run?.online){goHome();net.open()}else{initAudio();begin()}},home:goHome,share:r=>net.share(r)});
const net=friends({
 settings:()=>({night,level}),
 prepare:async()=>{initAudio();if(useTilt)useTilt=await tilt.start()},
 select:(dark,n)=>{selectTrack(dark);mode(n)},
 exit:goHome,note:tell,
 update:r=>{if(state==='finish')screens.refresh(r)},
 start:r=>{
  run=r;eventType='race';q=r.field[0];q.level=level;drawRivals??=garage(scene);
  document.body.dataset.event='race';$('timing').hidden=$('position').hidden=false;
  previousBest=null;mini.setup(run);updateLap();updateTimes();countdown();
 }
});
function initAudio(){audioMix.init()}
function audio(){
 const coasting=state==='coast';
 const volume=coasting?clamp(CELEBRATION+1-run.sceneTime):1;
 audioMix.update((state==='drive'||state==='ready'||coasting)&&!portrait()&&!document.hidden,q,night,run?.field,volume)
}
function fx(...args){audioMix.fx(...args)}
function tell(message,ms=1400){
 clearTimeout(noticeTimeout);$('notice').textContent=message;$('notice').hidden=!message;
 if(ms)noticeTimeout=setTimeout(()=>{$('notice').hidden=true},ms);
}
function portrait(){return innerWidth<=innerHeight}
function size(){
 const budget=r.hardware?(night?1660000:2350000):state==='home'?2650000:650000;
 const pixel=Math.min(r.hardware?Math.max(1,devicePixelRatio):state==='home'?2:1.15,Math.sqrt(budget/innerWidth/innerHeight));
 r.resize(Math.round(innerWidth*pixel),Math.round(innerHeight*pixel));dirty=true;
}
function render(dt){
 let home=state==='home',ceremony=state==='coast'||state==='finish',
  cockpit=first&&!home&&(!ceremony||run.sceneTime<.24);
 const a=innerWidth/innerHeight,f=frame(q.s);
 kart.root.position.copy(f.at(q.x,.008));let spin=q.spin>0?Math.PI*2*(1-q.spin/1.12):0;
 kart.root.rotation.y=f.yaw-q.yaw+spin;
 const wobble=!reduce.matches&&q.shock>0?q.jolt*(q.shock/.35)*Math.sin(q.shock*23):0;
 kart.root.rotation.z=wobble*.078;
 const turn=clamp(q.steer+(level===2?0:4.6*bend(q.s)*Math.min(1,q.speed/10)),-1,1);
 kart.animate(dt,q.speed,turn,nowTime,home,cockpit);
 if(ceremony){
  const t=run.sceneTime;
  const look=clamp((t-1.36)*1.7);
  kart.head.rotation.y+=look*(q.roll.side*.32+.103*Math.sin(t*3.7));
  kart.head.rotation.x=look*(.039+.073*Math.sin(7*t));
 }else kart.head.rotation.x=0;
 drawRivals?.(home?null:run,q,dt,nowTime,cockpit);
 mills.forEach((m,i)=>m.rotation.z=.5+i+nowTime*.34);
 camera.aspect=a;
 let offset=0,vertical=0;
 if(home){
  camera.fov=32;
  const d=(portrait()?7.63:Math.max(6.08,10.78/a))*(night?1.086:1);
  if(portrait())camera.fov=2*Math.atan(6.75*Math.tan(Math.PI*32/360)/(7.63*a))*180/Math.PI;
  camera.position.set(-.601*d,(night?1.19:1.08)+d*(night?.043:.071),-.799*d);
  camera.lookAt(0,night?1.19:1.08,0);
  offset=portrait()?0:.398;vertical=portrait()?-.115:-.067;
 }else if(ceremony){
  vertical=finishCamera(camera,q,run.sceneTime,first);
 }else if(cockpit){
  camera.fov=76+(q.boost?6*clamp(q.boost*2):0);
  camera.position.copy(kart.root.position).add(V(0,1.542,.055).applyAxisAngle(V(0,1,0),kart.root.rotation.y));
  const dir=V(0,-.237,-1).applyAxisAngle(V(0,1,0),f.yaw-q.yaw*.83-bend(q.s+3)*1.35);
  camera.lookAt(camera.position.clone().add(dir));
 }else{
  camera.fov=53+(q.boost?6*clamp(q.boost*2):0);
  const dir=f.dir.clone().applyAxisAngle(V(0,1,0),-q.yaw*.45-bend(q.s+2)*1.14);
  camera.position.copy(f.at(q.x*.938,3.38)).addScaledVector(dir,-6.35);
  // Keep the camera inside the barriers even when recovering from a sharp swerve.
  const back=frame(q.s-6.35);
  const lateral=camera.position.clone().sub(back.pos).dot(back.right);
  camera.position.addScaledVector(back.right,clamp(lateral,-6.95,6.95)-lateral);
  camera.lookAt(f.at(q.x,.91).addScaledVector(dir,2.75));
 }
 if(wobble)camera.rotateZ(-wobble*.036);
 if(cockpit&&q.spin)camera.rotateZ(Math.sin(spin)*.16);
 if(!home&&q.grit)camera.position.y+=.034*Math.sin(clock*84);
 camera.updateProjectionMatrix();
 camera.projectionMatrix.elements[8]=-offset;camera.projectionMatrix.elements[9]=-vertical;
 if(night)world.update(nowTime,q,home,cockpit,state==='drive',fx);
 const forward=V(0,0,-1).applyAxisAngle(V(0,1,0),kart.root.rotation.y);
 r.draw(scene,camera,{night,flash,beam:[kart.root.position.x,kart.root.position.z,forward.x,forward.z]});
 if(night)paint(camera,world.lights,nowTime,flash,home,q.boost,q.hit,!home&&q.s>430&&q.s<494);
 dirty=false;
}
function release(){
 keys.clear();touch.clear();for(let k of ['left','right','gas','brake'])$(k).classList.remove('down');
}
function change(next){
 last=performance.now();
 const rolling=state==='ready'&&next==='drive';state=next;document.body.dataset.state=next;$('overlay').hidden=next!=='pause';if(!rolling)release();tell('',0);size();audio();
 $('motion').hidden=!available;$('motion').textContent=useTilt?'Switch to touch only':'Enable tilt steering';
 $('centre').hidden=!useTilt;
}
function reset(){
 flash=storm=thunder=clock=0;document.body.classList.remove('boost');pausedPortrait=false;
 mini.setup(null);$('victory').hidden=true;
 q=fresh();run=null;$('lap').textContent='1';$('mph').textContent='0';actual=shownPlace=0;
}
function updateTimes(){
 if(eventType==='practice')return;
 if(run.type==='race'&&run.place!==shownPlace){
  shownPlace=run.place;
  $('position').innerHTML='<b>'+placeNo(shownPlace)+'</b> / '+run.field.length;
 }
 $('lapClock').textContent=timeString(liveLap(run));
}
function updateLap(){
 const timed=eventType!=='practice';
 $('lap').textContent=timed?Math.min(LAPS,q.lap)+'/'+LAPS:q.lap;
 if(timed){
  let best=Math.min(previousBest??Infinity,...run.laps);
  $('benchmark').textContent=Number.isFinite(best)?'Best lap '+timeString(best):'';
 }
}
function begin(){
 reset();q.level=level;run=startRun(q,eventType,level,night,items,Math.random()*Math.PI*2);
 if(eventType==='race')drawRivals??=garage(scene);
 mini.setup(run);
 document.body.dataset.event=eventType;
 $('timing').hidden=eventType==='practice';$('position').hidden=eventType!=='race';
 previousBest=eventType==='practice'?null:fastest(board(run).quick);
 updateLap();updateTimes();countdown();
}
function goHome(){
 if(run?.online)net.stop();
 $('finish').hidden=true;
 tilt.stop();document.body.classList.toggle('noSensor',!useTilt);
 reset();mode(level);change('home');
}
function countdown(){
 change('ready');startTime=performance.now();tilt.reset();ready=false;
 count=eventType!=='practice'&&run.elapsed===0?3:0;
 tell(count?(useTilt?'Hold steady · 3':'3'):useTilt?'Hold steady':'Ready?',0);
 if(run.elapsed===0)fx('start',0,.65,night?.85:1);
}
async function launch(type='race'){
 if(state!=='home'||$('drive').disabled)return;
 eventType=type;initAudio();$('drive').disabled=true;
 if(useTilt)useTilt=await tilt.start();
 $('drive').disabled=false;begin();
}
function pause(){
 if(run?.online){
  if(q.finish!=null||state==='finish'||state==='coast')return;
  document.querySelector('#overlay h2').textContent='RACE LIVE';
 }else document.querySelector('#overlay h2').textContent='PAUSED';
 if(state==='drive'||state==='ready'){change('pause');$('resume').focus({preventScroll:true})}
}
function resume(){
 if(state!=='pause')return;
 if(run.online){change(net.rolling?'drive':'ready');return}
 if(useTilt||!run.elapsed)countdown();else change('drive');
}
function swap(){
 first=!first;$('camera').setAttribute('aria-pressed',String(first));dirty=true;
 if(state!=='ready')tell(first?'Cockpit view':'Chase view',980);
}
$('camera').onclick=swap;
$('sound').onclick=()=>{
 initAudio();enabled=!enabled;$('sound').querySelector('use').setAttribute('href',enabled?'#soundIcon':'#muteIcon');
 $('sound').setAttribute('aria-pressed',String(enabled));audioMix.mute(!enabled);audio();
};
$('fullscreen').hidden=!document.fullscreenEnabled;
$('fullscreen').onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else{await document.documentElement.requestFullscreen();try{await screen.orientation.lock('landscape')}catch{}}
 }catch{tell('Full screen unavailable')}
};
document.addEventListener('fullscreenchange',()=>{
 $('fullscreen').querySelector('use').setAttribute('href',document.fullscreenElement?'#exitIcon':'#fullIcon');size();
});
$('drive').onclick=()=>launch('race');
$('trial').onclick=()=>launch('trial');
$('practice').onclick=()=>launch('practice');
$('pause').onclick=pause;$('resume').onclick=resume;
$('restart').onclick=begin;
$('homeButton').onclick=goHome;
$('centre').onclick=countdown;
$('motion').onclick=async()=>{
 if(useTilt){tilt.stop();useTilt=ready=false;resume();if(state==='drive')tell('Touch steering')}
 else{useTilt=await tilt.start();countdown()}
};
for(let side of ['left','right','gas','brake']){
 let el=$(side);
 el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);touch.set(e.pointerId,side);el.classList.add('down')};
 el.onlostpointercapture=el.onpointerup=el.onpointercancel=e=>{touch.delete(e.pointerId);el.classList.remove('down')};
}
window.addEventListener('keydown',e=>{
 let k=e.key.toLowerCase();
 if(!$('social').hidden){if(k==='escape')$('backOnline').click();return}
 if(!$('scores').hidden){if(k==='escape')screens.hideScores();return}
 if(state==='coast')return;
 if(state==='finish'){
  if(k==='escape'){if(e.target===$('driver'))e.target.blur();else $('mainMenu').click()}
  return;
 }
 if(k===' '&&e.target.tagName==='BUTTON'&&(state==='home'||state==='pause'))return;
 if(['arrowleft','arrowright','arrowup','arrowdown','a','d','w','s'].includes(k)){e.preventDefault();keys.add(k);return}
 if(e.repeat)return;
 if(k==='c')swap();
 if(k==='escape'||k==='p'||k===' '){e.preventDefault();if(state==='pause')resume();else if(state==='home'){if(k===' ')launch()}else pause()}
 if(k==='enter'&&state==='home'&&document.activeElement===document.body)launch();
});
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
window.addEventListener('blur',()=>{release();if(state==='drive'&&!run?.online)pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){release();if(!run?.online)pause()}last=performance.now();audio()});
window.addEventListener('resize',()=>{
 size();
 if(state==='drive'||state==='ready'){
  if(portrait()){pausedPortrait=true;audio()}
  else if(pausedPortrait){pausedPortrait=false;if(run?.online)tilt.reset();else countdown()}
 }
});
screen.orientation?.addEventListener?.('change',()=>{if(useTilt&&(state==='ready'||state==='drive')){if(run?.online)tilt.reset();else countdown()}});
function tick(time){
 let dt=clamp((time-last)*.001,0,1);last=time;
 if(run?.online&&state==='pause'&&net.rolling){
  net.step(dt,0,false,false);
  if(run.done)change('drive');
 }
 if(state==='coast'){
  if(run.online)net.apply(dt);
  if(document.hidden||portrait()){audio();if(dirty)render(0);requestAnimationFrame(tick);return}
  dt=Math.min(.5,dt);
  nowTime+=dt;
  if(showFinish(run,dt)){change('finish');screens.finish(run)}
  audio();render(dt);requestAnimationFrame(tick);return;
 }
 if(state==='ready'&&portrait())pausedPortrait=true;
 if(state==='ready'&&!portrait()){
  let elapsed=time-startTime;
  if(run?.online){
   if(!net.rolling){
    const n=Math.max(1,Math.min(3,Math.ceil((run.waitingUntil-performance.now())/1000)));
    if(count!==n){count=n;tell(String(n),0)}
   }else{
    ready=tilt.ready;change('drive');dt=0;
    tell(level===2&&!run.elapsed?(mobile?'Hold GO to accelerate':'Hold ↑ to accelerate'):'GO!',level===2?1850:780)
   }
  }else if(count&&elapsed<2400){
   const number=3-Math.max(0,Math.floor(elapsed/800));
   if(count!==number){count=number;tell(String(count),0)}
  }else if(elapsed>1150&&(!useTilt||tilt.ready||elapsed>1900)){
   ready=tilt.ready;change('drive');dt=0;
   const manual=level===2&&!q.dist;
   tell(manual?(mobile?'Hold GO to accelerate':'Hold ↑ to accelerate'):count?'GO!':ready?'Tilt to steer':mobile?'Use the steering buttons':'Go!',manual?0:count?770:1360);
  }
 }
 if(state==='drive'&&!portrait()){
  if(ready!==tilt.ready){ready=tilt.ready;tell(ready?'Tilt steering on':'Use the steering buttons')}
  const held=[...touch.values()],l=held.includes('left')||keys.has('a')||keys.has('arrowleft'),rt=held.includes('right')||keys.has('d')||keys.has('arrowright');
  const input=l||rt?Number(rt)-Number(l):useTilt?tilt.value:0;
  const gas=held.includes('gas')||keys.has('arrowup')||keys.has('w'),brake=held.includes('brake')||keys.has('arrowdown')||keys.has('s');
  if(level===2&&gas&&q.dist===0)tell('',0);
  const {hit,bump,intensity,lap,effect,crash,scare}=run.online?net.step(dt,input,gas,brake):stepRun(run,dt,input,gas,brake);
  if(run.done){
   document.body.classList.remove('boost');
   // Save at the flag. Leaving the page mid-celebration cannot lose the run.
   record(run);flash=0;startFinish(run);change('coast');
   fx('boost',0,.57,1.21);render(0);
   requestAnimationFrame(tick);return;
  }
  updateTimes();mini.update(run);
  if(hit)fx('skid',Math.sign(q.x)*.6,.55,.71);
  if(scare){
   fx(...scare.sound);
   if(!scare.dodged){
    fx('skid',-scare.dir*.59,.42,.74);
    tell(scare.label+'!'+(scare.loss?'  −'+scare.loss+' MPH':''),845)
   }else if(scare.near)tell('Dodged!',510)
  }
  if(bump)fx('skid',bump*.69,.16+.32*intensity,.6+.26*intensity);
  if(run.online&&!lap&&$('lap').textContent!==Math.min(LAPS,q.lap)+'/'+LAPS)updateLap();
  if(lap){
   updateLap();
   const next=q.lap===LAPS?'Final lap!':'Lap '+q.lap;
   tell(eventType==='practice'?'Lap '+q.lap:next+'  ·  Last '+timeString(run.laps.at(-1)),1850);
  }
  if(effect){
   fx(effect==='boost'?'boost':'skid',0,.68,effect==='gravel'?.49:.93);
   tell({boost:'BOOST!',gravel:'Gravel',oil:'Oil slick'}[effect],850);
  }
  if(crash)tell('Spin out!',820);
  document.body.classList.toggle('boost',q.boost>0);
  clock+=dt;
  if(night){
   storm-=dt;
   if(storm<=0){storm=6+Math.random()*7;thunder=clock+.42;flash=matchMedia('(prefers-reduced-motion: reduce)').matches?0:.77}
   if(thunder&&clock>thunder){fx('thunder',Math.sin(clock)*.47,.61,.86);thunder=0}
   flash=Math.max(0,flash-dt*1.98)
  }
  const mph=Math.round(q.speed*2.237);if(mph!==actual){actual=mph;$('mph').textContent=mph}
  audio();dirty=true;
 }else dt=0;
 if(state==='home'&&r.hardware&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&time-nowTime*1000>40){
  nowTime=time*.001;dirty=true;
 }else if(state==='drive')nowTime+=dt;
 if(dirty)render(dt);
 requestAnimationFrame(tick);
}
selectTrack(true);size();render(0);net.invite();$('drive').disabled=false;$('loading').hidden=true;requestAnimationFrame(tick);
