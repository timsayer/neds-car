import * as T from 'three'
import {group,ball,cone,rod,model,solid,geometry,bake,glow} from './kit.js'
import {lock,form} from './sculpt.js'
import {iron,cowl} from './mount.js'
import {at,ease,PI} from './route.js'
const {sin,cos}=Math
// Each membrane is stretched between two fingers. The inner edge is
// bowed under tension. Both wings flex a second time at the wrist.
function wing(p,sign,light){
 const arm=group(p,sign*.66,.19,0),joint=group(arm,3.58,.89,-.64)
 arm.scale.x=sign
 const skin=light?0x68482e:0x302936
 lock(arm,skin,[[0,0,0,.59],[1.55,.24,.57,.41],[3.6,.9,-.64,.247]],9)
 lock(joint,skin,[[0,0,0,.246],[2.97,.37,-.2,.154],[6.61,-.48,.63,.017]],8)
 if(light){
  for(const [base,n] of [[arm,11],[joint,15]]){
   for(let j=0;j<n;j++){
    const f=j/(n-1),outer=base===joint,x=f*(outer?5.95:3.4),y=outer?.34*sin(4*f)-.19*f:.89*f,z=outer?.39*f:.5*sin(PI*f)-.64*f
    for(let layer=0;layer<3;layer++){
     const plume=group(base,x,y+layer*.12,z)
     plume.rotation.y=outer?.06+1.26*f**2:.12
     const length=(outer?3.79+sin(f*PI)*.92-f*1.73:2.97+.79*f)*(1-layer*.266)
     const shaft=group(plume)
     shaft.rotation.x=PI/2
     form(shaft,[0x38281e,0x745239,0x93683e][layer],[[0,.29,.071],[length*.61,.436,.11],[length*.87,.295,.061],[length,.036,.018]],7)
     rod(plume,0xb58a5b,[0,.08,0],[0,.077,length*.79],.014)
    }
   }
  }
 }else{
  const sail=solid(0x513842,{side:T.DoubleSide,roughness:.68})
  for(const [base,tips] of [[arm,[[.12,-.52,3.47],[1.72,-.23,3.89],[3.58,.51,3.29]]],[joint,[[0,-.38,3.93],[1.74,-.51,4.67],[3.92,-.52,3.84],[5.36,-.47,2.52],[6.6,-.46,.66],[3,.37,-.18]]]]){
   const origin=base===arm?[3.58,.89,-.64]:[0,0,0]
   if(base===arm)tips.unshift([0,0,0])
   for(let i=1;i<tips.length;i++){
    const a=tips[i-1],b=tips[i],pos=[],ix=[]
    // Across the fingers the membrane sags, with a scalloped trailing
    // edge. Along the span, fold it into the wrist with the leading spar.
    for(let h=0;h<=8;h++)for(let j=0;j<=12;j++){
     const f=j/12,r=h/8,s=sin(f*PI),bow=.33*s*sin(PI*r),q=pos.length/3
     const xyz=origin.map((v,n)=>v+(a[n]*(1-f)+b[n]*f-v)*r)
     xyz[1]+=s*r*.18-bow+.046*sin(6*PI*f)*r
     xyz[2]-=(i===tips.length-1&&base===joint?0:.66*s)*r**3
     pos.push(...xyz)
     if(h&&j)ix.push(q-14,q-13,q,q-14,q,q-1)
    }
    model(base,geometry(pos,ix),sail)
    for(let j=1;j<4;j++){
     const points=[0,2,4,6,8].map(h=>[...pos.slice((13*h+3*j)*3,(13*h+3*j)*3+3),.031*(1-h*.109)])
     lock(base,0x392a32,points,4)
    }
    lock(base,skin,[[...origin,.14],[...b,.047],[b[0]*1.04,b[1]-.14,b[2]+.29,0]])
   }
  }
  lock(joint,0xc6ad82,[[.2,0,0,.14],[.29,.49,-.41,.106],[.11,.68,-.79,.01]])
 }
 bake(joint);arm.remove(joint);bake(arm);arm.add(joint)
 return (a,fold=0)=>{
  arm.rotation.z=(.03+.46*sin(a))*(1-fold)-.24*fold
  arm.rotation.y=-sign*1.19*fold
  joint.rotation.z=(-.091+.39*sin(a-.99))*(1-fold)-.32*fold
  joint.rotation.x=.13*cos(a)*(1-fold)
  joint.rotation.y=-.94*fold
 }
}
export function winged(c,u,k,light=false,landing=false){
 let stalk,face,mounted
 const p=c.site(u,k*8),body=group(p),skin=light?0x62412d:0x322f38
 ball(body,skin,0,0,0,1.23,1.09,2.48,16)
 if(light){
  for(let j=-4;j<=4;j++){
   const feather=group(body,j*.213,0,1.38);feather.rotation.y=j*.103
   lock(feather,j%2?0x372b24:0x684933,[[0,0,0,.41],[0,.09,2.58,.36],[0,.17,3.17,.087]]).scale.y=.39
  }
  ball(body,0xd7bc8f,0,.39,-1.78,.941,.96,1.2,14)
  ball(body,0xe5d3b1,0,.64,-2.49,.796,.736,.89,18)
  for(let j=0;j<16;j++){
   const a=j*PI/8
   lock(body,j%2?0xe2cfad:0xcdac83,[[.7*sin(a),.53+.61*cos(a),-2.56,.177],[.85*sin(a),.43+.87*cos(a),-1.93,.255],[1.09*sin(a),.19+cos(a),-1.07,0]])
  }
  lock(body,0xe3a932,[[0,.57,-2.93,.38],[0,.49,-3.49,.29],[0,.31,-3.84,.16],[0,.008,-3.83,.018]],10)
  for(let s of [-1,1]){
   ball(body,0x281b10,.538*s,.687,-3,.136,.105,.157)
   rod(body,0xffebba,[.31*s,.72,-3.23],[.806*s,1,-2.64],.12)
  }
 }else{
  lock(body,skin,[[0,.1,-.67,1.03],[0,.69,-1.83,.761],[0,1.41,-2.8,.579],[0,1.7,-4.11,.477],[0,1.28,-5.41,.497]],12)
  lock(body,0x716259,[[0,-.63,-1.12,.43],[0,.92,-3,.38],[0,1.19,-4,.294],[0,.91,-5.47,.322]],9)
  const tail=[]
  let stem=p
  for(let j=0;j<6;j++){
   const tip=group(stem,0,j===0?.06:0,j===0?1.15:1.52)
   const r=[.861,.54,.359,.245,.154,.081,.008]
   lock(tip,skin,[[0,0,0,r[j]],[0,0,.76,(r[j]+r[j+1])*.5],[0,0,1.56,r[j+1]]],13)
   for(let a=0;a<3;a++)lock(tip,0x211924,[[0,r[j]*.54,.51*a,r[j]*.26],[0,r[j]*1.77,.51*a+.41,.002]])
   bake(tip);tail.push(tip);stem=tip
  }
  const head=group(p,0,1.32,-5.52),jaw=group(head,0,0,0)
  lock(head,0x463b40,[[0,.14,.57,.506],[0,.07,-.22,.66],[0,-.19,-1.32,.306],[0,-.4,-1.79,.091]],11)
  lock(jaw,0x372a30,[[0,-.12,.13,.45],[0,-.69,-.79,.263],[0,-1.21,-1.52,.081]],9)
  for(let s of [-1,1]){
   ball(head,glow(0xffb966),.507*s,.17,-.63,.13,.055,.101)
   lock(head,0x211b26,[[s*.44,.22,-.74,.12],[s*.553,.56,.13,.191],[s*.671,.784,.88,.027]])
   for(let j=0;j<6;j++){
    cone(head,0xffe8bf,s*(.414-.042*j),-.47-j*.026,-.58-.172*j,.008,.068,.36-j*.017,5)
    cone(jaw,0xe3cfa6,s*(.274-.036*j),-.471-j*.091,-.57-.17*j,.058,.002,.224,5)
   }
  }
  for(let s of [-1,1]){
   lock(head,0x32242d,[[s*.37,.13,-.68,.153],[s*.54,.39,-.11,.137],[s*.61,.68,.68,.022]],9)
   lock(head,0x9f8161,[[s*.52,.31,-.18,.046],[s*.51,.25,-.54,.031],[s*.29,.11,-1.23,.003]])
   ball(head,0x170e15,s*.179,-.079,-1.46,.089,.072,.159,10)
   for(let j=0;j<9;j++){
    const l=j/8
    lock(body,0x665152,[[s*(.68-.27*l),.53+.87*l,-1.78-3.4*l,.087],[s*(.77-.29*l),.68+1.17*l,-1.62-3.4*l,.057],[s*(.86-.29*l),.71+1.35*l,-1.26-3.4*l,.004]])
   }
  }
  face=head
  head.remove(jaw);bake(head);bake(jaw);head.add(jaw)
  stalk=(t,v)=>{
   const snarl=sin(PI*v)**6
   jaw.rotation.x=-.55+.75*snarl+.09*cos(7*t)
   head.rotation.set(.16*sin(5*t)-.26*snarl,.24*k*sin(v*PI)+.087*cos(t*4),.16*sin(t*3))
   tail.forEach((q,j)=>q.rotation.set(.17*sin(t*4-.79*j),.33*cos(t*3.8-j*.64)+k*(v-.5)*.19,0))
  }
  for(let i=0;i<11;i++)cone(body,0x201c27,0,i<6?2.03+.263*sin(i*.67):1.35-(i-6)*.112,-5+.61*i,.193,.012,.884,6).rotation.x=.67
  const rider=mounted=group(landing?p:body,0,1.17,.17);rider.rotation.y=PI;rider.scale.setScalar(1.87)
  cone(rider,0x151521,0,.397,0,.48,.298,.837,11);if(!landing)iron(rider)
  else if(c.models['regent-iron']){
   // Only the original head and metalwork from the study. The cloak,
   // saddle, articulated weapon and fall remain the race versions.
   const metal=c.models['regent-iron'].clone(true)
   metal.position.set(0,-.042,.08);metal.scale.set(1.1,1,1.08)
   rider.add(metal)
  }else cowl(rider)
  for(let a of [-1,1]){
   if(landing&&a<0)continue
   rod(rider,0x26222e,[.281*a,.77,0],[.278*a,.438,.389],.121)
   rod(rider,0x1a1821,[.367*a,.17,0],[.723*a,-.619,.223],.162)
   rod(body,0x947761,[a*.518,1.98,-.54],[a*.51,1.31,-5.35],.038)
  }
 }
 for(let s of [-1,1]){
  const foot=group(body,s*.621,-.57,.67)
  lock(foot,skin,[[0,0,0,.4],[s*.27,-.526,.51,.28],[s*.223,-1,-.01,.197]])
  lock(foot,light?0xd38b33:0x574148,[[s*.223,-1,-.01,.183],[s*.227,-1.496,-.51,.122]])
  for(let j=-1;j<=1;j++)lock(foot,0x1d1617,[[s*.226,-1.45,-.48,.116],[s*.226+j*.27,-1.51,-.86,.096],[s*.23+j*.32,-1.78,-1,.067],[s*.23+j*.31,-1.929,-.84,.007]])
 }
 bake(body)
 const wings=[-1,1].map(s=>wing(p,s,light));p.scale.setScalar(light?1.43:1.79)
 if(landing)return {p,head:face,rider:mounted,pose(t,v,fold){
  stalk(t,v)
  for(const flap of wings)flap(t*5.46+u*7,fold)
 }}
 c.anim.push((progress,t)=>{
  const v=ease(u-.23,u+.09,progress),f=at(c.g,u,k*(30-v*55),12.6+69*(v-.56)**2)
  p.visible=v>0&&v<1
  p.position.set(f.x,f.y,f.z);p.rotation.set(.27-v*.61,f.yaw+PI*.7*k,k*.51*cos(PI*v),'YXZ')
  if(stalk)stalk(t,v)
  for(let flap of wings)flap(t*(light?3.27:4.06)+u*7)
 })
 return p
}
