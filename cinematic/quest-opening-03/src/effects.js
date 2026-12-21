import * as T from 'three'
import {anchor,glow,box,ball,rod,cone,halo,V,model,group,solid,bake,ring} from './kit.js'
import {frame,PI,TAU,clamp,ease,windowed,mix} from './route.js'
import {surface} from './water.js'
import {sides} from './cast.js'
import {gold,base,ebony,pale} from './built.js'
const {sin,cos}=Math
export function effects(ctx){
 const {g,root,stat,anim,site,set,center,rand,lamp}=ctx
 // Seeded trails, snow and ash are evaluated from the play clock. No drift on pause.
 function motes(u,x,y,w,d,h,count,colour=0xffcf64,rate=1,kind='fire'){
  const mesh=new T.InstancedMesh(new T.OctahedronGeometry(1,0),glow(colour,kind==='fire'?2.94:1.32),count)
  mesh.userData.weather=true;mesh.frustumCulled=false
  const parent=site(u,x,y);parent.add(mesh)
  const obj=new T.Object3D(),a=Array.from({length:count},()=>[rand(-w,w),rand(-d,d),rand(.31,1),rand(),rand(.069,.25)])
  anim.push((v,t)=>{
   parent.visible=Math.abs(u-v)*g.len<w+d+145
   if(!parent.visible)return
   for(let i=0;i<count;i++){
    let [xx,zz,sp,off,r]=a[i],q=(t*rate*sp+off)%1
    if(kind==='snow'||kind==='rain')q=1-q
    obj.position.set(xx+sin(q*7+off*8)*1.44+q*(kind==='snow'?13:2),q*h,zz+cos(q*8+xx)*.81)
    obj.scale.set(r,r*(kind==='rain'?5:kind==='fire'?2.9:.82),r).multiplyScalar(Math.min(1,6*q,6-6*q));obj.rotation.set(q*5,off*2,q*1.2);obj.updateMatrix();mesh.setMatrixAt(i,obj.matrix)
   }mesh.instanceMatrix.needsUpdate=true
  });return parent
 }
 function flames(parent,x,y,z,scale=1){
  const fire=group(parent,x,y,z),jets=[]
  for(let j=0;j<9;j++){
   const jet=group(fire,rand(-.66,.66),0,rand(-.53,.53))
   cone(jet,glow(j%2?0xff3b08:0xffa218,j%2?2.12:3),0,1.15,0,.46,0,2.56,7)
   jets.push(jet)
  }
  halo(fire,0xff4a07,0,1.56,0,8.71,.59)
  fire.scale.setScalar(scale)
  anim.push((u,t)=>jets.forEach((m,i)=>{m.scale.y=.83+.28*sin(i*7+t*13);m.rotation.z=.18*cos(t*9.87+i)}))
  return fire
 }
 function debris(u,x,h=5,w=9,c=0x837472,trigger=u-.098){
  const p=site(u,x),chunks=[]
  for(let i=0;i<23;i++){
   const z=rand(-w,w),a=rand(.51,1.87)
   const q=box(p,i%2?c:0x564848,0,h*.52,0,a,a*1.35,a*.95)
   chunks.push({q,z,a,i})
  }
  anim.push(v=>{
   for(const {q,z,a,i} of chunks){
    const f=ease(trigger+i*.0015,trigger+.107+i*.0015,v)
    q.position.set(Math.sign(x)*(a+f*(3+i%7)),a*.44+h*(i%5)*.21*(1-f)+sin(PI*f)*(3+i%4),z+f*cos(i)*5)
    q.rotation.set(f*i*.541,1.24*f,f*1.59)
   }
  })
 }
 function forge(p,x,y,z,r,depth=14){
  const lava=surface(ctx,0xff4508,1,false,true)
  model(p,new T.PlaneGeometry(r,r,44,44).rotateX(-PI/2),lava,x,y,z,false)
  halo(p,0xff4907,x,y+3,z,r*.76,.66,depth)
 }
 function standard(u,x,c=0x832227,top=8){
  const p=set(u,x)
  cone(p,0x735439,0,top*.5,0,.15,.13,top)
  cone(p,gold,0,top+.37,0,.25,.01,.87)
  const k=Math.sign(x)
  box(p,c,k*1.59,top-1.7,0,3.24,3.8,.123)
  box(p,gold,k*1.59,top-3.44,.08,3.24,.15,.16)
  ring(p,gold,k*1.59,top-1.57,.09,.75,.096)
  box(p,gold,k*1.59,top-1.57,.09,.16,2.41,.13)
 }
 function beacon(p,r=1){
  cone(p,base,0,1.75,0,1,.65,3.5)
  cone(p,ebony,0,3.55,0,.55,1.33,1)
  flames(p,0,4.05,0,r)
 }
 function sail(u,x,y=0,large=false){
  const ship=site(u,x,y),body=group(ship)
  const spec=large?1.65:.69
  ship.scale.setScalar(spec)
  const hull=0x653e2b
  ball(body,hull,0,.25,0,2.5,1.73,8.4,16)
  for(const k of sides){
   rod(body,hull,[0,0,k*6],[0,3.88,k*9],.44)
   rod(body,gold,[0,3.88,k*9],[0,4.55,k*8.11],.29)
   for(let i=-3;i<=3;i++)cone(body,gold,k*2.24,1.01,i*1.34,.37,.34,.13,10).rotation.z=PI*.5
  }
  if(large)for(let i of [-1,1]){
   const h=i===1?11:15
   cone(body,barkColour,0,h*.5,3.15*i,.17,.13,h)
   rod(body,gold,[-4,h-1.26,3.15*i],[4,h-1.26,3.15*i],.14)
   let geo=new T.PlaneGeometry(7.72,h-4,14,8),a=geo.attributes.position
   for(let j=0;j<a.count;j++)a.setZ(j,1.57*sin(a.getY(j)*PI/(h-4)+PI*.5))
   geo.computeVertexNormals()
   model(body,geo,solid(0xffecc6,{side:T.DoubleSide}),0,h*.5+1,3.15*i)
  }
  bake(body)
  anim.push((v,t)=>body.rotation.z=.066*sin(t*1.7))
  return ship
 }
 const barkColour=0x864122
 Object.assign(ctx,{motes,debris,forge,flames,standard,beacon,sail})
}
