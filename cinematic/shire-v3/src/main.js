import './style.css';
import './race.css';
import './preview.css';
import {FireworkShow} from './fireworks.js';
import {advance, fresh, newMotion} from '@legacy/drive.js';
import {RINGS} from '@legacy/rings.js';
import {SCALE as NATIVE,WIDTH as roadWidth,END,P0,P1,DRAGON,WOODS,HIDE,RIVER0,RIVER1,BREE,INN,station,toT,atS,course,roadSamples,routeLength,roadDist,groundHeight,riverDistance,riverX,speedLimit} from './route.js';
import {RiderEncounter} from './riders.js';
import {frame as trackFrame,bend,length as nativeLength,pose} from '@legacy/track.js';
import {makeKart} from '@legacy/kart.js';
import {familyCamera} from '@legacy/familyview.js';
import {sound} from '@legacy/sound.js';
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Tree } from './vendor/ez-tree/tree.js';
import { EffectComposer, RenderPass, EffectPass, BloomEffect, VignetteEffect, ToneMappingEffect, ToneMappingMode } from 'postprocessing';

const $=id=>document.getElementById(id), TAU=Math.PI*2, clamp=THREE.MathUtils.clamp;
const asset=(s)=>new URL(s,location.href).href;
const params=new URLSearchParams(location.search), testing=params.has('test');
let seed=73513;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}const range=(a,b)=>a+rnd()*(b-a);
const v=(x,y,z)=>new THREE.Vector3(x,y,z);
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(69,innerWidth/innerHeight,.12,420);
let renderer;
try{renderer=new THREE.WebGLRenderer({antialias:!testing,powerPreference:'high-performance',preserveDrawingBuffer:testing});}catch(e){$('error').hidden=false;$('error').textContent='This trial needs WebGL 2. Please try a current Chrome, Safari or Edge browser.';throw e;}
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.setClearColor(0x273b36);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.setSize(innerWidth,innerHeight);$('game').appendChild(renderer.domElement);
const mobile=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;document.body.classList.toggle('mobile',mobile);let high=!mobile&&!params.has('mobile'),composer=null;
function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio,high?1.45:1));renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();composer?.setSize(innerWidth,innerHeight)}
function setupComposer(){composer?.dispose();composer=null;if(high){renderer.toneMapping=THREE.NoToneMapping;composer=new EffectComposer(renderer,{frameBufferType:THREE.HalfFloatType,multisampling:0});composer.addPass(new RenderPass(scene,camera));composer.addPass(new EffectPass(camera,new BloomEffect({intensity:.55,luminanceThreshold:1.05,luminanceSmoothing:.25,mipmapBlur:true,radius:.62}),new VignetteEffect({offset:.18,darkness:.32}),new ToneMappingEffect({mode:ToneMappingMode.ACES_FILMIC})));}else renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=.93;renderer.shadowMap.enabled=true;sun.shadow.mapSize.set(high?2048:1024,high?2048:1024);sun.shadow.map?.dispose();sun.shadow.map=null;renderer.shadowMap.needsUpdate=true;resize();$('quality').textContent=$('quality-home').textContent='Graphics: '+(high?'High':'Mobile');}
scene.fog=new THREE.FogExp2(0x546f77,.0105);
const skyLight=new THREE.HemisphereLight(0x91b9ef,0x6b694d,1.65);scene.add(skyLight);
const sun=new THREE.DirectionalLight(0xffb36e,1.7);sun.position.set(-76,35,44);sun.target.position.set(0,0,-4);sun.castShadow=true;sun.shadow.camera.left=-68;sun.shadow.camera.right=68;sun.shadow.camera.top=68;sun.shadow.camera.bottom=-68;sun.shadow.camera.near=1;sun.shadow.camera.far=190;sun.shadow.bias=-.00038;sun.shadow.normalBias=.11;scene.add(sun,sun.target);
setupComposer();
const mgr=new THREE.LoadingManager();mgr.onProgress=(url,n,total)=>{$('loadmsg').textContent='Preparing scenery · '+n+' / '+total};
const textures=new THREE.TextureLoader(mgr),gltf=new GLTFLoader(mgr).setMeshoptDecoder(MeshoptDecoder);
const tex=async(name,srgb)=>{const t=await textures.loadAsync(asset('tex/'+name+'.jpg'));t.wrapS=t.wrapT=THREE.RepeatWrapping;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t};
const samples=roadSamples.filter(x=>x.s>=0&&x.s<=END).map(x=>x.p);
function groundGeo(){
 const g=new THREE.PlaneGeometry(460,300,310,202).rotateX(-Math.PI/2).translate(105,0,32),p=g.attributes.position,uv=g.attributes.uv,colors=[];const c=new THREE.Color();
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,groundHeight(x,z));uv.setXY(i,x/5,z/5);const tint=.82+.14*Math.sin(x*.075+Math.cos(z*.10))+.12*Math.cos(z*.12);c.setRGB(tint*.96,tint,tint*.87);colors.push(c.r,c.g,c.b)}
 g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g
}
let roadMesh,terrainMesh;
function makeRoad(mat,bridgeMat,townMat){
 const p=[],uv=[],idx=[],groups=[];const N=Math.ceil((END+25)/1.3),S=8;
 for(let i=0;i<=N;i++){const s=-12+i/N*(END+25);for(let j=0;j<=S;j++){
  const f=trackFrame(s),off=(j/S*2-1)*roadWidth/2,q=f.at(off*NATIVE,0).multiplyScalar(1/NATIVE);
  p.push(q.x,q.y,q.z);uv.push(j/S*2.2,s/NATIVE/4.3)
 }if(i<N){const f=trackFrame(s),bridge=riverDistance(f.pos.x/NATIVE,f.pos.z/NATIVE)<12.7;groups.push(bridge?1:s>BREE?2:0);for(let j=0;j<S;j++){const a=i*(S+1)+j,b=a+S+1;idx.push(a,a+1,b,b,a+1,b+1)}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 if(g.attributes.normal.getY(100)<0){for(let i=0;i<idx.length;i+=3)[idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]];g.setIndex(idx);g.computeVertexNormals()}
 for(let i=0,j=0;i<N;i=j){j=i+1;while(j<N&&groups[j]===groups[i])j++;g.addGroup(i*S*6,(j-i)*S*6,groups[i])}
 const road=new THREE.Mesh(g,[mat,bridgeMat,townMat]);road.receiveShadow=true;scene.add(road);roadMesh=road;
}
const solid=(c,rough=.8,metal=0)=>new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:metal});
const softCanvas=document.createElement('canvas');softCanvas.width=softCanvas.height=64;const sc=softCanvas.getContext('2d');const grad=sc.createRadialGradient(32,32,0,32,32,32);grad.addColorStop(0,'rgba(255,239,199,.9)');grad.addColorStop(.14,'rgba(255,200,125,.50)');grad.addColorStop(.42,'rgba(255,164,71,.15)');grad.addColorStop(1,'rgba(255,150,55,0)');sc.fillStyle=grad;sc.fillRect(0,0,64,64);const softTex=new THREE.CanvasTexture(softCanvas);softTex.colorSpace=THREE.SRGBColorSpace;
const staticHalos=[];
function halo(x,y,z,size,opacity=.55){const o=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity}));o.position.set(x,y,z);o.scale.set(size,size,1);scene.add(o);staticHalos.push(o);return o}
const matBrown=solid(0x5b3a23),matDark=solid(0x232721),matCream=solid(0xd7bd8a);
const dummy=new THREE.Object3D();
function instanced(g,mat,items,shadows=true){const mesh=new THREE.InstancedMesh(g,mat,items.length);items.forEach((p,i)=>{dummy.position.set(p.x,p.y,p.z);dummy.rotation.set(p.rx||0,p.r||0,p.rz||0);dummy.scale.set(p.sx??p.s??1,p.sy??p.s??1,p.sz??p.s??1);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);if(p.color)mesh.setColorAt(i,new THREE.Color(p.color))});mesh.castShadow=shadows;mesh.receiveShadow=true;mesh.computeBoundingSphere();scene.add(mesh);return mesh}
function mesh(g,m,x,y,z,parent=scene){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function box(w,h,d,m,x,y,z,parent=scene,round=false){return mesh(round?new RoundedBoxGeometry(w,h,d,2,Math.min(w,h,d)*.16):new THREE.BoxGeometry(w,h,d),m,x,y,z,parent)}
function lineRod(a,b,r,m,parent=scene,n=8){const d=b.clone().sub(a),o=mesh(new THREE.CylinderGeometry(r,r,d.length(),n),m,...a.clone().add(b).multiplyScalar(.5).toArray(),parent);o.quaternion.setFromUnitVectors(v(0,1,0),d.normalize());return o}
const buildings=[], people=[], lights=[], housePos=[];
const charNames=['grey-wanderer','birthday-host','young-traveller','gardener','lantern-keeper','fiddler'];
const characterModels={};
const partyCentre=v(-4,groundHeight(-4,65),65);
let riders=[];const landmarks=[];let riverMaterial;
let fireworks;

let turf,wood,stone,roadMaterial;
function stonePattern(roof=false){
 const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle=roof?'#3a2926':'#625c51';x.fillRect(0,0,512,512);
 const rows=roof?9:7,height=512/rows;
 for(let j=0;j<rows;j++){const cols=roof?8:6,w=512/cols;for(let i=-1;i<=cols;i++){const xx=i*w+(j%2)*w*.5,yy=j*height,base=roof?range(69,115):range(117,168);x.fillStyle=roof?"rgb("+((base+28)|0)+","+((base+4)|0)+","+((base-5)|0)+")":"rgb("+((base+11)|0)+","+((base+5)|0)+","+((base-3)|0)+")";x.beginPath();x.roundRect(xx+2,yy+2,w-4,height-4,roof?3:9);x.fill();x.fillStyle='rgba(255,245,218,.10)';x.fillRect(xx+5,yy+4,w-10,3);x.fillStyle='rgba(24,17,10,.14)';x.fillRect(xx+4,yy+height-8,w-8,4)}}
 for(let j=0;j<15000;j++){let v=rnd()<.5?'0,0,0':'255,255,255';x.fillStyle='rgba('+v+','+range(.025,.12)+')';x.fillRect(rnd()*512,rnd()*512,range(1,3),range(1,3))}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t
}
function plasterPattern(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#ddd8c9';x.fillRect(0,0,256,256);for(let i=0;i<10000;i++){x.fillStyle=rnd()<.5?'rgba(83,62,36,.035)':'rgba(255,247,226,.12)';x.fillRect(rnd()*256,rnd()*256,range(1,4),range(1,3))}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
// Merge static detail by material and world cell. Characters, vehicles,
// contact shadows, water and particles are intentionally excluded.
function batchScenery(){
 const dynamic=new Set([nativeGroup,tireShadow,skyMesh,...people.map(p=>p.p),...riders.flatMap(r=>[r.root,r.shadow])]);
 const batches=new Map();scene.updateMatrixWorld(true);
 scene.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.children.length||Array.isArray(o.material)||o.material.transparent||o.material.vertexColors||o.material===riverMaterial||!o.geometry?.attributes?.position||o.geometry.attributes.position.count>22000)return;
  for(let p=o;p;p=p.parent)if(dynamic.has(p))return;
  const pos=o.getWorldPosition(new THREE.Vector3());const key=[Math.floor(pos.x/22),Math.floor(pos.z/22),o.material.uuid,o.castShadow,o.receiveShadow].join(':');if(!batches.has(key))batches.set(key,[]);batches.get(key).push(o)
 });
 let merged=0;
 for(const objs of batches.values()){if(objs.length<2)continue;const gs=[];for(const o of objs){const g=o.geometry.clone();for(const n of Object.keys(g.attributes))if(!['position','normal','uv'].includes(n))g.deleteAttribute(n);if(!g.attributes.normal)g.computeVertexNormals();if(!g.attributes.uv)g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2));if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i));g.applyMatrix4(o.matrixWorld);g.clearGroups();gs.push(g)}let geo;try{geo=mergeGeometries(gs,false)}catch{}if(geo){geo.computeBoundingSphere();const m=new THREE.Mesh(geo,objs[0].material);m.castShadow=objs[0].castShadow;m.receiveShadow=objs[0].receiveShadow;scene.add(m);for(const o of objs)o.removeFromParent();merged+=objs.length-1}gs.forEach(g=>g.dispose())}
 console.info('Static scenery draw calls consolidated:',merged);
}
async function loadWorld(){
 const [gr,gn,rd,rn,wd,wn,st,sn,hdr,...models]=await Promise.all([
  tex('grass-color',true),tex('grass-normal',false),tex('road-color',true),tex('road-normal',false),tex('wood-color',true),tex('wood-normal',false),tex('stone-color',true),tex('stone-normal',false),
  new RGBELoader(mgr).loadAsync(asset('tex/sky.hdr')), ...['hill-home','banquet','pavilion','cart',...charNames].map(m=>gltf.loadAsync(asset('models/'+m+'.glb')))
 ]);
 hdr.mapping=THREE.EquirectangularReflectionMapping;scene.environment=hdr;scene.environmentIntensity=.43;scene.environmentRotation.y=1.6;makeSky();
 turf=new THREE.MeshStandardMaterial({map:gr,normalMap:gn,normalScale:new THREE.Vector2(.40,.40),roughness:.96,vertexColors:true,color:0x9ed17b});
 wood={map:wd,normalMap:wn};stone={map:st,normalMap:sn};
 roadMaterial=new THREE.MeshStandardMaterial({map:rd,normalMap:rn,normalScale:new THREE.Vector2(.50,.50),roughness:.96,color:0xded0b3,side:THREE.DoubleSide});
 const bridgeMat=new THREE.MeshStandardMaterial({map:wd,normalMap:wn,normalScale:new THREE.Vector2(.7,.7),roughness:.88,color:0xb59470,side:THREE.DoubleSide});
 const cobble=stonePattern(false),roofTiles=stonePattern(true);
 const townRoad=new THREE.MeshStandardMaterial({map:cobble,normalMap:sn,color:0xd9cebb,roughness:1,side:THREE.DoubleSide});
 const terrain=new THREE.Mesh(groundGeo(),turf);terrain.receiveShadow=true;scene.add(terrain);terrainMesh=terrain;makeRoad(roadMaterial,bridgeMat,townRoad);
 const [house,banquet,pavilion,cart,...characters]=models.map(a=>a.scene);
 characters.forEach((m,i)=>{characterModels[charNames[i]]=m;m.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true;}})});
 for(let model of [house,banquet,pavilion,cart])model.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;o.receiveShadow=true;const m=o.material;m.side=THREE.DoubleSide;const n=m.name;
  if(n==='Turf'){m.map=gr;m.normalMap=gn;m.normalScale.set(.5,.5);m.color.setHex(0x83bc6d)}
  else if(n.startsWith('Shale')){m.map=st;m.normalMap=sn;m.normalScale.set(.65,.65);m.color.setHex(0xded4af)}
  else if(n.startsWith('Oak')||n.startsWith('Green paint')){m.normalMap=wn;m.normalScale.set(.35,.35);if(n.startsWith('Oak')){m.map=wd;m.color.multiplyScalar(1.3)}}
  if(n==='Honey plaster')m.color.setHex(0xa08b66);if(n.startsWith('Green paint'))m.color.setHex(0x377753);if(n==='Amber lamplight'){m.color.setHex(0xffcd8e);m.emissive.setHex(0xffb956);m.emissiveIntensity=1.7;}m.needsUpdate=true;
 });
 function place(model,x,z,rot,s=1,raise=0){const g=model.clone(true);g.position.set(x,groundHeight(x,z)+raise,z);g.rotation.y=rot;g.scale.setScalar(s);scene.add(g);return g}
 const glow=new THREE.MeshBasicMaterial({color:new THREE.Color(3.4,1.85,.59)}),darkWood=new THREE.MeshStandardMaterial({map:wd,normalMap:wn,color:0x765638,roughness:.95});
 const stoneWall=new THREE.MeshStandardMaterial({map:cobble,normalMap:sn,color:0xe4d7bb,roughness:1});
 const edgeStone=new THREE.MeshStandardMaterial({normalMap:sn,color:0xd6d1bc,roughness:1});
 function facade(s,off){const {p}=atS(s,off),road=atS(s).p;return {p,angle:Math.atan2(road.x-p.x,road.z-p.z)}}
 function nearBuildings(p,r=0){return housePos.some(([x,z,w])=>Math.hypot(p.x-x,p.z-z)<w+r)}
 const bushes=[],flowerBeds=[],pathStones=[],boulders=[],tufts=[],flowers=[],poles=[],bulbs=[];
 // Hobbiton: an actual loop with independently placed homes, lanes and gardens.
 const homeSpecs=[[.04,10,.98],[.12,-11,.85],[.20,11,.99],[.29,-10,.92],[.38,12,1.08],[.48,-12,.94],[.59,11,.92],[.70,-12,1.05],[.81,11,.82],[.90,-11,.9]];
 for(const [fraction,off,scale] of homeSpecs){const s=fraction*P0,{p,angle}=facade(s,off);if(roadDist(p.x,p.z)<7.2||nearBuildings(p,7))continue;
  let g=place(house,p.x,p.z,angle,scale,-.12);housePos.push([p.x,p.z,7.2*scale]);buildings.push({p,angle});
  if(fraction<.08){const cx=p.x+Math.sin(angle)*4,cz=p.z+Math.cos(angle)*4;worldSign('BAG END',cx,groundHeight(cx,cz)+1.3,cz,angle,2.4,.58);}
  const ax=Math.sin(angle),az=Math.cos(angle),rx=Math.cos(angle),rz=-Math.sin(angle);
  for(let side of [-1,1])halo(p.x+ax*scale+rx*side*1.94*scale,p.y+2.55*scale,p.z+az*scale+rz*side*1.94*scale,1.4,.5);
  for(let j=0;j<95;j++){const u=(j%2?1:-1)*range(2.2,5.4)*scale,w=range(1.2,3.3)*scale,x=p.x+rx*u+ax*w,z=p.z+rz*u+az*w;if(roadDist(x,z)<4.2)continue;const h=range(.12,.32);bushes.push({x,y:groundHeight(x,z)+h*.35,z,sx:h,sy:h*.7,sz:h,color:[0x647c39,0x709452,0x486b3a][j%3]});if(j%3===0)flowerBeds.push({x,y:groundHeight(x,z)+h,z,s:range(.065,.14),color:[0xf2be72,0xb45f73,0xf3e6c2][j%3]})}
  for(let j=1;j<6;j++){let x=p.x+ax*(1.3+j*.72)*scale,z=p.z+az*(1.3+j*.72)*scale;if(roadDist(x,z)<4.1)continue;pathStones.push({x,y:groundHeight(x,z)+.05,z,r:angle+range(-.16,.16),sx:1.16,sy:.11,sz:.64})}
 }
 instanced(new THREE.IcosahedronGeometry(1,1),solid(0x8bae78),bushes,false);instanced(new THREE.IcosahedronGeometry(1,0),solid(0xffffff),flowerBeds,false);instanced(new THREE.BoxGeometry(1,1,1),edgeStone,pathStones,false);
 // Stone edges and hedges follow the *actual* road. Gaps at the party and
 // bridge entrances form real passages rather than lines through scenery.
 for(let s=8;s<END-10;s+=3.0)for(let side of [-1,1]){
  if((s>P0-10&&s<P1+12)||(s>RIVER0&&s<RIVER1)||s>BREE||rnd()<.28)continue;
  let {p,d}=atS(s,side*4.2);if(roadDist(p.x,p.z)<3.88||riverDistance(p.x,p.z)<11)continue;
  for(let h=0;h<2;h++)boulders.push({x:p.x,y:p.y+.12+h*.19,z:p.z,r:Math.atan2(d.x,d.z)+range(-.38,.38),sx:range(.42,.84),sy:range(.28,.42),sz:range(.42,.69),color:[0x9a927d,0x8d9781,0xa99d83][Math.floor(rnd()*3)]})
 }
 instanced(new THREE.DodecahedronGeometry(.59,0),edgeStone,boulders,true);
 for(const f of [.11,.44,.78]){let {p,angle}=facade(f*P0,6.5);if(!nearBuildings(p,2))place(cart,p.x,p.z,angle,.92)}
 // Party green and stage. The road winds around three sides of the oak.
 // A crowd of individually posed, articulated original models surrounds it.
 function hero(type,s,off,act,scale=1,stage=false){addHero(type,toT(s),off,act,scale,stage)}
 hero('grey-wanderer',station(1)-9,-4.45,'staff',1.23);
 hero('young-traveller',station(2)-5,4.35,'wave',1.15);
 hero('gardener',station(2)+2,4.75,'clap',1.10);
 hero('birthday-host',station(11)+8,-4.7,'speech',1.25,true);
 hero('young-traveller',station(12)-5,-4.6,'wave',1.15);
 hero('gardener',station(12)+1,-4.8,'clap',1.1);
 hero('fiddler',station(13)-5,-4.5,'dance',1.1);
 hero('lantern-keeper',station(13)+3,-5.1,'dance',1.1);
 hero('grey-wanderer',station(14)-10,-4.9,'staff',1.24);
 for(let i=0;i<7;i++){const a=i*TAU/7,x=partyCentre.x+Math.cos(a)*8.2,z=partyCentre.z+Math.sin(a)*8.2;if(roadDist(x,z)<6.0)continue;place(i%2?pavilion:banquet,x,z,a,.9)}
 for(let i=0;i<22;i++){
  let a=i*TAU/22,x=partyCentre.x+Math.cos(a)*range(3.6,9.2),z=partyCentre.z+Math.sin(a)*range(3.6,9.2);
  if(roadDist(x,z)<4.25)continue;createPerson(x,z,i);
 }
 // The lane goes beneath lantern swags in the party rather than passing a
 // distant green. In the interior, guests dance and clap around the tree.
 for(let k=0;k<6;k++){const s=P0+23+k*(P1-P0-38)/6;const {p,angle}=facade(s,k%2?5.8:-6.7);if(roadDist(p.x,p.z)>4.8&&!nearBuildings(p,3)){place(pavilion,p.x,p.z,angle,.66);place(banquet,p.x,p.z,angle,.75);for(let j=0;j<2;j++)createPerson(p.x+Math.cos(j*2.4)*2,p.z+Math.sin(j*2.4)*2,k*2+j+22)}swag(s)}
 function swag(s){
  const a=atS(s,4.65).p,b=atS(s,-4.65).p;
  for(const p of [a,b])lineRod(v(p.x,p.y,p.z),v(p.x,p.y+5.0,p.z),.095,matBrown);
  const pts=[],fv=[],fc=[];for(let j=0;j<=14;j++){let f=j/14,u=a.clone().lerp(b,f);u.y+=4.96-.63*Math.sin(f*Math.PI);pts.push(u);if(j%2===0){bulbs.push({x:u.x,y:u.y-.10,z:u.z,s:1});halo(u.x,u.y-.10,u.z,.72,.55)}if(j<14){let e=a.clone().lerp(b,(j+.73)/14),c=new THREE.Color([0xd4684b,0xd6ae5a,0xf0d9a0,0x72989c][j%4]);fv.push(u.x,u.y-.13,u.z,e.x,u.y-.13,e.z,(u.x+e.x)*.5,u.y-.57,(u.z+e.z)*.5);for(let i=0;i<3;i++)fc.push(c.r,c.g,c.b)}}
  scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x35281a})));const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(fv,3));g.setAttribute('color',new THREE.Float32BufferAttribute(fc,3));scene.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})))
 }
 function worldSign(text,x,y,z,angle,w=2.8,h=.62){const m=new THREE.MeshStandardMaterial({map:labelTexture(text),roughness:.8,emissive:0x6e4b21,emissiveIntensity:.22,side:THREE.DoubleSide});const board=mesh(new THREE.PlaneGeometry(w,h),m,x,y,z);board.rotation.y=angle;return board}
 function gate(s,label,w=4.9){const a=atS(s,4.08).p,b=atS(s,-4.08).p,c=atS(s).p,d=atS(s).d;for(const p of [a,b])lineRod(v(p.x,p.y,p.z),v(p.x,p.y+4.85,p.z),.19,darkWood);lineRod(v(a.x,a.y+4.6,a.z),v(b.x,b.y+4.6,b.z),.14,darkWood);worldSign(label,c.x-d.x*.26,c.y+4.18,c.z-d.z*.26,Math.atan2(-d.x,-d.z),w,.82)}
 gate(P0+5,'THE PARTY GREEN');gate(P1+11,'EAST ROAD');
 // River and ferry landing. The drivable timber crossing is a mesh generated
 // from the same native frames as the adjacent road. The land is carved below
 // the water; the kart's contact patch remains on the deck.
 const waterGeo=new THREE.BufferGeometry(),wv=[],wi=[],wu=[];for(let i=0;i<=160;i++){const z=-112+i*1.65,x=riverX(z);for(let side of [-1,1]){wv.push(x+side*10.7,-1.22,z);wu.push(side<0?0:1,i/20)}if(i<160){const k=i*2;wi.push(k,k+2,k+1,k+1,k+2,k+3)}}
 waterGeo.setAttribute('position',new THREE.Float32BufferAttribute(wv,3));waterGeo.setAttribute('uv',new THREE.Float32BufferAttribute(wu,2));waterGeo.setIndex(wi);waterGeo.computeVertexNormals();
 riverMaterial=new THREE.ShaderMaterial({uniforms:{time:{value:0},sky:{value:new THREE.Color(0x769bb0)}},side:THREE.DoubleSide,vertexShader:`varying vec2 uvv; varying vec3 wp;void main(){uvv=uv;wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`uniform float time;uniform vec3 sky;varying vec2 uvv;varying vec3 wp;void main(){float n=sin(wp.z*3.+sin(wp.x*2.)+time*1.7)*.5+.5;float v=sin(wp.x*2.2+wp.z*.48-time*1.3)*.5+.5;float f=pow(max(0.,n*v),7.);vec3 col=mix(vec3(.023,.14,.18),sky,.43+v*.22);col+=f*vec3(.34,.42,.42);float edge=smoothstep(.88,1.,abs(uvv.x-.5)*2.);col=mix(col,vec3(.40,.52,.45),edge*.15);gl_FragColor=vec4(col,1.); #include <colorspace_fragment> }`.replace(' #include','\n#include')});
 scene.add(new THREE.Mesh(waterGeo,riverMaterial));
 // Bridge rails and understructure follow exact road planes.
 const railA=[],railB=[];
 for(let s=RIVER0;s<=RIVER1;s+=2.8){const a=atS(s,3.57,true),b=atS(s,-3.57,true);for(const {p} of [a,b]){if(riverDistance(p.x,p.z)>15.3)continue;lineRod(v(p.x,p.y-.38,p.z),v(p.x,p.y+1.04,p.z),.105,darkWood);if(s%5.6<2.8)lineRod(v(p.x,-2.6,p.z),v(p.x,p.y-.30,p.z),.23,darkWood)}railA.push(a.p.clone().add(v(0,.89,0)));railB.push(b.p.clone().add(v(0,.89,0)))}
 for(let ary of [railA,railB])for(let i=1;i<ary.length;i++)if(riverDistance(ary[i].x,ary[i].z)<15.4)lineRod(ary[i-1],ary[i],.085,darkWood);
 for(let s=RIVER0;s<=RIVER1;s+=1.5){let {p,d}=atS(s,0,true);if(riverDistance(p.x,p.z)>12.3)continue;const o=box(roadWidth,.035,.055,matDark,p.x,p.y+.009,p.z);o.rotation.y=Math.atan2(d.x,d.z);o.visible=true}
 const ferryX=riverX(78)-6.1,ferryZ=78;
 box(4.8,.35,8.7,darkWood,ferryX,-.70,ferryZ);box(4.55,.085,8.45,bridgeMat,ferryX,-.46,ferryZ);
 for(let k of [-1,1]){box(.15,.76,8.6,darkWood,ferryX+k*2.35,-.19,ferryZ);lineRod(v(ferryX+k*2.0,-.48,ferryZ+3.8),v(ferryX+k*2.0,1.42,ferryZ+3.8),.13,darkWood)}
 for(let i=0;i<6;i++)box(5.0,.12,.85,darkWood,ferryX-3.3-i*.58,-.66+i*.13,ferryZ+4);
 worldSign('BRANDYWINE FERRY',ferryX-6.3,1.5,ferryZ+5.2,1.3,3.9,.74);gate(RIVER0-8,'BRANDYWINE RIVER',4.9);
 // A deep woodland corridor, roots and four companions hiding beside the
 // actual racing lane as a dark rider scans the bank.
 const hideS=HIDE-7,hide=atS(hideS,-6.2).p;
 const rootMat=new THREE.MeshStandardMaterial({map:wd,normalMap:wn,color:0x5f4d36,roughness:1});
 for(let i=0;i<7;i++){let a=i*TAU/7,b=v(hide.x+Math.cos(a)*2.9,hide.y+.09,hide.z+Math.sin(a)*2.9);if(roadDist(b.x,b.z)<4.15)continue;lineRod(v(hide.x,hide.y+1.06,hide.z),b,.28,rootMat);lineRod(v(hide.x+Math.cos(a)*1.4,hide.y+.34,hide.z+Math.sin(a)*1.4),b,.14,rootMat)}
 hero('young-traveller',hideS-5,-4.95,'hide',1.03);
 hero('gardener',hideS-1,-5.08,'hide',1.02);
 hero('lantern-keeper',hideS+2,-5.0,'hide',1.01);
 hero('fiddler',hideS+5,-5.0,'hide',1.02);
 riders=[new RiderEncounter(scene,HIDE+4,1,'scan'),new RiderEncounter(scene,RIVER0-24,1,'cross'),new RiderEncounter(scene,station(27)+5,-1,'cross')];
 // Bree — individually proportioned buildings, a real gated lane and the
 // inn's courtyard. The model roofs, doorways and signs belong to this world.
 const plasterTex=plasterPattern();
 const plaster=[0xb2a48a,0xc4b699,0xa0a798,0xa89484].map(color=>new THREE.MeshStandardMaterial({map:plasterTex,color,roughness:.97,normalMap:sn,normalScale:new THREE.Vector2(.16,.16)}));
 const roofMat=new THREE.MeshStandardMaterial({map:roofTiles,normalMap:sn,normalScale:new THREE.Vector2(.23,.23),color:0xb78367,roughness:.95,side:THREE.DoubleSide});
 const windowMat=new THREE.MeshBasicMaterial({color:new THREE.Color(2.0,1.37,.62)});
 function building(p,angle,w,d,h,i,inn=false){
  const g=new THREE.Group();g.rotation.y=angle;
  const corners=[];for(let x of [-w/2,w/2])for(let z of [-d/2,d/2])corners.push(groundHeight(p.x+x*Math.cos(angle)+z*Math.sin(angle),p.z-x*Math.sin(angle)+z*Math.cos(angle)));
  const floor=Math.max(p.y,Math.max(...corners)-.10),foundation=Math.max(.72,floor-Math.min(...corners)+.72);
  g.position.set(p.x,floor,p.z);scene.add(g);
  box(w+.17,foundation,d+.17,stoneWall,0,.72-foundation/2,0,g);box(w,h-.65,d,plaster[i%4],0,(h+.65)/2,0,g);
  // Visible steps and paved frontage connect the entrance to the lane.
  for(let j=0;j<3;j++){const z=d/2+.24+j*.28;const wp=g.localToWorld(v(0,0,z));let hh=Math.max(.09,floor-groundHeight(wp.x,wp.z)+.18-j*.08);box(1.62,hh,.34,stoneWall,0,groundHeight(wp.x,wp.z)-floor+hh/2,z,g)}
  // Roof prism with longitudinal ridge, real eaves and individual trim.
  const ww=w/2+.23,dd=d/2+.29,rise=w*.39;
  const verts=[-ww,h,-dd,ww,h,-dd,0,h+rise,-dd,-ww,h,dd,ww,h,dd,0,h+rise,dd],roof=new THREE.BufferGeometry();roof.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));roof.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,.5,1,0,1,1,1,.5,0],2));roof.setIndex([0,2,1,3,4,5,0,3,5,0,5,2,2,5,4,2,4,1,0,1,4,0,4,3]);roof.computeVertexNormals();const rmesh=new THREE.Mesh(roof,roofMat);rmesh.castShadow=true;rmesh.receiveShadow=true;g.add(rmesh);
  for(let side of [-1,1]){lineRod(v(side*ww,h-.04,-dd),v(side*ww,h-.04,dd),.08,darkWood,g);lineRod(v(side*ww,h+.03,dd),v(0,h+rise,dd),.09,darkWood,g)}
  lineRod(v(0,h+rise,-dd),v(0,h+rise,dd),.095,roofMat,g);
  for(let side of [-1,1]){for(let z of [-d*.34,d*.34]){box(.13,h-.62,.16,darkWood,side*(w/2+.035),(h+.62)/2,z,g)}
   box(.13,.15,d,darkWood,side*(w/2+.04),h*.52,0,g);
   for(let z of [-d*.28,d*.28]){box(.10,.96,.91,darkWood,side*(w/2+.06),h*.73,z,g);box(.11,.72,.65,windowMat,side*(w/2+.121),h*.73,z,g);box(.12,.72,.07,darkWood,side*(w/2+.16),h*.73,z,g);box(.12,.07,.65,darkWood,side*(w/2+.16),h*.73,z,g)}
  }
  for(let x of [-w/2+.08,0,w/2-.08])box(.14,h-.62,.16,darkWood,x,(h+.62)/2,d/2+.025,g);for(let y of [.75,h*.52,h-.07])box(w,.15,.15,darkWood,0,y,d/2+.04,g);
  for(let k of [-1,1])lineRod(v(k*(w/2-.18),h*.53,d/2+.03),v(k*.20,h-.10,d/2+.035),.07,darkWood,g);
  box(1.05,1.95,.12,darkWood,0,.975,d/2+.08,g);box(.82,1.63,.14,matBrown,0,.84,d/2+.10,g);box(.10,.1,.08,matCream,.28,.88,d/2+.22,g);
  const n=inn?3:2;
  for(let y of [1.48,h*.73])for(let j=0;j<n;j++){let xx=(j/(Math.max(1,n-1))-.5)*(w-1.65);if(Math.abs(xx)<.58&&y<2)continue;const ww=.76,hh=.86;box(ww+.17,hh+.17,.11,darkWood,xx,y,d/2+.09,g);box(ww,hh,.12,windowMat,xx,y,d/2+.14,g);box(.075,hh,.14,darkWood,xx,y,d/2+.22,g);box(ww,.075,.14,darkWood,xx,y,d/2+.22,g);
   const q=g.localToWorld(v(xx,y,d/2+.22));if(inn||j===0)halo(q.x,q.y,q.z,1.6,.6)
  }
  box(.65,1.55,.72,stoneWall,w*.28,h+rise*.53,-d*.22,g);box(.82,.17,.9,matDark,w*.28,h+rise*.53+.79,-d*.22,g);
  if(inn){
   // A projecting central gable and balcony distinguish the inn from houses.
   const aw=2.1,az=d/2+.58,ay=h*.72;
   box(3.7,.36,1.2,darkWood,0,ay-.73,az,g);
   for(let j=0;j<8;j++)box(.10,.76,.11,darkWood,-1.72+j*.49,ay-.31,az+.61,g);
   box(3.9,.11,.16,darkWood,0,ay+.06,az+.62,g);
   const gv=[-aw,ay+.15,az+.35,aw,ay+.15,az+.35,0,h+rise*.73,az+.35],gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(gv,3));gg.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,.5,1],2));gg.computeVertexNormals();const gm=new THREE.Mesh(gg,new THREE.MeshStandardMaterial({map:plasterTex,color:0xbca582,side:THREE.DoubleSide}));g.add(gm);
   lineRod(v(-aw,ay+.15,az+.38),v(0,h+rise*.73,az+.38),.10,darkWood,g);lineRod(v(aw,ay+.15,az+.38),v(0,h+rise*.73,az+.38),.10,darkWood,g);
   box(3.42,.40,.9,roofMat,0,2.35,d/2+.47,g);const sign=mesh(new THREE.PlaneGeometry(3.9,.85),new THREE.MeshStandardMaterial({map:labelTexture('THE PRANCING PONY'),emissive:0xc59045,emissiveIntensity:.35,side:THREE.DoubleSide}),0,h*.54,d/2+.32,g);const q=g.localToWorld(v(0,h*.54,d/2+.5));halo(q.x,q.y,q.z,3,.57);for(let side of [-1,1])box(.22,.22,.22,glow,side*1.48,2.06,d/2+.42,g);
   // Tether rails, small paved yard and stacked barrels around the inn.
   for(let j=0;j<4;j++){const o=mesh(new THREE.CylinderGeometry(.32,.37,.76,13),darkWood,-w*.32+j*.69,.43,d/2+.84,g);box(.68,.09,.68,matDark,o.position.x,.72,o.position.z,g)}
  }
  housePos.push([p.x,p.z,Math.max(w,d)*.62]);buildings.push({p,angle});return g
 }
 for(let s=BREE+4,i=0;s<END-13;s+=19,i++){
  for(let side of [-1,1]){
   const inn=Math.abs(s-INN)<12&&side===-1;if(inn)continue;let off=side*range(7.6,9.4),{p,angle}=facade(s+side*3,off);if(roadDist(p.x,p.z)<6||nearBuildings(p,2.8))continue;
   building(p,angle,range(4.6,6.8),range(4.5,5.9),range(3.3,4.8),i+(side+1));
  }
 }
 {const {p,angle}=facade(INN,-9.0);building(p,angle,8.5,7.1,5.2,2,true);
  const sign=atS(INN-10,-4.62).p,dir=atS(INN-10).d;lineRod(v(sign.x,sign.y,sign.z),v(sign.x,sign.y+3.4,sign.z),.12,darkWood);worldSign('THE PRANCING PONY',sign.x,sign.y+3.04,sign.z,Math.atan2(-dir.x,-dir.z),3.45,.87)
 }
 const kerbs=[];for(let s=BREE+4;s<END-5;s+=1.7)for(let side of [-1,1]){let {p,d}=atS(s,side*3.97);kerbs.push({x:p.x,y:p.y+.075,z:p.z,r:Math.atan2(d.x,d.z),sx:.45,sy:.18,sz:.86})};instanced(new THREE.BoxGeometry(1,1,1),edgeStone,kerbs,true);
 for(let i=0;i<3;i++){let {p,angle}=facade(BREE+45+i*37,i%2?-5.15:5.15);if(!nearBuildings(p,0)&&roadDist(p.x,p.z)>4.3){place(cart,p.x,p.z,angle,.7);place(banquet,p.x,p.z,angle,.64)}}
 gate(BREE+1,'BREE',4.0);gate(END-2,'FINISH · THE PRANCING PONY',6.2);
 hero('young-traveller',INN-6,4.8,'wave',1.12);hero('gardener',INN+1,5.2,'clap',1.10);hero('fiddler',INN+7,5.4,'wave',1.07);hero('lantern-keeper',INN+10,5.7,'clap',1.07);
 // Warm roadside lamps, real post positions beyond the racing lane.
 for(let s=12;s<END;s+=23){if(s>WOODS&&s<BREE&&s<RIVER1+20)continue;const {p}=atS(s,(Math.floor(s/23)%2?1:-1)*4.75);if(roadDist(p.x,p.z)<4.1||nearBuildings(p,0)||riverDistance(p.x,p.z)<13)continue;
  lineRod(v(p.x,p.y,p.z),v(p.x,p.y+2.53,p.z),.075,darkWood);box(.40,.09,.4,matDark,p.x,p.y+2.55,p.z);box(.40,.08,.4,matDark,p.x,p.y+2.12,p.z);box(.28,.36,.28,glow,p.x,p.y+2.34,p.z);for(let x of [-.16,.16])for(let z of [-.16,.16])lineRod(v(p.x+x,p.y+2.12,p.z+z),v(p.x+x,p.y+2.56,p.z+z),.021,matDark);halo(p.x,p.y+2.34,p.z,1.85,.62);
  const lamp=new THREE.PointLight(0xffb56a,6.5,8,2);lamp.position.set(p.x,p.y+2.25,p.z);lights.push(lamp);if(s>P0-12&&s<P1+10||s>BREE)scene.add(lamp)
 }
 // Four branches of lantern strings spread beneath the great oak.
 for(let k=0;k<7;k++){const a=k*TAU/7,pts=[];for(let j=0;j<=10;j++){const r=1.1+j*.79,u=v(partyCentre.x+Math.cos(a)*r,partyCentre.y+6.9-Math.sin(j/10*Math.PI)*1.4,partyCentre.z+Math.sin(a)*r);pts.push(u);if(j%2===0){bulbs.push({x:u.x,y:u.y-.12,z:u.z,s:1.2});halo(u.x,u.y-.12,u.z,1.05,.72)}}scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x302219})))}
 instanced(new THREE.SphereGeometry(.115,9,7),glow,bulbs,false);
 const partyLight=new THREE.PointLight(0xffc578,55,21,1.75);partyLight.position.copy(partyCentre).add(v(0,4.8,0));scene.add(partyLight);lights.push(partyLight);
 // Actual branching trees on both sides of the lane, densest in the woodland
 // approach, and hills visible beyond. Spatial cells keep distant meshes culled.
 const variants=[];for(let i=0;i<3;i++){const tree=new Tree();tree.options.seed=391+i*113;tree.options.branch.levels=2;tree.options.branch.length={0:11+i*1.3,1:7+i,2:3.2,3:1};tree.options.branch.radius={0:.63+i*.12,1:.48,2:.32,3:.30};tree.options.branch.children={0:7,1:5,2:3};tree.options.branch.sections={0:7,1:5,2:3,3:3};tree.options.branch.segments={0:8,1:5,2:4,3:3};tree.options.branch.start={1:.29,2:.19,3:.28};tree.options.leaves.count=4;tree.options.leaves.size=2.25+i*.26;tree.options.leaves.tint=[0xbacf85,0xd5cc82,0x94be8c][i];tree.options.leaves.sizeVariance=.7;tree.generate();variants.push(tree)}
 const treeItems=[[],[],[]],treePos=[];
 function treeAt(x,z,i,s=1,r=range(0,TAU),special=false){const p=v(x,groundHeight(x,z),z);if(!special&&(roadDist(x,z)<6.2||riverDistance(x,z)<12.3||nearBuildings(p,2.5)||Math.hypot(x-partyCentre.x,z-partyCentre.z)<23||treePos.some(([a,b])=>Math.hypot(a-x,b-z)<5.6)))return;treePos.push([x,z]);treeItems[i%3].push({x,y:p.y-.06,z,r,sx:s*range(.86,1.1),sy:s,sz:s*range(.83,1.11)});}
 treeAt(partyCentre.x,partyCentre.z,1,1.48,2.8,true);treeAt(hide.x,hide.z,0,1.45,3.1,true);
 for(let s=10,i=0;s<END;s+=10,i++){for(let side of [-1,1]){const dense=s>WOODS-12&&s<BREE-8;const {p}=atS(s,side*(dense?range(7.2,15):range(13,23)));treeAt(p.x,p.z,i+(side+1),range(.68,1.06));if(dense){let a=atS(s,side*range(18,28)).p;treeAt(a.x,a.z,i+1,range(.83,1.20))}}}
 for(let i=0;i<170;i++){let x=range(-91,318),z=range(-95,132);if(roadDist(x,z)<17)continue;treeAt(x,z,i,range(.63,1.25))}
 variants.forEach((tree,i)=>{const cells=new Map();for(const item of treeItems[i]){let key=Math.floor(item.x/32)+','+Math.floor(item.z/32);if(!cells.has(key))cells.set(key,[]);cells.get(key).push(item)}const lm=tree.leavesMesh.material.clone();lm.alphaTest=.47;lm.side=THREE.DoubleSide;for(const items of cells.values()){instanced(tree.branchesMesh.geometry,tree.branchesMesh.material,items,true);instanced(tree.leavesMesh.geometry,lm,items,false)}});
 // Grass and flowers use spatial grids, too; not one giant draw across three
 // regions. Keep the most grass in the Shire, not inside cobbled streets.
 const grassCells=new Map();for(let i=0;i<16000;i++){const s=range(0,END),side=rnd()<.5?-1:1,off=side*range(4.02,s>BREE?10:18),{p}=atS(s,off);if(roadDist(p.x,p.z)<3.95||nearBuildings(p,0)||riverDistance(p.x,p.z)<12||s>BREE&&rnd()<.6)continue;const key=Math.floor(p.x/32)+','+Math.floor(p.z/32);if(!grassCells.has(key))grassCells.set(key,[]);const size=range(.085,.29);grassCells.get(key).push({x:p.x,y:p.y,z:p.z,r:range(0,TAU),sx:size,sy:size*range(.72,1.4),sz:size,color:[0x5d8b42,0x78974b,0x466735,0x638143][i%4]});if(i%18===0&&s<P1)flowers.push({x:p.x,y:p.y+.2,z:p.z,s:range(.055,.115),color:[0xf2d19b,0xd6ae47,0xf0e3ad,0xb882a7][i%4]})}
 const blade=new THREE.BufferGeometry();blade.setAttribute('position',new THREE.Float32BufferAttribute([-.32,0,0,-.12,.82,0,.02,1,0,.22,0,0,0,0,-.26,0,.6,.01,0,.94,.2,0,0,.21,-.05,0,0,-.48,.56,.11,-.6,.78,.12,.11,0,0],3));blade.setIndex([0,1,2,0,2,3,4,5,6,4,6,7,8,9,10,8,10,11]);blade.computeVertexNormals();const gm=new THREE.MeshStandardMaterial({color:0x9bbf73,side:THREE.DoubleSide,roughness:.98});for(const items of grassCells.values())instanced(blade,gm,items,false);instanced(new THREE.IcosahedronGeometry(1,0),solid(0xffefd0),flowers,false);
 fireworks=new FireworkShow(scene,course,partyCentre,{partyStart:toT(P0),partyEnd:toT(P1),dragonAt:toT(DRAGON),routeLength});
 // Directional lights are repositioned with the active sector instead of a
 // single shadow map sitting in the village while the kart crosses the river.
 renderer.shadowMap.needsUpdate=true;
}

let skyMat,skyMesh;
function makeSky(){
 const g=new THREE.SphereGeometry(295,40,24),m=new THREE.ShaderMaterial({
  side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{night:{value:0}},
  vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float night;varying vec3 dir;float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}void main(){vec3 d=normalize(dir);float h=max(0.,d.y);float west=pow(max(0.,dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(-.85,0.,.52)))),2.);vec3 low=mix(vec3(.24,.31,.39),vec3(.78,.38,.18),west*.87);vec3 top=vec3(.025,.065,.15);vec3 col=mix(low,top,pow(h,.49));vec2 p=vec2(atan(d.z,d.x)*4.,h*14.);float c=noise(p*vec2(.8,2.))+noise(p*2.5)*.4+noise(p*6.)*.14;float cloud=smoothstep(.64,.94,c)*smoothstep(.02,.2,h)*(1.-smoothstep(.53,.9,h));col=mix(col,mix(vec3(.20,.21,.28),vec3(.86,.44,.24),west*.75),cloud*.54);float sun=pow(max(0.,dot(d,normalize(vec3(-.85,.10,.52)))),130.);col+=vec3(.78,.27,.08)*sun;float moon=length(d-normalize(vec3(.26,.47,-.88)));col+=vec3(.83,.87,.82)*smoothstep(.017,.013,moon);col+=vec3(.20,.28,.43)*exp(-moon*48.);float star=step(.9977,hash(floor(vec2(atan(d.z,d.x),asin(d.y))*460.)))*smoothstep(.25,.52,h);col=mix(col,col*vec3(.13,.23,.46)+vec3(.004,.004,.018),night);col+=star*vec3(.6,.7,.85)*(0.45+night);gl_FragColor=vec4(col,1.); #include <colorspace_fragment> }`.replace('; #include',';\n #include').replace('> }','>\n }')
 });skyMat=m;const sky=skyMesh=new THREE.Mesh(g,m);sky.renderOrder=-1000;scene.add(sky);
}

function labelTexture(text){const canvas=document.createElement('canvas');canvas.width=512;canvas.height=110;const ctx=canvas.getContext('2d');ctx.fillStyle='#573c26';ctx.fillRect(0,0,512,110);ctx.strokeStyle='#ae915e';ctx.lineWidth=5;ctx.strokeRect(9,9,494,92);ctx.fillStyle='#f7e0a8';ctx.font='bold 35px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,56);const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;return t}
function addHero(type,t,off,act,scale=1,stage=false){
 const p=course(t,off).p,near=course(t-.018).p;const yaw=Math.atan2(near.x-p.x,near.z-p.z);
 let lift=stage?.48:0;
 if(stage){box(2.3,.47,1.55,matBrown,p.x,p.y+.235,p.z).rotation.y=yaw;box(2.4,.08,1.65,matCream,p.x,p.y+.49,p.z).rotation.y=yaw;}
 const figure=characterModels[type].clone(true);figure.position.copy(p);figure.position.y+=lift;figure.rotation.y=yaw;figure.scale.setScalar(scale);scene.add(figure);
 const light=new THREE.PointLight(0xffc990,6.8,8,2);light.position.set(p.x+Math.sin(yaw)*2.8,p.y+2.7,p.z+Math.cos(yaw)*2.8);if(stage){scene.add(light);lights.push(light);}
 registerPerson(figure,act,t*31,figure.position.y,yaw,true);
}
function registerPerson(p,act,phase,baseY,yaw,hero=false){
 const rig={};for(const name of ['RigRoot','Torso','Head','Cape','UpperArmL','UpperArmR','ForearmL','ForearmR','HandL','HandR','ThighL','ThighR','ShinL','ShinR']){const node=p.getObjectByName(name);if(node)rig[name]={node,rest:node.rotation.clone()}}
 people.push({p,rig,act,phase,baseY,yaw,hero});
}
function createPerson(x,z,i){
 if(people.length>=35||roadDist(x,z)<4.2||housePos.some(([a,b,r])=>Math.hypot(a-x,b-z)<r*.82))return;
 let type=charNames[2+Math.abs(i)%4],p=characterModels[type].clone(true),yaw=i*1.7;
 p.position.set(x,groundHeight(x,z),z);p.scale.setScalar(.83+.09*(i%3));p.rotation.y=yaw;scene.add(p);
 registerPerson(p,['dance','clap','wave'][i%3],i*1.6,p.position.y,yaw);
}
function suppressActor(p){p.visible=p.position.distanceToSquared(camera.position)<(high?58*58:36*36)}
function animatePeople(time){
 for(const person of people){const {p,rig,act,phase,baseY,yaw,hero}=person;suppressActor(p);if(!p.visible)continue;const s=time*(act==='dance'?3.8:2.2)+phase, wave=Math.sin(s),sw=Math.cos(s);
  function rot(name,x=0,y=0,z=0){const j=rig[name];if(j)j.node.rotation.set(j.rest.x+x,j.rest.y+y,j.rest.z+z,j.rest.order)}
  p.position.y=baseY+(act==='hide'?-.28:0)+(act==='dance'?.025*Math.sin(s*2):.006*wave);p.rotation.y=yaw+(hero?.08:.22)*Math.sin(s*.38);
  rot('Torso',.035*wave,.07*sw,.045*wave);rot('Head',-.07*sw,.18*Math.sin(s*.57),.05*wave);rot('Cape',.025*sw,0,.035*wave);
  if(act==='hide'){rot('Torso',.22,0,.04);rot('Head',-.12,.13*Math.sin(s*.55),0);rot('ThighL',-.76);rot('ThighR',-.76);rot('ShinL',1.18);rot('ShinR',1.18);rot('UpperArmL',-.73,0,-.12);rot('UpperArmR',-.72,0,.12);rot('ForearmL',-.5);rot('ForearmR',-.5);}
  else if(act==='staff'){rot('UpperArmR',-.10+.09*wave,0,.07);rot('ForearmR',-.14,0,-.06);rot('UpperArmL',-.2+.09*sw,0,-.16-.09*wave);rot('ForearmL',-.2-.18*wave);}
  else if(act==='speech'){rot('UpperArmL',-.34+.22*wave,0,-.82-.22*sw);rot('UpperArmR',-.30-.22*wave,0,.8+.2*sw);rot('ForearmL',-.42-.16*sw);rot('ForearmR',-.46+.14*sw);rot('HandL',.13*wave);rot('HandR',-.10*wave);}
  else if(act==='wave'){rot('UpperArmR',-.66,0,1.18+.12*wave);rot('ForearmR',-1.14+.14*sw,0,.25*wave);rot('HandR',.19*sw,0,.36*wave);rot('UpperArmL',.10*wave,0,-.08);}
  else if(act==='clap'){rot('UpperArmL',-.72,0,-.30-.2*sw);rot('UpperArmR',-.72,0,.30+.2*sw);rot('ForearmL',-.85,0,.2*sw);rot('ForearmR',-.85,0,-.2*sw);}
  else {rot('UpperArmL',-.54+.3*sw,0,-.49-.13*wave);rot('UpperArmR',-.49-.3*sw,0,.53+.13*wave);rot('ForearmL',-.55+.25*wave);rot('ForearmR',-.55-.25*wave);rot('ThighL',.13*wave);rot('ThighR',-.13*wave);rot('ShinL',.10*Math.max(0,sw));rot('ShinR',.10*Math.max(0,-sw));}
 }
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
let q=fresh(),mode=0,ready=false,state='home',elapsed=0,camMode=0,tiltOn=false,muted=false,partyTime=0,maxNeutralOffset=0,railHits=0,riderHits=0,alertUntil=0,alertText='',lastShadow=-999,nearestLightTick=-1;
const keys={},pressed={},motion=newMotion(),audio=sound(),pool=[];
for(let i=0;i<4;i++){const light=new THREE.PointLight(0xffbd79,0,13,1.8);scene.add(light);pool.push(light)}
const progress=()=>clamp(q.s/END,0,1);
const leg=()=>q.s<P0?1:q.s<P1?2:q.s<BREE?3:4;
function setState(s){state=s;document.body.dataset.state=s;$('overlay').hidden=s!=='paused';$('home').hidden=s!=='home';$('finish').hidden=s!=='finished';$('rotate').hidden=!(mobile&&s!=='home'&&innerHeight>innerWidth);if(s!=='drive'){for(let k in keys)keys[k]=false;for(let k in pressed)pressed[k]=false}}
function setMode(n){mode=n;document.body.dataset.mode=n;for(const el of document.querySelectorAll('[data-level]'))el.setAttribute('aria-pressed',String(Number(el.dataset.level)===n));$('hint').textContent=['Tilt or arrows · Automatic road-following','Tilt or arrows · Auto drive with brake','Tilt or arrows · Manual acceleration and braking'][n]}
function restart(){q=fresh();q.s=0;q.dist=14;elapsed=0;partyTime=0;maxNeutralOffset=0;railHits=riderHits=0;alertUntil=0;cue=-1;lastShadow=-999;fireworks?.reset();fireworks?.update(0,0);for(const r of riders)r.reset();update(0)}
async function tilt(){if(tiltOn){motion.stop();tiltOn=false;$('motion').textContent='Enable tilt steering';return;}tiltOn=await motion.start();$('motion').textContent=tiltOn?'Disable tilt steering':'Tilt unavailable';$('notice').textContent=tiltOn?'Hold phone comfortably to calibrate':'Use arrow buttons if tilt is unavailable';$('notice').hidden=false;setTimeout(()=>$('notice').hidden=true,2800)}
function changeCamera(){camMode=(camMode+1)%3;update(0)}
for(const el of document.querySelectorAll('[data-level]'))el.onclick=()=>setMode(+el.dataset.level);
$('drive').onclick=()=>{audio.init();if(mobile&&!tiltOn)tilt();setState('drive');};
$('pause').onclick=()=>setState('paused');$('resume').onclick=()=>setState('drive');$('restart').onclick=()=>{restart();setState('drive')};$('homeButton').onclick=()=>{restart();setState('home')};$('again').onclick=()=>{restart();setState('drive')};$('finish-home').onclick=()=>{restart();setState('home')};
$('camera').onclick=changeCamera;$('sound').onclick=()=>{muted=!muted;audio.mute(muted);$('sound-use').setAttribute('href',muted?'#muteIcon':'#soundIcon')};
$('motion').onclick=tilt;$('centre').onclick=()=>motion.centre();
$('quality').onclick=$('quality-home').onclick=()=>{high=!high;setupComposer();if(ready&&testing)render(0);};
for(const name of ['left','right','gas','brake','reverse','rear']){const el=$(name);el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);pressed[name]=true;el.classList.add('down')});for(const ev of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(ev,()=>{pressed[name]=false;el.classList.remove('down')})}
window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowleft','arrowright','arrowup','arrowdown',' ','w','a','s','d','r','c','escape'].includes(k))e.preventDefault();if(!e.repeat){if(k==='c')changeCamera();if(k==='escape'&&(state==='paused'||state==='drive'))setState(state==='paused'?'drive':'paused')}keys[k]=true});
window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
window.addEventListener('blur',()=>{for(let k in keys)keys[k]=false;for(let k in pressed)pressed[k]=false});
const ctx=$('minimap').getContext('2d'),mapBounds={x0:-58,x1:280,z0:-45,z1:85};
const mapP=p=>[8+(p.x-mapBounds.x0)/(mapBounds.x1-mapBounds.x0)*128,72+(p.z-(mapBounds.z0+mapBounds.z1)/2)*.37];
function minimap(){ctx.clearRect(0,0,144,144);ctx.lineWidth=3.2;ctx.strokeStyle='#e6ecf5';ctx.beginPath();samples.forEach((p,i)=>{const [x,y]=mapP(p);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)});ctx.stroke();ctx.strokeStyle='#fee063';ctx.beginPath();samples.filter((p,i)=>roadSamples[i]?.s<=q.s+12).forEach((p,i)=>{let [x,y]=mapP(p);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)});ctx.stroke();let [x,y]=mapP(trackFrame(q.s).pos.multiplyScalar(1/NATIVE));ctx.fillStyle='#ffdc43';ctx.beginPath();ctx.arc(x,y,5,0,TAU);ctx.fill();ctx.strokeStyle='#102856';ctx.lineWidth=1.7;ctx.stroke();const [fx,fz]=mapP(atS(END).p);ctx.fillStyle='#fff';ctx.fillRect(fx-2,fz-3,4,6)}
let cue=-1;
const sceneCues=[
 [0,station(1)+17,'Hobbiton · Bag End'],
 [station(2)-20,station(3),'Frodo and Samwise'],
 [P0-12,station(11)+26,'Bilbo’s birthday · The Party Green'],
 [DRAGON-13,station(14)+5,'Merry and Pippin · Firework finale'],
 [P1-2,WOODS+12,'The East Road · Leaving the Shire'],
 [HIDE-25,HIDE+16,'Frodo, Sam, Merry and Pippin hide beneath the roots'],
 [RIVER0-38,RIVER0-2,'Ringwraiths! Keep clear of the rider'],
 [RIVER0-1,RIVER1+8,'The Brandywine · Escape across the river'],
 [BREE-10,station(27)-2,'Bree · Through the village gates'],
 [station(27)-2,station(27)+25,'Ringwraith in Bree · Steer around the rider'],
 [INN-23,END+1,'The Prancing Pony · Finish']];
function announce(s){if(elapsed<alertUntil){$('stage-cue').textContent=alertText;$('stage-cue').classList.add('show','alert');return}
 $('stage-cue').classList.remove('alert');const n=sceneCues.findIndex(([a,b])=>s>=a&&s<=b);if(n===cue&&!$('stage-cue').classList.contains('alert')){if(n>=0)$('stage-cue').textContent=sceneCues[n][2];return}
 cue=n;$('stage-cue').textContent=n>=0?sceneCues[n][2]:'';$('stage-cue').classList.toggle('show',n>=0)}
function finish(){q.s=END;q.speed=0;q.side=0;q.steer=0;$('finish-time').textContent='Time: '+Math.floor(elapsed/60)+':'+String(Math.floor(elapsed%60)).padStart(2,'0')+' · '+(riderHits?'Riders avoided: '+(2-riderHits)+'/2':'Clear escape');setState('finished')}
// Native acceleration, brakes, tilt, bend and advanced steering remain in
// advance(). Assisted modes get explicit neutral centre-line stabilization.
// It compensates for the much tighter curves in this pilot, rather than
// making the driver manually follow the bend when they are not steering.
function step(dt,raw,gas,brake,rev){
 for(let left=dt;left>1e-7;left-=1/90){
  const h=Math.min(left,1/90), assisted=mode<2, target=raw*4.35;
  let steer=raw;
  if(assisted){
   const feed=(mode===0?65/7.45:104/9.16)*bend(q.s+6);
   steer=clamp(raw*.52+feed+.19*(target-q.x)-.10*q.side,-1,1);
  }
  const oldX=q.x,oldS=q.s;
  const result=advance(q,steer,h,mode,false,mode===1?true:gas,brake,[],rev);
  if(result.hit)railHits++;
  if(assisted&&!q.bounce){
   // Smooth lane-following support is part of the physics path. User input
   // remains an offset target and is never replaced by the camera.
   const gain=Math.abs(raw)<.04?2.8:1.35, correction=(target-q.x)*(1-Math.exp(-gain*h));
   q.x=clamp(q.x+correction,-5.9,5.9);
   q.side+=(clamp((target-oldX)*1.6,-5.5,5.5)-q.side)*(1-Math.exp(-3.6*h));
   q.yaw+=(Math.atan2(q.side,Math.max(q.speed,6))-q.yaw)*(1-Math.exp(-7*h));
  }
  const lim=speedLimit(q.s,mode);if(q.speed>lim)q.speed=Math.max(lim,q.speed-25*h);
  if(q.s>nativeLength-20||q.s<0){q.s=0;q.dist=14}
  if(q.s>=P0&&q.s<=P1)partyTime+=h;
  if(Math.abs(raw)<.06&&assisted)maxNeutralOffset=Math.max(maxNeutralOffset,Math.abs(q.x));
  for(const r of riders){r.update(h,q.s);if(r.collision(q)){r.hit=true;riderHits++;q.speed*=.48;q.grit=.55;q.hit=.25;alertText='Close call! Steer around the rider';alertUntil=elapsed+2.4;}}
  if(q.s>=END-1){finish();break}
 }
}
function update(dt){
 if(!ready&&dt>0)return;
 const rawKeys=Number(Boolean(keys.arrowright||keys.d||pressed.right))-Number(Boolean(keys.arrowleft||keys.a||pressed.left));const steer=rawKeys===0&&tiltOn&&motion.ready?motion.value:rawKeys;
 const gas=!!(keys.arrowup||keys.w||pressed.gas),brake=!!(keys.arrowdown||keys.s||keys[' ']||pressed.brake),rev=!!(keys.x||pressed.reverse);
 if(state==='drive'&&dt>0){elapsed+=dt;step(dt,steer,gas,brake,rev);}
 const f=trackFrame(q.s),cockpit=camMode===2,rear=!!(keys.r||pressed.rear),hi=camMode===1;
 pose(kart.root,f,q.x,.036,q.yaw-q.spin);kart.ride(q,f);kart.animate(dt,q.speed,q.steer,elapsed,false,cockpit);
 const px=kart.root.position.clone().multiplyScalar(1/NATIVE);
 tireShadow.position.copy(f.at(q.x,.018)).multiplyScalar(1/NATIVE);tireShadow.rotation.set(f.pitch,f.yaw,f.bank,'YXZ');
 familyCamera(camera,q,f,RINGS,cockpit,rear,hi);
 if(!cockpit&&!rear){const back=trackFrame(q.s-(hi?13:9.4)),ahead=trackFrame(q.s+12.8);const origin=f.at(q.x*.82,(hi?11.6:6.1)+q.air).addScaledVector(f.dir,-(hi?13:9.4));camera.position.copy(back.at(q.x*.82,(hi?11.6:6.1)+q.air)).lerp(origin,.47);camera.fov=(hi?67:65)+clamp(q.speed/65,0,1)*5;camera.up.set(0,1,0);camera.lookAt(ahead.at(q.x*.68,2.2+(q.s>P0&&q.s<P1?.34:0)));}
 camera.position.multiplyScalar(1/NATIVE);camera.updateProjectionMatrix();if(skyMesh)skyMesh.position.copy(camera.position);for(const o of staticHalos)o.visible=o.position.distanceToSquared(camera.position)<(high?52*52:30*30);
 // Warm dusk, a blue night at the party, then an overcast dawn beyond the river.
 const t=progress(),dark=.21+.72*clamp((q.s-(P0-75))/62,0,1)*(1-clamp((q.s-(RIVER1-12))/90,0,1))+.21*clamp((q.s-BREE)/100,0,1);
 if(skyMat)skyMat.uniforms.night.value=dark;skyLight.intensity=1.72-dark*.76;skyLight.color.setHex(0xa8c4ff);sun.intensity=1.73-dark*1.37;sun.color.setHex(dark>.55?0xffd5aa:0xffb975);scene.environmentIntensity=.45-dark*.18;scene.fog.color.setRGB(.22-dark*.115,.285-dark*.125,.32-dark*.12);
 if(q.s>BREE-15)scene.fog.density=.012;else if(q.s>WOODS&&q.s<RIVER0)scene.fog.density=.015;else scene.fog.density=.009;
 if(riverMaterial)riverMaterial.uniforms.time.value=elapsed;
 if(Math.abs(q.s-lastShadow)>38){lastShadow=q.s;sun.position.set(px.x-56,px.y+49,px.z+35);sun.target.position.copy(px);sun.target.updateMatrixWorld();renderer.shadowMap.needsUpdate=true}
 if(Math.floor(elapsed*3)!==nearestLightTick||dt===0){nearestLightTick=Math.floor(elapsed*3);const nearest=lights.map(l=>({l,d:l.position.distanceToSquared(px)})).sort((a,b)=>a.d-b.d);pool.forEach((l,i)=>{let n=nearest[i];if(n&&n.d<580){l.position.copy(n.l.position);l.color.copy(n.l.color);l.distance=n.l.distance;l.intensity=n.l.intensity}else l.intensity=0})}
 $('mph').textContent=Math.round(Math.abs(q.speed)*2.237);$('lap').textContent=leg();minimap();announce(q.s);animatePeople(elapsed);
 if(state==='drive'&&dt>0)fireworks?.update(dt,t);
 if(!testing)audio.update(state==='drive',q,false,false);
}
function render(dt){if(composer)composer.render(dt);else renderer.render(scene,camera)}
let prev=performance.now(),frames=0,started=prev,measuredFPS=0;
function loop(now){requestAnimationFrame(loop);const dt=clamp((now-prev)/1000,0,.15);prev=now;if(!ready||testing)return;update(dt);render(dt);if(++frames&&now-started>1600){measuredFPS=frames*1000/(now-started);frames=0;started=now}}
window.addEventListener('resize',()=>{resize();$('rotate').hidden=!(mobile&&state!=='home'&&innerHeight>innerWidth)});
function surfaceQA(){
 const ray=new THREE.Raycaster(),down=v(0,-1,0);let maxError=0,maxTerrain=0,misses=0,occluded=0,count=0;
 scene.updateMatrixWorld(true);
 for(let s=1;s<END;s+=13)for(const x of [-5.4,0,5.4]){
 const p=trackFrame(s).at(x,0).multiplyScalar(1/NATIVE);
 ray.set(p.clone().add(v(0,30,0)),down);
 const hit=ray.intersectObject(roadMesh)[0],ground=ray.intersectObject(terrainMesh)[0];count++;
 if(!hit){misses++;continue}maxError=Math.max(maxError,Math.abs(hit.point.y-p.y));
 if(ground&&ground.point.y>hit.point.y+.035){occluded++;maxTerrain=Math.max(maxTerrain,ground.point.y-hit.point.y)}
 }
 return {count,misses,occluded,maxError,maxTerrain}
}
window.__shire={surfaceQA(){return testing?surfaceQA():null},get state(){return {ready,t:progress(),s:q.s,offset:q.x,speed:q.speed,elapsed,partyTime,maxNeutralOffset,railHits,riderHits,hazards:riders.map(r=>({station:r.station,s:r.s,offset:r.offset,hit:r.hit,kind:r.kind})),fps:measuredFPS,high,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,models:buildings.length,characters:people.length,mode,state,trackLength:END,tiltReady:motion.ready,particles:fireworks?.particles.length,dragon:!!fireworks?.dragon,dragonDone:fireworks?.dragonDone,marks:{partyStart:P0,partyEnd:P1,dragon:DRAGON,woods:WOODS,hide:HIDE,river:RIVER0,riverEnd:RIVER1,bree:BREE,inn:INN,end:END},contact:{y:kart.root.position.y/NATIVE,road:trackFrame(q.s).at(q.x,0).y/NATIVE}}},seek(f){q.s=f*END;q.dist=q.s+14;lastShadow=-999;for(const r of riders)r.update(0,q.s);update(0)},pause(){setState('paused')},play(){setState('drive')},restart(){restart();setState('drive')},mode:setMode,control(k,val){keys[k]=val},capture(f,seconds=2.5){
 if(!testing)return null;setState('drive');q=fresh();q.s=f*END;q.dist=q.s+14;elapsed=seconds;fireworks.reset();for(let a=0;a<seconds;a+=.04)fireworks.update(.04,f);for(const r of riders){r.reset();for(let a=0;a<seconds;a+=.04)r.update(.04,q.s)}lastShadow=-999;update(0);render(0);return renderer.domElement.toDataURL('image/jpeg',.91)},advance(dt){if(testing){update(dt);return this.state}}};
setMode(0);setState('home');
loadWorld().then(()=>{for(const l of lights)l.removeFromParent();batchScenery();ready=true;restart();$('loading').classList.add('done');prev=performance.now();started=prev;if(testing)render(0);requestAnimationFrame(loop)}).catch(e=>{console.error(e);$('error').hidden=false;$('error').textContent='Could not load the scene: '+e.message;$('loading').classList.add('done')});
