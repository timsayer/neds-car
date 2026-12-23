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

// Ten silhouettes. The bodies are batched by costume, the jointed limbs
// by segment, so a hundred climbers still cost fourteen draws.
export function swarm(c,small=false){
 const count=small?70:160,skins=[0x938664,0x8e916a,0x8e7756,0x918275,0x808965,0xab896a,0x788c80,0x7f7458,0x95805f,0x817a73]
 const bodies=skins.map((skin,i)=>batch(c,Math.ceil(count/10),p=>{
  const cloth=[0x53413a,0x634039,0x352e2d,0x675d44,0x39413c][i%5]
  const iron=i%2?0x655a4d:0x49494e,w=.295+.038*(i%4)
  cone(p,cloth,0,.355,0,.24,w,.686,7)
  cone(p,cloth,0,-.064,0,.332,.216,.323,7)
  cone(p,0x382823,0,.09,0,.256,.26,.128,9)
  rod(p,iron,[-w,.667,0],[.219,.134,.163],.072)
  ball(p,skin,0,.867,.188,.307,.303,.312,8)
  ball(p,skin,0,.728,.386,.214,.132,.164,7)
  ball(p,0x352123,0,.727,.52,.156,.047,.042,7)
  cone(p,skin,0,.835,.515,.081,.052,.164,5)
  for(const k of [-1,1]){
   cone(p,skin,k*.361,.947,.082,.117,.002,.314+.061*(i%3),5).rotation.z=-k*1.01
   ball(p,0xffdb68,k*.125,.903,.456,.055,.041,.034,6)
   rod(p,0x463b34,[k*.036,.925,.502],[k*.219,1,.366],.039,6)
   cone(p,0xe6d595,k*.1,.76,.562,.026,.001,.101,4)
   if(i%3===1||i>=6&&k===1)ball(p,iron,k*w,.64,0,.191,.187,.18,7)
  }
  if(i===0||i===7)cone(p,cloth,0,1.164,.154,.354,.034,i===7?.595:.256,7)
  if([1,4,6,9].includes(i)){
   cone(p,iron,0,1.113,.195,.361,.194,.286,8)
   if(i===4||i===9)box(p,iron,0,1.225,.115,.082,i===9?.39:.216,.607)
   if(i===6)box(p,iron,0,.965,.519,.068,.267,.076)
  }
  if(i===5||i===8)for(let j=-2;j<=2;j++)cone(p,i===5?0x35261f:0x6d3522,j*.078,1.184,.193,.065,0,.359-.067*Math.abs(j),4)
  if(i===3)rod(p,0xf3e3c3,[-.203,1.04,.374],[.175,1.054,.422],.044)
 }))
 const parts=[0,1,2,3].map(i=>batch(c,count*2,p=>{
  const r=i<2?.116:.146
  cone(p,[0x443632,0x86785c,0x53483b,0x47332b][i],0,.5,0,r,r*.7,1,6)
  ball(p,i===1?0x917f56:0x403730,0,.978,0,r,.182,r,6)
  if(i===1)for(let j=-1;j<=1;j++)cone(p,0xb7a280,j*.056,1.162,0,.034,0,.241,5)
 }))
 const o=new T.Object3D(),joint=new T.Object3D(),mx=new T.Matrix4()
 const up=new T.Vector3(0,1,0),d=new T.Vector3(),ns=new Uint16Array(10)
 function link(index,id,x,y,z,a,b,h){
  joint.position.set(x,y,z);d.set(a-x,b-y,h-z)
  joint.scale.y=d.length();joint.quaternion.setFromUnitVectors(up,d.normalize())
  joint.updateMatrix();parts[index].setMatrixAt(id,mx.multiplyMatrices(o.matrix,joint.matrix))
 }
 const loc=[]
 for(const k of [-1,1])for(const j of small?[1,2,3,4]:[7,8,9,10,11,25,26,27]){
  const u=small?.133+j*.097:.016+j*.033
  loc.push({u,k,f:at(c.g,u,0,0)})
 }
 c.anim.push((v,t)=>{
  ns.fill(0)
  let n=0
  for(let i=0;i<count;i++){
   const {u,k,f}=loc[Math.floor(i*loc.length/count)]
   if(Math.abs(u-v)*c.g.len>95)continue
   const phase=i*2.413,wall=i%5!==0,scale=1.03+.136*sin(i*3.86)
   const cycle=(t*(.66+.08*cos(phase))+i*.432)
   const high=small?8.1:19.2,climb=cycle*1.25*scale%high
   const y=wall?.87+climb:1.024*scale
   const offset=wall?(small?.25:.697)*sin(phase):3.2*sin(phase+t)
   const r=wall?(small?9.38+.053*y:13.3)-.56*scale:8.99+.34*cos(phase+t)
   o.position.set(f.x+k*r*cos(f.yaw)+offset*sin(f.yaw),f.y+y,f.z-k*r*sin(f.yaw)+offset*cos(f.yaw))
   o.rotation.set(wall?.065:.36,f.yaw+(wall?k*PI/2:cos(phase+t)>0?0:PI),.077*sin(cycle*6.28),'YXZ')
   o.scale.setScalar(scale)
   const type=i%10;put(bodies[type],o,ns[type]++)
   for(const sign of [-1,1]){
    const slot=2*n+(sign===1?1:0),s=(cycle+(sign>0?.5:0))%1
    const arc=sin(s*2*PI),grip=s<.53?.33-1.25*s:-.3325+.6625*ease(.53,1,s)
    const reach=wall?.917+grip:.256+.43*arc
    const foot=wall?-.498-grip:-1+.28*Math.max(0,arc)
    const palm=wall?.561-.176*Math.max(0,-arc):.32-.48*arc
    const toe=wall?.568-.18*Math.max(0,arc):.139+.464*arc
    link(0,slot,sign*.319,.615,0,sign*.691,reach-.337,.113)
    link(1,slot,sign*.691,reach-.337,.113,sign*.455,reach,palm)
    link(2,slot,sign*.143,0,0,sign*.395,foot+.41,wall?.339:.248+arc*.213)
    link(3,slot,sign*.395,foot+.41,wall?.339:.248+arc*.213,sign*.226,foot,toe)
   }
   n++
  }
  bodies.forEach((mesh,i)=>refresh([mesh],ns[i]));refresh(parts,n*2)
 })
}
