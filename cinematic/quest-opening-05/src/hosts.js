import * as T from 'three'
import {group,box,ball,rod,cone,merge,ring} from './kit.js'
import {form,lock} from './sculpt.js'
import {ease,at,PI,clamp} from './route.js'
const {sin,cos}=Math
// One draw for each moving part across the entire unit. The leading
// eighteen riders on the race line retain their individual skeletons.
function batch(c,count,draw){
 const p=group()
 draw(p);merge(p)
 const mesh=new T.InstancedMesh(p.children[0].geometry,p.children[0].material,count)
 mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 c.root.add(mesh)
 return mesh
}
function put(m,o,i){
 o.updateMatrix();m.setMatrixAt(i,o.matrix)
}
function refresh(parts,n){
 for(const p of parts){p.count=n;p.visible=n>0;p.instanceMatrix.needsUpdate=true}
}
export function foot(c,count,position,foe=true){
 const plate=foe?0x514c50:0x9c8455,tunic=foe?0x39292a:0x255344,hide=foe?0x69423b:0xc79063,edge=foe?0xa69782:0xe4cd8c
 const figure=batch(c,count,p=>{
  for(let k of [-1,1]){
   rod(p,0x302227,[k*.202,.11,.23*k],[k*.144,1.28,0],.147,5)
   ball(p,0x292127,.191*k,.133,.23*k+.09,.197,.14,.317,5)
  }
  form(p,tunic,[[.835,.49,.364],[1.41,.366,.32],[2.321,.498,.31],[2.509,.267,.214]],7)
  for(let j=0;j<3;j++)cone(p,plate,0,1.64+j*.209,0,.492+j*.024,.417+j*.04,.221,7)
  ball(p,hide,0,2.746,.054,.319,.388,.318,7)
  form(p,plate,[[2.731,.358,.379],[3,.347,.371],[3.232,.098,.118]],7)
  for(let k of [-1,1]){
   cone(p,plate,k*.526,2.179,0,.304,.17,.389,6)
   rod(p,plate,[k*.293,2.84,.24],[k*.217,2.497,.337],.058,4)
   ball(p,foe?0xffae43:0x2e1917,k*.117,2.705,.361,.081,.023,.025,5)
  }
  if(foe){
   rod(p,0xe9e4cf,[-.18,3.033,.325],[.11,2.836,.375],.054,4)
   cone(p,edge,0,3.269,-.011,.113,0,.536,5)
  }else rod(p,edge,[0,2.99,.331],[0,2.593,.404],.041)
  rod(p,plate,[-.547,2.207,.037],[-.571,1.51,.464],.164)
  if(foe){
   box(p,0x342f39,-.551,1.378,.587,1.31,1.842,.182)
   for(let k of [-1,1])box(p,0x78696a,-.548+k*.581,1.378,.687,.071,1.856,.091)
   ball(p,0xe5dbc8,-.546,1.38,.696,.207,.232,.044,6)
   for(let i=-2;i<3;i++)rod(p,0xd6cdbb,[-.546+i*.07,1.49,.702],[-.546+i*.126,1.939-.053*i*i,.702],.037,4)
  }else{
   cone(p,0x264d33,-.58,1.391,.524,.729,.729,.174,11).rotation.x=PI/2
   ball(p,edge,-.58,1.391,.621,.208,.207,.088,6)
  }
 })
 const arm=batch(c,count,p=>{
  rod(p,plate,[0,0,0],[.134,-.477,.629],.156,6)
  rod(p,0x624632,[.134,-1.362,.629],[.134,1.731,.629],.063,5)
  cone(p,edge,.134,1.823,.629,.149,.011,.739,5)
  if(foe)box(p,plate,-.024,1.51,.629,.583,.389,.09)
 })
 const o=new T.Object3D(),a=new T.Object3D(),q=new T.Matrix4()
 c.anim.push((v,t)=>{
  let n=0
  for(let i=0;i<count;i++){
   const f=position(i,v,t)
   if(!f)continue
   const swing=sin(t*4.24+i*2.412),size=f.size||1
   o.position.set(f.x,f.y,f.z);o.rotation.set(f.bow||0,f.yaw,f.roll||0,'YXZ');o.scale.setScalar(size);put(figure,o,n)
   a.position.set(.515,2.163,0);a.rotation.x=.17+swing*(f.fight?.912:.15)+(f.fight?.72:0);a.rotation.z=.16
   a.updateMatrix();arm.setMatrixAt(n,q.multiplyMatrices(o.matrix,a.matrix));n++
  }
  refresh([figure,arm],n)
 })
}
export function cavalryWing(c,count,position){
 const coat=0x8b5941
 const upper=batch(c,count,p=>{
  ball(p,coat,0,2.37,-.15,.678,.751,1.741,7)
  ball(p,coat,0,2.458,-1.339,.676,.762,.808,7)
  lock(p,coat,[[0,2.24,1,.635],[0,2.83,1.31,.567],[0,3.68,1.847,.416],[0,4.07,2.112,.319]],8)
  lock(p,0x2f2020,[[0,2.93,.81,.22],[0,3.77,1.492,.241],[0,4.303,1.973,.111]],6)
  lock(p,coat,[[0,4.081,1.921,.289],[0,4.093,2.24,.437],[0,3.517,2.91,.248],[0,3.418,3.03,.185]],8)
  for(let k of [-1,1]){
   cone(p,coat,.173*k,4.518,1.985,.107,.008,.454,5)
   ball(p,0x121013,.31*k,4.07,2.456,.062,.064,.061,5)
   rod(p,0x33251c,[k*.291,3.622,2.758],[k*.514,3.563,.79],.039,4)
   rod(p,0x423025,[.52*k,3.044,0],[.746*k,1.968,.265],.219,5)
   rod(p,0x525049,[.339*k,4.25,0],[.486*k,3.6,.823],.18,5)
  }
  lock(p,0x2a1b15,[[0,2.721,-1.74,.188],[0,2.262,-2.465,.217],[0,1.715,-3.018,.112],[0,1.54,-3.561,.009]],6)
  form(p,0x24513a,[[2.884,.591,.493],[3.589,.426,.407],[4.317,.602,.431,.152],[4.514,.241,.281,.201]],7)
  ball(p,0xad7947,0,4.831,.283,.36,.421,.349,7)
  cone(p,0xb69a61,0,5.143,.269,.456,.131,.51,8)
  cone(p,0xe2ba6d,0,4.939,.269,.449,.429,.07,8)
  lock(p,0x264336,[[0,4.124,-.15,.597],[0,3.649,-1.117,.663],[0,3.319,-2.209,.549],[0,3.097,-2.994,.069]],6)
  cone(p,0xc2a367,-.638,3.62,.118,.85,.85,.194,11).rotation.z=PI/2
  cone(p,0x20402d,-.749,3.62,.118,.717,.717,.128,11).rotation.z=PI/2
  ball(p,0xe4b76c,-.816,3.62,.12,.162,.206,.206,5)
  rod(p,0x483125,[.636,2.81,.376],[.636,7.611,1.2],.058,4)
  cone(p,0xf4e7bf,.636,7.703,1.2,.158,.003,.68,5)
  box(p,0xb04621,.633,6.85,.33,.064,.446,1.421)
 })
 const legs=[0,1,2,3].map((j)=>batch(c,count,p=>{
  const bend=j<2?.238:-.156
  rod(p,coat,[0,0,0],[0,-.877,bend],.202,5)
  rod(p,0x583726,[0,-.877,bend],[0,-1.927,.04],.117,5)
  ball(p,0x261c1c,0,-1.987,.105,.156,.143,.233,5)
 }))
 const o=new T.Object3D(),joint=new T.Object3D(),mx=new T.Matrix4(),ink=new T.Color()
 c.anim.push((v,t)=>{
  let n=0
  for(let i=0;i<count;i++){
   const f=position(i,v,t)
   if(!f)continue
   const phase=t*10.19+i*1.637
   o.position.set(f.x,f.y+.107*Math.abs(sin(phase)),f.z)
   o.rotation.set(f.pitch||0,f.yaw,f.roll||0,'YXZ');o.scale.setScalar(f.size||1)
   put(upper,o,n)
   upper.setColorAt(n,ink.setHex([0xffffff,0xcab497,0xafa19a,0x876a59][i%4]))
   for(let j=0;j<4;j++){
    joint.position.set(j%2?.399:-.399,2.071,j<2?-1.266:1.066)
    joint.rotation.x=(j<2?.159:-.159)+.581*sin(phase+j*1.72)
    joint.position.y-=.55*(1-cos(joint.rotation.x));joint.updateMatrix()
    legs[j].setMatrixAt(n,mx.multiplyMatrices(o.matrix,joint.matrix))
   }
   n++
  }
  if(n)upper.instanceColor.needsUpdate=true
  refresh([upper,...legs],n)
 })
}
export function battlefield(c){
 const {g}=c
 cavalryWing(c,82,(i,v,t)=>{
  const k=i%2?1:-1,j=i>>1,row=j%6,lead=1.6+row*9.03+sin(i*6.31)*4.1
  const target=.613+.024*(j%4)
  const s=v+lead/g.len
  if(v>target+.072)return
  const d=ease(target-.017,target+.023,s)
  const f=at(g,Math.min(s,target+.017),k*(23.6+5.279*Math.floor(j/6)+2.84*(row%2)+.44*cos(i+t*1.3)+d*1.51),-.16)
  f.yaw+=PI-k*(.075+.26*d);f.roll=k*.161*d;f.size=.947+.047*cos(i)
  return f
 })
 foot(c,352,(i,v,t)=>{
  if(v<.231||v>.824)return
  const j=i>>1,k=i%2?1:-1,u=.61+.0064*Math.floor(j/18)-.046*ease(.39,.616,v)
  const x=23.7+1.954*(j%18),f=at(g,u,k*x,-.14)
  const impact=ease(u-.063,u+.001,v)
  f.fight=impact>.01;f.roll=k*impact*1.49*(j%3?1:.21)
  f.y+=.124*Math.abs(sin(t*6+i));return f
 })
}

// Individual, unarmed climbers on the masonry. One body and two alternating
// diagonals of limbs are shared across the pack, independent of its size.
export function swarm(c,small=false){
 const count=small?70:160
 const body=batch(c,count,p=>{
  ball(p,0x635345,0,.13,.11,.41,.37,.65,7)
  ball(p,0x787a54,0,.17,.62,.316,.31,.327,8)
  for(const k of [-1,1]){
   rod(p,0x807551,[k*.22,.19,.61],[k*.51,.38,.42],.073,5)
   ball(p,0xffae35,k*.117,.269,.895,.062,.041,.044,5)
  }
  ball(p,0x382e29,0,.105,.911,.137,.065,.03,5)
 })
 const limbs=[-1,1].map(k=>batch(c,count,p=>{
  for(const j of [-1,1]){
   const side=k*j
   rod(p,0x433a32,[side*.23,.16,j*.31],[side*.54,.24,j*.53],.109,5)
   rod(p,0x83704e,[side*.54,.24,j*.53],[side*.66,-.18,j*.88],.078,5)
   ball(p,0x383233,side*.65,-.17,j*.91,.11,.074,.13,5)
  }
 }))
 const o=new T.Object3D(),joint=new T.Object3D(),mx=new T.Matrix4()
 const locations=[]
 // Cluster around the pillars already built by halls() and the green spires.
 for(const k of [-1,1])for(const j of small?[1,2,3,4]:[7,8,9,10,11,12,21,25,26]){
  const u=small?.133+j*.097:.016+j*.033
  locations.push({u,k})
 }
 const batchSize=Math.ceil(count/locations.length)
 c.anim.push((v,t)=>{
  let n=0
  for(let i=0;i<count;i++){
   const {u,k}=locations[Math.floor(i/batchSize)]
   if(Math.abs(u-v)*c.g.len>98)continue
   const phase=i*2.413,wall=i%4!==0
   const climb=(t*(.16+.04*sin(phase))+i*.613)%1
   const level=(i%2?climb:1-climb)*(small?9.5:19)+.67
   const z=wall?sin(phase)*.88+.27*cos(t*3+phase):3.41*sin(t*1.21+phase)
   const x=wall?(small?9.21:12.34):9.52+.59*sin(phase+2*t)
   const f=at(c.g,u+z/c.g.len,k*x,wall?level:.24)
   o.position.set(f.x,f.y,f.z)
   o.rotation.set(wall?(i%2?-PI/2:PI/2):.07, f.yaw+(wall?-k*PI/2:PI+.445*sin(phase+t)),wall?.18*sin(t*3+phase):.11,'YXZ')
   o.scale.setScalar(1.12+.24*sin(i*7))
   put(body,o,n)
   for(let j=0;j<2;j++){
    const step=(j?1:-1)*sin(t*13.7+phase)
    joint.position.set(0,.11*Math.max(step,0),.29*step)
    joint.rotation.y=.17*step;joint.updateMatrix()
    limbs[j].setMatrixAt(n,mx.multiplyMatrices(o.matrix,joint.matrix))
   }
   n++
  }
  refresh([body,...limbs],n)
 })
}
