import {group,ball,bake,glow,merge} from './kit.js'
import {lipAt} from './current.js'
import {loft} from './mount.js'
import {lock} from './sculpt.js'
import {windowed} from './route.js'
const {sin,cos,PI}=Math
// The bottom of each neck fans back into the moving lip, with no cut at the waterline.
export function breakers(wave,water){
 // Share the river's moving normal field. Keep the outline sharp at
 // the ears and lose the legs and trailing mane in streaks of spray.
 const surf=water.clone()
 surf.uniforms=water.uniforms
 surf.vertexShader=`varying vec2 st;varying vec3 pos;varying float rim;
 uniform float clock;
 void main(){
  pos=(modelMatrix*vec4(position,1.)).xyz;
  st=(pos.xy+pos.z*vec2(.51,.22))*.149;
  vec4 view=modelViewMatrix*vec4(position,1.);
  rim=1.-abs(dot(normalize(normalMatrix*normal),normalize(-view.xyz)));
  gl_Position=projectionMatrix*view;
 }`
 surf.fragmentShader='varying float rim;\n'+water.fragmentShader.replace('gl_FragColor=vec4(c,a);',`
   float foamLight=smoothstep(-.18,.4,w.x+q.y+rim*.3);
   float body=smoothstep(.35,4.3,pos.y+3.);
   c=mix(vec3(.16,.46,.55),vec3(.91,.99,1.),.35+foamLight*.55+.16*body);
   c+=vec3(.26*rim+.12*surf);
   gl_FragColor=vec4(c,1.);`)

 const foam=0xf7ffff,ice=0xc7f4ff,line=0x174e6b
 const crests=[-17,-9,-1,7,15,20].map((z,i)=>{
  const p=group(wave,lipAt(z)-.56,2.16,z),b=group(p)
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
  b.children[0].material=surf
  head.children[0].material=surf
  return {p,head,z}
 })
 return (v,t)=>crests.forEach(({p,head,z},i)=>{
  const phase=t*4.5+i*1.76
  const reveal=windowed(v,.354+i*.006,.484+i*.007,.058)
  const run=(2.59+.22*(i%3)+.41*sin(phase))*reveal+.002
  p.scale.set(run,run*(1+.087*sin(phase+.5)),run*1.06)
  p.position.x=lipAt(z)-.56+.98*sin(phase-.55)
  p.position.y=.86+.71*sin(phase)
  p.rotation.x=-.14+.11*sin(phase+.22)
  head.rotation.x=.12+.24*cos(phase+.69)
 })
}
