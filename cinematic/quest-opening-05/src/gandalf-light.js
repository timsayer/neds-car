import * as T from 'three'
// Soft illumination, rotating pointed rays, a pulse front and moving embers.
// The effects are evaluated on the animation clock, even during a scrub.
export function staffLight(body,{room=false}={}){
 const tip=body.getObjectByName('StaffTip'),focus=body.getObjectByName('Focus')
 const effect=new T.Group();tip.add(effect)
 const c=document.createElement('canvas');c.width=c.height=256
 const ctx=c.getContext('2d'),gradient=ctx.createRadialGradient(128,128,0,128,128,128)
 for(const [x,a] of [[0,1],[.065,.98],[.13,.81],[.27,.36],[.49,.116],[.82,.028],[1,0]])gradient.addColorStop(x,'rgba(255,255,255,'+a+')')
 ctx.fillStyle=gradient;ctx.fillRect(0,0,256,256)
 const tex=new T.CanvasTexture(c)
 function lamp(color){
  const sprite=new T.Sprite(new T.SpriteMaterial({map:tex,color,blending:T.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false}))
  effect.add(sprite);return sprite
 }
 const aura=lamp(0x439cff),heart=lamp(0xe3ffff),streak=lamp(0x98eaff)
 const light=new T.PointLight(0x8adfff,0,room?2.8:22,1.68);effect.add(light)
 const vertices=[],alpha=[]
 for(let j=0;j<18;j++){
  let a=j*Math.PI/9,d=j%3?.32:.595,w=j%3?.009:.015
  d*=1+.16*Math.sin(j*32.356)
  vertices.push(-w*Math.sin(a),w*Math.cos(a),0,d*Math.cos(a),d*Math.sin(a),0,w*Math.sin(a),-w*Math.cos(a),0)
  alpha.push(.77,1,1,1,.04,.25,.9,0,.68,.95,1,1)
 }
 const rays=new T.BufferGeometry()
 rays.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 rays.setAttribute('color',new T.Float32BufferAttribute(alpha,4))
 const mat=new T.MeshBasicMaterial({transparent:true,vertexColors:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,toneMapped:false})
 const fan=new T.Mesh(rays,mat);effect.add(fan)
 const wave=new T.Mesh(new T.RingGeometry(.979,1,64),new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide,color:0x83dfff,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}))
 effect.add(wave)
 const spark=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xc8faff,toneMapped:false,blending:T.AdditiveBlending,transparent:true,depthWrite:false}),54)
 spark.frustumCulled=false;effect.add(spark)
 const m=new T.Object3D()
 return (clock,progress,active)=>{
  let k=active?Math.max(0,Math.min(1,focus.scale.x)):0
  effect.visible=k>.006
  if(!effect.visible)return
  const p=clock*6.28318,b=.85+.117*Math.sin(1.85*p)+.06*Math.cos(3*p)
  light.intensity=(room?2.64:104)*k*b
  aura.scale.setScalar(1.24*k*b);aura.material.opacity=.91
  heart.scale.setScalar(.49*k);heart.material.opacity=.96
  streak.scale.set(2.55*k*b,.042*k,1);streak.material.rotation=.15*Math.cos(.55*p)
  fan.scale.setScalar(.94*k*b);fan.rotation.set(.19*Math.sin(p),.25*Math.cos(p),p*.163)
  mat.opacity=k*.9
  let u=(clock*1.66)%1
  wave.scale.setScalar((.1+.51*u)*k);wave.material.opacity=(1-u)**2*.65
  wave.rotation.set(.42*Math.sin(p*.5),.43*Math.cos(p*.53),.11)
  for(let i=0;i<54;i++){
   const t=(i*.618034+clock*(.64+.09*(i%5)))%1,a=i*2.4+clock*1.23+t*1.52
   const r=(.07+.42*t)*k,sz=(.003+.0012*(i%6))*Math.sin(Math.PI*t)*k
   m.position.set(Math.cos(a)*r,.38*t*t+.65*r*Math.sin(a),.71*r*Math.sin(3.71*i+t))
   m.scale.set(sz,sz*(1+2*t),sz);m.rotation.z=a;m.updateMatrix();spark.setMatrixAt(i,m.matrix)
  }
  spark.instanceMatrix.needsUpdate=true
 }
}
