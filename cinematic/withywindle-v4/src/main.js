import './style.css';
import './race.css';
import './preview.css';
import {advance, fresh, newMotion} from '@legacy/drive.js';
import {RINGS} from '@legacy/rings.js';
import {frame as trackFrame,bend,length as nativeLength,pose} from '@legacy/track.js';
import {makeKart} from '@legacy/kart.js';
import {familyCamera} from '@legacy/familyview.js';
import {sound} from '@legacy/sound.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { EffectComposer, RenderPass, EffectPass, BloomEffect, VignetteEffect, ToneMappingEffect, ToneMappingMode } from 'postprocessing';

const $=id=>document.getElementById(id), TAU=Math.PI*2, clamp=THREE.MathUtils.clamp;
const asset=(s)=>new URL(s,location.href).href;
const params=new URLSearchParams(location.search), testing=params.has('test');
const v=(x,y,z)=>new THREE.Vector3(x,y,z);
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(69,innerWidth/innerHeight,.12,161);
let renderer;
try{renderer=new THREE.WebGLRenderer({antialias:!testing,powerPreference:'high-performance',preserveDrawingBuffer:testing});}catch(e){$('error').hidden=false;$('error').textContent='This trial needs WebGL 2. Please try a current Chrome, Safari or Edge browser.';throw e;}
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.setClearColor(0x273b36);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.setSize(innerWidth,innerHeight);$('game').appendChild(renderer.domElement);
const mobile=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;document.body.classList.toggle('mobile',mobile);let high=!mobile&&!params.has('mobile'),composer=null;
function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio,high?1.45:1));renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();composer?.setSize(innerWidth,innerHeight)}
function setupComposer(){composer?.dispose();composer=null;if(high){renderer.toneMapping=THREE.NoToneMapping;composer=new EffectComposer(renderer,{frameBufferType:THREE.HalfFloatType,multisampling:0});composer.addPass(new RenderPass(scene,camera));composer.addPass(new EffectPass(camera,new BloomEffect({intensity:.39,luminanceThreshold:1.05,luminanceSmoothing:.25,mipmapBlur:true,radius:.62}),new VignetteEffect({offset:.26,darkness:.27}),new ToneMappingEffect({mode:ToneMappingMode.ACES_FILMIC})));}else renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=.93;renderer.shadowMap.enabled=true;sun.shadow.mapSize.set(high?2048:1024,high?2048:1024);sun.shadow.map?.dispose();sun.shadow.map=null;renderer.shadowMap.needsUpdate=true;resize();$('quality').textContent=$('quality-home').textContent='Graphics: '+(high?'High':'Mobile');}
scene.fog=new THREE.FogExp2(0x546f77,.0105);
const skyLight=new THREE.HemisphereLight(0x91b9ef,0x6b694d,1.65);scene.add(skyLight);
const sun=new THREE.DirectionalLight(0xffe1ab,1.7);sun.position.set(37,57,-29);sun.target.position.set(0,0,-4);sun.castShadow=true;sun.shadow.camera.left=-39;sun.shadow.camera.right=39;sun.shadow.camera.top=39;sun.shadow.camera.bottom=-39;sun.shadow.camera.near=1;sun.shadow.camera.far=190;sun.shadow.bias=-.00038;sun.shadow.normalBias=.11;scene.add(sun,sun.target);
setupComposer();
const mgr=new THREE.LoadingManager();mgr.onProgress=(url,n,total)=>{$('loadmsg').textContent='Preparing scenery · '+n+' / '+total};
const textures=new THREE.TextureLoader(mgr),gltf=new GLTFLoader(mgr).setMeshoptDecoder(MeshoptDecoder);
const tex=async(name,srgb)=>{const t=await textures.loadAsync(asset('tex/'+name+'.jpg'));t.wrapS=t.wrapT=THREE.RepeatWrapping;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t};

import {SCALE as NATIVE,END,TURN,GATE,FORD,road,at,blend,speedLimit} from './route.js';
import {makeGlade} from './world.js';
import {duet} from './duet.js';
import {brookAmbience} from './brook.js';
const river=brookAmbience();
let world,pair,roadMesh,terrainMesh;
async function loadWorld(){
 const [grass,gn,dirt,dn,wood,wn,stone,sn,hdr,rowan,iris]=await Promise.all([
   tex('grass-color',true),tex('grass-normal',false),tex('road-color',true),tex('road-normal',false),
   tex('wood-color',true),tex('wood-normal',false),tex('stone-color',true),tex('stone-normal',false),
   new RGBELoader(mgr).loadAsync(asset('tex/sky.hdr')),
   gltf.loadAsync(asset('models/rowan.glb')),gltf.loadAsync(asset('models/iris.glb'))
 ]);
 hdr.mapping=THREE.EquirectangularReflectionMapping;scene.environment=hdr;scene.background=hdr;scene.backgroundBlurriness=.08;
 scene.backgroundIntensity=1.18;scene.environmentIntensity=.66;
 world=makeGlade(scene,{grass,gn,dirt,dn,wood,wn,stone,sn});
 roadMesh=world.road;terrainMesh=world.ground;
 pair=duet(scene,rowan.scene,iris.scene);
}
// Native drive/frame/pose are shared with the rendered road from route.js.
const nativeGroup=new THREE.Group();nativeGroup.scale.setScalar(1/NATIVE);scene.add(nativeGroup);
const kart=makeKart(nativeGroup);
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
const tireShadow=new THREE.Mesh(new THREE.PlaneGeometry(1.63,2.05).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:shadowTex,transparent:true,opacity:.89,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}));scene.add(tireShadow);
let countdown=0,beat='';
const locationTitle=$('stage-cue');
function showHouse(u,rear){
 // Each driving mode settles into the garden speed at a different point.
 // Use only speed and distance so braking, reversing and replays stay in sync.
 const start=[.32,.35,.42][mode];
 const alpha=blend(start,start+.026,u)*(1-blend(start+.126,start+.151,u))*
             (1-blend(11.2,12,Math.abs(q.speed)));
 locationTitle.hidden=rear||countdown>0||elapsed<.7||alpha<=0;
 if(!locationTitle.hidden)locationTitle.style.opacity=alpha.toFixed(3)
}
function startLights(){
 const el=$('countdown'),n=countdown>0?String(Math.ceil(countdown)):elapsed<.7?'GO!':'';
 el.hidden=state!=='drive'||!n;
 if(!el.hidden&&beat!==n){
  beat=n;el.textContent=n;el.classList.toggle('go',n==='GO!');
  el.getAnimations().forEach(a=>a.cancel());el.animate([{transform:'translate(-50%,-50%) scale(1.32)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:235,easing:'ease-out'});
  if(!testing)audio.fx(n==='GO!'?'bells':'cover')
 }
}

let q=fresh(),mode=0,ready=false,state='home',elapsed=0,camMode=0,tiltOn=false,muted=false,railHits=0,maxNeutralOffset=0;
const keys={},pressed={},motion=newMotion(),audio=sound();
const startBest=()=>{try{return Number(localStorage.getItem('ned-lily-1-'+mode))||Infinity}catch{return Infinity}};
function restart(){
 q=fresh();q.s=0;q.dist=14;countdown=3;beat='';elapsed=0;maxNeutralOffset=0;railHits=0;
 update(0)
}
function setMode(n){mode=n;document.body.dataset.mode=n;for(const el of document.querySelectorAll('[data-level]'))el.setAttribute('aria-pressed',String(Number(el.dataset.level)===n));$('hint').textContent=['Tilt or arrows · Automatic road-following','Tilt or arrows · Auto drive with brake','Tilt or arrows · Manual acceleration and braking'][n]}
async function tilt(){if(tiltOn){motion.stop();tiltOn=false;$('motion').textContent='Enable tilt steering';return;}tiltOn=await motion.start();$('motion').textContent=tiltOn?'Disable tilt steering':'Tilt unavailable';$('notice').textContent=tiltOn?'Hold phone comfortably to calibrate':'Use arrow buttons if tilt is unavailable';$('notice').hidden=false;setTimeout(()=>$('notice').hidden=true,2800)}
function changeCamera(){camMode=(camMode+1)%3;update(0)}
for(const el of document.querySelectorAll('[data-level]'))el.onclick=()=>setMode(+el.dataset.level);
$('drive').onclick=()=>{audio.init();if(!testing)river.init();if(mobile&&!tiltOn)tilt();setState('drive');};
$('pause').onclick=()=>setState('paused');$('resume').onclick=()=>setState('drive');$('restart').onclick=()=>{restart();setState('drive')};$('homeButton').onclick=()=>{restart();setState('home')};$('again').onclick=()=>{restart();setState('drive')};$('finish-home').onclick=()=>{restart();setState('home')};
$('camera').onclick=changeCamera;$('sound').onclick=()=>{muted=!muted;audio.mute(muted);river.mute(muted);$('sound-use').setAttribute('href',muted?'#muteIcon':'#soundIcon')};
$('motion').onclick=tilt;$('centre').onclick=()=>motion.centre();
$('quality').onclick=$('quality-home').onclick=()=>{high=!high;setupComposer();if(ready&&testing)render(0);};
for(const name of ['left','right','gas','brake','reverse','rear']){const el=$(name);el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);pressed[name]=true;el.classList.add('down')});for(const ev of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(ev,()=>{pressed[name]=false;el.classList.remove('down')})}
window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowleft','arrowright','arrowup','arrowdown',' ','w','a','s','d','r','c','escape'].includes(k))e.preventDefault();if(!e.repeat){if(k==='c')changeCamera();if(k==='escape'&&(state==='paused'||state==='drive'))setState(state==='paused'?'drive':'paused')}keys[k]=true});
window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
window.addEventListener('blur',()=>{for(let k in keys)keys[k]=false;for(let k in pressed)pressed[k]=false});

const ctx=$('minimap').getContext('2d'),points=road.filter(x=>x.s>=0&&x.s<=END);
function minimap(){
 const pt=p=>[99+p.x*2.53,69+p.z*2.53];
 ctx.clearRect(0,0,144,144);ctx.lineCap='round';ctx.lineWidth=4.2;
 for(let done of [false,true]){
  ctx.strokeStyle=done?'#ffdd4f':'#f2faff';ctx.beginPath();
  for(const {s,p} of points){if(done&&s>q.s)break;ctx.lineTo(...pt(p))}
  ctx.stroke()
 }
 const e=pt(at(END));ctx.fillStyle='#fff';ctx.fillRect(e[0]-3,e[1]-6,6,12);
 ctx.beginPath();ctx.fillStyle='#ffdc43';ctx.arc(...pt(at(q.s)),6,0,TAU);ctx.fill();ctx.strokeStyle='#102856';ctx.lineWidth=2;ctx.stroke()
}
function finish(){
 q.s=END;q.speed=0;q.side=0;q.steer=0;
 const best=Math.min(elapsed,startBest());
 if(!testing)try{localStorage.setItem('ned-lily-1-'+mode,String(best))}catch{}
 $('finish-time').textContent=elapsed.toFixed(2)+' s   ·   Best '+best.toFixed(2)+' s';setState('finished')
}
// Native acceleration, brakes, tilt, bend and advanced steering remain in
// advance(). Assisted modes get explicit neutral centre-line stabilization.
// It compensates for the much tighter curves in this pilot, rather than
// making the driver manually follow the bend when they are not steering.
function step(dt,raw,gas,brake,rev){
 for(let left=dt;left>1e-7;left-=1/90){
  const h=Math.min(left,1/90),assisted=mode<2;
  // Use the native steering integrator for every lateral displacement, including
  // the bank and corner assist. Never move x directly on press or release.
  const feed=(mode===0?65/7.45:104/9.16)*bend(q.s+6);
  const centring=mode===0?.055:.112;
  const steer=assisted?clamp(raw*.98+feed-centring*q.x,-1,1):raw;
  const result=advance(q,steer,h,mode,false,mode===1?true:gas,brake,[],rev);
  if(result.hit)railHits++;
  const lim=speedLimit(q.s,mode);if(q.speed>lim)q.speed=Math.max(lim,q.speed-25*h);
  if(q.s>nativeLength-20||q.s<0){q.s=0;q.dist=14}
  if(Math.abs(raw)<.06&&assisted)maxNeutralOffset=Math.max(maxNeutralOffset,Math.abs(q.x));
  elapsed+=h;if(q.s>=END){finish();break}
 }
}
function update(dt){
 if(!ready&&dt>0)return;
 if(state==='drive'&&countdown>0){const wait=Math.min(countdown,dt);dt-=wait;countdown-=wait;if(countdown<1e-7)countdown=0}
 if(state!=='drive')dt=0;
 startLights();
 const rawKeys=Number(Boolean(keys.arrowright||keys.d||pressed.right))-Number(Boolean(keys.arrowleft||keys.a||pressed.left));const steer=rawKeys===0&&tiltOn&&motion.ready?motion.value:rawKeys;
 const gas=!!(keys.arrowup||keys.w||pressed.gas),brake=!!(keys.arrowdown||keys.s||keys[' ']||pressed.brake),rev=!!(keys.x||pressed.reverse);

 if(state==='drive'&&dt>0)step(dt,steer,gas,brake,rev);
 const f=trackFrame(q.s),cockpit=camMode===2,rear=!!(keys.r||pressed.rear),hi=camMode===1;
 pose(kart.root,f,q.x,.036,q.yaw-q.spin);kart.ride(q,f);kart.animate(dt,q.speed,clamp(q.steer+(mode===2?0:4.6*bend(q.s)*Math.min(1,q.speed/10)),-1,1),elapsed,false,cockpit);
 tireShadow.position.copy(f.at(q.x,.018)).multiplyScalar(1/NATIVE);tireShadow.rotation.set(f.pitch,f.yaw,f.bank,'YXZ');
 familyCamera(camera,q,f,RINGS,cockpit,rear,hi);

 const u=q.s/END;
 showHouse(u,rear);
 const reveal=blend(.075,.249,u),mist=blend(.824,.993,u),garden=reveal*(1-blend(.694,.843,u));
 if(!cockpit&&!rear){
  const back=trackFrame(q.s-(hi?13:9.4)),ahead=trackFrame(q.s+12.8);
  const origin=f.at(q.x*.84,(hi?11.6:6.1)+q.air).addScaledVector(f.dir,-(hi?13:9.4));
  camera.position.copy(back.at(q.x*.82,(hi?11.6:6.1)+q.air)).lerp(origin,.47);
  // On 4:3 tablets widen the lens through the garden so the outer
  // racing line still sees the hand-off without taking over steering.
  const narrow=1-blend(1.34,1.89,camera.aspect);
  camera.up.set(0,1,0);camera.fov=5.4*narrow*garden+(hi?67:65)+q.speed*.08-3.5*garden+3.7*garden*(1-blend(.26,.405,u));
  const aim=ahead.at(q.x*.86+q.yaw*2.1,2.26+garden*1.27);
  aim.addScaledVector(f.right,garden*(4.56+1.54*narrow+.75*(1-blend(.28,.4,u))));
  // Ease the gable into the picture on squarer displays without
  // following the steering input or changing the car's line.
  const curve=blend(.315,.448,u)*(1-blend(.621,.704,u));
  const room=curve*clamp((2.42-camera.aspect)/.93,0,1.085);
  camera.fov+=10*room;
  aim.addScaledVector(f.right,2.03*room);
  camera.lookAt(aim)
 }
 camera.position.multiplyScalar(1/NATIVE);camera.updateProjectionMatrix();camera.updateMatrixWorld();
 const day=blend(.04,.28,u);
 sun.intensity=(1.06+day*1.98)*(1-mist*.8);
 skyLight.intensity=1.27+.61*day-mist*.34;
 scene.environmentIntensity=.51+day*.2-mist*.25;
 scene.fog.density=.018-.0015*day+.054*mist;
 scene.fog.color.setRGB(.24+.57*day-.27*mist,.38+.4*day-.19*mist,.38+.25*day-.014*mist);
 if(world)world.update(q,elapsed,dt);
 if(pair)pair.update(u,elapsed,camera.position);
 $('mph').textContent=Math.round(Math.abs(q.speed)*2.237);minimap();
 if(!testing){audio.update(state==='drive',q,false,false,.59);river.update(u,state==='drive'&&!countdown)}
}
function render(dt){if(composer)composer.render(dt);else renderer.render(scene,camera)}
let lastIdle=-1e3,prev=performance.now(),frames=0,started=prev,measuredFPS=0;
function loop(now){requestAnimationFrame(loop);const dt=clamp((now-prev)/1000,0,.15);prev=now;if(!ready||testing)return;if(state==='drive'||now-lastIdle>150){update(dt);render(dt);lastIdle=now}if(++frames&&now-started>1600){measuredFPS=frames*1000/(now-started);frames=0;started=now}}
window.addEventListener('resize',()=>{resize();$('rotate').hidden=!(mobile&&state!=='home'&&innerHeight>innerWidth)});
function surfaceQA(){
 const ray=new THREE.Raycaster(),down=v(0,-1,0);let maxError=0,worst=[],maxTerrain=0,misses=0,occluded=0,count=0;
 scene.updateMatrixWorld(true);
 for(let s=1;s<END;s+=1.3)for(const x of [-5.4,0,5.4]){
 const p=trackFrame(s).at(x,0).multiplyScalar(1/NATIVE);
 ray.set(p.clone().add(v(0,30,0)),down);
 const hit=ray.intersectObject(roadMesh)[0],ground=ray.intersectObject(terrainMesh)[0];count++;
 if(!hit){misses++;continue}if(Math.abs(hit.point.y-p.y)>maxError){maxError=Math.abs(hit.point.y-p.y);worst=[s,x,p.x,p.z,p.y,hit.point.y]}
 if(ground&&ground.point.y>hit.point.y+.035){occluded++;maxTerrain=Math.max(maxTerrain,ground.point.y-hit.point.y)}
 }
 return {count,misses,occluded,maxError,worst,maxTerrain}
}

window.__shire={
 inspect(){
  if(!testing)return;
  const name=world.nameCorners.map(corner=>{
   const dir=corner.clone().sub(camera.position);
   const ray=new THREE.Raycaster(camera.position,dir.clone().normalize(),.02,dir.length()-.035);
   const hidden=scene.children.some(o=>o.userData.scenic&&ray.intersectObject(o,false).length);
   const {x,y,z}=corner.clone().project(camera);
   return {x,y,z,hidden}
  });
  return {...pair.check(camera,true),name}
 },draw(){if(testing)render(0)},surfaceQA(){return testing?surfaceQA():null},
 get state(){return {ready,elapsed,countdown,mode,state,s:q.s,u:q.s/END,offset:q.x,speed:q.speed,high,railHits,maxNeutralOffset,
  trackLength:END,turn:TURN,gate:GATE,ford:FORD,steer:q.steer,side:q.side,camMode,
  drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,
  actors:testing&&pair?pair.check(camera):null}},
 advance(dt){if(testing){update(dt);return this.state}},
 seek(u,x=0){if(testing){q.s=END*u;q.x=x;q.speed=speedLimit(q.s,mode);countdown=0;q.dist=q.s+14;elapsed=14*u;update(0)}},
 restart(){restart();setState('drive')},mode:setMode,control(k,val){if(testing)keys[k]=val}
};
setMode(0);setState('home');
loadWorld().then(()=>{ready=true;restart();$('loading').classList.add('done');prev=performance.now();started=prev;if(testing)render(0);requestAnimationFrame(loop)})
.catch(e=>{console.error(e);$('error').hidden=false;$('error').textContent='Could not load the scene: '+e.message;$('loading').classList.add('done')});
function setState(s){state=s;river.run(s==='drive');if(!testing&&s==='drive')audio.update(true,q,false,false);startLights();document.body.dataset.state=s;$('overlay').hidden=s!=='paused';$('home').hidden=s!=='home';$('finish').hidden=s!=='finished';$('rotate').hidden=!(mobile&&s!=='home'&&innerHeight>innerWidth);if(s!=='drive'){for(let k in keys)keys[k]=false;for(let k in pressed)pressed[k]=false}}
