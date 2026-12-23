import {group,ball,bake,glow,merge} from './kit.js'
import {loft} from './mount.js'
import {lock} from './sculpt.js'
import {windowed} from './route.js'
const {sin,cos,PI}=Math
// The bottom of each neck fans back into the moving lip, with no cut at the waterline.
export function breakers(wave){
 const foam=0xf7ffff,ice=0xc7f4ff,line=0x174e6b
 const crests=[-16,-5,7,17].map((z,i)=>{
  const p=group(wave,-z*.63-.6,2.16,z),b=group(p)
  p.rotation.y=PI/2-.23+.15*sin(i*8)
  loft(b,ice,[[-2.9,-.28,.54,2.8],[-1.4,.3,.44,2.51],[-.36,.73,.39,1.36],[.39,1.18,.326,.77],[.76,1.62,.264,.49],[.89,1.96,.211,.33],[1.08,2.18,.153,.26],[1.26,2.21,.11,.13]],true)
  const head=group(p,0,2.11,1.25)
  loft(head,foam,[[-.29,.016,.043,.038],[-.17,0,.158,.19],[.008,-.042,.207,.268],[.185,-.124,.171,.18],[.34,-.268,.131,.138],[.536,-.418,.133,.125],[.61,-.425,.107,.097],[.67,-.408,.024,.019]])
  for(const k of [-1,1]){
   lock(head,ice,[[.103*k,.13,-.044,.08],[.14*k,.273,-.088,.065],[.154*k,.438,-.119,.003]],8)
   ball(head,line,k*.18,-.004,.122,.042,.049,.058)
   ball(head,0x91cfdf,k*.109,-.401,.556,.034,.036,.05)
   lock(head,0x7cc6dd,[[k*.121,-.492,.616,.004],[k*.126,-.48,.524,.013],[k*.131,-.406,.376,.001]])
   lock(b,foam,[[k*.11,1.97,1.1,.057],[k*.246,1.55,.873,.086],[k*.32,1.17,.88,.064],[k*.45,.62,-.61,.015]])
   const reach=i%2===Number(k>0)
   lock(b,ice,[[.19*k,1.17,.39,.184],[.24*k,.962,.93,.13],[.25*k,reach?1.1:.7,1.36,.103],[.27*k,reach?.94:.47,1.59,.074],[.26*k,reach?.52:.16,reach?1.53:1.82,.06],[.26*k,reach?.4:.06,reach?1.61:1.89,.1]],9)
  }
  head.scale.setScalar(1.23)
  // Broader foam sheets break up into tapered locks behind the poll.
  loft(b,ice,[[-1.94,.34,.06,.16],[-1.37,.72,.18,.45],[-.81,1.37,.255,.66],[-.18,1.73,.28,.64],[.45,1.96,.253,.48],[1.06,2.11,.16,.25]])
  for(let j=0;j<9;j++){
   const r=j/11,y=2.32-r*.91,x=.09*sin(4*j),d=1.07-r*.8
   lock(b,j%3===1?0x98e4f7:foam,[[x,y,d,.083],[x*.87,y+.13,d-.23,.115],[x*1.69,y+.24+.09*sin(j),d-.6,.095],[x*2,y+.19*cos(j),d-1.14,.067],[x*2.9,y-.45+.22*sin(j),d-1.47-.49*r,.036],[x*3.5,y-.57-.88*r,d-1.68-.71*r,.002]])
  }
  merge(b);merge(head)
  b.children[0].material=b.children[0].material.clone()
  head.children[0].material=b.children[0].material
  b.children[0].material.emissive.setHex(0x274755)
  return {p,head}
 })
 return (v,t)=>crests.forEach(({p,head},i)=>{
  const phase=t*4.5+i*1.76
  const reveal=windowed(v,.367+i*.01,.498+i*.005,.068)
  p.scale.setScalar((3.82+.13*i+.65*sin(phase))*reveal+.002)
  p.position.y=1.72+.6*sin(phase)
  p.rotation.x=-.14+.11*sin(phase+.22)
  head.rotation.x=.12+.24*cos(phase+.69)
 })
}
