import * as T from 'three'
import {frame,clamp,ease,TAU,mix,windowed} from './route.js'
import {lock} from './sculpt.js'
import {geometry,model,solid,inst,glow,group,bake} from './kit.js'
const {sin,cos,abs,hypot,min,max}=Math

// The lip, foundations and underside are a single swept profile. Where a
// second lane passes below, lift the intrados to the local clearance height.
export function terraces({g,root,maps}){
 const city=g.id===29,lava=g.id===33
 const pos=[],ix=[],uv=[],col=[],lower=[],lamps=[]
 for(let s=g.start;s<=g.end;s+=2)lower.push(frame(s))
 const W=city?11.24:lava?10.17:8.61
 const mat=solid(city?0xe1d4bb:lava?0x715147:0x726873,{vertexColors:true,map:lava?maps.dirt:maps.stone,normalMap:lava?maps.dn:maps.sn,side:T.DoubleSide})
 for(let s=g.start;s<=g.end;s++){
  const strip=2*Math.floor((s-1-g.start)*.5)+g.start+1
  // Survey all lanes under a perpendicular section, including oblique crossings.
  const f=frame(s)
  let depth=city?82:lava?62:46
  if(!city)for(const q of lower){
   if(f.y-q.y<7||abs(q.s-s)<48)continue
   const d=hypot(f.x-q.x,f.z-q.z)
   if(d>27)continue
   depth=min(depth,f.y-q.y-8.43+max(0,d-W-10)**2)
  }
  depth=max(2.39,depth)
  const profile=[[-7.45,-.09],[-W,city?-.14:lava?-1.56:-2.08],[-W,-depth],[0,-depth],[W,-depth],[W,city?-.14:lava?-1.56:-2.08],[7.45,-.09]]
  for(let [i,[x,y]] of profile.entries()){
   const h=frame(s,x,y),j=pos.length/3
   pos.push(h.x,h.y,h.z);uv.push((abs(x)+y)/6,s/6)
   const shade=(city?1:lava?.8:.72)+.067*cos(i+2.51*s)
   col.push(shade,shade,shade)
   if(i&&s>g.start&&!(g.id===22&&abs(strip-g.b)<9)){
    const a=j-profile.length;ix.push(a-1,a,j,a-1,j,j-1)
   }
  }
  if(g.id===22&&(s-g.start)%9===0&&abs(s-g.b)>11){
   for(let k of [-1,1]){
    const q=frame(s,k*8.14,.59)
    lamps.push([q.x,q.y,q.z,.38,.19,1.96,0xffffff,q.yaw,q.pitch])
   }
  }
 }
 model(root,geometry(pos,ix,uv,col),mat,0,0,0,false)
 inst(root,new T.BoxGeometry(),glow(0xe77c33),lamps)
 if(lava){mountain(g,root,maps,lower);basalt(g,root,lower)}
}

// The caldera is open at the middle. Cut the spiral out of the flank
// using the bank and height of both switchbacks, not a single flat floor.
function mountain(g,root,maps,lower){
 const pos=[],ix=[],uv=[],col=[],rocks=[],N=160
 const {x:cx,y:cy,z:cz}=g.centre
 const dark=solid(0xffffff,{map:maps.dirt,normalMap:maps.dn,vertexColors:true,side:T.DoubleSide})
 for(let j=0;j<=64;j++)for(let i=0;i<=N;i++){
  const a=i*TAU/N,v=sin(a*11+sin(a*3))+.45*cos(23*a)+.33*sin(41*a)
  const r=(j===0?14.4:j===1?16.8:j<39?17.65+(j-2)*1.2:61+3*(j-38))+.38*v
  const x=cx+r*cos(a),z=cz+r*sin(a)
  const shelf=ease(.48,.91,-sin(a))
  const flutes=sin(9*a+.049*r+sin(5*a))+.6*cos(17*a+.13*r)+.44*sin(39*a-.08*r)+.28*cos(71*a+.17*r)
  const noise=sin(x*1.7+cos(z))*.49+.48*cos(2.4*z+x)
  let y=cy+max(-21,45-1.47*(r-17))+flutes*mix(2.7,3.5,shelf)+noise
  if(j<2)y=cy+22+8*j
  if(j>=2&&r<22)y+=4.4*(1-shelf)
  let cap=Infinity
  for(const q of lower){
   const dx=x-q.x,dz=z-q.z
   if(abs(dx)>22||abs(dz)>22)continue
   const d2=dx*dx+dz*dz
   if(d2>484)continue
   const lateral=clamp(dx*cos(q.yaw)-dz*sin(q.yaw),-8,8)
   cap=min(cap,q.y+Math.tan(q.bank)*lateral-1.24+max(0,Math.sqrt(d2)-8.4)**2*.63)
  }
  y=min(y,cap)
  if(j>=2&&r<22&&shelf>.45)y=min(y,cy+36.1+noise)
  if(j===2)y=min(y,cy+35+1.38*flutes)
  if(j===3)y=min(y,cy+37+1.67*flutes)
  const m=pos.length/3
  pos.push(x,y,z);uv.push(i/7,(y+r*.62)/8)
  const c=.16+.11*(.5+.5*sin(y*.82+r*.15+noise))+.04*flutes,heat=j<=2?.65:j===3?.19:0
  col.push(c*1.29+heat,c*.89+heat*.148,c*.86)
  if(i&&j)ix.push(m-N-2,m-N-1,m,m-N-2,m,m-1)
  if(j>6&&j<42&&i%3===j%3&&cap>y+2.4)rocks.push([x,y-1.1,z,1.74,2.64+noise,1.81,0x503b37,a,.4*noise,noise])
 }
 model(root,geometry(pos,ix,uv,col),dark,0,0,0,false)
 inst(root,new T.DodecahedronGeometry(),solid(0xffffff,{flatShading:true}),rocks)
}

// Fluted basalt spills over the cut face, with hot veins in the cracks.
function basalt(g,root,lower){
 const sills=[],scree=[],seams=group(root),hot=glow(0xff580e,1.68)
 const shard=new T.IcosahedronGeometry(1,1),points=shard.attributes.position
 for(let i=0;i<points.count;i++){
  const x=points.getX(i),y=points.getY(i),z=points.getZ(i)
  const r=1+.15*sin(x*4+y*7-z*5)+.09*cos(z*3+y*13)
  points.setXYZ(i,r*x,r*y,r*z)
 }
 shard.computeVertexNormals()
 for(let i=0;i<g.len;i++){
  const u=i/g.len,s=g.start+i
  for(let k of [-1,1]){
   const d=8.33+.54*cos(i*2.28+k),f=frame(s,k*d)
   const r=.11+.25*sin(i*7.91)**2
   scree.push([f.x,f.y+.21+.18*cos(i*1.37),f.z,r*1.21,r*1.32,r*1.63,i%3?0x422f2d:0x81513a,i,cos(i)])
   if(i%2===0&&u<.81&&!(k<0&&u>.625)){
    const rock=frame(s,k*(10.26+.94*sin(i)))
    const h=.9+1.72*sin(i*.35)**2
    sills.push([rock.x,rock.y-.86,rock.z,1.8,h,2.18,i%4?0x493831:0x664538,i,.34*cos(i),.09])
   }
  }
  if(u<.126||u>.488||i%2)continue
  const left=frame(s,-11.34-.71*sin(i))
  const height=6.76+1.67*sin(i*.32)+.96*cos(i*1.23)
  sills.push([left.x,left.y+height*.68,left.z,2.37,height*1.44,2.68,0x503a38,left.yaw,.023*cos(i),-.095])
  if(i%10===0){
   const pts=[]
   for(let j=0;j<16;j++){
    const f=frame(s+.36*sin(j*.79)+.117*j,-7.62-.19*cos(i+j*.51),.29+j*height*.109)
    pts.push([f.x,f.y,f.z,.031+.104*sin(j*3.54+i)**2])
   }
   lock(seams,hot,pts,5)
  }
 }
 // Join the outgoing ridge to the approach. Open the tunnel only where
 // the first and second passes run beneath the high road.
 for(let i=0;i<120;i+=2){
  const s=g.end-i,f=frame(s)
  if(f.z<g.centre.z)continue
  const distance=min(abs(f.z-g.centre.z-47),abs(f.z-g.centre.z-33))
  const height=distance>17?30:4.46+distance*.27
  for(let k of [-1,1]){
   const q=frame(s,k*(10+1.33*cos(i)))
   if(i<48||lower.some(t=>q.y-t.y>6&&hypot(q.x-t.x,q.z-t.z)<12&&q.y-t.y<height*2.33+10))continue
   sills.push([q.x,q.y-height+1.12,q.z,3.54,height,3.13,0x573431,i,.042*sin(i),.023])
  }
 }
 inst(root,shard,solid(0xffffff,{flatShading:true}),sills)
 inst(root,new T.IcosahedronGeometry(),solid(0xffffff),scree)
 bake(seams)
}
