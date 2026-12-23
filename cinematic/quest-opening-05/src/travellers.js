// The departure uses the game's own jointed GLBs. Remove only the rigid
// outer clothing from a private copy, leaving the council and cart intact.
import * as T from 'three'
import {group,ball,rod,merge} from './kit.js'
import {plantFeet} from './feet.js'
import {ease,windowed} from './route.js'
const {sin,cos,PI}=Math
const dyes=[0x326659,0x79523e,0x794365,0x547482,0x234639,0x647387,0x355943,0x293c66,0x376082]
export function runnerModel(models,key){
 const id='running-'+key
 if(!models[id]){
  const copy=models[key].clone(true),drop=[]
  copy.traverse(o=>{
   if(!o.isMesh)return
   if(o.parent.name==='Cape'||key==='grey-wanderer'&&(
    o.parent.name==='Torso'&&/wool cloak|woven coat/.test(o.material.name)||
    o.material.name.startsWith('Beard')))drop.push(o)
  })
  drop.forEach(o=>o.removeFromParent())
  models[id]=copy
 }
 return models[id]
}

// Grids share vertices along the folds. A pinned top row follows the
// shoulders and each row below responds later to the same gust.
function cloth(parent,n,m,colour,paint){
 const g=new T.BufferGeometry(),ix=[],rgb=[],base=new T.Color(colour)
 const pos=new T.BufferAttribute(new Float32Array((n+1)*(m+1)*3),3).setUsage(T.DynamicDrawUsage)
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const a=j*(n+1)+i,b=a+n+1
  if(j<m&&i<n)ix.push(a,b,a+1,b,b+1,a+1)
  const c=base.clone().multiplyScalar(.81+.24*j/m+.14*cos(10*PI*i/n))
  if(i===0||i===n||j===m)c.lerp(new T.Color(0xc3a981),.47)
  rgb.push(c.r,c.g,c.b)
 }
 g.setIndex(ix);g.setAttribute('position',pos);g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.97,side:T.DoubleSide}))
 mesh.frustumCulled=false;mesh.castShadow=true;parent.add(mesh)
 return (t,step)=>{
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++)paint(pos,j*(n+1)+i,2*i/n-1,j/m,t,step)
  pos.needsUpdate=true;g.computeVertexNormals()
 }
}
function mantle(torso,i,wizard){
 const len=wizard?1.12:i>3?.83:.65
 return cloth(torso,24,13,dyes[i],(p,id,u,v,t)=>{
  const phase=6*t-5*v+i*.7,pleat=cos(5*PI*u+.4*sin(phase))
  const side=u*(.251+v*.163)+.074*v*v*sin(phase)
  const aft=-.177+.22*u*u-.12*v-.63*v*v+(.027+.031*v)*pleat+.065*v*sin(phase+u*3)
  const y=.237-.072*u*u-len*v+.067*v*v*sin(phase+u*2)+.015*pleat*v
  p.setXYZ(id,side,y,aft)
 })
}
function robes(torso){
 return cloth(torso,36,16,0x788492,(p,id,u,v,t,step)=>{
  const a=u*(PI-.035-.24*v*v),r=.173+.16*v+.026*cos(a*11+.46*sin(t*6-v*5))
  const sway=.094*step*v*v
  p.setXYZ(id,r*sin(a)+.036*v*sin(t*5-v*4),.105-1.006*v+.052*v*sin(3*a-t*6),
   r*cos(a)-.158*v*v+sway*sin(a)+.038*v*sin(4*a-t*5))
 })
}
// Tapered, independently waving locks curve out around the collar.
// One draw for the beard, one for the longer hair behind the hat.
function locks(head,back){
 const geo=new T.BufferGeometry(),idx=[],rgb=[],rows=10,sides=5,count=back?15:17
 const attr=new T.BufferAttribute(new Float32Array(count*(rows+1)*sides*3),3).setUsage(T.DynamicDrawUsage)
 for(let k=0;k<count;k++)for(let j=0;j<=rows;j++)for(let l=0;l<sides;l++){
  const a=(k*(rows+1)+j)*sides+l,b=a-l+(l+1)%sides
  if(j<rows)idx.push(a,b,b+sides,a,b+sides,a+sides)
  const light=(back?.36:.55)+.22*cos(k*3.9)+.19*j/rows
  rgb.push(.98*light,light,1.03*light)
 }
 geo.setIndex(idx);geo.setAttribute('position',attr);geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 const hair=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}))
 hair.frustumCulled=false;head.add(hair)
 return t=>{
  let id=0
  for(let k=0;k<count;k++){
   const u=k*2/(count-1)-1,side=u<0?-1:1
   for(let j=0;j<=rows;j++){
    const v=j/rows,w=sin(7*t-5*v+k*.65),r=(.034+.008*cos(k))*(1-v*.97)
    const x=back?.183*u+.058*v*w:u*.125+side*.185*ease(.08,.69,v)+.041*v*w
    const y=(back?.223:.068+.061*u*u)-v*((back?.74:.66)-.129*u*u+.077*sin(4*k))+.046*v*w
    const z=back?-.162-.42*v*v+.05*u*u:.186+.145*sin(PI*v)-.61*v**3+.04*v*w
    for(let l=0;l<sides;l++){
     const a=2*PI*l/sides
     attr.setXYZ(id++,x+r*cos(a),y-.46*r*v*sin(a),z+r*sin(a))
    }
   }
  }
  attr.needsUpdate=true;geo.computeVertexNormals()
 }
}
export function outfit(fig,i,k){
 if(fig.sample)return (t,progress)=>{
  const look=windowed(progress,-.053,.012,.032)
  fig.body.rotation.y=PI+.34*k*look
  fig.joint('Head').rotation.y+=k*.38*look
  // The running clip includes a flight phase. Keep the animated root height.
 }
 const wizard=i===5,torso=fig.joint('Torso'),head=fig.joint('Head')
 const parts=[mantle(torso,i,wizard)],trim=group(torso)
 ball(trim,dyes[i],0,.215,-.092,.269,.098,.131,15)
 for(const s of [-1,1]){
  rod(trim,0xb59562,[s*.22,.209,.02],[0,.115,.18],.012)
 }
 ball(trim,0xb6934b,0,.115,.18,.037,.037,.016)
 if(wizard)parts.push(robes(torso),locks(head,true),locks(head,false))
 else{
  const pack=group(trim,0,.099,-.215)
  rod(pack,0x88583b,[-.185,0,0],[.185,0,0],.074,12)
  for(const s of [-1,1])rod(pack,0x493324,[s*.108,0,0],[s*.137,0,0],.079,12)
 }
 merge(trim)
 return (t,progress)=>{
  const phase=t*(wizard?6.4:8.3+.18*i)+i*2.44,step=sin(phase)
  const look=windowed(progress,-.053,.012,.032)
  fig.pose('Torso',.105+.032*cos(phase*2),-.123*step+.34*k*look,.033*step)
  fig.pose('Head',-.085+.034*sin(phase*2),.18*step+k*(wizard?1.28:.89)*look)
  fig.body.rotation.y=PI+.27*k*look
  for(const side of [-1,1]){
   const suffix=side>0?'R':'L',swing=side*step,staff=wizard&&side>0
   fig.pose('Thigh'+suffix,-.58*swing)
   fig.pose('Shin'+suffix,.79*Math.max(0,side*cos(phase))+.1)
   fig.pose('UpperArm'+suffix,staff?-.19+.11*swing:.59*swing,0,side*.19)
   fig.pose('Forearm'+suffix,staff?-.12:-.81)
  }
  plantFeet(fig,.042*Math.abs(step))
  for(const move of parts)move(t,step)
 }
}
