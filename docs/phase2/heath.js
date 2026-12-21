// 06–08 art study. All movements are local decoration driven by the Phase 1
// viewer. The race owns the road, bridge, timing and checkpoint state.
import {anchor, group, box, ball, rod, cone, merge, ease} from './kit.js'
import {performer} from './performer.js'
import {cavalry} from './riders.js'

const {PI,sin,cos,abs}=Math, sides=[-1,1]
const wood=0x50302c, cedar=0xa96239, chalk=0xffdfab, slate=0x43465a, gold=0xffb636
const stone=0x747686, pale=0xaaaab5, dark=0x303149, blue=0x267484

function lamp(p,x,y,z){
  cone(p,wood,x,y-.85,z,.26,.58,.35,6)
  cone(p,0xffdf77,x,y,z,.46,.57,1.38,6)
  cone(p,wood,x,y+.94,z,.82,.15,.53,6)
  for(const k of sides)box(p,cedar,x+k*.49,y,z,.09,1.45,.15)
}

function barrel(p,x,z){
  cone(p,cedar,x,1,z,.89,1.03,2,10)
  for(const y of [.29,1.62,2])cone(p,wood,x,y,z,1+y*.042,1+y*.042,.14,10)
  cone(p,0xbd8550,x,2.08,z,.96,.96,.05,10)
}

function lattice(p,x,y,z,tint){
  box(p,wood,x,y,z,3.6,3.7,.31)
  box(p,tint,x,y,z+.17,3.17,3.12,.14)
  box(p,wood,x,y,z+.28,3.49,.17,.13)
  box(p,wood,x,y,z+.28,.24,3.48,.13)
  box(p,cedar,x,y-1.85,z+.32,4.24,.28,.94)
}

// Front wall faces +Z. The first floor stands on actual masonry piers
// when this is used as a gatehouse. Leave both openings clear below it.
function hall(p,w,height,plaster,roof,gate=false){
  const base=gate?10:0
  box(p,plaster,0,base+height/2,0,w,height,12)
  for(const k of sides){
    const wall=group(p,0,base,k*6.06)
    wall.rotation.y=k<0?PI:0
    for(const y of [0, height/2, height])box(wall,wood,0,y,0,w+.48,.41,.36)
    for(let i=-2;i<=2;i++){
      const x=w*i/4
      box(wall,wood,x,height/2,0,.51,height,.44)
      if(i<2){
        const m=x+w/8
        lattice(wall,m,height*.75,.13,i%3?0xffbe50:0xe99240)
        if(!gate && i!==0)lattice(wall,m,height*.25,.13,i%2?0x794536:0xffcb69)
        else rod(wall,wood,[x,.15,.19],[x+w/4,height*.5,.19],.22,4)
      }
    }
    for(let j=0;j<6;j++){
      const z=.63+j*1.26
      box(p,j%2?roof:shade(roof),0,base+height+4.43-z*.61,k*z,w+2,.52,1.62).rotation.x=k*.55
      if(j<5)box(p,plaster,0,base+height+2-z*.29,k*z,w,4.1-z*.58,1.28)
    }
  }
  box(p,wood,0,base+height+4.58,0,w+2.2,.43,.57)
  box(p,0x934735,w*.26,base+height+3.61,2,2.25,6.5,2.21)
  box(p,wood,w*.26,base+height+6.72,2,2.7,.47,2.76)
  if(gate)return
  const door=group(p,w/8,0,6.35)
  box(door,wood,0,2.6,0,4.4,5.45,.29)
  for(let i=-2;i<=2;i++)box(door,blue,.7*i,2.4,.21,.64,4.8,.16)
  ball(door,gold,1.21,2.54,.39,.21,.21,.19,6)
  box(door,cedar,0,5.94,1.1,6.3,.35,3.6).rotation.x=.26
  lamp(door,-2.88,3.86,.65)
}
function shade(c){return c===slate?0x55526a:0x9b483d}

function threshold(p,inn){
  if(inn)hall(p,36,10,chalk,slate,true)
  else box(p,wood,0,9.43,0,26,2.6,5)
  for(const k of sides){
    const d=inn?12:5
    box(p,0x756053,k*13.5,4.7,0,8,10.3,d)
    for(let j=0;j<5;j++)box(p,j%2?0xb98b69:0xaf7152,k*10.6,j*1.9+.93,0,2.66,1.82,d+.37)
    for(const z of sides){
      const q=group(p,0,0,z*(d/2+.5))
      for(let j=0;j<5;j++){
        const a=(j+.5)*.314
        box(q,j%2?0x916854:0xe3b77d,k*9.85*cos(a),6.22+3.41*sin(a),0,1.65+1.5*sin(a),1.21,.92).rotation.z=-k*Math.atan2(3.41*cos(a),9.85*sin(a))
      }
      lamp(q,k*9.56,4.45,0)
    }
    if(!inn){
      cone(p,stone,k*13,6,0,4.75,4.3,13,8)
      cone(p,slate,k*13,15.7,0,5.2,.11,8,8)
      box(p,0xffc759,k*13,9,4.06,1.29,3.2,.29)
      for(let j=0;j<7;j++)box(p,cedar,k*(1+j*1.64),11.5,0,1.25,2,4.94)
    }
  }
  if(inn){
    for(const z of [-4,0,4]){
      box(p,wood,0,9.37,z,20,.59,.56)
      for(const k of sides)rod(p,wood,[k*9.4,6.37,z],[k*5.8,9.4,z],.32,5)
    }
  }
}

// A trotting copper pony on a swinging, enamelled shield.
function signboard(p){
  const g=anchor(p,2306,-5.8,13.2)
  box(g,wood,-2.89,.35,0,9,.48,.54)
  const sign=group(g)
  for(const k of sides)rod(sign,wood,[k*1.73,0,0],[k*1.73,-1.38,0],.11)
  ball(sign,gold,0,-3,0,3.34,2.65,.29,15)
  ball(sign,0x143c43,0,-3,.12,3.04,2.37,.3,15)
  const horse=group(sign,0,-2.94,.53)
  ball(horse,chalk,0,0,0,1.23,.48,.19)
  rod(horse,chalk,[-.65,0,0],[-1.26,1.18,0],.37)
  ball(horse,chalk,-1.58,.96,0,.67,.31,.18).rotation.z=.48
  rod(horse,chalk,[-1.31,1.12,0],[-1,1.83,0],.13)
  rod(horse,gold,[.88,.18,0],[2.31,-.63,0],.23)
  for(const k of sides){
    rod(horse,chalk,[k*.66,0,0],[k*1.42,-.47,0],.15)
    rod(horse,chalk,[k*1.42,-.47,0],[k*1.16,-1.32,0],.12)
    rod(horse,chalk,[k*.55,0,0],[k*.4,-1.57,0],.135)
  }
  return merge(sign)
}

function wayfarer(root,guard=false){
  const a=performer(root,false)
  const trim=group(a.body)
  if(guard){
    // Copper cowl, dark teal cape and a brass wayfinding light.
    ball(trim,0xb9472e,0,4.1,-.35,1.24,1.64,1.32,12)
    cone(trim,0x155463,0,1.99,-.52,1.4,.85,2.57,9)
    cone(trim,0xd9532a,0,4.86,-.12,1.31,.59,1.7,10)
    ball(trim,gold,0,3.06,.82,.32,.32,.2)
    const light=group(a.arms[0],0,-1.22,.55)
    rod(light,wood,[0,.38,0],[0,-.42,2.08],.11)
    lamp(light,0,-.34,2.12)
    light.scale.setScalar(.77)
    merge(light)
  }else{
    cone(trim,blue,0,4.94,0,1.24,.87,.73,10)
    ball(trim,gold,0,5.64,-.11,.42,.42,.42)
    box(trim,cedar,0,2.25,-.98,1.66,1.83,.89)
    rod(trim,chalk,[-.74,3.02,-.99],[.74,3.02,-.99],.35)
  }
  merge(trim)
  return a
}
function walk(actor,u,steps=5){
  const stride=sin(u*PI*steps)
  actor.legs[0].rotation.x=.63*stride
  actor.legs[1].rotation.x=-.63*stride
  return .28*abs(stride)
}

function nightWatch(p,x,z){
  const g=group(p,x,0,z)
  cone(g,0x28233b,0,2,0,1.42,.72,4.04,8)
  ball(g,dark,0,4.32,0,.95,1.2,.94)
  cone(g,0x693050,0,4.98,0,1.13,.17,1.43,8)
  for(const k of sides)ball(g,0xffb45b,k*.34,4.36,.89,.12,.09,.1,6)
  return merge(g)
}

function village(scene){
  const root=group(scene), masonry=group(root), court=group(root), paving=group(root)
  threshold(anchor(masonry,2201),false)
  threshold(anchor(masonry,2315),true)
  threshold(anchor(masonry,2516),true)
  const sign=signboard(root)
  for(const k of sides){
    for(const [i,s] of [2228,2257,2286,2545,2575].entries()){
      const house=anchor(masonry,s,k*19)
      house.rotation.y-=k*PI/2
      hall(house,26,11+2.1*cos(i+k),[0xdbb082,0xf8d29b,0xc99b76][(i+1+k)%3],i%2?slate:0x813c36)
      barrel(house,8,8.5)
      barrel(house,5.78,8.8)
    }
  }
  for(let i=0;i<7;i++){
    const house=anchor(court,2349+i*22,-19)
    house.rotation.y+=PI/2
    hall(house,29,11+2*sin(i),i%2?0xffdeaf:0xe3af85,i%3?0x873235:slate)
    // A galleried ring facing the courtyard, with short braces and flowers.
    box(house,wood,0,5.2,7.51,29,.44,3.35)
    for(let j=-6;j<=6;j++){
      const x=j*2.22
      box(house,cedar,x,6,9,.23,1.6,.23)
      if(j%3===0){
        box(house,wood,x,2.5,8.7,.42,5.4,.42)
        rod(house,wood,[x,3.48,8.7],[x+1.81,5.23,8.7],.17)
        box(house,cedar,x,6.63,9,3.46,.56,.87)
        for(let n=-2;n<=2;n++)ball(house,n%2?0xf96e62:0x679139,x+n*.65,7.02,9,.54,.49,.44,5)
      }
    }
    box(house,wood,0,6.91,9,29,.18,.28)
  }
  const island=anchor(court,2340,48)
  cone(island,0x967965,0,-.1,0,39.5,39.5,.32,38)
  // Lit open porch. Low props leave the beckoning gesture visible.
  const porch=anchor(court,2442,26.8)
  porch.rotation.y-=.73
  box(porch,wood,0,4.58,-3.6,21,9,3)
  box(porch,0xfeb14f,0,4.38,-1.94,8,8.6,.41)
  box(porch,0x873a32,0,9.3,1,24,1.23,12).rotation.x=.15
  for(const k of sides){
    box(porch,cedar,k*9.3,4.53,5,.63,9,.68)
    lamp(porch,k*8.45,5.93,5)
    barrel(porch,k*7.1,1.85)
    for(let j=0;j<5;j++)box(porch,0xac784e,k*6.7,1+j*1.63,-1.92,5.3,1.47,.76)
  }
  for(let i=0;i<5;i++)box(porch,0x8a5e49,12,.29+i*.48,i-2,3.3,.64+i*.91,1.13)
  const stable=anchor(court,2323,25)
  stable.rotation.y-=PI/2
  box(stable,wood,0,3.5,-4,24,7,1)
  box(stable,slate,0,7.68,0,26,.56,11).rotation.x=.13
  for(let i=-2;i<=2;i++){
    box(stable,cedar,i*5.7,3.56,3.75,.6,7.2,.6)
    for(const y of [1,1.9])box(stable,cedar,0,y,3.75,24,.2,.35)
    if(i===2)continue
    const x=i*5.7+2.8
    box(stable,0xde9f42,x,1.1,1.98,4,2.12,2.71)
    const coat=i%2?0xb26843:0x695048
    ball(stable,coat,x,3.1,1.09,1.28,1.52,2.12)
    rod(stable,coat,[x,3.62,2.39],[x,5.13,3.46],.87)
    ball(stable,coat,x,4.87,4.12,.74,.87,1.26)
    ball(stable,wood,x,4.48,5.23,.67,.56,.59)
    for(const k of sides){
      cone(stable,coat,x+k*.41,5.86,3.92,.31,.02,.97,5)
      ball(stable,dark,x+k*.56,5.14,4.74,.13,.18,.16,6)
    }
  }
  for(let s=2206;s<2599;s+=4){
    const k=s%8===2?1:-1
    const wet=anchor(paving,s,8.75*k)
    ball(wet,0x70818a,0,.016,0,1.03,.037,2+sin(s),7)
    for(let j=0;j<3;j++)box(wet,0xa7a897,.22*sin(s+j),.062,j*.41-.4,.93,.025,.075)
  }
  merge(masonry); merge(court); merge(paving)
  const keeper=performer(anchor(root,2388,12),true)
  const guide=wayfarer(anchor(root,2442,18),true)
  const guest=wayfarer(anchor(root,2419,16))
  const watcher=nightWatch(anchor(root,2542,12),0,0)
  guide.body.scale.setScalar(1.53)
  guest.body.scale.setScalar(.8)
  return ({s,time})=>{
    root.visible=s>1975&&s<2680
    if(!root.visible)return
    sign.rotation.x=.19*sin(time*2.72)
    const point=ease(2313,2355,s), retire=ease(2354,2395,s)
    keeper.body.rotation.y=-.79-retire
    keeper.arms[1].rotation.z=.27+1.52*point-1.31*retire
    keeper.body.position.set(3*retire,walk(keeper,retire),-2*retire)
    const welcome=ease(2349,2393,s), follow=ease(2378,2441,s)
    guide.body.rotation.y=-.47-.37*welcome
    const open=ease(2346,2461,s)
    guide.body.position.set(.94*open,walk(guide,open),9.2-17.5*open)
    guide.arms[1].rotation.x=-.31-welcome*(1.67+.45*sin(s*.31))
    guide.arms[0].rotation.x=-.63
    guest.body.rotation.y=.21+2.61*welcome
    guest.body.position.set(2.48*follow,walk(guest,follow,7),-10.61*follow)
    watcher.position.z=17-34*ease(2450,2516,s)
    watcher.rotation.y=-2.76
  }
}

function summit(scene){
  const root=group(scene), land=group(root)
  // Wind-broken crown, staged on the outside of the loop.
  const tower=anchor(land,2766,27)
  cone(tower,dark,0,1.1,0,17.5,13,3.61,12)
  for(let j=0;j<19;j++){
    const a=j*2*PI/19
    const wall=group(tower,12*sin(a),2,12*cos(a))
    wall.rotation.y=a
    const height=3+Math.floor(5*(1+cos(a+.5))+.86*sin(j*5))
    for(let i=0;i<height;i++){
      if(i>2&&i<6&&j%3===0)continue
      box(wall,[stone,pale,0x606678][(i+j)%3],0,1+i*2.1,0,4.01,2.06,2.19+.22*sin(i))
    }
    if(height>5)box(wall,stone,0,2.11*height,0,4.41,.62,2.66)
  }
  for(let s=2625;s<2868;s+=6){
    const onCurve=s>=2721
    if(!onCurve && s>2660 && s<2706)continue
    const wall=anchor(land,s,11.7)
    for(let i=0;i<2+sin(s*.28)*1.7;i++){
      box(wall,i%2?stone:0x67657a,0,i*1.18+.32,0,3.55,1.15,onCurve?7.9:5.79)
    }
    for(let j=0;j<6;j++){
      cone(wall,j%2?0x726f47:0x918456,-2+.3*sin(j),.71,j-.5*6,.31,.04,1.47,4).rotation.z=.52*sin(j)
    }
  }
  const camp=anchor(root,2815,-19.5,-.1)
  const shelf=group(camp)
  cone(shelf,0x716367,0,-.24,0,11.4,10.6,1.21,13)
  for(let j=0;j<15;j++){
    const a=j*.42
    ball(shelf,j%2?pale:stone,2+1.98*cos(a),.43,4+1.96*sin(a),.51,.45,.61,6)
  }
  for(const k of sides)rod(shelf,wood,[.64,.6,4+k],[3.67,.6,4-k],.35)
  merge(land);merge(shelf)
  const flame=group(camp,2,.65,4)
  for(let j=0;j<6;j++){
    const h=1.58+.71*(j%3)
    cone(flame,j%2?0xffeb72:0xff6722,.69*sin(j),h/2,.7*cos(j),.77,.04,h,6).rotation.z=sin(j)*.22
  }
  merge(flame)
  const pilgrim=wayfarer(camp), scout=wayfarer(camp,true), friend=performer(camp,true)
  friend.body.scale.setScalar(.79)
  const shade=nightWatch(camp,-6,-1)
  const reaching=group(shade,.76,3.52,0)
  rod(reaching,0x3b2440,[0,0,0],[.24,-2.36,.1],.45)
  ball(reaching,0x926e88,.25,-2.38,.12,.47,.49,.45)
  merge(reaching)
  const second=nightWatch(camp,-8,-4)
  return ({s,time})=>{
    root.visible=s>2450&&s<3090
    if(!root.visible)return
    const close=ease(2697,2740,s), reach=ease(2734,2755,s), startle=ease(2751,2766,s)
    const interpose=ease(2757,2788,s), back=ease(2779,2800,s), aid=ease(2780,2814,s)
    flame.scale.y=1+.21*sin(13*time)+.08*sin(20*time)
    shade.position.x=-8+5.1*close-5.63*back
    shade.rotation.z=.34*reach-.67*back
    reaching.rotation.z=.16+1.59*reach-1.32*back
    second.position.x=-9+3.68*close-3.3*back
    pilgrim.body.position.set(.29+2.32*startle,.43,-.7)
    pilgrim.body.rotation.y=-.92
    pilgrim.body.rotation.z=-.58*startle+.46*aid
    pilgrim.body.scale.set(.82,.85-.36*startle+.24*aid,.82)
    pilgrim.arms[0].rotation.z=-startle*1.6
    scout.body.position.set(7.4-8.1*interpose,.46+walk(scout,interpose),2-2*interpose)
    scout.body.rotation.y=-1.1
    scout.arms[0].rotation.x=-.32-1.42*interpose
    friend.body.position.set(8-3.32*aid,.37+walk(friend,aid,3),-4+3.5*aid)
    friend.body.rotation.y=-1.42
    friend.arms[0].rotation.x=-1.26*aid
  }
}

// Each sculpture has its own planted feet, knees, arm lines and torso lean.
// Moss, split stone and lichen stay rigid with the rest of the composition.
function sculpture(g,i){
  const rock=[0x847d72,0xa3a397,0x758381][i],moss=0x69853e
  const x=[-.84,0,2.14][i],y=[4.02,6.91,5.66][i],z=[1.5,0,.38][i]
  const head=[x*1.7,y+3.45,z+[2.6,.85,1.29][i]]
  const [hx,hy,hz]=head
  for(const k of sides){
    const knee=[k*(i===0?2.91:1.54)+x*.35,y*.48,i===0?2.8:.7]
    rod(g,rock,[k+x,y,z],knee,1.34)
    rod(g,rock,knee,[k*2,.72,0],1.11)
    ball(g,rock,k*2,.62,.69,1.33,.78,2.06,7)
    const elbow=[x+k*(i===1?3.59:3.22),y+(i===1&&k===1?3.8:.23),z+1.39]
    const hand=i===0?[k*2.3,1.12,4.12]:i===1?[x+k*2.91,k===1?hy+1:y-2.43,k===1?3:2]:[k===1?6.12:.27,k===1?1.25:4,1.57]
    rod(g,rock,[x+k*1.41,y+2,z],elbow,1.04)
    rod(g,rock,elbow,hand,.87)
    ball(g,rock,...hand,1.21,1.25,1.32,7)
    ball(g,moss,x+k*1.92,y+2.69,z,1.21,.44,1.18,6)
    cone(g,rock,hx+k*1.78,hy+.06,hz,.77,.12,2.42,6).rotation.z=-k*1.04
    ball(g,dark,hx+k*.72,hy+.12,hz+1.65,.37,.16,.23,6)
    ball(g,pale,hx+k*.78,hy+.54,hz+1.53,.94,.39,.52,7).rotation.z=k*.27
    cone(g,pale,hx+k*.81,hy-.97,hz+1.69,.27,.03,1.06,6)
  }
  ball(g,rock,x,y+.51,z,2.94,3.26,2.11,8)
  ball(g,rock,hx,hy,hz,1.98,2.15,1.83,9)
  ball(g,rock,hx,hy-.29,hz+1.92,.63,.66,.68,6)
  ball(g,stone,hx,hy-1.19,hz+1.31,1.42,.69,.82,8)
  ball(g,moss,hx-.37,hy+1.79,hz,1.44,.49,1.38,7)
  for(let j=0;j<6;j++)ball(g,moss,x+1.17*sin(j),y+j*.22,z+1.95,.28,.22,.12,5)
  rod(g,dark,[x-.31,y+1.44,z+2.06],[x+.25,y+.51,z+2.16],.06)
  rod(g,dark,[x+.25,y+.51,z+2.16],[x-.47,y-.69,z+2.04],.06)
}
function clearing(scene){
  const root=group(scene), land=group(root)
  const tableau=anchor(land,3106,-23)
  for(let i=0;i<3;i++){
    const g=group(tableau,2-i*2,0,13-i*13)
    g.rotation.y=.72+i*.13
    g.scale.setScalar([1,1.39,1.21][i])
    sculpture(g,i)
    for(let j=0;j<9;j++){
      const p=group(g,5*cos(j),.1,5*sin(j))
      for(const k of sides)cone(p,j%2?0x739445:0x4b6c43,k*.54,.76,0,.44,.04,2.72,4).rotation.z=-k*.62
    }
  }
  for(let i=-3;i<=3;i++){
    ball(tableau,i%2?stone:0x5f635a,-16,3,8*i,8,13+sin(i)*3,7,7)
    ball(tableau,i%2?0x666b57:0x686f64,-10,19+sin(i),8*i,13,4,8,7)
  }
  for(let s=2986;s<3236;s+=7){
    for(const k of sides){
      if(k<0&&s>3040&&s<3198 || k>0&&s>3168)continue
      const q=anchor(land,s,k*(20+6*sin(s)))
      ball(q,s%2?0x7b776a:0x675d54,0,0,0,5,3.5+sin(s),5,7)
      rod(q,wood,[0,0,0],[2,13,0],.89)
      for(let j=0;j<3;j++)ball(q,[0x506034,0x75843f,0xad9439][j],2+3*cos(j*3),10+2*j,2*sin(j),5.6,5.2,4.5,6)
    }
  }
  merge(land)
  const pair=anchor(root,3117,-11), traveller=wayfarer(pair),companion=performer(pair,true)
  const approach=anchor(root,3215,14)
  const ridge=group(approach)
  for(let n=-7;n<=7;n++){
    const z=n*4, top=-.4-z*.08025
    box(ridge,0x656351,0,top*.5-3,z,8.2,6+top,4.08)
    box(ridge,0x769643,0,top-.06,z,8.3,.18,4.07).rotation.x=.08025
    ball(ridge,0x515d45,3.8,top-.4,z,2,1.3,2.9,6)
  }
  merge(ridge)
  const mount=cavalry(approach,1,false)
  return ({s,time})=>{
    root.visible=s>2815&&s<3370
    if(!root.visible)return
    const discover=ease(3020,3060,s),turn=ease(3050,3089,s)
    traveller.body.rotation.y=-.1-.86*discover
    traveller.arms[0].rotation.z=-.29-1.95*discover
    companion.body.position.set(-.42,.06,-3.32)
    companion.body.scale.setScalar(.76)
    companion.body.rotation.y=-1.63*turn
    companion.body.rotation.z=.28-.13*turn
    const ride=ease(3101,3209,s)
    mount(place=>place(0,0,-1.85+3.21*ride,18-40*ride,0,1.93,time*1.87))
  }
}

export function heath(scene){
  const inn=village(scene), ruins=summit(scene), stones=clearing(scene)
  return sample=>{inn(sample);ruins(sample);stones(sample)}
}
