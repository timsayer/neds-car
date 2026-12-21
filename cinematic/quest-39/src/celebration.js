import * as T from 'three'
import {V,box,ball,rod,cone,group,ring,bake,glow,halo,inst,solid,model} from './kit.js'
import {PI,TAU,ease,mix,windowed,at,frame} from './route.js'
import {oak} from './land.js'
import {friends,sides} from './cast.js'
import {setting} from './heritage/setting.js'
import {INN} from './heritage/route.js'
import {FireworkShow} from './fireworks.js'
import {bark,gold,linen,base} from './built.js'
const {sin,cos}=Math
const tent=[0xebbe61,0xb32831,0xd6683e,0xe4e6ac,0x3f8875]
const timber=0x5d3926
function swag(p,a,b,dip,count,lamps){
 let last=a
 for(let j=1;j<=count;j++){
  const f=j/count,v=a.clone().lerp(b,f)
  v.y-=dip*sin(f*PI)
  rod(p,0x493020,last.toArray(),v.toArray(),.031,4)
  if(j%2){
   const w=.23+.052*sin(j)
   rod(p,timber,v.toArray(),[v.x,v.y-.46,v.z],.026,4)
   lamps.push([v.x,v.y-.56,v.z,w,w*1.48,w,j%3?0xffdea2:0xff923c])
   cone(p,timber,v.x,v.y-.24,v.z,w,.09,.14)
  }else cone(p,tent[(j/2)%5],v.x,v.y-.42,v.z,.012,.36,.84,3).rotation.y=.3*j
  last=v
 }
}
function lanterns(c,p,lamps){
 inst(p,new T.SphereGeometry(1,9,7),glow(0xfff2c4,3.42),lamps)
 const texture=halo(p,0xffb323,0,-40,0,1,0).material.map
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(lamps.flatMap(q=>q.slice(0,3)),3))
 const points=new T.Points(geo,new T.PointsMaterial({color:0xffb33b,size:4.68,opacity:.69,transparent:true,map:texture,depthWrite:false,blending:T.AdditiveBlending}))
 p.add(points)
}
function footShadow(c,role,scale){
 const disk=model(role.p,new T.CircleGeometry(1,20).rotateX(-PI/2),new T.MeshBasicMaterial({color:0x271608,transparent:true,depthWrite:false,opacity:.34}),0,.022,0,false)
 disk.scale.set(scale*.37,1,scale*.23)
 return disk
}
// Two partners lean into a shared turn, step apart, then trade places.
// Their shoulders, hips, knees and trailing heels follow the weight transfer.
function reel(c,u,x,scale,index,lift=0,table=false){
 const base=c.site(u,x,lift),pair=[]
 for(let j=0;j<2;j++){
  const p=group(base),r=c.person(friends[(index+j)%4],u,x,'idle',scale*(j?.945:1),0,0,p)
  r.patch=footShadow(c,r,scale);pair.push(r)
 }
 c.anim.push((progress,time,dt,cam,s)=>{
  base.visible=Math.abs(s-(c.g.start+c.g.len*u))<91
  if(!base.visible)return
  const tempo=5.38*time+index*1.4
  const phase=tempo*.25,spin=phase+.48*sin(phase*2),turn=table?.19*sin(phase*2):spin
  pair.forEach(({p,body,pose,patch},j)=>{
   const k=j?1:-1,t=tempo+j*PI,stride=sin(t),reach=.5+.5*cos(2*phase),mid=table?1.87:1.55+.32*reach
   p.position.set(k*mid*sin(turn),0,k*mid*cos(turn))
   p.rotation.y=table?-1.26+.34*k+.33*sin(phase):turn+(k===1?PI:0)+.33*stride
   body.position.y=.29*Math.max(0,cos(t))**2
   body.rotation.z=.041*stride
   patch.material.opacity=.36-.15*body.position.y
   pose('Torso',.105*cos(t),.24*stride,-.15*stride)
   pose('Head',-.084+.091*cos(t),-.24*stride,.093*stride)
   for(let h of sides){
    const side=h>0?'L':'R',step=h*stride
    pose('Thigh'+side,-.58*Math.max(0,step)+.17*Math.min(0,step),.12*h,.111*h)
    pose('Shin'+side,.62*Math.max(0,-h*cos(t))+.089)
    pose('UpperArm'+side,-.45-.65*reach+.33*step,.08*h,-h*(1.04+.63*reach+.31*cos(t)))
    pose('Forearm'+side,-.52+.28*step,0,-.29*h)
   }
  })
 })
 return pair
}
function farewell(c){
 const {person,site,set,anim,lamp,rand,root}=c
 const stage=.923,x=-10.91
 const platform=set(stage,x)
 platform.rotation.y+=.48
 for(let i=0;i<3;i++)cone(platform,i===1?gold:timber,0,.32+i*.55,0,3.13-i*.19,3.12-i*.19,.57,18)
 for(let k of sides){
  const post=group(platform,k*3.73,0,-3.12)
  cone(post,timber,0,3.15,0,.17,.15,7.33)
  lamp(post,0,6.95,0,.44)
  for(let j=0;j<4;j++)ball(post,j%2?0xbc2312:gold,.54*cos(j*2.8),1.5+j*1.35,0,.24,.24,.24)
 }
 const h=person('host',stage,x,'idle',6.42,1.75,.55),host=h.body
 const handR=h.joint('HandR'),handL=h.joint('HandL')
 const token=ring(root,glow(0xffbe28,5),0,0,0,.383,.077)
 const flash=halo(root,0xffde75,0,0,0,4,.9)
 const light=new T.PointLight(0xffbd62,104,22,1.58)
 platform.add(light);light.position.set(1,8,9.2)
 const sparks=new T.InstancedMesh(new T.OctahedronGeometry(1),glow(0xffda60,3.7),148)
 sparks.frustumCulled=false;root.add(sparks)
 const tmp=new T.Object3D(),pos=new T.Vector3(),target=new T.Vector3()
 const patch=footShadow(c,h,6.15)
 const clap=person('young-traveller',.927,-16.2,'wave',2.83)
 const guests=[]
 for(let i=0;i<12;i++){
  const offset=-(14+(i%3)*2.34),j=i<6?-1:1
  const r=person(friends[(i+1)%4],stage+j*(.0137+.006*(i%6)),offset,'dance',2.38+(i%3)*.22)
  guests.push(r)
 }
 for(const k of [-1,1]){
  const pot=group(platform,3.49*k,0,1.02)
  cone(pot,timber,0,.57,0,.49,.72,1.29)
  for(let i=0;i<11;i++){
   const a=2.41*i
   ball(pot,0x63812c,.67*sin(a),1.21+.06*i,.69*cos(a),.46,.42,.44)
   ball(pot,[0xffb34f,0xfeda72,0xba3537][i%3],.78*sin(a),1.48+.066*i,.81*cos(a),.24,.19,.24)
  }
 }
 anim.push((u,t,dt,cam)=>{
  const salute=ease(.819,.845,u)*(1-ease(.866,.886,u)),lift=ease(.857,.885,u),on=ease(.886,.905,u)
  const vanish=.906,after=ease(vanish,.927,u)
  host.visible=patch.visible=u<vanish
  const stageLit=u>.75&&u<.979
  if(stageLit)for(const [i,r] of guests.entries()){
   r.body.rotation.y=i<6?2.63:1.07
   r.act=u<.852?'dance':u<vanish?'idle':'raise'
   r.pose('Head',-.32,.26*sin(t+i))
   if(u>vanish)r.pose('Torso',-.23*after,.2*sin(t+i))
  }
  const toEye=h.p.worldToLocal(cam.position.clone())
  const glance=Math.atan2(toEye.x,toEye.z)-.55
  h.pose('Head',-.097*salute+.09*on,Math.max(-.62,Math.min(.62,glance))-.14*sin(5*t)*salute)
  h.pose('Torso',.071*cos(4*t)*salute+.12*on,.12*sin(t*3))
  h.pose('UpperArmR',-.25-.95*lift,-.33*on,.41+salute*(1.7+.4*sin(t*8))-.25*lift-.44*on)
  h.pose('ForearmR',-.41-.58*lift+.36*on,-.27*on,.43*salute-.53*on)
  h.pose('UpperArmL',-.21-.73*lift,.39*on,-.47-salute*.79+.21*lift+.44*on)
  h.pose('ForearmL',-.56-.25*on,.28*on,.47*on)
  token.visible=u>.861&&u<vanish
  sparks.visible=u>=vanish&&u<.927
  flash.visible=token.visible||sparks.visible
  if(stageLit){
   h.p.updateMatrixWorld(true)
   handR.getWorldPosition(pos);handL.getWorldPosition(target)
   token.position.copy(pos).lerp(target,on).addScaledVector(cam.getWorldDirection(V()),-.49);token.quaternion.copy(cam.quaternion)
   token.scale.setScalar((1.35-.53*on)*(1+.11*sin(t*8)))
   flash.position.copy(token.position)
   flash.scale.setScalar(2.64+.48*sin(t*9));flash.material.opacity=.52
   if(sparks.visible){
    flash.position.copy(h.p.position);flash.position.y+=3.7
    flash.material.opacity=.92*(1-ease(0,.41,after))
    flash.scale.setScalar(10+11*after)
    for(let j=0;j<sparks.count;j++){
     const a=2.4*j,r=Math.sqrt(after)*(.7+(j%17)*.24)
     tmp.position.copy(flash.position).add(V(cos(a)*r,.34*(j%21-10)+after*1.96,sin(a)*r))
     tmp.scale.setScalar((1-after)*(.061+.023*(j%6)));tmp.updateMatrix();sparks.setMatrixAt(j,tmp.matrix)
    }
    sparks.instanceMatrix.needsUpdate=true
   }
  }
  light.intensity=stageLit?47+138*windowed(u,.903,.907,.007):0
  clap.act=u>.89?'raise':'wave'
 })
}
export function birthday(c){
 const {g,set,root,person,modelsClone,stat,rand,anim,maps}=c
 const plot=setting(c)
 // Silhouette the party oak like a great parasol over the lawn.
 const tree=group(plot,-6,.28,62.63),trunk=group(tree)
 const wood=solid(0x755033,{map:maps.wood,normalMap:maps.wn})
 cone(trunk,wood,0,3.75,0,1.51,.79,8.5,14)
 for(let j=0;j<10;j++){
  const a=j*2.4,dir=(r,h)=>[sin(a)*r,h,cos(a)*r]
  rod(trunk,wood,dir(.13,1.18),dir(3.26,-.61),.48)
  rod(trunk,wood,dir(.29,4.25+j%2),dir(3.74,7.87),.48)
  rod(trunk,wood,dir(3.71,7.84),dir(6.83,8.94+.65*sin(j)),.265)
  rod(trunk,wood,dir(3.72,7.87),dir(4.45,10.68),.23)
 }
 bake(trunk)
 for(let i=0;i<5;i++)oak(tree,3.52*sin(i*2.4),5.71,2.18*cos(i*2.4),.62+.064*sin(i*3),i%3)
 oak(tree,0,3.25,0,.89,2)
 const lights=[]
 for(let i=0;i<10;i++){
  const a=TAU*i/10,rr=i%2?6.84:6.18
  swag(trunk,V(0,7.3,0),V(rr*cos(a),6.42+.57*sin(i),rr*sin(a)),1.05,14,lights)
 }
 bake(trunk);lanterns(c,tree,lights)
 const key=new T.PointLight(0xffb44f,415,43,1.7)
 tree.add(key);key.position.set(-1.4,5,-1)
 // Hold the first two hobbits beside the gate, then put the company on the green.
 const pair=[person('bearer',.184,-10.2,'wave',2.96),person('friend',.19,-10.2,'wave',2.77)]
 anim.push((u,t)=>{pair[0].pose('Head',.07,.49*sin(t*2));pair[1].pose('ForearmR',-.81,0,.42*cos(6*t))})
 const wizard=person('wizard',.676,10,'idle',4.26)
 const flare=halo(wizard.grip,0xffa020,0,0,0,1.02)
 const torch=group(wizard.grip)
 rod(torch,0x633c1c,[0,-.08,0],[0,.62,.18],.025)
 ball(torch,glow(0xffa000,4),0,.66,.18,.074,.081,.074)
 anim.push((u,t)=>{
  const raise=ease(.596,.634,u)
  wizard.pose('Head',-.42*raise,.21*sin(t*2))
  wizard.pose('Torso',.19-.27*raise,-.22*raise)
  wizard.pose('UpperArmR',-.49-1.92*raise,0,.44+.21*sin(t*4))
  wizard.pose('ForearmR',-.51+.12*cos(t*4));wizard.pose('UpperArmL',-.4,0,-.81)
  flare.material.opacity=raise*.8
 })
 const festoon=group(root),globes=[]
 for(let n=0;n<5;n++){
  const u=[.639,.682,.841,.866,.963][n],p=set(u)
  const high=n===2||n===1?15.6:11.5
  for(let k of sides)cone(p,timber,k*12,high*.5,0,.149,.12,high+.71,8)
  const point=k=>V(k*12,high,0).applyAxisAngle(V(0,1,0),p.rotation.y).add(p.position)
  swag(festoon,point(-1),point(1),1.54,22,globes)
 }
 bake(festoon);lanterns(c,root,globes)
 for(const [u,k] of [[.645,-1],[.68,1],[.724,1],[.766,1],[.814,-1],[.848,1],[.876,1],[.955,-1]]){
  const tent=set(u,k*23,-.22);tent.rotation.y-=k*1.28
  modelsClone('pavilion',tent,1.71+.27*sin(u*40))
  modelsClone('banquet',set(u,k*15.85),1.82)
 }
 for(const [i,u] of [.646,.698,.732,.77,.795,.831,.853,.87,.892,.91,.936,.96].entries()){
  const k=i%2===0?1:-1
  if(k===-1&&u>.85)continue
  reel(c,u,k*10.74,2.52+.3*cos(i),i,.02)
 }
 for(let i=0;i<34;i++){
  const u=.65+.299*rand(),k=i%2?1:-1
  if(k<0&&u>.83||k>0&&u<.69)continue
  person(friends[i%4],u,k*rand(13.43,18.85),i%3?'dance':'wave',rand(2.01,2.52))
 }
 farewell(c)
 // A second row of lanterns links each supper tent along the verge.
 const strands=group(root),lamps=[]
 for(const k of [-1,1]){
  let prev=null
  for(const u of [.633,.665,.695,.729,.761,.798,.827,.857,.887,.923,.957]){
   const a=at(g,u,k*(k<0&&u>.856?20:14.4),7.56+1.01*cos(63*u))
   const next=V(a.x,a.y,a.z)
   if(k>0||u<.69||u>.794){
    rod(strands,timber,[a.x,a.y-10,a.z],next.toArray(),.135)
    if(prev)swag(strands,prev,next,1.39,12,lamps)
    prev=next
   }else prev=null
  }
 }
 bake(strands);lanterns(c,root,lamps)
 const pyros=group(root);pyros.scale.setScalar(2)
 const course=(u,x=0)=>{const f=at(g,u,x*2);return {p:V(f.x,f.y,f.z).multiplyScalar(.5),d:V(-sin(f.yaw),0,-cos(f.yaw))}}
 const show=new FireworkShow(pyros,course,course(.702,6).p,{partyStart:.622,partyEnd:.979,wizardAt:.676,secondWizard:.96,dragonAt:.668,routeLength:g.len/2})
 anim.push((u,t,dt,cam)=>{
  if(dt<=0||u<.487)return
  show.program.dragonAt=document.body.dataset.state==='home'?2:.668
  show.camera=cam
  show.update(dt,u)
 })
}
export function bree(c){
 const {g,root,person,anim,site,set,horse,lamp,writing}=c
 setting(c)
 const inn=(INN-g.plot.start)/g.len
 const sign=set(.045)
 for(let k of sides)cone(sign,bark,9.1*k,4.1,0,.26,.227,9.1)
 writing(sign,'BREE',8.43,7.1)
 const floor=inn+32/g.len,p=set(floor,10.37)
 box(p,timber,0,1.24,0,4.22,.34,13.82)
 for(let z of [-5.58,-1.55,1.55,5.58]){
  for(let x of [-1.71,1.71])box(p,bark,x,.62,z,.24,1.25,.23)
  for(let k of [-1,1]){cone(p,gold,1.8,1.64,z+.45*k,.142,.19,.43);ball(p,linen,1.8,1.89,z+.45*k,.19,.072,.19)}
 }
 reel(c,floor-.0099,10.05,3.12,0,1.43,true);reel(c,floor+.012,10.05,3.08,2,1.43,true)
 const warden=person('lantern-keeper',floor+.013,-10.53,'sit',3.28,1.16,.85)
 const cloak=group(warden.joint('Torso'),0,-.13,-.08)
 cone(cloak,0x203334,0,-.08,-.06,.46,.31,.67).scale.z=.57
 ball(warden.joint('Head'),0x273338,0,.168,-.061,.21,.25,.2)
 const cup=group(warden.grip)
 cone(cup,0x965531,0,.052,0,.068,.082,.15)
 ring(cup,0xd6a85a,.071,.046,0,.048,.012)
 box(set(floor+.013,-10.53),bark,0,.77,0,3,1.55,3)
 anim.push((u,t)=>{
  warden.pose('Head',.04,.34*sin(2*t)+ease(inn,floor,u)*.67)
  warden.pose('UpperArmR',-.68,0,.24);warden.pose('ForearmR',-.96-.21*sin(2*t))
 })
 for(const k of sides){
  for(let i=0;i<3;i++)person(friends[(i+1)%4],floor+(i-1)*.032,k*12.7,'wave',2.42)
  const warm=new T.PointLight(0xffbd6a,82,19,1.58)
  root.add(warm);warm.position.copy(site(floor,5.5*k,8.55).position)
 }
 horse(.964,11.44,2.03,'bare')
}
