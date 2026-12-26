import {performer} from './cast-library.js'
import {stride} from './stride.js'
import * as T from 'three'
import {at,mix,ease,windowed,PI,TAU} from './route.js'
import {plantFeet} from './feet.js'
import {group,box,ball,rod,cone,ring,glow,halo,model,solid,bake,merge} from './kit.js'
import {river} from './water.js'
const {cos,sin}=Math
export function pass(c){
 const {set,site,anim,rand,motes,g,person}=c
 const ice=solid(0xb2d9f3,{flatShading:true}),rock=solid(0x566681,{flatShading:true}),snow=0xe6f3f9
 for(let i=0;i<46;i++)for(let k of [-1,1]){
  const u=(i+.5)/46,p=set(u,k*11,-1.7)
  ball(p,i%5?snow:ice,k*rand(.5,2),rand(.1,1.2),0,rand(2,3.7),rand(1,3.1),6,8)
  if(i%2&&k===(u>.49?-1:1)){
   const h=rand(15,45)
   const crag=group(p,k*12,-9,0)
   crag.rotation.z=k*rand(-.08,.15)
   cone(crag,rock,0,h*.44,0,11.3,6,h,7)
   cone(crag,snow,0,h*.94,0,7.6,1.6,8,7)
   for(let j=0;j<6;j++)cone(crag,ice,-k*(5+cos(j*.6)),h*.83,j*1.4-4,.07,.93,rand(4,10),6)
  }
  if(i%3===0){
   const mark=set(u,k*7.89)
   rod(mark,0x493431,[0,0,0],[0,2.26,0],.11)
   for(let y of [1.27,1.82])cone(mark,0xdd532c,0,y,0,.14,.14,.29)
  }
 }
 for(let i=0;i<8;i++)motes(.06+i*.121,0,-2,23,21,25,95+i*13,0xddeeff,.48,'snow')
 // Walk uphill on the levelled ledge, then turn back as the cornice breaks.
 for(const [i,role] of ['friend','keeper','bearer','music','aragorn','wizard','legolas','gimli'].entries()){
  const u=.361+i*.023,fig=person(role,u,-9,'run',i===5?3.52:i===4?3.25:2.61,0,PI)
  anim.push((v,t)=>{
   const run=ease(.09,.39,v),back=ease(.442,.724,v),turn=ease(.39,.444,v)
   const f=at(g,u+.038*run-.047*back,-9-.26*cos(i*5),-.02)
   fig.p.position.set(f.x,f.y,f.z);fig.p.rotation.y=f.yaw
   fig.body.rotation.y=PI*(1-turn)
   if(fig.sample){
    if(v<.09||v>.724)fig.sample('Idle',t)
    else if(v>.39&&v<.442)fig.sample('Walk',turn*.48,true,t)
    else stride(fig,t)
    return
   }
   fig.pose('Torso',.38-.22*turn,0,.066*cos(t*6+i))
   fig.pose('UpperArmL',-1.73,0,-.31)
   plantFeet(fig,.029*Math.abs(sin(t*8+i)))
  })
 }
 const cloud=site(.642,0,0),blocks=[]
 const ledge=set(.642,29,0)
 cone(ledge,rock,0,7,0,14,11,53,9)
 ball(ledge,snow,0,33,0,12,4.6,14,10)
 const shard=new T.DodecahedronGeometry(1)
 for(let i=0;i<42;i++){
  const r=rand(.91,3.87),z=rand(-10,9)
  const b=model(cloud,shard,i%3?ice:rock)
  b.scale.set(r*1.15,r*.61,r*1.22);b.rotation.y=i*2.68
  blocks.push([b,r,z,rand(.414,.51)])
 }
 const powder=group(cloud),mist=new T.MeshBasicMaterial({color:0xe6f2fb,transparent:true,opacity:.12,depthWrite:false})
 for(let j=0;j<27;j++)ball(powder,mist,rand(-2,3),rand(-2,4),rand(-12,12),rand(3,6),rand(3,5),rand(4,6),7)
 bake(powder)
 anim.push((v,t)=>{
  const slide=ease(.424,.608,v)
  powder.position.set(21-8*slide,22*(1-slide)+2,0)
  powder.scale.setScalar(.24+slide)
  mist.opacity=.155*windowed(v,.487,.612,.071)
  powder.visible=mist.opacity>0
  for(const [b,r,z,on] of blocks){
   const w=ease(on,on+.113,v)
   b.position.set(26-14*w+2*cos(z),33*(1-w*w)+r*.28+2.7*sin(w*PI*1.2),z+3*w)
   b.rotation.z=w*(3+r)
  }
 })
 motes(.644,13,0,6,14,8,125,0xeaffff,.79,'snow')
}

// Each leaf has its own luminous tree, with the lock split across the seam.
function silverDoor(c){
 const {set,site,anim,maps,g}=c
 const u=.559,face=set(u),slate=solid(0x768da8,{map:maps.stone,normalMap:maps.sn})
 const rim=0x566582,light=glow(0xa8f1ff,2.9)
 for(let k of [-1,1]){
  for(let j=0;j<6;j++){
   const h=51+11*sin(j*11+k)
   const mass=cone(face,slate,k*(18+j*8),12,-5,10,6.2,h,7)
   mass.rotation.z=k*(.03-.019*j)
  }
  for(let j=0;j<3;j++)box(face,j===1?slate:rim,k*(10.2+1.39*j),8,-.5,1.51,22,4-j*.4)
  for(let j=0;j<22;j++){
   const a=j*PI/42
   box(face,rim,k*10.1*cos(a),13+10.1*sin(a),.01,2.6,.84,2.71).rotation.z=k*a
   if(j<21)rod(face,light,[k*9.42*cos(a),13+9.42*sin(a),1.47],[k*9.42*cos(a+PI/42),13+9.42*sin(a+PI/42),1.47],.087)
  }
 }
 box(face,slate,0,28,-2.8,31,28,4)
 box(face,rim,0,16.37,1.27,18.04,3.02,2.3)
 const lettering=document.createElement('canvas')
 lettering.width=1024;lettering.height=184
 const ctx=lettering.getContext('2d')
 ctx.textAlign='center';ctx.font='bold 125px Georgia, serif';ctx.shadowColor='#40cfff';ctx.shadowBlur=18;ctx.fillStyle='#e1fbff'
 ctx.fillText('M E L L O N',512,138)
 const map=new T.CanvasTexture(lettering);map.colorSpace=T.SRGBColorSpace
 const word=new T.MeshBasicMaterial({map,transparent:true,toneMapped:false,depthWrite:false})
 model(face,new T.PlaneGeometry(16,2.86),word,0,16.46,2.56,false)
 const lightSource=new T.PointLight(0x5ae8ff,0,26,1.68)
 const doorway=site(u);doorway.add(lightSource);lightSource.position.set(0,8,5)
 const leaves=[]
 for(let k of [-1,1]){
  const p=group(doorway);leaves.push([p,k])
  box(p,slate,0,6.36,.11,9.54,13.6,1.13)
  const marks=group(p)
  function line(x,y,X,Y,r=.06){rod(marks,light,[k*x,y,.76],[k*X,Y,.76],r,6)}
  for(let x of [-4.38,4.38])line(x,.39,x,12.5)
  for(let y of [.4,12.5])line(-4.38,y,4.38,y)
  for(let s of [-1,1]){
   line(0,1,s*1.54,.66,.11);line(s*.14,.91,s*.25,6.7,.094)
   for(let j=0;j<4;j++){
    const y=3.41+1.44*j,x=s*(3.23-.38*j)
    line(0,y,x*.74,y+1.21,.083)
    line(x*.74,y+1.21,x,y+2.38)
    line(x*.74,y+1.21,x*1.13,y+1.4)
    ball(marks,light,k*x,y+2.38,.76,.14,.25,.12)
   }
  }
  line(0,5.12,0,10.21)
  ring(marks,light,0,11,.77,.65,.073)
  for(let j=0;j<8;j++)line(.72*cos(j*PI/4),11+.72*sin(j*PI/4),1.11*cos(j*PI/4),11+1.11*sin(j*PI/4))
  bake(p)
 }
 anim.push((v,t,dt,cam,s,cars)=>{
  // Open for the first arriving car, including an opponent on the inside.
  const leading=Math.max(v,...cars.map(car=>(car.s-g.start)/g.len))
  const open=ease(.351,.506,leading)
  for(const [p,k] of leaves)p.position.x=k*(4.75+10.38*open)
  word.opacity=ease(.218,.318,leading)
  lightSource.intensity=45+295*windowed(leading,.334,.431,.092)
 })
}
export function west(c){
 const {site,anim,person,party,passage,rand}=c
 river(c,.016,.558,69,0x092836,-1.47,42,.15)
 silverDoor(c)
 const moon=site(.541,51,38)
 ball(moon,glow(0xf1f8fe,2),0,0,0,5.2,5.2,5.2,28);halo(moon,0xdcefff,0,0,0,29,.61)
 const reader=person('wizard',.501,-9.54,'idle',3.53,-.21,.75)
 anim.push(v=>{reader.sample('StaffRaise',ease(.19,.53,v),true,v*12)})
 party(.463,-1,3,'idle')
 const creature=site(.432,c.models.t34?21:26,-1.8)
 if(c.models.t34){
  const beast=performer(c.models.t34,creature,3.32)
  beast.body.rotation.y=-1.11
  anim.push((v,t)=>{
   creature.visible=v>.174&&v<.54
   if(v<.296)beast.play(0,ease(.174,.296,v),true)
   else if(v<.338)beast.play(1,t)
   else if(v<.451)beast.play(2,ease(.338,.451,v),true)
   else beast.play(3,ease(.451,.54,v),true)
  })
 }else{
 const head=group(creature)
 ball(head,0x1d504e,0,0,0,5.42,4.74,6.82,16)
 for(const k of [-1,1]){
  ball(head,glow(0xffba45,2),-4.15,1.61,k*1.79,.55,.54,.77)
  ball(head,0x151729,-4.64,1.59,k*1.79,.18,.41,.16)
 }
 bake(head)
 anim.push((v,t)=>{head.position.y=-6.7+7.14*windowed(v,.302,.437,.086)+.25*cos(t*3)})
 }
 for(let j=0;j<6;j++){
  const side=j%2?-1:1,p=site(.326+j*.034,side*(11.8+.68*sin(j*3)),-1.63),arms=[]
  const foam=ring(p,0xb9e5e9,0,.31,0,1,.046,30);foam.rotation.x=-PI/2
  for(let k=0;k<11;k++){
   const r=group(p),size=1.16-k*.099
   cone(r,k%2?0x28605e:0x306966,0,.82,0,size,size-.11,1.94,10)
   for(let n of [-1,1])ball(r,0xdfa779,-size*.84,.76,size*n*.41,size*.28,size*.4,size*.33,7)
   bake(r);arms.push(r)
  }
  anim.push((u,t)=>{
   const cycle=(t*(.37+.072*sin(j*4))+j*.31)%1
   const h=windowed(u,.216+j*.029,.328+j*.027,.091)*windowed(cycle,.22,.69,.21)
   let x=0,y=-1.61
   p.visible=h>.005;foam.scale.setScalar(1+3*h+.31*sin(t*5))
   for(let [i,r] of arms.entries()){
    const a=side*(.158*i-.17+.43*sin(t*4.8+i*.61+j)+.84*ease(.42,.7,cycle))
    r.position.set(x,y,0);r.rotation.z=a;r.scale.y=h
    x-=sin(a)*h*1.61;y+=cos(a)*h*1.61
   }
  })
 }
 passage(.58,1,0x293142,13,false,0x5caef5)
}
