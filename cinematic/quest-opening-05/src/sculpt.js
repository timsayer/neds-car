import * as T from 'three'
import {geometry,model,mat} from './kit.js'
// Horizontal profiles [height, half width, half depth, fore/aft, side].
// Slight periodic fluting makes a continuous pleated surface.
export function form(parent,c,rows,n=16,fold=0,freq=9){
 const pos=[],ix=[],uv=[]
 for(const [i,[y,w,d,z=0,x=0]] of rows.entries())for(let j=0;j<n;j++){
  const a=j*2*Math.PI/n, r=1+fold*Math.cos(a*freq+.17*i)
  pos.push(x+w*Math.sin(a)*r,y,z+d*Math.cos(a)*r)
  uv.push(j/n,i/rows.length)
  const k=i*n+j,l=i*n+(j+1)%n
  if(i)ix.push(k-n,l-n,k,k,l-n,l)
 }
 for(let j=1;j<n-1;j++){
  const k=n*(rows.length-1)
  ix.push(0,j+1,j,k,k+j,k+j+1)
 }
 return model(parent,geometry(pos,ix,uv),mat(c))
}
// Taper along a centreline, retaining the preceding ring's orientation.
export function lock(p,c,points,n=6){
 const pos=[],ix=[],v=points.map(pt=>new T.Vector3(...pt)),up=new T.Vector3(1,0,0)
 for(let i=0;i<v.length;i++){
  const dir=v[Math.min(i+1,v.length-1)].clone().sub(v[Math.max(0,i-1)]).normalize()
  if(Math.abs(dir.dot(up))>.98)up.set(0,0,1)
  if(Math.abs(dir.dot(up))>.98)up.set(0,1,0)
  const y=dir.clone().cross(up).normalize()
  up.crossVectors(y,dir).normalize()
  for(let j=0;j<n;j++){
   const a=j*2*Math.PI/n,r=points[i][3]
   pos.push(...v[i].clone().addScaledVector(up,r*Math.cos(a)).addScaledVector(y,r*Math.sin(a)).toArray())
   const k=i*n+j,l=i*n+(j+1)%n
   if(i)ix.push(k-n,l-n,k,k,l-n,l)
  }
 }
 // Mapped stone bands share batches with parametrised surfaces. Supply
 // one UV per vertex so the next mesh begins at the correct offset.
 let uv
 if(c?.map||c?.normalMap){
  uv=[]
  for(let i=0;i<points.length;i++)for(let j=0;j<n;j++)uv.push(j/n,i/(points.length-1))
 }
 return model(p,geometry(pos,ix,uv),mat(c))
}
