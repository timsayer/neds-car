import * as T from 'three'
import {frame,ease,mix,windowed} from './route.js'
import {V} from './kit.js'
// Fog, key, ambient, warmth of the ground and the size of distant silhouettes.
const palettes={
 gorge:[0x9ca4a2,0xffe4bd,2.23,1.32,.0097],
 fangorn:[0x536454,0xffedbd,2.26,1.32,.0162],
 meadow:[0x9cbad3,0xffdeb0,2.05,1.8,.0071],dusk:[0x8d7997,0xffa459,1.9,1.5,.009],
 party:[0x273355,0xffc172,1.32,1.12,.009],woods:[0x264c45,0xaccf88,1.44,1.19,.016],
 gloom:[0x515565,0xa5b3dd,1.16,1.42,.013],mist:[0x88879a,0xffdfc6,1.27,1.54,.018],
 dawn:[0xc19d83,0xffc07c,2.2,1.52,.008],vale:[0x8cb1bf,0xffefce,2.04,2.05,.0067],
 snow:[0xd6e6ef,0xffefe4,1.56,1.87,.014],mine:[0x1d2638,0xbacaff,1.0,1.19,.012],
 ember:[0x54231c,0xff8642,1.64,1.18,.0084],gold:[0xb89852,0xffda75,2.23,1.67,.009],
 storm:[0x424b63,0xb1c4fe,1.58,1.16,.01],night:[0x17293e,0x6dbcea,.94,1.14,.013],
 ghost:[0x193431,0x66ffba,1.26,1.16,.015],ash:[0x634b48,0xff9a68,1.63,1.41,.0085],
 plain:[0xd4ac89,0xffd192,2.1,1.52,.00151],
 sunset:[0xc48979,0xffbc6e,2.34,1.65,.0068]
}
const names=('dusk night woods meadow mist party storm gloom storm vale snow dusk mine ember gold vale dawn gloom woods dawn storm ash ghost gloom vale ghost storm plain meadow ghost night ash ember sunset meadow vale gloom sunset meadow').split(' ')
function style(f){
 let {seg:{id},u}=f
 let n=names[id-1]
 if(id===1)n=u<.459?'meadow':u<.538?'dusk':'party'
 if(id===2&&u<.83)n='dusk'
 if(id===4)n='woods'
 if(id===5&&u>.44&&u<.84)n='ghost'
 if(id===6&&u<.54)n='dusk'
 if(id===12)n=u>.556?'mine':'night'
 if(id===37&&u>.59)n='meadow'
 if(id===7)n='night'
 if(id===8)n=u<.28?'woods':'dawn'
 if(id===9&&u>.72)n='vale'
 if(id===21&&u>.82)n='dawn'
 if(id===14&&u>.9)n='gold'
 if(id===16)n='gorge'
 if(id===19)n='fangorn'
 return palettes[n]
}
export function lights(scene,skyLight,sun,sky){
 sky.mapping=T.EquirectangularReflectionMapping;scene.environment=sky
 const uniforms={tint:{value:new T.Color()},image:{value:sky},power:{value:1}}
 const dome=new T.Mesh(new T.SphereGeometry(231,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms,
 vertexShader:'varying vec3 ray;void main(){ray=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 ray;uniform vec3 tint;uniform float power;uniform sampler2D image;
 void main(){vec3 d=normalize(ray); vec2 uv=vec2(atan(d.z,d.x)*.159155+.5,asin(d.y)*.31831+.5);
 vec3 clouds=texture2D(image,uv).rgb;vec3 upper=mix(tint*.31,clamp(clouds,0.,2.)*tint*2.75,.77);
 float height=smoothstep(-.06,.37,d.y);
 vec3 c=mix(tint,upper,height);
 vec2 q=floor(uv*vec2(2200.,1000.));float stars=fract(sin(dot(q,vec2(13.654,78.233)))*4893.437);
 c+=smoothstep(.999,1.,stars)*height*(1.-smoothstep(.04,.21,power));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}))
 dome.renderOrder=-2;scene.add(dome)
 const fill=new T.DirectionalLight(0xffe8cc,.5);scene.add(fill,fill.target)
 const head=new T.PointLight(0xffbc72,0,36,1.6);scene.add(head)
 const key=new T.Color(),haze=new T.Color()
 let last=0
 return (s,camera,t,high)=>{
  const a=style(frame(s-26)),b=style(frame(s+26)),f=frame(s),id=f.seg.id
  let k=0
  if(a!==b){for(let i=-26;i<=26;i+=2)if(style(frame(s+i))===b)k+=1/27;k=ease(0,1,k)}
  const far=id===28?992:id===16?452:272
  if(camera.far!==far){camera.far=far;camera.updateProjectionMatrix()}
  const fog=scene.fog;fog.color.setHex(a[0]).lerp(haze.setHex(b[0]),k);fog.density=mix(a[4],b[4],k)*(id===16?.52:1)
  const L=fog.color.r*.3+fog.color.g*.5+fog.color.b*.2
  scene.environmentIntensity=.27+Math.min(.45,L)
  uniforms.tint.value.copy(fog.color);uniforms.power.value=L;dome.position.copy(camera.position)
  sun.color.setHex(a[1]).lerp(key.setHex(b[1]),k);sun.intensity=mix(a[2],b[2],k)
  skyLight.intensity=mix(a[3],b[3],k);skyLight.color.setHex(0xc6dcff).lerp(fog.color,.19)
  skyLight.groundColor.setHex(0x978371).lerp(sun.color,.28)
  fill.position.copy(camera.position);fill.target.position.set(f.x,f.y+2,f.z);fill.intensity=.63
  head.position.copy(camera.position);head.intensity=30*(1-ease(.04,.18,L))
  if(Math.abs(s-last)>(high?3:6)||last===0){
   sun.position.set(f.x+42,f.y+66,f.z+24);sun.target.position.set(f.x,f.y,f.z)
   last=s;return true
  }return false
 }
}
