import * as T from 'three'
import {lock} from './sculpt.js'
import {bake,model,geometry,inst,solid,random,halo} from './kit.js'
import {frame,TAU} from './route.js'

// Short, staggered vents on the road out of the crater. Positions are
// [stage fraction, lateral offset, scale]. The rescue ledge starts at .56.
const vents=[[.121,12.46,1.04],[.207,-12.95,.82],[.293,13.32,1.12],[.379,-12.24,.78]]

// Paint the warm reflections into the existing verge and cobbles. They
// follow both the bend and grade and cost no extra lights or shadow passes.
export function spill(g,s,x){
 let warm=0
 for(const [u,offset,r] of vents){
  const d=((s-g.start-g.len*u)**2+(x-offset)**2)/(r*r)
  if(d<206)warm+=Math.exp(-d/32)
 }
 return warm
}

// A small seamless noise volume is shared by all four fires. The flame
// field is in metres, so it keeps its depth as the car passes alongside.
function turbulence(){
 const n=32,rng=random(13483),a=new Uint8Array(n**3)
 for(let i=0;i<a.length;i++)a[i]=rng(0,256)
 const tex=new T.Data3DTexture(a,n,n,n)
 tex.format=T.RedFormat
 tex.minFilter=tex.magFilter=T.LinearFilter
 tex.wrapS=tex.wrapT=tex.wrapR=T.RepeatWrapping
 tex.needsUpdate=true
 return tex
}

export function fireMaterial(){
 const field=turbulence()
 const m=new T.ShaderMaterial({
  transparent:true,side:T.FrontSide,depthWrite:false,
  uniforms:{clock:{value:0},field:{value:field}},
  vertexShader:`
   varying vec3 local,eye;
   varying float phase;
   void main(){
    local=position;
    vec3 centre=modelMatrix[3].xyz;
    // The volume mesh has uniform scale. Transform the eye once per vertex.
    eye=(cameraPosition-centre)*mat3(modelMatrix)/dot(modelMatrix[0].xyz,modelMatrix[0].xyz);
    phase=fract(centre.x*.231+centre.z*.879)*15.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   uniform highp sampler3D field;
   uniform mat4 modelMatrix;
   uniform float clock;
   varying vec3 local,eye;
   varying float phase;
   float noise3(vec3 p){return texture(field,p/32.).r;}
   void main(){
    vec3 dir=normalize(local-eye);
    vec3 inv=mix(vec3(-1.),vec3(1.),step(vec3(0.),dir))/max(abs(dir),vec3(.00001));
    vec3 t0=(vec3(-4.5,0.,-4.5)-eye)*inv;
    vec3 t1=(vec3(4.5,12.,4.5)-eye)*inv;
    vec3 farT=max(t0,t1);
    float nearT=length(local-eye);
    // A grazing ray can hit the ground at a very different depth from its
    // neighbours. Keep samples aligned down to the coals to avoid stripes.
    float dist=min(farT.x,farT.z);
    if(dir.y>0.)dist=min(dist,farT.y);
    float span=dist-nearT;
    if(span<=.001)discard;
    float t=clock+phase;
    int count=dist<46.?16:9;
    float stepSize=span/float(count);
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    vec3 p=eye+dir*(nearT+stepSize*(.4+.2*jitter));
    vec4 sum=vec4(0.);
    for(int i=0;i<16;i++){
     if(i>=count||sum.a>.992)break;
     float h=p.y;
     if(h<0.)break;
     // A broad base breaks up into rising tongues. The smoke follows
     // the same eddies, drifting across the wind as it cools.
     vec2 bend=vec2(.088*h+.056*h*sin(.89*h-t*2.4),.043*h);
     vec2 q=p.xz-bend;
     float r=length(q*vec2(1.17,.8));
     if(r<3.65){
      vec3 v=vec3(q.x,h-3.95*t,q.y);
      float a=noise3(v*vec3(.89,.41,.93));
      vec3 w=v*vec3(1.81,.71,1.92)+vec3(2.4*a,.43*t,1.62*a);
      float b=noise3(w);
      float c=noise3(2.32*w+vec3(.48*t,1.63*a,b));
      float n=.5*a+.33*b+.17*c;
      float fuel=1.045-.154*h-r*.397+(n-.5)*1.96;
      float hot=smoothstep(.105,.86,fuel);
      float flame=smoothstep(.03,.32,fuel);
      float smoke=smoothstep(.19,.58,n-.116*r)*smoothstep(.6,4.6,h)*(1.-smoothstep(5.4,11.8,h));
      float edge=smoothstep(.24,1.25,h+.51*(a-.5))*(1.-smoothstep(3.08,4.42,max(abs(p.x),abs(p.z))));
      float alpha=1.-exp(-stepSize*edge*(flame*1.65+smoke*.52));
      vec3 col=mix(vec3(.043,.027,.026),vec3(.21,.136,.099),n);
      vec3 ember=vec3(1.84,.079,.002)*(.37+.63*b);
      vec3 fire=mix(ember,vec3(3.44,.71,.026),smoothstep(.05,.73,hot));
      fire=mix(fire,vec3(4.8,2.51,.51),smoothstep(.51,1.,hot));
      col=mix(col,fire,flame);
      sum+=vec4(col,1.)*alpha*(1.-sum.a);
     }
     p+=stepSize*dir;
    }
    if(sum.a<.003)discard;
    float visibility=1.-smoothstep(101.,142.,nearT*length(modelMatrix[0].xyz));
    gl_FragColor=vec4(sum.rgb/sum.a,sum.a*visibility);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 })
 m.addEventListener('dispose',()=>field.dispose())
 return m
}

// Irregular overlapping courses of basalt rise from below the shoulder.
// The hot seams are exposed between dark pieces of cooling crust.
function bed(site,rand,stone,hot){
 const p=[],ix=[],uv=[],col=[],N=48,blocks=[]
 const rings=[[.02,.08],[.57,.18],[.93,.23],[1.06,.29],[1.32,.02],[1.72,-.65],[1.85,-2.85]]
 const shape=Array.from({length:N},(_,j)=>1+.09*Math.sin(j*.91)+rand(-.09,.09))
 for(const [i,[radius,y]] of rings.entries())for(let j=0;j<N;j++){
  const a=TAU*j/N,r=radius*shape[j],x=r*1.94*Math.cos(a),z=r*2.93*Math.sin(a),n=p.length/3
  p.push(x,y+rand(-.09,.09),z);uv.push(x*.42,z*.42)
  const k=rand(.55,1.14)
  col.push(k*(i<=3?1.5:.43),k*.17,k*.076)
  if(i){
   const b=(j===N-1?n-N+1:n+1)
   ix.push(n-N,b-N,b,n-N,b,n)
  }
 }
 model(site,geometry(p,ix,uv,col),stone,0,0,0,false)
 const seams=new T.Group();site.add(seams)
 const coals=model(seams,new T.CircleGeometry(1,36),hot,0,.218,0,false)
 coals.rotation.x=-Math.PI/2;coals.scale.set(1.99,2.97,1)
 const trace=random(Math.floor(shape[0]*1e6))
 for(let j of [1,6,10,15,19,23,27,32,37,42,46]){
  const row=[]
  for(const [r,h] of [[.6,.29],[.86,.31],[1.07,.345],[1.22,.189],[1.32,.048],[1.49,-.2],[1.68,-.55]]){
   const a=TAU*(j+trace(-.52,.52))/N
   row.push([Math.cos(a)*r*1.94*shape[j],h,Math.sin(a)*r*2.93*shape[j],trace(.025,.064)])
  }
  lock(seams,hot,row,5)
 }
 bake(seams)
 for(let j=0;j<85;j++){
  const a=j*2.4,r=rand(.43,1.55),size=rand(.16,.62)*(r>.9?1.26:.71)
  const x=1.88*r*Math.cos(a),z=2.71*r*Math.sin(a)
  blocks.push([x,.23-Math.max(0,r-1)*.85,z,size*1.13,size*rand(.49,1.24),size,
    r<.89?0x812d14:r<1.16?0x472324:0x31262a,a,rand(-.42,.42),rand(-.55,.55)])
 }
 inst(site,new T.IcosahedronGeometry(1,0),solid(0xffffff,{flatShading:true}),blocks)
}

export function roadsideVents(c){
 const rand=random(3418),fire=fireMaterial()
 const stone=solid(0x976249,{side:T.DoubleSide,map:c.maps.dirt,vertexColors:true,flatShading:true})
 const hot=new T.MeshBasicMaterial({color:0xff6a0c})
 const air=new T.BoxGeometry(9,12,9).translate(0,6,0)
 const sparks=new T.OctahedronGeometry(.05),sparkMat=new T.MeshBasicMaterial({color:0xffb349,transparent:true,depthWrite:false})
 const point=new T.Object3D()
 for(const [i,[u,offset,size]] of vents.entries()){
  const p=c.site(u,offset,.14)
  p.scale.setScalar(size)
  const slope=frame(c.g.start+u*c.g.len).pitch
  const base=new T.Group();base.rotation.x=slope;p.add(base)
  bed(base,rand,stone,hot)
  const volume=model(p,air,fire,0,-.06,0,false)
  volume.rotation.x=slope;volume.renderOrder=1
  const light=halo(p,0xff6619,0,1.1,0,11,.28,7)
  light.renderOrder=2
  const flecks=new T.InstancedMesh(sparks,sparkMat,39)
  flecks.renderOrder=3;flecks.frustumCulled=false;p.add(flecks)
  const trail=Array.from({length:flecks.count},()=>[rand(),rand(.38,.81),rand(-1.73,1.73),rand(-2,2),rand(3.2,8.5)])
  c.anim.push((v,t,dt,cam,s)=>{
   const distance=c.g.start+u*c.g.len-s
   p.visible=Math.abs(distance)<148
   if(!p.visible)return
   fire.uniforms.clock.value=t
   light.material.opacity=(.27+.044*Math.sin(12*t+i)+.038*Math.cos(7*t-i))*T.MathUtils.smoothstep(146-distance,0,34)
   flecks.visible=Math.abs(distance)<54
   if(!flecks.visible)return
   for(let j=0;j<trail.length;j++){
    const [off,speed,x,z,h]=trail[j],a=(off+t*speed)%1,r=Math.sin(a*Math.PI)
    point.position.set(x+.45*Math.sin(7*a+j)+.8*a,.37+a*h,z+.43*Math.sin(5*a-j))
    point.scale.set(r,r*(1.56+speed),r)
    point.rotation.z=.4*Math.cos(7*a+j);point.updateMatrix();flecks.setMatrixAt(j,point.matrix)
   }
   flecks.instanceMatrix.needsUpdate=true
  })
 }
}
