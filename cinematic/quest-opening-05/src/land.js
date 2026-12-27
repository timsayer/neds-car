import {spill} from './vents.js'
import {terraces} from './terraces.js'
import {pondLane} from './loam.js'
import {door,back,hall,party,mud,limit,halfKart} from './opening.js'
import * as T from 'three'
import {Tree} from './vendor/ez-tree/tree.js'
import {PI,TAU,ease,frame,path,at,end,mix,clamp,windowed,raft} from './route.js'
import {solid,inst,model,geometry,group,anchor,box,rod,ball,cone,V,glow,bake} from './kit.js'
const {sin,cos,floor,abs}=Math
const green=[1,2,3,4,5,6,8,9,10,15,16,17,19,20,23,25,28,35,36,37,38,39]
const timber=[4,6,20,38],dark=[12,13,14,21,22,24,26,30,31,32,33]
export const woods=[3,4,8,15,19,25,36]
export const deck=(s,g)=>g.kind&&abs(s-(g.dy<0?g.a:g.b))<24
const trench=(s,g)=>g.dy<0&&abs(s-g.b)<23
const water=(id,u)=>id===16&&u>.18&&u<.81||id===2&&u>.30&&u<.76||id===9&&u>.439&&u<.77||id===23||id===38&&u>.16&&u<.86
const cells=new Map()
for(let s=0;s<=end;s+=3){
 const p=path[s],key=floor(p.x/20)*10000+floor(p.z/20)
 if(!cells.has(key))cells.set(key,[])
 cells.get(key).push(p)
}
function nearRoad(x,z,d){
 const k=floor(x/20)*10000+floor(z/20),n=Math.ceil(d/20)
 for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){
  const list=cells.get(k+i*10000+j)
  if(list)for(const p of list)if((p.x-x)**2+(p.z-z)**2<d*d)return true
 }return false
}
export function clearance(x,z){
 const k=floor(x/20)*10000+floor(z/20);let d=1e4
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
  const list=cells.get(k+i*10000+j);if(list)for(const p of list)d=Math.min(d,(x-p.x)**2+(z-p.z)**2)
 }
 return Math.sqrt(d)
}
const variants=[]
export function trees(){
 if(variants.length)return variants
 for(let i=0;i<3;i++){
  const t=new Tree(),opt=t.options;opt.seed=837+i*108
  const b=opt.branch;b.levels=2;b.length={0:10.6+1.23*i,1:6.73+i,2:3.2,3:1};b.radius={0:.69+.12*i,1:.54,2:.32,3:.30}
  b.children={0:7,1:4,2:3};b.sections={0:6,1:4,2:2,3:3};b.segments={0:7,1:4,2:3,3:3};b.start={1:.24,2:.21,3:.27}
  opt.leaves.count=4;opt.leaves.size=2.65+i*.24;opt.leaves.tint=[0xa9c576,0xe0cb81,0x91b56b][i];opt.leaves.sizeVariance=.6;t.generate()
  const m=t.leavesMesh.material.clone();m.alphaTest=.39;m.side=T.DoubleSide
  variants.push([t.branchesMesh.geometry,t.branchesMesh.material,t.leavesMesh.geometry,m])
 }
 return variants
}
export function oak(p,x,y,z,size=1,i=0,c=0xffffff){
 const [stem,bark,leaf,paint]=trees()[i],q=group(p,x,y,z);q.scale.setScalar(size)
 model(q,stem,bark);const m=paint.clone();m.color.multiply(new T.Color(c));model(q,leaf,m);return q
}
const chunk=new T.DodecahedronGeometry(1,0),sphere=new T.SphereGeometry(1,7,5),stalk=new T.ConeGeometry(.065,1,3)
const peaks=new T.IcosahedronGeometry(1,4)
for(let i=0;i<peaks.attributes.position.count;i++){
 const a=peaks.attributes.position,v=V().fromBufferAttribute(a,i)
 v.multiplyScalar(.87+.096*sin(v.x*7.4+v.z*9.2+v.y*4.81)+.042*cos(v.z*17-v.x*11));a.setXYZ(i,...v.toArray())
}peaks.computeVertexNormals()
function groundColour(n){
 return n===16?0x47484b:n===19?0x465431:n===11?0xe6edf7:n===14||n===33?0x56312c:n===15?0xb6a54c:n===23?0x657645:n===20||n===28?0xb5a164:
  green.includes(n)?0x94b75f:dark.includes(n)?0x544d50:0xa79c88
}
export function landscape(ctx){
 const {g,root,stat,maps,rand}=ctx,{id,len,start,kind,side}=g,leafy=green.includes(id),forest=woods.includes(id),tint=groundColour(id)
 if([22,29,33].includes(id))terraces(ctx)
 const rock=solid(0xffffff,{map:maps.stone,flatShading:true}),wood=solid(0xac8764,{map:maps.wood,normalMap:maps.wn})
 const mats={
  ground:solid(tint,{map:leafy?maps.grass:maps.stone,normalMap:leafy?maps.gn:maps.sn,side:T.DoubleSide}),
  track:solid(id===11?0xeaf3ff:leafy?0xffdfb2:dark.includes(id)?0xb1a1a1:0xfff5dd,{map:leafy?maps.dirt:maps.stone,normalMap:leafy?maps.dn:maps.sn,vertexColors:true,roughness:.9,side:T.DoubleSide}),

  green:solid(0xc3ca83,{map:maps.grass,normalMap:maps.gn,vertexColors:true,side:T.DoubleSide}),
  stone:solid(0xb8abb0,{map:maps.stone,normalMap:maps.sn,vertexColors:true,side:T.DoubleSide}),
  wood:solid(0xd9ac88,{map:maps.wood,normalMap:maps.wn,vertexColors:true,side:T.DoubleSide})
 }
 if(id===19){
  mats.track.color.setHex(0x87755b)
  mats.ground.color.setHex(0x798550)
 }
 if(id===11){
  // Snow fills the grooves in the road. Tyres expose compacted blue ice.
  const snow=solid(0xe2efff,{normalMap:maps.gn,side:T.DoubleSide})
  snow.normalScale.set(.155,.155);mats.ground=snow
  mats.track=solid(0xd9eafa,{vertexColors:true,normalMap:maps.dn,side:T.DoubleSide})
  mats.track.normalScale.set(.27,.27)
 }
 if(id===33){
  mats.basalt=solid(0xaa8b7d,{map:maps.dirt,normalMap:maps.dn,side:T.DoubleSide,vertexColors:true})
  mats.basalt.normalScale.set(.63,.63)
 }
 if(id===20){
  mats.runner=solid(0x8a291d,{normalMap:maps.gn,side:T.DoubleSide,vertexColors:true})
  mats.welt=solid(0xc89f52,{side:T.DoubleSide})
 }
 if(id===34)mats.ground.vertexColors=true
 const turf=group(root),batches={}
 function stripe(s0,s1,lefts,coords,mat,shade,uvScale=5){
  const batch=batches[mat]??={pos:[],ix:[],uv:[],col:[]}, {pos,ix,uv,col}=batch,N=lefts.length,k=pos.length/3
  for(let j=0;j<2;j++){
   let s=j?s1:s0
   for(let i=0;i<N;i++){
    const x=lefts[i]*(id===1?(1-.62*hall(s-halfKart)-1.57/7.6*mud(s)):(id===2||id===13||id===14)&&mat!=='ground'?(limit(s)+1.56)/7.6:1),h=coords(x,s),f=frame(s,x,h)
    pos.push(f.x,f.y,f.z);uv.push(x/uvScale,s/uvScale)
    const c=shade(x,s)
    if(id===34){
     const w=spill(g,s,x)
     col.push(c+5.62*w,c+.63*w,c)
    }else col.push(c,c,c)
    if(j&&i){let b=k+i;ix.push(b-1,b,b+N,b-1,b+N,b+N-1)}
   }
  }
 }
 const edge=[],rim=[],stakes=[],lamps=[],stones=[],grass=[],blossoms=[],brush=[],forestCells=new Map(),ranges=[]
 const groundGroup=group(root),bridges=group(root)
 // The road ribbon, surface changes and edges share the station samples of the car.
 for(let s=start-(id===1?22:0);s<g.end+(id===39?50:0);s+=2){
  const t=Math.min(s+2,g.end+(id===39?50:0)),u=(s+1-start)/len
  const floating=raft(id,u),hole=kind==='jump'&&abs(s+1-g.b)<9
  // Road, shoulder and retaining face share the same vertices at the edge.
  // Only carry the vault over a lower lane, leaving the jump aperture open.
  if(id===28&&u>.054&&u<.685){
   // A continuous meadow replaces both shoulders and the painted ribbon.
   // Final metres taper back to a dusty track between two visible standards.
   const widths=Array.from({length:49},(_,i)=>(i-24)*3.4)
   stripe(s,t,widths,(x,a)=>-.04-.58*ease(63,81,abs(x))+.022*sin(.46*x+.36*a),'ground',()=>1,8)
   if(u<.12||u>.62){
    const w=7.6*(1-windowed(u,.12,.62,.065))
    stripe(s,t,[-w,-.62*w,0,.62*w,w],()=>.01,'track',()=>.95,6.5)
   }
   continue
  }
  if(id===33||id===22){
   if(hole)continue
   const lava=id===33,m= lava?'basalt':'stone'
   const widths=Array.from({length:33},(_,j)=>(j-16)*.5)
   stripe(s,t,widths,(x,a)=>lava?.032*sin(3*x+.74*a)+.021*cos(a*2+x):0,m,(x,a)=>{
    const wheel=abs(abs(x+.2*sin(.12*a))-3)
    return lava?.63+.12*cos(x*.83+a*.28)+.11*sin(x*3+a*.72)+.35*ease(1.76,.03,wheel)+.43*ease(6.44,7.6,abs(x)):.81+.24*ease(6.85,7,abs(x))
   },lava?7:5)
   for(const k of [-1,1]){
    const shelf=lava?[7.55,8.25,8.63,9.13,9.74,10.17]:[7.52,7.7,8.22,8.24,8.53,8.61]
    stripe(s,t,shelf.map(x=>x*k),(x,a)=>{
     const j=shelf.indexOf(abs(x))
     if(!lava)return [-.04,.47,.47,-.51,-.56,-2.17][j]
     const vein=.5+.5*cos(.44*a+3*k+sin(a*.9))
     return [-.07,.14,.42,.28,-.52,-1.74][j]+[0,.28,1.04,1.58,1.22,.47][j]*vein*(k<0?1-windowed((a-start)/len,.596,.76,.043):.61)
    },m,(x,a)=>.38+.21*sin(a*1.3+x)**2,4)
    if(!lava){
     const f=frame(s,k*8.1)
     if((s-start)%6===0)rim.push([f.x,f.y+.67,f.z,.96,.98,2.43,0x413b40,f.yaw,f.pitch])
    }
   }
   continue
  }
  const raised=deck(s,g)||kind&&g.dy>0&&s>g.a+72&&s<g.b+34&&id!==4||id===14&&u>.11&&u<.88||id===23||id===27||id===38&&u>.21&&u<.79
  const bridge=raised||kind&&abs(s-g.b)<32||[6,10,12,13,21,24,26,29,35].includes(id)
  const walkway=id===2?u>.275&&u<.809:id===16&&u>.17&&u<.82
  const mat=walkway||raised&&timber.includes(id)?'wood':id===1&&s>=door-1&&s<=back?'wood':id===1&&mud(s)>.5?'loam':id===1&&party(s)>.1?'green':bridge?'stone':'track'
  if(id===11){
   const lanes=Array.from({length:65},(_,j)=>(j-32)*.2375)
   stripe(s,t,lanes,(x,a)=>.16*ease(6.48,7.6,abs(x)),mat,(x,a)=>{
    const off=abs(abs(x+.22*sin(a*.12)+.09*cos(a*.33))-3.13)
    return .86+.06*sin(x*16+a*.095)+.05*cos(a*.39+x*2)-.31*ease(.39,.07,abs(off-.93))
   },5)
  }else if(mat==='loam'){
   if(mud(s-2)<=.5){
    let finish=t
    while(mud(finish)>.5)finish+=2
    pondLane(turf,maps,s,finish)
   }
  }else if(!hole&&!floating){
   stripe(s,t,[-7.6,-6.8,-4.5,-3,-1.6,0,1.6,3,4.5,6.8,7.6],(x,s)=>id===1&&(Math.abs(s-419)<10||Math.abs(s-841)<10)?.018:0,mat,(x,s)=>id===19?(.51+.29*sin(s*.18+x*.29+cos(x*1.24-s*.22))**2+.19*cos(s*.58+x*1.17)**2)*(1-.53*ease(5.2,7.6,abs(x))):abs(x)>7?.59:abs(x)===3?.84:.99+.04*sin(s*.63+x),mat==='wood'?3.2:6.5)
  }
  if((id===13||id===14)&&!raised){
   // Run the floor out to the bedrock, with an inset water channel.
   for(const k of [-1,1])stripe(s,t,[7.35,7.6,8.27,10,14,19].map(x=>x*k),x=>-.115-.3*ease(10,18,abs(x)),'stone',()=>.55,5)
  }
  if(id===20&&u>.348&&u<.599){
   stripe(s,t,[-3.79,-3.36,0,3.36,3.79],()=>.048,'runner',x=>abs(x)>3.35?.65:1)
   for(const k of [-1,1])stripe(s,t,[3.47*k,3.62*k],()=>.057,'welt',()=>1)
  }
  if(id!==1&&id!==13&&id!==14&&id!==29&&!raised&&!walkway&&!trench(s,g)&&!water(id,u)){
   for(const k of [-1,1]){
    if(id===17&&k<0&&u>.69){stripe(s,t,[-7,-8,-9,-11],x=>-.12-.41*(abs(x)-7),"ground",()=>1,8);continue}
    if(id===30&&k>0&&u>.576&&u<.706)continue
    if(id===21&&u>.154&&u<.715&&k===1)continue
    if(id===28)stripe(s,t,[6.95,8,10,14,18,21,25,29,36,47,59,71,81].map(n=>k*n),(x,a)=>-.13-.65*ease(66,81,abs(x))+.055*sin(a*.5+x),'ground',()=>1,8)
    else stripe(s,t,[6.95,8,10,14,20].map(n=>k*n),(x,a)=>-.18-Math.max(0,abs(x)-9)*.19+.12*sin(a*.5+x), 'ground',()=>1,8)
   }
  }
  for(const k of [-1,1]){
   const a=frame(s,k*(id===2||id===13||id===14||id===28?limit(s)+1.42:7.46)),b=frame(t,k*(id===2||id===13||id===14||id===28?limit(t)+1.42:7.46)),d=Math.hypot(b.x-a.x,b.z-a.z)
   const h=(a.y+b.y)*.5,yaw=Math.atan2(a.x-b.x,a.z-b.z),x=(a.x+b.x)*.5,z=(a.z+b.z)*.5,pitch=Math.atan2(b.y-a.y,d)
   if(!hole&&!floating){
    if(id!==1&&id!==19&&!(id===20&&u>.339&&u<.59)&&!(id===4&&u>.567&&u<.628||id===9&&u>.445&&u<.756))edge.push([x,h+.03,z,.39,.17,d+.05,mat==='wood'?0x79583b:bridge?0x92847a:0xb99e78,yaw,pitch])
    const breach=id===30&&k>0&&u>.576&&u<.706||id===23||id===27&&k<0&&u>.271&&u<.385||id===38&&k>0&&u>.255&&u<.45
    if(!breach&&!(id===20&&u>.339&&u<.59)&&(raised||walkway||trench(s,g)||id===11||id===30||id===33||id===10&&u<.29)){
     rim.push([x,h+.81,z,.32,.25,d+.1,timber.includes(id)?0x865b38:0x90867a,yaw,pitch])
     if((s-start)%4===0)stakes.push([a.x,a.y+.44,a.z,.41,1.28,.41,0x6b6056,yaw])
    }
    if(raised||walkway||deck(s,g)){
     const w=id===2||id===13||id===14?(limit(s+1)+1.56):7.6,c=frame(s+1,k*w/2)
     const masonry=id===7||id===10
     edge.push([c.x,h-(masonry?.94:id===31?1.06:.83),c.z,w+.01,1.31,d+.53,0x76665f,yaw,pitch])
    }
    if(raised&&(s-start)%14===0){
     const p=frame(s,k*(id===13||id===14?limit(s)+.39:6.31)),other=abs(s-(g.dy<0?g.a:g.b))
     if(id!==31&&other>14&&(![22,31,33].includes(id)||s<g.start+g.lead+g.r*5.6))stakes.push([p.x,p.y-26,p.z,1.35,51,1.67,0x786558,yaw])
    }
    if((s-start)%8===0&&id!==1&&id!==4)lamps.push([a.x,a.y+.143,a.z,.14,.074,.32,leafy?0xe6c79b:0xffbb60,yaw])
   }
  }
 }
 for(const [name,{pos,ix,uv,col}] of Object.entries(batches)){
  model(turf,geometry(pos,ix,uv,name==='ground'&&id!==34?null:col),mats[name],0,0,0,false)
 }
 const white=solid(0xffffff),cube=new T.BoxGeometry()
 for(const batch of [edge,rim,stakes])inst(turf,cube,white,batch,batch!==edge)
 inst(turf,cube,glow(0xffdfac,1.35),lamps)
 // Lower-branch terrain. A hillside can carry two different stations without
 // the higher one covering the lower deck with the ground mesh.
 if(id===1||id===29||id===33)return
 for(let s=start;s<g.end;s+=14){
  const f=frame(s),u=(s-start)/len
  for(const k of [-1,1]){
   if((kind||id===14)&&k===side&&s>start+g.lead-70&&s<(g.b??g.end)+48)continue
   const mount=[8,9,10,11,12,14,16,18,21,24,25,26,27,30,31,32,33,34,36].includes(id)
   if(id===32&&k>0&&u>.46||id===33&&k>0&&u>.76||id===21&&k===1&&s>start+len*.8||id===38&&k===1||id===14||id===28||id===31)continue
   const offset=mount?rand(47,77):rand(55,99),p=frame(s,k*offset)
   if(nearRoad(p.x,p.z,offset*.68+15)||id===12&&k>0||id===13)continue
   const h=mount?rand(24,69):rand(10,34)
   const rockHue=id===11?0xe0edf6:dark.includes(id)?0x4a4142:0x8c8176
   ranges.push([p.x,p.y-h*.45-9,p.z,offset*.59,h*1.43,rand(19,36),mount?rockHue:tint,rand(0,6)])
   if(mount&&h>43&&[10,11,16,21,36].includes(id))ranges.push([p.x,p.y+h*.55-7,p.z,offset*.28,h*.43,16,0xe9effa,0])
  }
 }
 for(let i=0;i<len*(leafy?10:1.9);i++){
  const k=i%2?1:-1,s=rand(start,g.end),u=(s-start)/len,x=rand(7.83,14.8),p=frame(s,k*x)
  if(id===35&&u>.25&&u<.74)continue
  if(id===12&&u<.58||id===13||id===15&&u>.41&&u<.74||id===17&&u>.33||id===10&&u>.79&&u<.95||deck(s,g)||trench(s,g)||water(id,u)||id===14||kind&&s>g.a+38&&s<g.b+21&&id!==4||id===4&&u>.51&&u<.84)continue
  if(x>9.3&&clearance(p.x,p.z)<7.9)continue
  if(id===3&&k>0&&u>.454&&u<.607||id===6&&u>.056||id===4&&k===1&&u>.15&&u<.61)continue
  const h=p.y-.21-(id===28?0:Math.max(0,x-9)*.19)
  if(id===28&&u>.048&&u<.685)continue
  if(i%5===0||!leafy){
   if(id===28||id===18&&k<0&&u>.419&&u<.76)continue
   const size=rand(.13,leafy?.69:1.36)
   stones.push([p.x,h,p.z,size,size*.87,size*.78,id===11?0xcee5f4:0x887d73,i])
  }else{
   const size=rand(.35,1.21)
   grass.push([p.x,h+.2,p.z,1.4,size,1.5,i%3?0x80993a:0xb2ac4d,i,rand(-.36,.36)])
   if(i%9===0)brush.push([p.x,h,p.z,size,size*.79,size,0x526c30,i])
   if(i%6===1)blossoms.push([p.x,h+.26*size+.17,p.z,.123,.115,.14,[0xf9dd74,0xff9b9f,0xffefcd,0xb0a2fc][i%7%4],i])
  }
 }
 inst(groundGroup,peaks,rock,ranges,true)
 inst(groundGroup,chunk,rock,stones,true);inst(groundGroup,stalk,white,grass);inst(groundGroup,chunk,white,blossoms);inst(groundGroup,chunk,white,brush)
 if(leafy&&id!==28&&id!==6&&id!==3&&id!==4){
  for(let j=0;j<len*(id===19?.22:forest?.84:.304);j++){
   let s=rand(start,g.end),u=(s-start)/len,k=j%2?1:-1,x=rand(forest?16:17,forest?44:51)
   if(id===17&&u>.2&&u<.76||id===16&&u>.16&&u<.656&&x<37)continue
   if(id===35&&u>.203&&u<.789||id===28&&u<.855&&x<45)continue
   if(id===19&&k<0&&((u>.092&&u<.42)||(u>.59&&u<.79))&&x<30)continue
   if(id===10&&u<.36||id===2&&u>.28&&u<.792||id===8&&x<24||id===38&&k>0||id===6&&x<31||id===9&&u>.26&&u<.76||water(id,u)&&x<26||id===4&&u>.51&&u<.88||id===1&&u>.59&&x<26||id===28&&x<32)continue
   if(g.kind&&s<g.b+48&&s>start+g.lead-65&&k===side)continue
   let p=frame(s,k*x)
   if(clearance(p.x,p.z)<(forest?17:14.9)||id===17&&k<0&&u>.7)continue
   const size=rand(.62,forest?1.56:1.27)*(id===15?1.7:1),i=j%3
   // Keep the far verge out of a close-up's draw list when it is behind the camera.
   const key=i+'-'+floor((s-start)/85)+'-'+k
   if(clearance(p.x,p.z)<Math.min(29,(id===10?12.3:7.3)+size*10.9))continue
   if(!forestCells.has(key))forestCells.set(key,[i,[],[]])
   const [,tr,le]=forestCells.get(key),a=[p.x,p.y-1.53,p.z,size,size*(forest?1.31:1),size,0xffffff,j]
   tr.push(a);le.push([...a.slice(0,6),id===15?[0xffcf44,0xffaf1d,0xfce872][i]:id===3||id===19?0x78a886:id===37?0xb98664:0xffffff,j])
  }
  for(const [i,tr,le] of forestCells.values()){
   const [stem,bark,leaf,paint]=trees()[i];inst(root,stem,bark,tr,true);inst(root,leaf,paint,le,true)
  }
 }
}
// Tessellate the country once in global coordinates. Blend by proximity
// except at a crossing, where the lower road gets the physical floor.
export function country(scene,maps){
 const tiles=new Map(),span=96,N=32
 for(let i=0;i<=end;i+=4){
  const f=path[i]
  for(let a=floor((f.x-94)/span);a<=floor((f.x+94)/span);a++)
   for(let b=floor((f.z-94)/span);b<=floor((f.z+94)/span);b++){
    const key=a*10000+b
    if(!tiles.has(key))tiles.set(key,{a,b,list:[]})
    tiles.get(key).list.push(i)
   }
 }
 const mats=[maps.grass,maps.stone].map((map,i)=>solid(0xffffff,{map,normalMap:i?maps.sn:maps.gn,vertexColors:true}))
 const rgb=new T.Color()
 for(const {a,b,list} of tiles.values()){
  const p=[],uv=[],col=[],idx=[]
  const mid=path[list[list.length>>1]].seg.id
  for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
   const x=a*span+i*3,z=b*span+j*3;let m=1e6,S=0,low=1e6
   for(const s of list){
    const f=path[s],d=(f.x-x)**2+(f.z-z)**2
    if(d<m){m=d;S=s}
    if(d<500)low=Math.min(low,f.y+Math.max(0,d-74)*.024)
   }
   const f=path[S],g=f.seg,u=(S-g.start)/g.len,d=Math.sqrt(m),n=g.id
   const noise=sin(x*.118+cos(z*.099))+sin(z*.137)+.6*sin(x*.42-z*.21)
   let y=Math.min(low,f.y)-1.31+ease(10,33,d)*(1.54+2.06*noise)+ease(22,64,d)*(8.3+7.07*cos(z*.064+x*.055)+6.4*sin(z*.04-x*.02))
   // Include the run-out in the terrain cut. The sampled racing
   // line ends at the flag, but the parked field extends beyond it.
   if(n===39){
    const gate=path[end],dx=x-gate.x,dz=z-gate.z
    const along=-dx*sin(gate.yaw)-dz*cos(gate.yaw)
    const across=Math.abs(dx*cos(gate.yaw)-dz*sin(gate.yaw))
    if(along>-6&&along<85)y=Math.min(y,gate.y-1.38+ease(12,38,across)*18)
   }
   if(n===1)y-=31.1*(1-ease(.959,1,u))
   if((n===7||n===10)&&g.centre&&Math.hypot(x-g.centre.x,z-g.centre.z)<g.r-7)y=Math.min(y,g.centre.y+8)
   if(n===10&&d>9)y-=ease(9,24,d)*16
   if(n===6&&d<25)y=Math.min(y,f.y-.94)
   if(n===28)y=mix(f.y-1.4,y,ease(72,90,d))
   if(n===14||n===33&&d<33||n===13&&d<43||n===27||n===30&&u>.32)y-=27
   if(water(n,u)||n===17&&u>.67||n===12&&u<.6)y-=4.9
   if(n===16&&u>.15&&u<.85)y=Math.min(y,f.y-3.82+ease(39,66,d)*18)
   if(n===2&&u>.305&&u<.764)y=Math.min(y,f.y-2.64+ease(54,74,d)*27)
   if(d>89)y-=24
   if(n===3&&u>.415&&u<.613&&d<21)y=Math.min(y,f.y-1.1)
   if(n===4&&g.centre&&Math.hypot(x-g.centre.x,z-g.centre.z)<22)y=Math.min(y,g.centre.y-.8)
   p.push(x,y,z);uv.push(x/12,z/12);rgb.setHex(groundColour(n));col.push(rgb.r,rgb.g,rgb.b)
   if(i&&j){const k=j*(N+1)+i;idx.push(k-N-2,k-1,k,k-N-2,k,k-N-1)}
  }
  const terrain=model(scene,geometry(p,idx,uv,col),mats[green.includes(mid)?0:1],0,0,0,false);terrain.userData.land=true
 }
}
