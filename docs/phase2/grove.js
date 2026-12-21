// 03–05. The bell keeper and two young couriers share the same rigs across all
// three sets. Only read the current viewport's station, including on a rewind.
import * as T from '../three.js'
import {frame} from './route.js'
import {group,anchor,box,ball,cone,rod,merge,ease} from './kit.js'
import {performer} from './performer.js'

const {PI,sin,cos,abs}=Math, sides=[-1,1]
const wood=0x613c2d, reed=0xc68a4d, honey=0xffc152, lamp=0xffed90, dark=0x312638
const petal=[0xff735a,0xffc52b,0xffece3,0xc392ff]
const grey=[0x6b747e,0x85918e,0x535768,0x9ba69f]
function mothLight(parent,colour,size){
  // Vertex-colour falloff in a small additive disc. No scene-wide light pass.
  const geom=new T.CircleGeometry(size,20),c=new T.Color(colour)
  const a=new Float32Array(geom.attributes.position.count*3)
  c.toArray(a);geom.setAttribute('color',new T.BufferAttribute(a,3))
  const halo=new T.Mesh(geom,new T.MeshBasicMaterial({vertexColors:true,depthWrite:false,
    blending:T.AdditiveBlending,transparent:true,side:T.DoubleSide,opacity:.58}))
  parent.add(halo)
  return halo
}
function coat(actor,col){
  const a=new T.Color(0x2b8a76),b=new T.Color(col),v=new T.Color()
  actor.body.traverse(q=>{
    if(!q.isMesh)return
    const data=q.geometry.attributes.color
    for(let i=0;i<data.count;i++)if(v.fromBufferAttribute(data,i).equals(a)||
      abs(v.r-a.r)+abs(v.g-a.g)+abs(v.b-a.b)<.001) data.setXYZ(i,b.r,b.g,b.b)
  })
}
// Copper bell and crimson cap stand out against both heath and forest.
function keeper(parent){
  const p=performer(parent,false),cap=group(p.body),hand=group(p.arms[1],0,-1.3,.43)
  coat(p,0xcd4033)
  cone(cap,0x1f364b,0,4.7,0,1.15,1,.22,13)
  ball(cap,0x273556,0,5.02,-.12,1.03,.71,1.04,11)
  cone(cap,honey,0,4.88,0,1.02,.99,.21,12)
  ball(cap,honey,0,5.85,-.12,.32,.32,.32)
  for(const k of sides){
    rod(cap,honey,[k*.62,2.9,.5],[k*.5,1.28,.67],.078)
    for(let j=0;j<3;j++)ball(cap,lamp,k*.33,2.66-j*.37,.76,.1,.1,.08,5)
  }
  rod(hand,wood,[0,0,0],[0,-1.12,0],.14)
  cone(hand,honey,0,-1.1,0,.72,.29,.81,10)
  cone(hand,lamp,0,-1.5,0,.88,.85,.17,10)
  ball(hand,dark,0,-1.68,0,.22,.22,.22)
  merge(hand); merge(cap)
  const light=mothLight(hand,0xffb62e,3.6);light.position.set(0,-1.45,.86)
  p.body.scale.setScalar(1.34)
  return (x,y,z,yaw,t,raise,hello=0)=>{
    const swing=sin(PI*5*t)
    p.body.position.set(x,y+.32*abs(swing),z)
    p.body.rotation.set(0,yaw,.09*swing)
    p.arms[0].rotation.z=-.38-hello*(1.87+.43*sin(PI*hello*4))
    p.arms[1].rotation.z=.5+raise*1.93
    hand.rotation.z=-p.arms[1].rotation.z+.41*sin(PI*4*raise)
    light.scale.setScalar(.32+raise)
    for(const [i,k] of sides.entries())p.legs[i].rotation.x=k*swing*.67
  }
}
function couriers(parent){
  return sides.map((k,i)=>{
    const p=performer(parent,false),hood=group(p.body)
    coat(p,i?0x4c9af7:0xffaa17)
    cone(hood,i?0x4c9af7:0xffaa17,0,5,0,1,.48,1.18,10)
    ball(hood,0xffeecc,0,5.61,0,.33,.33,.33)
    box(hood,wood,0,2.13,-.7,1.17,1.5,.78)
    merge(hood)
    return (y,rise,escape,spread=0)=>{
      const step=sin(escape*PI*5)
      p.body.position.set(k*1.74+escape*5.6,y+.28*abs(step),1+escape*3.5+i*.51+spread*(1-i))
      p.body.rotation.set((1-rise)*.45,.15+k*.5+escape*.91,k*.14*(rise-1))
      p.body.scale.set(.82,.56+rise*.26,.82)
      p.arms[i].rotation.z=k*(2.44-1.97*rise+.31*step)
      p.arms[1-i].rotation.x=-1.2+rise+step*.51
      p.legs[0].rotation.x=.7*step;p.legs[1].rotation.x=-.7*step
    }
  })
}
function ancientOak(parent,k,n){
  const bark=n%2?0x58443d:0x604937
  cone(parent,bark,0,5,0,2.4,1.22,12,7).rotation.z=.19*k
  for(let j=0;j<3;j++){
    const x=k*(j*4.8-6),z=sin(n+j*3)*6,h=12+(n+j)%5
    rod(parent,bark,[-k,7,0],[x,h,z],.86)
    ball(parent,[0x255341,0x48713c,0x628736][j],x,h,z,7,4.7,7.6,7)
    rod(parent,bark,[0,2,0],[x*.62,.02,z*.73],.56)
    ball(parent,0x536b32,x*.59,.12,z*.73,2,.72,2,6)
  }
  for(let j=0;j<4;j++)ball(parent,j%2?0xffb656:0xd27c38,-k*2,1.72+j*.61,sin(j),.84,.2,.56,6)
}
function groveArt(scene){
  const root=group(scene),bank=anchor(root,1100,-52),staticArt=group(bank)
  for(let j=0;j<5;j++){
    const row=group(root)
    for(let i=0;i<8;i++){
      const s=957+10*(j*8+i)
      for(const k of sides){
        if(k<0&&s>1050&&s<1285)continue
        const q=anchor(row,s,k*(17+sin(i*1.8)*1.45))
        q.scale.setScalar(.8+.17*cos(s));ancientOak(q,k,i+j)
        ball(row,0x445832,q.position.x,0,q.position.z,5,1.1,5,7)
        if(i%2===0){
          const b=anchor(row,s,k*10)
          for(let t=0;t<4;t++){
            const y=.56+.29*sin(t)
            rod(b,0xf0cb94,[0,0,t],[0,y,t],.087)
            ball(b,0xdd5325,0,y,t,.34,.23,.34,7)
          }
        }
      }
    }
    merge(row)
  }
  // The exposed shelf looks across a band of blue water. Broken bark roots
  // reach down to it, leaving the front of the performance completely open.
  ball(staticArt,0x285c5d,0,.01,0,42,.12,41,22)
  ball(staticArt,0x527f49,0,.08,0,39,.43,37,22)
  for(let i=0;i<44;i++){
    const a=i*2.4,d=32+8*sin(i)**2
    box(staticArt,i%3?0x6bb0a1:0xc4e7b8,d*cos(a),.16,d*sin(a),1.7,.03,.23)
  }
  const stage=group(bank,-2,.37,-28);stage.rotation.y=2.11
  ball(stage,0x637b39,5,-.26,3.8,11,.42,7,14)
  const trunk=group(stage,0,0,-12)
  cone(trunk,wood,0,7,0,8,4,16,11).rotation.z=-.19
  for(let j=0;j<12;j++){
    const a=j*PI/6,x=cos(a),z=sin(a),h=15+2*sin(j*9)
    rod(trunk,j%3?0x604533:0x7a5840,[x*7,.37,z*7],[2+3*x,14,z*3],1.43)
    rod(trunk,wood,[2,10,0],[x*12,h,z*12],1.54)
    rod(trunk,wood,[x*12,h,z*12],[x*18,h-3,z*18],1.12)
    ball(trunk,j%2?0x458445:0x769732,x*14,h+1,z*14,8,5.6,8,8)
    for(let i=0;i<6;i++){
      const b=a+(i-3)*.08,y=z>.22?9+sin(i*4):2+4*sin(i)**2
      cone(trunk,[0x91ae38,0x719933,0x597b31][i%3],18*cos(b),(y+h)/2,18*sin(b),.18,1.45,h-y,5)
    }
  }
  merge(trunk);merge(staticArt)
  const arms=sides.map(k=>{
    const branch=group(stage,k*8,.4,-1)
    rod(branch,wood,[k*2,0,-6],[0,2,0],1.3)
    rod(branch,wood,[0,2,0],[-k*4,5,2.9],1)
    for(let i=0;i<3;i++)rod(branch,i===1?0x688638:wood,[-k*4,5,2.9],[-k*(8-i),5.8-i*1.4,3.4+i],.5)
    return merge(branch)
  })
  const keeperPose=keeper(stage),kids=couriers(stage)
  const arch=anchor(root,1308)
  for(const k of sides){
    rod(arch,wood,[k*12,0,0],[k*8.7,7,0],1.8)
    rod(arch,wood,[k*8.7,7,0],[0,11,0],1.47)
    for(let i=0;i<7;i++)ball(arch,i%2?0x689933:0x608539,k*1.43*i,12-i*.47,0,2.5,1.7,2.5,7)
  }
  merge(arch)
  return s=>{
    root.visible=s>721&&s<1412
    if(!root.visible)return
    const walk=ease(1055,1117,s),ring=ease(1090,1124,s),rise=ease(1111,1150,s),run=ease(1134,1179,s)
    keeperPose(12-4*walk,.12,4-walk,-1.27+.98*run,walk,ring-.65*run,run)
    sides.forEach((k,i)=>{
      arms[i].rotation.z=k*(.09*ease(1030,1084,s)-1.26*rise)
      kids[i](.07,rise,run)
    })
  }
}

// Rebuild the mill's timber grid with a clipped straw roof and dormers. The
// lettered panel belongs on the lit wall above the door, never on the road.
function cottage(root){
  const wall=group(root,0,0,-5)
  box(wall,0xffdeae,0,4,0,19,8,13)
  box(wall,0x997d62,0,.45,0,19.5,.93,13.5)
  for(const k of sides){
    for(let i=0;i<10;i++){
      const d=i*.84
      box(wall,[0xda9434,0xf0b34d,0xd49d42][i%3],0,13-.7*d,k*d,22-d*.43,1.35,1.66).rotation.x=k*.56
      if(i<8)box(wall,0xc78e50,0,10-.35*d,k*d,18.8,6-.7*d,.86)
    }
    for(let i=-2;i<=2;i++)box(wall,wood,i*4.57,4,k*6.56,.37,8,.38)
    for(const y of [1,6,7.58])box(wall,wood,0,y,k*6.64,19.48,.36,.34)
    for(let i=0;i<3;i++){
      const w=group(wall,i?k*9.59:k*6.76,3.5,i?i*6-9:6.8)
      w.rotation.y=i?k*PI/2:0
      box(w,wood,0,0,0,3.29,3.61,.27)
      box(w,0xffba57,0,0,.15,2.94,3.25,.19)
      box(w,wood,0,0,.27,.16,3.37,.22)
      box(w,wood,0,0,.27,3.05,.16,.22)
      box(w,0x286d63,0,-1.69,.51,3.65,.76,1.1)
      for(let j=0;j<8;j++)ball(w,petal[j%4],-1.4+j*.4,-1.11+.12*sin(j),.55,.36,.33,.37,6)
    }
    rod(wall,wood,[k*9.5,7,6.85],[k*6,5.35,6.87],.16)
  }
  box(wall,wood,0,2.55,6.9,4.31,5.6,.42)
  for(let j=0;j<8;j++)box(wall,0x196459,j*.47-1.65,2.43,7.2,.45,4.89,.35)
  ball(wall,honey,1.18,2.56,7.53,.23,.24,.27)
  box(wall,wood,0,6.3,7.2,8.8,1.87,.46)
  box(wall,0x206154,0,6.3,7.46,8.46,1.56,.1)
  box(wall,0xa95f3d,-5.6,11,-2,2.56,8,2.51)
  for(let i=0;i<3;i++)box(wall,wood,-5.6,14+i*.55,-2,2.85,.27,2.82)
  merge(wall)
  if(typeof document!=='undefined'){
    const c=document.createElement('canvas');c.width=768;c.height=128
    const ctx=c.getContext('2d')
    ctx.fillStyle='#fff1bc';ctx.font='bold 98px Georgia, serif';ctx.textAlign='center'
    ctx.fillText('Bell Cottage',384,99,745)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    const plaque=new T.Mesh(new T.PlaneGeometry(8.32,1.39),new T.MeshBasicMaterial({map,transparent:true}))
    plaque.position.set(0,6.3,2.55);root.add(plaque)
  }
}
function gardenArt(scene){
  const root=group(scene),bed=anchor(root,1480,-38),set=group(bed),land=group(set)
  set.rotation.y=2.71
  const home=group(bed,1,0,-3);home.rotation.y=1.03; cottage(home)
  // Stream along the approach and through a low garden, leaving a central stage.
  const brook=group(root)
  for(let i=0;i<29;i++){
    const q=anchor(brook,1361+4.2*i,16+sin(i*.62)*2)
    ball(q,0x399499,0,.003,0,4,.11,4.45)
    box(q,0xaeefdc,cos(i),.13,.36,.14,.03,1.86)
    for(const k of sides)ball(q,i%3?0x699544:0xb0a487,k*3.9,.37,0,1.32,.9,2.43,6)
  }
  merge(brook)
  for(let i=0;i<21;i++){
    const z=-25+1.69*i,x=15+sin(i*.54)
    ball(land,0x448b86,x,0,z,4.7,.12,3.5)
    ball(land,0x57beb8,x,.04,z,3.77,.11,3.28)
    for(const k of sides) ball(land,0x86a34d,x+4*k,.28,z,1.1,.64,1.55,6)
    box(land,0xecffed,x+cos(i),.16,z,.19,.03,1.04)
  }
  for(let i=0;i<9;i++)ball(land,0xcaaf89,11+1.25*i,.26,-2+sin(i*.9),1,.41,.85,6)
  for(let i=0;i<10;i++)ball(land,0xd6b68f,sin(i),.075,3+i*1.7,1.65,.11,1.24,7)
  for(let i=0;i<54;i++){
    const a=i*PI/27,x=26*cos(a),z=26*sin(a)
    ball(land,i%2?0x517c32:0x7b9a39,x,.23,z,2.47,.63,1.93,6)
    for(let j=0;j<6;j++)ball(land,petal[(i+j)%4],x+sin(i*j)*1.3,.9+.31*sin(i+j),z+cos(j)*1.3,.31,.32,.31,5)
    if(z<1){
      box(land,reed,x,.8,z,.32,1.8,.32)
      for(const y of [.58,1.21])rod(land,reed,[x,y,z],[26*cos(a+.12),y,26*sin(a+.12)],.14)
      if(i%4===2&&z<-10){
        rod(land,wood,[x,0,z],[x,5,z],.43)
        for(let j=0;j<5;j++)ball(land,j%2?0x7fa538:0x689443,x+sin(2*j),4+j*.91,z+cos(2*j),2.81,2.38,2.82,7)
      }
    }
  }
  merge(land)
  const gate=anchor(root,1656)
  for(const k of sides){
    box(gate,wood,k*9,4.2,0,.8,8.42,.83)
    rod(gate,reed,[k*9,5.65,0],[k*5.63,8.65,0],.26)
    cone(gate,honey,k*8.4,5.21,0,.52,.63,1,6)
  }
  box(gate,wood,0,8.53,0,20,.56,1.24)
  for(let i=0;i<22;i++){
    ball(gate,i%2?0x468339:0x699a3e,i*.9-9.3,8.87,0,1.14,.94,1.4,6)
    ball(gate,petal[i%4],i*.9-9.3,8.12,.76,.4,.55,.49,7)
  }
  merge(gate)
  const greet=keeper(set),florist=performer(set,true)
  florist.body.scale.setScalar(1.29)
  const bunch=group(florist.arms[0],0,-1.17,.36)
  for(let j=-2;j<=2;j++){
    rod(bunch,0x5e8134,[0,0,0],[j*.39,1.6-.13*j*j,.5],.067)
    ball(bunch,petal[(j+2)&3],j*.39,1.64-.13*j*j,.5,.46,.45,.42)
  }
  merge(bunch)
  return s=>{
    root.visible=s>1130&&s<1830
    if(!root.visible)return
    const walk=ease(1410,1478,s),dance=ease(1451,1505,s),turn=ease(1470,1549,s)
    const wave=ease(1437,1493,s),reply=ease(1465,1520,s),exit=ease(1550,1636,s)
    const step=sin(dance*PI*4),answer=sin(reply*PI*3)
    greet(-4+step*1.6+turn*9,.48*abs(step),7+walk*13+turn*1-exit*12,
      -.94+2.76*turn,walk,.84*wave-.6*exit,wave-.61*exit)
    florist.body.position.set(10+turn*6,.4*abs(answer),16+reply*2-exit*4)
    florist.body.rotation.y=-.84+2.81*turn
    florist.arms[1].rotation.z=.28+reply*(1.82+.43*sin(s*.16))
    florist.arms[0].rotation.x=-.57-.88*reply
    bunch.rotation.x=-florist.arms[0].rotation.x
    florist.legs[0].rotation.x=answer*.67;florist.legs[1].rotation.x=-answer*.67
  }
}

function downsArt(scene){
  const root=group(scene),heath=group(root),passage=group(root)
  const line=Array.from({length:304},(_,i)=>frame(1660+i*2))
  for(let j=0;j<45;j++){
    const s=1770+j*8.9,k=s>1840&&s<2070?-1:(j%2?1:-1)
    const x=k*(15+9*sin(1.74*j)**2),f=frame(s,x)
    if(line.some(p=>(p.x-f.x)**2+(p.z-f.z)**2<16**2))continue
    const rock=anchor(heath,s,x,-f.y)
    const h=2+f.y*.82+2*sin(j)**2
    ball(rock,j%2?0x909a53:0xa0a85f,0,-.08,0,8,h,9,9)
    cone(rock,grey[j%4],0,h+1.72,0,1.67,.91,5.44,5).rotation.z=.18*cos(j)
    ball(rock,0x6e7e47,0,h+4.42,0,1,.28,1,6)
  }
  merge(heath)
  const island=anchor(root,1888,38,-11),mound=group(island,-11,0,0)
  island.rotation.y-=2.00
  ball(mound,0x899759,11,-1,0,27,10.6,27,18)
  ball(mound,0x75824f,7,7,-4,16,13,14,14)
  cone(mound,0xbabb7a,3,4.53,21,9,8.4,10.87,14)
  cone(mound,0xbaba83,0,4.54,14,13.6,12,10.89,14)
  for(const k of sides){
    box(mound,grey[1],k*7.5,13,11,3.6,10,6).rotation.z=.09*k
    box(mound,grey[2],k*10,12,9,2.5,8,5).rotation.z=.28*k
    for(let j=0;j<5;j++){
      const x=k*(4+j*2.9)
      cone(mound,grey[j%4],x,17-.027*x*x,0,1.8,.8,9,6).rotation.z=.24*k
      ball(mound,0x788558,x,21-.027*x*x,0,1.1,.4,1,6)
    }
    for(let i=0;i<4;i++)box(mound,grey[i],k*5.7,13,10-2*i,.88,8,2.2)
  }
  box(mound,dark,0,13.4,7,12,8,1.8)
  box(mound,0x7c8380,0,18.35,11,19.5,2.6,7)
  for(let i=0;i<13;i++){
    const a=i*PI/12
    ball(mound,0x889354,9.5*cos(a),19.54,10+2*sin(a),2.44,.91,2.34,6)
    ball(mound,honey,-9.7+sin(i),10,14+cos(i*1.3),.47,.35,.38,5)
  }
  merge(mound)
  const stage=group(island,-11,10,20),pose=keeper(stage),kids=couriers(stage)
  const ghost=group(stage),spirit=group(ghost)
  cone(spirit,0x8ce3ec,0,2.1,0,2.23,.98,4.6,12)
  ball(spirit,0xe7ffff,0,4.41,0,1.68,1.75,1.46,13)
  for(const k of sides){
    ball(spirit,dark,k*.54,4.53,1.36,.18,.32,.08)
    rod(spirit,0xd2ffff,[k*.92,3.21,0],[k*3.33,4.52,.41],.42)
    ball(spirit,0xb0eff8,k*3.47,4.68,.48,.52,.71,.41)
  }
  merge(spirit)
  const aura=mothLight(ghost,0x4dd6fc,5.6);aura.position.set(0,3.31,1.7)
  const glow=mothLight(stage,0xff9932,6);glow.position.set(3,3,2)
  // Roof under the first road's 11 m deck. Splayed outer stones frame
  // the two openings, with continuous lateral masonry and paired lamps.
  for(let i=0;i<14;i++){
    const a=anchor(passage,2085.5+3*i),end=i===0||i===13
    box(a,0x51515b,0,8.21,0,23,1.38,3.1)
    box(a,grey[i%4],0,7.75,0,17,.88,2.85)
    for(const k of sides){
      for(let j=0;j<4;j++)
        box(a,grey[(i+j)%4],k*10.52,1+2*j,0,4.64,1.97,3.1)
      box(a,0xc0b695,k*8.28,4.21,0,.57,8.54,.86)
      box(a,0x8b8a7a,k*7.67,6.96,0,.84,2.37,1.2).rotation.z=k*.68
      if(end||i%3===1){
        box(a,dark,k*8,3.18,0,.46,1.82,.78)
        box(a,lamp,k*7.81,3.2,0,.61,1.14,.72)
        cone(a,honey,k*7.85,4,0,.6,.12,.6,6)
      }
      if(end){
        box(a,grey[2],k*11,4.81,0,4.92,9.92,3.42).rotation.z=k*.12
        ball(a,0x8a934c,k*16,0,0,6,11,6)
      }
    }
    if(end){
      box(a,grey[1],0,9.25,0,24,2.6,3.65)
      for(let j=-6;j<=6;j++)ball(a,0x8d9d54,j*2,10.55,0,2,.94,2,7)
    }
  }
  merge(passage)
  return (s,time,low)=>{
    root.visible=s>1540&&s<2292
    if(!root.visible)return
    const rise=ease(1818,1870,s),walk=ease(1833,1870,s),ring=ease(1855,1889,s)
    const retreat=ease(1883,1915,s),run=ease(1898,1930,s)
    pose(-8+2*walk,0,1+walk,1.06-run,walk,ring-run*.7,run)
    kids.forEach(f=>f(0,retreat,run,3.1))
    ghost.position.set(0,.8+(low?0:.23*sin(time*2.7)),-6+3*rise-7*retreat)
    ghost.scale.setScalar(.1+rise*(1-retreat)*1.21)
    ghost.visible=retreat<1&&rise>0
    glow.material.opacity=.52*ring*(1-run)
  }
}
export function grove(scene){
  const forest=groveArt(scene),garden=gardenArt(scene),downs=downsArt(scene)
  return ({s,time=0,low=false})=>{forest(s);garden(s);downs(s,time,low)}
}
