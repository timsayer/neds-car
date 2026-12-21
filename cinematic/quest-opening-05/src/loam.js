import {frame,clamp,ease} from './route.js'
import {geometry,model,solid,random,inst} from './kit.js'
import {mud} from './opening.js'
import * as T from 'three'
// A shaped surface replaces the plain strip. Scalloped hollows are shallow
// enough for the tyres. No invisible obstacles or extra handling penalties.
export function pondLane(parent,maps,start,end){
 const rng=random(1638),p=[],uv=[],ix=[],rgb=[],grit=[],holes=[]
 const {sin,cos,abs,exp}=Math
 for(let s=start+5;s<end-3;s+=rng(3.6,7.2)){
  const x=rng(-5.85,5.85),r=rng(.53,1.46)
  holes.push([s,x,r,r*rng(.73,1.92)])
 }
 const cols=64,rows=(end-start)*4
 for(let j=0;j<=rows;j++){
  const s=start+j/4,fade=ease(0,3,Math.min(s-start,end-s))
  const local=holes.filter(h=>abs(s-h[0])<4)
  for(let i=0;i<=cols;i++){
   const x=7.6*(1-.084*mud(s))*(2*i/cols-1)
   const wave=.15*sin(s*.22)+.081*sin(s*.71)
   const rut=exp(-((abs(x-wave)-1.74)**2)/.13)+.52*exp(-((abs(x+wave)-4.36)**2)/.3)
   const speck=.043*sin(4.45*x+3.16*s)+rng(-.052,.052)
   const tone=.15*sin(x*.92+s*.29)+.083*sin(2.41*x-s*.67)+speck
   let bed=.018*tone-.024*rut,dip=0,lip=0
   for(const [a,b,w,d] of local){
    const r=Math.hypot((x-b)/w,(s-a)/d)+speck*.75
    dip=Math.max(dip,1-ease(.28,1,r));lip=Math.max(lip,exp(-((r-.96)**2)/.028))
   }
   const height=fade*(bed-.081*dip+.033*lip)
   const f=frame(s,x,height)
   p.push(f.x,f.y,f.z);uv.push(x/3.63,s/4.17)
   const shade=clamp(.91+tone-.21*rut-.57*dip+.17*lip,.27,1.25)
   rgb.push(shade*(1.08-.22*dip),shade*(.97+.24*tone),shade*(.84+.39*dip))
   const k=j*(cols+1)+i
   if(i&&j)ix.push(k-cols-2,k-cols-1,k,k-cols-2,k,k-1)
   if(rng()<(lip>.4?.134:abs(x)>5.8?.042:.005)){
    const a=rng(.033,.118)
    grit.push([f.x,f.y+.006,f.z,a,.42*a,1.42*a,rng()>.5?0x9e775b:0x60402e,rng(0,6)])
   }
  }
 }
 model(parent,geometry(p,ix,uv,rgb),solid(0xc6875c,{map:maps.dirt,normalMap:maps.dn,side:T.DoubleSide,vertexColors:true,roughness:.81}),0,0,0,false)
 inst(parent,new T.IcosahedronGeometry(1),solid(0xffffff),grit)
}
