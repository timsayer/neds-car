import './style.css';
import './race.css';
import './preview.css';
import {FireworkShow} from './fireworks.js';
import {advance, fresh, newMotion} from '@legacy/drive.js';
import {ringsCurves,RINGS} from '@legacy/rings.js';
import {courses} from '@legacy/courses.js';
import {chooseTrack,frame as trackFrame,length as nativeLength,pose} from '@legacy/track.js';
import {makeKart} from '@legacy/kart.js';
import {familyCamera} from '@legacy/familyview.js';
import {sound} from '@legacy/sound.js';
import * as THREE from 'three';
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
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(69,innerWidth/innerHeight,.15,340);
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
const hills=[[-74,-36,17,29],[-44,-79,21,32],[44,-78,14,36],[81,29,19,37],[-75,66,13,34],[45,83,16,35]];
const groundHeight=(x,z)=> .85*Math.sin(x*.063)+.58*Math.cos(z*.079)+.23*Math.sin((x+z)*.12)+hills.reduce((a,[cx,cz,h,w])=>a+h*Math.exp(-((x-cx)**2+(z-cz)**2)/(w*w))*.95,0);
const route=new THREE.CatmullRomCurve3([v(-27,0,39),v(-40,0,20),v(-35,0,-4),v(-14,0,-26),v(11,0,-32),v(34,0,-17),v(38,0,8),v(24,0,30),v(1,0,42)],true,'centripetal');
route.arcLengthDivisions=1200;route.updateArcLengths();const routeLength=route.getLength(),roadWidth=7.3;
function course(t,offset=0){let p=route.getPointAt((t+1)%1),d=route.getTangentAt((t+1)%1);p.x+=d.z*offset;p.z-=d.x*offset;p.y=groundHeight(p.x,p.z);return {p,d}}
const samples=Array.from({length:240},(_,i)=>route.getPointAt(i/240));function roadDist(x,z){let best=9999;for(let p of samples){const s=(x-p.x)**2+(z-p.z)**2;if(s<best)best=s}return Math.sqrt(best)}
function groundGeo(size,seg){const g=new THREE.PlaneGeometry(size,size,seg,seg).rotateX(-Math.PI/2),p=g.attributes.position,uv=g.attributes.uv,colors=[];const c=new THREE.Color();for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,groundHeight(x,z));uv.setXY(i,x/5,z/5);const tint=.79+.19*Math.sin(x*.075+Math.cos(z*.10))+.14*Math.cos(z*.12);c.setRGB(tint*.96,tint,tint*.87);colors.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g}
function makeRoad(mat){const p=[],uv=[],idx=[];const N=680,S=10;for(let i=0;i<=N;i++){const t=i/N,w=roadWidth/2+.25*Math.sin(i*.13);for(let j=0;j<=S;j++){const off=(j/S*2-1)*w,{p:q}=course(t%1,off);p.push(q.x,q.y+.035+.045*(1-Math.abs(off)/w),q.z);uv.push(j/S*2.2,t*routeLength/4.3)}if(i<N)for(let j=0;j<S;j++){const a=i*(S+1)+j,b=a+S+1;idx.push(a,b,a+1,b,b+1,a+1)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();if(g.attributes.normal.getY(100)<0){for(let i=0;i<idx.length;i+=3){[idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]]}g.setIndex(idx);g.computeVertexNormals()}const road=new THREE.Mesh(g,mat);road.receiveShadow=true;scene.add(road)}
const solid=(c,rough=.8,metal=0)=>new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:metal});
const softCanvas=document.createElement('canvas');softCanvas.width=softCanvas.height=64;const sc=softCanvas.getContext('2d');const grad=sc.createRadialGradient(32,32,0,32,32,32);grad.addColorStop(0,'rgba(255,239,199,.9)');grad.addColorStop(.14,'rgba(255,200,125,.50)');grad.addColorStop(.42,'rgba(255,164,71,.15)');grad.addColorStop(1,'rgba(255,150,55,0)');sc.fillStyle=grad;sc.fillRect(0,0,64,64);const softTex=new THREE.CanvasTexture(softCanvas);softTex.colorSpace=THREE.SRGBColorSpace;
function halo(x,y,z,size,opacity=.55){const o=new THREE.Sprite(new THREE.SpriteMaterial({map:softTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity}));o.position.set(x,y,z);o.scale.set(size,size,1);scene.add(o);return o}
const matBrown=solid(0x5b3a23),matDark=solid(0x232721),matCream=solid(0xd7bd8a);
const dummy=new THREE.Object3D();
function instanced(g,mat,items,shadows=true){const mesh=new THREE.InstancedMesh(g,mat,items.length);items.forEach((p,i)=>{dummy.position.set(p.x,p.y,p.z);dummy.rotation.set(p.rx||0,p.r||0,p.rz||0);dummy.scale.set(p.sx??p.s??1,p.sy??p.s??1,p.sz??p.s??1);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);if(p.color)mesh.setColorAt(i,new THREE.Color(p.color))});mesh.castShadow=shadows;mesh.receiveShadow=true;mesh.computeBoundingSphere();scene.add(mesh);return mesh}
function mesh(g,m,x,y,z,parent=scene){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function box(w,h,d,m,x,y,z,parent=scene,round=false){return mesh(round?new RoundedBoxGeometry(w,h,d,2,Math.min(w,h,d)*.16):new THREE.BoxGeometry(w,h,d),m,x,y,z,parent)}
function lineRod(a,b,r,m,parent=scene,n=8){const d=b.clone().sub(a),o=mesh(new THREE.CylinderGeometry(r,r,d.length(),n),m,...a.clone().add(b).multiplyScalar(.5).toArray(),parent);o.quaternion.setFromUnitVectors(v(0,1,0),d.normalize());return o}
const buildings=[], people=[], lights=[], housePos=[];
const charNames=['grey-wanderer','birthday-host','young-traveller','gardener','lantern-keeper','fiddler'];
const characterModels={};
const partyCentre=course(.325,-15).p;
let fireworks;

let turf,wood,stone,roadMaterial;
async function loadWorld(){
 const [gr,gn,rd,rn,wd,wn,st,sn,hdr,...models]=await Promise.all([tex('grass-color',true),tex('grass-normal',false),tex('road-color',true),tex('road-normal',false),tex('wood-color',true),tex('wood-normal',false),tex('stone-color',true),tex('stone-normal',false),new RGBELoader(mgr).loadAsync(asset('tex/sky.hdr')), ...['hill-home','banquet','pavilion','cart',...charNames].map(m=>gltf.loadAsync(asset('models/'+m+'.glb')))]);
 hdr.mapping=THREE.EquirectangularReflectionMapping;scene.environment=hdr;scene.environmentIntensity=.43;scene.environmentRotation.y=1.6;makeSky();
 turf=new THREE.MeshStandardMaterial({map:gr,normalMap:gn,normalScale:new THREE.Vector2(.40,.40),roughness:.96,vertexColors:true,color:0x9ed17b});
 wood={map:wd,normalMap:wn};stone={map:st,normalMap:sn};
 roadMaterial=new THREE.MeshStandardMaterial({map:rd,normalMap:rn,normalScale:new THREE.Vector2(.55,.55),roughness:.96,color:0xded0a7,side:THREE.DoubleSide});
 const terrain=new THREE.Mesh(groundGeo(300,230),turf);terrain.receiveShadow=true;scene.add(terrain);makeRoad(roadMaterial);
 const [house,banquet,pavilion,cart,...characters]=models.map(a=>a.scene);
 characters.forEach((m,i)=>{characterModels[charNames[i]]=m;m.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true;}})});

 for(let model of [house,banquet,pavilion,cart]){
  model.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;o.receiveShadow=true;const m=o.material;m.side=THREE.DoubleSide;const n=m.name;
   if(n==='Turf'){m.map=gr;m.normalMap=gn;m.normalScale.set(.5,.5);m.color.setHex(0x83bc6d)}
   else if(n.startsWith('Shale')){m.map=st;m.normalMap=sn;m.normalScale.set(.65,.65);m.color.setHex(0xddd3ae)}
   else if(n.startsWith('Oak')||n.startsWith('Green paint')){m.normalMap=wn;m.normalScale.set(.35,.35);if(n.startsWith('Oak')){m.map=wd;m.color.multiplyScalar(1.3)}}
   if(n==='Honey plaster')m.color.setHex(0x9d8863);if(n.startsWith('Green paint'))m.color.setHex(0x377753);if(n==='Amber lamplight'){m.color.setHex(0xffcd8e);m.emissive.setHex(0xffb956);m.emissiveIntensity=1.6;}
   m.needsUpdate=true;
  })
 }
 function place(model,x,z,rot,s=1,raise=0){const group=model.clone(true);group.position.set(x,groundHeight(x,z)+raise,z);group.rotation.y=rot;group.scale.setScalar(s);scene.add(group);return group}
 // Homes face the lane, tucked into both sides of the valley.
 for(const [t,offset,s] of [[.025,10.7,.95],[.09,-10.2,.78],[.16,12.8,.92],[.235,-11.4,1.04],[.32,12.6,.83],[.53,13.3,1.05],[.61,-11.4,.82],[.88,-12.4,.9]]){
  const {p}=course(t,offset),r=course(t).p,angle=Math.atan2(r.x-p.x,r.z-p.z);place(house,p.x,p.z,angle,s,-.12);housePos.push([p.x,p.z,8*s]);buildings.push({p,angle});
  // Front garden footpath; small lights nearby.
  let ax=Math.sin(angle),az=Math.cos(angle),rightX=Math.cos(angle),rightZ=-Math.sin(angle);
  for(let j of [-1,1]){let lx=p.x+ax*1.0*s+rightX*j*1.94*s,lz=p.z+az*1.0*s+rightZ*j*1.94*s;halo(lx,p.y+2.55*s,lz,1.55*s,.60)}
  // Individual garden beds and sawn post-and-rail fences, not repeated barriers.
  let garden=[],flowers=[];
  for(let j=0;j<80;j++){let side=j%2?1:-1,u=side*range(2.4,5.5)*s,w=range(.72,2.55)*s,x=p.x+rightX*u+ax*w,z=p.z+rightZ*u+az*w;if(roadDist(x,z)<3.9)continue;let hh=range(.12,.34);garden.push({x,y:groundHeight(x,z)+hh*.4,z,sx:hh,sy:hh*.72,sz:hh,color:[0x59814b,0x728f4c,0x486d3c][j%3]});if(j%4===0)flowers.push({x,y:groundHeight(x,z)+hh,z,s:range(.07,.13),color:[0xf2cb79,0xbd6470,0xe3d7c0][j%3]})}
  instanced(new THREE.IcosahedronGeometry(1,1),solid(0x9fc477),garden,false);instanced(new THREE.IcosahedronGeometry(1,0),solid(0xffffff),flowers,false);
  
  const flagItems=[];
  for(let i=1;i<=4;i++){let x=p.x+ax*(1.4+i*.85)*s,z=p.z+az*(1.4+i*.85)*s;flagItems.push({x,y:groundHeight(x,z)+.06,z,r:angle+range(-.15,.15),sx:1.15,sy:.13,sz:.68})}instanced(new THREE.BoxGeometry(1,1,1),solid(0x8a8370),flagItems,false);
 }
 // Low stone walls and rustic fence posts follow the winding road.
 const rocks=[],posts=[],rails=[],flower=[],grassTufts=[],flowers=[],shrubs=[];
 for(let i=0;i<290;i++){let t=i/290;for(let side of [-1,1]){if((i+side*11)%97<12||rnd()<.22)continue;let {p,d}=course(t,side*(4.45+range(-.1,.2)));if(roadDist(p.x,p.z)<4.05)continue;for(let h=0;h<2;h++)rocks.push({x:p.x,y:p.y+.10+h*.25,z:p.z,r:Math.atan2(d.x,d.z)+range(-.3,.3),sx:range(.56,.91),sy:range(.35,.54),sz:range(.44,.68),color:[0x9e9a83,0x8e9280,0xa3987c,0x828b78][Math.floor(rnd()*4)]})}}
 instanced(new THREE.DodecahedronGeometry(.62,0),new THREE.MeshStandardMaterial({color:0xd6d1bc,normalMap:sn,roughness:1}),rocks,true);
 // Central party green, a large oak surrounded by the celebration.
 const partyX=partyCentre.x,partyZ=partyCentre.z;
 // The festival surrounds the driving route; unique hero figures face approaching karts.
 addHero('grey-wanderer',.072,-4.10,'staff',1.24);
 addHero('birthday-host',.242,4.5,'speech',1.22,true);
 addHero('fiddler',.236,6.1,'clap',1.03);
 addHero('lantern-keeper',.249,6.3,'wave',1.02);
 addHero('young-traveller',.304,-4.23,'wave',1.15);
 addHero('gardener',.313,-4.65,'clap',1.12);
 addHero('lantern-keeper',.321,-5.75,'dance',1.06);
 addHero('fiddler',.33,-6.2,'dance',1.11);
 addHero('grey-wanderer',.387,4.1,'staff',1.24);

 for(let i=0;i<5;i++){let x=partyX+Math.cos(i*TAU/5)*8,z=partyZ+Math.sin(i*TAU/5)*8;if(roadDist(x,z)<7||housePos.some(([hx,hz,r])=>Math.hypot(x-hx,z-hz)<r))continue;place(pavilion,x,z,range(0,TAU),.82);place(banquet,x+range(-1,1),z+range(-1,1),range(0,TAU),.92)}
 for(let i=0;i<7;i++){let a=i*TAU/7,x=partyX+Math.cos(a)*12.2,z=partyZ+Math.sin(a)*12.2;if(roadDist(x,z)<6||housePos.some(([hx,hz,r])=>Math.hypot(x-hx,z-hz)<r))continue;place(banquet,x,z,a,1);for(let j=0;j<2;j++)createPerson(x+Math.cos(a)*1.9+j*.8,z+Math.sin(a)*1.9,i*2+j)}
 for(let k=0;k<4;k++){
   let t=.255+k*.054,side=k%2?1:-1,{p}=course(t,side*9.6),q=course(t).p,rot=Math.atan2(q.x-p.x,q.z-p.z);
   if(housePos.some(([x,z,r])=>Math.hypot(x-p.x,z-p.z)<r)) {p.x+=Math.sin(rot)*-5;p.z+=Math.cos(rot)*-5}
   place(pavilion,p.x,p.z,rot,.72);place(banquet,p.x,p.z,rot,.77);for(let i=0;i<2;i++)createPerson(p.x+Math.sin(i*1.6)*2.6,p.z+Math.cos(i*1.6)*2.6,k*4+i+19);
   // Two swags cross the actual track.
   const a=course(t,4.6).p,b=course(t,-4.6).p;for(let end of [a,b])lineRod(v(end.x,end.y,end.z),v(end.x,end.y+5.2,end.z),.095,matBrown);
   const line=[],fv=[],fc=[];for(let j=0;j<=18;j++){let f=j/18,u=a.clone().lerp(b,f);u.y+=5.1-.64*Math.sin(f*Math.PI);
    line.push(u);if(j%3===0){mesh(new THREE.SphereGeometry(.09,8,6),new THREE.MeshBasicMaterial({color:new THREE.Color(2.7,1.65,.64)}),u.x,u.y-.11,u.z);halo(u.x,u.y-.11,u.z,.66,.5)}
    if(j<18){let e=a.clone().lerp(b,(j+.67)/18);const c=new THREE.Color([0xd4684b,0xd7ae53,0xc6c181,0x75989b][j%4]);fv.push(u.x,u.y-.14,u.z,e.x,u.y-.14,e.z,(u.x+e.x)*.5,u.y-.65,(u.z+e.z)*.5);for(let f=0;f<3;f++)fc.push(c.r,c.g,c.b)}
   }
   scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(line),new THREE.LineBasicMaterial({color:0x322b1d})));
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(fv,3));g.setAttribute('color',new THREE.Float32BufferAttribute(fc,3));scene.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})));
 }
 for(const t of [.11,.41,.72]){let {p}=course(t,7.2);place(cart,p.x,p.z,range(0,TAU),.9)}
 // A forest of actual branching and leaf geometry. Only three meshes per species are created; other trees are instances.
 const variants=[];
 for(let i=0;i<3;i++){
  let tree=new Tree();tree.options.seed=391+i*113;tree.options.branch.levels=2;tree.options.branch.length={0:11+i*1.3,1:7+i,2:3.2,3:1};tree.options.branch.radius={0:.63+i*.12,1:.48,2:.32,3:.30};tree.options.branch.children={0:7,1:5,2:3};tree.options.branch.sections={0:7,1:5,2:3,3:3};tree.options.branch.segments={0:8,1:5,2:4,3:3};tree.options.branch.start={1:.29,2:.19,3:.28};tree.options.leaves.count=4;tree.options.leaves.size=2.25+i*.26;tree.options.leaves.tint=[0xbacf85,0xd5cc82,0x94be8c][i];tree.options.leaves.sizeVariance=.7;tree.generate();variants.push(tree)
 }
 const treeItems=[[],[],[]];for(let i=0;i<103;i++){const radius=i<38?range(54,81):range(73,120),angle=range(0,TAU);let x=Math.sin(angle)*radius,z=Math.cos(angle)*radius;if((x<-10&&z>32&&z<82&&x>-49)||roadDist(x,z)<10||housePos.some(([a,b,r])=>Math.hypot(x-a,z-b)<r+3))continue;treeItems[i%3].push({x,y:groundHeight(x,z)-.1,z,r:range(0,TAU),sx:range(.62,1.15),sy:range(.65,1.18),sz:range(.70,1.1)})}
 for(let i=0;i<27;i++){let t=i/27,side=i%2===0?1:-1,{p}=course(t,side*range(13.8,21));if(housePos.some(([a,b,r])=>Math.hypot(p.x-a,p.z-b)<r+3)||Math.hypot(p.x-partyX,p.z-partyZ)<18)continue;treeItems[i%3].push({x:p.x,y:p.y,z:p.z,r:range(0,TAU),s:range(.65,.94)})}
 treeItems[1].push({x:partyX,y:groundHeight(partyX,partyZ),z:partyZ,r:2.8,s:1.45});
 const lanterns=[];
 for(let k=0;k<5;k++){const a=k*TAU/5,points=[];for(let j=0;j<=12;j++){const r=2+j*.62,u=v(partyX+Math.cos(a)*r,partyCentre.y+8.2-Math.sin(j/12*Math.PI)*2.2,partyZ+Math.sin(a)*r);points.push(u);if(j%2===0){lanterns.push({x:u.x,y:u.y-.17,z:u.z,s:1});halo(u.x,u.y-.17,u.z,1.2,.65)}}scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color:0x402c1b})))}
 instanced(new THREE.SphereGeometry(.18,10,8),new THREE.MeshBasicMaterial({color:new THREE.Color(3,1.75,.54)}),lanterns,false);
 const partyLight=new THREE.PointLight(0xffc578,63,25,1.8);partyLight.position.set(partyX,partyCentre.y+5,partyZ);scene.add(partyLight);
 fireworks=new FireworkShow(scene,course,partyCentre);

 variants.forEach((tree,i)=>{const cells=new Map();for(let item of treeItems[i]){let key=Math.floor(item.x/45)+','+Math.floor(item.z/45);if(!cells.has(key))cells.set(key,[]);cells.get(key).push(item)}const lm=tree.leavesMesh.material.clone();lm.alphaTest=.48;lm.side=THREE.DoubleSide;for(let items of cells.values()){instanced(tree.branchesMesh.geometry,tree.branchesMesh.material,items,true);instanced(tree.leavesMesh.geometry,lm,items,false)}});
 // Grasses, flower patches, scattered boulders: concentrated at the road shoulders and gardens.
 for(let i=0;i<11000;i++){let t=rnd(),side=rnd()<.5?-1:1,off=side*range(3.95,22),{p}=course(t,off);if(roadDist(p.x,p.z)<4||housePos.some(([x,z,r])=>Math.hypot(p.x-x,p.z-z)<r*.78))continue;
  let s=range(.09,.27);grassTufts.push({x:p.x,y:p.y,z:p.z,r:range(0,TAU),sx:s,sy:s*range(.7,1.35),sz:s,color:[0x5d8b42,0x78974b,0x466735,0x638143][i%4]});if(i%13===0)flowers.push({x:p.x,y:p.y+.22,z:p.z,s:range(.065,.13),r:range(0,TAU),color:[0xf2d19b,0xd6ae47,0xf0e3ad,0xb882a7][i%4]});
 }
 const blade=new THREE.BufferGeometry();blade.setAttribute('position',new THREE.Float32BufferAttribute([-.32,0,0,-.12,.82,0,.02,1,0,.22,0,0,0,0,-.26,0,.6,.01,0,.94,.2,0,0,.21,-.05,0,0,-.48,.56,.11,-.6,.78,.12,.11,0,0],3));blade.setIndex([0,1,2,0,2,3,4,5,6,4,6,7,8,9,10,8,10,11]);blade.computeVertexNormals();instanced(blade,new THREE.MeshStandardMaterial({color:0x9bbf73,side:THREE.DoubleSide,roughness:.98}),grassTufts,false);
 instanced(new THREE.IcosahedronGeometry(1,0),solid(0xfff0ca),flowers,false);
 // String lights, bunting and warm lanterns, placed round the party green.
 const glow=new THREE.MeshBasicMaterial({color:new THREE.Color(2.8,1.45,.45)}),poles=[],bulbs=[],flagVerts=[],flagColors=[];
 for(let i=0;i<10;i++){
  const a=i*TAU/10,b=(i+1)*TAU/10;let p=v(partyX+Math.cos(a)*15,0,partyZ+Math.sin(a)*15),q=v(partyX+Math.cos(b)*15,0,partyZ+Math.sin(b)*15);p.y=groundHeight(p.x,p.z);q.y=groundHeight(q.x,q.z);
  if(roadDist(p.x,p.z)>4.1)poles.push({x:p.x,y:p.y+2.8,z:p.z,sx:1,sy:1,sz:1});const segments=12, pts=[];
  for(let j=0;j<=segments;j++){let f=j/segments,h=5.45-.88*Math.sin(f*Math.PI);const u=p.clone().lerp(q,f);u.y+=h;pts.push(u);if(j%2===0)bulbs.push({x:u.x,y:u.y-.10,z:u.z,s:1});if(j<segments){const k=u.clone().lerp(q,.035);const color=new THREE.Color([0xc45142,0xd4b467,0x789274,0xce8c49,0x648b8e][(j+i)%5]);flagVerts.push(u.x,u.y-.13,u.z,k.x,u.y-.13,k.z,(u.x+k.x)/2,u.y-.62,(u.z+k.z)/2);for(let a=0;a<3;a++)flagColors.push(color.r,color.g,color.b)}}
  scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x3b3026})))
 }
 instanced(new THREE.CylinderGeometry(.085,.14,5.6,8),matBrown,poles,true);instanced(new THREE.SphereGeometry(.12,8,6),glow,bulbs,false);
 let flags=new THREE.BufferGeometry();flags.setAttribute('position',new THREE.Float32BufferAttribute(flagVerts,3));flags.setAttribute('color',new THREE.Float32BufferAttribute(flagColors,3));flags.computeVertexNormals();scene.add(new THREE.Mesh(flags,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})));
 for(let i=0;i<10;i++){let {p}=course((i+.3)/10,i%2?4.8:-4.8);lineRod(v(p.x,p.y,p.z),v(p.x,p.y+2.4,p.z),.085,matBrown);box(.45,.09,.45,matDark,p.x,p.y+2.59,p.z);box(.45,.08,.45,matDark,p.x,p.y+2.13,p.z);box(.32,.39,.32,glow,p.x,p.y+2.35,p.z);for(let x of [-.18,.18])for(let z of [-.18,.18])lineRod(v(p.x+x,p.y+2.13,p.z+z),v(p.x+x,p.y+2.57,p.z+z),.025,matDark);const lamp=new THREE.PointLight(0xffb562,4.7,6,2);lamp.position.set(p.x,p.y+2.2,p.z);lights.push(lamp);halo(p.x,p.y+2.35,p.z,2.1,.85);
 const pool=new THREE.Mesh(new THREE.PlaneGeometry(5.6,5.6),new THREE.MeshBasicMaterial({map:softTex,transparent:true,opacity:.2,depthWrite:false,blending:THREE.AdditiveBlending,color:0xd2943e}));pool.rotation.x=-Math.PI/2;pool.position.set(p.x,p.y+.10,p.z);scene.add(pool);if(i%2===0)scene.add(lamp)}
 // One short route section has a timber gateway and an overhead garland to drive through.
 const gateT=.43,{p:gate,d:gdir}=course(gateT);let h=groundHeight(gate.x,gate.z);
 let a=course(gateT,4.0).p,b=course(gateT,-4.0).p;
 for(let q of [a,b]){lineRod(v(q.x,q.y,q.z),v(q.x,q.y+5.2,q.z),.24,matBrown);box(.55,.3,.55,matDark,q.x,q.y+4.9,q.z)}
 lineRod(v(a.x,a.y+5,b.z+(a.z-b.z)),v(b.x,b.y+5,b.z),.18,matBrown);
 let signTexture=labelTexture('THE PARTY GREEN');let board=mesh(new THREE.PlaneGeometry(4.7,1.0),new THREE.MeshStandardMaterial({map:signTexture,side:THREE.DoubleSide,roughness:.84,emissive:0x815c34,emissiveIntensity:.18}),gate.x,h+4.7,gate.z);board.rotation.y=Math.atan2(-gdir.x,-gdir.z);
 renderer.shadowMap.needsUpdate=true;
}

let skyMat;
function makeSky(){
 const g=new THREE.SphereGeometry(295,40,24),m=new THREE.ShaderMaterial({
  side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{night:{value:0}},
  vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float night;varying vec3 dir;float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}void main(){vec3 d=normalize(dir);float h=max(0.,d.y);float west=pow(max(0.,dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(-.85,0.,.52)))),2.);vec3 low=mix(vec3(.24,.31,.39),vec3(.78,.38,.18),west*.87);vec3 top=vec3(.025,.065,.15);vec3 col=mix(low,top,pow(h,.49));vec2 p=vec2(atan(d.z,d.x)*4.,h*14.);float c=noise(p*vec2(.8,2.))+noise(p*2.5)*.4+noise(p*6.)*.14;float cloud=smoothstep(.64,.94,c)*smoothstep(.02,.2,h)*(1.-smoothstep(.53,.9,h));col=mix(col,mix(vec3(.20,.21,.28),vec3(.86,.44,.24),west*.75),cloud*.54);float sun=pow(max(0.,dot(d,normalize(vec3(-.85,.10,.52)))),130.);col+=vec3(.78,.27,.08)*sun;float moon=length(d-normalize(vec3(.26,.47,-.88)));col+=vec3(.83,.87,.82)*smoothstep(.017,.013,moon);col+=vec3(.20,.28,.43)*exp(-moon*48.);float star=step(.9977,hash(floor(vec2(atan(d.z,d.x),asin(d.y))*460.)))*smoothstep(.25,.52,h);col=mix(col,col*vec3(.13,.23,.46)+vec3(.004,.004,.018),night);col+=star*vec3(.6,.7,.85)*(0.45+night);gl_FragColor=vec4(col,1.); #include <colorspace_fragment> }`.replace('; #include',';\n #include').replace('> }','>\n }')
 });skyMat=m;const sky=new THREE.Mesh(g,m);sky.renderOrder=-1000;scene.add(sky);
}

function labelTexture(text){const canvas=document.createElement('canvas');canvas.width=512;canvas.height=110;const ctx=canvas.getContext('2d');ctx.fillStyle='#573c26';ctx.fillRect(0,0,512,110);ctx.strokeStyle='#ae915e';ctx.lineWidth=5;ctx.strokeRect(9,9,494,92);ctx.fillStyle='#f7e0a8';ctx.font='bold 35px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,56);const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;return t}
function addHero(type,t,off,act,scale=1,stage=false){
 const p=course(t,off).p,near=course(t-.018).p;const yaw=Math.atan2(near.x-p.x,near.z-p.z);
 let lift=stage?.48:0;
 if(stage){box(2.3,.47,1.55,matBrown,p.x,p.y+.235,p.z).rotation.y=yaw;box(2.4,.08,1.65,matCream,p.x,p.y+.49,p.z).rotation.y=yaw;}
 const figure=characterModels[type].clone(true);figure.position.copy(p);figure.position.y+=lift;figure.rotation.y=yaw;figure.scale.setScalar(scale);scene.add(figure);
 const light=new THREE.PointLight(0xffc990,6.8,8,2);light.position.set(p.x+Math.sin(yaw)*2.8,p.y+2.7,p.z+Math.cos(yaw)*2.8);if(type==='grey-wanderer'||stage)scene.add(light);
 registerPerson(figure,act,t*31,figure.position.y,yaw,true);
}
function registerPerson(p,act,phase,baseY,yaw,hero=false){
 const rig={};for(const name of ['RigRoot','Torso','Head','Cape','UpperArmL','UpperArmR','ForearmL','ForearmR','HandL','HandR','ThighL','ThighR','ShinL','ShinR']){const node=p.getObjectByName(name);if(node)rig[name]={node,rest:node.rotation.clone()}}
 people.push({p,rig,act,phase,baseY,yaw,hero});
}
function createPerson(x,z,i){
 if(people.length>=17||roadDist(x,z)<4.2||housePos.some(([a,b,r])=>Math.hypot(a-x,b-z)<r*.82))return;
 let type=charNames[2+Math.abs(i)%4],p=characterModels[type].clone(true),yaw=i*1.7;
 p.position.set(x,groundHeight(x,z),z);p.scale.setScalar(.83+.09*(i%3));p.rotation.y=yaw;scene.add(p);
 registerPerson(p,['dance','clap','wave'][i%3],i*1.6,p.position.y,yaw);
}
function animatePeople(time){
 for(const person of people){const {p,rig,act,phase,baseY,yaw,hero}=person,s=time*(act==='dance'?3.8:2.2)+phase, wave=Math.sin(s),sw=Math.cos(s);
  function rot(name,x=0,y=0,z=0){const j=rig[name];if(j)j.node.rotation.set(j.rest.x+x,j.rest.y+y,j.rest.z+z,j.rest.order)}
  p.position.y=baseY+(act==='dance'?.025*Math.sin(s*2):.006*wave);p.rotation.y=yaw+(hero?.08:.22)*Math.sin(s*.38);
  rot('Torso',.035*wave,.07*sw,.045*wave);rot('Head',-.07*sw,.18*Math.sin(s*.57),.05*wave);rot('Cape',.025*sw,0,.035*wave);
  if(act==='staff'){rot('UpperArmR',-.10+.09*wave,0,.07);rot('ForearmR',-.14,0,-.06);rot('UpperArmL',-.2+.09*sw,0,-.16-.09*wave);rot('ForearmL',-.2-.18*wave);}
  else if(act==='speech'){rot('UpperArmL',-.34+.22*wave,0,-.82-.22*sw);rot('UpperArmR',-.30-.22*wave,0,.8+.2*sw);rot('ForearmL',-.42-.16*sw);rot('ForearmR',-.46+.14*sw);rot('HandL',.13*wave);rot('HandR',-.10*wave);}
  else if(act==='wave'){rot('UpperArmR',-.66,0,1.18+.12*wave);rot('ForearmR',-1.14+.14*sw,0,.25*wave);rot('HandR',.19*sw,0,.36*wave);rot('UpperArmL',.10*wave,0,-.08);}
  else if(act==='clap'){rot('UpperArmL',-.72,0,-.30-.2*sw);rot('UpperArmR',-.72,0,.30+.2*sw);rot('ForearmL',-.85,0,.2*sw);rot('ForearmR',-.85,0,-.2*sw);}
  else {rot('UpperArmL',-.54+.3*sw,0,-.49-.13*wave);rot('UpperArmR',-.49-.3*sw,0,.53+.13*wave);rot('ForearmL',-.55+.25*wave);rot('ForearmR',-.55-.25*wave);rot('ThighL',.13*wave);rot('ThighR',-.13*wave);rot('ShinL',.10*Math.max(0,sw));rot('ShinR',.10*Math.max(0,-sw));}
 }
}
// Re-use the native track physics, mode rules, motion processing, and kart.
const NATIVE=2.05;
const legacyCurve=ringsCurves[RINGS];
legacyCurve.points=Array.from({length:160},(_,i)=>course(i/160).p.multiplyScalar(NATIVE));
legacyCurve.closed=true;legacyCurve.curveType='centripetal';legacyCurve.arcLengthDivisions=24000;legacyCurve.updateArcLengths();
courses[RINGS].banks=0;chooseTrack(RINGS);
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
const tireShadow=new THREE.Mesh(new THREE.CircleGeometry(.72,24),new THREE.MeshBasicMaterial({color:0x152014,transparent:true,opacity:.4,depthWrite:false}));tireShadow.rotation.x=-Math.PI/2;scene.add(tireShadow);
let q=fresh(),mode=0,ready=false,state='home',elapsed=0,camMode=0,tiltOn=false,muted=false;
const keys={},pressed={},motion=newMotion(),audio=sound();
const progress=()=>((q.s/nativeLength)%1+1)%1;
function setState(s){state=s;document.body.dataset.state=s;$('overlay').hidden=s!=='paused';$('home').hidden=s!=='home';$('rotate').hidden=!(mobile&&s!=='home'&&innerHeight>innerWidth);if(s!=='drive'){for(let k in keys)keys[k]=false;for(let k in pressed)pressed[k]=false}}
function setMode(n){mode=n;document.body.dataset.mode=n;for(const el of document.querySelectorAll('[data-level]'))el.setAttribute('aria-pressed',String(Number(el.dataset.level)===n));$('hint').textContent=['Tilt or arrows to steer · Auto drive','Tilt or arrows · Auto drive with brake','Tilt or arrows · Manual acceleration and braking'][n]}
function restart(){q=fresh();q.s=0;q.dist=14;elapsed=0;fireworks?.reset();fireworks?.update(0,0);cue=-1;update(0)}
async function tilt(){if(tiltOn){motion.stop();tiltOn=false;$('motion').textContent='Enable tilt steering';return;}tiltOn=await motion.start();$('motion').textContent=tiltOn?'Disable tilt steering':'Tilt unavailable';$('notice').textContent=tiltOn?'Hold phone comfortably to calibrate':'Tilt permission unavailable';$('notice').hidden=false;setTimeout(()=>$('notice').hidden=true,3500)}
function changeCamera(){camMode=(camMode+1)%3;update(0)}
for(const el of document.querySelectorAll('[data-level]'))el.onclick=()=>setMode(+el.dataset.level);
$('drive').onclick=()=>{audio.init();if(mobile&&!tiltOn)tilt();setState('drive');};
$('pause').onclick=()=>setState('paused');$('resume').onclick=()=>setState('drive');$('restart').onclick=()=>{restart();setState('drive')};$('homeButton').onclick=()=>{restart();setState('home')};
$('camera').onclick=changeCamera;$('sound').onclick=()=>{muted=!muted;audio.mute(muted);$('sound-use').setAttribute('href',muted?'#muteIcon':'#soundIcon')};
$('motion').onclick=tilt;$('centre').onclick=()=>motion.centre();
$('quality').onclick=$('quality-home').onclick=()=>{high=!high;setupComposer();if(ready&&testing)render(0);};
for(const name of ['left','right','gas','brake','reverse','rear']){const el=$(name);el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);pressed[name]=true;el.classList.add('down')});for(const ev of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(ev,()=>{pressed[name]=false;el.classList.remove('down')})}
window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['arrowleft','arrowright','arrowup','arrowdown',' ','w','a','s','d','r','c','escape'].includes(k))e.preventDefault();if(!e.repeat){if(k==='c')changeCamera();if(k==='escape'&&state!=='home')setState(state==='paused'?'drive':'paused')}keys[k]=true});
window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
window.addEventListener('blur',()=>{for(let k in keys)keys[k]=false;for(let k in pressed)pressed[k]=false});
const ctx=$('minimap').getContext('2d');
const mapP=p=>[72+p.x*1.30,72+p.z*1.30];
function minimap(){ctx.clearRect(0,0,144,144);ctx.lineWidth=4;ctx.strokeStyle='#f8fafc';ctx.beginPath();samples.forEach((p,i)=>{const [x,y]=mapP(p);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)});ctx.closePath();ctx.stroke();let [x,y]=mapP(trackFrame(q.s).pos.multiplyScalar(1/NATIVE));ctx.fillStyle='#ffdc43';ctx.beginPath();ctx.arc(x,y,5,0,TAU);ctx.fill();ctx.strokeStyle='#102856';ctx.lineWidth=1.8;ctx.stroke()}
let cue=-1;
const sceneCues=[[.029,.09,'Gandalf · the firework maker'],[.216,.285,'Bilbo · the birthday host'],[.287,.353,'Frodo and companions'],[.355,.445,'The party green']];
function announce(t){let n=sceneCues.findIndex(([a,b])=>t>=a&&t<=b);if(n===cue)return;cue=n;$('stage-cue').textContent=n>=0?sceneCues[n][2]:'';$('stage-cue').classList.toggle('show',n>=0);}
function update(dt){
 if(!ready&&dt>0)return;
 let steer=Number(Boolean(keys.arrowright||keys.d||pressed.right))-Number(Boolean(keys.arrowleft||keys.a||pressed.left));if(tiltOn&&motion.ready&&steer===0)steer=motion.value;
 let gas=!!(keys.arrowup||keys.w||pressed.gas),brake=!!(keys.arrowdown||keys.s||keys[' ']||pressed.brake),rev=!!(keys.x||pressed.reverse);
 if(state==='drive'&&dt>0){elapsed+=dt;advance(q,steer,dt,mode,false,gas,brake,[],rev);}
 const f=trackFrame(q.s),cockpit=camMode===2,rear=!!(keys.r||pressed.rear),hi=camMode===1;
 pose(kart.root,f,q.x,.055,q.yaw-q.spin);kart.ride(q,f);kart.animate(dt,q.speed,q.steer,elapsed,false,cockpit);
 const px=kart.root.position.clone().multiplyScalar(1/NATIVE);tireShadow.position.set(px.x,groundHeight(px.x,px.z)+.13,px.z);
 familyCamera(camera,q,f,RINGS,cockpit,rear,hi);
 if(!cockpit&&!rear){const back=trackFrame(q.s-(hi?13:8.8)),ahead=trackFrame(q.s+16);camera.position.copy(back.at(q.x*.82,(hi?12:5.8)+q.air));camera.fov=(hi?67:65)+clamp(q.speed/65,0,1)*5;camera.up.set(0,1,0);camera.lookAt(ahead.at(q.x*.62,2.35+(progress()>.19&&progress()<.48?.65:0)));}
 camera.position.multiplyScalar(1/NATIVE);camera.updateProjectionMatrix();
 const t=progress();const dark=.25+.69*Math.max(0,Math.min(1,(t-.13)/.10,(.68-t)/.15));if(skyMat)skyMat.uniforms.night.value=dark;skyLight.intensity=1.65-dark*.81;skyLight.color.setHex(0x9dbdff);sun.intensity=1.7-dark*1.42;sun.color.setHex(dark>.6?0xffd5a9:0xffb36e);scene.environmentIntensity=.43-dark*.17;scene.fog.color.setRGB(.20-dark*.105,.27-dark*.125,.31-dark*.12);
 $('mph').textContent=Math.round(Math.abs(q.speed)*2.237);$('lap').textContent=q.lap;minimap();announce(t);animatePeople(elapsed);if(state==='drive'&&dt>0)fireworks?.update(dt,t);
 if(!testing)audio.update(state==='drive',q,false,false);
}
function render(dt){if(composer)composer.render(dt);else renderer.render(scene,camera)}
let prev=performance.now(),frames=0,started=prev,measuredFPS=0;
function loop(now){requestAnimationFrame(loop);const dt=clamp((now-prev)/1000,0,.15);prev=now;if(!ready||testing)return;update(dt);render(dt);if(++frames&&now-started>1600){measuredFPS=frames*1000/(now-started);frames=0;started=now}}
window.addEventListener('resize',()=>{resize();$('rotate').hidden=!(mobile&&state!=='home'&&innerHeight>innerWidth)});
window.__shire={get state(){return {ready,t:progress(),offset:q.x,speed:q.speed,laps:q.lap,fps:measuredFPS,high,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,models:buildings.length,characters:people.length,mode,state,trackLength:nativeLength,tiltReady:motion.ready,particles:fireworks?.particles.length,dragon:!!fireworks?.dragon}},seek(f){q.s=f*nativeLength;q.dist=q.s+14;update(0)},pause(){setState('paused')},play(){setState('drive')},mode:setMode,control(k,val){keys[k]=val},capture(f,seconds=2.5){if(!testing)return null;setState('drive');q=fresh();q.s=f*nativeLength;q.dist=q.s+14;elapsed=seconds;fireworks.reset();for(let a=0;a<seconds;a+=.04)fireworks.update(.04,f);update(0);render(0);return renderer.domElement.toDataURL('image/jpeg',.91)},advance(dt){if(testing){update(dt);return this.state}},hero(index){if(!testing)return null;const who=people[index];if(!who)return null;const p=who.p;camera.position.copy(p.position).add(v(Math.sin(p.rotation.y)*3.7,1.42,Math.cos(p.rotation.y)*3.7));camera.lookAt(p.position.clone().add(v(0,1.22,0)));camera.fov=45;camera.updateProjectionMatrix();render(0);return renderer.domElement.toDataURL('image/jpeg',.91)}};
setMode(0);setState('home');
loadWorld().then(()=>{ready=true;restart();$('loading').classList.add('done');prev=performance.now();started=prev;if(testing)render(0);requestAnimationFrame(loop)}).catch(e=>{console.error(e);$('error').hidden=false;$('error').textContent='Could not load the scene: '+e.message;$('loading').classList.add('done')});
