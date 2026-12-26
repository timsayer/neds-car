import {performer} from './cast-library.js'
import * as T from 'three'
import {group,rod,ball,cone,box,bake,ring,halo,glow,solid} from './kit.js'
import {lock} from './sculpt.js'
import {ease,at,windowed,PI,TAU} from './route.js'
import {trail} from './journey.js'
const {sin,cos}=Math
// One rig between sightings. The underside of the next turn forms a
// natural ceiling, with enough room for the spider to recoil overhead.
// The shared hunter has a mobile thorax. Each planted toe constrains its
// ankle, knee and hip so the weight shift travels down the planted legs.
function hunter(p){
 const V=()=>new T.Vector3()
 const shell=solid(0x38232a,{metalness:.21,roughness:.47}),ridge=0x69443b,under=0x1e131f,skin=0x483138
 const body=group(p),rear=group(body,0,.29,-1.48),mask=group(body,0,.08,1.86)
 const legs=[],jaws=[]
 const thorax=group(body)
 ball(thorax,shell,0,.04,.48,2.03,1.49,2.58,27)
 ball(thorax,under,0,-.51,.61,1.9,1.13,2.17,21)
 ball(rear,shell,0,.28,-1.21,2.57,2.28,3.58,34)
 ball(mask,skin,0,0,.54,1.61,1.32,1.66,25)
 for(let k of [-1,1]){
  for(let j=0;j<7;j++){
   const z=-3.99+j*.77,q=Math.sqrt(Math.max(.01,1-((z+1.21)/3.58)**2))
   lock(rear,j%2?ridge:0x57332e,[[0,.28+q*2.27,z,.035],[1.43*k*q,.26+1.93*q,z+.39,.138],[2.32*k*q,.33+q*.99,z,.091],[2.48*k*q,.26,z-.16,.014]],8)
   lock(rear,under,[[1.74*k*q,.32+q*1.56,z,.17],[2.44*k*q,.45+q*1.62,z-.54,.001]])
  }
  for(let j=0;j<4;j++){
   const z=1.61-j*1.11
   ball(thorax,ridge,k*1.48,.16,z,.57,.55,.57,13)
   const x=k*(.325+.344*j),y=.19+.57*sin(j*1.11),d=2.13-.097*j-.028*j*j,r=j===0?.37:.248
   ball(mask,under,x,y,d,r*1.21,r*1.23,r,15)
   ball(mask,glow(j?0xc33c13:0xfa7b27,1.23),x,y,d+r*.62,r*.67,r*.73,r*.62,15)
   ball(mask,0x140f13,x,y,d+r*1.16,r*.21,r*.53,r*.13)
   ball(mask,glow(0xffebbd,2),x-.042,y+.087,d+r*1.24,.042,.042,.038)
   // Model each section along +Y. Reuse its geometry for every pose.
   const links=[]
   for(let i=0;i<3;i++){
    const link=group(p),w=[.49,.342,.187][i]
    lock(link,shell,[[0,-.04,0,.63*w],[0,.06,0,w],[0,.28,0,.89*w],[0,.72,0,.67*w],[0,.93,0,.58*w],[0,1,0,i===2?.006:w*.68]],13)
    ball(link,skin,0,.018,0,w*1.05,.094,w*1.05,12)
    for(let m=0;m<10;m++){
     const y=.16+.074*m,a=2.4*m+j
     const r=w*(.87-.33*y)
     lock(link,m%2?under:ridge,[[cos(a)*r,y,sin(a)*r,.048],[cos(a)*(r+.24),y+.074,sin(a)*(r+.24),.002]],5)
    }
    bake(link);links.push(link)
   }
   const axis=new T.Vector3(0,1,0),hip=V(),knee=V(),toe=V(),ankle=V(),dir=V(),normal=V()
   const stretch=(mesh,a,b)=>{
    dir.subVectors(b,a);mesh.position.copy(a);mesh.scale.y=dir.length()
    mesh.quaternion.setFromUnitVectors(axis,dir.normalize())
   }
   legs.push((t,attack,rise)=>{
    const phase=t*4.04+PI*(j+(k+1)*.5),step=Math.max(0,cos(phase)),reach=j===0?attack:0
    hip.set(k*1.46,.14,z).applyQuaternion(body.quaternion).add(body.position)
    toe.set(k*([4.66,6.93,7.31,5.64][j]+.32*sin(phase)-1.53*reach),
     .04+step*1.09+reach*2.14+rise*(j<2?2.67:.48),
     [6.26,2.21,-2.73,-6.45][j]+.77*sin(phase)*step+1.29*reach)
    ankle.copy(toe);ankle.y+=1.58;ankle.z-=[.64,.19,-.31,-.63][j]
    ankle.x+=k*(.46+reach*.41)
    dir.subVectors(ankle,hip);const length=dir.length();dir.normalize()
    // Law of cosines, in the plane of the limb and the upward pole.
    const femur=4.24,tibia=5.18,along=(length*length+femur*femur-tibia*tibia)/(2*length)
    normal.copy(axis).addScaledVector(dir,-dir.y).normalize()
    knee.copy(hip).addScaledVector(dir,along).addScaledVector(normal,Math.sqrt(Math.max(.01,femur*femur-along*along)))
    stretch(links[0],hip,knee);stretch(links[1],knee,ankle);stretch(links[2],ankle,toe)
   })
  }
  const claw=group(mask,k*.69,-.38,1.67),palp=group(body,k*1.39,-.45,1.92)
  lock(claw,shell,[[0,0,0,.53],[k*.22,-.41,.49,.461],[k*.14,-1.06,.76,.33]],13)
  lock(claw,0xc7a67c,[[k*.14,-1.06,.76,.312],[k*.03,-1.52,1.03,.19],[-k*.29,-1.81,1.06,.106],[-k*.67,-1.86,.96,.005]],11)
  lock(palp,skin,[[0,0,0,.398],[k*1.17,-.76,1.13,.278],[k*.84,-1.44,2.34,.17],[k*.18,-1.28,3.14,.092],[k*.06,-.94,3.28,.003]],12)
  bake(claw);bake(palp);jaws.push({k,claw,palp})
  for(let i=0;i<15;i++){
   const a=i*.34
   lock(thorax,under,[[k*1.68,.8*cos(a),1.79*sin(a),.092],[k*2.25,1.3*cos(a),1.87*sin(a)-.64,.004]])
  }
 }
 bake(thorax);bake(rear)
 const shellParts=mask.children.filter(m=>m.isMesh),fixed=group(mask);fixed.add(...shellParts);bake(fixed)
 return (t,rise,attack,load)=>{
  body.position.set(.16*sin(t*3),3.25+.129*sin(t*4)+.83*rise-.89*load-.57*attack,2.42*attack-.92*load-.86*rise)
  body.rotation.set(-.27*rise+.136*attack,.081*sin(t*2.7),.044*sin(t*4.4))
  rear.rotation.x=.14*sin(t*3.7)+.45*load-.32*attack
  mask.rotation.set(-.23*attack+.097*cos(t*5),.118*sin(t*3),.11*sin(t*4))
  for(const {k,claw,palp} of jaws){
   claw.rotation.z=k*(.16+.13*cos(t*9)+.57*load-.22*attack)
   palp.rotation.x=-.42*attack-.42*rise+.21*sin(t*5+k)
   palp.rotation.y=k*(.39*load-.23*attack)
  }
  for(const move of legs)move(t,attack,rise)
 }
}
export function lair(c){
 const {g,site,set,anim,person}=c,rock=solid(0x504352,{map:c.maps.stone})
 trail(c,.216,-10.8)
 c.arch(.099,0x564656,12,false)
 for(let i=0;i<46;i++){
  const u=.08+i*.018,p=set(u)
  box(p,rock,0,12.42,0,25,1.97,11.45)
  for(let k of [-1,1]){
   const x=k*(13.43+.51*sin(i*7))
   ball(p,rock,x,4.31,0,3.13,9.14,7.91,8)
   cone(p,rock,k*9.34,11.57,1,.062,1.73,6.21+1.13*cos(i),6)
   if(i%4===0){
    const web=group(p,k*9.38,5.7,0)
    for(let j=0;j<8;j++)rod(web,0xa49fb1,[0,0,0],[0,5.32*sin(j*PI/4),6*cos(j*PI/4)],.033)
    for(let j=1;j<5;j++)ring(web,0x8b8493,0,0,0,1.17*j,.036,8).rotation.y=PI/2
   }
  }
  if(i%3===0){
   rod(p,0xdad6c5,[-10,8,0],[10,13,0],.043)
   const x=i%2?8.38:-8.38
   rod(p,0xbfb7c0,[x,13,0],[x,6.38,0],.076)
   ball(p,0x91899a,x,6.11,0,.792,1.42,.754)
   c.lamp(p,-x,2,0,.13,0xa69abc)
  }
 }
 const spider=site(.27,0),rig=c.models.t21&&performer(c.models.t21,spider,.7),step=!rig&&hunter(spider)
 const rim=new T.PointLight(0xaaa7ff,380,22,1.54),fill=new T.PointLight(0xff9356,240,20,1.51)
 spider.add(rim,fill);rim.position.set(-4,7,6);fill.position.set(5,5,4)
 const sam=person('friend',.798,-8.27,'raise',3.11,0,1.83),frodo=person('bearer',.819,-8.69,'kneel',2.93,0,1.24)
 const ledge=set(.809,-9.12)
 box(ledge,rock,0,-1.67,0,3.75,3.42,13)
 ball(sam.grip,glow(0xe4ffff,7),0,0,0,.084,.146,.096)
 const pulse=halo(sam.grip,0x9beefa,0,0,0,4.1)
 cone(sam.joint('HandL'),0xe6fbff,0,.517,.02,.074,0,1.12)
 anim.push((v,t)=>{
  const first=v<.36,last=v>.677,withdraw=ease(.55,.582,v),flash=ease(.741,.775,v)
  spider.visible=first?v>.071&&v<.307:last?v<.839:v>.46&&v<.648
  const u=first?.26:last?.811:.602
  const load=last?windowed(v,.705,.718,.017):windowed(v,.494,.511,.014)
  const strike=last?windowed(v,.736,.743,.016):first?windowed(v,.181,.193,.016):windowed(v,.529,.541,.015)
  const x=first?6.29-3.7*ease(.101,.205,v):last?1.94-1.58*strike+1.29*flash:0
  const h=first?1.42+8.1*ease(.194,.241,v):last?.31+8.67*flash:10.3*(1-ease(.461,.492,v)+withdraw)
  const f=at(g,u,x,h)
  spider.position.set(f.x,f.y,f.z);spider.rotation.set(0,f.yaw-(first?.73:last?.79+.46*ease(.688,.731,v)-.79*flash:.16),first?-.23:0)
  spider.scale.setScalar(first?.86:last?1.06:1)
  if(spider.visible&&rig){
   const centre=first?.186:last?.739:.535
   if(Math.abs(v-centre)<.034)rig.play(3,ease(centre-.034,centre+.034,v),true)
   else if(v>centre)rig.play(last?4:5,ease(centre+.034,centre+.096,v),true)
   else rig.play(first?1:2,t)
  }else if(spider.visible)step(t,first?.31:last?flash:withdraw,strike,load)
  sam.pose('Torso',-.51*strike+.18*flash,0,-.18*strike)
  frodo.pose('Torso',.52*strike,.31*strike)
  frodo.pose('UpperArmL',-1.37*strike)
  frodo.pose('UpperArmR',-1.64*strike)
  sam.p.visible=frodo.p.visible=v>.661&&v<.881
  pulse.material.opacity=1.21*windowed(v,.746,.775,.014)
  sam.pose('UpperArmR',-2.22*flash);sam.pose('UpperArmL',-1.48*flash)
 })
 c.arch(.941,0x474251,13,false)
}
