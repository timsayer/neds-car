// Both approaches see this same house. Everything inside is placed on the
// surveyed floor, so a rear view or a stop in the bend works like any road.
import * as T from 'three'
import {group,V,anchor,glow,solid,rod,cone,box,ball,ring,bake,model,geometry,halo} from './kit.js'
import {door,back} from './opening.js'
import {PI,TAU,frame,ease,windowed,clamp,mix} from './route.js'
const {sin,cos,sqrt}=Math
export function bagEnd(c){
 const {g,root,stat,rand,anim,lamp,maps,person,writing}=c
 const oak=solid(0xb87842,{map:maps.wood,normalMap:maps.wn,side:T.DoubleSide})
 const walnut=solid(0x64402d,{map:maps.wood,normalMap:maps.wn,side:T.DoubleSide})
 const lime=solid(0xf5ce94,{map:maps.stone,side:T.DoubleSide})
 const moss=solid(0x94b753,{map:maps.grass,normalMap:maps.gn,side:T.DoubleSide})
 const brass=solid(0xf2bb57,{roughness:.31,metalness:.52}),white=0xffdaa1,iron=0x302622
 const honey=glow(0xffac42,2.43),sides=[-1,1]
 const y0=2.43,R=3.27
 // The flanks grow out of the flower banks. The passage is cut out of the
 // plaster with a circular arch whose chord at ground level clears the wheels.
 for(let end of [false,true]){
  const wall=anchor(stat,end?back:door)
  if(end)wall.rotation.y+=PI
  const outline=new T.Shape(),edge=13.81
  outline.moveTo(-edge,-1)
  for(let j=0;j<=72;j++){
   const t=PI*(1-j/72)
   outline.lineTo(edge*cos(t),-.19+8.47*sin(t))
  }
  outline.lineTo(edge,-1)
  const cut=new T.Path();cut.absarc(0,y0,R,0,TAU,true);outline.holes=[cut]
  model(wall,new T.ExtrudeGeometry(outline,{depth:.54,bevelEnabled:false,curveSegments:48}),lime,0,0,-.54)
  ring(wall,walnut,0,y0,.04,R+.13,.26,72)
  ring(wall,oak,0,y0,.25,R+.14,.09,72)
  for(let i=0;i<=26;i++){
   const a=(i+.5)*PI/27
   box(wall,i%2?0xb9764c:0xac5530,(R+.545)*cos(a),y0+(R+.545)*sin(a),.044,.604,.425,.27).rotation.z=a
  }
  for(const k of sides){
   for(let i=0;i<3;i++){
    const x=k*(6.33+1.75*i),y=2.85-.36*i,r=i===0?1.28:.78
    const w=group(wall,x,y,.02)
    model(w,new T.CircleGeometry(r,28),honey)
    ring(w,walnut,0,0,.075,r,.151);ring(w,brass,0,0,.16,r-.119,.033)
    for(let a of [0,1])box(w,walnut,0,0,.105,r*2,.091,.086).rotation.z=PI*a/2
    box(w,oak,0,-r-.16,.23,2*r+.34,.38,.74)
    for(let j=0;j<13;j++){
     const X=(j/6-1)*r
     ball(w,0x44732e,X,-r+.035,.44,.27,.29,.24,6)
     ball(w,j%3?0xffba12:0xd14c34,X,-r+.29+.15*sin(j),.48,.119,.126,.12,6)
    }
   }
   rod(wall,iron,[k*4.37,3.89,0],[k*4.37,3.89,.84],.055)
   lamp(wall,k*4.37,3.31,.75,.32)
   cone(wall,iron,k*4.37,2.85,.75,.31,.31,.091)
   for(let j=0;j<74;j++){
    const x=k*rand(end?5.04:8.36,15.1),z=rand(.7,4.39),h=rand(.19,.72)
    ball(wall,j%3?0x547826:0x669c3f,x,-.03,z,.58,h,.69,6)
    ball(wall,[0xe22b23,0xffcc54,0xd4b6e5,white][j%4],x,h-.039,z,.15,.17,.14,6)
   }
   for(let j=0;j<8;j++)box(wall,0x815437,k*((end?5.1:8.14)+j*1.44),.53,4.46,.17,1.35,.19)
   for(let h of [.43,.94])box(wall,0xbc8a5a,k*(end?10.3:13.34),h,4.43,10.42,.18,.17)
  }
  for(let i=0;i<59;i++){
   let a=i*PI/59,b=(i+1)*PI/59
   const v=t=>[13.78*cos(t),8.42*sin(t),.23]
   rod(wall,walnut,v(a),v(b),.28)
   ball(wall,i%4?0x6a8832:0x45601c,13.75*cos(a),8.72*sin(a),.39,.72,.46,.65)
   if(i%2)ball(wall,i%3?0xfeb52f:white,13.61*cos(a),8.64*sin(a),.89,.141,.155,.146)
  }
  if(!end)writing(group(wall,0,0,.25),'BAG END',7.03,5.28)
 }
 // An earth-covered hill and two chimney stacks span the actual bend.
 const roof=anchor(stat,door),section=back-door
 const p=[],idx=[],uv=[]
 for(let i=0;i<=22;i++)for(let j=0;j<=44;j++){
  const q=i/22,t=PI*j/44,m=Math.sin(PI*q)
  p.push((14.5+m*4.96)*cos(t)+m*1.27,9.17*sin(t)+m*(3.91+.65*sin(3*t))-.16,-q*section)
  uv.push(9*j/44,section*q/6)
  const a=i*45+j
  if(i&&j)idx.push(a-46,a-1,a,a-46,a,a-45)
 }
 model(roof,geometry(p,idx,uv),moss)
 for(const x of [-6,5]){
  box(roof,0xa45134,x,12.4,-13-x,1.51,4.28,1.51)
  for(let i=0;i<9;i++)box(roof,0x76412e,x,10.48+i*.47,-13-x,1.56,.06,1.56)
  box(roof,walnut,x,14.62,-13-x,1.91,.32,1.91)
  for(let k of sides)cone(roof,0x79361d,x+k*.38,15.2,-13-x,.31,.28,.97,12)
 }
 const hinge=anchor(root,door),pivot=group(hinge,-R,y0,.11),leaf=group(pivot,R)
 const green=solid(0x196746,{map:maps.wood,normalMap:maps.wn})
 for(let i=-10;i<=10;i++){
  const x=i*.299
  box(leaf,green,x,0,0,.291,2*sqrt(3.19**2-x*x),.22)
 }
 ring(leaf,0x153c2a,0,0,.04,3.117,.14,64)
 for(let y of [-1.42,1.42]){
  box(leaf,iron,-1.95,y,.15,1.76,.18,.08)
  for(let x of [-2.6,-1.44,-1.09])ball(leaf,brass,x,y,.22,.093,.093,.09)
 }
 ring(leaf,brass,0,0,.139,.36,.054);ball(leaf,brass,0,0,.28,.29,.29,.31,16)
 bake(leaf)
 // Entrance and exit are joined by a swept timber shell. Each rib is cut
 // perpendicular to the spline, with deeper bays for the pantry and library.
 const inner=group(root)
 const arch=(t,r=3.67)=>[r*cos(t),1.94+3.4*sin(t)]
 for(let j=0;j<26;j++){
  const pos=[],uv=[],ix=[]
  for(let i=0;i<=72;i++){
   const s=door+section*i/72
   for(let n of [j,j+1]){
    const [x,y]=n===0?[3.67,-.13]:n===26?[-3.67,-.13]:arch((n-1)*PI/24)
    const f=frame(s,x,y)
    pos.push(f.x,f.y,f.z);uv.push(i/9,n*.26)
   }
   const a=i*2
   if(i)ix.push(a-2,a-1,a+1,a-2,a+1,a)
  }
  model(inner,geometry(pos,ix,uv),j===0||j===25?walnut:oak)
 }
 const volumes=[0x7d2821,0x274649,0xbc683e,0x865532,0x294e2b,0x39231e]
 for(let i=0;i<8;i++){
  const bay=anchor(inner,door+1+i*4.8)
  for(let k of sides){
   box(bay,walnut,3.43*k,1.05,0,.34,2.32,.43)
   for(let y of [.19,1.91])box(bay,oak,3.47*k,y,0,.82,.23,.67)
  }
  for(let j=0;j<20;j++){
   const a=arch(j*PI/20,3.43),b=arch((j+1)*PI/20,3.43)
   rod(bay,walnut,[...a,0],[...b,0],.24,8)
  }
  if(i%2===1){
   rod(bay,brass,[0,5.24,0],[0,4.41,0],.037)
   lamp(bay,0,4.22,0,.33)
   ring(bay,brass,0,4.2,0,.37,.034).rotation.x=PI/2
  }
  if(i===7)break
  for(let k of sides){
   const nook=anchor(inner,door+3.35+i*4.8,3.25*k)
   nook.rotation.y-=k*PI/2
   if((k===1?i:6-i)%3===0){
    for(let h of [0,.85,1.7,2.55,3.4])box(nook,walnut,0,h,0,3.36,.14,.77)
    for(let x of [-1.7,1.7])box(nook,walnut,x,1.68,0,.13,3.39,.77)
    for(let h=0;h<4;h++)for(let j=0;j<13;j++){
     const r=rand(.43,.77),x=(j-6)*.244
     box(nook,volumes[(i+j+h)%6],x,h*.85+.065+r/2,.087,.227,r,.44)
     for(let t of [.22,.81])box(nook,brass,x,h*.85+.065+r*t,.312,.199,.033,.02)
    }
   }else if(i%2){
    ring(nook,walnut,0,2.14,-.08,1.34,.19)
    model(nook,new T.CircleGeometry(1.32,32),honey,0,2.14,0)
    for(let h of [0,1])box(nook,oak,0,2.14,.07,2.65,.115,.13).rotation.z=h*PI/2
    box(nook,oak,0,.74,.14,3.34,.19,.71)
    for(let x of [-1.13,1.13]){
     cone(nook,0x9e4626,x,1,.25,.17,.27,.44)
     for(let j=0;j<5;j++)ball(nook,j===2?0xfc954a:0x5a833e,x+.21*sin(j*2.4),1.34+.15*cos(j),.33,.12,.19,.098)
    }
   }else{
    box(nook,walnut,0,1.17,0,3.3,.27,.98)
    for(let j of [-1,1])box(nook,oak,1.37*j,.61,.14,.22,1.22,.49)
    for(let j=0;j<5;j++){
     const x=(j-2)*.59
     ball(nook,j%2?0xb4672f:0xf7cf83,x,1.58,.13,.24,.31,.245)
     cone(nook,j%2?0xd3904f:0xdfa762,x,1.89,.13,.122,.143,.24)
     ring(nook,brass,x+.229,1.64,.13,.129,.03)
    }
    box(nook,brass,0,2.94,-.06,2.33,1.48,.088)
    box(nook,0x597653,0,2.94,.052,2.17,1.32,.079)
    for(let j=0;j<4;j++)ball(nook,0x293f24,.56*cos(j*2.26),2.63,.12,.47,.29,.077)
    ball(nook,white,.38,3.19,.108,.19,.19,.059)
   }
  }
 }
 for(let i=0;i<72;i++){
  const rug=anchor(inner,door+.28+i*.49,0,.043)
  box(rug,i%16===2?0xb48a51:0x833129,0,0,0,3.66,.035,.59)
  for(let k of sides)for(let x of [1.49,1.71])box(rug,0xe0a957,k*x,.028,0,.066,.024,.62)
  if(i%3===0)box(rug,0xd59954,0,.026,0,.47,.012,.47).rotation.y=PI/4
 }
 bake(inner)
 const lantern=new T.PointLight(0xffb464,0,14,1.62)
 root.add(lantern)
 const frodo=person('bearer',door/g.len,2.38,'idle',3.15,0,-.4)
 const fp=frodo.p,shadow=model(fp,new T.CircleGeometry(.78,18).rotateX(-PI/2),new T.MeshBasicMaterial({color:0x331200,transparent:true,opacity:.4}),0,.057,0)
 anim.push((u,t,dt,cam,s,cars)=>{
  const first=Math.max(s,...cars.map(c=>c.s))
  const phase=ease(door-29,door-9,first)
  pivot.rotation.y=phase*PI*.504
  const clear=ease(door-45,door-13,first),wave=sin(PI*clear)
  const a=frame(door-1.76-.81*wave,1.09+7.19*clear,.046+.074*Math.abs(sin(clear*8*PI)))
  fp.position.set(a.x,a.y,a.z)
  fp.visible=s>door-98&&s<door+11
  frodo.body.rotation.y=-1.37+clear*.83
  frodo.pose('Head',-.03,.33*sin(PI*clear)-.19*clear)
  frodo.pose('Torso',.24*wave,-.26*wave)
  frodo.pose('UpperArmR',-1.28+.92*clear,.31, .5+.92*clear+.32*sin(8*t)*clear)
  frodo.pose('ForearmR',-.31-.35*clear,0,.21+.39*clear)
  frodo.pose('UpperArmL',-.24,0,-.51-.22*cos(5*t))
  frodo.pose('ThighL',.44*sin(clear*8*PI));frodo.pose('ThighR',-.44*sin(clear*8*PI))
  inner.visible=Math.abs(s-door)<107||s>=back&&s<back+155
  const l=frame(clamp(s+2,door-2,back-2),0,3.84)
  lantern.position.set(l.x,l.y,l.z)
  lantern.intensity=67*windowed(s,door-26,back+2,15)
 })
}
