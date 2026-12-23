import * as T from 'three'
// Pass the StaffTip bone, then call the returned function with normalised StaffRaise time.
export function staffLight(tip){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=256
 const ctx=canvas.getContext('2d'),gradient=ctx.createRadialGradient(128,128,0,128,128,128)
 for(const [r,c] of [[0,'#ffffff'],[.08,'#fffffe'],[.19,'#b0ecffba'],[.41,'#67ccff51'],[.75,'#67bcff15'],[1,'#639bff00']])gradient.addColorStop(r,c)
 ctx.fillStyle=gradient;ctx.fillRect(0,0,256,256)
 const map=new T.CanvasTexture(canvas)
 const glow=new T.PointLight(0xa7eaff,0,2.7)
 const burst=new T.Group();tip.add(glow,burst)
 const shine=(parent,c=0xffffff)=>{
  const s=new T.Sprite(new T.SpriteMaterial({map,color:c,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
  parent.add(s);return s
 }
 const halo=shine(burst),spark=shine(burst),rays=[shine(burst),shine(burst),shine(burst)]
 spark.material.depthTest=false
 const geometry=new T.BufferGeometry(),positions=new T.BufferAttribute(new Float32Array(96),3)
 const sizes=new T.BufferAttribute(new Float32Array(32),1)
 geometry.setAttribute('position',positions);geometry.setAttribute('size',sizes)
 const fireflies=new T.Points(geometry,new T.ShaderMaterial({
  uniforms:{map:{value:map}},transparent:true,blending:T.AdditiveBlending,depthWrite:false,
  vertexShader:`attribute float size; void main(){
   vec4 pos=modelViewMatrix*vec4(position,1.);
   gl_Position=projectionMatrix*pos;
   gl_PointSize=clamp(480.*size*length(modelMatrix[0].xyz)/max(.1,-pos.z),1.,18.);
  }`,fragmentShader:`uniform sampler2D map;void main(){gl_FragColor=texture2D(map,gl_PointCoord)*vec4(.72,.96,1.,1.);}`
 }))
 fireflies.frustumCulled=false;burst.add(fireflies)
 return u=>{
  const k=Math.min(1,Math.max(0,(u-.13)*4.2),Math.max(0,(.91-u)*5)),flash=Math.exp(-Math.pow((u-.48)*19,2))
  const wave=1+.083*Math.sin(52*u)+.031*Math.cos(78*u)
  glow.intensity=k*(1.7*wave+flash*2.2)
  burst.visible=k>0
  if(!burst.visible)return
  halo.scale.setScalar(k*(.77*wave+.63*flash))
  spark.scale.setScalar(k*(.24+.1*flash))
  rays.forEach((s,i)=>{s.material.rotation=i*1.047+.5*u;s.scale.set(k*(i===0?1.38:.71)*(.85+flash),.027+.02*flash,1);s.material.opacity=k*.74})
  for(let i=0;i<32;i++){
   const a=i*2.4+u*8,t=(u*2.8+i*.379)%1,r=t*(.24+.11*Math.sin(i))
   positions.setXYZ(i,Math.cos(a)*r,.49*t-.09+t*.13*Math.cos(i*5),Math.sin(a)*r)
   sizes.setX(i,k*(.028+.024*Math.sin(i+2))*(1-t))
  }
  positions.needsUpdate=sizes.needsUpdate=true
 }
}
