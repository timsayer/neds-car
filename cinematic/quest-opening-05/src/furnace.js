import * as T from 'three'
import {group,box,ball,rod,ring,cone,V,bake,halo,glow,model,solid,geometry,merge} from './kit.js'
import {windowed,ease,TAU,PI,mix} from './route.js'
const {sin,cos}=Math
// The original walking furnace carries a fan of cracked slate on each side.
// Ribs and hot seams are batched with their own articulated back plate.
export function furnace(ctx,pit,span,body,core,foe,arms,wizard){
 const {anim,rand,g}=ctx,side=g.side
 const dark=0x261e2b,edge=0x4c3033,molten=glow(0xff5913,3.76),bright=glow(0xffbd3b,4)
 const wings=[]
 for(const k of [-1,1]){
  const p=group(body,k*4.42,15,-2.2)
  const roots=[[0,2,0],[6,9,-1.1],[11,13,-2],[20,15,-5],[26,14,-8],[30,11,-11],[34,5,-14]]
  const tips=[[2,-5,0],[7,-2,-3],[12,-8,-6],[17,-2,-8],[23,-7,-10],[27,0,-14],[34,5,-14]]
  const pos=[],ix=[],colors=[]
  for(let j=0;j<roots.length;j++){
   const [x,y,z]=roots[j],a=[k*x,y,z],b=[k*tips[j][0],tips[j][1],tips[j][2]]
   if(j>0){
    const prev=roots[j-1]
    rod(p,dark,[k*prev[0],prev[1],prev[2]],a,1.29-j*.144)
    rod(p,molten,[k*prev[0],prev[1]+.71,prev[2]],[a[0],a[1]+.71,a[2]],.174)
    const n=j*6
    for(let m=0;m<5;m++)ix.push(n+m-6,n+m,n+m+1,n+m-6,n+m+1,n+m-5)
   }
   for(let i=0;i<6;i++){
    const v=i/5
    pos.push(mix(a[0],b[0],v),mix(a[1],b[1],v),mix(a[2],b[2],v)-1.65*sin(v*PI))
    colors.push(.062+.22*v**3,.019+.021*v,.026)
   }
   if(j<6){
    rod(p,dark,a,b,.41)
    rod(p,molten,a,[b[0],b[1]+.5,b[2]+.28],.13)
    cone(p,dark,...a,1.05,.014,4.7,6).rotation.z=-k*.53
   }
  }
  model(p,geometry(pos,ix,null,colors),solid(0xffffff,{vertexColors:true,side:T.DoubleSide}),0,0,0)
  bake(p);wings.push([k,p])
  const points=[[k*3,20,1],[k*5.1,20.7,2],[k*6.5,22.4,1.8],[k*6.2,24.2,.42],[k*4.6,25.6,-1],[k*2.51,26.7,-1.7]]
  for(let i=0;i<5;i++){
   rod(core,edge,points[i],points[i+1],1.36-i*.223)
   ball(core,dark,...points[i],1.35-i*.2,1.38-i*.2,1.28-i*.2)
  }
  for(let j=0;j<5;j++){
   const plate=ball(core,j%2?edge:dark,k*(2.7+.37*j),9.66+j*1.36,3.9,2.64,.98,1.94,8)
   plate.rotation.z=k*.33
   rod(core,molten,[k*.66,9.4+j*1.28,4.84],[k*(4+j*.27),10.3+j*1.42,4.36],.156)
   cone(core,dark,k*(.57+.52*j),17.7,4.09,.047,.36,1.86-j*.16,6)
  }
  rod(core,dark,[0,20.6,4.2],[k*3.61,21.83,3.5],.85)
  ball(core,bright,k*1.44,19.81,4.34,.66,.32,.36)
 }
 ball(core,bright,0,12.62,5.05,1.06,2.43,1.1,9)
 halo(core,0xff4106,0,12.73,6.1,14,.82)
 const fire=new T.InstancedMesh(new T.OctahedronGeometry(1),glow(0xffffff,2.1),154)
 fire.frustumCulled=false;fire.userData.weather=true;body.add(fire)
 const seeds=Array.from({length:fire.count},(_,i)=>{
  fire.setColorAt(i,new T.Color([0xff2805,0xff7914,0xffb732][i%3]))
  return [rand(-7,7),rand(-5,2),rand(),rand(.37,1.16)]
 })
 const o=new T.Object3D()
 // A flexible chain trails one fist and snaps across the span on the downstroke.
 const links=[]
 for(let j=0;j<29;j++){
  const m=cone(span,j%3?molten:bright,0,0,0,.23,.183,1,5)
  links.push(m)
 }
 const start=V(),tip=V(),delta=V(),up=V(0,1,0)
 const burst=group(span,side*5,5,0)
 const ward=group(burst)
 for(let r of [5.91,6.42,7.64])ring(ward,glow(0x8bf7ff,3),0,0,0,r,.088,42)
 for(let i=0;i<8;i++){
  const a=i*TAU/8
  rod(ward,bright,[6.46*cos(a),6.46*sin(a),0],[7.6*cos(a+.31),7.6*sin(a+.31),0],.09)
 }
 bake(ward);burst.rotation.y=PI/2
 const impact=halo(span,0x94f6ff,side*5,7,0,27,.96)
 const shards=[]
 for(let i=0;i<43;i++){
  const size=rand(.22,1.34)
  shards.push([box(span,i%3?edge:molten,0,0,0,size*1.5,size,size*.93),rand(-12,12),rand(-8,8),rand(5,17)])
 }
 anim.push((u,t)=>{
  const spread=ease(.145,.258,u),strike=windowed(u,.458,.483,.072),fall=ease(.602,.727,u)
  for(const [k,w] of wings){
   w.rotation.set(.3+.19*sin(t*2)-.62*strike,k*(.57-.39*spread+.31*strike),k*(-.48+.55*spread+.11*cos(t*2.47)-.78*fall))
  }
  for(const [i,[x,z,seed,s]] of seeds.entries()){
   const q=(seed+t*.74*s)%1
   o.position.set(x+2.1*q*sin(t*6+seed*21),15+q*(11+8*s),z-3-6*q)
   o.rotation.set(-.35,.42,.14*cos(seed*51+t*7))
   o.scale.set((1-q)*s,1.9*s*(1-q)+.27,(1-q)*s);o.updateMatrix()
   fire.setMatrixAt(i,o.matrix)
  }
  fire.instanceMatrix.needsUpdate=true
  burst.visible=u>.383&&u<.542
  ward.rotation.z=t*1.74
  burst.scale.setScalar(.02+.98*windowed(u,.43,.49,.048))
  impact.material.opacity=windowed(u,.464,.473,.019)
  const coil=windowed(u,.447,.481,.07)+windowed(u,.64,.684,.049)
  start.set(0,-9.41,0);arms[0].localToWorld(start);span.worldToLocal(start)
  const x0=start.clone()
  for(let j=0;j<links.length;j++){
   const m=links[j],a=(j+1)/links.length
   const turn=a*7.5+t*3
   const reach=mix(4.6,side*7-x0.x,coil)
   tip.set(x0.x+reach*a+3.2*sin(turn)*a*(1-coil),x0.y*(1-a)+(u>.56?3:6)*a+sin(a*PI)*(10*coil-3)+1.84*a*sin(turn),x0.z*(1-coil*a)+a*(1-coil)*11+4*sin(a*PI)*cos(turn))
   delta.subVectors(tip,start)
   m.position.copy(start).lerp(tip,.5);m.scale.y=delta.length()+.09
   m.quaternion.setFromUnitVectors(up,delta.normalize());m.visible=u<.707
   start.copy(tip)
  }
  shards.forEach(([m,x,z,h],i)=>{
   const q=ease(.584+i*.00086,.744,u)
   m.visible=q>0&&q<1
   m.position.set(x*(1+q),q*h-45*q*q,z*q*3);m.rotation.set(i*q*3,i+q,q*4)
  })
  wizard.pose('Torso',-.22*strike+.63*fall)
  wizard.pose('UpperArmL',-.71-1.35*strike-1.6*fall,0,-.62)
 })
}
