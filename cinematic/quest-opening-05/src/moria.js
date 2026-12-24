import {pillars} from './pillars.js'
import {form,lock} from './sculpt.js'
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
import {threeCrossings} from './crossings.js'
function chamber(ctx){

 const {root,center,stat,maps,g,rand,anim,arch,passage,column,lamp,person,forge,motes,flames,site,set}=ctx
 // The bridge under the duel and the road never share a transform.
 const pit=center(0,root),stage=group(pit)
 const obsidian=solid(0x423947,{map:maps.stone,normalMap:maps.sn}),iron=0x342d33
 forge(pit,0,-22,-9,281,64)
 box(stage,iron,0,86,0,445,14,445)
 for(let j=0;j<44;j++){
  const a=TAU*j/44,r=185+5*sin(j*4)
  if(sin(a)>0&&Math.abs(r*cos(a))<158)continue
  cone(stage,iron,r*cos(a),32,r*sin(a),19,24,135,7)
  if(j%2)cone(stage,obsidian,110*cos(a),64,110*sin(a),1,11,rand(37,74),6)
 }
 for(let j=0;j<22;j++){
  const a=j*TAU/22
  if(sin(a)>0&&Math.abs(169*cos(a))<158)continue
  const p=group(stage,169*cos(a),-12,169*sin(a))
  column(p,0,0,95,0x47383c);cone(p,obsidian,0,15,0,13,9,96,6)
  rod(p,iron,[-5,36,0],[11,49,10],4.21)
 }
 // Recessed galleries on the far wall. No supports between the driver and the fight.
 for(const z of [-99,-132]){
  for(let i=-4;i<=4;i++){
   const bay=group(stage,i*33,-14,z)
   box(bay,obsidian,0,18,0,5.45,69,7)
   box(bay,iron,0,48,0,34,5,8)
   for(const k of [-1,1]){
    rod(bay,obsidian,[k*1.9,25,0],[k*6.7,39,0],2.56,6)
    rod(bay,obsidian,[k*6.7,39,0],[k*16.55,46,0],2.52,6)
    rod(bay,0x8a5535,[k*2,12,3.65],[k*2,27,3.65],.22)
    for(const h of [12,13,25,26,49])box(bay,0x634745,0,h,0,6.83,.68,8.21)
    box(bay,glow(0xfe691e,1.5),k*1.18,19,3.53,.35,8,.41)
   }
  }
 }
 bake(stage)
 threeCrossings(ctx,pit,obsidian)
 for(const u of [.152,.42,.725])motes(u,24*(u===.42?-1:1),-12,22,23,38,152,0xff8932,.48)
 arch(.965,pale,12,false,5.8)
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
  const lady=person('lady',.612,0,'idle',4.36,0,.47,group(dais,-1.23,.17,-1.71))
  const bearer=person('bearer',.612,0,'bow',2.65,0,2.68,group(dais,.21,.17,2.17))
  const phial=group(root)
  ball(phial,glow(0xceffff,4),0,0,0,.18,.38,.18)
  cone(phial,gold,0,.38,0,.16,.14,.13)
  halo(phial,0x91ffff,0,0,0,4.81)
  anim.push(u=>{
   const r=ease(.512,.581,u)
   lady.pose('Head',.24+.1*r,-.17+.28*r);lady.pose('Torso',.14*r);lady.pose('ForearmR',-.61)
   lady.pose('UpperArmR',-1.24+.92*r);bearer.pose('UpperArmR',-1.91+.73*r)
   bearer.pose('Torso',.31*(1-r))
   phial.position.copy(lady.grip.getWorldPosition(V())).lerp(bearer.grip.getWorldPosition(V()),r)
   phial.position.y+=sin(r*PI)*.72
  })
 }
 if(id===16)pillars(c)
}
