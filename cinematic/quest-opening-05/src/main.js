import {feedback,setback} from './course-cues.js'
import {hazards} from './hazards.js'
const warn=feedback()
import {quake} from './route.js'
import {rig} from './approved.js'
import {loadScenery} from './scenery.js'
import {workshops} from './workshop.js'
import {titleSequence} from './titles.js'
const titles=titleSequence()
import {fitScreen} from './tilt.js'
import {score} from './soundscape.js'
const ambience=score()
import {inside,deckHalfLength,table} from './opening.js'
import {direct,compose} from './director.js'
import {clearance} from './clearance.js'
import './style.css';
import './race.css';
import './preview.css';
import {newMotion} from '@legacy/drive.js';
import {makeKart} from '@legacy/kart.js';
import {journeyGarage} from './journey-garage.js';
import {sound} from '@legacy/sound.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { EffectComposer, RenderPass, EffectPass, BloomEffect, VignetteEffect, ToneMappingEffect, ToneMappingMode } from 'postprocessing';

const $=id=>document.getElementById(id), TAU=Math.PI*2, clamp=THREE.MathUtils.clamp;

const params=new URLSearchParams(location.search), testing=params.has('test');
const garage=document.body.hasAttribute('data-journey')?journeyGarage():null;
const v=(x,y,z)=>new THREE.Vector3(x,y,z);
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(69,innerWidth/innerHeight,.13,272);
let renderer;
try{renderer=new THREE.WebGLRenderer({antialias:!testing,powerPreference:'high-performance',preserveDrawingBuffer:testing});}catch(e){window.launchError('3D graphics are unavailable. Open this link in Chrome or Safari with WebGL 2 enabled.');throw e;}
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.setClearColor(0x273b36);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.setSize(innerWidth,innerHeight);$('game').appendChild(renderer.domElement);
const mobile=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;document.body.classList.toggle('mobile',mobile);let high=!mobile&&!params.has('mobile'),composer=null;
function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio,high?1.39:Math.min(1,1440/innerWidth)));renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();composer?.setSize(innerWidth,innerHeight)}
function setupComposer(){composer?.dispose();composer=null;if(high){renderer.toneMapping=THREE.NoToneMapping;composer=new EffectComposer(renderer,{frameBufferType:THREE.HalfFloatType,multisampling:0});composer.addPass(new RenderPass(scene,camera));composer.addPass(new EffectPass(camera,new BloomEffect({intensity:.39,luminanceThreshold:1.05,luminanceSmoothing:.25,mipmapBlur:true,radius:.62}),new VignetteEffect({offset:.26,darkness:.27}),new ToneMappingEffect({mode:ToneMappingMode.ACES_FILMIC})));}else renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=.93;renderer.shadowMap.enabled=true;sun.shadow.mapSize.set(high?2048:1024,high?2048:1024);sun.shadow.map?.dispose();sun.shadow.map=null;renderer.shadowMap.needsUpdate=true;resize();$('quality').textContent=$('quality-home').textContent='Graphics: '+(high?'High':'Mobile');}
scene.fog=new THREE.FogExp2(0x546f77,.0105);
const skyLight=new THREE.HemisphereLight(0x91b9ef,0x6b694d,1.65);scene.add(skyLight);
const sun=new THREE.DirectionalLight(0xffe1ab,1.7);sun.position.set(37,57,-29);sun.target.position.set(0,0,-4);sun.castShadow=true;sun.shadow.camera.left=-39;sun.shadow.camera.right=39;sun.shadow.camera.top=39;sun.shadow.camera.bottom=-39;sun.shadow.camera.near=1;sun.shadow.camera.far=190;sun.shadow.bias=-.00038;sun.shadow.normalBias=.11;scene.add(sun,sun.target);
setupComposer();
const mgr=new THREE.LoadingManager();mgr.onProgress=(url,n,total)=>{$('loadmsg').textContent='Preparing scenery · '+n+' / '+total};
const textures=new THREE.TextureLoader(mgr),gltf=new GLTFLoader(mgr).setMeshoptDecoder(MeshoptDecoder);
const tex=async(name,srgb)=>{const t=await loadScenery('tex/'+name+'.jpg',url=>textures.loadAsync(url));t.wrapS=t.wrapT=THREE.RepeatWrapping;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t};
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
$('quality').onclick=$('quality-home').onclick=()=>{high=!high;setupComposer();if(ready)render(0);};
for(const name of ['left','right','gas','brake','reverse','rear']){const el=$(name);el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);pressed[name]=true;el.classList.add('down')});for(const ev of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(ev,()=>{pressed[name]=false;el.classList.remove('down')})}
window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowleft','arrowright','arrowup','arrowdown',' ','w','a','s','d','r','c','escape'].includes(k))e.preventDefault();if(!e.repeat){if(k==='c')changeCamera();if(k==='escape'&&(state==='paused'||state==='drive'))setState(state==='paused'?'drive':'paused')}keys[k]=true});
window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
import {berth,swell} from './ferry.js'
import {frame,stages,at,end,windowed,raft,spray,ease,mix,TAU as circle} from './route.js'
import {tick,spawn,order,step,grid} from './race.js'
import {show} from './story.js'
import {lights} from './light.js'
import {sprayFX} from './water.js'
import {brookAmbience} from './brook.js'
import {group,anchor,bake,box,rod,cone,V,solid,random} from './kit.js'
let state='home',mode=0,ready=false,watch=false,muted=false,tiltOn=false,camMode=0,elapsed=0,acc=0,prev=0,first=0,last=end,rivals=2,world,light,cars=[],q,menuT=0,splash=0
let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function reduce(){
 document.body.classList.toggle('reduced',reduced)
 $('reduce').textContent='Reduced motion '+(reduced?'on':'off')
}
$('reduce').onclick=()=>{reduced=!reduced;reduce()};reduce()
const audio=sound(),motion=fitScreen(newMotion(),mobile,screenChanged),river=brookAmbience(),keys={},pressed={},foam=sprayFX(scene)
const maps={},models={},fleet=[]
const castFiles=workshops(gltf,models)
let monster
function loadBalrog(){
 return monster??=rig(gltf,'balrog-v2',14).then(asset=>models.balrog=asset).catch(e=>{monster=null;throw e})
}
async function loadWorld(){
 const startId=+starts.value||1
 const loadedCast=castFiles(testing?1:startId,testing?39:startId+1)
 const needBridge=testing||(last>stages[13].start&&+starts.value>=11&&+starts.value<=14)
 const cast=Promise.all([rig(gltf,'grey-v2',11),rig(gltf,'white-v1',9),needBridge?loadBalrog():null])
 const names=['rowan','iris','hill-home','cart','birthday-host','young-traveller','gardener','lantern-keeper','fiddler','pavilion','banquet']
 const [[grey,white],[grass,gn,dirt,dn,wood,wn,stone,sn,hdr,...figures]]=await Promise.all([cast,Promise.all([
 tex('grass-color',true),tex('grass-normal',false),tex('road-color',true),tex('road-normal',false),tex('wood-color',true),tex('wood-normal',false),
 tex('stone-color',true),tex('stone-normal',false),loadScenery('tex/sky.hdr',url=>new RGBELoader(mgr).loadAsync(url)), ...names.map(name=>loadScenery('models/'+name+'.glb',url=>gltf.loadAsync(url)))])])
 await loadedCast
 models['grey-wanderer']=grey.scene
 models.white=white
 Object.assign(maps,{grass,gn,dirt,dn,wood,wn,stone,sn})
 for(const [i,m] of figures.entries()){
  models[names[i]]=m.scene
 
  if(['hill-home','cart','banquet','pavilion'].includes(names[i]))m.scene.traverse(o=>{
   if(!o.isMesh)return
   o.castShadow=o.receiveShadow=true
   const m=o.material,n=m.name;m.side=THREE.DoubleSide
   if(n==='Turf'){m.map=grass;m.normalMap=gn;m.normalScale.set(.5,.5);m.color.setHex(0x83bc6d)}
   else if(n.startsWith('Shale')){m.map=stone;m.normalMap=sn;m.normalScale.set(.65,.65);m.color.setHex(0xded4af)}
   else if(n.startsWith('Oak')||n.startsWith('Green paint')){m.normalMap=wn;m.normalScale.set(.35,.35);if(n.startsWith('Oak')){m.map=wood;m.color.multiplyScalar(1.3)}}
   if(n==='Amber lamplight'){m.color.setHex(0xffcd8e);m.emissive.setHex(0xffb956);m.emissiveIntensity=1.7}
  })
 }
 for(let i=0;i<3;i++)fleet.push(vehicle(i))
 world=show(scene,maps,models);light=lights(scene,skyLight,sun,hdr)
}
function vehicle(id){
 const nativeGroup=group(scene)
 const kart=makeKart(nativeGroup,id?[id%5,0,[0,1,3,5,2,4,6,7,9][id],id%4,0,0,0,0,id%3,id%5,0,(id+1)%5]:garage?.design,id>0)
const stockNodes=[];kart.root.traverse(o=>{if(o.geo||o.data)stockNodes.push(o)});
const rgb=new THREE.Color();
for(const o of stockNodes){
 let geo,mat;
 if(o.geo){geo=o.geo;if(Array.isArray(o.color)){geo=geo.clone();const cc=[];for(const c of o.color){rgb.setHex(c);cc.push(rgb.r,rgb.g,rgb.b)}geo.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.65})}else mat=new THREE.MeshStandardMaterial({color:o.color??0xffffff,roughness:1-Math.min(.75,o.gloss??0)})}
 else if(o.data.idx.length){const data=o.data.v,pp=[],nn=[],cc=[];for(let j=0;j<data.length;j+=11){pp.push(...data.slice(j,j+3));nn.push(...data.slice(j+3,j+6));rgb.setRGB(data[j+6]/255,data[j+7]/255,data[j+8]/255,THREE.SRGBColorSpace);cc.push(rgb.r,rgb.g,rgb.b)}geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pp,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(nn,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));geo.setIndex(new THREE.BufferAttribute(o.data.idx,1));mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.64})}
 if(geo){const part=new THREE.Mesh(geo,mat);part.receiveShadow=true;o.add(part)}
}
// Soft tyre contact follows the exact road frame (including bridge ramps).
const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=64;
const shc=shadowCanvas.getContext('2d'),shg=shc.createRadialGradient(32,32,2,32,32,32);
shg.addColorStop(0,'rgba(5,7,5,.88)');shg.addColorStop(.53,'rgba(5,7,5,.60)');shg.addColorStop(1,'rgba(5,7,5,0)');shc.fillStyle=shg;shc.fillRect(0,0,64,64);
const shadowTex=new THREE.CanvasTexture(shadowCanvas);
const tireShadow=new THREE.Mesh(new THREE.PlaneGeometry(1.63,2.05).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:shadowTex,transparent:true,opacity:.89,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}));nativeGroup.add(tireShadow);
 const boat=group(nativeGroup)
 for(let j=-3;j<=3;j++)cone(boat,j%2?0xa26132:0x734127,j*.444,-.19,0,.245,.245,4.2).rotation.x=Math.PI/2
 for(let j=-3;j<=3;j++)box(boat,j%2?0xb98851:0xcf9e66,0,.013,j*.5,3.43,.12,.48)
 for(let k of [-1,1])for(let z of [-1.62,1.62])cone(boat,0x643620,k*1.55,.18,z,.14,.14,.7)
 bake(boat)
 const web=group(nativeGroup)
 for(let j=0;j<8;j++){
  const y=.3+j*.154
  rod(web,0xe7ebff,[-1.23,y,1.36],[1.23,1.93-y,1.39],.036,5)
  for(const k of [-1,1])rod(web,0xb2bcd2,[k*1.22,y,1.37],[k*1.09,1.95-y,-1.29],.027,5)
 }
 bake(web);web.visible=false
 return {nativeGroup,boat,tireShadow,kart,web}
}
const starts=$('start'),dest=$('dest')
for(const g of stages)starts.add(new Option(String(g.id).padStart(2,'0')+' · '+g.title,g.id))
starts.value=String(clamp(Math.floor(+params.get('stage')||1),1,39))
if(['0','6','10','14','17','20','21','22','25','28','29','31','32','33','34','39'].includes(params.get('finish')))dest.value=params.get('finish')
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
 watch=spectator;select();elapsed=acc=splash=0;beat='';countdown=3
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
 if(!testing&&!models['ready'+id]){
  ready=false;$('loading').classList.remove('done')
  castFiles(id,id+1).then(()=>{models['ready'+id]=true;ready=true;$('loading').classList.add('done');begin(view)})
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
 let key='ned-race-13-'+[mode,first,last,rivals].join('-'),best=Infinity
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
function position(s,x,h=0){const f=frame(s,x,h);return v(f.x,f.y,f.z)}
function film(s,x,f,air,dt){
 const rear=keys.r||pressed.rear,hi=camMode===1,cockpit=camMode===2&&!rear
 const {angle,aim,zoom}=direct(f)
 const narrow=1-ease(1.33,1.96,camera.aspect)
 const active=!reduced&&state!=='home'&&camMode===0&&!rear
 const view=active?angle:0
 camera.fov=(hi?66:67)+q.speed*.052+(active?zoom+3.3*narrow:0)
 const afloat=active&&f.seg.id===2?windowed(f.u,.418,.637,.073):0
 const up=hi?8.1:5.62+4.61*afloat,dist=hi?12:10.61+2.01*afloat
 let target=position(s+13,x*.77,2.31)
 const side=v(Math.cos(f.yaw),0,-Math.sin(f.yaw)),forward=v(-Math.sin(f.yaw),0,-Math.cos(f.yaw))
 if(active){
  target.y+=aim
  target.addScaledVector(side,Math.sin(view)*13)
  target.addScaledVector(forward,(Math.cos(view)-1)*13)
 }
 if(rear){camera.position.copy(position(s+3,x,3.32));target=position(s-17,x,1.37)}
 else if(cockpit){camera.position.copy(position(s+.4,x,1.47+air));target=position(s+15,x,1.66+air*.5);camera.fov=78}
 else {
  let back=position(s-dist,x*.84,up+air*.61)
  back.y=mix(back.y,f.y+up+air*.61,.43)
  if(active){
   const curved=Math.min(1,Math.abs(view)*2)
   const into=position(s,x*.84,up+air*.61).addScaledVector(forward,-dist*Math.cos(view)).addScaledVector(side,-dist*Math.sin(view)*.79)
   into.y=back.y
   back.lerp(into,curved)
  }
  camera.position.copy(back)
 }
 // Look back across the wake while the cable holds the boat on course.
 if(active&&f.seg.id===2){
  const glance=windowed(f.u,.445,.495,.067),a=glance*2.78
  camera.position.lerp(position(s-12.6*Math.cos(a),x*.74+12.6*Math.sin(a),7.7+glance*1.77),ease(0,.29,glance))
  target.lerp(position(s+10*Math.cos(a)-glance*4,-2*glance,2.32),ease(0,.29,glance))
 }
 // Take the camera through the aperture before changing back to a chase view.
 const tunnel=inside(s)
 if(tunnel&&!rear&&!cockpit){
  camera.position.lerp(position(s-4.19,x*.68,2.39),tunnel)
  target.lerp(position(s+5.65,x*.34,1.33),tunnel)
  camera.fov=mix(camera.fov,76,tunnel)
 }else if(tunnel&&cockpit)target.lerp(position(s+6,x*.61,1.46),tunnel)
 if(state==='home'){
  camera.position.copy(position(s-18,-6,7.7+.54*Math.sin(menuT*.29)))
  target=position(s+12,0,4.5);camera.fov=54
 }
 if(active)compose(camera,target,f,x,side,forward)
 if(!cockpit&&!rear){
  // Rise clear of the table on exit. Keep steering space in front of a
  // hazard and follow the falling kart without placing the lens below ground.
  const lift=windowed(s,table-3,table+13,10)
  camera.position.y+=lift*3.18
  if(q.incident?.h.back&&q.incident.h.key!=='web'){
   const fall=setback(q,reduced),p=position(s,fall.x,fall.y+.7)
   const w=ease(0,.42,q.incident.time)
   camera.position.lerp(position(s-8.1,q.incident.h.key==='rim'?-11.5:x*.59,9.32),w)
   target.lerp(p,w)
  }
 }
 const shock=active?quake(f):0
 if(shock){
  camera.position.addScaledVector(side,.123*shock*(Math.sin(elapsed*32)+.47*Math.sin(elapsed*59)))
  camera.position.y+=shock*(.166*Math.cos(43*elapsed)+.071*Math.sin(73*elapsed))
 }
 camera.lookAt(target)
 if(active)camera.rotateZ(f.bank*.29+.009*shock*Math.sin(elapsed*24))
 camera.updateProjectionMatrix();camera.updateMatrixWorld()
 // Fit the driver's seat inside the bottom margin at the steepest
 // switchbacks. Cockpit, rear and manual high views keep their lenses.
 if(active&&!q.incident){
  // Fit the rear contact patch as well as the helmet on tight switchbacks.
  const ndc=position(s,x,1+air).project(camera)
  const edge=Math.min(ndc.y,position(s-1.52,x,.04+air).project(camera).y)
  if(edge<-.91){
   const pitch=Math.atan(-edge*Math.tan(camera.fov*Math.PI/360))
   camera.rotateX(Math.atan(.91*Math.tan(camera.fov*Math.PI/360))-pitch)
   camera.updateMatrixWorld()
  }
 }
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
  if(q.done)finish()
 }
}
function update(dt){
 if(!ready)return
 const menu=state==='home'
 if(menu)menuT+=dt
 const s=menu?first+(first===0?564:first===519?49:frame(first).seg.len*.42):Math.min(q.s,last-.001),x=menu?0:q.x,f=frame(s),id=f.seg.id
 film(s,x,f,q.air,dt)
 titles(s,id,countdown,state==='drive'&&!keys.r&&!pressed.rear,reduced)
 if(!testing&&!models['prefetch'+id]){models['prefetch'+id]=true;castFiles(id,id+3)}
 const moving=menu||state==='drive'&&!countdown&&!motion.portrait()
 // Stream the cavern during the preceding leg. For a direct selection
 // from the menu wait for the model before constructing that chapter.
 if(id>=10&&id<=14&&last>stages[13].start&&!models.balrog){
  if(!monster)loadBalrog().catch(e=>{if(ready&&last>stages[13].start){ready=false;window.launchError(e.message)}})
  if(id===14){
   // Keep the race clock still if a slow connection reaches the entrance
   // before the actor. A new menu selection can still start another leg.
   if(!menu){
    ready=false;$('loading').classList.remove('done')
    monster.then(()=>{prev=performance.now();ready=true;$('loading').classList.add('done')})
     .catch(e=>window.launchError(e.message))
   }
   return
  }
 }
 world.update(s,menu?menuT:elapsed,moving?dt:0,camera,menu?[]:cars)
 for(let i=0;i<fleet.length;i++){
  const {nativeGroup,kart,tireShadow,boat,web}=fleet[i],c=cars[i]
  nativeGroup.visible=Boolean(!menu&&c&&(i===0||c.done===null)&&Math.abs(s-c.s)<190)
  if(!nativeGroup.visible)continue
  const effect=setback(c,reduced),a=frame(c.s,effect.x,effect.y),aboard=raft(a.seg.id,a.u)
  const ferry=aboard&&a.seg.id===2&&Math.abs(c.s-a.seg.start-berth(a.seg,(s-a.seg.start)/a.seg.len))<=deckHalfLength+.22
  const height=ferry?swell(f.u,elapsed):aboard?.086+.068*Math.sin(elapsed*5+i):0
  const jolt=Math.sin(Math.PI*c.jolt/.245)
  kart.root.position.set(a.x,a.y+.036+height+jolt*.169,a.z)
  kart.root.rotation.set(a.pitch,a.yaw-c.heading*.76+effect.spin,a.bank+effect.roll+(aboard&&!ferry?.034*Math.sin(elapsed*4):jolt*c.recoil*.021),'YXZ')
  kart.ride(c,a);kart.animate(moving?dt:0,c.speed,clamp(c.steer+a.k*4,-1,1),elapsed,false,i===0&&camMode===2&&!(pressed.rear||keys.r))
  web.visible=c.incident?.h.key==='web'
  if(web.visible){
   web.position.copy(kart.root.position);web.quaternion.copy(kart.root.quaternion)
   web.scale.setScalar(1+.12*(1-ease(0,.31,c.incident.time)))
  }
  tireShadow.visible=!c.incident?.h.back
  tireShadow.position.set(a.x,a.y+.022+height,a.z);tireShadow.rotation.set(a.pitch,a.yaw,a.bank,'YXZ')
  boat.visible=aboard&&!ferry;boat.position.set(a.x,a.y+height-.086,a.z);boat.rotation.set(a.pitch,a.yaw,Math.sin(elapsed*4)*.034,'YXZ')
 }
 warn(q,id,mode,(!testing||params.has('audioTest'))&&moving?audio:null,!menu&&state==='drive'&&!countdown)
 if(!menu){
  foam(q,elapsed)
  $('lap').textContent=String(id).padStart(2,'0');$('mph').textContent=Math.round(Math.abs(q.speed)*2.23694)
  const rank=order(cars).indexOf(q)+1
  $('preview-name').textContent=(watch?'AI   ·   ':'')+f.seg.title+(rivals?'   ·   '+rank+'/'+cars.length:'')
  startLights();minimap(s);$('timepiece').textContent=clock(elapsed)
  if(!reduced&&(spray(id,f.u)||['pond','bog'].includes(q.incident?.h.key)&&q.incident.time>.43&&q.incident.time<.8))splash=.9;else splash=Math.max(0,splash-dt*.82)
  $('droplets').style.opacity=splash;$('droplets').style.transform='translateY('+(1-splash)*5+'%)'
  if((!testing||params.has('audioTest'))&&moving){
   ambience.update(f,q.speed);audio.update(true,q,[11,13,14,21,33].includes(id),false,.31-.042*inside(s))
   river.update(spray(id,f.u)?.85:raft(id,f.u)?.827:0,true)
  }
 }else $('droplets').style.opacity=0
 if(light(s,camera,elapsed,high)||moving&&high&&Math.floor((elapsed-dt)*20)!==Math.floor(elapsed*20))renderer.shadowMap.needsUpdate=true
}
function render(dt){if(composer)composer.render(dt);else renderer.render(scene,camera)}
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
   while(state==='drive'&&elapsed<650){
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
   scene.traverseVisible(o=>{if(o.userData.workshop)actors.push([o.userData.workshop,o.userData.gandalfMotion||o.userData.action])})
   return actors
  },
  sizes(){return Object.entries(models).map(([k,m])=>[k,new THREE.Box3().setFromObject(m).getSize(v()).toArray()])}
 }
}).catch(e=>{ready=false;console.error(e);window.launchError(e?.message)})
