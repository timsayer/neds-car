// Five travelling trees. The root fans stay on the ground while the
// trunk shifts its weight between steps. The same trees reach the siege.
import {group,ball,cone,rod,bake,random} from './kit.js'
import {form,lock} from './sculpt.js'
import {at,ease,PI} from './route.js'
import {attackTower} from './elder-action.js'
const {sin,cos}=Math
const species=[
 ['Silver birch',0xc9c5ab,0x748243,1.14,.71,11],
 ['Scots pine',0x754234,0x234938,1.32,.86,14],
 ['Pollarded oak',0x533829,0x718336,.94,1.32,12],
 ['Weeping ash',0x615641,0x516b36,1.08,.96,10],
 ['Rowan',0x6d4939,0x9b692b,.85,.78,9]
]
export function marcher(c,index,u,x){
 const [name,wood,leaf,height,width,count]=species[index],rng=random(188+index)
 const p=c.site(u,x),trunk=group(p,0,4.75),head=group(trunk,0,5.25,.35)
 p.name=name;p.scale.set(width,height,width)
 const body=group(trunk),face=group(head)
 const [,source,canopy,paint]=trees()[index%3]
 const bark=solid(0xf1dfca,{map:source.map||c.maps.wood,vertexColors:true,side:T.DoubleSide})
 const crown=paint.clone()
 crown.color.setHex([0x91a658,0x285546,0x929b4a,0x617937,0xb87b39][index])
 canopy.computeBoundingBox()
 const centre=canopy.boundingBox.getCenter(V()),branches=[]
 function weather(node){
  node.traverse(o=>{
   if(!o.isMesh||!o.material.vertexColors)return
   const g=o.geometry,a=g.attributes.position,uv=[]
   for(let i=0;i<a.count;i++)uv.push(a.getX(i)*.31+a.getZ(i)*.37,a.getY(i)*.16+.07*sin(a.getZ(i)*1.71))
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   o.material=bark
  })
 }
 form(body,wood,[[-.48,1.8,1.23],[.94,1.42,1.07],[2.44,1.31,1.19,-.22],
  [3.99,2,1.25],[5.08,1.31,1.12,.15]],21,.13,8)
 for(let i=0;i<15;i++){
  const a=i*2.4
  lock(body,i%3?wood:0x453527,[[sin(a)*1.79,-.4,cos(a)*1.24,.23],[sin(a+.19)*1.31,2,cos(a+.19)*1.18-.15,.15],[sin(a)*1.92,4.16,cos(a)*1.24,.07]])
 }
 ball(face,wood,0,.27,0,1.52,2.07,1.29,14)
 lock(face,wood,[[0,1,1,.29],[0,.18,1.48,.36],[.16,-.39,1.83,.12]])
 for(const k of [-1,1]){
  ball(face,0x231e14,.64*k,.37,1.11,.48,.28,.26)
  ball(face,0xffcd70,.64*k,.37,1.3,.21,.13,.09)
  lock(face,wood,[[.1*k,.52,1.27,.19],[.7*k,.85,1.21,.31],[1.57*k,1.06,.83,.08]])
  for(let j=0;j<5;j++)lock(face,j%2?leaf:wood,[[k*.26*j,-.52,1.1,.19],[k*.38*j,-1.21,1.26,.16],[k*.42*j,-rng(1.5,3.7),1.45,.02]])
 }
 for(let j=0;j<count;j++){
  const a=j*2.4,y=rng(2.7,5.6),r=index===1?1.9: index===2?5.23:rng(2.3,4.25)
  const X=r*sin(a),Z=r*cos(a)
  lock(face,wood,[[.7*sin(a),1,.57*cos(a),.48],[X*.65,y*.48,Z*.52,.32],[X,y,Z,.16],[X*1.18,y+1.26,Z*1.32,.025]])
  const r0=rng(.14,.243),vertical=r0*(index===1?2.3:index===3?1.74:1.16)
  const yaw=a+index
  branches.push([X-r0*(centre.x*cos(yaw)+centre.z*sin(yaw)),y-centre.y*vertical,
   Z-r0*(centre.z*cos(yaw)-centre.x*sin(yaw)),r0,vertical,r0,j%3?0xe5ebca:0x9fa377,yaw])
  if(index===1)lock(face,wood,[[X,y-1.44,Z,.24],[X,y+2.34,Z,.037]],6)
  if(index===3)for(let k=0;k<5;k++)lock(face,leaf,[[X,y,Z,.19],[X*1.26,y-1.26,Z+k*.25,.12],[X*1.31,y-rng(3,7),Z+k*.26,.03]],4)
  if(index===4)for(let k=0;k<5;k++)ball(face,0xc44122,X+.21*k,y-1,Z+.15*k,.18,.21,.18,5)
  if(!index)rod(body,0x312925,[-1,j*.37,1.08],[-.1,j*.37+.1,1.21],.066)
 }
 bake(body);bake(face);weather(body);weather(face)
 inst(head,canopy,crown,branches,true)
 const limbs=[-1,1].map(k=>{
  const hip=group(p,k*.91,4.7),arm=group(trunk,k*1.79,3.82),upper=group(arm),elbow=group(arm,k*.82,-3,.35)
  lock(hip,wood,[[0,.43,0,.95],[k*.42,-1.87,.33,.78],[k*.25,-4.19,0,.54]],10)
  for(let j=-2;j<=2;j++)lock(hip,wood,[[k*.25,-3.62,0,.45],[.39*j,-4.38,.64,.32],[.63*j,-4.65,1.9-.24*j*j,.07]])
  lock(upper,wood,[[0,.33,0,.78],[k*.76,-1,.25,.65],[k*.82,-3.2,.35,.49]],11)
  lock(elbow,wood,[[0,.27,0,.55],[k*.31,-1.52,.18,.46],[0,-2.5,.96,.59]],10)
  for(let j=-2;j<=2;j++)lock(elbow,wood,[[0,-2.3,.81,.23],[j*.27,-3.28,1.35,.16],[j*.27,-3.56,1.88,.06]])
  bake(hip);bake(upper);bake(elbow);weather(hip);weather(upper);weather(elbow)
  return {hip,arm,elbow}
 })
 if(c.id===22){
  const ground=c.set(u,x)
  ball(ground,0x463d33,0,-4,0,5,4.1,5)
  // Preserve the release point used by the siege physics.
  const grip=group(limbs[0].elbow,0,-2.72,1.37)
  attackTower(c,p,{Crown:head,Trunk:trunk,Reach:limbs[0].arm,Elbow:limbs[0].elbow,Bough:limbs[1].arm},ground,u,Math.sign(x),false,grip)
 }else c.anim.push((v,t)=>{
  const d=(v-u)*c.g.len
  p.visible=d>-105&&d<36
  if(!p.visible)return
  const travel=17*ease(-111,31,d),phase=travel*.88+index
  const f=at(c.g,u+(travel-8)/c.g.len,x-Math.sign(x)*travel*.13)
  p.position.set(f.x,f.y-.12,f.z);p.rotation.y=f.yaw+PI+Math.sign(x)*.19
  trunk.rotation.z=.055*cos(phase);head.rotation.y=.55*Math.sign(x)+.11*sin(t)
  for(const [j,{hip,arm,elbow}] of limbs.entries()){
   const stride=(j?1:-1)*sin(phase)
   hip.rotation.x=.36*stride;arm.rotation.x=-.49*stride;elbow.rotation.x=-.38+.16*stride
  }
 })
}
import * as T from 'three'
import {trees} from './land.js'
import {inst,solid,geometry,model,V} from './kit.js'
// Swept, lobed cross-sections. Carry the tangent frame between rings so
// bark follows the wood even on a fork that bends back over the lane.
function timber(group,mat,controls,n,seed,green=false){
 const p=[],ix=[],colour=[],uv=[]
 const path=new T.CatmullRomCurve3(controls.map(([x,y,z])=>V(x,y,z)))
 const steps=(controls.length-1)*(n>6?3:2),basis=path.computeFrenetFrames(steps,false)
 const length=path.getLength(),wash=new T.Color()
 for(let j=0;j<=steps;j++){
  const t=j/steps,q=path.getPointAt(t),u=t*(controls.length-1),i=Math.min(controls.length-2,Math.floor(u))
  const r=T.MathUtils.lerp(controls[i][3],controls[i+1][3],u-i)
  for(let k=0;k<=n;k++){
   const a=2*PI*k/n,b=a+seed+.6*t
   const g=.82+.11*cos(5*b)+.069*sin(3*b-8*t)+.064*sin(7*a+seed)
   const l=q.clone().addScaledVector(basis.normals[j],r*g*cos(a)).addScaledVector(basis.binormals[j],r*g*sin(a))
   const moss=T.MathUtils.clamp(.8-l.y*.08+.29*sin(b*3)+.14*cos(l.z*3)+.37*(l.y-q.y)/(r+.01),0,1)
   wash.setHex(green?0x849545:0x988475).lerp(new T.Color(0x799336),moss).multiplyScalar((.7+.32*sin(2*b+q.y))*(green?1.42:1.17))
   colour.push(wash.r,wash.g,wash.b)
   p.push(l.x,l.y,l.z);uv.push(k/n*Math.max(1,Math.round(controls[0][3]*1.8)),t*length*.21)
   const m=j*(n+1)+k
   if(k&&j)ix.push(m-n-2,m-n-1,m,m-n-2,m,m-1)
  }
 }
 model(group,geometry(p,ix,uv,colour),mat,0,0,0,false)
}
export function canopy(c){
 const rnd=random(5723),species=trees(),wood=species[0][1],leafSets=[[],[],[]]
 const bark=solid(0xffffff,{map:wood.map||c.maps.wood,normalMap:wood.normalMap||c.maps.wn,vertexColors:true,side:T.DoubleSide})
 const moss=solid(0xa4af62,{map:c.maps.grass,normalMap:c.maps.gn,vertexColors:true,side:T.DoubleSide})
 const floor=[],stumps=[],ferns=[]
 const foliage=group(c.root)
 // Gaps in the foreground correspond to the crossing paths and glades.
 for(const k of [-1,1]){
  let s=rnd(3,9)
  for(;s<c.g.len;s+=rnd(8.2,18.7)){
   const u=s/c.g.len,clearing=k<0&&(u>.055&&u<.444||u>.57&&u<.789)
   const x=k*(clearing?rnd(26,32):rnd(12.8,19.9)),w=rnd(1.11,3.16),h=rnd(11.3,21)+(u>.142&&u<.418?7:0)
   const p=c.site(u,x,-.27),lean=rnd(-3.9,2.4)*k,twist=rnd(-3,3),l=rnd(-1.8,1.8)
   timber(p,bark,[[0,-3,0,w*1.8],[0,1,0,w*1.4],[l,4,twist*.47,w],[lean*.65,h*.64,twist,w*.91],[lean,h,twist*1.2,w*.72],[lean*1.32,h+5,twist,w*.42]],14,s)
   for(let a=0;a<7;a++){
    const phi=a*2.4+u*7,b=rnd(3.3,7.7),X=Math.max(8.3,Math.abs(x)+k*b*cos(phi))*k-x,Z=b*sin(phi)
    const j=a%3?1:.64
    timber(p,a%4?bark:moss,[[l*.47,rnd(1.8,4.17),0,w*.52*j],[X*.44,1.32,Z*.4,w*.61*j],[X*.76,.3,Z*.8,w*.42*j],[X,-.87,Z,.08]],7,a+s)
   }
   for(let i=0;i<4;i++){
    const span=i===0&&!clearing?rnd(10,22):rnd(-9,10),X=lean-k*span,Z=rnd(-9,10),Y=h+rnd(.5,5.1)
    timber(p,bark,[[lean*.63,h*.69,twist,w*.68],[lean,h,twist,w*.56],[(X+lean)*.5,Y-.92,Z*.68,w*.39],[X,Y,Z,w*.22],[X-k*rnd(-3,5),Y+rnd(1,5),Z+2,.06]],9,i+s)
    const end=p.localToWorld(V(X,Y,Z)),b=rnd(.55,.98)
    leafSets[(s*7+i|0)%3].push([end.x,end.y-5.4*b,end.z,b*1.39,b*.86,b*1.4,0xa6b486,rnd(0,6.28)])
    for(let j=0;j<3;j++){
     const a=rnd(.43,.98),x=lean+a*(X-lean),y=h+(Y-h)*a-.45,z=twist+(Z-twist)*a
     const len=Math.min(y-7.9,rnd(1.22,6.5))
     if(len<1)continue
     timber(p,moss,[[x,y+.19,z,.23],[x+.29,y-len*.44,z+.44,.136],[x-.13,y-len,z+.41,.018]],4,x,true)
    }
   }
   bake(p)
  }
  for(let layer=0;layer<3;layer++){
   for(let s=rnd(0,10);s<c.g.len;s+=rnd(8.5,15.5)){
    const f=at(c.g,s/c.g.len,k*rnd(21+layer*12,34+layer*12)+(k<0&&s/c.g.len>.09&&s/c.g.len<.417?-9:0)),b=rnd(1,2.12)
    stumps.push([f.x,f.y-3,f.z,b,b*1.32,b,0x75876f,rnd(0,6.28),rnd(-.19,.19),rnd(-.25,.25)])
   }
  }
  for(let j=0;j<431;j++){
   const s=rnd(0,c.g.len),d=rnd(8.45,26),f=at(c.g,s/c.g.len,k*d),w=Math.min((d-7.2)*.78,rnd(.6,3.7))
   const height=rnd(.43,1.27)*w
   floor.push([f.x,f.y-height*.82-.16,f.z,w,height,w*1.55,j%5?0x8ba455:0x69705a,rnd(0,6.28),.11])
   if(d<17)ferns.push([f.x,f.y-.25,f.z,w*.45,.7+rnd(.1,1.55),w*.45,0x91ae4a,rnd(0,6.28)])
  }
 }
 for(const [i,[stem,b,leaf,paint]] of species.entries()){
  const groves=stumps.filter((v,j)=>j%3===i)
  inst(foliage,stem,b,groves)
  inst(foliage,leaf,paint,groves.concat(leafSets[i]))
 }
 const stone=new T.IcosahedronGeometry(1,1),q=stone.attributes.position
 for(let i=0;i<q.count;i++){
  const v=V().fromBufferAttribute(q,i),r=1+.094*sin(7*v.x+4*v.z)+.09*cos(6*v.y-3*v.x)
  q.setXYZ(i,v.x*r,v.y*r,v.z*r)
 }
 stone.computeVertexNormals()
 inst(foliage,stone,solid(0xb6bf89,{map:c.maps.grass,normalMap:c.maps.sn}),floor)
 // Small fallen branches settle along the trail, beyond the racing line.
 const snags=group(foliage)
 for(let i=0;i<54;i++){
  const k=i%2?1:-1,u=rnd(.02,.98),d=rnd(8.6,12.1),r=rnd(.16,.67)
  const a=at(c.g,u,k*d,-.04)
  const stump=group(snags,a.x,a.y,a.z)
  stump.rotation.y=a.yaw+rnd(-.42,.42)
  timber(stump,i%3?bark:moss,[[0,-.18,-3,r*.8],[.18,.21,0,r],[k*1.3,.1,2.13,r*.69],[k*2.42,-.17,3,.04]],6,i)
 }
 bake(snags)
 const verts=[],uv=[],ix=[]
 for(let i=0;i<10;i++){
  const a=i*2.4,r=rnd(.51,1.5)
  for(let j=0;j<6;j++){
   const f=j*.2,w=sin(f*PI)*.157,y=1.2*f-.7*f*f+rnd(.11,.28)*f
   for(const k of [-1,1]){verts.push(r*f*cos(a)-w*k*sin(a),y,r*f*sin(a)+w*k*cos(a));uv.push((k+1)/2,f)}
   const n=verts.length/3-1
   if(j)ix.push(n-3,n-1,n,n-3,n,n-2)
  }
 }
 inst(foliage,geometry(verts,ix,uv),solid(0x98af68,{map:c.maps.grass,side:T.DoubleSide}),ferns)
 // Patches of sky through the canopy light the moss and path.
 for(const [u,x,h] of [[.106,3,9],[.309,-6,12],[.548,4,10],[.737,-4,8],[.9,3,11]]){
  const light=new T.PointLight(0xffedab,174,22,1.53)
  c.site(u,x,h).add(light)
  const glow=new T.ShaderMaterial({
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
   vertexShader:`varying vec2 v; varying float depth;
    void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);depth=-p.z;gl_Position=projectionMatrix*p;}`,
   fragmentShader:`varying vec2 v;varying float depth;
    void main(){
     float x=(v.x-.5)*2.;
     float edge=pow(max(0.,1.-abs(x)/(1.-v.y*.51)),2.);
     float dust=.55+.17*cos(x*19.)+.14*sin(x*59.)+.11*cos(x*98.);
     float a=edge*dust*smoothstep(.0,.25,v.y)*(1.-smoothstep(.59,1.,v.y))*smoothstep(2.,17.,depth);
     gl_FragColor=vec4(.93,.89,.65,a*.235);
    }`
  })
  const beam=new T.Mesh(new T.PlaneGeometry(15,27),glow)
  beam.rotation.z=x<0?-.43:.54
  c.site(u,x*.58,8.3).add(beam)
 }
}
