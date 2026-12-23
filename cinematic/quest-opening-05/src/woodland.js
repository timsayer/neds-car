import * as T from 'three'
import {V,group,bake,inst,solid,rod,random,glow,model} from './kit.js'
import {frame,at,PI,TAU} from './route.js'
import {clearance,trees} from './land.js'
const {sin,cos,hypot}=Math

// A woodland floor, a high layer of interlocking boughs and receding stands
// of trees. Distances are checked against *all* sides of the return climb.
export function woodland(c){
 const {root,id,g,maps,anim}=c
 const rand=random(823*id),garden=id===4
 const banks=group(root),cells=new Map(),trunks=[],leaves=[],grass=[],berries=[],stones=[],floor=[],light=[]
 const wood=solid(0x886744,{map:maps.wood,normalMap:maps.wn})
 const occupied=[]
 function tree(x,h,z,size,loft,far=false){
  const d=clearance(x,z)
  if(d<(far?26.8:10.9)||occupied.some(([xx,zz])=>hypot(x-xx,z-zz)<(far?4.9:4.1)))return
  if(garden){
   const f=at(g,.497),forward=(x-f.x)*sin(f.yaw)+(z-f.z)*cos(f.yaw)
   if(Math.abs(forward)<15&&hypot(x-f.x,z-f.z)<32.4)return
   if(hypot(x-g.centre.x,z-g.centre.z)<32)return
   // The rise above the brook doubles back. Root the trees on the lower
   // grade, but keep the crowns clear of the upper carriageway too.
   let low=1e4,high=-1e4,closest=1e4
   for(let s=g.start-10;s<=g.end+17;s+=2){
    const p=frame(s),D=hypot(p.x-x,p.z-z)
    if(D<closest){closest=D;h=p.y-1.65}
    if(D<22){low=Math.min(low,p.y);high=Math.max(high,p.y)}
   }
   if(high>low-1){
    h=Math.min(h,low-1.68)
    loft=high-h+5.88
   }
  }else if(d<22)loft+=2.39
  occupied.push([x,z])
  const i=Math.floor(rand(0,3)),key=10000*Math.floor(x/81)+10*Math.floor(z/81)+i
  const y=h+loft
  if(far){
   const a=size*1.11
   trunks.push([x,h+4*a,z,.48*a,18*a,.53*a,0x493622])
   for(let j=0;j<5;j++){
    const r=rand(2.83,4.72)*a
    leaves.push([x+a*2.31*cos(2.41*j),h+(8+j)*a,z+a*2.18*sin(2.41*j),r,1.55*r,1.11*r,[0x2d512a,0x385936,0x486331,0x527935,0x617f36][j],j])
   }
   return
  }
  const large=d<19.9
  if(!cells.has(key))cells.set(key,{i,stems:[],tops:[]})
  const cell=cells.get(key),a=rand(0,TAU)
  const s=Math.min(size,.67+.059*(d-11))
  const plant=[x,y,z,s,s*rand(1.09,1.39),s,0xffffff,a]
  const f=garden?[0xb2d485,0xa0b36a,0xd4d27c,0xf0e391]:[0x688869,0x789573,0x5b764d,0x96aa5b]
  cell.stems.push(plant);cell.tops.push([...plant.slice(0,6),f[occupied.length%4],a])
  // Thick rooted boles extend below the terrain, even beside the raised ramp.
  trunks.push([x,y-loft/2-3.09,z,(.92+i*.129)*s,loft+6.42,(.96+i*.129)*s,i%2?0x392d1b:0x473421,a])
  if(large&&(!garden||loft<9)){
   for(let j=0;j<5;j++){
    const b=a+j*TAU/5,extent=Math.min(rand(1.61,3.65),d-7.6)
    rod(banks,wood,[x,h+2.4,z],[x+extent*cos(b),h-.82,z+extent*sin(b)],rand(.32,.61))
   }
   for(let j=0;j<9;j++){
    const r=rand(.48,1.19),a=j*2.4
    stones.push([x+2.12*cos(a),h-.28,z+2.12*sin(a),r,r*rand(.49,1.12),r,rand()<.52?0x455432:0x455d25,a])
   }
  }
 }
 if(garden){
  const {x,y,z}=g.centre
  for(let n=0;n<4;n++){
   const count=[38,48,47,72][n]
   for(let j=0;j<count;j++){
    const a=TAU*(j+rand(-.3,.3))/count,r=[38.3,45.9,56,71][n]+rand(-1.96,2.68)
    const xx=x+r*cos(a),zz=z+r*sin(a)
    const ground=y+Math.max(0,Math.min(11,(xx-x)*.113+(zz-z)*.12))
    tree(xx,ground,zz,rand(1.12,1.72)+n*.14,3.3,n===3)
   }
  }
  // Lower branches knit together above the brook and the gentle rise.
  for(let n=0;n<22;n++){
   const u=.604+n*.021,k=n%2?1:-1
   const a=at(g,u,k*12.74,-2.3),b=at(g,u,k*8.9,10.7),tip=at(g,u,k*2.98,13.7+.8*sin(n))
   if(clearance(a.x,a.z)<10.5)continue
   rod(banks,wood,[a.x,a.y,a.z],[b.x,b.y,b.z],.94,9)
   rod(banks,wood,[b.x,b.y,b.z],[tip.x,tip.y,tip.z],.47)
   const key=920001+n%2
   if(!cells.has(key))cells.set(key,{i:n%2,stems:[],tops:[]})
   cells.get(key).tops.push([tip.x,tip.y-2.4,tip.z,1.14,.64,1.26,n%2?0x577542:0x779451,n])
  }
  for(let i=0;i<118;i++){
   const f=at(g,i<22?rand(.001,.17):rand(.631,1.069),(i%2?1:-1)*rand(11.53,36.18))
   if(hypot(f.x-x,f.z-z)>29)tree(f.x,f.y-2,f.z,rand(1,1.64),3.9)
  }
 }else{
  for(let i=0;i<277;i++){
   const u=(i+.19)/277,k=i%2?1:-1,ring=i%5
   const f=at(g,u,k*[rand(10.74,14),rand(15.2,21),rand(21,36),rand(37,49),rand(50,72)][ring])
   if(k===1&&ring<2&&u>.357&&u<.615)continue
   tree(f.x,f.y-1.28,f.z,rand(1.04,1.43),ring<2?4.9:1.9,ring>2)
  }
  // Arching crowns overhead. Keep the driving line beneath the branches.
  for(let i=0;i<21;i++){
   const k=i%2?1:-1,u=(i+.32)/21
   if(k>0&&u>.41&&u<.63)continue
   const a=at(g,u,k*12.7,-2),b=at(g,u,k*9.17,9.9),z=at(g,u,k*2.6,13)
   rod(banks,wood,[a.x,a.y,a.z],[b.x,b.y,b.z],.91,9)
   rod(banks,wood,[b.x,b.y,b.z],[z.x,z.y,z.z],.52)
   const key=900000+i%2
   if(!cells.has(key))cells.set(key,{i:i%2,stems:[],tops:[]})
   cells.get(key).tops.push([z.x,z.y-2.56,z.z,1.07,.61,1.14,0x789858,i])
  }
 }
 for(let i=0;i<540;i++){
  const u=rand(),k=i%2?1:-1
  if(garden&&(k===1&&u<.786||u>.454&&u<.544||u>.66&&u<.858||u<.232))continue
  if(!garden&&k===1&&u>.479&&u<.585)continue
  const off=rand(8.3,15.71),f=at(g,u,off*k)
  if(clearance(f.x,f.z)<8.23)continue
  const y=f.y-.17-(off>9?(off-9)*.19:0),r=rand(.34,.83)
  floor.push([f.x,y-.16,f.z,1.41*r,r*.79,1.35*r,i%3===1?0x56793b:0x426134,i])
  for(let j=0;j<8;j++){
   const a=TAU*j/8,x=f.x+cos(a)*r,z=f.z+sin(a)*r,h=rand(1.28,2.37)*r
   grass.push([x,y+h*.26,z,r*.37,h,.089,j%2===1?0x6c9442:0x89a84d,a,rand(-.54,.54),rand(-.54,.54)])
   if(i%4===0&&j<5)berries.push([x,y+h*.69,z,.093,.13,.091,[0xffe8ba,0xffbd28,0xdf9fdf][i%3]])
  }
  if(i%3===0)light.push(f.x,y+rand(.48,5.57),f.z)
 }
 if(garden){
  // Withywindle grows reeds on the inside of each pool. On the far side
  // fallen stones and foxgloves run up the bank beside the first trees.
  for(let j=0;j<315;j++){
   const u=rand(.29,.615)
   const water=u>.452&&u<.543
   const f=at(g,u,water?-rand(22.1,27.6):-rand(9.41,18.06))
   if(clearance(f.x,f.z)<9.7)continue
   const y=f.y-(water?.42:rand(.53,1.41))
   const r=rand(.38,1.11)
   floor.push([f.x,y,f.z,r*1.5,r,r*1.31,j%3===0?0x526445:0x3a5e25,j])
   for(let i=0;i<5;i++){
    const h=rand(1.27,2.25),x=f.x+r*cos(i),z=f.z+r*sin(i)
    grass.push([x,y+.4*h,z,.21,h,.12,i%2?0x4e7637:0x819937,j,rand(-.53,.53)])
    if(j%7===1&&i===1)for(let n=0;n<4;n++)berries.push([x,y+h*.71+.19*n,z,.16,.18,.13,water?0xffd96b:0xd895bc])
   }
  }
 }
 const b=new T.IcosahedronGeometry(1,0),white=solid(0xffffff)
 inst(root,b,white,stones);inst(root,b,white,floor);inst(root,b,white,berries)
 inst(root,new T.ConeGeometry(1,1,4),white,grass)
 inst(root,new T.CylinderGeometry(.76,1.14,1,8),white,trunks)
 inst(root,new T.IcosahedronGeometry(1,1),white,leaves)
 for(const {i,stems,tops} of cells.values()){
  const [stem,bark,leaf,paint]=trees()[i]
  inst(root,stem,bark,stems,true);inst(root,leaf,paint,tops,true)
 }
 bake(banks)
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(light,3))
 const motes=new T.Points(geo,new T.PointsMaterial({size:.176,color:0xffefa4,transparent:true,opacity:.74,blending:T.AdditiveBlending,depthWrite:false}))
 root.add(motes)
 anim.push((u,t)=>{motes.position.set(.49*cos(.49*t),.62*sin(.77*t),.59*cos(t));motes.material.opacity=.47+.26*sin(2.37*t)})
}
