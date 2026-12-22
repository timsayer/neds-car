import * as T from 'three'
import {group,rod,ball,cone,box,bake,ring,halo,glow,solid} from './kit.js'
import {lock} from './sculpt.js'
import {ease,at,windowed,PI,TAU} from './route.js'
import {trail} from './journey.js'
const {sin,cos}=Math
// One rig between sightings. The underside of the next turn forms a
// natural ceiling, with enough room for the spider to recoil overhead.
function hunter(p){
 const chitin=0x291e24,mark=0x66443a,skin=0x483338,body=group(p),legs=[]
 ball(body,chitin,0,3.5,-2.37,2.62,2.38,3.25,17)
 ball(body,skin,0,3.05,1.13,1.96,1.48,2.27,15)
 for(let k of [-1,1]){
  for(let j=0;j<4;j++){
   const a=group(p,k*1.21,3.27,2.24-j*1.22)
   const b=group(a,k*3.41,2.78,0)
   lock(a,skin,[[0,0,0,.524],[1.44*k,1.52,0,.387],[3.41*k,2.78,0,.264]],8)
   ball(a,chitin,k*3.41,2.78,0,.395,.371,.34)
   a.remove(b);bake(a);a.add(b)
   lock(b,chitin,[[0,0,0,.29],[k*1.25,-3.24,0,.283],[k*1.95,-5.23,0,.149],[k*1.87,-6.07,0,.025]],9)
   for(let i=0;i<7;i++){
    const y=-.67*i
    cone(b,mark,k*(.22-y*.37),y,0,.051,.132,.55,5).rotation.z=k*.82
   }
   bake(b)
   legs.push(t=>{
    const f=t*4.31+PI*j+k*.9
    a.rotation.y=k*((j-1.5)*.523+.109*sin(f))
    a.rotation.z=.18*k*Math.max(0,cos(f))
    b.rotation.z=k*.13*Math.max(0,cos(f))
   })
   const x=k*(.31+.351*j),y=3.37+.67*sin(j*1.22),z=3.37-.187*j
   ball(body,0x150e16,x,y,z,.32,.31,.36,11)
   ball(body,glow(j===0?0xffb451:0xcf4326,1.37),x,y,z+.28,.118,.147,.097,9)
   lock(body,mark,[[.05*k,5.77,-1.81-j*.53,.052],[1.47*k,5.17-j*.16,-2.22-j*.58,.131],[2.32*k,4.31-j*.34,-2.47-j*.617,.02]])
  }
  lock(body,0x251722,[[.67*k,2.79,3,.443],[.947*k,2.17,3.78,.416],[.8*k,1.49,4,.265]])
  lock(body,0xb0906d,[[.8*k,1.52,4,.237],[.434*k,1.03,4.26,.137],[.127*k,1.19,4.24,.022]])
  lock(body,skin,[[1.56*k,3,1.51,.31],[2.44*k,2.34,3.11,.218],[1.72*k,1.86,4.41,.104],[1.31*k,2.25,4.76,.008]])
 }
 bake(body)
 return (t,rise)=>{body.position.y=.152*sin(t*4)+rise*.71;body.rotation.x=-.35*rise;for(let step of legs)step(t)}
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
 const spider=site(.27,0),step=hunter(spider)
 const rim=new T.PointLight(0xaaa7ff,380,22,1.54),fill=new T.PointLight(0xff9356,240,20,1.51)
 spider.add(rim,fill);rim.position.set(-4,7,6);fill.position.set(5,5,4)
 const sam=person('friend',.798,-8.27,'raise',3.11,0,1.83),frodo=person('bearer',.819,-8.69,'kneel',2.93,0,1.24)
 const ledge=set(.809,-9.12)
 box(ledge,rock,0,-1.67,0,3.75,3.42,13)
 ball(sam.grip,glow(0xe4ffff,7),0,0,0,.084,.146,.096)
 const pulse=halo(sam.grip,0x9beefa,0,0,0,4.1)
 cone(sam.joint('HandL'),0xe6fbff,0,.517,.02,.074,0,1.12)
 anim.push((v,t)=>{
  const first=v<.36,last=v>.677,withdraw=ease(.55,.582,v),flash=ease(.739,.784,v)
  spider.visible=first?v>.071&&v<.307:last?v<.839:v>.46&&v<.648
  const u=first?.26:last?.813:.602
  const x=first?6.29-3.7*ease(.101,.205,v):last?2.24:0
  const h=first?1.42+8.1*ease(.194,.241,v):last?.31+8.67*flash:10.3*(1-ease(.461,.492,v)+withdraw)
  const f=at(g,u,x,h)
  spider.position.set(f.x,f.y,f.z);spider.rotation.set(0,f.yaw-(first?.73:last?.54:.16),first?-.23:0)
  spider.scale.setScalar(first?.86:1)
  step(t,first?.31:last?flash:withdraw)
  sam.p.visible=frodo.p.visible=v>.661&&v<.881
  pulse.material.opacity=flash*.94
  sam.pose('UpperArmR',-2.22*flash);sam.pose('UpperArmL',-1.48*flash)
 })
 c.arch(.941,0x474251,13,false)
}
