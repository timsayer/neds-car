import {performer} from './cast-library.js'
import {heat,plume} from './heat.js'
import * as T from 'three'
import {group,box,rod,cone,ball,halo,glow,bake,solid,model,geometry} from './kit.js'
import {at,ease,PI,TAU,windowed} from './route.js'
import {armour} from './workshop.js'
import {foot} from './hosts.js'
import {lock} from './sculpt.js'
const {cos,sin}=Math
// Iron ribs continue up through a series of receding stone galleries.
export function darkTower(c,p){
 const fixed=group(p),coal=0x201e28,ember=glow(0xff741f,1.82)
 const rock=solid(0x4c4247,{map:c.maps.stone,normalMap:c.maps.sn})
 const flint=solid(0x312d38,{metalness:.46,roughness:.43})
 for(let i=0;i<6;i++){
  const r=[17,14,11.3,9.2,7.6,6.8][i],y=i*10
  cone(fixed,rock,0,y+4.83,0,r,r-1.7,11,24)
  for(let l=0;l<3;l++)cone(fixed,flint,0,y+8.1+l*.66,0,r-.72+l*.34,r-.32+l*.34,.57,24)
  for(let j=0;j<24;j++){
   const q=group(fixed);q.rotation.y=j*PI/12
   const e=i%2?1:-1
   box(q,coal,0,y+5,r-.58,1.07,7.66,1.21).rotation.x=-.144
   if((j+2*i)%5)box(q,ember,.27*e,y+4.35,r+.14,.138,1.75+.84*sin(j),.18)
   const h=j%3?11.1:16.5
   lock(q,j%2?flint:coal,[[.72,y-.45,r+1.13,.74],[.72,y+7,r+.08,.49],[.72,y+9.1,r+.63,.66],[.72,y+h,r+.89,.02]],5)
  }
 }
 for(let k of [-1,1]){
  for(let j=0;j<5;j++)lock(fixed,j%2?coal:flint,[[k*(3.6+j),42,j-2,3.21],[k*(6.4+j),59,j-2,2.65],[k*(10.61+j*.71),69,j-2,1.43],[k*(10.72+j*.75),78-j*1.3,j-2,.86],[k*(8.42+j*1.67),87-3*j,j-2,.01]],8)
  for(let i=0;i<5;i++){
   const q=group(fixed,k*(11+i*4.01),0,-6+(i%3)*5)
   const h=48-i*6
   cone(q,rock,0,h*.37,0,6.4,2.13,h*1.22,9)
   for(let j=-2;j<=2;j++)cone(q,flint,j*1.14,h-.58*j*j,1,.76,.01,12-1.9*Math.abs(j),5)
  }
 }
 bake(fixed)
 const eye=group(p,0,72,3),haze=halo(p,0xe94309,0,72,2,54,.57,35)
 heat(c,eye,true)
 c.anim.push((v,t)=>{
  const die=c.id===33?ease(.805,.851,v):0
  eye.rotation.y=.19*sin(.94*t)
  eye.scale.set(1-.46*die,(1-.993*die)*(.99+.043*sin(12*t)),1)
  eye.visible=die<1;haze.material.opacity=(1-die)*(.46+.084*cos(t*8))
 })
}
export function blackGate(c){
 const {g,set,site,anim}=c
 const gate=set(.355),iron=0x2e2931
 for(let k of [-1,1]){
  c.tower(gate,15*k,0,28,6.5,iron,0x16151e)
  box(gate,iron,k*39,4,0,46,28,6)
  for(let j=0;j<12;j++){
   cone(gate,iron,k*(20+j*3.3),18,0,1.24,.01,13+3*sin(j),5)
   box(gate,0x554144,k*(20+j*3.3),9,3,1.3,18,1.4)
  }
  c.flames(gate,k*10,12.47,4,2.18)
 }
 box(gate,iron,0,16,0,27,6,6)
 for(let j=-5;j<=5;j++)cone(gate,iron,j*1.87,19.6,0,.89,.03,6,5)
 if(c.models.t22){
  const rock=set(.28,-14.76)
  cone(rock,0x413237,0,-3,0,7.34,6.18,6.23,11)
  const p=site(.28,-14.8,.115),lord=performer(c.models.t22,p,3.86)
  lord.body.rotation.y=.74
  const rim=new T.PointLight(0xffba91,189,23,1.63)
  p.add(rim);rim.position.set(3,9,5)
  anim.push((v,t)=>{
   if(v<.067)lord.play(0,t)
   else lord.play(3,ease(.067,.288,v),true)
   rim.intensity=185+226*(windowed(v,.136,.151,.017)+windowed(v,.228,.241,.021))
  })
 }else if(c.models.darklord){
  const rock=set(.28,-14.76)
  cone(rock,0x413237,0,-3,0,7.34,6.18,6.23,11)
  const p=site(.28,-14.8,.154),body=group(p)
  body.rotation.y=.72;body.scale.setScalar(1.21)
  const j=armour(c,body)
  const spines=group(j.Grip,-.059,-.064,.276)
  spines.rotation.set(.25,-.224,0)
  const steel=solid(0x655962,{metalness:.75,roughness:.36})
  for(let n=0;n<7;n++){
   const blade=group(spines);blade.rotation.z=TAU*n/7
   lock(blade,steel,[[0,.017,-.118,.011],[0,.049,-.055,.015],[0,.057,.031,.013],[0,.084,.082,.001]],6)
  }
  bake(spines)
  const flash=halo(p,0xffb86e,1.7,.9,4,11,0)
  const backlight=new T.PointLight(0xffba91,179,23,1.63);p.add(backlight);backlight.position.set(3,9,5)
  anim.push((v,t)=>{
   const gather=ease(.068,.131,v),cut=ease(.138,.161,v),lift=ease(.17,.218,v),slam=ease(.222,.245,v),settle=ease(.246,.295,v)
   const raise=gather-cut+lift-slam,across=cut-lift+slam-settle
   j.Core.rotation.y=-.46*raise+.38*across+.059*sin(t*3)
   j.Neck.rotation.x=.19-.16*raise+.21*across
   j.Neck.rotation.y=-j.Core.rotation.y*.72
   j.Shoulder.rotation.set(-.24-.74*raise+.45*across,-.69*raise+.77*across,-.19-.68*raise,'YXZ')
   j.Elbow.rotation.x=-.38-.34*raise+.48*across
   j.Grip.rotation.set(-.16-.49*raise+.53*across,.13+.32*across,.18*raise)
   flash.material.opacity=.87*windowed(v,.245,.246,.006)
  })
 }
 for(let enemy of [true,false])foot(c,120,(i,v)=>{
  const j=i>>1,k=i%2?1:-1
  const spread=(j%6)*.0086+.067*(1-ease(.046,.221,v))
  const f=at(g,.232+(enemy?1:-1)*spread,(10.45+Math.floor(j/6)*2.46)*k,-.18)
  f.yaw+=enemy?0:PI;f.fight=v>.149
  return f
 },enemy)
 c.bird(.684,1)
 const p=site(.954,43,-14)
 p.rotation.y-=.17
 darkTower(c,p)
}
export function eruption(c,crater){
 const sparks=group(crater),embers=new T.InstancedMesh(new T.DodecahedronGeometry(1),glow(0xfb5013,1.93),96)
 sparks.add(embers);embers.frustumCulled=false
 const o=new T.Object3D(),burn=halo(crater,0xff5e11,0,33,0,69,.4)

 plume(c,crater)
 c.anim.push((v,t)=>{
  const blast=ease(.723,.766,v)
  burn.material.opacity=.189+blast*.5

  sparks.visible=blast>.01
  if(!sparks.visible)return
  for(let j=0;j<96;j++){
   const phase=((v-.723)*5.84+sin(j*7)**2*.56)%1,a=j*2.4,r=2+23*phase
   o.position.set(r*sin(a),31+34*phase*(1-phase)*4-34*phase**2,r*cos(a))
   o.scale.setScalar((.079+.157*cos(j*7)**2)*blast);o.updateMatrix();embers.setMatrixAt(j,o.matrix)
  }
  embers.instanceMatrix.needsUpdate=true
 })
 foot(c,84,(i,v)=>{
  const k=i%2?1:-1,u=.909+i%17*.004
  const f=at(c.g,u,k*(10.8+Math.floor(i/17)*2.51),-.37)
  f.roll=k*1.53*ease(.796+i%17*.005,.863+i%17*.005,v);f.fight=true;return f
 })
}
