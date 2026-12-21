// Chapter 01 art pass. Performers are the Phase 1 festival cast, used as stand-ins.
// The independent firework pass comes from Phase 1. No race, physics or camera state.
import * as T from '../three.js'
import {frame} from './route.js'
import {group,box,ball,cone,rod,anchor,merge,ease} from './kit.js'
import {performer} from './performer.js'

const sides=[-1,1],{sin,cos,PI}=Math
const bark=0x593726,oak=0xa26030,pine=0xd49651,ink=0x392636,cream=0xffebc4
const jade=0x157561,rose=0xcf3546,brass=0xffb328,plum=0x533765
const leaves=[0x486d30,0x689531,0x9eb739], flowers=[0xffc232,0xff7250,0xf693b6,0xfff7cd]
const glowPaint=new T.MeshBasicMaterial({vertexColors:true})
function glows(g){merge(g);if(g.children.length)g.children[0].material=glowPaint}
function disc(g,c,x,y,z,r,d=.2){return cone(g,c,x,y,z,r,r,d,20).rotateX(PI/2)}
function framed(g,x,y,z,r){
  disc(g,bark,x,y,z,r)
  disc(g,brass,x,y,z+.12,r*.83,.12)
  for(let i=0;i<2;i++)box(g,oak,x,y,z+.22,.12,r*1.68,.12).rotation.z=PI*i/2
  box(g,oak,x,y-r,z+.15,r*2.24,.22,.65)
}
function tree(g,x,y,z,a){
  const t=group(g,x,y,z);t.scale.setScalar(a)
  cone(t,bark,0,2,0,.95,.52,6)
  for(let j=0;j<6;j++){
    const xx=sin(j*2.39)*2.8,zz=cos(j*2.39)*2.6,h=4.6+.78*j
    rod(t,bark,[0,2+j*.32,0],[xx,h,zz],.38)
    ball(t,leaves[j%3],xx,h+.65,zz,3.5,2.82,3.62,8)
  }
}
function bed(g,x,y,z,n){
  for(let i=0;i<n;i++){
    ball(g,leaves[i%3],x+i*1.4,y+.42,z,.95,.76,.87,6)
    for(let j=-1;j<2;j++)ball(g,flowers[(i+j+4)%4],x+i*1.4+j*.44,y+1.13+.15*sin(i+j),z+.22,.28,.28,.29,5)
  }
}
function lodge(g,s,k,hue,scale=1){
  const h=anchor(g,s,k*20,-.45);h.rotation.y-=k*1.26;h.scale.setScalar(scale)
  ball(h,0x668a36,0,-1,-5.8,13,8,8,12)
  ball(h,0x779538,0,-3,0,12,3.45,7.42,12)
  box(h,0xe7bd7d,0,2.45,2.1,16,5.9,2)
  ball(h,0x86ab3d,0,5.7,-.9,10.4,1.5,6.6,12)
  box(h,0xa14730,4,6,-1,1.44,6,1.79)
  for(let i=0;i<2;i++)box(h,bark,4,9-i*.53,-1,1.91,.28,2.18)
  disc(h,bark,0,2.3,3.23,2.67)
  disc(h,hue,0,2.3,3.43,2.34)
  for(let i=-3;i<=3;i++)box(h,bark,i*.57,2.3,3.54,.04,2*Math.sqrt(5.35-(i*.57)**2),.03)
  ball(h,brass,0,2.3,3.64,.28,.28,.25)
  for(const side of sides){
    framed(h,side*5.24,2.87,3.27,1.25)
    bed(h,side*5.25-1.4,0,4.4,3)
    box(h,oak,side*7.55,2.58,3.34,.45,5.44,.45)
  }
  for(let i=0;i<3;i++)box(h,0xc5b394,0,.24-i*.14,4+i*.67,4.1+i*.47,.4,.84)
}

// Earth shoulders beneath the raised village lane. Leave the entire crossing
// open for the house. The shoulders never supply a drivable surface.
function embankment(g,a,b){
  for(const k of sides){
    const pos=[],ix=[]
    for(let s=a;s<=b;s+=2){
      const f=frame(s)
      const path=k<0&&s>36&&s<114
      const shoulder= s>545 ? [19,f.y-.08] : path ? [15,f.y-.28] : [12.4,f.y-.54]
      for(const [x,y] of [[7.45,f.y-.2],shoulder,[s>545?28:21,-.45]]){
        const p=frame(s,k*x)
        pos.push(p.x,y,p.z)
      }
      if(s>a)for(let j=pos.length/3-6;j<pos.length/3-4;j++)ix.push(j,j+1,j+3,j+1,j+4,j+3)
    }
    const q=new T.BufferGeometry()
    q.setAttribute('position',new T.Float32BufferAttribute(pos,3));q.setIndex(ix);q.computeVertexNormals()
    g.add(new T.Mesh(q,new T.MeshLambertMaterial({color:0x799739})))
  }
}
function village(root){
  const g=group(root)
  embankment(g,20,114);embankment(g,146,308)
  for(let s=45;s<=109;s+=2){
    const p=frame(s,-11.6)
    box(g,0xbd8a53,p.x,p.y-.24,p.z,5.8,.13,2.12).rotation.x=Math.atan(p.slope)
  }
  for(const [s,k,a] of [[32,1,1],[79,1,1.1],[164,-1,1.25],[197,-1,1],[224,1,.94],[242,-1,1.23],[276,-1,1.12],[308,-1,1],[337,-1,.88]]){
    lodge(g,s,k,[jade,rose,0x2861a1,0xd77226][s%4],a)
  }
  for(let i=0;i<22;i++){
    const s=i*14+11,k=i%2===0?1:-1
    if(k===1&&s>114||s>81&&s<153)continue
    const f=frame(s,k*(54+9*sin(i)))
    ball(g,i%2?0x8daf48:0x7c9e39,f.x,-5,f.z,28,15+i%5*3,29,10)
    tree(g,f.x,8+i%5*3,f.z,1+i%4*.3)
  }
  for(let i=0;i<13;i++){
    const f=frame(162+i*13,-36)
    tree(g,f.x,0,f.z,1.65+i%4*.32)
  }
  // Central common and outer orchards. Avoid obscuring the round doorway.
  tree(g,38,0,-168,1.84)
  for(let s=5;s<348;s+=4){
    for(const k of sides){
      if(s>=108&&s<=151||k===-1&&s>38&&s<112||k===1&&s>311)continue
      const h=anchor(g,s,k*9.8,-.28)
      ball(h,leaves[Math.floor(s/4)%3],0,.48,0,1.35,1.17,2.7,7)
      if(s%12===5)for(let j=-1;j<2;j++)ball(h,flowers[(j+s)%4],-.88*k,1.35,j*.84,.33,.3,.35,5)
    }
  }
  merge(g)
}

function courier(root){
  const cart=group(root),base=group(cart),wheels=[]
  box(base,bark,0,1,0,4,.44,5)
  for(const k of sides){
    for(let i=0;i<3;i++)box(base,i%2?rose:0xa5263a,k*1.92,1.34+i*.36,0,.25,.33,5.14)
    for(const j of sides){
      const w=group(cart,k*2.12,1,j*1.58);wheels.push(w)
      for(let i=0;i<12;i++){
        const spoke=group(w);spoke.rotation.x=i*PI/6
        box(spoke,ink,0,.92,0,.28,.21,.51)
        if(i%2===0)box(spoke,pine,0,.43,0,.13,.86,.12)
      }
      rod(w,brass,[-.32,0,0],[.32,0,0],.24)
      merge(w)
    }
    box(base,oak,k*1.86,2.62,-2.22,.2,3.34,.23)
    ball(base,brass,k*1.86,4.32,-2.22,.26,.26,.27)
    box(base,0x225963,k*1.34,2,2.4,.69,1.38,.58)
    ball(base,cream,k*1.34,2,2.7,.27,.39,.17)
  }
  for(let i=0;i<6;i++){
    const x=1.18*(i%3-1),y=i<3?1.81:2.99
    box(base,[jade,brass,plum][i%3],x,y,-1.16,1.12,1.15,1.8)
    box(base,cream,x,y,-1.16,.19,1.18,1.83)
  }
  box(base,rose,0,1.39,2.46,3.78,.52,.31)
  const prop=group(cart,0,2.15,2.88)
  for(let i=0;i<4;i++){
    const blade=group(prop);blade.rotation.z=i*PI/2
    box(blade,i%2?cream:brass,.14,.69,0,.41,1.17,.15)
  }
  ball(prop,rose,0,0,.11,.38,.38,.27);merge(prop);merge(base)
  const rider=performer(cart,true)
  rider.body.position.set(0,1.2,.61);rider.body.scale.setScalar(.87)
  return (s,time)=>{
    cart.visible=s>19&&s<141
    if(!cart.visible)return
    const travel=ease(19,111,s),at=107-51*travel
    const p=frame(at,-11.6)
    cart.position.set(p.x,p.y-.19,p.z)
    cart.rotation.order='YXZ';cart.rotation.x=Math.atan(p.slope)
    for(const w of wheels)w.rotation.x=51*travel
    prop.rotation.z=time*10
    const wave=ease(34,60,s)*ease(104,83,s)
    rider.body.rotation.y=wave*.56
    rider.arms[1].rotation.z=(2.4+.38*sin(time*9))*wave
  }
}

function portal(g,lit,z,paint){
  const q=group(g,0,0,z)
  for(const k of sides){
    box(q,0xe4b472,12.84*k,4.6,0,7,9.45,1.2)
    box(q,paint,9.27*k,2,0,1.14,4.35,1.61)
    framed(q,12.94*k,4.17,.68,1.61)
    bed(q,12.82*k-2.1,0,1.37,4)
    ball(q,0x5e872e,19.24*k,-.59,-3.13,6.62,11.54,7.32,9)
    box(q,bark,k*9.31,3.58,.96,.89,1.56,.33)
    ball(lit,0xffdb75,k*9.31,3.59,z+1.24,.39,.64,.38)
  }
  // A broad elliptical arch follows the ceiling under the 11 m road.
  for(let i=0;i<28;i++){
    const a=(i+.5)*PI/28,x=9.34*cos(a),y=3.87+5.02*sin(a)
    box(q,paint,x,y,.21,1.23,.97,1.5).rotation.z=-Math.atan2(5.02*cos(a),9.34*sin(a))
    if(i%2===0)ball(q,brass,x,y,1.01,.135,.135,.13,6)
    if(y<8.94)box(q,0xbd803e,x,4.73+y/2,0,1.16,9.46-y,.96)
  }
  for(let i=-9;i<=9;i++)ball(q,i%2?0x6b9439:0x83a739,i*1.68,9.59,0,1.64,.69,1.68,7)
}
function home(root){
  const house=anchor(root,386),g=group(house),lit=group(house)
  portal(g,lit,26,jade);portal(g,lit,-26,0x8b422d)
  box(g,0x875032,0,9.46,0,31.5,.66,52)
  for(const k of sides){
    box(g,0xe6a45b,13.1*k,4.44,0,.9,9.14,51.4)
    box(g,oak,10.4*k,.05,0,6,.27,51.4)
    box(g,bark,12.52*k,1.12,0,.4,2.14,51.4)
    // Contrasting wood courses and recessed shelf bays.
    for(let i=0;i<21;i++)box(g,i%2?0xd99051:0xcf8340,10.42*k,.19,24.1-i*2.42,5.88,.11,2.38)
    for(let i=0;i<5;i++){
      const z=20-10*i
      box(g,bark,12.38*k,4.7,z,.66,8.8,.71)
      rod(g,oak,[12*k,5.83,z],[7.74*k,8.99,z],.33)
      box(g,oak,5.97*k,8.9,z,12,.54,.72)
      rod(g,bark,[10*k,8.83,z],[10*k,6.79,z],.08)
      ball(lit,0xffcb62,10*k,6.52,z,.57,.71,.57)
      cone(g,bark,10*k,7.03,z,.85,.27,.51)
    }
    for(const z of [15,-15]){
      const shelf=group(g,k*11.66,0,z);shelf.rotation.y=-k*PI/2
      for(let i=0;i<4;i++){
        box(shelf,bark,0,.54+i*1.38,0,7.87,.2,1.42)
        for(let j=0;j<8;j++){
          const x=j*.91-3.2,y=.65+i*1.38
          if((z>0)===(k===1)){
            const h=.63+(j*7+i*5)%5*.11
            box(shelf,[jade,rose,plum,brass][(j+i)%4],x,y+h/2,0,.78,h,.86)
            box(shelf,cream,x,y+h*.76,.44,.54,.11,.06)
          }else{
            cone(shelf,i%2?cream:0x46a6af,x,y+.3,0,.18,.42,.54,8)
            cone(shelf,pine,x,y+.58,0,.44,.44,.07,8)
          }
        }
      }
      for(const i of sides)box(shelf,oak,i*4,.2+2.71,0,.24,5.52,1.44)
    }
  }
  const hearth=group(g,-11.46,0,2);hearth.rotation.y=PI/2
  box(hearth,0xb34f29,0,4.85,0,7.4,8.8,1.77)
  box(hearth,ink,0,2.14,1,5.31,3.82,.28)
  box(hearth,bark,0,4.16,1.31,8.05,.49,1.42)
  for(let i=-2;i<=2;i++){
    rod(hearth,bark,[i*.72-.56,.55,1.4],[i*.72+.59,.73,1.74],.27)
    cone(lit,i%2?0xff9b18:0xffd667,-9.89,1.5,2-i*.78,.66,.02,1.8+cos(i),6).rotation.x=i*.15
  }
  const window=group(g,12.5,0,4);window.rotation.y=-PI/2
  framed(window,0,5,0,2.32)
  for(let i=0;i<4;i++){
    const z=-2.2-1.69*i
    box(g,oak,12,5,z,1.2,.2,.17)
    cone(g,i%2?rose:jade,11.6,3.75,z,.8,.29,2.48).scale.z=.8
    ball(g,brass,11.4,5,z,.22,.2,.22)
  }
  box(g,oak,9.74,1.96,6,2.62,.25,6.83)
  for(const i of sides)for(const j of sides)box(g,bark,9.74+.94*i,1,6+2.92*j,.22,1.87,.22)
  for(let j=0;j<4;j++){
    const z=3.8+1.47*j
    cone(g,cream,9.31,2.17,z,.32,.55,.16)
    ball(g,0xb9501e,9.3,2.4,z,.37,.22,.36)
    cone(g,jade,10.48,2.4,z,.22,.29,.59)
  }
  merge(g);glows(lit)
  const host=performer(house,false)
  host.body.position.set(9.18,.24,.2)
  return s=>{
    const turn=ease(338,375,s)
    host.body.rotation.y=.25-1.21*turn
    host.arms[0].rotation.z=-turn*(2.3+.26*sin(s*.43))
  }
}

function fair(root){
  const g=group(root),lit=group(root),dance=[]
  embankment(g,548,624)
  for(const k of sides){
    const hedge=anchor(g,605,k*14)
    hedge.rotation.y-=k*PI/2
    bed(hedge,-12,-.17,1.85,19)
  }
  // Open the sky above the firework line. Garlands run down the verges.
  const oakTree=anchor(g,482,25)
  tree(oakTree,0,0,0,2.65)
  bed(oakTree,-7,0,7,11)
  for(const k of sides){
    for(let i=0;i<6;i++){
      const s=437+i*25
      const post=anchor(g,s,k*14)
      cone(post,oak,0,4.6,0,.34,.18,9.28)
      ball(post,brass,0,9.38,0,.36,.36,.37)
      if(i===5)continue
      let a
      for(let j=0;j<=10;j++){
        const p=frame(s+j*2.5,k*14,9-2.88*sin(j*PI*.1))
        const b=[p.x,p.y,p.z]
        if(j)rod(g,bark,a,b,.056,5)
        if(j%2)ball(lit,[0xffe886,0xff8771,0xffdb9d][(i+j)%3],p.x,p.y-.46,p.z,.43,.65,.43,7)
        else if(j&&j<10)cone(g,[jade,rose,brass][(i+j)%3],p.x,p.y-.62,p.z,0,.76,1.25,4)
        a=b
      }
    }
    for(const s of k<0?[454,486,532]:[441,512,552]){
      const t=anchor(g,s,k*21);t.rotation.y-=k*1.17
      box(t,oak,0,1.18,0,10.4,2.54,4.1)
      for(const i of sides){
        box(t,bark,4.8*i,3,0,.29,6,.4)
        for(let j=-4;j<=4;j++)box(t,j%2?cream:(k<0?rose:jade),j*1.24,6.75,1.75*i,1.24,.27,4.31).rotation.x=.54*i
      }
      for(let j=-4;j<=4;j++){
        box(t,j%2?cream:brass,j*1.1,1.72,2.1,1.08,1.32,.22)
        cone(t,oak,j*1.1,2.74,.4,.31,.55,.55)
        ball(t,[rose,brass,leaves[2]][(j+4)%3],j*1.1,3.21,.42,.49,.43,.5,7)
      }
    }
  }
  for(const [i,s] of [465,493,506,523,536,552,571,591].entries()){
    const k=i%2?1:-1
    const q=anchor(root,s,k*(i>5?12:10.5)),guest=performer(q,i%3===0)

    guest.body.scale.setScalar(i>5?.74:.88)
    guest.body.rotation.y=-k*.66
    dance.push(guest)
  }
  const stage=anchor(root,581,-13.8),planks=group(stage)
  stage.rotation.y-=.54
  box(planks,plum,0,.8,0,6.66,1.67,10)
  box(planks,brass,0,1.48,0,6.8,.23,10.17)
  for(let i=-4;i<=4;i++)box(planks,i%2?oak:pine,0,1.76,i*1.12,6.93,.24,1.1)
  for(const k of sides){
    box(planks,bark,-3.16,5,k*4.68,.33,10,.33)
    ball(planks,brass,-3.16,10,k*4.68,.56,.56,.56)
    box(planks,rose,-3.2,6,k*4.1,.55,7,1.57)
  }
  box(planks,plum,-3.31,5,0,.33,9.72,8)
  box(planks,brass,-3.06,9.6,0,.35,.41,9.87)
  merge(planks);merge(g);glows(lit)
  const host=performer(stage,false)
  host.body.position.y=1.89;host.body.scale.setScalar(1.3)
  const star=group(host.arms[1],0,-1.7,.52)
  for(let j=0;j<4;j++)box(star,j%2?0xffd020:cream,0,0,0,.28,1.22,.23).rotation.z=j*PI/4
  glows(star)
  const burst=group(stage)
  for(let i=0;i<26;i++)ball(burst,i%3?0xffe584:cream,2*sin(i*2.4),i*.22,2*cos(i*2.4),.12,.21,.12,5)
  glows(burst)
  return (s,time,low)=>{
    const lift=ease(519,544,s),tip=ease(543,552,s),vanish=ease(553,560,s),recoil=ease(556,567,s)
    host.body.visible=s<560
    host.body.scale.setScalar(1.3*(1-vanish))
    host.body.position.y=1.89+2.8*vanish
    host.body.rotation.y=.54+.55*ease(502,531,s)
    host.arms[0].rotation.z=-.31-(1-lift)*(1.91+.41*sin(8*time))
    host.arms[1].rotation.z=.64+1.91*lift-.68*tip
    host.arms[1].rotation.x=-tip
    burst.visible=!low&&s>553&&s<573
    const shimmer=ease(553,573,s)
    burst.position.y=2.31+4.4*shimmer
    burst.rotation.y=shimmer*1.92
    burst.scale.set(1+shimmer,1-shimmer,1+shimmer)
    dance.forEach(({body,arms},i)=>{
      const beat=sin(time*4.2+i*3),jump=i>=4?recoil:0
      body.position.y=-.11+(low?0:.32*Math.abs(beat))+.49*sin(PI*jump)
      body.rotation.z=.13*beat+.26*jump
      if(i>4){
        const start=i%2?-.66:.66,turn=i===6?2.97:i===5?-2.2:-1.25
        body.rotation.y=start+(turn-start)*ease(502,548,s)+.27*jump
      }
      arms[0].rotation.z=-1.04-.58*beat-jump
      arms[1].rotation.z=1.04-.58*beat+jump
    })
  }
}

export function party(scene){
  const root=group(scene),pasture=group(root),cottage=group(root),field=group(root)
  village(pasture)
  const delivery=courier(pasture),welcome=home(cottage),act=fair(field)
  return ({s,time,low})=>{
    root.visible=s<837
    if(!root.visible)return
    pasture.visible=s<550
    cottage.visible=s<601
    field.visible=s>35&&s<824
    if(pasture.visible)delivery(s,time)
    if(cottage.visible)welcome(s)
    if(field.visible)act(s,time,low)
  }
}
