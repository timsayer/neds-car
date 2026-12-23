import * as T from 'three'
import {model} from './kit.js'

// Noise in surface space keeps the crust stable when the camera turns.
const source=`
varying vec2 coord;
uniform float clock,shock;
float hash(vec2 x){
 vec3 a=fract(x.xyx*vec3(.1031,.11369,.13787));
 a+=dot(a,a.yzx+19.19);
 return fract((a.x+a.y)*a.z);
}
float n(vec2 p){
 vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
 return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+1.),b.x),b.y);
}
float fb(vec2 p){
 mat2 m=mat2(1.61,-1.25,1.25,1.61);
 float a=.52*n(p);p=m*p+4.;a+=.27*n(p);p=m*p+8.;a+=.14*n(p);return a+.07*n(m*p);
}
`
const magma=`
 void main(){
  float t=clock*.16;
  vec2 p=coord*10.;
  vec2 q=p+vec2(fb(p*.8+t),fb(p.yx-t))*1.45;
  float d=fb(q*1.24+vec2(.23*t,t));
  float hot=exp(-39.*abs(d-.48));
  float cold=smoothstep(.003,.125,abs(d-.48));
  vec3 color=mix(vec3(1.14,.089,.002),vec3(.052,.008,.004),cold);
  color+=vec3(1.34,.74,.09)*hot+vec3(.66,.119,.004)*shock;
  color+=vec3(.65,.065,.002)*smoothstep(.53,.79,fb(q*3.-t));
  gl_FragColor=vec4(color,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`
const fire=`
 void main(){
  vec2 x=(coord-.5)*vec2(2.95,2.65);
  float t=clock, r=length(x);
  float f=fb(5.*x-vec2(.21*t,1.5*t));
  float edge=length(x*vec2(1.,1.+.34*abs(x.x)))+.39*(f-.5);
  float a=atan(x.y,x.x);
  vec2 rays=vec2(a*13.,r*5.-2.*t);
  float streak=fb(rays+4.*f);
  float intensity=1.-smoothstep(.37,1.21,edge+.32*(.51-streak));
  float slit=length(vec2((x.x-.21*sin(t*1.37))*(6.+1.47*cos(t)),x.y*1.5));
  vec3 c=vec3(1.31,.112,.002)*(.41+streak*1.73);
  c+=vec3(1.4,.79,.12)*max(0.,streak-.25)*3.*intensity;
  c+=vec3(1.42,.52,.023)*exp(-6.*abs(edge-.81));
  c+=vec3(2.,1.29,.24)*exp(-7.*abs(slit-1.));
  c*=.41+.69*intensity;
  c=mix(vec3(.006,.001,.002),c,smoothstep(.74,1.11,slit+f*.17));
  gl_FragColor=vec4(c,1.-smoothstep(.82,1.25,edge+.35*(.55-streak)));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`
export function heat(c,p,eye=false){
 const uniforms={clock:{value:0},shock:{value:0}}
 const m=new T.ShaderMaterial({uniforms,side:T.DoubleSide,transparent:eye,depthWrite:!eye,
 vertexShader:'varying vec2 coord; void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:source+(eye?fire:magma)})
 const obj=model(p,eye?new T.PlaneGeometry(29,16):new T.CircleGeometry(18.25,112),m,0,0,0,false)
 if(!eye)obj.rotation.x=-Math.PI/2
 c.anim.push((v,t)=>uniforms.clock.value=t)
 return uniforms.shock
}

// Two crossed flame curtains use the same turbulence as the lava.
// The plume expands only after the ring has reached the surface.
export function plume(c,crater){
 const uniforms={clock:{value:0},shock:{value:0}}
 const m=new T.ShaderMaterial({uniforms,side:T.DoubleSide,depthWrite:false,transparent:true,
 vertexShader:'varying vec2 coord; void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:source+`
 void main(){
  vec2 p=coord;
  float h=p.y;
  float t=clock;
  float x=abs(p.x-.5+.041*sin(9.*h-t));
  float f=fb(vec2(p.x*4.,h*3.1-t*.97));
  float f2=fb(vec2(11.*p.x,6.*h-t*2.)+3.*f);
  float d=1.-x*1.91-h*1.12+f*.84+f2*.59-.52;
  float alpha=smoothstep(.09,.41,d)*(1.-smoothstep(.57,1.,h))*(1.-smoothstep(.32,.5,x));
  float l=clamp(d+f2*.68+.2-h*1.89,0.,1.);
  vec3 col=mix(vec3(.048,.025,.037),vec3(.17,.048,.021),f);
  col=mix(col,vec3(1.8,.073,.002),smoothstep(.13,.66,l));
  col=mix(col,vec3(3.,1.09,.082),l*l*l);
  gl_FragColor=vec4(col,alpha*.88);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`})
 const jets=[]
 for(let i=0;i<6;i++){
  const angle=i*2.39
  const q=model(crater,new T.PlaneGeometry(1,1),m,6*Math.cos(angle),31,6*Math.sin(angle),false)
  q.rotation.y=angle;jets.push(q)
 }
 c.anim.push((v,t)=>{
  uniforms.clock.value=t
  const strength=T.MathUtils.smoothstep(v,.723,.756)
  for(let [i,q] of jets.entries()){
   q.scale.y=2.76+strength*(39+12*Math.sin(t*2+i))
   q.scale.x=6+strength*18
   q.position.y=30.61+q.scale.y*.5
  }
 })
}
