import './style.css';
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
const mobile=matchMedia('(pointer:coarse)').matches;let high=!mobile&&!params.has('mobile'),composer=null;
function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio,high?1.45:1));renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();composer?.setSize(innerWidth,innerHeight)}
function setupComposer(){composer?.dispose();composer=null;if(high){renderer.toneMapping=THREE.NoToneMapping;composer=new EffectComposer(renderer,{frameBufferType:THREE.HalfFloatType,multisampling:0});composer.addPass(new RenderPass(scene,camera));composer.addPass(new EffectPass(camera,new BloomEffect({intensity:.55,luminanceThreshold:1.05,luminanceSmoothing:.25,mipmapBlur:true,radius:.62}),new VignetteEffect({offset:.18,darkness:.32}),new ToneMappingEffect({mode:ToneMappingMode.ACES_FILMIC})));}else renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=.93;renderer.shadowMap.enabled=true;sun.shadow.mapSize.set(high?2048:1024,high?2048:1024);sun.shadow.map?.dispose();sun.shadow.map=null;renderer.shadowMap.needsUpdate=true;resize();$('quality').textContent='Graphics: '+(high?'High':'Mobile');}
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
let turf,wood,stone,roadMaterial;
async function loadWorld(){
 const [gr,gn,rd,rn,wd,wn,st,sn,hdr,...models]=await Promise.all([tex('grass-color',true),tex('grass-normal',false),tex('road-color',true),tex('road-normal',false),tex('wood-color',true),tex('wood-normal',false),tex('stone-color',true),tex('stone-normal',false),new RGBELoader(mgr).loadAsync(asset('tex/sky.hdr')), ...['hill-home','banquet','pavilion','cart'].map(m=>gltf.loadAsync(asset('models/'+m+'.glb')))]);
 hdr.mapping=THREE.EquirectangularReflectionMapping;scene.environment=hdr;scene.environmentIntensity=.43;scene.environmentRotation.y=1.6;makeSky();
 turf=new THREE.MeshStandardMaterial({map:gr,normalMap:gn,normalScale:new THREE.Vector2(.40,.40),roughness:.96,vertexColors:true,color:0x9ed17b});
 wood={map:wd,normalMap:wn};stone={map:st,normalMap:sn};
 roadMaterial=new THREE.MeshStandardMaterial({map:rd,normalMap:rn,normalScale:new THREE.Vector2(.55,.55),roughness:.96,color:0xded0a7,side:THREE.DoubleSide});
 const terrain=new THREE.Mesh(groundGeo(300,230),turf);terrain.receiveShadow=true;scene.add(terrain);makeRoad(roadMaterial);
 const [house,banquet,pavilion,cart]=models.map(a=>a.scene);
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
 const partyX=2,partyZ=-5;
 for(let i=0;i<5;i++){let x=partyX+Math.cos(i*TAU/5)*8,z=partyZ+Math.sin(i*TAU/5)*8;place(pavilion,x,z,range(0,TAU),.82);place(banquet,x+range(-1,1),z+range(-1,1),range(0,TAU),.92)}
 for(let i=0;i<7;i++){let a=i*TAU/7,x=partyX+Math.cos(a)*12.2,z=partyZ+Math.sin(a)*12.2;place(banquet,x,z,a,1);for(let j=0;j<2;j++)createPerson(x+Math.cos(a)*1.9+j*.8,z+Math.sin(a)*1.9,i*2+j)}
 for(let k=0;k<4;k++){
   let t=.255+k*.054,side=k%2?1:-1,{p}=course(t,side*9.6),q=course(t).p,rot=Math.atan2(q.x-p.x,q.z-p.z);
   if(housePos.some(([x,z,r])=>Math.hypot(x-p.x,z-p.z)<r)) {p.x+=Math.sin(rot)*-5;p.z+=Math.cos(rot)*-5}
   place(pavilion,p.x,p.z,rot,.72);place(banquet,p.x,p.z,rot,.77);for(let i=0;i<4;i++)createPerson(p.x+Math.sin(i*1.6)*2.6,p.z+Math.cos(i*1.6)*2.6,k*4+i+19);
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
  poles.push({x:p.x,y:p.y+2.8,z:p.z,sx:1,sy:1,sz:1});const segments=12, pts=[];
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

function makeSky(){
 const g=new THREE.SphereGeometry(295,40,24),m=new THREE.ShaderMaterial({
  side:THREE.BackSide,depthWrite:false,fog:false,
  vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 dir;float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}void main(){vec3 d=normalize(dir);float h=max(0.,d.y);float west=pow(max(0.,dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(-.85,0.,.52)))),2.);vec3 low=mix(vec3(.24,.31,.39),vec3(.78,.38,.18),west*.87);vec3 top=vec3(.025,.065,.15);vec3 col=mix(low,top,pow(h,.49));vec2 p=vec2(atan(d.z,d.x)*4.,h*14.);float c=noise(p*vec2(.8,2.))+noise(p*2.5)*.4+noise(p*6.)*.14;float cloud=smoothstep(.64,.94,c)*smoothstep(.02,.2,h)*(1.-smoothstep(.53,.9,h));col=mix(col,mix(vec3(.20,.21,.28),vec3(.86,.44,.24),west*.75),cloud*.54);float sun=pow(max(0.,dot(d,normalize(vec3(-.85,.10,.52)))),130.);col+=vec3(.78,.27,.08)*sun;float moon=length(d-normalize(vec3(.26,.47,-.88)));col+=vec3(.83,.87,.82)*smoothstep(.017,.013,moon);col+=vec3(.20,.28,.43)*exp(-moon*48.);float star=step(.9977,hash(floor(vec2(atan(d.z,d.x),asin(d.y))*460.)))*smoothstep(.25,.52,h);col+=star*vec3(.6,.7,.85);gl_FragColor=vec4(col,1.); #include <colorspace_fragment> }`.replace('; #include',';\n #include').replace('> }','>\n }')
 });const sky=new THREE.Mesh(g,m);sky.renderOrder=-1000;scene.add(sky);
}

function labelTexture(text){const canvas=document.createElement('canvas');canvas.width=512;canvas.height=110;const ctx=canvas.getContext('2d');ctx.fillStyle='#573c26';ctx.fillRect(0,0,512,110);ctx.strokeStyle='#ae915e';ctx.lineWidth=5;ctx.strokeRect(9,9,494,92);ctx.fillStyle='#f7e0a8';ctx.font='bold 35px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,56);const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;return t}
function createPerson(x,z,i){
 let p=new THREE.Group();p.position.set(x,groundHeight(x,z),z);p.rotation.y=i*1.8;scene.add(p);const coat=solid([0x775a3b,0x5f714b,0x9d6b48,0x755b72,0x667784][i%5]),skin=solid([0xd9b28a,0xad7956,0xe6bd94][i%3],.8),hair=solid([0x423326,0x8e5f35,0x503322][i%3]);
 let body=mesh(new THREE.CapsuleGeometry(.24,.43,4,8),coat,0,.85,0,p);body.scale.set(.96,1.1,.70);
 mesh(new THREE.SphereGeometry(.22,12,8),skin,0,1.33,0,p);let cap=mesh(new THREE.SphereGeometry(.226,12,8,0,TAU,0,Math.PI*.62),hair,0,1.39,0,p);
 for(let side of [-1,1]){mesh(new THREE.CapsuleGeometry(.083,.31,3,6),matDark,side*.13,.29,0,p);mesh(new THREE.SphereGeometry(.10,6,5),skin,side*.13,.08,.04,p)}
 const arms=[];for(let side of [-1,1]){const arm=new THREE.Group();arm.position.set(side*.23,1.05,0);p.add(arm);mesh(new THREE.CapsuleGeometry(.078,.26,3,6),coat,0,-.17,0,arm);mesh(new THREE.SphereGeometry(.075,8,5),skin,0,-.35,0,arm);arms.push(arm)}
 people.push({p,arms,phase:i*1.6,baseY:p.position.y})
}
// A bespoke miniature roadster; body with metal, glass, leather and actual rotating wheels.
const car=new THREE.Group();scene.add(car);const paint=solid(0x7a3020,.33,.43),trimCar=solid(0xb79b6b,.27,.75),rubber=solid(0x222622,.87),glassCar=new THREE.MeshPhysicalMaterial({color:0x8db5b5,metalness:.0,roughness:.19,transparent:true,opacity:.62}),wheels=[];
box(1.55,.49,2.48,paint,0,.61,0,car,true);box(1.48,.40,1.20,paint,0,.85,-.63,car,true);box(1.40,.30,.54,paint,0,.84,.90,car,true);
box(1.30,.10,.83,matDark,0,.96,.25,car,true);box(1.10,.38,.34,solid(0x6c4a29,.65),0,1.08,.43,car,true);box(1.30,.47,.07,glassCar,0,1.20,-.24,car,true).rotation.x=-.20;
for(let x of [-.76,.76])for(let z of [-.76,.78]){
 let wheel=new THREE.Group();wheel.position.set(x,.41,z);car.add(wheel);let tyre=mesh(new THREE.CylinderGeometry(.38,.38,.27,20),rubber,0,0,0,wheel);tyre.rotation.z=Math.PI/2;let hub=mesh(new THREE.CylinderGeometry(.18,.18,.286,14),trimCar,0,0,0,wheel);hub.rotation.z=Math.PI/2;wheels.push(wheel);
}
box(1.24,.16,.12,trimCar,0,.65,-1.30,car,true);box(1.30,.16,.13,trimCar,0,.65,1.28,car,true);
const whiteLamp=new THREE.MeshBasicMaterial({color:new THREE.Color(2.9,2.25,1.1)}),redLamp=new THREE.MeshBasicMaterial({color:new THREE.Color(1.5,.1,.04)});
for(let x of [-.58,.58]){mesh(new THREE.SphereGeometry(.15,14,10),whiteLamp,x,.92,-1.13,car);box(.25,.14,.06,redLamp,x,.81,1.22,car,true)}
const chauffeur=new THREE.Group();car.add(chauffeur);mesh(new THREE.CapsuleGeometry(.20,.31,4,8),solid(0x61745e),0,1.18,.21,chauffeur);mesh(new THREE.SphereGeometry(.19,16,10),solid(0xcfa87e),0,1.58,.18,chauffeur);mesh(new THREE.SphereGeometry(.20,12,8,0,TAU,0,Math.PI*.58),solid(0x493525),0,1.64,.18,chauffeur);
const tireShadow=new THREE.Mesh(new THREE.CircleGeometry(1.15,32),new THREE.MeshBasicMaterial({color:0x1d251a,transparent:true,opacity:.24,depthWrite:false}));tireShadow.rotation.x=-Math.PI/2;scene.add(tireShadow);
// Fireworks: original particle bursts, rising trails and drifting fireflies. One larger serpentine firework over the party.
const fireCanvas=document.createElement('canvas');fireCanvas.width=fireCanvas.height=32;const fctx=fireCanvas.getContext('2d');const fireGradient=fctx.createRadialGradient(16,16,0,16,16,16);fireGradient.addColorStop(0,'rgba(255,255,255,1)');fireGradient.addColorStop(.18,'rgba(255,255,255,.94)');fireGradient.addColorStop(.55,'rgba(255,255,255,.20)');fireGradient.addColorStop(1,'rgba(255,255,255,0)');fctx.fillStyle=fireGradient;fctx.fillRect(0,0,32,32);const fireTex=new THREE.CanvasTexture(fireCanvas);
const nFire=640,firePos=new Float32Array(nFire*3),fireCols=new Float32Array(nFire*3),fireGeo=new THREE.BufferGeometry();fireGeo.setAttribute('position',new THREE.BufferAttribute(firePos,3));fireGeo.setAttribute('color',new THREE.BufferAttribute(fireCols,3));const pts=new THREE.Points(fireGeo,new THREE.PointsMaterial({size:.39,map:fireTex,vertexColors:true,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false,sizeAttenuation:true}));pts.frustumCulled=false;scene.add(pts);const fire=Array.from({length:nFire},()=>({life:-1}));let startFire=1,nextFire=1.4,lastFire=0,fireCursor=0;
function burst(time,x,z,big=false){const y=range(14,20),color=new THREE.Color([0xffd58a,0xff935a,0xd5eeb1,0xb7ccff][Math.floor(rnd()*4)]);for(let j=0;j<(big?170:96);j++){let k=fireCursor++%nFire,a=range(0,TAU),u=range(-1,1),r=Math.sqrt(1-u*u),s=range(2.2,big?8:5.8);fire[k]={x,y,z,vx:Math.cos(a)*r*s,vy:u*s,vz:Math.sin(a)*r*s,life:time+range(1.15,2.35),born:time,c:color.clone().multiplyScalar(range(1.0,2.4))}}}
function updateFire(time){if(time>nextFire){let x=range(-22,16),z=range(-23,5);burst(time,x,z,Math.floor(time)%3===0);nextFire=time+range(1.7,3.4)}for(let i=0;i<nFire;i++){let p=fire[i],k=i*3;if(time>p.life||p.life<0){firePos[k+1]=-200;continue}let t=time-p.born,fade=clamp((p.life-time)*1.3,0,1);firePos[k]=p.x+p.vx*t;firePos[k+1]=p.y+p.vy*t-1.6*t*t;firePos[k+2]=p.z+p.vz*t;fireCols[k]=p.c.r*fade;fireCols[k+1]=p.c.g*fade;fireCols[k+2]=p.c.b*fade}fireGeo.attributes.position.needsUpdate=true;fireGeo.attributes.color.needsUpdate=true}
const keys={},press={};let cruise=!testing,tiltEnabled=false,tilt=0,tiltZero=null,t=0.005,offset=0,spd=0,laps=0,lookMode=0,ready=false,elapsed=0,dt=0,camInitialized=false,chapter=-1;
let targetCam=v(0,0,0),targetLook=v(0,0,0),smoothLook=v(0,0,0);
const sections=[{n:'01',title:'The Shire',desc:'A long-expected celebration'},{n:'02',title:'Hobbit Lane',desc:'Warm windows beneath the rolling hills'},{n:'03',title:'The Party Green',desc:'An evening of lanterns and fireworks'},{n:'04',title:'Homeward Bound',desc:'One last sweep through the village'}];
function announce(){const n=t<.2?0:t<.40?1:t<.76?2:3;if(n!==chapter){chapter=n;$('chapter-number').textContent='CHAPTER '+sections[n].n;$('chapter-title').textContent=sections[n].title;$('chapter-desc').textContent=sections[n].desc;document.querySelector('.chapter').classList.remove('hide');clearTimeout(announce.tm);announce.tm=setTimeout(()=>document.querySelector('.chapter').classList.add('hide'),4500)}}
window.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();keys[e.key.toLowerCase()]=true});window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);window.addEventListener('blur',()=>{for(let k in keys)keys[k]=false;for(let k in press)press[k]=false});
for(let name of ['left','right','go','brake']){let el=$(name);el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);press[name]=true;el.classList.add('active')});for(let ev of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(ev,()=>{press[name]=false;el.classList.remove('active')})}
$('quality').onclick=()=>{high=!high;setupComposer()};
$('cruise').onclick=()=>{cruise=!cruise;$('cruise').textContent='Cruise: '+(cruise?'On':'Off')};
$('camera').onclick=()=>{lookMode=(lookMode+1)%2;camInitialized=false;$('camera').textContent=lookMode?'Camera: Wide':'Camera'};
$('restart').onclick=()=>{t=.005;offset=0;spd=0;laps=0;camInitialized=false;chapter=-1;announce()};
$('tilt').onclick=async()=>{try{if(tiltEnabled){tiltEnabled=false;$('tilt').textContent='Tilt';return}if(typeof DeviceOrientationEvent==='undefined')throw Error('Unavailable');if(typeof DeviceOrientationEvent.requestPermission==='function'&&await DeviceOrientationEvent.requestPermission()!=='granted')throw Error('Permission denied');tiltZero=null;tiltEnabled=true;$('tilt').textContent='Tilt: On'}catch{ $('tilt').textContent='Tilt unavailable'}};
window.addEventListener('deviceorientation',e=>{if(!tiltEnabled)return;let a=screen.orientation?.angle??window.orientation??0,raw=Math.abs(a)===90?(e.beta??0)*(a===90?1:-1):(e.gamma??0);if(tiltZero===null)tiltZero=raw;let delta=raw-tiltZero;tilt=Math.abs(delta)<2?0:clamp(delta/22,-1,1)});
function update(delta){
  elapsed+=delta;let left=keys.arrowleft||keys.a||press.left,right=keys.arrowright||keys.d||press.right,accelerate=keys.arrowup||keys.w||press.go,brake=keys.arrowdown||keys.s||keys[' ']||press.brake;
  let steer=Number(Boolean(right))-Number(Boolean(left))+(tiltEnabled?tilt:0);let target=brake?0:accelerate?9:cruise?6.0:0;spd=THREE.MathUtils.damp(spd,target,brake?4:2.2,delta);offset=clamp(offset+steer*2.4*delta*(.2+spd/7),-2.65,2.65);if(!steer&&cruise)offset=THREE.MathUtils.damp(offset,0,1.3,delta);
  t+=spd*delta/routeLength;if(t>=1){t-=1;laps++;}let {p,d}=course(t,offset),ahead=course(t+.009,offset*.8).p;
  car.position.copy(p).add(v(0,.075,0));car.rotation.y=Math.atan2(-d.x,-d.z);tireShadow.position.set(p.x,p.y+.12,p.z);wheels.forEach(w=>w.rotation.x-=spd*delta/.38);
  const distance=lookMode?14:9.0,height=lookMode?7.4:3.75;
  targetCam.copy(p).addScaledVector(d,-distance).add(v(0,height,0));targetCam.y=Math.max(targetCam.y,groundHeight(targetCam.x,targetCam.z)+height);
  targetLook.copy(p).addScaledVector(d,lookMode?11:9).add(v(0,lookMode?3.4:3.0,0));targetLook.y+=ahead.y-p.y;
  if(!camInitialized){camera.position.copy(targetCam);smoothLook.copy(targetLook);camInitialized=true}else{camera.position.lerp(targetCam,1-Math.exp(-delta*6));smoothLook.lerp(targetLook,1-Math.exp(-delta*6))}camera.lookAt(smoothLook);
  $('speed').textContent=Math.round(spd*3.6);$('lap').textContent='LAP '+String(laps+1).padStart(2,'0');$('progress').style.width=(t*100).toFixed(1)+'%';announce();
  for(let {p,arms,phase,baseY} of people){p.position.y=baseY+Math.abs(Math.sin(elapsed*2+phase))*.045;arms[0].rotation.z=Math.sin(elapsed*2+phase)*.4-.4;arms[1].rotation.z=Math.cos(elapsed*2.3+phase)*.65+.65;arms[1].rotation.x=Math.sin(elapsed*1.7+phase)*.35}
  updateFire(elapsed);
}
let prev=performance.now(),frames=0,framesStart=prev,measuredFPS=0;
function frame(now){requestAnimationFrame(frame);let delta=clamp((now-prev)/1000,0,.20);prev=now;if(!ready||testing)return;update(delta);if(composer)composer.render(delta);else renderer.render(scene,camera);frames++;if(now-framesStart>1500){measuredFPS=frames*1000/(now-framesStart);frames=0;framesStart=now;} }
window.addEventListener('resize',resize);
window.__shire={get state(){return {ready,t,offset,speed:spd,laps,fps:measuredFPS,high,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,models:buildings.length,characters:people.length}},seek(f){t=clamp(f,0,.999);camInitialized=false;chapter=-1;},pause(){cruise=false;spd=0;},play(){cruise=true;},capture(f){if(!testing)return null;t=f;spd=0;camInitialized=false;update(0);if(composer)composer.render(0);else renderer.render(scene,camera);return renderer.domElement.toDataURL('image/jpeg',.9)},advance(dt){if(testing){update(dt);return this.state}}};
loadWorld().then(()=>{burst(-.85,-24,0,true);burst(-.73,-12,-16,true);ready=true; $('loading').classList.add('done');setTimeout(()=>$('loading').remove(),600);prev=performance.now();framesStart=prev;if(testing){update(0);renderer.render(scene,camera)}requestAnimationFrame(frame)}).catch(e=>{console.error(e);$('error').hidden=false;$('error').textContent='Could not load the scene: '+e.message;$('loading').classList.add('done')});
