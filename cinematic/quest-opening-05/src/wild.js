import {lock} from './sculpt.js'
import * as T from 'three'
import {group,box,ball,cone,rod,anchor,merge,clamp,ease} from './kit.js';

const sides=[-1,1], PI=Math.PI, ink=0x242138, cream=0xffe4ab, gold=0xffb52f;
function shade(p,x,z,w,d){
 const q=new T.Mesh(new T.CircleGeometry(1,20),new T.MeshBasicMaterial({
  color:0x141232,transparent:true,opacity:.31,depthWrite:false
 }));
 q.rotation.x=-PI/2; q.scale.set(w,d,1); q.position.set(x,.045,z);p.add(q);return q;
}
// Stretch between joint sockets. The joint cap and cuff use the same local
// transform as the bone to keep their seams closed at all viewing angles.
function bone(parent,c,tip,r){
 const g=group(parent),v=new T.Vector3(),up=new T.Vector3(0,1,0);
 cone(g,c,0,.5,0,r,r*.66,1,7);
 ball(g,tip,0,.08,0,r*1.14,.15,r*1.14,7);
 cone(g,tip,0,.84,0,r*.82,r*.87,.085,7);
 merge(g);
 return (a,b)=>{
  g.position.set(...a); v.set(...b).sub(g.position);
  g.scale.y=Math.max(.001,v.length());g.quaternion.setFromUnitVectors(up,v.normalize());
 };
}
export function pinion(p,k,dragon){
 const a=group(p,k*.75,.2,0),b=group(a,k*3.4,0,.25);
 const c=dragon?0xdc4155:0x674230;
 for(let i=0;i<7;i++){
  const t=i/6;
  const f=ball(a,i%2?c:dragon?0xec7627:0x825b3c,k*(.12+t*3.35),.07,.8-t*.6,.69,.26,1.85-t*.66);
  f.rotation.y=.08*k;
  const outer=ball(b,i%2?c:dragon?0xf38d39:0x3c2c27,k*(.6+t*2),0,1.7-t*1.85,.49,.17,2.5-t*.45);
  outer.rotation.y=-k*(.1+t*.86);
 }
 rod(a,dragon?gold:0xb18757,[0,.12,-.8],[k*3.4,.04,-.98],.23);
 rod(b,dragon?gold:0x926649,[0,.04,-1.22],[k*3.4,-.04,-1.22],.17);
 merge(b);
 // Keep the wrist independent of its shoulder batch.
 a.remove(b);merge(a);a.add(b);
 return (sweep,tip)=>{a.rotation.z=k*sweep;b.rotation.z=k*tip;};
}

export function labourer(scene,tree,at,offset,forest=false){
 const root=anchor(scene,at,offset),floor=group(root);
 const c=tree?0x7d4625:0x475c68,trim=tree?0xb88143:0x68948b;
 const body=group(root),face=group(body),hands=[];
 const y=tree?8.8:7.45;
 cone(floor,0x635346,0,-8,0,7.4,6.35,15.7,10);
 cone(floor,tree?0x647b36:0x8e7766,0,-.14,0,6.41,6.36,.28,10);
 shade(root,0,0,4,3);
 for(const k of sides){
  rod(floor,c,[k*1.38,3.7,0],[k*1.84,1.16,.59],1.14);
  ball(floor,trim,k*1.9,.61,1,1.43,.8,1.56);
  for(let j=0;j<3;j++)rod(floor,c,[k*1.85,1,.74],[k*(.82+j*1.1),.21,tree?3.9:2.7],.36);
  ball(face,trim,k*2.27,5.8,0,1.26,1.16,1.54);
  ball(face,cream,k*.74,y+.08,1.38,.34,.34,.28);
  ball(face,ink,k*.72,y+.08,1.58,.16,.23,.16);
  rod(face,trim,[k*.14,y+.41,1.55],[k*1.59,y+.72,.96],.27);
  if(tree){
   for(let i=0;i<3;i++){
    const x=k*(1.8+i*1.21),h=14-i*1.61,z=i%2?-.3:1;
    rod(face,c,[k*.59,8,0],[x,h,z],.52);
    rod(face,c,[x*.81,h-1,z],[x+k*1.71,h+.81,z],.29);
    ball(face,[0x39643c,0x557f31,0x81a23f][i],x,h+.56,z,2.81,2.16,2.65);
    for(let j=0;j<5;j++)ball(face,j%2?0xb3bc43:0x93ad39,x+k*Math.cos(j)*1.8,h+1+Math.sin(j),z+1.81,.98,.83,1.35);
   }
  }else{
   cone(face,cream,k*1.23,y-.59,1.65,.34,.031,1.52,6).rotation.z=-k*.34;
   ball(face,trim,k*1.84,y+.15,0,1.18,.61,.63).rotation.z=k*.23;
   cone(face,0xbb652c,k*1.64,1.91,.22,.7,1.17,1.97,7);
  }
  const upper=bone(root,c,trim,1.01),lower=bone(root,trim,c,.92),palm=group(root);
  ball(palm,c,0,0,0,.92,1,.96);
  for(let i=0;i<3;i++)ball(palm,trim,-k*.39,.6-i*.58,.49,.61,.32,.61);
  merge(palm);
  hands.push((lean,lift,x,y,z)=>{
   const elbow=[k*(3.82-lift*.57)+x*.53,3.65+lift*5.83+lean,1.42+z*.15];
   upper([k*2.38,5.86+lean,0],elbow);lower(elbow,[x,y,z]);palm.position.set(x,y,z);
  });
 }
 cone(face,c,0,4.65,0,tree?1.71:2.25,tree?2.72:3.38,4.59);
 ball(face,c,0,y,0,tree?1.84:2.21,tree?2.65:1.86,1.66);
 ball(face,trim,0,y-.43,1.69,.59,.48,.49);
 for(let j=-2;j<=2;j++)cone(face,tree?0x607630:0x293443,j*.5,y-(tree?1.81:-1.82),tree?1.47:-.04,.1,.43,tree?2.62:1.37,6);
 box(face,tree?0x472b24:0x932e24,0,y-.97,1.57,1.71,.16,.2);
 if(!tree)cone(face,0x954128,0,3.14,0,2.95,2.58,1.29,9);
 if(tree)for(let j=-7;j<=7;j++){
  const x=.182*j,z=1.73-.27*x*x;
  lock(face,[0x384b28,0x53632f,0x8d8a3d,0x594428][(j+7)%4],[[x,7.74,z,.154],[x*.89,7.22,z+.31,.208],[x*.72+.18*Math.sin(j),6.33,2.51,.139],[x*.67,4.21+.78*Math.cos(j)+Math.abs(x),2.73,.006]]);
  lock(face,0x4b331d,[[x,9.53,z-.18,.041],[x*1.15,10,z-.16,.102],[x*1.33,11,z-.53,.015]]);
 }
 merge(face);merge(floor);
 const stone=group(root),chunks=[];
 if(tree&&!forest){
  ball(stone,0x68646a,0,0,0,1.66,1.66,1.65,6);
  ball(stone,0xb8ac9a,0,.85,.05,1.21,.86,1.23,5);merge(stone);
  cone(root,0x756454,-6,-7,-6,6,5,14,7);
 }
 for(let j=0;j<(forest?0:tree?12:8);j++){
  const m=tree?box(root,j%2?0xb6a58a:0x948674,0,0,0,2.3,1.45,1.86):
   ball(root,j%2?0x7c7582:0xb89574,0,0,0,1.24,1.61,1.14,6);
  chunks.push(m);
 }
 return ({s,time})=>{
  root.visible=s>at-240&&s<at+117;if(!root.visible)return;
  const t=s-at,load=ease(-187,-141,t),raise=ease(-142,-85,t),release=ease(-86,-52,t);
  if(forest){
   const rise=ease(-158,-48,t),lean=-1.44*(1-rise)+.12*Math.sin(time*1.7);
   body.position.y=lean;body.rotation.y=.39-.7*rise;body.rotation.x=.24*(1-rise);
   hands.forEach((f,j)=>{
    const k=sides[j],lift=(j?.21:.77)*rise;
    f(lean,lift,k*(3.7+rise),2.23+6.61*lift+.27*Math.sin(time*2+j),3.6+rise);
   });
   return;
  }
  const hit=ease(tree?-38:-58,tree?-17:-33,t);
  const lean=.093*Math.sin(time*2)-load*1.25+raise*1.5-release*.88+hit*.57;
  body.position.y=lean;body.rotation.y=tree?-.88*release:.21*raise-.3*release;
  hands.forEach((f,j)=>{
   const k=sides[j],lift=raise-release;
   f(lean,lift,k*(tree?2:1.2)-release*(tree?3:0),2.66-load*.84+raise*(tree?6.2:10)-release*(tree?2.9:9.05),3.24-1.47*raise+(tree?-2.42:2.09)*release);
  });
  const roll=ease(-54,-29,t);
  stone.position.set(-3*release-3.38*roll,2.66-load*.84+6.2*raise-6.39*release+hit*.28,3.24-1.47*raise-2.42*release-6.21*roll);
  stone.rotation.x=-roll*5;
  chunks.forEach((q,i)=>{
   const side=(i%4)-1.5,row=i>>2;
   q.position.set((tree?-6.16:0)+side*(tree?2.34:1.32)+side*hit*.86,
    (tree?.72:1.21)+row*(tree?1.5:1.13)*(1-hit)+Math.sin(PI*hit)*(.58+i%3),
    (tree?-6.14:3.68)+(tree?-1:1)*hit*(2+i%3));
   q.rotation.set(hit*1.4,hit*i,side*hit);
  });
 };
}

export function prism(scene,station){
 const root=anchor(scene,station,17.5),dome=group(root),lamp=group(root,-3,0,6);
 const shell=0x33283c,ice=0xffba56;
 ball(dome,shell,0,.7,-1.8,2.9,2.31,3.6);
 ball(dome,ink,0,.1,1.83,2.26,1.72,2);
 for(const k of sides){
  for(let i=0;i<3;i++){
   cone(dome,i%2?0x58334a:ice,k*1.24,2.65,-i*1.41,.76,.02,1.72+i*.62,5).rotation.z=-.48*k;
   ball(dome,ice,k*(.52+i*.51),.36+i*.3,3.78-i*.49,.39,.41,.36,7);
  }
  cone(dome,cream,k*.76,-.97,3.21,.03,.43,1.86,6).rotation.x=-.31;
 }
 merge(dome);
 const legs=[];
 for(const k of sides)for(let i=0;i<4;i++){
  const thigh=bone(root,ink,0x59424f,.53),shin=bone(root,shell,ice,.43);
  legs.push((shift,rear,t)=>{
   const beat=Math.max(0,Math.sin(t+(i+k*.5)*PI));
   const hip=[shift*.38+k*1.71,3+rear,-shift*.82+2-i*1.43];
   const knee=[shift*.38+k*(4.56+beat),6+beat+rear*2,-shift*.82+5-i*3.35];
   const foot=[shift*.38+k*(4.9+Math.sin(i*1.06)*1.84),.06+beat*.83+(i?0:rear*4),
    -shift*.82+7-i*4.65+Math.cos(t+i*PI)*.91];
   thigh(hip,knee);shin(knee,foot);
  });
 }
 const shadow=shade(root,0,0,3.75,4.53);
 cone(lamp,0x824430,0,1.3,0,.54,.41,2.6);
 cone(lamp,gold,0,2.45,0,.56,1.18,.72);
 lamp.visible=false;const signal=new T.Mesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xb5fff8}));
 lamp.add(signal);signal.position.y=3.7;
 const halo=new T.PointLight(0x52edff,0,14,2);lamp.add(halo);halo.position.y=3.85;
 return ({s,time,low})=>{
  root.visible=s>2200&&s<2515;
  // Keep the light count fixed while the scene is visible.
  if(!root.visible)return;
  const rise=ease(2310,2358,s),back=ease(2364,2433,s);
  const shock=ease(2341,2369,s)-ease(2372,2412,s);
  const shift=14*back+4*(1-ease(2240,2330,s)),t=s*.16;
  signal.scale.setScalar(.31+1.18*rise);signal.rotation.y=time*2;
  halo.intensity=0;
  shadow.position.set(shift*.38,.042,-shift*.82);
  dome.position.set(shift*.38,3.1+shock+.16*Math.cos(t*2),-shift*.82);
  dome.rotation.x=-.51*shock;dome.rotation.y=-.11-.51*back;
  for(const draw of legs)draw(shift,shock,t);
 };
}

