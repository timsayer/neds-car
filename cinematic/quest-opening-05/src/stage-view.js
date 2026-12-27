import {marshView} from './marsh.js'
import {blink} from './marsh-motion.js'
import {narrows} from './opening.js'
// Shared scene and camera for Ned's Car and the standalone stage viewer.
// No page navigation, game clock, input handlers or menu inside this renderer.
import {setback} from './course-cues.js'
import {quake} from './route.js'
import {rig} from './approved.js'
import {loadScenery} from './scenery.js'
import {workshops} from './workshop.js'
import {inside,table} from './opening.js'
import {direct,compose} from './director.js'
import {makeKart} from '@legacy/kart.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { EffectComposer, RenderPass, EffectPass, BloomEffect, VignetteEffect, ToneMappingEffect, ToneMappingMode } from 'postprocessing';
import {swell} from './ferry.js'
import {frame,stages,at,end,windowed,raft,spray,ease,mix,TAU as circle} from './route.js'
import {show} from './story.js'
import {lights} from './light.js'
import {sprayFX} from './water.js'
import {group,anchor,bake,box,rod,cone,V,solid,random} from './kit.js'

const clamp=THREE.MathUtils.clamp
export function createStageView({canvas,testing=false,high=false,onProgress,onQuality}){
 let composer=null,world,light
const v=(x,y,z)=>new THREE.Vector3(x,y,z);
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(69,innerWidth/innerHeight,.13,272);
const renderer=new THREE.WebGLRenderer({canvas,antialias:!testing,powerPreference:'high-performance',preserveDrawingBuffer:testing})
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.setClearColor(0x273b36);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.setSize(innerWidth,innerHeight);
function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio,high?1.39:Math.min(1,1440/innerWidth)));renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();composer?.setSize(innerWidth,innerHeight)}
function setupComposer(){composer?.dispose();composer=null;if(high){renderer.toneMapping=THREE.NoToneMapping;composer=new EffectComposer(renderer,{frameBufferType:THREE.HalfFloatType,multisampling:0});composer.addPass(new RenderPass(scene,camera));composer.addPass(new EffectPass(camera,new BloomEffect({intensity:.39,luminanceThreshold:1.05,luminanceSmoothing:.25,mipmapBlur:true,radius:.62}),new VignetteEffect({offset:.26,darkness:.27}),new ToneMappingEffect({mode:ToneMappingMode.ACES_FILMIC})));}else renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=.93;renderer.shadowMap.enabled=true;sun.shadow.mapSize.set(high?2048:1024,high?2048:1024);sun.shadow.map?.dispose();sun.shadow.map=null;renderer.shadowMap.needsUpdate=true;resize();onQuality?.(high)}
scene.fog=new THREE.FogExp2(0x546f77,.0105);
const skyLight=new THREE.HemisphereLight(0x91b9ef,0x6b694d,1.65);scene.add(skyLight);
const sun=new THREE.DirectionalLight(0xffe1ab,1.7);sun.position.set(37,57,-29);sun.target.position.set(0,0,-4);sun.castShadow=true;sun.shadow.camera.left=-39;sun.shadow.camera.right=39;sun.shadow.camera.top=39;sun.shadow.camera.bottom=-39;sun.shadow.camera.near=1;sun.shadow.camera.far=190;sun.shadow.bias=-.00038;sun.shadow.normalBias=.11;scene.add(sun,sun.target);
setupComposer();
const mgr=new THREE.LoadingManager()
mgr.onProgress=(_,n,total)=>onProgress?.(n,total)
const textures=new THREE.TextureLoader(mgr),gltf=new GLTFLoader(mgr).setMeshoptDecoder(MeshoptDecoder);
const tex=async(name,srgb)=>{const t=await loadScenery('tex/'+name+'.jpg',url=>textures.loadAsync(url));t.wrapS=t.wrapT=THREE.RepeatWrapping;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t};
const marsh=marshView(scene,camera)
const foam=sprayFX(scene)
const maps={},models={},fleet=[]
const castFiles=workshops(gltf,models)
let monster
function loadBalrog(){
 return monster??=rig(gltf,'balrog-v2',14).then(asset=>models.balrog=asset).catch(e=>{monster=null;throw e})
}
async function loadWorld(startId=1,needBridge=false){
 const all=testing&&new URLSearchParams(location.search).get('test')!=='stage'
 const loadedCast=castFiles(all?1:startId,all?39:startId+1)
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
 world=show(scene,maps,models,castFiles.pending);light=lights(scene,skyLight,sun,hdr)
}
function vehicle(id,design){
 const nativeGroup=group(scene)
 const kart=makeKart(nativeGroup,design??(id?[id%5,0,[0,1,3,5,2,4,6,7,9][id%9],id%4,0,0,0,0,id%3,id%5,0,(id+1)%5]:null),id>0)
const stockNodes=[];kart.root.traverse(o=>{if(o.geo||o.data)stockNodes.push(o)});
const rgb=new THREE.Color();
for(const o of stockNodes){
 let geo,mat;
 if(o.geo){geo=o.geo;if(Array.isArray(o.color)){geo=geo.clone();const cc=[];for(const c of o.color){rgb.setHex(c);cc.push(rgb.r,rgb.g,rgb.b)}geo.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.65})}else mat=new THREE.MeshStandardMaterial({color:o.color??0xffffff,roughness:1-Math.min(.75,o.gloss??0)})}
 else if(o.data.idx.length){const data=o.data.v,pp=[],nn=[],cc=[];for(let j=0;j<data.length;j+=11){pp.push(...data.slice(j,j+3));nn.push(...data.slice(j+3,j+6));rgb.setRGB(data[j+6]/255,data[j+7]/255,data[j+8]/255,THREE.SRGBColorSpace);cc.push(rgb.r,rgb.g,rgb.b)}geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pp,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(nn,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));geo.setIndex(new THREE.BufferAttribute(o.data.idx,1));mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.64})}
 if(geo){const part=new THREE.Mesh(geo,mat);part.receiveShadow=true;o.add(part)}
}
// The underwater layer shares only the local driver's customised kart.
if(id===0)kart.root.traverse(o=>o.layers.enable(1))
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
 // Wind irregular strands over the driver, wheels and rear bumper.
 // The two sides part at the crown when the kart breaks free.
 for(const k of [-1,1]){
  const silk=group(web)
  function strand(i,j){
   const a=(j+.24*Math.sin(4*i+j))*Math.PI/10
   const z=.22*i+.13*Math.sin(i*12.2+j*.73)
   return [k*1.36*Math.cos(a),.13+2.22*Math.sin(a)*(1-.26*z*z),1.62*z]
  }
  for(let i=-4;i<=4;i++){
   for(let j=1;j<=5;j++){
    const end=strand(i,j)
    rod(silk,0xe4e9ff,strand(i,j-1),end,.029,4)
    if(i>-4&&(j+i)%2===0)rod(silk,0xc9d6f1,strand(i-1,j-1),end,.022,4)
   }
   const y=1.04+.18*i
   rod(silk,0xe3ebff,[k*1.23,y,1.36],[0,.97+.66*Math.cos(13*i+k),1.6],.031,5)
   rod(silk,0xb2bcd2,[k*1.22,y,1.37],[k*1.09,1.95-y,-1.29],.022,5)
  }
  bake(silk)
 }
 web.visible=false
 return {nativeGroup,boat,tireShadow,kart,web}
}
function position(s,x,h=0){const f=frame(s,x,h);return v(f.x,f.y,f.z)}
function film(s,x,f,air,{rear,camMode,reduced,state,elapsed,menuT=0,q}){
 const bog=state!=='home'&&!reduced&&q.incident?.h.key==='bog'
 // Keep the driver and the flashing kart in frame until controls return.
 if(bog){camMode=0;rear=false}
 const hi=camMode===1,cockpit=camMode===2&&!rear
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
 const squeeze=narrows(f.seg.id,f.u)
 if(squeeze&&!rear&&!cockpit){
  camera.position.lerp(position(s-6.87,x*.73,3.53),squeeze)
  target.lerp(position(s+9,x*.41,1.61),squeeze)
  camera.fov=mix(camera.fov,71,squeeze)
 }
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
  if(q.incident?.h.key==='web'){
   const w=ease(0,.34,q.incident.time)*(1-ease(1.25,1.5,q.incident.time))
   // Frame the wrap even during the spider's separate attack shot.
   camera.position.lerp(position(s-6.27,x*.53,4.05),w)
   target.lerp(position(s,x,1.14),w)
  }
  if(q.incident?.h.back){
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
 marsh.follow(bog?q.incident:null,s,position,f.yaw,target,forward)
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
function animateFleet({s,f,cars,elapsed,dt,moving,menu=false,reduced,camMode,rear,finish=end,finalLap=true}){
 const player=cars[0],close=finalLap&&!menu&&s>finish-165
 const placed=close?cars.filter(c=>c.done!=null).sort((a,b)=>a.done-b.done||a.id-b.id):[]
 // A reverse view down the two parking lanes leaves the centre clear
 // to see the next finisher. This camera never advances the race clock.
 if(close&&finish===end&&player.done!=null){
  const narrow=1-ease(1.35,2.1,camera.aspect)
  const t=reduced?1:ease(.03,1.37,elapsed-player.done)
  const focus=position(finish+17,0,1.1)
  const eye=position(finish+44,0,14.2+2*narrow)
  const old=camera.getWorldDirection(v()).multiplyScalar(22).add(camera.position)
  camera.position.lerp(eye,t).addScaledVector(v(Math.cos(f.yaw),.54,-Math.sin(f.yaw)),11*Math.sin(Math.PI*t))
  camera.lookAt(old.lerp(focus,t));camera.fov=mix(camera.fov,45+4*narrow,t)
  camera.updateProjectionMatrix();camera.updateMatrixWorld()
 }

 for(let i=0;i<fleet.length;i++){
  const {nativeGroup,kart,tireShadow,boat,web}=fleet[i],c=cars[i]
  const gap=(c?.lap??1)-(player?.lap??1)
  let station=(c?.s??0)+gap*end
  const rank=placed.indexOf(c)
  nativeGroup.visible=Boolean(!menu&&c&&!c.dnf&&!c.offline&&(rank>=0||c.done==null)&&Math.abs(s-station)<190)
  if(!nativeGroup.visible)continue
  const effect=setback(c,reduced)
  if(rank>=0){
   // A rival can arrive on the accelerated post-race clock. Animate its
   // roll-out in viewing time so every arrival can be seen.
   if(c.parkAt==null)c.parkAt=Math.min(elapsed,c.done)
   const roll=clamp((elapsed-c.parkAt)/1.48,0,1)
   station=finish+(27-4.86*Math.floor(rank/2))*(1-(1-roll)**2)
   effect.x=mix(c.x,(rank%2?1:-1)*3.55,ease(0,.76,roll))
  }
  const a=frame(station,effect.x,effect.y),aboard=raft(a.seg.id,a.u)
  const ferry=aboard&&a.seg.id===2
  const height=ferry?swell(a.u,elapsed):aboard?.086+.068*Math.sin(elapsed*5+i):0
  const jolt=Math.sin(Math.PI*c.jolt/.245)
  kart.root.position.set(a.x,a.y+.036+height+jolt*.169,a.z)
  const squash=c.incident?.h.key==='club'?ease(0,.095,c.incident.time):0
  kart.root.scale.set(1+.23*squash,1-.84*squash,1+.11*squash)
  const bog=c.incident?.h.key==='bog'
  kart.root.visible=!bog||reduced||!blink(c.incident)
  kart.root.rotation.set(a.pitch+(effect.pitch||0),a.yaw-c.heading*.76+effect.spin,a.bank+effect.roll+(aboard&&!ferry?.034*Math.sin(elapsed*4):jolt*c.recoil*.021),'YXZ')
  kart.ride(c,a);kart.animate(moving?dt:0,c.speed,clamp(c.steer+a.k*4,-1,1),elapsed,false,i===0&&camMode===2&&!rear&&c.done==null&&(!bog||reduced))
  web.visible=c.incident?.h.key==='web'
  if(web.visible){
   web.position.copy(kart.root.position);web.quaternion.copy(kart.root.quaternion)
   const t=c.incident.time,wrap=ease(0,.5,t),snap=ease(1.39,1.5,t)
   web.scale.set(1,.06+.94*wrap,1)
   web.children.forEach((half,j)=>{
    half.position.x=(j?1:-1)*snap*1.4
    half.rotation.z=(j?-1:1)*snap*.76
   })
   web.visible=t<1.49
  }
  tireShadow.visible=!c.incident?.h.back&&(!bog||c.incident.respawned)
  tireShadow.position.set(a.x,a.y+.022+height,a.z);tireShadow.rotation.set(a.pitch,a.yaw,a.bank,'YXZ')
  boat.visible=aboard&&!ferry;boat.position.set(a.x,a.y+height-.086,a.z);boat.rotation.set(a.pitch,a.yaw,Math.sin(elapsed*4)*.034,'YXZ')
 }
}
function shadows(s,elapsed,moving,dt){
 if(light(s,camera,elapsed,high)||moving&&high&&Math.floor((elapsed-dt)*20)!==Math.floor(elapsed*20))renderer.shadowMap.needsUpdate=true
}
function render(dt){
 marsh.render(()=>{if(composer)composer.render(dt);else renderer.render(scene,camera)})
}

function release(root){
 root.traverse(o=>{
  if(o.isInstancedMesh)o.dispose()
  o.geometry?.dispose()
  o.skeleton?.dispose()
  if(o.material?.map?.isCanvasTexture)o.material.map.dispose()
  o.material?.dispose?.()
 })
 root.removeFromParent()
}
function clearFleet(){
 for(const v of fleet)release(v.nativeGroup)
 fleet.length=0
}
function dispose(){
 world?.reset()
 clearFleet()
 release(scene)
 for(const map of Object.values(maps))map.dispose()
 sun.shadow.dispose()
 composer?.dispose()
 renderer.dispose()
 renderer.forceContextLoss()
}
return {loadWorld,loadBalrog,get monster(){return monster},get world(){return world},scene,camera,renderer,
 models,castFiles,foam,film,vehicle,fleet,clearFleet,animateFleet,position,shadows,resize,render,dispose,
 toggleQuality(){high=!high;setupComposer()}}
}
