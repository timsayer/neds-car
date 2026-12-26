import * as T from 'three'
import {group,ball,cone,rod,merge,random,mat} from './kit.js'
import {ease,mix} from './route.js'
import {bank,splashAt,returnAt,sinking} from './marsh-motion.js'

// The fallen are scenery. Each is a single batched mesh, in repose, with
// strands of hair and the torn hem of a mantle lifted by the current.
function fallen(parent,n){
 const g=group(parent),skin=0xdbe5cf,lip=0x778781,trim=0xbba774
 const cloth=[0x46575b,0x64454a,0x354a50,0x455c44][n%4]
 const iron=n%2?0x788986:0x99aaa4,hair=n%2?0xb5b48d:0x40484b
 const head=group(g,0,.81,.09)
 head.rotation.set(-.15,n%2?.31:-.25,.14)
 ball(head,hair,0,.04,-.08,.202,.247,.184,14)
 ball(head,skin,0,0,.018,.17,.212,.17,18)
 ball(head,skin,0,-.107,.052,.135,.127,.126,14)
 ball(head,skin,0,-.036,.18,.026,.057,.034)
 ball(head,lip,0,-.115,.169,.049,.008,.008)
 for(const k of [-1,1]){
  ball(head,skin,k*.161,-.01,.012,.036,.066,.035)
  ball(head,0x8d9f99,k*.068,.009,.168,.048,.023,.008)
  ball(head,0x344349,k*.068,.002,.176,.046,.008,.005).rotation.z=k*.13
  ball(head,hair,k*.076,.058,.166,.058,.012,.009).rotation.z=-k*.13
  // Curved, tapered locks drift upwards together rather than radiating out.
  const rnd=random(487+n*39+k)
  for(let j=0;j<8;j++){
   const len=(n%2?.91:.54)*rnd(.65,1.19),curl=rnd(-.12,.12)
   const path=new T.CatmullRomCurve3([
    new T.Vector3(k*.114,.11-j*.021,-.072+j*.012),
    new T.Vector3(k*(.16+.013*j),.067-j*.033,-.09+j*.015),
    new T.Vector3(k*(.23+.016*j)+curl*.3,.17-j*.026,-.18+j*.012),
    new T.Vector3(k*(.17+.018*j)+curl,.12+len*.6,-.22),
    new T.Vector3(k*(.25+.015*j)+curl,.07+len,-.35+curl)
   ])
   const geo=new T.TubeGeometry(path,9,.057,5,false)
   const pos=geo.attributes.position,pt=new T.Vector3()
   for(let m=0;m<=9;m++){
    const c=path.getPointAt(m/9)
    for(let l=m*6;l<m*6+6;l++){
     pt.fromBufferAttribute(pos,l).lerp(c,Math.pow(m/9,1.58))
     pos.setXYZ(l,pt.x,pt.y,pt.z)
    }
   }
   head.add(new T.Mesh(geo,mat(j%3?hair:n%2?0x928668:0x353a3e)))
  }
 }
 if(n%2===0){
  ball(head,iron,0,.139,-.014,.211,.178,.211,14)
  cone(head,trim,0,.109,-.014,.218,.221,.032,16)
  ball(head,trim,0,.13,.2,.025,.059,.021)
 }
 cone(g,skin,0,.59,.06,.102,.095,.22)
 for(let j=-3;j<=3;j++){
  const end=[j*.135,-.62+.12*Math.cos(j*7+n),-.42-.12*Math.sin(j+n)]
  rod(g,cloth,[j*.07,.53,-.1],end,.092)
 }
 cone(g,cloth,0,-.095,0,.335,.226,.56,14)
 ball(g,iron,0,.313,0,.309,.346,.191,14)
 cone(g,0x493c30,0,.081,0,.259,.248,.097,14)
 ball(g,trim,0,.082,.246,.062,.049,.019)
 for(const k of [-1,1]){
  rod(g,trim,[k*.19,.523,.146],[0,.284,.191],.014)
  const bend=.5+.5*Math.sin(n*2.31+k*1.8)
  const shoulder=[k*.301,.491,0],elbow=[k*(.413+.24*bend),.135+.26*bend,.074]
  const hand=[elbow[0]+k*(.37*bend-.116),elbow[1]-.329+.416*bend*bend,.193]
  const cuff=hand.map((v,j)=>v*.84+elbow[j]*.16)
  rod(g,cloth,shoulder,elbow,.092)
  ball(g,iron,...shoulder,.153,.127,.164)
  ball(g,trim,k*.25,.492,.143,.041,.041,.018)
  rod(g,iron,elbow,hand,.077)
  rod(g,trim,cuff,hand,.081)
  ball(g,skin,...hand,.066,.112,.047)
  for(let j=-1;j<=2;j++)rod(g,skin,[hand[0]+j*.025,hand[1]-.05,.217],[hand[0]+j*.031-.03*k,hand[1]-.155+.007*j*j,.248],.013)
  const fold=.5+.5*Math.cos(n*1.73+k)
  const knee=[k*(.15+.122*fold),-.612+.13*fold,.05+.34*fold]
  const ankle=[k*(.165+.19*fold),knee[1]-.455+.09*fold,-.095+.165*fold]
  rod(g,cloth,[k*.126,-.21,0],knee,.124)
  rod(g,0x3a3831,knee,ankle,.096)
  rod(g,iron,knee.map((v,j)=>j===2?v+.055:v),ankle.map((v,j)=>j===2?v+.05:v),.062)
  ball(g,iron,...knee,.116,.113,.118)
  ball(g,0x3a3831,ankle[0],ankle[1]-.046,ankle[2]+.062,.102,.101,.183)
 }
 return merge(g)
}

// A full-screen deep-water gradient behind the geometry. Draw shafts of
// surface light in screen space so the edges never reveal the road sky.
function shafts(root){
 const material=new T.ShaderMaterial({
  depthWrite:false,uniforms:{t:{value:0}},
  vertexShader:`varying vec2 p;
   void main(){p=uv;gl_Position=vec4(position.xy,1.,1.);}`,
  fragmentShader:`varying vec2 p;
   uniform float t;
   void main(){
    float y=p.y;
    float a=(p.x-.57)/(.97-.34*y)+.009*sin(8.*y+t);
    float wave=sin(32.*a+sin(17.*a+t)+.4*t)*.5+.5;
    float beam=pow(wave,4.)+.31*pow(.5+.5*sin(92.*a-t),6.);
    vec3 c=mix(vec3(.002,.009,.016),vec3(.027,.16,.155),y*y);
    c+=vec3(.067,.18,.14)*beam*(.08+y*y);
    c*=1.-.86*dot(p-.5,p-.5);
    gl_FragColor=vec4(c*(1.-.63*smoothstep(.2,2.0,t)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 })
 const plane=new T.Mesh(new T.PlaneGeometry(2,2),material)
 plane.frustumCulled=false;plane.renderOrder=-1000;root.add(plane)
 return material.uniforms.t
}

function motes(root){
 const rnd=random(173),positions=new T.BufferAttribute(new Float32Array(3*320),3)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',positions)
 const dust=new T.Points(geo,new T.PointsMaterial({size:.042,color:0xcef4d8,transparent:true,opacity:.46,depthWrite:false}))
 dust.frustumCulled=false;root.add(dust)
 const scatter=Array.from({length:positions.count},()=>[rnd(-10,10),rnd(-17,2),rnd(-8,4),rnd(.12,.62)])
 const bubbles=new T.InstancedMesh(new T.SphereGeometry(1,7,6),new T.MeshPhongMaterial({
  color:0x8ee9eb,specular:0xffffff,shininess:10,transparent:true,opacity:.38,depthWrite:false
 }),54)
 bubbles.frustumCulled=false;root.add(bubbles)
 const tmp=new T.Matrix4()
 return (t,y)=>{
  scatter.forEach(([x,h,z,v],i)=>positions.setXYZ(i,x+.17*Math.sin(t+i),h+t*v,z))
  positions.needsUpdate=true
  for(let i=0;i<bubbles.count;i++){
   const age=(t*(.84+.039*(i%7))+i*.618)%1,r=(.022+.012*(i%5))*(1-age*.67)
   tmp.makeScale(r,r*1.17,r).setPosition((i%2?1:-1)*(.69+.34*Math.sin(i+age*4)+age*.6),y+.4+age*6,1.18+Math.sin(i*41))
   bubbles.setMatrixAt(i,tmp)
  }
  bubbles.instanceMatrix.needsUpdate=true
 }
}

function depths(scene){
 const root=group(scene),clock=shafts(root),drift=motes(root)
 const light=new T.DirectionalLight(0xd0fff5,2.2)
 light.position.set(-3,6,4)
 root.add(new T.HemisphereLight(0xacfff6,0x477984,1.35),light,light.target)
 const figures=Array.from({length:4},(_,i)=>fallen(root,i))
 const bodies=[
  [-3.54,-2.57,.9,-1.24],[3.59,-4.68,.6,1.08],
  [-3.88,-7.36,.46,-1.85],[3.71,-9.92,1.04,1.39],
  [1.8,-2.5,-5,1.93],[-1.49,-5.41,-4.94,-.96],[1.2,-8.38,-5.6,1.62],[-1.82,-11.9,-4.13,-1.41]
 ].map(([x,y,z,angle],i)=>{
  const body=i<4?figures[i]:figures[(i+1)%4].clone()
  if(i>=4)root.add(body)
  body.scale.setScalar(i<4?1.39:1.18)
  return {body,x,y,z,angle}
 })
 root.traverse(o=>o.layers.set(1))
 return (origin,yaw,t,y)=>{
  root.position.copy(origin);root.rotation.y=yaw
  clock.value=t;drift(t,y)
  bodies.forEach(({body,x,y,z,angle},i)=>{
   body.position.set(x+.21*Math.sin(t+i),y+.12*Math.sin(t*1.5+2*i),z)
   body.rotation.set(.12*Math.sin(t+i),-.09*x,angle+.09*Math.sin(t+3*i))
  })
 }
}

export function marshView(scene,camera){
 let draw
 const fog=new T.FogExp2(0x113639,.078)
 function follow(e,s,position,yaw,target,forward){
  camera.layers.set(0)
  if(!e||e.respawned)return
  const {x,y}=sinking(e,false),t=e.time,sub=t-splashAt
  const w=ease(0,splashAt,t),deep=ease(splashAt,returnAt,t)
  const aim=position(s,x,y+.95)
  const eye=aim.clone().addScaledVector(forward,-7.15+deep*.63)
  eye.y+=.38-.68*deep
  camera.position.lerp(eye,w);target.lerp(aim,ease(0,.37,t))
  camera.fov=mix(camera.fov,54-4*deep,w)
  draw??=depths(scene)
  if(sub+1e-9<0)return
  draw(position(s,e.sign*bank),yaw,sub,y)
  camera.layers.set(1)
 }
 function render(drawFrame){
  if(camera.layers.mask!==2)return drawFrame()
  const surface=scene.fog,environment=scene.environmentIntensity
  scene.fog=fog;scene.environmentIntensity=.08
  try{drawFrame()}finally{scene.fog=surface;scene.environmentIntensity=environment}
 }
 return {follow,render}
}
