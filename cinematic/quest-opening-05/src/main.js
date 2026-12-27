import {marshSpray} from './marsh-motion.js'
import {feedback} from './course-cues.js'
import {hazards} from './hazards.js'
const warn=feedback()
import {titleSequence} from './titles.js'
const titles=titleSequence()
import {fitScreen} from './tilt.js'
import {score} from './soundscape.js'
const ambience=score()
import {inside} from './opening.js'
import {createStageView} from './stage-view.js'
import {clearance} from './clearance.js'
import './style.css';
import './race.css';
import './preview.css';
import {newMotion} from '@legacy/drive.js';
import {journeyGarage} from './journey-garage.js';
import {sound} from '@legacy/sound.js';
import * as THREE from 'three';

const $=id=>document.getElementById(id), TAU=Math.PI*2, clamp=THREE.MathUtils.clamp;

const params=new URLSearchParams(location.search), testing=params.has('test');
const garage=document.body.hasAttribute('data-journey')?journeyGarage():null;
const mobile=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;document.body.classList.toggle('mobile',mobile);
const canvas=document.createElement('canvas')
$('game').appendChild(canvas)
let stage
try{
 stage=createStageView({canvas,testing,high:!mobile&&!params.has('mobile'),
  onProgress:(n,total)=>$('loadmsg').textContent='Preparing scenery · '+n+' / '+total,
  onQuality:high=>$('quality').textContent=$('quality-home').textContent='Graphics: '+(high?'High':'Mobile')})
}catch(e){window.launchError('3D graphics are unavailable. Open this link in Chrome or Safari with WebGL 2 enabled.');throw e}
const {scene,camera,renderer,models,castFiles,loadBalrog,resize,foam,position,fleet,render}=stage
const vehicle=id=>stage.vehicle(id,id?null:garage?.design)
let countdown=0,beat='';
function startLights(){
 const el=$('countdown'),n=countdown>0?String(Math.ceil(countdown)):elapsed<.7?'GO!':'';
 el.hidden=state!=='drive'||!n;
 if(!el.hidden&&beat!==n){
  beat=n;el.textContent=n;el.classList.toggle('go',n==='GO!');
  el.getAnimations().forEach(a=>a.cancel());el.animate([{transform:'translate(-50%,-50%) scale(1.32)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:235,easing:'ease-out'});
  if(!testing)audio.fx(n==='GO!'?'bells':'cover')
 }
}

function setMode(n){mode=n;document.body.dataset.mode=Math.min(2,n);for(const el of document.querySelectorAll('[data-level]'))el.setAttribute('aria-pressed',String(Number(el.dataset.level)===n));$('hint').textContent=['Tilt or arrows · Automatic acceleration · steer bends','Tilt or arrows · Auto drive with brake','Tilt or arrows · Manual acceleration and braking','Manual pedals · Faster pace and less steering assistance'][n]}
async function tilt(){if(tiltOn){motion.stop();tiltOn=false;$('motion').textContent='Enable tilt steering';return;}tiltOn=await motion.start();$('motion').textContent=tiltOn?'Disable tilt steering':'Tilt unavailable';$('notice').textContent=tiltOn?'Hold phone comfortably to calibrate':'Use arrow buttons if tilt is unavailable';$('notice').hidden=false;setTimeout(()=>$('notice').hidden=true,2800)}
for(const el of document.querySelectorAll('[data-level]'))el.onclick=()=>setMode(+el.dataset.level);
$('camera').onclick=changeCamera;$('sound').onclick=()=>{muted=!muted;audio.mute(muted);river.mute(muted);ambience.mute(muted);$('sound-use').setAttribute('href',muted?'#muteIcon':'#soundIcon')};
$('motion').onclick=tilt;$('centre').onclick=()=>motion.centre();
$('quality').onclick=$('quality-home').onclick=()=>{stage.toggleQuality();if(ready)render(0);};
for(const name of ['left','right','gas','brake','reverse','rear']){const el=$(name);el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);pressed[name]=true;el.classList.add('down')});for(const ev of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(ev,()=>{pressed[name]=false;el.classList.remove('down')})}
window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowleft','arrowright','arrowup','arrowdown',' ','w','a','s','d','r','c','escape'].includes(k))e.preventDefault();if(!e.repeat){if(k==='c')changeCamera();if(k==='escape'&&(state==='paused'||state==='drive'))setState(state==='paused'?'drive':'paused')}keys[k]=true});
window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
import {frame,stages,at,end,windowed,raft,spray,ease,mix,TAU as circle} from './route.js'
import {tick,spawn,order,step,grid} from './race.js'
import {brookAmbience} from './brook.js'
import {random} from './kit.js'
let rollout=0
let state='home',mode=0,ready=false,watch=false,muted=false,tiltOn=false,camMode=0,elapsed=0,acc=0,prev=0,first=0,last=end,rivals=2,world,cars=[],q,menuT=0,splash=0
let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function reduce(){
 document.body.classList.toggle('reduced',reduced)
 $('reduce').textContent='Reduced motion '+(reduced?'on':'off')
}
$('reduce').onclick=()=>{reduced=!reduced;reduce()};reduce()
const audio=sound(),motion=fitScreen(newMotion(),mobile,screenChanged),river=brookAmbience(),keys={},pressed={}
async function loadWorld(){
 const startId=+starts.value||1
 const needBridge=(testing&&params.get('test')!=='stage')||(last>stages[13].start&&+starts.value>=11&&+starts.value<=14)
 await stage.loadWorld(startId,needBridge)
 world=stage.world
 for(let i=0;i<3;i++)fleet.push(vehicle(i))
}
const starts=$('start'),dest=$('dest')
for(const g of stages)starts.add(new Option(String(g.id).padStart(2,'0')+' · '+g.title,g.id))
starts.value=String(clamp(Math.floor(+params.get('stage')||1),1,39))
if(['0','2','6','10','14','17','20','21','22','25','28','29','31','32','33','34','39'].includes(params.get('finish')))dest.value=params.get('finish')
function select(){
 if(starts.value==='dragon'){
  for(const o of dest.options)o.disabled=o.value!=='0'
  dest.value='0';first=519;last=761;return
 }
 let start=stages[+starts.value-1]
 for(const o of dest.options)o.disabled=o.value!=='0'&&+o.value<start.id
 if(dest.value!=='0'&&start.id>+dest.value)dest.value=String([10,17,25,33,39].find(id=>id>=start.id))
 first=start.start;last=dest.value==='0'?start.end:stages[+dest.value-1].end
}
if(params.get('scene')==='dragon'){
 starts.add(new Option('Party · Dragon firework','dragon'),0)
 starts.value='dragon';dest.value='0'
}
if(__SCENE_LAB__){
 const fire=params.get('scene')==='dragon'
 document.title='Ned’s Car · '+(fire?'Firework flight':'Three crossings')
 document.querySelector('.chapter').textContent='PROTOTYPE  ·  '+(fire?'DRAGON FIREWORK':'THREE CROSSINGS')
 if(!testing){
  starts.value=fire?'dragon':'14';dest.value='0'
  for(const o of [...starts.options])if(!o.selected)o.remove()
  $('rivals').value='0'
  document.querySelector('.selectors').style.display='none'
  $('watch').textContent='Watch scene'
 }
}
starts.onchange=dest.onchange=()=>{select();if(ready)update(0)}
function setState(s){
 state=s;document.body.dataset.state=s;river.run(s==='drive');ambience.run(s==='drive'&&!motion.portrait())
 if(!testing)audio.update(s==='drive',q,false,false,.31)
 $('overlay').hidden=s!=='paused';$('home').hidden=s!=='home';$('finish').hidden=s!=='finished'
 $('rotate').hidden=!(mobile&&s!=='home'&&innerHeight>innerWidth)
 if(s!=='drive')clearKeys()
 startLights()
}
function screenChanged(portrait){
 if(!mobile)return
 clearKeys()
 if(q)q.side=q.steer=0
 acc=0;prev=performance.now()
 if(state==='drive'&&countdown>0){countdown=3;beat=''}
 $('rotate').hidden=!portrait||state==='home'
 ambience.run(state==='drive'&&!portrait)
 if(portrait&&!testing)audio.update(false,q,false,false,0)
}
function clearKeys(){for(let k in keys)keys[k]=false;for(let k in pressed){pressed[k]=false;$(k).classList.remove('down')}}
function changeCamera(){camMode=(camMode+1)%3;if(ready)update(0)}
function restart(spectator=watch){
 watch=spectator;select();rollout=elapsed=acc=splash=0;beat='';countdown=3
 document.body.classList.toggle('watch',watch)
 const seed=params.has('seed')?Number(params.get('seed'))>>>0:testing?1:Math.floor(Math.random()*4294967296)
 cars=grid(first,rivals,seed);q=cars[0]
 while(fleet.length<cars.length)fleet.push(vehicle(fleet.length))
 world.reset();ambience.reset(first);setState('drive');update(0)
}
function drive(view){
 if(!ready)return
 if(!testing||params.has('audioTest')){audio.init();river.init();ambience.init()}
 if(mobile&&!tiltOn&&!view&&(!testing||params.has('autoTilt')))tilt()
 const id=+starts.value||1
 if(!testing&&models.readyStage!==id){
  ready=false;$('loading').classList.remove('done')
  castFiles(id,id+1).then(()=>{models.readyStage=id;ready=true;$('loading').classList.add('done');begin(view)})
  return
 }
 begin(view)
}
function begin(view){
 if(last>stages[13].start&&+starts.value>=12&&+starts.value<=14&&!models.balrog){
  ready=false;$('loading').classList.remove('done')
  loadBalrog().then(()=>{ready=true;$('loading').classList.add('done');restart(view);prev=performance.now()})
   .catch(e=>window.launchError(e.message))
  return
 }
 restart(view)
}
$('drive').onclick=()=>drive(false);$('watch').onclick=()=>drive(true)
if(['0','2','4','6','8'].includes(params.get('rivals')))$('rivals').value=params.get('rivals')
$('rivals').onchange=()=>{rivals=Number($('rivals').value)}
$('rivals').onchange()
$('pause').onclick=()=>setState('paused');$('resume').onclick=()=>setState('drive');$('restart').onclick=()=>restart()
$('again').onclick=()=>restart();$('homeButton').onclick=$('finish-home').onclick=()=>{setState('home');world.reset();update(0)}
window.addEventListener('resize',()=>{resize();$('rotate').hidden=!(mobile&&state!=='home'&&innerHeight>innerWidth)})
window.addEventListener('blur',clearKeys)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='drive')setState('paused')})
function clock(t){return Math.floor(t/60)+':'+(t%60).toFixed(2).padStart(5,'0')}
function finish(){
 const rank=order(cars).indexOf(q)+1
 $('place').textContent=(watch?'AI · ':'')+(rivals?rank+(['','st','nd','rd'][rank]||'th')+' of '+cars.length+' · ':'')+frame(last-.1).seg.title
 let key=(__SCENE_LAB__?'ned-trial-14-':'ned-race-13-')+[mode,first,last,rivals].join('-'),best=Infinity
 try{if(!watch){best=Math.min(+localStorage.getItem(key)||Infinity,q.done);localStorage.setItem(key,best)}}catch{}
 $('finish-time').textContent=clock(q.done)+(Number.isFinite(best)?'   •   Best '+clock(best):'')
 if(garage&&!testing&&!watch&&first===0&&last===end){
  const prizes=garage.finish(q.done)
  if(prizes.length)$('finish-time').append(document.createElement('br'),'Unlocked '+prizes.map(p=>p.name).join(', '))
 }
 setState('finished')
}
const ui=$('minimap').getContext('2d')
function minimap(s){
 const f=frame(s),pt=p=>[72+((p.x-f.x)*Math.cos(f.yaw)-(p.z-f.z)*Math.sin(f.yaw))*.68,93+((p.x-f.x)*Math.sin(f.yaw)+(p.z-f.z)*Math.cos(f.yaw))*.68]
 ui.clearRect(0,0,144,144);ui.lineCap='round';ui.lineWidth=5
 for(const done of [false,true]){
  ui.beginPath()
  for(let j=Math.max(first,s-94);j<=Math.min(last,done?s:s+230);j+=3)ui.lineTo(...pt(frame(j)))
  ui.strokeStyle=done?'#f9c132':'#f5f9ff';ui.stroke()
 }
 for(const c of [...cars].reverse())if(Math.abs(s-c.s)<230){
  ui.beginPath();ui.arc(...pt(frame(c.s,c.x)),c.id?4:6,0,TAU);ui.fillStyle=['#ffd433','#5ab4ff','#ffad06','#ff80cd','#00cd96','#aa84ff','#fff','#7a869e','#41ffea'][c.id];ui.fill()
 }
}
const rand=random(42)
for(let i=0;i<33;i++){
 let drop=document.createElement('i'),n=rand(3,19)
 drop.style.cssText='left:'+rand(0,100)+'%;top:'+rand(0,100)+'%;width:'+n+'px;height:'+n*rand(.88,1.53)+'px'
 $('droplets').append(drop)
}
function simulate(dt){
 if(state!=='drive'||motion.portrait())return
 const raw=Number(!!(keys.arrowright||keys.d||pressed.right))-Number(!!(keys.arrowleft||keys.a||pressed.left))
 const steer=raw===0&&tiltOn&&motion.ready?motion.value:raw
 const gas=!!(keys.arrowup||keys.w||pressed.gas),brake=!!(keys.arrowdown||keys.s||keys[' ']||pressed.brake),reverse=!!(keys.x||pressed.reverse)
 const draw=watch?null:{steer,gas,brake,reverse}
 q.throttle=gas||mode<2?1:0
 acc+=dt
 while(acc>=step&&state==='drive'){
  acc-=step
  if(countdown>0){countdown=Math.max(0,countdown-step);if(!countdown&&tiltOn)motion.centre();continue}
  tick(cars,draw,mode,elapsed,first,last);elapsed+=step
  if(q.done){
   rollout+=step
   if(cars.every(c=>c.done!=null)){
    const tail=Math.max(...cars.map(c=>c.done))
    if(elapsed>=tail+1.95)finish()
   }else if(elapsed-q.done>4){
    for(let n=0;n<9&&cars.some(c=>c.done==null);n++){
     tick(cars,draw,mode,elapsed,first,last);elapsed+=step
    }
   }
  }
 }
}
function update(dt){
 if(!ready)return
 const menu=state==='home'
 if(menu)menuT+=dt
 const s=menu?first+(first===0?564:first===519?49:frame(first).seg.len*.42):Math.min(q.s,last-.001),x=menu?0:q.x,f=frame(s),id=f.seg.id
 stage.film(s,x,f,q.air,{rear:keys.r||pressed.rear,camMode,reduced,state,elapsed,menuT,q})
 titles(s,id,countdown,state==='drive'&&!keys.r&&!pressed.rear,reduced)
 if(!testing&&models.prefetch!==id){models.prefetch=id;castFiles(id,id+3)}
 const moving=menu||state==='drive'&&!countdown&&!motion.portrait()
 // Stream the cavern during the preceding leg. For a direct selection
 // from the menu wait for the model before constructing that chapter.
 if(id>=10&&id<=14&&last>stages[13].start&&!models.balrog){
  if(!stage.monster)loadBalrog().catch(e=>{if(ready&&last>stages[13].start){ready=false;window.launchError(e.message)}})
  if(id===14){
   // Keep the race clock still if a slow connection reaches the entrance
   // before the actor. A new menu selection can still start another leg.
   if(!menu){
    ready=false;$('loading').classList.remove('done')
    stage.monster.then(()=>{prev=performance.now();ready=true;$('loading').classList.add('done')})
     .catch(e=>window.launchError(e.message))
   }
   return
  }
 }
 if(!menu&&castFiles.pending(id)){
  ready=false;$('loading').classList.remove('done')
  castFiles.finish(id).then(()=>{
   prev=performance.now();ready=true;$('loading').classList.add('done')
  })
  return
 }
 world.update(s,menu?menuT:elapsed,moving?dt:0,camera,menu?[]:cars)
 stage.animateFleet({s,f,cars,elapsed:q?.done!=null?q.done+rollout:elapsed,dt,moving,menu,reduced,camMode,finish:last,rear:pressed.rear||keys.r})
 warn(q,id,mode,(!testing||params.has('audioTest'))&&moving?audio:null,!menu&&state==='drive'&&!countdown)
 if(!menu){
  foam(q,elapsed)
  $('lap').textContent=String(id).padStart(2,'0');$('mph').textContent=Math.round(Math.abs(q.speed)*2.23694)
  const rank=order(cars).indexOf(q)+1
  $('preview-name').textContent=(watch?'AI   ·   ':'')+f.seg.title+(rivals?'   ·   '+rank+'/'+cars.length:'')
  startLights();minimap(s);$('timepiece').textContent=clock(q.done??elapsed)
  if(q.incident?.h.key==='bog')splash=reduced?0:marshSpray(q.incident.time)
  else if(!reduced&&(spray(id,f.u)||q.incident?.h.key==='pond'&&q.incident.time>.43&&q.incident.time<.8))splash=.9;else splash=Math.max(0,splash-dt*.82)
  $('droplets').style.opacity=splash;$('droplets').style.transform='translateY('+(1-splash)*5+'%)'
  if((!testing||params.has('audioTest'))&&moving){
   ambience.update(f,q.speed);audio.update(true,q,[11,13,14,21,33].includes(id),false,.31-.042*inside(s))
   river.update(spray(id,f.u)?.85:raft(id,f.u)?.827:0,true)
  }
 }else $('droplets').style.opacity=0
 stage.shadows(s,elapsed,moving,dt)
}
function loop(now){
 let dt=Math.max(0,Math.min(.14,(now-prev)*.001));prev=now
 if(ready&&(state==='drive'||state==='home')){simulate(dt);update(dt);render(dt)}
 requestAnimationFrame(loop)
}
setMode(0);select();q=spawn(0);cars=[q];setState('home')
loadWorld().then(()=>{
 ready=true;update(0);render(0);$('loading').classList.add('done')
 prev=performance.now()
 if(!testing)requestAnimationFrame(loop)
 else window.qa={
  walk(increment=.2){
   const stats={},times=[],lateral=[],passed=[]
   let secs=0,highWater=0,stagePrev=-1,frames=0
   while(state==='drive'&&elapsed<675){
    simulate(increment)
    update(increment)
    const f=frame(Math.min(q.s,last-.001)),id=f.seg.id
    if(id!==stagePrev){times.push([id,+elapsed.toFixed(2)]);stagePrev=id}
    if(!Number.isFinite(camera.position.x+camera.position.y+camera.position.z+q.s+q.x))throw Error('bad transform '+id)
    const p=position(q.s,q.x,1+q.air).project(camera)
    highWater=Math.max(highWater,Math.abs(p.y))
    if(Math.abs(p.x)>.99||Math.abs(p.y)>.99)lateral.push([id,+f.u.toFixed(2),p.x,p.y])
    if(q.air)passed.push(id)
    frames++
   }
   return {state,mode,elapsed:elapsed.toFixed(3),times,offScreen:lateral.slice(0,10),highWater,jumps:[...new Set(passed)],frames,rocks:q.hits,rails:q.rail,edgeTime:q.edgeTime,seed:q.seed}
  },
  hazard(key,hit=false){
   const h=hazards.find(e=>e.key===key)
   q=spawn(0,h.from-(hit?0:26),hit?h.R?h.x:(h.side||1)*(h.edge+.2):0)
   cars=[q];q.speed=18;countdown=0;elapsed=4;watch=false;acc=splash=0
   simulate(hit?.05:0);update(.016);render(.016)
   return q.lastEvent
  },
  stats:()=>({event:q.lastEvent,active:q.incident?.h.key,held:q.lost,stops:q.stops,resets:q.resets,wedged:q.wedged,events:q.events,position:q.s}),
  trips:()=>cars.map(c=>c.trip),
  standings:()=>order(cars).map(({id,x,s,speed,done})=>({id,x,s,speed,done})),forceMode:setMode,
  init:restart,
  raw(k,v){keys[k]=v},
  changeCamera,live(){return {state,elapsed,countdown,steer:q.steer,side:q.side,mode,speed:q.speed,position:q.s,watch,tilt:motion.value}},
 
  get state(){return {state,elapsed,s:q.s,speed:q.speed,x:q.x,stage:frame(Math.min(q.s,last-.001)).seg.id,calls:renderer.info.render.calls,tris:renderer.info.render.triangles}},
  seek(id,u=.42){const g=stages[id-1];q.s=g.start+u*g.len;q.speed=g.len/g.seconds;elapsed=g.seconds*u;splash=0;countdown=0;update(.016);render(.016);return this.state},
  advance(dt,draw=true){simulate(dt);if(draw){update(dt);render(dt)}return this.state},
  test(id,progress){for(let v of fleet)v.nativeGroup.visible=false;return clearance(id,scene,world,camera,progress)},
  cast(){
   const actors=[]
   scene.traverseVisible(o=>{if(o.userData.workshop)actors.push([o.userData.workshop,o.userData.gandalfMotion||o.userData.motion||o.userData.action])})
   return actors
  },
  sizes(){return Object.entries(models).map(([k,m])=>[k,new THREE.Box3().setFromObject(m).getSize(new THREE.Vector3()).toArray()])}
 }
}).catch(e=>{ready=false;console.error(e);window.launchError(e?.message)})
