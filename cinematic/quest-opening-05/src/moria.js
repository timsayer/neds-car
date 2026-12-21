import {furnace} from './furnace.js'
import {pass,west} from './pass.js'
import {halls} from './halls.js'
import * as T from 'three'
import {V,group,model,solid,anchor,inst,geometry,cone,box,ball,rod,ring,glow,halo,merge,bake} from './kit.js'
import {frame,at,ease,mix,clamp,PI,TAU,windowed} from './route.js'
import {oak} from './land.js'
import {sides,friends} from './cast.js'
import {river,surface} from './water.js'
import {stone,base,marble,pale,gold,ebony,bark,linen} from './built.js'
const {sin,cos}=Math
function chamber(ctx){
 const {root,center,stat,maps,g,rand,anim,arch,passage,column,lamp,person,forge,motes,flames,site,set}=ctx
 // The bridge under the duel and the road never share a transform.
 const pit=center(0,root),stage=group(pit),span=group(pit,0,6,-7)
 const obsidian=solid(0x423947,{map:maps.stone,normalMap:maps.sn}),iron=0x342d33
 forge(pit,0,-22,-9,281,64)
 box(stage,iron,0,86,0,445,14,445)
 for(let j=0;j<44;j++){
  const a=TAU*j/44,r=185+5*sin(j*4)
  if(sin(a)>0&&Math.abs(r*cos(a))<119)continue
  cone(stage,iron,r*cos(a),32,r*sin(a),19,24,135,7)
  if(j%2)cone(stage,obsidian,110*cos(a),64,110*sin(a),1,11,rand(37,74),6)
 }
 for(let j=0;j<22;j++){
  const a=j*TAU/22
  if(sin(a)>0&&Math.abs(169*cos(a))<119)continue
  const p=group(stage,169*cos(a),-12,169*sin(a))
  column(p,0,0,95,0x47383c);cone(p,obsidian,0,15,0,13,9,96,6)
  rod(p,iron,[-5,36,0],[11,49,10],4.21)
 }
 const falling=[],facing=g.side
 for(let i=-9;i<=9;i++){
  const plank=group(span,i*4.64,0,0)
  box(plank,obsidian,0,-1.06,0,4.73,2.11,7.19)
  box(plank,0xa17655,0,-.23,0,4.75,.48,7.41)
  if(i%2===0&&Math.abs(i)>2)cone(plank,obsidian,0,-21,0,4.8,2.64,40,7)
  for(let k of [-1,1]){
   box(plank,0x4e3838,0,-.76,k*3.61,4.61,.58,.41)
   box(plank,0xb48154,0,-1.43,k*3.68,2.19,.56,.43).rotation.z=PI/4
  }
  if(Math.abs(i)<=3)falling.push([plank,i])
 }
 for(let k of sides){
  cone(stage,obsidian,k*43,-13,-7,12,8,36,8)
  for(let j=0;j<4;j++)cone(stage,obsidian,k*rand(49,55),rand(-11,-5),-7+rand(-9,9),4.1,.32,rand(11,28),7)
 }
 bake(stage)
 const foe=group(span,-g.side*31,0,0),body=group(foe),core=group(body),hot=glow(0xff7923,3.5)
 // A walking basalt furnace with a split mask and articulated stone gauntlets.
 cone(core,iron,0,11.23,0,4.65,6.85,11,8);ball(core,iron,0,19,0,4.77,4.66,4.18)
 for(let j=0;j<11;j++){
  const a=j*TAU/11
  rod(core,hot,[4.71*sin(a),7.7,4.71*cos(a)],[6.72*sin(a+.11),16.1,6.72*cos(a+.11)],.23)
  cone(core,iron,5.25*cos(a),16.9,5.25*sin(a),1.56,.1,6.93,5)
 }
 for(const k of sides){
  rod(core,hot,[k*.48,19.4,4.18],[k*3.47,20.34,3.18],.42)
  box(core,hot,k*.69,17.6,4.1,.37,1.15,.31)
  cone(core,iron,k*2.51,22,0,1.67,.06,6.42,5).rotation.z=-k*.24
  ball(core,0x403137,k*6.7,15,0,3.91,3.81,3.91)
 }

 const arms=[],legs=[]
 for(let k of sides){
  const arm=group(body,k*6.9,15,0)
  cone(arm,iron,0,-4,0,1.81,2.83,8.49,8);ring(arm,hot,0,-7,0,2.02,.34).rotation.x=PI*.5
  ball(arm,iron,0,-9.41,0,2.68,2.92,2.62)
  if(k===1){
   rod(arm,hot,[0,-9,0],[0,-20,1.61],.58)
   for(let j=0;j<8;j++)cone(arm,hot,0,-12-j,1.1,.78,0,2.7).rotation.z=-.39
  }
  bake(arm);arms.push(arm)
  const leg=group(foe,k*2.76,7.69,0)
  cone(leg,iron,0,-3.54,0,1.77,2.36,7.6);ball(leg,iron,0,-6.89,1.19,2.35,1.28,3.81);bake(leg);legs.push(leg)
  flames(body,k*4.5,17,0,3.91)
 }
 foe.rotation.y=PI*.5*g.side
 const wizard=person('wizard',.54,0,'raise',6.48,0,-PI*.5*g.side,group(span,g.side*9,0,0))
 const staff=group(wizard.p,-3*g.side,0,0)
 rod(staff,0x9f7245,[0,0,0],[0,12,0],.24)
 ball(staff,glow(0x96f8ff,6),0,12,0,.67,.89,.67);halo(staff,0xaff7ff,0,12,0,11,.84)
 const key=new T.PointLight(0x85eaff,720,31,1.54)
 key.position.set(0,10,1);staff.add(key)
 const pulse=ring(span,glow(0xfff4aa,2.7),0,.14,0,1,.064)
 pulse.rotation.x=PI/2
 const firelight=new T.PointLight(0xff530d,1250,100,1.61);firelight.position.set(0,2,-22);pit.add(firelight)
 for(let i=0;i<4;i++)motes(.186+i*.182,25*g.side,-21,18,25,36,190,0xff7c22,.51)
 passage(.016,.119,0x342d39,13,false,0xff673a)
 passage(.304,.327,0x40343a,12);passage(.524,.55,0x322b33,12)
 passage(.797,.901,0x463535,14);arch(.947,pale,15)
 for(let j=0;j<19;j++){
  const p=set(.105+j*.04,-g.side*27)
  column(p,0,0,34,0x5a4443)
  if(j%3===0)lamp(p,0,6,1,1,0xff6520)
 }
 anim.push((u,t)=>{
  const walk=ease(.14,.426,u),raise=ease(.338,.423,u),strike=ease(.427,.478,u),recoil=ease(.56,.61,u),drop=ease(.622,.734,u)
  foe.position.set(-g.side*(32-21*walk-4*strike),-58*drop,0)
  body.position.y=.23*cos(walk*PI*14);body.rotation.x=.25*strike-.51*recoil+.89*drop
  legs[0].rotation.x=.37*sin(walk*PI*14);legs[1].rotation.x=-legs[0].rotation.x
  arms[1].rotation.x=-.46-2.43*raise+2.31*strike-1.17*recoil;arms[0].rotation.x=-.63-.39*walk
  pulse.visible=u>.556&&u<.635;pulse.scale.setScalar(.7+24*recoil)
  for(const [p,i] of falling){let h=ease(.59+.006*Math.abs(i),.72,u);p.rotation.z=h*i*.76;p.position.y=-39*h*h}
  wizard.p.position.y=-44*ease(.656,.734,u)**2;wizard.p.rotation.z=-.87*ease(.642,.735,u);wizard.p.visible=u<.77
  staff.rotation.z=-g.side*.27*sin(PI*raise)
  firelight.intensity=1200+239*sin(t*8)+1700*windowed(u,.58,.59,.026)
 })
 furnace(ctx,pit,span,body,core,foe,arms,wizard)
 bake(core)
}
export function moria(c){
 const {id,stat,root,g,site,set,center,anim,person,party,arch,passage,gate,lamp,ent,rand,tower,column,rubble,models,maps,motes,beacon,march,flames,sail,standard}=c
 if(id===11)pass(c)
 if(id===12)west(c)
 if(id===13)halls(c)
 if(id===14)chamber(c)
 if(id===15){
  // Opposing flets share their suspension bridge in a single local frame.
  for(const u of [.11,.275,.44,.753,.914]){
   const tree=set(u),h=rand(11,14)
   for(const k of sides){
    const p=group(tree,k*16,0,0)
    cone(p,0x775032,0,11,0,3.37,1.15,31,11)
    for(let j=0;j<7;j++){
     const a=TAU*j/7,x=cos(a),z=sin(a)
     rod(p,bark,[1.8*x,6,1.8*z],[6*x,-3.5,6*z],.81)
     rod(p,0x866042,[0,h+4,0],[8*x,h+10,8*z],.98)
     ball(p,[0xe5a13c,0xffce42,0xc7792b][j%3],9*x,h+10+rand(-2,2),9*z,8,3.56,8,7)
     rod(p,0x835126,[0,h-5,0],[5.8*x,h,5.8*z],.31)
     rod(p,marble,[5*x,h,5*z],[4.3*x,h+4.4,4.3*z],.16)
     lamp(p,5*x,h+2.3,5*z,.23)
    }
    cone(p,0xac7643,0,h,0,5.91,6.4,.67,18)
    cone(p,0x4d7964,0,h+5.6,0,6.2,1.37,3.2,14)
    cone(p,gold,0,h+4.01,0,6.31,6.32,.22,14)
    for(let j=0;j<38;j++){
     const a=j*.235,step=box(p,0xb3834c,3.65*cos(a),h*j/38,3.65*sin(a),2.53,.35,1.25)
     step.rotation.y=-a
    }
   }
   const y=x=>h-1.72+.0172*x*x
   for(let j=-10;j<=10;j++){
    box(tree,bark,j,y(j),0,1.06,.21,2.52).rotation.z=.034*j
    for(let k of sides){
     if(!(j%2))rod(tree,gold,[j,y(j),k],[j,y(j)+1.2,k],.056)
     rod(tree,linen,[j,y(j)+1.2,k],[j+1,y(j+1)+1.2,k],.063)
    }
    if(!(j%5))lamp(tree,j,y(j)-.65,0,.3)
   }
   motes(u,0,0,14,26,16,132,0xffdd6b,.21,'snow')
  }
  const dais=site(.612,-13.2)
  cone(dais,0x92755b,0,-1.58,0,5,4.86,3.2,24)
  cone(dais,marble,0,.08,0,4.92,4.92,.17,24)
  cone(dais,marble,0,.87,0,.62,1.48,1.4,16)
  ring(dais,gold,0,1.56,0,1.49,.084).rotation.x=PI/2
  model(dais,new T.CircleGeometry(1.43,36).rotateX(-PI/2),surface(c,0x49ceda,.28),0,1.58,0)
  const lady=person('lady',.612,0,'idle',3.85,0,.65,group(dais,-1.23,.17,-1.71))
  const bearer=person('bearer',.612,0,'bow',2.65,0,2.68,group(dais,.21,.17,2.17))
  const phial=group(root)
  ball(phial,glow(0xceffff,4),0,0,0,.18,.38,.18)
  cone(phial,gold,0,.38,0,.16,.14,.13)
  halo(phial,0x91ffff,0,0,0,4.81)
  anim.push(u=>{
   const r=ease(.512,.581,u)
   lady.pose('UpperArmR',-1.24+.92*r);bearer.pose('UpperArmR',-1.91+.73*r)
   bearer.pose('Torso',.31*(1-r))
   phial.position.copy(lady.grip.getWorldPosition(V())).lerp(bearer.grip.getWorldPosition(V()),r)
   phial.position.y+=sin(r*PI)*.72
  })
 }
 if(id===16){
  for(let k of sides){
   const p=set(k===1?.579:.492,k*21.36,-1.31)
   p.rotation.y-=k*.32
   // Project the stone grain by distance so the plinth and face read at
   // the same scale, independent of each individual primitive's UVs.
   const c=solid(0x8d877a,{normalMap:maps.sn,normalScale:new T.Vector2(.52,.52)})
   c.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
     #include <uv_vertex>
     vNormalMapUv=vec2(position.x*.81+position.z*.57, position.y+position.z*.34)*.17;
    `)
   }
   for(let j=0;j<3;j++){
    cone(p,j===0?0x64665e:0x817d6e,0,1.45+j*2.86,0,14.22-j*.39,14.17-j*.39,.64,9)
   }
   for(let j=0;j<20;j++){
    const a=TAU*j/20
    ball(p,0x6e756c,cos(a)*13.48,.42,sin(a)*13.48,1.42,rand(.63,2.3),1.67,6)
   }
   for(let i=-3;i<=3;i++){
    const h=4.4-Math.abs(i)*.72
    cone(p,c,i*1.44,66.9+h/2,Math.sqrt(26-i*i*2.07),.94,.23,h,5)
    rod(p,0x878378,[i*.91,57.3,4.8],[i*.42,50.5+Math.abs(i)*.72,6.2],.65)
    rod(p,0xb2ac99,[i*1.63,43,5.68],[i*.74,37+Math.abs(i)*1.1,8.19],.51)
   }
   for(const j of sides)rod(p,c,[.22*j,62.79,5.21],[3.74*j,63.81,3.43],.73)
   cone(p,c,0,24,0,11.23,7.32,51,10)
   for(let j=0;j<10;j++){
    let a=j*.63;rod(p,c,[10.57*cos(a),1,10.57*sin(a)],[6.49*cos(a+.12),47,6.49*sin(a+.12)],1.19)
   }
   cone(p,c,0,3,0,14,13,7,9);ball(p,c,0,49,0,10.1,8.42,6.42)
   ball(p,c,0,60,0,5.42,7.31,5.31);cone(p,c,0,65.46,0,5.43,5.44,3.21,10)
   cone(p,c,0,54.53,4.6,.61,3.44,7.64,8);ball(p,c,0,60.3,5.38,1.02,1.97,1.3)
   for(let i of sides){
    box(p,0x5d615e,i*2.02,61.84,4.61,2.23,.61,.89)
    rod(p,c,[i*6.45,48,0],[i*8.13,39,6],3.92)
   }
   rod(p,c,[-k*8,39,6],[-k*11,52,12],3.01)
   ball(p,c,-k*11,54,11.97,3.41,4.6,2.23)
   for(let j=-2;j<=2;j++)rod(p,c,[-k*11+j,54,12],[-k*11+j*1.42,61-Math.abs(j)*.62,12],.73)
   rod(p,c,[k*8,39,6],[k*7,29,7.1],2.93)
   ball(p,c,k*7,28,7,2.66,3.32,2.86)
   rod(p,c,[k*7,31,8],[k*7,7,8],1.07)
   rod(p,c,[k*3,25,8],[k*11,25,8],.82)
  }
 }
}
