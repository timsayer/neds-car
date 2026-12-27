import * as T from 'three'
import {V,group,solid as painted,inst,bake,glow as lit,halo as soft,model,random} from '../kit.js'
import {signArt} from '../sign.js'
import {buildTown} from './architecture.js'
import {buildVillage} from './village.js'
import {groundHeight,hillocks,blend,roadDist,pondDistance,atS,station,P0,P1,BREE,INN,END,SCALE} from './route.js'
import {Tree} from '../vendor/ez-tree/tree.js'
import {trees} from '../land.js'
const {sin,cos,PI}=Math
const THREE=T
const patternRand=random(472),rnd=patternRand,range=patternRand
function stonePattern(roof=false){
 const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle=roof?'#3a2926':'#625c51';x.fillRect(0,0,512,512);
 const rows=roof?9:7,height=512/rows;
 for(let j=0;j<rows;j++){const cols=roof?8:6,w=512/cols;for(let i=-1;i<=cols;i++){const xx=i*w+(j%2)*w*.5,yy=j*height,base=roof?range(69,115):range(117,168);x.fillStyle=roof?"rgb("+((base+28)|0)+","+((base+4)|0)+","+((base-5)|0)+")":"rgb("+((base+11)|0)+","+((base+5)|0)+","+((base-3)|0)+")";x.beginPath();x.roundRect(xx+2,yy+2,w-4,height-4,roof?3:9);x.fill();x.fillStyle='rgba(255,245,218,.10)';x.fillRect(xx+5,yy+4,w-10,3);x.fillStyle='rgba(24,17,10,.14)';x.fillRect(xx+4,yy+height-8,w-8,4)}}
 for(let j=0;j<15000;j++){let v=rnd()<.5?'0,0,0':'255,255,255';x.fillStyle='rgba('+v+','+range(.025,.12)+')';x.fillRect(rnd()*512,rnd()*512,range(1,3),range(1,3))}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t
}
function plasterPattern(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#ddd8c9';x.fillRect(0,0,256,256);for(let i=0;i<10000;i++){x.fillStyle=rnd()<.5?'rgba(83,62,36,.035)':'rgba(255,247,226,.12)';x.fillRect(rnd()*256,rnd()*256,range(1,4),range(1,3))}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
// Coarse trees for the far hills use the same cut-out leaf textures as
// the foreground trees. Their silhouette stays irregular behind the stage.
const distant=[]
function grove(i){
 if(distant[i])return distant[i]
 const t=new Tree(),o=t.options,b=o.branch
 o.seed=210+i*57
 b.levels=2;b.children={0:4,1:2,2:2};b.start={1:.33,2:.26,3:.23}
 b.sections={0:4,1:2,2:1,3:1};b.segments={0:5,1:3,2:3,3:3}
 b.length={0:9.71+1.4*i,1:6.04,2:3.94,3:1}
 o.leaves.count=5;o.leaves.size=3.93;o.leaves.sizeVariance=.39
 t.generate()
 const [,bark,,leaf]=trees()[i]
 return distant[i]=[t.branchesMesh.geometry,bark,t.leavesMesh.geometry,leaf]
}
// Do all placement in the local units of the original Blender trial.
// The whole set is then attached to the actual driving curve, at full scale.
export function setting(c){
 const {id,root,g,maps,anim,models}=c
 const town=id===6,rng=random(110+id),container=new T.Group(),scene=group(container)
 const solid=(color,roughness=.9,metalness=0)=>metalness?painted(color,{roughness,metalness}):new T.MeshLambertMaterial({color})
 const stoneWall=painted(0xd7cdb9,{map:maps.stone,normalMap:maps.sn}),darkWood=painted(0x765638,{map:maps.wood,normalMap:maps.wn})
 const turf=painted(0x9ab563,{map:maps.grass,normalMap:maps.gn})
 const glow=lit(0xffb958,2.7),edgeStone=solid(0xcab89a),matDark=solid(0x212b26),matBrown=solid(0x684329)
 const mesh=(geo,m,x,y,z,parent=scene)=>model(parent,geo,m,x,y,z)
 const box=(w,h,d,m,x,y,z,p)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z,p)
 function lineRod(a,b,r,m,parent=scene,n=7){
  const d=b.clone().sub(a),o=mesh(new T.CylinderGeometry(r,r,d.length(),n),m,...a.clone().lerp(b,.5).toArray(),parent)
  o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o
 }
 const housePos=[],movingScenery=[],lights=[],sceneMarks={}
 const halo=(x,y,z,r,a)=>soft(scene,0xffaf44,x,y,z,r,a*.52)
 const instanced=(g,m,items,shadow=true)=>inst(scene,g,m,items.map(p=>[p.x,p.y,p.z,p.sx??p.s,p.sy??p.s,p.sz??p.s,p.color,p.r,p.rx,p.rz]),shadow)
 function worldSign(text,x,y,z,angle,w,h){
  const p=group(scene,x,y,z);p.rotation.y=angle
  box(w+.14,h+.14,.13,darkWood,0,0,-.08,p)
  mesh(new T.PlaneGeometry(w,h),signArt(text),0,0,0,p)
 }
 const env={scene,box,mesh,lineRod,solid,stoneWall,darkWood,glow,halo,lights,buildings:[],housePos,movingScenery,sceneMarks,edgeStone,matDark,matBrown,house:models['hill-home'],characterModels:models,wood:maps.wood,turf,instanced,rnd:rng,range:rng,worldSign,town,roofTiles:stonePattern(true),plasterTex:plasterPattern(),sn:maps.sn,wd:maps.wood}
 if(!town){hillocks.length=0;buildVillage(env)}
 buildTown(env)
 if(!town){
  // Textured earth is cut around the pond and built up over the lintels.
  const earth=painted(0xa6ca6e,{map:maps.grass,normalMap:maps.gn,side:T.DoubleSide,vertexColors:true})
  for(let a=-224;a<68;a+=32)for(let b=-128;b<112;b+=32){
   const n=a>=-160&&a<32&&b>=-32&&b<=64?50:16
   const tile=new T.PlaneGeometry(32,32,n,n).rotateX(-PI/2).translate(a+16,0,b+16)
   const p=tile.attributes.position,uv=tile.attributes.uv,col=[]
   for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i),d=roadDist(x,z),h=groundHeight(x,z)
    const rim=blend(46,80,x),r=blend(69,91,z),sink=blend(45,72,-z)*blend(65,92,-x)*31+rim*(.24+blend(58,84,x)*32)+r*1.6
    const wheelCut=blend(3.14,5.3,Math.hypot((x+16.78)*1.51,z-1.8))
    // When the Shire meets the finish, this strip extends backwards
    // over the home straight. Leave the underlying road uncovered.
    const apron=blend(69,75,z)*(1-blend(5,13,Math.abs(x+40)))
    p.setY(i,Math.min(h-30*apron,T.MathUtils.lerp(-.97,Math.max(h,-.97),wheelCut))-sink-.024);uv.setXY(i,x/5,z/5)
    const sun=.84+.085*sin(x*.39+z*.18)+.056*cos(z*.62-x*.35),mud=1-blend(.84,1.36,pondDistance(x,z)),path=1-blend(3.69,5.3,d)
    col.push(sun+.37*path+.1*mud,sun-.35*mud,sun*.93-.19*mud)
   }
   tile.setAttribute('color',new T.Float32BufferAttribute(col,3));tile.computeVertexNormals()
   model(container,tile,earth,0,0,0,false)
  }
  // Water spills down the turning wheel and throws a plume of fine spray.
  const drops=new T.InstancedMesh(new T.SphereGeometry(1,5,3),new T.MeshBasicMaterial({color:0xc1f4ff,transparent:true,opacity:.62,depthWrite:false}),92)
  container.add(drops);drops.frustumCulled=false
  const o=new T.Object3D()
  anim.push((u,t)=>{
   for(let i=0;i<92;i++){
    const v=(t*1.57+i*.381)%1
    o.position.set(-16.5+v*(.2+sin(i)*.89),-.43+4*v*(1-v)*(.14+.63*Math.abs(cos(i*6.01))),2.34+sin(i*2.3)*.41+v*.96)
    o.scale.set(.043,.089,.043).multiplyScalar(1-v);o.updateMatrix();drops.setMatrixAt(i,o.matrix)
   }
   drops.instanceMatrix.needsUpdate=true
  })
 }
 // Keep local hinge and wheel pivots intact after batching the fixed detail.
 scene.updateMatrixWorld(true)
 for(const {root:q} of movingScenery){
  const mover=group(container)
  q.parent.matrixWorld.decompose(mover.position,mover.quaternion,mover.scale)
  mover.add(q)
  if(q.isGroup&&q.children.length<90&&!q.getObjectByName('Head'))bake(q)
 }
 const liveLights=[new T.PointLight(0xffbf72,0,16,1.6),new T.PointLight(0xffbf72,0,18,1.6)]
 container.add(...liveLights)
 anim.push((u,t,dt,cam)=>{
  const s=g.plot.start+u*g.len
  for(const v of movingScenery)v.move(t,s)
  const p=atS(s).p
  lights.sort((a,b)=>a.position.distanceToSquared(p)-b.position.distanceToSquared(p))
  for(let i=0;i<liveLights.length;i++){
   const m=liveLights[i],src=lights[i]
   if(!src){m.intensity=0;continue}
   m.position.copy(src.position)
   m.intensity=2.71*src.intensity*(1-blend(8,24,src.position.distanceTo(p)))
  }
 })
 bake(scene)
 // Coppices at different depths. Keep the windows, pond and party sightlines open.
 const copses=[[],[],[]],far=[[],[],[]],placed=[]
 const plant=(x,z,size,variant,front)=>{
  const gap=roadDist(x,z)
  if(!town&&x< -74&&gap<15.6)return
  if(!town&&x< -43&&x> -87&&z>4&&z<32)return
  if(!town&&x< -83&&Math.hypot(x+120,z-39.5)<37)return
  if(gap<(front?9.4:15)||!town&&pondDistance(x,z)<1.57||housePos.some(([a,b,d])=>Math.hypot(x-a,z-b)<d+1.54)||placed.some(([a,b])=>Math.hypot(x-a,z-b)<3.52))return
  if(town&&x>259&&z>56&&z<89||!town&&Math.hypot(x+5,z-60)<15)return
  const y=groundHeight(x,z)-1.3
  placed.push([x,z])
  if(front){size=Math.min(size,(gap-4.4)/10.8);copses[variant].push([x,y,z,size,size*rng(.9,1.22),size,0xffffff,rng(0,6.28)])}
  else far[variant].push([x,y,z,size,size*1.12,size,[0x77a777,0x96af70,0x98ad73][variant],x+z])
 }
 for(let i=0;i<(town?150:741);i++){
  let x=town?rng(198,311):rng(-181,49),z=town?rng(-21,110):rng(-54,96)
  const dist=roadDist(x,z)
  if(!town&&(x>50&&z>46||dist<16&&x>-23&&x<18&&z<26))continue
  const real=dist<25||!town&&z>40&&z<93&&dist<36
  plant(x,z,rng(.55,1.07),i%3,real)
 }
 for(let i=0;i<3;i++){
  const [a,b,d,e]=trees()[i];const cells=new Map()
  const clear=([x,,z])=>town||z<67||Math.abs(x+40)>17
  far[i]=far[i].filter(clear)
  for(let item of copses[i].filter(clear)){
   const key=Math.floor(item[0]/51)+Math.floor(item[2]/53)*100
   if(!cells.has(key))cells.set(key,[])
   cells.get(key).push(item)
  }
  for(const arr of cells.values()){inst(container,a,b,arr,true);inst(container,d,e,arr)}
 }
 for(let i=0;i<3;i++){
  const [stem,bark,leaf,paint]=grove(i)
  inst(container,stem,bark,far[i]);inst(container,leaf,paint,far[i])
 }
 g.plot.mount(container)
 root.add(container)
 return container
}
