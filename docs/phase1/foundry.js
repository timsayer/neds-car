// Bellwick's walking kiln. Route distance drives the entire score, even on
// re-entry. Only harmless idle motions use the clock. All scenery lives on
// the central island with +X towards the island axis and -Z along the arc.
import * as T from '../three.js';
import {group,box,ball,cone,rod,anchor,merge,clamp,ease} from './kit.js';

const stone=0x635769, edge=0xae8f79, shale=0x3d3848, iron=0x242636,
      brass=0xffbc57, copper=0xab4c32, amber=0xff711a, coal=0x461d1e,
      ivory=0xffedb2, aqua=0x45dace;
const {sin,cos,PI}=Math;
function polar(g,a,r,h){
  g.position.set(-r*cos(a),h,-r*sin(a));
  g.rotation.y=-a;
  return g;
}
function band(g,c,y,r,h){
  cone(g,c,0,y,0,r,r,h,12);
}
function drum(g,x,y,z,r,h){
  let wheel=group(g,x,y,z);
  wheel.rotation.z=PI/2;
  band(wheel,iron,0,r,h);
  for(let i of [-1,1]){
    band(wheel,copper,i*h*.5,r*.84,.23);
    band(wheel,brass,i*h*.56,r*.38,.4);
  }
}
function island(parent){
  let p=group(parent);
  cone(p,shale,0,-2,0,51,49,17,48);
  cone(p,edge,0,6.3,0,49,50,1,48);
  cone(p,stone,0,6.9,0,50,50,.2,48);
  for(let j=0;j<46;j++){
    let a=j*2*PI/46;
    let b=polar(group(p),a,49,0);
    box(b,stone,0,1.8,0,3,9.9,4);
    box(b,copper,-1.6,5,0,.28,1.1,3.6);
    box(b,amber,-1.8,5,0,.15,.38,3);
    box(b,edge,10,6.99,0,18,.04,.16);
    if(j%2===0) {
      let h=13+4*sin(j*5);
      let vent=polar(group(p),a,18,h*.5+7);
      cone(vent,j%4===0?stone:shale,0,0,0,3.4,2.1,h,8);
      band(vent,copper,h*.5,2.3,1.3);
      band(vent,amber,h*.5+.7,1.8,.3);
    }
  }
  // Kiln stack with offset air pipes and a flared stone crown.
  cone(p,shale,0,22,0,16,9,39,16);
  for(let j=0;j<12;j++){
    let duct=polar(group(p),j*PI/6,10,0), h=40+(j%3)*4;
    cone(duct,stone,0,h/2,0,3.4,2,h,7);
    band(duct,edge,h-2,2.3,1.2);
    band(duct,copper,h,2.3,1.5);
    band(duct,amber,h+.8,1.8,.4);
  }
  for(let [h,r,c] of [[41,8,iron],[45,7,copper],[49,7.5,brass],[50,8,iron],[51,8.3,amber],[52,8.8,iron]]){
    band(p,c,h,r, h<49?6:1.1);
  }
  merge(p);
}
// Each joint is a separate, batched rigid part. Point the local Y axis
// down a bone and vary shaft length to match its two joint positions.
const up=new T.Vector3(0,1,0), dir=new T.Vector3();
function bone(parent,w,c){
  let g=group(parent);
  cone(g,c,0,.5,0,w*.84,w,1,8);
  band(g,iron,.15,w*1.07,.19);
  band(g,brass,.8,w*1.06,.1);
  band(g,amber,.92,w*.97,.05);
  merge(g);
  return (x,y,z,X,Y,Z)=>{
    g.position.set(x,y,z);
    dir.set(X-x,Y-y,Z-z);
    g.scale.y=dir.length();
    g.quaternion.setFromUnitVectors(up,dir.normalize());
  };
}
function leg(parent,side){
  let shin=bone(parent,1.35,iron), thigh=bone(parent,1.57,copper);
  let knee=group(parent),foot=group(parent),shade=group(parent);
  drum(knee,0,0,0,1.53,3.4);
  box(foot,iron,0,.65,0,3.4,1.3,5);
  for(let i=-1;i<2;i++)box(foot,copper,i*1.12,.7,-2.28,1,1.18,1.7);
  band(foot,brass,1.3,1.55,.35);
  ball(shade,shale,0,.05,0,2.2,.065,3.5);
  [knee,foot,shade].forEach(g=>merge(g));
  return (cycle,y,collapse)=>{
    let t=(cycle+(side<0?.5:0))%1;
    let swing=clamp(2*t-1);
    // Feet remain planted on the shelf for the support half of each stride.
    let da=(9.5-38*t+38*ease(0,1,swing))*.5/37*(1-collapse);
    let r=37-side*2.25;
    let x=37-r*cos(da),z=-r*sin(da);
    let h=2.05*sin(PI*swing)*(1-collapse);
    let kx=side*2.42,ky=(y+h)*.5+1,kz=z*.48-2-2.7*collapse-1.8*h*.5;
    foot.position.set(x,h,z);
    foot.rotation.y=-da;
    foot.rotation.x=.25*sin(swing*2*PI);
    shade.position.set(x,0,z);
    knee.position.set(kx,ky,kz);
    thigh(side*2,y,0,kx,ky,kz);
    shin(kx,ky,kz,x,h+1,z);
  };
}
function arm(parent,side,upper=false){
  let w=upper?1.6:1.2;
  let bicep=bone(parent,w,iron), wrist=bone(parent,w*1.23,copper);
  let elbow=group(parent), hand=group(parent);
  drum(elbow,0,0,0,w*1.35,w*2.1);
  box(hand,iron,0,0,0,3.1,3.1,3.1);
  for(let i=-1;i<2;i++){
    box(hand,brass,i*1.02,.22,-1.45,.89,2.55,1.16);
    box(hand,copper,i*1.02,-1,-1.19,.9,1,1.8);
  }
  box(hand,copper,side*1.52,0,-.6,1.1,1.25,2.5);
  if(upper){
    // A third arm carries a counterweighted, twin-faced press.
    rod(hand,iron,[0,-3.5,0],[0,4,0],.56);
    box(hand,iron,0,3.58,0,4.5,3.8,6.4);
    for(let i of [-1,1]){
      box(hand,brass,0,3.58,i*2.42,4.85,4.2,.52);
      box(hand,amber,i*2.28,3.58,0,.15,1,4.2);
    }
  }
  merge(elbow);merge(hand);
  return (step,wind,strike,recoil,down)=>{
    let a=side*step, x=side*4.1;
    let X=x+side*1.9,Y=2+a*2+recoil*4,Z=2-a*4;
    let u=x+side,v=-2+a*2+recoil*6,w=-3.1-a*5+6*recoil;
    if(upper){
      x=0;
      X=1-4*strike;
      Y=10+4*wind-6*strike-4*down;
      Z=4-12*strike+4*recoil;
      u=-1-5*strike;
      v=13+5*wind-12*strike+2*recoil-10*down;
      w=-1+7*wind-12*strike+7*recoil;
    }
    let by=upper?6.2:4.7,bz=upper?2.65:0;
    elbow.position.set(X,Y,Z);
    bicep(x,by,bz,X,Y,Z);
    wrist(X,Y,Z,u,v,w);
    hand.position.set(u,v,w);
    hand.rotation.x=upper?.65*wind-.6*strike+recoil:1-a*.65;
  };
}
function kiln(parent){
  let track=group(parent);
  let body=group(track),shell=group(body), head=group(body,0,8,-2.3);
  band(shell,iron,0,3.2,2.4);
  cone(shell,copper,0,3.6,0,3.2,4.6,6.1,10);
  for(let j=0;j<10;j++){
    let plate=polar(group(shell),PI*j/5,3.78,3.48);
    box(plate,iron,0,0,0,.68,4.8,1.91);
    box(plate,amber,-.37,.12,0,.15,3.4,.86);
    for(let y of [-.75,0,.75])box(plate,coal,-.53,y,0,.2,.34,1.04);
  }
  for(let side of [-1,1]){
    drum(shell,side*4.67,4.7,0,2.26,2.5);
    box(shell,copper,side*4.64,6.5,0,3.4,1.06,4.3);
    box(shell,brass,side*4.6,7,0,3.63,.31,4.5);
    // Bright slits wrap around the face so the eye reads in profile.
    box(head,amber,side*2.55,.45,-1.07,.36,1.1,2.26);
    box(head,brass,side*2.55,1.19,-1,.61,.45,2.7);
    drum(head,side*2.48,.1,.65,1,.86);
  }
  band(shell,brass,1,4.05,.47);
  band(shell,iron,6.1,4.4,.6);
  box(head,coal,0,.36,0,5,4.5,4.4);
  box(head,ivory,0,.49,-2.21,4.46,1.08,.25);
  box(head,brass,0,1.48,-2.33,5.7,.92,1);
  box(head,copper,0,-1.13,-2.3,4.3,1.51,1.27);
  for(let j=-2;j<=2;j++)box(head,iron,j*.78,-1,-2.94,.37,1.25,.15);
  cone(head,copper,0,2.85,0,3.7,2.5,1.3);
  band(head,brass,3.5,2.6,.45);
  merge(head);merge(shell);
  let legs=[leg(track,-1),leg(track,1)];
  let arms=[arm(body,-1),arm(body,1),arm(body,1,true)];
  return (a,wind,strike,recoil,down,time)=>{
    let turn=Math.min(5.48,.96+Math.max(0,a+1.15)*.82);
    let cycle=(turn-.96)*37/19;
    let step=sin(cycle*2*PI),h=8.4+.54*cos(cycle*4*PI)-4.9*down;
    polar(track,turn+.3*down,37,7);
    for(let move of legs)move(cycle,h,down);
    body.position.set(0,h,0);
    body.rotation.set(.05-.23*strike+.42*recoil-.37*down,.12*step,.1*step-.55*down);
    head.rotation.set(.13*sin(time*2)+.45*down,.54+.22*step-.34*strike,0);
    for(let move of arms)move(step,wind,strike,recoil,down);
  };
}
function bellCourt(parent){
  const stage=polar(group(parent),6.07,44.4,7);
  const b=group(stage);
  box(b,stone,0,2,0,14,4,10);
  box(b,edge,0,4,0,14.5,.6,10.5);
  box(b,brass,0,3,0,14.3,.4,10.1);
  for(let side of [-1,1]){
    box(b,shale,side*5,10,-1.8,1.64,14,2.3);
    box(b,aqua,side*5,10,-.6,.47,11,.15);
    box(b,edge,side*5,16,-1.8,2.6,1,3.4);
    cone(b,brass,side*5,19,-1.8,1.2,0,4,6);
  }
  box(b,iron,0,16.8,-1.8,14,1.46,2.5);
  box(b,brass,0,17.48,-1.8,14.2,.38,2.6);
  merge(b);
  const bell=group(stage,0,16,-1.8);
  band(bell,copper,-1,.9,2);
  cone(bell,brass,0,-4,0,2.65,1.6,4.9,16);
  cone(bell,brass,0,-7,0,3.7,2.65,1.3,16);
  band(bell,copper,-5.5,2.53,.44);
  band(bell,ivory,-7.6,3.8,.44);
  ball(bell,iron,0,-8,0,.86,.95,.86);
  merge(bell);
  const keepers=[];
  for(let side of [-1,1]){
    let p=group(stage,side*3.25,4.3,3);
    let cape=group(p);
    for(let i of [-1,1])rod(cape,iron,[i*.5,0,0],[i*.34,1.6,0],.3);
    cone(cape,side===1?aqua:0xea7054,0,2.1,0,1.17,.72,2.55,7);
    band(cape,brass,2,1,.37);
    ball(cape,ivory,0,3.24,0,1.01,.58,1);
    ball(cape,coal,0,4.22,0,.74,.88,.74);
    box(cape,brass,0,4.41,0,1.77,.29,1.77);
    cone(cape,side===1?aqua:0xea7054,0,5,0,.96,.33,1.07);
    merge(cape);
    const arms=group(p,0,3,0);
    for(let i of [-1,1]){
      rod(arms,ivory,[i*.69,0,0],[i*.64,.72,-1.58],.26);
      ball(arms,copper,i*.64,.72,-1.58,.32,.35,.32);
    }
    merge(arms);
    keepers.push({p,arms,side});
  }
  const bar=group(stage,0,8,2.2);
  rod(bar,copper,[-4.43,0,0],[4.43,0,0],.58);
  ball(bar,brass,0,0,-.51,1.12,1.12,1.12);
  merge(bar);
  let wave=new T.Mesh(new T.TorusGeometry(1,.026,5,42),
    new T.MeshBasicMaterial({color:0xa8fff2,transparent:true,depthWrite:false}));
  stage.add(wave);wave.position.set(0,10,1.8);
  // The sacrificial shield sits between the chime and the kiln.
  const wall=polar(group(parent),5.84,43,7);
  const blocks=[];
  for(let i=-2;i<=2;i++){
    let panel=group(wall,2.28*i,0,0);
    box(panel,stone,0,4.3,0,2.22,8.6,2.6);
    box(panel,edge,0,8.54,0,2.26,.94,2.93);
    box(panel,amber,0,6.54,1.3,.44,2.64,.14);
    merge(panel);
    blocks.push({i,panel});
  }
  return (a,low)=>{
    let t=Math.max(0,a-4.7);
    let reach=ease(4.02,4.35,a)-ease(4.38,4.7,a);
    let hit=ease(4.41,4.7,a)-ease(4.7,5.16,a);
    for(let {i,panel} of blocks){
      let f=ease(4.38+.034*Math.abs(i),4.94,a);
      panel.rotation.x=-f*(1.52-.15*Math.abs(i));
      panel.rotation.z=-f*i*.13;
      panel.position.y=.84*sin(f*PI);
    }
    for(let {p,arms,side} of keepers){
      p.rotation.x=.22*reach-.35*hit;
      p.rotation.y=side*.28;
      arms.rotation.x=.7*reach-.36*hit;
    }
    bar.position.z=2.16+reach*1.73-1.97*hit;
    bar.position.y=8+reach*.9+hit*.34;
    bell.rotation.x=-.72*sin(t*9)*Math.exp(-t*.72);
    wave.visible=t>0&&t<1.08;
    if(wave.visible){
      wave.scale.setScalar(2.5+14*t);
      wave.material.opacity=(low?.52:.9)*(1-t/1.08);
      wave.position.z=2+17*t;
    }
  };
}

export function foundry(scene){
  let islandRoot=anchor(scene,2600,62);
  island(islandRoot);
  let actors=group(islandRoot);
  let walk=kiln(actors),play=bellCourt(actors);
  return ({s,time,low})=>{
    islandRoot.visible=s>2300&&s<3570;
    if(!islandRoot.visible)return;
    let a=(s-2600)/62;
    actors.visible=a<6.37||a>8.7;
    if(!actors.visible)return;
    walk(a,ease(3,4.01,a)-ease(4.01,4.38,a),
      ease(4,4.38,a)-ease(4.63,4.97,a),
      ease(4.7,5.08,a)-ease(5.09,5.54,a),ease(5.08,5.66,a),time);
    play(a,low);
  };
}
