import * as T from 'three'
import {group,rod,ring,ball,box,cone,halo,glow,bake} from './kit.js'
import {at,PI,TAU,ease,windowed} from './route.js'
import {armour} from './workshop.js'
import {form} from './sculpt.js'
const {sin,cos}=Math
// The ring moves from the gauntlet to the broken blade, then arcs back
// towards the road. This is the same gold outline as the token at the fire.
export function memory(c){
 const {site,set,anim,models}=c
 if(!models.darklord)return
 const rock=set(.28,-14.76)
 cone(rock,0x413237,0,-3,0,7.34,6.18,6.23,11)
 const vision=site(.28,-14.8,.154),body=group(vision)
 body.rotation.y=.62;body.scale.setScalar(1.18)
 const j=armour(c,body)
 const blade=group(vision,3.39,.31,3.48)
 rod(blade,0x392b28,[0,-.87,0],[0,.84,0],.134)
 ball(blade,0xdec788,0,-.819,0,.211,.21,.225)
 for(const k of [-1,1])rod(blade,0xfdd282,[0,.64,0],[k*1.08,.44,0],.132)
 form(blade,0xcce6ee,[[.697,.313,.144],[2.171,.224,.123],[2.543,.161,.112,.02,.039],[2.89,.016,.024,0,-.114]],4)
 bake(blade)
 const band=group(vision),sun=glow(0xffc634,3.1)
 ring(band,sun,0,0,0,.62,.118)
 const glint=halo(band,0xffbf17,0,0,0,3.21,.63)
 const shock=ring(vision,glow(0xffc668,2),0,.49,0,1,.028,32)
 shock.rotation.x=PI/2
 const flash=halo(vision,0xffe296,2.91,5.81,3.22,15,0)
 const fire=new T.PointLight(0xffb658,98,15,1.36);vision.add(fire);fire.position.set(6.1,6.1,6.82)
 for(let i=0;i<4;i++){
  const p=set(.17+.052*i,-22)
  cone(p,0x252530,0,3.46,0,3,1.66,11+sin(6*i)*2.1,6)
  c.flames(p,0,8.3,0,1.17)
 }
 anim.push((u,t)=>{
  const swing=ease(.177,.223,u),breaks=ease(.215,.263,u),fade=ease(.262,.298,u)
  vision.visible=u<.301
  j.Mace.rotation.x=-.623*ease(.048,.142,u)+.944*breaks
  j.Neck.rotation.x=.27-.53*breaks
  j.Core.rotation.x=-.34*breaks
  body.position.y=-10*ease(.245,.297,u)
  band.rotation.set(.31+breaks*TAU,.41+.41*sin(t*3),t*.7)
  band.position.set(2.2+2.16*breaks,6.41+2.361*sin(PI*breaks)-3.46*breaks,2.02+3.25*breaks)
  band.scale.setScalar((.443+breaks*.75)*(1-fade))
  blade.position.y=.212+4.172*swing-3.87*breaks
  blade.rotation.set(.108,.51,-1.25+2.16*swing-.45*breaks)
  glint.material.opacity=.45+.12*sin(t*6)
  const flare=windowed(u,.214,.222,.012)
  fire.intensity=97+297*flare;flash.material.opacity=.94*flare
  shock.visible=breaks>0&&breaks<1;shock.scale.setScalar(.5+5.91*breaks)
 })
}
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
 const wall=site(.642,-12.15,-.1),mount=c.models.river.clone(true)
 mount.rotation.y=PI+.897;mount.scale.setScalar(7.97);wall.add(mount)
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
