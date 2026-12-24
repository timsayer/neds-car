import * as T from 'three'
// Fire follows the flying rig, using one instanced plume mesh. Keep the
// inner tongue opaque amber and the rising edges thin, smoky and broken.
export function fireMaterial(){
 return new T.ShaderMaterial({
  transparent:true,depthWrite:false,toneMapped:false,uniforms:{clock:{value:0}},
  vertexShader:`varying vec2 st;varying float seed;
   void main(){
    st=uv;seed=float(gl_InstanceID)*5.219;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
   }`,
  fragmentShader:`varying vec2 st;varying float seed;uniform float clock;
   float hash(vec2 x){vec3 p=fract(x.xyx*vec3(.0973,.1031,.0891));p+=dot(p,p.yzx+21.89);return fract((p.x+p.y)*p.z);}
   float noise(vec2 x){
    vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
   }
   float flow(vec2 x){return .53*noise(x)+.28*noise(x*2.4)+.19*noise(x*5.3);}
   void main(){
    float y=st.y,t=clock*(2.5+.45*cos(seed)),x=st.x*2.-1.;
    vec2 p=vec2(x*2.+seed,3.*y-t);
    float n=flow(p)-.5;
    float m=flow(2.4*p+vec2(n,-t*.6))-.5;
    float h=.85-abs(x+n*(.18+y))-.99*y+n*.87+m*.71;
    float a=smoothstep(-.19,.11,h)*smoothstep(0.,.17,y)*(1.-smoothstep(.74,.997,y))*(1.-smoothstep(.69,.994,abs(x)));
    vec3 flame=mix(vec3(.42,.035,.012),vec3(1.,.35,.014),smoothstep(-.08,.22,h));
    flame=mix(flame,vec3(1.,.94,.62),smoothstep(.26,.66,h));
    gl_FragColor=vec4(flame,a*.86);
   }`
 })
}
export function cinders(scene){
 const material=fireMaterial()
 const mesh=new T.InstancedMesh(new T.PlaneGeometry(1,1),material,255)
 mesh.renderOrder=7;mesh.visible=false;mesh.frustumCulled=false;scene.add(mesh)
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 const pivot=new T.Object3D(),amber=new T.Color(0xff9213),hot=new T.Color(0xfff5c1)
 return (show,shape,put)=>{
  mesh.visible=!!shape
  if(!shape)return
  const {age,paths,base}=shape,t=show.time,k=Math.min(1,Math.max(.05,(age-1.32)/1.37))
  material.uniforms.clock.value=t
  let n=0
  function tongue(p,width,height,angle=0){
   const wind=.17*Math.sin(t*9.1+n)+angle
   pivot.position.copy(p);pivot.quaternion.copy(show.camera.quaternion)
   pivot.rotateZ(wind)
   pivot.translateY(height*.21*k)
   pivot.scale.set(width*k,height*k*(1+.16*Math.sin(t*15+n*1.62)),1)
   pivot.updateMatrix();mesh.setMatrixAt(n++,pivot.matrix)
   if(n%5===1)show.spark(p,new T.Vector3(.32*Math.sin(n),.9+Math.cos(n),.23),amber,.61,.15,.21,.115,.57,true)
  }
  for(const j of [0,4]){
   const wing=paths[j]
   for(let i=0;i<24;i++){
    const u=i/23,b=u*3,index=Math.min(2,Math.floor(b))
    const top=wing[index].clone().lerp(wing[index+1],b-index)
    const bottom=wing[6].clone().lerp(wing[4],u)
    bottom.y+=.31*Math.sin(i*.76)
    tongue(top,.85,1.39+.68*Math.sin(u*3.14),j?.39:-.39)
    if(i>2&&i<23){
     tongue(top.clone().lerp(bottom,.36),1.09,1.36)
     tongue(top.clone().lerp(bottom,.68),.94,1.14)
     tongue(bottom,.72,.71+.35*Math.sin(i*.8))
    }
   }
  }
  // Deep chest, tapering tail, two horns and a long split lower jaw.
  const tail=new T.CatmullRomCurve3(paths[9])
  for(let j=0;j<25;j++)tongue(tail.getPoint(j/24),.377+.864*(1-j/24),.69+.94*(1-j/24))
  for(let j=0;j<29;j++){
   const u=j/28,r=.37+.91*Math.sin(u*Math.PI)
   tongue(shape.put([0,.37+.83*u-.42*Math.cos(2*u),-2.01+u*5.16]),r*1.35,1.7*r)
  }
  for(const sign of [-1,1]){
   for(let j=0;j<6;j++)tongue(shape.put([sign*(.33+j*.112),1.22+.167*j,2.78-j*.18]),.49-.053*j,.755-.09*j,-sign*.46)
   for(let j=0;j<7;j++)tongue(shape.put([sign*(.41-j*.039),.65+.17*Math.cos(j*.63),2.84+j*.213]),.63,.88)
   put(shape.put([sign*.347,1,3.43]),hot,1.05)
  }
  for(let j=0;j<6;j++)tongue(shape.put([0,.26+.046*j,3.43+.106*j]),.53,.51)
  mesh.count=n;mesh.instanceMatrix.needsUpdate=true
  show.light.position.copy(base);show.light.color.setHex(0xff9226);show.light.intensity=62+12*Math.sin(13*t)
 }
}
