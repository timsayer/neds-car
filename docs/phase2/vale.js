// 10 • The Observatory. Stand-in travellers read a sun compass.
// Plan in route coordinates, s increasing clockwise on the right bend:
// arrival arcade 3925–3957 → under 4326 at 3990 → open court.
// Two unobstructed sectors at 4000–4070 and 4070–4120 look into
// the raised dais (4110,+16). The far bank (4205,+17) answers its signal.
// Exit arcade 4282–4302 → upper gallery over 3990. Water comes from Phase 1.
import {anchor,group,box,cone,ball,rod,merge,ease} from './kit.js'
import {frame} from './route.js'
import {performer} from './performer.js'

const {sin,cos,PI}=Math
const pearl=0xf6e8c7, sandstone=0xd4b88a, alabaster=0xfff5dc, bronze=0xa77242
const brass=0xffc659, dusk=0x284053, jade=0x317577, pine=0x164447, timber=0x743f34
const sides=[-1,1]

function linden(g,x,y,z,h){
  const p=group(g,x,y,z)
  cone(p,timber,0,h*.29,0,h*.062,h*.024,h*.65,6)
  for(let i=0;i<5;i++){
    const a=i*2.4, r=i===4?0:.23*h, u=r*sin(a),v=r*cos(a),w=h*(.56+.093*i)
    rod(p,0x75483c,[0,h*.32,0],[u,w,v],h*.026,5)
    ball(p,[0xb46527,0xd78922,0xffbb27,0xef9820,0xffda5b][i],u,w,v,h*.26,h*.18,h*.24,6)
  }
}

// Octagonal belvederes with lantern windows, verdigris roofs and needle finials.
function pavilion(g,x,y,z,h,r){
  const p=group(g,x,y,z)
  cone(p,pearl,0,h*.5,0,r*.84,r*.77,h,8)
  cone(p,pine,0,h-.1,0,r*.89,r*.89,.85,8)
  cone(p,brass,0,h+.45,0,r*1.18,r*1.18,.25,8)
  cone(p,jade,0,h+1.2,0,r*1.2,r*.63,1.35,8)
  cone(p,pine,0,h+r*.6+1.86,0,r*.66,.12,r*1.2,8)
  cone(p,brass,0,h+r*1.2+2.44,0,.31,.03,2.3,6)
  for(let j=0;j<8;j++){
    const t=group(p);t.rotation.y=(j+.5)*PI/4
    box(t,dusk,0,h-3,r*.72,r*.46,4,.25)
    box(t,j%3?0xffbe5d:0x568681,0,h-3,r*.75,r*.35,3.51,.23)
    box(t,bronze,0,h-3,r*.79,.15,3.51,.18)
  }
}

// Outlying streets have their own stepped silhouette and planted balconies.
function terrace(parent,x,z,y,yaw){
  const g=group(parent,x,0,z);g.rotation.y=yaw
  cone(g,0x586b67,0,y*.42,0,24,17,y*1.1,9)
  cone(g,0x607d49,0,y-.83,0,18,19,1.7,9)
  box(g,sandstone,0,y-1,9,34,2,9)
  box(g,pearl,0,y,9,35,.48,10)
  box(g,0xb08969,0,y+9,12,34,1.04,3)
  box(g,pine,0,y+9.76,12,35,.51,4)
  for(let i=-3;i<=3;i++){
    const u=i*5
    cone(g,alabaster,u,y+4,12,.48,.32,8.5,7)
    cone(g,brass,u,y+7.54,12,.4,.68,.52,7)
    for(const k of sides)rod(g,pearl,[u,y+6.1,12],[u+k*2.51,y+8.76,12],.31,6)
    if(i%2)ball(g,0x477451,u,y+.46,13,2.5,.75,1,6)
  }
  pavilion(g,0,y,-2,16,6)
  if(y>15)pavilion(g,-10,y,3,y>20?21:11,4.6)
  else linden(g,-10,y,3,9)
  linden(g,10,y,4,11)
  for(let i=0;i<12;i++){
    const h=(i+1)*y/12
    box(g,i%2?sandstone:pearl,0,h*.5,25-i,6,h,1.14)
  }
  merge(g)
}

function arcade(parent,a,n,spacing){
  const g=group(parent)
  for(let j=0;j<=n;j++){
    const s=a+j*spacing,p=anchor(g,s),slope=frame(s).slope
    for(const k of sides){
      const x=k*9
      cone(p,pearl,x,3.45,0,.55,.4,7.6,8)
      for(const h of [.5,5.8,6.41])cone(p,h===5.8?bronze:sandstone,x,h,0,.85,.7,.53,8)
      // Faceted pointed arches. Open the lower sides for the valley view.
      const half=[[9,5.5],[7.98,7.32],[5.65,8.85],[2.6,9.55],[0,10.55]]
      for(let i=1;i<half.length;i++){
        const [u,v]=half[i-1],[w,t]=half[i]
        rod(p,pearl,[k*u,v,0],[k*w,t,0],.52,7)
        rod(p,brass,[k*u,v,.5],[k*w,t,.5],.095,5)
      }
      box(p,pine,k*8.46,4.13,.5,.68,1.62,.75)
      cone(p,0xffd26a,k*8.37,4.12,.81,.45,.4,1.15,6)
      if(j<n){
        const beam=group(p,0,0,0);beam.rotation.x=Math.atan(slope)
        box(beam,jade,k*5.1,10.4,-spacing/2,10.68,.45,spacing+.45).rotation.z=-k*.199
        box(beam,bronze,k*9,9.04,-spacing/2,.67,.79,spacing+.46)
        for(const d of [0,1])
          rod(beam,pearl,[x,5.9,-spacing*d],[x,9,-spacing/2],.34)
      }
    }
    box(p,brass,0,9.38,.15,1.26,1.26,.72).rotation.z=PI/4
    box(p,jade,0,9.38,.63,.8,.8,.27).rotation.z=PI/4
  }
  merge(g)
}

// Pedestrian arcades connect the hillside terraces above their orchards.
// Neither these paths nor the circular plinth are parts of the racing road.
function colonnade(land,[x,z,y],[u,v,h]){
  const p=group(land,x,0,z),length=Math.hypot(u-x,v-z)
  p.rotation.y=-Math.atan2(v-z,u-x)
  const bays=5,d=length/bays
  for(let i=0;i<bays;i++){
    const a=i*d,top=y+1+(h-y)*i/bays,b=top+(h-y)/bays
    rod(p,pearl,[a,top,0],[a+d,b,0],1.39,8)
    rod(p,bronze,[a,top+2.9,0],[a+d,b+2.9,0],.23,6)
    for(let j=0;j<5;j++){
      const Y=top+j*(b-top)/5
      rod(p,sandstone,[a+d*j/5,Y+1,0],[a+d*j/5,Y+3,0],.17,5)
    }
    if(i){
      cone(p,pearl,a,top*.5-1,0,1.62,.93,top,7)
      cone(p,sandstone,a,top-5.7,0,1.25,1.79,1,7)
      for(const k of sides)
        rod(p,pearl,[a,top-7,0],[a+k*d*.46,top-.55+k*(b-top)*.46,0],.9,6)
    }
  }
  merge(p)
}

function landscape(root){
  const land=anchor(root,4040)
  // Long axes relative to the lower approach. Keep the cross street at z=50 clear.
  const skyline=group(land)
  for(const [x,z,h] of [[-105,191,73],[93,196,86],[108,115,64],[-111,97,57],
      [-91,-44,82],[4,-138,76],[79,-153,97],[182,-47,81],[193,48,107],
      [-151,31,83],[-193,75,124],[-161,124,91]]){
    for(let j=-1;j<=1;j++){
      const H=h*(1-.34*Math.abs(j)),q=group(skyline,x+26*j,-3,z+12*j)
      cone(q,j===0?0x68818a:0x53757b,0,H/2,0,37,4,H,7)
      cone(q,0xe0efeb,0,H*.976,0,10,0,H*.25,7).rotation.z=.12
      cone(q,0x3e6051,0,H*.16,0,41,15,H*.36,8)
    }
  }
  merge(skyline)
  const tiers=[[-55,170,13,.86],[-53,103,19,.8],[48,96,16,-.86],[-49,-25,17,1],
    [19,-98,23,.4],[104,-81,12,-.57],[150,6,21,-1.7],[112,88,18,-2.36],
    [-104,-7,27,.58],[-101,116,18,2.15]]
  for(const args of tiers)terrace(land,...args)
  for(const i of [0,3,4,5,6])colonnade(land,tiers[i],tiers[i+1])
  arcade(root,3925,4,8)
  arcade(root,4282,3,6.65)
  const edges=group(root)
  for(let i=0;i<15;i++){
    const s=4041+15.8*i,p=anchor(edges,s,-16-(i%3)*3,-frame(s).y)
    linden(p,0,0,0,10+i%4*1.9)
    for(let j=-2;j<=2;j++)ball(p,j%2?0x548458:0x668a47,3,1.2,j*3,3.1,1.5,3,6)
  }
  for(const s of [3797,3829,3854,3879,3911,3950,4024]){
    for(const k of sides){
      if(k===1&&(s===3879||s===3911||s===4024))continue
      const p=anchor(edges,s,k*18,-frame(s).y)
      linden(p,0,0,0,12+s%7)
      ball(p,0x668758,0,.72,0,8,1.65,11,7)
    }
  }
  merge(edges)
}

function envoy(root,colour,scale,cap){
  const actor=performer(root,false),uniform=group(actor.body)
  actor.body.scale.setScalar(scale)
  cone(uniform,colour,0,1.86,0,1.07,.71,2.23,10)
  cone(uniform,brass,0,.82,0,1.09,1.03,.16,10)
  cone(uniform,colour,0,2.77,0,.99,.73,.6,10)
  box(uniform,brass,0,2.29,.87,.21,1.36,.08)
  cone(uniform,cap,0,4.88,0,1.23,.94,.27,10)
  cone(uniform,colour,0,5.39,0,1.04,.67,.92,10)
  if(cap===brass){
    for(const k of sides)ball(uniform,pearl,k*.54,6.24,-.1,.24,.79,.22).rotation.z=-k*.56
  }else{
    cone(uniform,cap,0,5.8,0,.76,.54,.33,10)
    box(uniform,timber,0,2.11,-.78,1.82,1.91,.94)
    box(uniform,bronze,0,2.53,-1.21,1.9,.73,.32)
  }
  merge(uniform)
  actor.shadow=ball(root,0xb99569,0,.016,0,1.31*scale,.028,.71*scale,9)
  return actor
}

export function vale(scene){
  const root=group(scene)
  landscape(root)
  const island=anchor(root,4040,50), plaza=group(island)
  for(const [h,r,c] of [[-.25,42,sandstone],[.17,41,alabaster],[.58,40,brass],[.98,39.8,pearl]])
    cone(plaza,c,0,h,0,r,r,.43,48)
  cone(plaza,jade,0,1.21,0,23,23,.045,36)
  cone(plaza,0x45744b,0,1.27,0,18,18,.1,28)
  for(let i=0;i<8;i++){
    linden(plaza,14*sin(i*.79),1.24,14*cos(i*.79),9+3*(i%3))
  }
  pavilion(plaza,0,1.25,0,17,7)
  for(let i=0;i<32;i++){
    const bed=group(plaza);bed.rotation.y=i*PI/16
    ball(bed,0x438465,0,1.55,20,2.16,.62,1.19,6)
    for(let j=-1;j<=1;j++)ball(bed,j?0xf69765:pearl,j,2.08,20,.45,.34,.45,5)
  }
  merge(plaza)

  const court=anchor(root,4110,16,1.21), dais=group(court)
  // A midnight dial against the warm stone. One moving needle responds to
  // the surveyor setting a crystal into the socket.
  cone(dais,bronze,0,.19,0,3,2.63,.38,16)
  cone(dais,dusk,0,1.37,0,1.34,1,2.27,12)
  for(const y of [.72,2.46])cone(dais,brass,0,y,0,1.46,1.51,.18,12)
  const dial=group(dais,0,3.42,0)
  dial.rotation.order='YXZ';dial.rotation.set(-.24,-.28,0)
  for(const [z,r,c] of [[0,2.17,bronze],[.15,2.11,brass],[.26,1.86,dusk]]){
    cone(dial,c,0,0,z,r,r,.18,24).rotation.x=PI/2
  }
  for(let i=0;i<16;i++){
    const p=group(dial);p.rotation.z=i*PI/8
    box(p,alabaster,0,1.57,.38,.11,i%4?.24:.57,.12)
  }
  merge(dais)
  const needle=group(court,0,3.42,0)
  needle.rotation.order='YXZ';needle.rotation.set(-.24,-.28,0)
  cone(needle,0xff6a36,0,.85,.5,.41,.03,1.59,5)
  cone(needle,0x9cece4,0,-.73,.5,.01,.36,1.35,5)
  merge(needle)
  const jewel=group(court)
  cone(jewel,0x82f4f0,0,.38,0,.71,.01,.83,6)
  cone(jewel,0x349ba5,0,-.38,0,.01,.71,.72,6)
  merge(jewel)
  const leader=envoy(court,0x60306c,1.52,brass)
  const scout=envoy(court,0xcd462d,1.05,pine)
  const company=[envoy(court,jade,1.14,bronze),envoy(court,0x32488d,1.24,bronze)]
  const departure=anchor(root,4205,17,1.21-frame(4205).y)
  const guide=envoy(departure,0x96404f,1.37,brass)
  const porter=envoy(departure,0x1c6876,1.1,timber)
  const banner=group(guide.arms[0],0,-1.2,.44)
  rod(banner,bronze,[0,-1,0],[0,3.85,0],.078)
  box(banner,0xdc5c26,-1.03,2.87,0,2.14,1.55,.12)
  box(banner,brass,-1,2.87,.07,.83,.83,.12).rotation.z=PI/4
  merge(banner)
  const team=[scout,leader,guide,porter,...company]
  const hand=jewel.position.clone(),socket=hand.clone().set(-.16,3.55,.79)
  return ({s,time,low})=>{
    root.visible=s>=3540
    if(!root.visible)return
    const walk=ease(3999,4050,s),place=ease(4043,4062,s),signal=ease(4052,4082,s)
    const beat=sin(walk*6*PI),nod=sin(signal*PI)
    scout.body.position.set(-4.7+1.85*walk,.24*Math.abs(beat),4.5-3.5*walk)
    scout.body.rotation.y=1.94-.67*walk-.42*signal
    scout.arms[1].rotation.x=-1.12-.5*walk+.92*signal
    scout.arms[0].rotation.x=.44*beat
    for(const [i,k] of sides.entries())scout.legs[i].rotation.x=.43*k*beat
    scout.arms[1].localToWorld(hand.set(0,-1.23,.72))
    court.worldToLocal(hand)
    jewel.position.lerpVectors(hand,socket,place)
    jewel.rotation.y=low?0:time*.86
    needle.rotation.z=-1.12+2.24*signal
    leader.body.position.set(4,0,-1.1)
    leader.body.rotation.y=-.79+.64*signal
    leader.body.rotation.x=.13*nod
    leader.arms[0].rotation.z=-.28-1.15*ease(4026,4058,s)+.98*signal
    leader.arms[1].rotation.z=.23+1.78*signal
    company.forEach((a,i)=>{
      const k=sides[i],answer=ease(4058+i*9,4098+i*9,s)
      a.body.position.set(k*4.15,0,-6.8-2*answer)
      a.body.rotation.y=-k*.59-1.76*answer
      a.legs[0].rotation.x=.37*sin(answer*PI*2)
      a.legs[1].rotation.x=-a.legs[0].rotation.x
      a.body.rotation.x=.24*sin(answer*PI)
      a.arms[1-i].rotation.z=-k*(.21+1.8*sin(answer*PI))
    })
    const lift=ease(4084,4140,s),leave=ease(4138,4210,s)
    guide.body.position.set(3,0,-1)
    guide.body.rotation.y=-.39-.96*leave
    guide.arms[0].rotation.z=-.42-1.76*lift
    banner.rotation.z=-guide.arms[0].rotation.z
    guide.arms[1].rotation.z=.34+1.19*leave
    const stride=sin(leave*8*PI)
    porter.body.position.set(-3,.21*Math.abs(stride),5-13*leave)
    porter.body.rotation.y=.85+2*leave
    for(const [i,k] of sides.entries()){
      porter.legs[i].rotation.x=k*.46*stride
      porter.arms[i].rotation.x=-k*.39*stride
    }
    for(const a of team)a.shadow.position.set(a.body.position.x,.016,a.body.position.z)
  }
}
