import * as T from 'three'
import {group,ball,cone,rod,model,solid,geometry,bake,glow} from './kit.js'
import {lock,form} from './sculpt.js'
import {iron} from './mount.js'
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
    let a=tips[i-1],b=tips[i],pos=[...origin],ix=[]
    for(let j=0;j<=10;j++){
     const f=j*.1,s=sin(f*PI)
     pos.push(a[0]*(1-f)+b[0]*f,a[1]*(1-f)+b[1]*f+.18*s,a[2]*(1-f)+b[2]*f-(i===tips.length-1&&base===joint?0:.66*s))
     if(j)ix.push(0,j,j+1)
    }
    model(base,geometry(pos,ix),sail)
    lock(base,skin,[[...origin,.14],[...b,.047],[b[0]*1.04,b[1]-.14,b[2]+.29,0]])
   }
  }
  lock(joint,0xc6ad82,[[.2,0,0,.14],[.29,.49,-.41,.106],[.11,.68,-.79,.01]])
 }
 bake(joint);arm.remove(joint);bake(arm);arm.add(joint)
 return a=>{arm.rotation.z=.03+.46*sin(a);joint.rotation.z=-.091+.39*sin(a-.99);joint.rotation.x=.13*cos(a)}
}
export function winged(c,u,k,light=false){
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
  lock(body,skin,[[0,.06,1.1,.914],[0,.09,3.6,.432],[.28,-.54,6.3,.27],[1.16,-.77,8.46,.147],[2.2,.01,10.1,.013]],10)
  const head=group(body,0,1.32,-5.52)
  lock(head,0x463b40,[[0,.14,.57,.506],[0,.07,-.22,.66],[0,-.19,-1.32,.306],[0,-.4,-1.79,.091]],11)
  lock(head,0x372a30,[[0,-.12,.13,.45],[0,-.69,-.79,.263],[0,-1.21,-1.52,.081]],9)
  for(let s of [-1,1]){
   ball(head,glow(0xffb966),.507*s,.17,-.63,.13,.055,.101)
   lock(head,0x211b26,[[s*.44,.22,-.74,.12],[s*.553,.56,.13,.191],[s*.671,.784,.88,.027]])
   for(let j=0;j<6;j++){
    cone(head,0xffe8bf,s*(.414-.042*j),-.47-j*.026,-.58-.172*j,.008,.068,.36-j*.017,5)
    cone(head,0xe3cfa6,s*(.274-.036*j),-.471-j*.091,-.57-.17*j,.058,.002,.224,5)
   }
  }
  for(let i=0;i<16;i++)cone(body,0x201c27,0,i<6?2.03+.263*sin(i*.67):1.35-(i-6)*.112,-5+.61*i,.193,.012,.884,6).rotation.x=.67
  const rider=group(body,0,1.17,.17);rider.rotation.y=PI;rider.scale.setScalar(1.87)
  cone(rider,0x151521,0,.397,0,.48,.298,.837,11);iron(rider)
  for(let a of [-1,1]){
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
 c.anim.push((progress,t)=>{
  const v=ease(u-.23,u+.09,progress),f=at(c.g,u,k*(30-v*55),12.6+69*(v-.56)**2)
  p.visible=v>0&&v<1
  p.position.set(f.x,f.y,f.z);p.rotation.set(.27-v*.61,f.yaw+PI*.7*k,k*.51*cos(PI*v),'YXZ')
  for(let flap of wings)flap(t*(light?3.27:4.06)+u*7)
 })
 return p
}
