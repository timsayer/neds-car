import * as T from '../three.js';
import {makeKart} from '../kart.js';
import {features} from '../courses.js';
import {frame,gap,finish,air,raft,clamp,ease,crossings,gates} from './route.js';
import {tick,step,spawn,order,recover,pace} from './race.js';
import {group,box,cone,ball,merge} from './kit.js';
import {world} from './world.js?v=2';
import {water} from './water.js';
import {garden} from './garden.js';
import {riders} from './riders.js';
import {wildlife} from './wildlife.js';
import {foundry} from './foundry.js';
import {sound} from './sound.js';
const $=id=>document.getElementById(id),audio=sound(),screen=$('screen');
const scene=new T.Scene(),camera=new T.PerspectiveCamera(58,2,.14,248);
scene.fog=new T.Fog(0xd6e7e3,64,240);
let renderer;
try{renderer=new T.WebGLRenderer({canvas:screen,antialias:true,powerPreference:'high-performance'})}
catch(e){$('start').textContent='Enable WebGL 2 to drive';throw e}
const effects=[world,water,riders,garden,wildlife,foundry].map(fn=>fn(scene));
const colours=['#ff7346','#4d9cff','#44cf9b','#ffcb4a','#c491fa'];
const paint=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
const shadow=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2});
// The main game's real driver, body and wheel rigs use interleaved paint batches.
function kart(id,body){
 if(id>=2){
  const root=group(scene),body=group(root),hue=colours[id],wheels=[];
  box(body,hue,0,.52,0,1.72,.64,2.55);
  box(body,0x242439,0,.29,0,1.8,.14,2.68);
  box(body,0xffeabc,0,.862,-.8,.32,.08,1);
  box(body,hue,0,1.04,1.11,1.92,.13,.49);
  box(body,0x211f32,0,.6,1.28,1.46,.37,.12);
  for(const k of [-1,1]){
   box(body,0xff5c35,k*.51,.64,1.36,.31,.18,.11);
   box(body,0xffe4ad,k*.48,.63,-1.28,.32,.18,.1);
   box(body,0x25253c,k*.67,.83,1.1,.1,.41,.13);
   for(const z of [-.86,.84]){
    const q=group(root,k*.9,.364,z);wheels.push(q);
    cone(q,0x191a29,0,0,0,.37,.37,.32,12).rotation.z=Math.PI/2;
    cone(q,0xa7b4bd,k*.166,0,0,.25,.25,.034,10).rotation.z=Math.PI/2;
    box(q,hue,k*.19,0,0,.04,.39,.078);merge(q)
   }
  }
  ball(body,0x2a3755,0,1.02,0,.44,.44,.42);
  ball(body,hue,0,1.61,.12,.52,.53,.52);
  ball(body,0x162243,0,1.61,-.08,.53,.23,.45);
  ball(body,0x312f2b,0,.024,0,1.12,.014,1.46);merge(body);
  return {root,animate(dt,v,steer){for(const w of wheels)w.rotation.x-=v*dt/.37;body.rotation.z=steer*.05}}
 }
 const model=makeKart(scene,[id,body,id,0,0,0,0,0,0,id,0,id+1],id!==0),nodes=[];
 model.root.traverse(o=>{if(o.data)nodes.push(o)});
 for(const o of nodes){
  const {v,idx,sh}=o.data;
  for(const ix of [idx,sh]){
   if(!ix.length)continue;
   const g=new T.BufferGeometry(),buf=new T.InterleavedBuffer(v,11);
   g.setAttribute('position',new T.InterleavedBufferAttribute(buf,3,0));
   g.setAttribute('normal',new T.InterleavedBufferAttribute(buf,3,3));
   const color=[],c=new T.Color();
   for(let j=0;j<v.length;j+=11){
    c.setRGB(v[j+6]/255,v[j+7]/255,v[j+8]/255,T.SRGBColorSpace);
    color.push(c.r,c.g,c.b);if(ix===sh)color.push(v[j+10])
   }
   g.setAttribute('color',new T.Float32BufferAttribute(color,ix===sh?4:3));
   g.setIndex(new T.BufferAttribute(ix,1));o.add(new T.Mesh(g,ix===sh?shadow:paint))
  }
 }
 return model
}
const models=new Map();
function modelFor(id,body){
 const key=id+'-'+body;if(!models.has(key))models.set(key,kart(id,body));
 return models.get(key)
}
features[1].slice(1).forEach((name,i)=>$('vehicle').add(new Option(name,i)));
const query=new URLSearchParams(location.search);
if(query.get('watch')==='1')$('control').selectedIndex=3;
if([...$('stage').options].some(o=>o.value===query.get('start')))$('stage').value=query.get('start');
$('low').checked=matchMedia('(prefers-reduced-motion: reduce)').matches;
let expert=false,running=false,cars=[],mode=1,manual=false,players=1,demo=false,tilt=false,zero,angle=0,low=false,
 startAt=0,clock=0,countdown=0,acc=0,last=performance.now(),frames=0,fps=0,fpsTime=last,scale=1;
const keys={},clear=()=>{for(const k in keys)keys[k]=false;document.querySelectorAll('.held').forEach(e=>e.classList.remove('held'))};
window.addEventListener('keydown',e=>{
 if(!running)return;
 if(e.code==='Escape'||e.code==='KeyP')pause();
 if(!e.repeat&&e.code==='KeyR')recover(cars[0]);
 if(!e.repeat&&e.code==='KeyF'&&players===2)recover(cars[1]);
 keys[e.code]=true
});
window.addEventListener('keyup',e=>keys[e.code]=false);
for(const btn of document.querySelectorAll('[data-key]')){
 btn.onpointerdown=e=>{e.preventDefault();btn.setPointerCapture(e.pointerId);btn.classList.add('held');keys[btn.dataset.key]=true};
 btn.onlostpointercapture=btn.onpointercancel=btn.onpointerup=()=>{btn.classList.remove('held');keys[btn.dataset.key]=false}
}
window.addEventListener('deviceorientation',e=>{
 if(!tilt||!running||e.beta==null)return;
 const rotation=window.screen.orientation?.angle??window.orientation??0;
 const raw=rotation===90?e.beta:rotation===270||rotation===-90?-e.beta:e.gamma;
 if(raw==null)return;
 if(zero==null)zero=raw;
 const x=(raw-zero+540)%360-180;
 angle=Math.sign(x)*clamp((Math.abs(x)-3)/23)
});
function input(i){
 const [l,r,a,b]=i?['KeyA','KeyD','KeyW','KeyS']:['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'];
 const steer=keys[l]||keys[r]?Number(!!keys[r])-Number(!!keys[l]):!i&&tilt?angle:0;
 return {steer:steer*(expert?1:.82),gas:!manual||keys[a],brake:keys[b]}
}
function resize(){
 const ratio=Math.min(devicePixelRatio,Math.sqrt((low?520000:1250000)/(innerWidth*innerHeight)))*scale;
 renderer.setSize(Math.floor(innerWidth*ratio),Math.floor(innerHeight*ratio),false);
 if(!running&&cars.length)draw(0)
}
addEventListener('resize',resize);
function grid(selection,preview=false){
 for(const m of models.values())m.root.visible=false;
 const pair=selection>=2&&selection<=5,which=selection%2,span=crossings[selection>=4?2:0];
 // Stagger only the two practice starting grids so the other layer enters the
 // camera frustum. From the start signal both competitors drive independently.
 startAt=pair?span[which]-(which?56:87):selection;
 cars=Array.from({length:preview?1:pair?2:5},(_,i)=>{
  const s=pair&&i?span[1-which]-56:startAt-5*Math.floor(i/2);
  const c=spawn(i,s,i%2?2.25:-2.25),model=modelFor(i,i?[0,1,2,0,2][i]:+$('vehicle').value);
  c.model=model;c.root=model.root;c.root.visible=true;return c
 })
}
function view(c,index,dt){
 const s=c.s,f=frame(s),back=frame(s-8.35,c.x*.79);
 const {width:w,height:h}=screen,ht=Math.floor(h/players),y=index?0:h-ht;
 renderer.setViewport(0,y,w,ht);renderer.setScissor(0,y,w,ht);
 camera.aspect=w/ht;camera.fov=players===2?53:58;
 camera.position.set(back.x,back.y+4.18+air(s)*.58+raft(s)*.38,back.z);
 const look=frame(s+15);
 const flight=ease(gap-66,gap-4,s)*ease(gap+56,gap+6,s);
 camera.position.y+=flight*2.6;
 const arc=ease(2560,2620,s)*ease(3070,2980,s);
 const bias=ease(114,161,s)*ease(236,204,s);
 const left=ease(1430,1490,s)*ease(1580,1538,s)+ease(1930,1990,s)*ease(2080,2038,s);
 const yaw=(frame(s-6).yaw+2*f.yaw+look.yaw)/4-.305*arc-.25*bias+.22*left;
 camera.fov+=flight*13+arc*13+bias*6+left*8;
 const pitch=Math.atan((look.y-back.y)/23)-.175-flight*.215+arc*.059+left*.052;
 camera.rotation.order='YXZ';camera.rotation.set(pitch,yaw,0);camera.updateProjectionMatrix();
 for(const other of cars){
  const a=frame(other.s,other.x),z=air(other.s);
  other.root.position.set(a.x,a.y+z+raft(other.s)*.38+.042,a.z);
  other.root.rotation.order='YXZ';
  other.root.rotation.set(Math.atan(a.slope)+.5*(air(other.s+1)-air(other.s-1)),a.yaw-other.side*.013,-other.steer*.026);
  other.root.visible=other===c||other.done===null&&other.root.position.distanceToSquared(camera.position)<180**2;
  if(index===0)other.model.animate(dt,other.speed,other.steer,clock,false,false)
 }
 for(const fx of effects)fx({s,time:clock,low,cars},camera);
 renderer.render(scene,camera)
}
const map=$('map').getContext('2d'),path=new Path2D();
function point(s){const f=frame(s);return [346+f.x*.249,170+f.z*.249]}
for(let i=0;i<=finish;i+=3)path.lineTo(...point(i));
function draw(dt){
 renderer.setScissorTest(true);view(cars[0],0,dt);
 if(players===2)view(cars[1],1,dt);
 const rank=order(cars),c=cars[0];
 for(let i=0;i<players;i++){
  const a=cars[i];$(i?'second':'meter').textContent=(i?'P2  ':'')+(1+rank.indexOf(a))+'/'+cars.length+'　'+(a.done!==null?'Finish':Math.round(a.speed*2.237)+' mph')
 }
 $('time').textContent=(c.done??clock).toFixed(2)+' s';
 $('bar').style.width=(c.s/finish*100)+'%';
 $('count').textContent=countdown>0?Math.ceil(countdown):clock<.58?'GO':'';
 $('perf').textContent=fps+' fps · '+Math.round(c.s)+' m · gate '+c.gate+'/'+(gates.length-1)+' · rails '+c.rail+' · rocks '+c.hits+' · '+renderer.info.render.calls+' draws';
 if(players===1){
  map.clearRect(0,0,400,185);map.lineJoin='round';map.strokeStyle='#0c202cd9';map.lineWidth=15;map.stroke(path);
  map.strokeStyle='#fff9da';map.lineWidth=7;map.stroke(path);
  for(const a of [...cars].reverse()){
   map.beginPath();map.arc(...point(a.s),a.id?7:11,0,Math.PI*2);map.fillStyle=colours[a.id];map.fill();map.lineWidth=3;map.strokeStyle='#132531';map.stroke()
  }
 }
}
function pause(complete=false){
 running=false;clear();audio.stop();$('menu').hidden=false;$('hud').hidden=true;
 $('title').textContent=complete?'Finish':'Paused';$('resume').hidden=complete;$('start').textContent='Restart';
 $('intro').textContent=complete?cars.slice(0,players).map((c,i)=>'P'+(i+1)+' placed '+(order(cars).indexOf(c)+1)+' of '+cars.length+' in '+c.done.toFixed(2)+' s').join(' · '):'Resume here or choose a fresh starting point.'
}
function enter(){
 clear();zero=null;angle=0;running=true;last=performance.now();acc=0;frames=0;fpsTime=last;
 $('menu').hidden=true;$('hud').hidden=false;$('perf').hidden=!$('stats').checked;
 $('second').hidden=players===1;$('map').hidden=players===2;
 for(const e of document.querySelectorAll('.pad'))e.hidden=players===2||demo;
 $('go').hidden=!manual;$('recover').hidden=demo;
 if(!$('mute').checked)audio.start();
 low=$('low').checked;scale=1;resize()
}
async function start(){
 const control=$('control').selectedIndex;
 tilt=control===1;demo=control===3;players=control===2?2:1;
 if(tilt&&window.DeviceOrientationEvent?.requestPermission){
  try{tilt=await DeviceOrientationEvent.requestPermission()==='granted'}catch{tilt=false}
 }
 mode=Math.min(2,$('pace').selectedIndex);manual=$('pace').selectedIndex>=2;expert=$('pace').selectedIndex===3;
 clock=0;countdown=3;grid(+$('stage').value);enter()
}
$('control').onchange=()=>{$('help').textContent=[
 'Steer with ◀ ▶ or arrow keys. Hold ↑ in manual. R recovers and Esc pauses.',
 'Hold your phone level at the start to calibrate. Use touch if the sensor is unavailable.',
 'Landscape keyboard. P1 uses arrows and R. P2 uses WASD and F. Esc pauses both.',
 'Watch the AI follow the same driving rules. Pause to choose another test.'
][$('control').selectedIndex]};
$('pause').onclick=()=>pause();$('recover').onclick=()=>recover(cars[0]);
$('start').onclick=start;$('resume').onclick=enter;
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)pause()});
window.addEventListener('blur',()=>{if(running)pause()});
function advance(dt){
 if(!running)return;
 const wait=Math.min(dt,countdown);countdown-=wait;acc+=dt-wait;
 const inputs=demo?[]:players===2?[input(0),input(1)]:[input(0)];
 while(acc>=step){
  tick(cars,inputs,mode,clock);clock+=step;acc-=step;
  if(cars.slice(0,players).every(c=>c.done!==null))break
 }
 draw(dt);audio.update(cars[0].s,cars[0].speed,true,$('mute').checked);
 if(cars.slice(0,players).every(c=>c.done!==null))pause(true)
}
function loop(now){
 if(running&&!query.has('test')){
  const dt=clamp((now-last)/1000,0,.5);last=now;
  advance(dt);frames++;
  if(now-fpsTime>1300){
   fps=Math.round(frames*1000/(now-fpsTime));frames=0;fpsTime=now;
   if(fps<32&&scale>.66){scale*=.85;resize()}
  }
 }
 requestAnimationFrame(loop)
}
// Standalone lab only. These controls never appear on scored routes.
if(query.has('test'))window.lab={advance,start,draw,seek(s,x=0){
 cars[0].s=s;cars[0].x=x;cars[0].speed=pace[mode];clock=s/pace[mode];countdown=0;draw(0)
},get state(){return {clock,running,countdown,cars:cars.map(({root,model,...c})=>c),calls:renderer.info.render.calls,tri:renderer.info.render.triangles}}};
grid(194,true);cars[0].x=0;
T.DefaultLoadingManager.onLoad=()=>{if(!running)draw(0)};
resize();$('start').textContent='Start run';$('start').disabled=false;
requestAnimationFrame(loop);
