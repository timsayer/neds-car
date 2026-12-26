import * as T from 'three'
import {ball,halo,glow,bake} from './kit.js'
import {at,PI,TAU,ease,windowed} from './route.js'
const {sin,cos}=Math
// Streaks of fire pass above the bridge. Each arc terminates outside the
// carriageway in a timed burst on the crumbling bank.
export function assault(c){
 const {site,anim,g}=c
 for(let i=0;i<9;i++){
  const k=i%2?-1:1,u=.24+i*.07,p=site(u,0)
  const a=at(g,u,30*k,10.41),b=at(g,u-.043,-17*k,1.6)
  ball(p,glow(0xffdf80,3),0,0,0,.545,.525,.525)
  for(let j=1;j<=7;j++)ball(p,glow(j<3?0xffc04f:0xff420b,1.73),0,0,-.52*j,.56-j*.066,.56-j*.066,.44)
  bake(p)
  const smoke=halo(site(u-.043,-17*k,2),0xff9c37,0,0,0,9,0)
  anim.push(v=>{
   const f=ease(u-.217,u-.065,v)
   p.visible=f>0&&f<1
   p.position.set(a.x+(b.x-a.x)*f,a.y+(b.y-a.y)*f+11.4*sin(f*PI),a.z+(b.z-a.z)*f)
   p.lookAt(p.position.x+b.x-a.x,p.position.y+b.y-a.y+35.81*cos(f*PI),p.position.z+b.z-a.z)
   smoke.material.opacity=windowed(v,u-.071,u-.059,.017)
  })
 }
}
export function ascent(c){
 const {site,person,anim}=c
 const wall=site(.642,-12.15,-.1),mount=c.models.t04?person('guide',.642,0,'crouch',3,0,0,wall).body:c.models.river.clone(true)
 mount.rotation.y=PI+.897;if(!c.models.t04){mount.scale.setScalar(7.97);wall.add(mount)}else anim.push(v=>{mount.position.y=5.4*ease(.418,.65,v)})
 const key=new T.PointLight(0xaceedf,106,14,1.31);site(.621,-7.83,7.4).add(key)
 for(let j=0;j<2;j++){
  const x=-9.26-.25*j,s=.621-j*.017
  const h=person(j?'friend':'bearer',s,x,'idle',2.88,.1,-1.92)
  anim.push(u=>{
   const f=at(c.g,s+ease(.589,.775,u)*.157,x,.07)
   h.p.position.set(f.x,f.y,f.z)
   h.body.rotation.y=-2.51-.631*ease(.574,.66,u)
   h.pose('Head',-.636*windowed(u,.464,.608,.04),.31)
   h.act=u<.591?'idle':'run'
  })
 }
}
