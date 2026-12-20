// Original, playable quest sets for v27. Built along the race frame; the
// Kart lane stays unobstructed. No film or commercial game assets are used.
import {along,frame,length,openRoad} from './track.js';
import {PI,TAU,ball,box,clamp,cyl,faces,group,ring,rod} from './render.js';
import {seeded,ribbonBatch} from './ribbons.js';
import {sign} from './roadsigns.js';
import {sealScene} from './ringsscenes.js';
import {questMarks} from './ringsmarks.js';
const wood=0x795134,oak=0x513b29,cream=0xe5cda6,stone=0x9a9487,gold=0xd9b96d,ivory=0xece6d2;
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const tint=(c,u)=>((Math.min(255,Math.round((c>>16)*u))<<16)|(Math.min(255,Math.round((c>>8&255)*u))<<8)|Math.min(255,Math.round((c&255)*u)));
const p=(g,c,x,y,z,w,h,d)=>box(g,c,x,y,z,w,h,d,0,.012);
function four(g,c,a,b,c1,d,gloss=.009){
 // The renderer is double-sided; use one consistent normal per face.
 return faces(g,c,[a,b,c1,d],[0,1,2,0,2,3],gloss)
}
function arch(g,{r=8.5,y=3.7,d=2.4,t=1.1,z=0,c=stone,from=0,to=PI,n=20}={}){
 for(let i=0;i<n;i++){
  const a=from+(i+.5)*(to-from)/n,rad=r+t/2;
  const q=p(g,tint(c,.9+.11*Math.sin(i*2.1)),Math.cos(a)*rad,y+Math.sin(a)*rad,z,t,rad*(to-from)/n+.035,d);q.rotation.z=a
 }
 if(from===0&&to===PI)for(const k of [-1,1]){
  p(g,c,k*(r+t/2),y*.5,z,t,y,d);
  p(g,tint(c,1.1),k*(r+t/2),.30,z,t+.36,.6,d+.3)
 }
}
function lamp(g,x,y,z,c=0xffda8c){
 p(g,oak,x,y,z,.35,.65,.35);p(g,c,x,y,z+.195,.25,.43,.035).gloss=-1;
 p(g,c,x-.19,y,z,.035,.43,.25).gloss=-1;p(g,c,x+.19,y,z,.035,.43,.25).gloss=-1;
 cyl(g,0x5f5042,x,y+.36,z,.24,.13,.14,6)
}
function shelf(g,x,y,z,k,d=5.3,books=true){
 for(const h of [0,.9,1.8,2.7])p(g,wood,x,y+h,z,.6,.15,d);
 for(const f of [-1,1])p(g,oak,x,y+1.38,z+f*d*.48,.14,2.9,.15);
 for(let j=0;j<3;j++)for(let i=0;i<10;i++){
  const zz=z-d*.43+i*d*.086,yy=y+j*.9+.34;
  if(books)p(g,[0x9e5141,0x496c53,0x997044,0x435b6b][(i+j*3)%4],x-k*.16,yy,zz,.47,.60+(i%3)*.07,.23+(i%2)*.08);
  else cyl(g,[0xa67e48,0x72864c,0xb4a375][i%3],x-k*.10,yy,zz,.18,.45,.18,7)
 }
}
function bench(g,x,z,k=1){
 p(g,wood,x,.98,z,k*1.2,.16,3.9);for(const dz of [-1.45,1.45])p(g,oak,x,.50,z+dz,.72,1.0,.28)
}
function barrel(g,x,z,h=1.8){
 cyl(g,0xa67c47,x,h*.5,z,.60,h,.58,10);for(const yy of [.25,.75])cyl(g,0x4c4947,x,h*yy,z,.624,.12,.624,10);
 cyl(g,0x725435,x,h+.03,z,.58,.055,.58,10)
}
function window(g,x,y,z,w=1.4,h=1.8){
 p(g,oak,x,y,z,w+.20,h+.24,.14);
 p(g,0xffda8a,x,y,z+.09,w,h,.075).gloss=-1;
 for(const k of [-1,1])p(g,wood,x+k*w*.27,y,z+.16,.08,h,.10);
 p(g,wood,x,y,z+.16,w,.08,.10)
}
function banner(g,x,y,z,c,emblem='tree',side=0){
 const q=group(g,x,y,z);q.rotation.y=side;
 p(q,c,0,-1.38,0,2.1,2.8,.13);rod(q,gold,[-1.2,.1,0],[1.2,.1,0],.07,.018,6);
 four(q,c,[-1.05,-2.75,0],[1.05,-2.75,0],[0,-3.22,0],[0,-3.22,0]);
 if(emblem==='tree'){
  rod(q,ivory,[0,-2.45,.09],[0,-.58,.09],.055,.01,5);
  for(const k of [-1,1])for(let j=0;j<3;j++)rod(q,ivory,[0,-1.95+j*.46,.09],[k*(.63-j*.12),-1.37+j*.37,.09],.051,.01,5)
 }else if(emblem==='eye'){
  ring(q,0xf3aa55,0,-1.45,.08,.58,.066,-1,14);p(q,0xffd173,0,-1.45,.10,.12,.75,.04).gloss=-1
 }else{
  rod(q,ivory,[-.60,-1.58,.08],[.30,-1.26,.08],.17,.01,6);
  rod(q,ivory,[.20,-1.35,.08],[.54,-.77,.08],.10,.01,6);
  for(const k of [-1,1])rod(q,ivory,[k*.3,-1.5,.08],[k*.48,-2.08,.08],.065,.01,6)
 }
}
function stonePanel(g,x,y,z,w,h,depth,c=stone,axis='x'){
 // Long street-facing hand-laid stone reveals scale and depth.
 p(g,tint(c,.78),x,y+h/2,z,axis==='x'?depth:w,h,axis==='x'?w:depth);
 const sign=x>0?-1:1;
 for(let row=0;row<Math.ceil(h/1.2);row++){
  const lo=y+row*1.2+.04,hi=Math.min(y+h,lo+1.12);
  for(let i=-w/2-(row%2)*.95;i<w/2;i+=1.88){
   const a=Math.max(-w/2+.025,i+.035),b=Math.min(w/2-.025,i+1.84);if(a>=b||hi<=lo)continue;
   const color=tint(c,.9+.14*Math.sin(row*2.71+i*1.3)**2);
   if(axis==='x'){const xx=x+sign*(depth*.5+.025);four(g,color,[xx,lo,z+a],[xx,lo,z+b],[xx,hi,z+b],[xx,hi,z+a])}
   else{const zz=z+depth*.5+.025;four(g,color,[x+a,lo,zz],[x+b,lo,zz],[x+b,hi,zz],[x+a,hi,zz])}
  }
 }
}
function dome(root,a,b,{rx=12,base=2,ry=10,c=cream,outer=0x85a74d,n=16}={}){
 // Continuous lofted shell follows bank and pitch, with separate exterior
 // turf and the warmly coloured inside. No opaque ball blocks the road.
 const sections=Math.max(2,Math.ceil((b-a)/6)),d=(b-a)/sections;
 for(let i=0;i<sections;i++){
  const s0=a+i*d,s1=a+(i+1)*d,f0=frame(s0),f1=frame(s1),g=group(root);
  for(let j=0;j<n;j++){
   const a0=j*PI/n,a1=(j+1)*PI/n;
   for(const layer of [0,1]){
    const v=layer?1.35:0,point=(f,k)=>f.at((rx+v)*Math.cos(k),base+(ry+v)*Math.sin(k)).toArray();
    four(g,tint(layer?outer:c,.88+.12*Math.sin(j*1.8+i*.53)**2),point(f0,a0),point(f0,a1),point(f1,a1),point(f1,a0),.011);
   }
  }
  for(const k of [-1,1]){
   const side=(f,x,y)=>f.at(k*x,y).toArray();
   four(g,c,side(f0,rx,0),side(f0,rx,base),side(f1,rx,base),side(f1,rx,0))
   four(g,outer,side(f0,rx+1.35,-.8),side(f0,rx+1.35,base),side(f1,rx+1.35,base),side(f1,rx+1.35,-.8))
  }
  sealScene(g,205)
 }
}
// Panels and lane decoration lie on the exact banked road surface.
function plankLane(root,a,b,colours){
 const n=Math.ceil((b-a)/1.7),span=(b-a)/n;
 for(let i=0;i<n;i++){
  const s=a+i*span,d=span*.97,g=ribbonBatch(root,195),f=frame(s),t=frame(s+d);
  for(let j=0;j<10;j++){
   const x=-7.24+j*1.448,z=x+1.41,c=colours[(i*11+j*7)%colours.length];
   g.face(f.at(x,.048),f.at(z,.048),t.at(z,.048),t.at(x,.048),c,.016)
  }
  g.finish()
 }
}
function rug(g,w=5.3,d=5.7){
 p(g,0x895044,0,.091,0,w,.025,d);
 p(g,0xc79e62,0,.107,0,w-.40,.018,d-.4);
 p(g,0x96594d,0,.119,0,w-.66,.014,d-.68);
 for(let j=-1;j<=1;j++){
  const z=j*1.62;
  four(g,0xdbc087,[0,.134,z-.6],[.52,.134,z],[0,.134,z+.60],[-.52,.134,z],.008);
  for(const k of [-1,1])p(g,0xc68d63,k*(w*.5-.55),.132,z,.21,.014,1.3)
 }
}
function greenFacade(g){
 // A circular doorway set into the grassy bank, not a free-standing
 // ring. The inner opening is at least 17 m wide for kart clearance.
 for(let i=0;i<22;i++){
  const a=i*PI/22,b=(i+1)*PI/22;
  const inside=t=>[10.05*Math.cos(t),3.5+10.05*Math.sin(t),.78];
  const outside=t=>[(17.6+.9*Math.cos(t*4))*Math.cos(t),2.0+14.8*Math.sin(t),.51];
  four(g,tint(0x8da64e,.87+.15*Math.sin(i*2.2)**2),inside(a),inside(b),outside(b),outside(a));
 }
 for(const k of [-1,1]){
  p(g,0xcdb58b,k*13.6,1.6,.62,7.2,3.2,.21);
  for(let j=0;j<7;j++)ball(g,[0x769843,0x92ac58,0xa0b45c][j%3],k*(11.7+j*.88),.7+j*.09,.95,1.1,.62,.84,.01,8);
  for(let j=0;j<6;j++){const x=k*(10.6+j*.65);ball(g,[0xe9cd67,0xe9b5a6,0xf6ead5][j%3],x,1.1+.17*Math.sin(j),1.25,.19,.17,.18,.01,7)}
 }
}
function roundSideWindow(g,k,z,y=3.4){
 const q=group(g,k*10.26,y,z);q.rotation.y=-k*PI/2;
 ring(q,0xa17542,0,0,0,1.08,.18,.02,24);
 cyl(q,0xf2ce8a,0,0,.085,.92,.07,.92,24,-1).rotation.x=PI/2;
 p(q,wood,0,0,.145,.10,1.72,.06);p(q,wood,0,0,.145,1.72,.10,.06);
 p(q,wood,0,-1.15,.30,2.45,.17,.65);
}
function hearth(g,k,z){
 const q=group(g,k*10.2,.0,z);q.rotation.y=-k*PI/2;
 p(q,0xa78e74,0,1.7,-.45,3.1,3.4,1.20);
 p(q,0x41332d,0,1.0,.20,1.95,1.68,.09);
 p(q,wood,0,2.93,.38,3.65,.27,1.05);
 p(q,0x8d7560,0,.15,.76,3.6,.30,1.65);
 for(let j=0;j<5;j++)rod(q,0x5f432c,[-.6+j*.20,.35,.52],[.25+j*.12,.38,.59],.14,.01,6);
 for(let j=0;j<5;j++)cyl(q,[0xf19b41,0xffcc56][j%2],(j-2)*.24,.86,.61,.26,.97+Math.sin(j)*.3,.025,6,-1);
}
function lavaPool(root,a,b){
 const n=Math.ceil((b-a)/7.5),span=(b-a)/n;
 for(let i=0;i<n;i++){
  const g=ribbonBatch(root,290),f=frame(a+i*span),t=frame(a+(i+1)*span);
  const colours=[0xe44d26,0xff742d,0xf1923b,0xe95026];
  for(let j=0;j<5;j++){
   const a=-8.9-j*4.4,b=a-4.4,c=colours[(i*7+j*3)%colours.length];
   g.face(f.at(a,-2.8),f.at(b,-2.8),t.at(b,-2.8),t.at(a,-2.8),c,-1);
   if((i+j)%3===0)g.face(f.at(a-1.0,-2.75),f.at(a-2.65,-2.75),t.at(a-1.65,-2.75),t.at(a-.35,-2.75),0xffbd49,-1)
  }
  g.finish()
 }
}
function flagstone(g,w=13.8,d=9,c=0xa59e8d){
 // Floor tessellation along the actual curved and banked lane, so no
 // floating floor blocks appear on steep climbs or return bends.
 const s=g.userData.station;
 if(!Number.isFinite(s))return;
 const n=Math.ceil(d/2.1),step=d/n,ribbon=ribbonBatch(g.parent,200);
 for(let i=0;i<n;i++){
  const a=frame(s-d/2+i*step+.025),b=frame(s-d/2+(i+1)*step-.025);
  const columns=Math.ceil(w/2.3),cell=w/columns;
  for(let j=0;j<columns;j++){
   const lo=-w/2+j*cell+.025,hi=lo+cell-.05;
   ribbon.face(a.at(lo,.063),a.at(hi,.063),b.at(hi,.063),b.at(lo,.063),tint(c,.90+.17*Math.sin(i*3.5+j*.83)**2),.021)
  }
 }
 ribbon.finish()
}
function crystal(g,x,y,z,r,h,c){
 // Six elongated mineral facets, with a luminous tip; not cone trees.
 const v=[],idx=[];for(let j=0;j<2;j++)for(let i=0;i<6;i++){
  const a=i*TAU/6; v.push([x+Math.cos(a)*r*(j?.76:1),y+j*h*.73,z+Math.sin(a)*r*(j?.76:1)])
 }
 v.push([x+r*.32,y+h,z-r*.19]);
 for(let i=0;i<6;i++){const j=(i+1)%6;idx.push(i,j,j+6,i,j+6,i+6,6+i,6+j,12)}
 faces(g,c,v,idx,.10)
}
function moving(root,s,actor,actors){
 const base=along(root,s),g=group(base);actor.build(g);sealScene(g,210);base.moving=true;
 actors.push({s,update(t,carS){actor.pose(g,t,carS-s)}});return g
}
function motes(root,s,actors,{c=0xb8e6ed,count=20,height=14,width=18,kind='snow'}={}){
 const base=along(root,s);base.moving=true;const parts=[];
 for(let j=0;j<count;j++){
  const g=group(base);const size=kind==='embers'?.13:.18;
  ball(g,c,0,0,0,size,size*(kind==='snow'?1:.65),size,-1,6);sealScene(g,155);parts.push(g)
 }
 actors.push({s,update(t,carS){
  const close=clamp(1-Math.abs(carS-s)/125);
  for(let i=0;i<count;i++){
   const u=((t*(kind==='embers'?.22:.43)+i*.137)%1+1)%1;
   const x=(i/(count-1)-.5)*width+Math.sin(t*1.8+i)*1.7;
   parts[i].visible=close>.01;parts[i].position.set(x,kind==='embers'?.6+height*u:height*(1-u),(Math.sin(i*4.5)*13)+Math.cos(t+i)*2);
   parts[i].scale.setScalar(.65+.40*Math.sin(i*3.7)**2)
  }
 }});
}
function burst(root,s,actors,{c=0xc8eee9,side=-1}={}){
 const g=along(root,s),puffs=[];
 for(let i=0;i<18;i++){
  const q=group(g);ball(q,c,0,0,0,.19,.19,.19,-1,6);sealScene(q,145);puffs.push(q)
 }
 g.moving=true;
 actors.push({s,update(t,carS){const d=carS-s,v=clamp((d+6)/25),visible=d>-7&&d<20;
  puffs.forEach((p,i)=>{const a=i*2.399;p.visible=visible;p.position.set(side*(2+8*v)+Math.sin(a)*v*6,.18+Math.sin(v*PI)*(.6+2*Math.abs(Math.cos(a))),Math.cos(a)*6*v);p.scale.setScalar(1-v*.7)})
 }});
}
function doorLeaves(root,s,actors,{height=11.8,c=0x698b57,metal=0x9cbbd4,kind='durin'}={}){
 const g=along(root,s),leaves=[];
 for(const k of [-1,1]){
  const hinge=group(g,k*8.85,0,0),leaf=group(hinge,-k*4.25,height/2,0);
  p(leaf,c,0,0,0,8.5,height,.48);
  for(let j=0;j<7;j++)p(leaf,tint(c,.72),-3.65+j*1.2,0,.28,.075,height,.035);
  for(const y of [-height*.34,height*.34])p(leaf,metal,0,y,.31,8.45,.15,.12);
  if(kind==='durin'){
   // Original silver tree, stars and mountain motifs, not a copied emblem.
   rod(leaf,metal,[0,-3.4,.32],[0,3.7,.32],.085,-1,7);
   for(let j=0;j<4;j++)for(const d of [-1,1])rod(leaf,metal,[0,1.75-j*1.5,.33],[d*(1.2+j*.42),3.0-j*1.5,.33],.070,-1,6);
   for(let j=0;j<3;j++)ring(leaf,metal,(j-1)*1.7,3.8,.35,.28,.052,-1,12)
  }else{cyl(leaf,gold,-k*2.4,0,.40,.20,.13,.20,10).rotation.x=PI/2}
  sealScene(hinge,215);leaves.push(hinge)
 }
 g.moving=true;
 actors.push({s,update(t,carS){
  // Begin opening 95 metres early and be fully outside the driveable
  // envelope 38 m before the centre, independent of speed.
  const d=carS-s,u=clamp((d+95)/57),v=u*u*(3-2*u);
  leaves.forEach((leaf,i)=>leaf.rotation.y=(i===0?1:-1)*v*PI*.51)
 }});
}
function stableCourt(g,k){
 const x=k*12.75;
 p(g,0xc3aa83,x,5.5,0,5.9,11.0,12);
 for(const y of [1.2,4.5,7.8,10.7])p(g,oak,x-k*3.02,y,0,.14,.22,12.1);
 for(const z of [-5.8,-2,2,5.8])p(g,oak,x-k*3.03,5.5,z,.18,11,.17);
 for(const z of [-3.7,0,3.7])for(const y of [5.8,9.0]){
  const q=group(g,x-k*3.12,y,z);q.rotation.y=-k*PI/2;window(q,0,0,0,1.25,1.6)
 }
 for(const z of [-3.7,.1,3.8]){p(g,0x372d27,x-k*3.04,1.85,z,.12,3.65,2.15);p(g,wood,x-k*3.27,.52,z,.3,1.0,2.6);barrel(g,k*9.6,z+.9,1.35)}
 for(let i=0;i<3;i++)p(g,0x9b794b,x,11.2+i*.60,0,6.6-i*1.7,.9,12.6);
 lamp(g,k*9.52,3.5,0)
}
function carvedPillar(g,x,z,h,c=ivory){
 p(g,tint(c,.88),x,.34,z,2.15,.68,2.15);cyl(g,c,x,h*.48+.4,z,.73,h-.8,.58,10);
 for(let j=0;j<4;j++)cyl(g,gold,x,h*(.15+j*.2),z,.80,.14,.80,12);
 p(g,c,x,h-.25,z,2.2,.5,2.2)
}
function stairLand(g,k,z){
 // Viewing galleries outside the racing line, not ruts or obstacles.
 for(let j=0;j<7;j++)p(g,0xb0a798,k*(9.4+j*.65),.18+j*.25,z,.75,.43+j*.5,6)
}
function horseWave(root,s,actors){
 // The flood of Bruinen takes the form of pale water horses in Tolkien's
 // account. A sheet of foam sweeps across the ford ahead of the kart.
 const g=along(root,s);g.moving=true;const horses=[];
 for(let j=0;j<5;j++){
  const h=group(g);const c=0xe4f3ed;
  ball(h,c,0,.7,0,1.6,.85,2.0,.02,9);
  rod(h,c,[.6,1.0,0],[1.3,3.3,0],.47,.02,8);
  ball(h,c,1.52,3.20,.1,.64,.53,.41,.02,10);
  rod(h,c,[1.15,3.55,-.2],[1.02,4.2,-.25],.12,.01,6);
  for(let i=0;i<7;i++)ball(h,0x9ed9dd,-.5-i*.35,.48+Math.sin(i)*.4,Math.cos(i*3)*1.1,.82,.52,.72,.01,7);
  sealScene(h,190);horses.push(h)
 }
 actors.push({s,update(t,carS){const d=carS-s,u=clamp((d+54)/36);
  horses.forEach((h,i)=>{h.visible=d>-58&&d<26;h.position.set(-22+u*44+i*1.8,.12+Math.sin(t*5+i)*.12,(i-2)*3.2);h.rotation.y=.15*Math.sin(i);h.scale.setScalar(.76+.10*i)})
 }});
}
function ringFall(root,s,actors){
 const g=along(root,s),base=group(g,0,10.5,0),core=group(base);g.moving=true;
 ring(core,0xffce54,0,0,0,1.18,.22,-1,30);ring(core,0xfcf7b2,0,0,.055,1.11,.037,-1,30);
 sealScene(core,205);
 actors.push({s,update(t,carS){
  const d=carS-s,u=clamp((d+36)/55);
  base.position.set(1.6+u*10.7,10.8-u*u*11.1,0);
  core.rotation.y=t*2.4;core.rotation.z=.24*Math.sin(t*2);
  base.visible=d<22&&d>-145
 }});
}
export function questSetPieces(parent,ch,end,actors){
 const root=group(parent);root.name='quest-set:'+ch.key;
 const span=end-ch.s,r=seeded(33173+Math.floor(ch.s)*13),s=u=>ch.s+span*u;
 const at=(u,fn)=>{const station=clamp(s(u),ch.s+2,end-2),g=along(root,station);g.userData.station=station;fn(g);return sealScene(g,330)};
 switch(ch.key){
 case 'hobbiton':case 'home':{
  // An enlarged, raceable Bag End passage with turf roof, circular
  // green entrance, warm hallway, pantry, bookcases and a round exit.
  const a=s(.10),b=s(.25);
  dome(root,a,b,{rx:11.5,base:2.5,ry:9.0,c:0xeed6a6,outer:0x8aad4d});
  plankLane(root,a,b,[0xa97d4d,0xbc905e,0x9c7147,0xc4a173,0xaf8459]);
  at(.10,g=>{
   greenFacade(g);arch(g,{r:9.35,y:3.5,d:1.4,t:1.12,c:0x3d7546,from:-.57,to:PI+.57,n:28});
   // Broad earth banks beyond the facade and an open green round door
   // stowed to the side of the widened kart entrance.
   for(const k of [-1,1]){
    ball(g,0x88a54d,k*18.3,3.3,-4.0,7.6,6.8,8.2,.011,13);
    ball(g,0x94ad5b,k*21.2,2.2,-10,9.5,6.4,12.0,.012,12)
   }
   const door=group(g,10.8,4.3,-3.7);door.rotation.y=PI/2;
   cyl(door,0x497443,0,0,0,4.15,.23,4.15,26).rotation.x=PI/2;
   ring(door,0x725138,0,0,.15,4.16,.17,.019,26);
   for(let i=-4;i<=4;i++){const x=i*.84,h=2*Math.sqrt(4.03**2-x*x);p(door,0x325b3e,x,0,.15,.06,h,.035)}
   ball(door,0xd2af63,2.9,0,.25,.19,.19,.18,.025,10);

   for(const k of [-1,1]){
    p(g,0xf6e3bc,k*12,2.5,0,3.8,5.0,1.2);
    ring(g,wood,k*12,2.5,.73,1.5,.28,.01,20);cyl(g,0xffd193,k*12,2.5,.81,1.19,.14,1.19,20,-1).rotation.x=PI/2;
    lamp(g,k*9.25,4.2,1.0);for(let j=0;j<5;j++)ball(g,0x668f43,k*(10+j*1.3),.7,j%2,1.0,.62,.95,.01,8)
   }
   sign(group(g,0,12.4,.95),'BAG END',7.3,1.12,0x426d45,0xffefd5)
  });
  for(let u=.12;u<.25;u+=.036)at(u,g=>{
   arch(g,{r:9.4,y:2.7,d:.65,t:.48,c:wood,n:24});
   for(const k of [-1,1]){
    p(g,0x835a37,k*10.3,1.0,0,.3,2.0,span*.035+1.5);
    lamp(g,k*9.65,3.5,.2,0xffdf97);
    if(u<.16||k===1)shelf(g,k*10.45,.6,0,k,4.4,u<.18);
    else if(u<.20)hearth(g,k,0);
    else{roundSideWindow(g,k,0);bench(g,k*9.8,0)}
   }
   if(u>.14&&u<.21)rug(g,5.6,6.4)
  });
  at(.25,g=>{greenFacade(g);arch(g,{r:9.35,y:3.5,d:1.4,t:1.12,c:0x4b7946,from:-.57,to:PI+.57,n:28});for(const k of [-1,1])lamp(g,k*9.25,4.2,1)});
  break}
 case 'ferry':
  // Actual deck with ramps, a housed ferry shelter and mooring ropes.
  at(.42,g=>{
   for(const k of [-1,1]){
    p(g,0x78593b,k*9.4,-.25,0,2.5,.8,26);
    for(const z of [-11,10]){p(g,oak,k*8.5,1.2,z,.48,2.4,.48);rod(g,0xb8a47a,[k*8.5,.8,z],[k*15.5,-.22,z+5],.16,.01,7)}
    for(let j=0;j<5;j++)barrel(g,k*8.9,-8+j*4,1.05);
    rod(g,wood,[k*8.9,0,10],[k*8.9,10.5,10],.28)
   }
   p(g,wood,0,10.4,10,18.5,.38,.50);sign(group(g,0,9.2,10.4),'BUCKLEBURY FERRY',9.5,1.0,0x6e543a)
  });burst(root,s(.27),actors,{side:-1});burst(root,s(.67),actors,{side:1});break;
 case 'oldforest':
  // Vast living willow arch, hanging fronds and branches above the lane.
  at(.42,g=>{
   for(const k of [-1,1]){
    rod(g,0x60452d,[k*11.2,-.3,0],[k*10.0,9.8,1.0],2.25,.01,10);
    rod(g,0x6f5437,[k*10,8,1],[k*4.1,13.8,-.5],1.48,.01,9);
    rod(g,0x6f5437,[k*5.2,13.2,-.5],[0,16.3,-1.5],.95,.01,8);
    for(let i=0;i<9;i++){const x=k*(7.9+i*.78),z=Math.sin(i)*2;rod(g,0x71914b,[x,15,z],[x+k*.6,6.5+Math.sin(i)*1.8,z+.6],.13,.01,5)}
    for(let j=0;j<7;j++)ball(g,0x426c40,k*(j*2.0+1),17.0+Math.sin(j)*1.8,Math.cos(j)*2,3.3,2.4,4.0,.009,8)
   }
  });motes(root,s(.47),actors,{kind:'embers',c:0xd7bd66,count:12,height:9,width:19});break;
 case 'bombadil':
  // A flower-covered timber courtyard, yellow lilies by the Withywindle.
  at(.22,g=>{
   for(const k of [-1,1]){
    for(let j=0;j<5;j++){const z=(j-2)*3.6;rod(g,wood,[k*9.0,0,z],[k*9.0,8.0,z],.19,.015,7);lamp(g,k*8.85,3.8,z);for(let i=0;i<6;i++)ball(g,[0xffd56d,0xffffe4,0xe1a2a0][i%3],k*(9.4+r()),.5+r()*.65,z+(r()-.5)*3,.21,.16,.21,.012,7)}
    p(g,wood,k*9.0,8.05,0,.34,.31,16.4);
    for(let j=0;j<5;j++)rod(g,0x6b7844,[k*9.0,8.1,(j-2)*3.6],[k*3.2,11.2,(j-2)*3.6],.15);
   }
   for(let j=0;j<6;j++){const z=(j-2.5)*2.8;rod(g,0x688a42,[-8.9,10.0,z],[8.9,10.0,z],.08,.01,6);for(let i=0;i<9;i++)ball(g,[0x789a4b,0x92a74e,0xe5ce72][i%3],(i-4)*2.0,10.13,z,.7,.29,.62,.01,7)}
  });break;
 case 'barrows':
  dome(root,s(.37),s(.59),{rx:11.7,base:2.1,ry:8.4,c:0x615f66,outer:0x858d6c,n:13});
  at(.37,g=>arch(g,{r:8.5,y:2.3,d:4,t:2,c:0x85877b,n:15}));
  at(.49,g=>{
   for(const k of [-1,1]){
    stonePanel(g,k*10.4,-.1,0,8,4.8,2.2,0x6f7770);
    p(g,0x514e50,k*9.65,.82,0,1.9,1.64,4.0);
    for(let j=0;j<4;j++){const x=k*(10.0+j*.22);ball(g,0xc8ccba,x,1.74,-1.25,.22,.25,.25,.015,7);rod(g,0xa6ad9b,[x,1.62,-.9],[x,1.62,.65],.075)}
    lamp(g,k*9.3,3.7,.2,0x97e5c0)
   }
   flagstone(g,14,7,0x827e77)
  });at(.59,g=>arch(g,{r:8.5,y:2.3,d:4,t:2,c:0x85877b,n:15}));motes(root,s(.49),actors,{kind:'embers',c:0x9ed1b9,height:6,width:18,count:14});break;
 case 'bree':
  // Three-storey inn wings surround a genuine entrance arch and courtyard.
  at(.49,g=>{
   for(const k of [-1,1]){
    stonePanel(g,k*11,.0,0,7,11.5,4.1,0xa19881);
    p(g,0xd1b88d,k*11,13.8,0,4.3,4.6,7.5);
    for(const z of [-2.3,0,2.3]){const f=group(g,k*8.8,13.4,z);f.rotation.y=-k*PI/2;window(f,0,0,0,1.1,1.65)}
   }
   arch(g,{r:8.3,y:2.3,d:7.1,t:.94,c:0xb8a78c});
   p(g,oak,0,12.0,0,23.5,1.3,7.8);
   p(g,0xd2bb95,0,14.3,0,23.5,3.9,7.8);
   for(let j=-4;j<=4;j++)window(g,j*2.3,14.2,4.02,1.18,1.7);
   for(const k of [-1,1])rod(g,oak,[k*11.9,16.35,3.5],[0,19.1,3.5],.30,.018,7);
   four(g,0x775041,[-12.5,16.4,4.5],[0,19.2,4.5],[0,19.2,-4.5],[-12.5,16.4,-4.5]);
   four(g,0x775041,[0,19.2,4.5],[12.5,16.4,4.5],[12.5,16.4,-4.5],[0,19.2,-4.5]);
   sign(group(g,0,9.5,4.35),'THE PRANCING PONY',10.4,1.2,0x563e2d,0xffdc9a)
  });
  for(const u of [.59,.69])at(u,g=>{for(const k of [-1,1])stableCourt(g,k);flagstone(g,14,10,0xb29c7d)});
  break;
 case 'weathertop':
  at(.53,g=>{
   for(const k of [-1,1]){
    for(let j=0;j<5;j++){const z=(j-2)*4.4,xx=k*(9.6+Math.abs(j-2)*1.3);stonePanel(g,xx,0,z,4,4.6+(j%2)*1.9,2.0,0xb6ae95)}
    for(let j=0;j<4;j++)p(g,0x969486,k*(9.8+j*.21),.34,j*2-5,2.5,.63,1.9)
   }
   flagstone(g,14,9,0xb6ae96);arch(g,{r:8.5,y:3,d:2.4,t:1.1,c:0xbdb39e,n:17});
  });break;
 case 'trolls':
  // Ancient stone cave mouth with three seats around the road.
  dome(root,s(.54),s(.72),{rx:12.2,base:2.4,ry:9.4,c:0x74776c,outer:0x858b7d,n:11});
  at(.54,g=>arch(g,{r:8.6,y:3.1,d:3,t:1.5,c:0x93978a,n:14}));break;
 case 'ford':
  horseWave(root,s(.48),actors);burst(root,s(.48),actors,{side:1});break;
 case 'rivendell':case 'returnvalley':
  // Open Council court with an ornate colonnade, seats and view through
  // surrounding arches; private halls on either side of the race line.
  for(const u of [.69,.78,.88])at(u,g=>{
   for(const k of [-1,1]){
    carvedPillar(g,k*9.5,0,10.5,0xe7d6b5);bench(g,k*10.3,1);lamp(g,k*9.2,4.5,.6);
    for(let j=0;j<5;j++){const zz=(j-2)*1.8;rod(g,0xd7bc82,[k*13.4,0,zz],[k*13.4,6,zz],.08,.014,6);ball(g,0xb1a96b,k*13.2,6.4,zz,1.0,.75,1.1,.012,8)}
   }
   arch(g,{r:8.8,y:4.0,d:1.35,t:.70,c:ivory,n:24});
   flagstone(g,14,9,0xcfc4ad)
  });
  at(.80,g=>{
   for(const k of [-1,1]){
    for(let j=0;j<6;j++){const z=(j-2.5)*2.1;p(g,0xdac8a6,k*11.2,.52,z,1.3,1.04,1.65);p(g,0xc4a977,k*11.8,1.55,z,.35,1.1,1.60)}
    cyl(g,0x9fafaa,k*14.4,.25,0,3.2,.50,3.2,16);
    cyl(g,0x99d7d6,k*14.4,.54,0,2.7,.08,2.7,16,-1)
   }
  });burst(root,s(.33),actors,{side:-1});break;
 case 'caradhras':
  for(const u of [.25,.49,.70,.84])motes(root,s(u),actors,{kind:'snow',c:0xe6f5f4,count:20,height:13,width:25});
  at(.58,g=>{
   // A sculpted snowy rock overhang on the uphill side. The irregular
   // silhouette is geology, not a pair of decorative goalposts.
   const lo=[[7.9,0,-4],[12.3,-1,-5],[16.5,-1,-4],[18,9,-5],[13.5,15,-4],[5.0,12.7,-3],[-2.8,13.6,-2],[4.8,10.7,-2],[9.3,8.7,-4]];
   const hi=lo.map(([x,y,z],i)=>[x+.6*Math.sin(i*3),y+.8*Math.sin(i*2),-z+3.0]);
   for(let j=0;j<lo.length;j++){const i=(j+1)%lo.length;four(g,j<4?0x879aa8:0xe0e9ea,lo[j],lo[i],hi[i],hi[j],.012)}
   for(let j=1;j<lo.length-1;j++){faces(g,0xa9bbc6,lo,[0,j,j+1],.012);faces(g,0xbbccd5,hi,[0,j+1,j],.012)}
   for(const k of [-1,1])for(let j=0;j<5;j++)crystal(g,k*(9.8+j*.75),-1,Math.sin(j*3)*3,.7,1.3+j*.62,0xc0dfe9);
   for(let j=0;j<5;j++){const q=group(g,5.0+j*.86,11.3+j*.18,1.8);q.rotation.z=PI;crystal(q,0,0,0,.23,1.4+Math.sin(j)*.7,0xc1e1eb)}
  });break;
 case 'westgate':
  at(.67,g=>{arch(g,{r:8.62,y:3.5,d:2.4,t:1.0,c:0xaed8dc,n:24});for(const k of [-1,1]){p(g,0x6e7784,k*10.3,6.5,0,2.0,13,3.4);for(let j=0;j<3;j++)ring(g,0xa4e1e8,k*10.3,6.0+j*1.6,1.8,.43,.047,-1,14)}});
  doorLeaves(root,s(.69),actors,{c:0x4b5862,metal:0xb1e5ec});
  // A coherent dark lake and several animated tentacles rising out of
  // it. Use the low bank; the uphill wall cannot hide the creature.
  for(let u=.17;u<.60;u+=.07)at(u,g=>{
   p(g,0x3f7581,-25,-.69,0,33,.12,span*.073);
   for(let j=0;j<5;j++)p(g,0x78a7ac,-(10.5+j*4.1),-.59,Math.sin(j*2)*4,3.0,.032,.2);
  });
  for(let i=0;i<5;i++)moving(root,s(.32+i*.051),{
   build(g){const q=group(g,-13.5-(i%2)*3.5,-.7,0);
    for(let j=0;j<7;j++){const a=[j*.58,j*1.37,Math.sin(j*.7+i)*1.15],b=[(j+1)*.58,(j+1)*1.37,Math.sin((j+1)*.7+i)*1.15];rod(q,0x3f6a5c,a,b,.72-j*.078,.015,8);for(let n=0;n<2;n++)ball(q,0x89ab91,(a[0]+b[0])*.5+.45,(a[1]+b[1])*.5,(a[2]+b[2])*.5+n*.25,.24-j*.014,.24,.24,.02,7)}
   },
   pose(g,t,d){g.rotation.z=-.07*Math.sin(t*2+i);g.position.y=clamp((d+64)/40)*1.5-.15}
  },actors);burst(root,s(.49),actors,{side:-1});break;
 case 'moria':
  // Two formal doors lead into and out of Balin's tomb chamber. A ray
  // from its high opening falls over the tomb and broken stonework.
  for(const u of [.36,.63])at(u,g=>{
   for(const k of [-1,1])stonePanel(g,k*12.1,0,0,5.5,15.0,4.1,0x87838c);
   arch(g,{r:8.55,y:4.3,t:1.6,d:3.8,c:0x9b969a,n:20});
   sign(group(g,0,13.0,2.1),u<.5?'CHAMBER OF MAZARBUL':'EAST PASSAGE',9.9,1.05,0x49444f,0xe6d9ba)
  });
  at(.51,g=>{
   const x=-10.4;
   p(g,0x807b80,x,.64,0,4.2,1.28,6.5);p(g,0xb9b3aa,x,1.43,0,4.65,.31,6.9);
   const q=group(g,x,1.92,0);q.rotation.x=-PI/2;
   sign(q,'BALIN',3.8,.9,0xa7a399,0x45424c);
   for(const k of [-1,1]){for(let j=0;j<6;j++)p(g,0x817985,k*(9.4+j*.85),.22+Math.sin(j)**2*.35,Math.sin(j*2)*3,1.4,.43,1.5);lamp(g,k*10.1,4.6,.5)}
   const ray=four(g,0xddd7ba,[-12,16,-2.5],[-9,16,-2.5],[-6.9,.55,2.1],[-12.5,.55,2.1],-1);ray.alpha=[.09,.09,.18,.18];
  });break;
 case 'balrog':
  // The bridge crosses a true dark gulf. Bright masonry ends at the
  // edges of the driveable lane; broken spans and flames below sell depth.
  for(const u of [.35,.49,.63])at(u,g=>{
   for(const k of [-1,1]){
    for(let j=0;j<5;j++)p(g,0x66606a,k*7.6,-.35,(j-2)*3,.42,1.0,2.8);
    for(let j=0;j<5;j++)crystal(g,k*(10.1+j*.48),-2.0,(j-2)*2.7,.39,2.0+j*.44,0xff7b37);
   }
   flagstone(g,14.0,12,0x807b82)
  });
  lavaPool(root,s(.27),s(.72));
  // A flame whip arcs over the bridge when the Balrog confronts Gandalf.
  // It rises away from the kart before it arrives at the encounter.
  moving(root,s(.49),{
   build(g){
    for(let i=0;i<15;i++){
     const a=i/15,b=(i+1)/15,A=[13-22*a,7.8+Math.sin(a*PI)*6.4,Math.sin(a*PI*2)*3.1],B=[13-22*b,7.8+Math.sin(b*PI)*6.4,Math.sin(b*PI*2)*3.1];
     rod(g,0xff6c2e,A,B,.31-.13*a,-1,7);ball(g,0xffc653,A[0],A[1],A[2],.36,.45,.35,-1,7)
    }
   },
   pose(g,t,d){g.position.y=clamp((d+22)/24)*3.8;g.rotation.y=.16*Math.sin(t*2.3);g.visible=d>-125&&d<43}
  },actors);
  motes(root,s(.49),actors,{kind:'embers',c:0xffae54,count:25,height:10,width:27});break;
 case 'lorien':
  // Mallorn talan-inspired raised vaulted walk. Silver-gold lanterns,
  // graceful leaf arches, golden woodland beyond.
  for(const u of [.31,.48,.64])at(u,g=>{
   for(const k of [-1,1]){
    carvedPillar(g,k*9.75,0,11.1,0xdcc789);
    for(let i=0;i<5;i++){const z=(i-2)*1.6;rod(g,0xdac485,[k*9.75,8.8,z],[k*5.0,13.0,z],.12,.012,6);ball(g,0xebd37d,k*5.1,13.12,z,.5,.22,.82,.02,7)}
    lamp(g,k*9.35,4.4,.3,0xffe1a2)
   }
   arch(g,{r:8.85,y:4.0,d:.70,t:.48,c:0xe4d3a5,n:24})
  });motes(root,s(.53),actors,{kind:'snow',c:0xf5ce61,count:15,height:13,width:21});break;
 case 'argonath':
  // Grand river passage, stone thresholds and carved hands above both
  // banks, reinforcing the massive existing statues without replacing them.
  at(.49,g=>{
   for(const k of [-1,1]){
    const z=1.2,xx=k*10.9;
    stonePanel(g,xx,0,z,7.1,4.1,2.0,0xbdb6a2);
    rod(g,0xb8b7a8,[k*13.7,12,0],[k*7.8,17.5,1.2],1.18,.013,9);
    for(let j=0;j<5;j++)rod(g,0xc0beaf,[k*(7.8+j*.24),17.5,1.2],[k*(7.45+j*.25),19.8,1.15],.25,.01,7)
   }
  });break;
 case 'amonhen':
  at(.50,g=>{
   for(const k of [-1,1]){stairLand(g,k,0);for(let j=0;j<4;j++)stonePanel(g,k*(10.4+j*.8),j*.5,-j*1.8,3.1,3.6,1.7,0xbfb59b)}
   flagstone(g,14.0,10,0xc0b89f)
  });break;
 case 'emyn':
  // A rock slot with ropes above the sheer drop; Gollum guides the trail.
  at(.46,g=>{for(const k of [-1,1]){for(let j=0;j<5;j++)crystal(g,k*(12.0+j*.5),-1,(j-2)*2.5,1.6,8+j*.6,0x81877e);rod(g,0xbca378,[k*12.0,1.2,-11],[k*12.0,1.2,11],.11)}});break;
 case 'fangorn':
  at(.54,g=>{
   for(const k of [-1,1]){
    rod(g,0x5b4530,[k*11.2,0,-2],[k*9.5,11.8,0],1.7,.01,9);
    rod(g,0x674d31,[k*9.5,11.8,0],[k*3.7,15.4,0],1.12,.01,8);
    for(let j=0;j<5;j++)ball(g,0x526e41,k*(2.2+j*1.6),17+Math.sin(j),-.9,3.4,2.1,3.5,.01,8)
   }
  });break;
 case 'edoras':
  // The roofed Golden Hall gains a hearth, seating, bright carved trim,
  // and a processional end with the throne to one side of the course.
  for(const u of [.54,.66,.77])at(u,g=>{
   for(const k of [-1,1]){
    bench(g,k*10.1,0);banner(g,k*11.2,8.6,.9,0x44633e,'horse',-k*PI/2);
    barrel(g,k*10.7,-2.5,1.1);
   }
   for(let j=-4;j<=4;j++){const x=j*2.1;rod(g,gold,[x,10.75,0],[x,11.1,0],.18,.01,7)}
  });
  at(.72,g=>{p(g,0xbca26c,-10.8,.42,0,5.4,.8,5.6);p(g,0x60412e,-11.2,1.6,0,2.4,1.8,2.6);p(g,0x785137,-12.0,3.2,0,.8,3.2,2.6);banner(g,-12.4,6.2,0,0x4c7145,'horse',PI/2);lamp(g,-9.5,3.4,2.2)});break;
 case 'helmsdeep':
  // Aglarond, the jewelled caves behind the fortress. Distinct from Moria:
  // high pale vault, multicoloured stalactites and mineral veins.
  dome(root,s(.81),end-2,{rx:11.8,base:3.4,ry:10.0,c:0xa6a0ac,outer:0x88888c,n:18});
  at(.81,g=>{arch(g,{r:8.5,y:3.2,d:1.4,t:1.05,c:0xc6bdc9,n:24});sign(group(g,0,12.0,.9),'AGLAROND · GLITTERING CAVES',12.4,1.1,0x615d75,0xe9e5fa)});
  for(let u=.84;u<.99;u+=.028)at(u,g=>{
   for(const k of [-1,1])for(let j=0;j<4;j++){
    const c=pick(r,[0x9fe0da,0xd9bbde,0xc9e0b4,0x9ebfe6,0xf4d5a4]);
    crystal(g,k*(8.65+j*.85+r()*.7),.02,Math.sin(j*4)*2+r()*2,.35+r()*.65,1.4+r()*4.9,c);
    const h=group(g,k*(8.9+j*.5),12.0,Math.cos(j*3)*2);h.rotation.z=PI;crystal(h,0,0,0,.52,2.8+r()*2,c)
   }
  });
  at(.92,g=>{for(const k of [-1,1]){
   ball(g,0x6ba9ac,k*13.0,-.05,0,3.9,.12,4.9,.02,16);
   for(let j=0;j<5;j++){const x=k*(11.1+r()*2.4);crystal(g,x,-.2,(r()-.5)*7,.66,3+r()*4.2,pick(r,[0xa7e3e9,0xf1d3ba,0xc3aedf]))}
  }});break;
 case 'isengard':
  // Drive through the Ring of Isengard and the flooded industrial works.
  for(const u of [.34,.43,.55])at(u,g=>{
   for(const k of [-1,1]){
    stonePanel(g,k*11.0,0,0,10.5,7.0,2.2,0x6e6a71);
    p(g,0x40393d,k*9.7,3.5,0,.18,3.4,3.6);for(let j=-2;j<=2;j++)rod(g,0x96908b,[k*9.55,1.9,j*.72],[k*9.55,5.0,j*.72],.09);
    barrel(g,k*9.2,-3,1.4)
   }
  });burst(root,s(.45),actors,{side:1});break;
 case 'marsh':
  // Pale, eerie corpse-candles hover over dark pools either side, not
  // obstacles or false "boost" strips.
  for(const u of [.27,.45,.66,.82])at(u,g=>{
   for(const k of [-1,1])for(let j=0;j<6;j++){
    const x=k*(9.8+r()*7.5),z=(r()-.5)*12;
    ball(g,0x345450,x,-.37,z,1.6,.08,1.1,.012,10);
    ball(g,0xa3b7a5,x,-.31,z,.38,.09,.51,.012,8);
    ball(g,0xaceec8,x,.36+r()*.35,z,.15,.26,.15,-1,7);
   }
  });
  for(const u of [.16,.32,.48,.64,.80])at(u,g=>{
   for(const k of [-1,1]){
    for(let j=0;j<3;j++){
     const x=k*(13+j*6.9+r()*3),z=(r()-.5)*10;
     ball(g,0x586b52,x,-.34,z,3.6+r()*1.1,.37,2.9,.012,10);
     for(let i=0;i<6;i++)rod(g,0x9c985a,[x+(r()-.5)*3,-.1,z+(r()-.5)*3],[x+(r()-.5)*4,1.2+r(),z+(r()-.5)*3],.045,.01,5);
     if(j===1){rod(g,0x514e46,[x,-.1,z],[x+.8,5.1,z+.2],.26,.014,7);for(const d of [-1,1])for(let h=0;h<2;h++)rod(g,0x514e46,[x+.5,2.0+h*1.4,z],[x+d*(1.5+h*.4),3.75+h*1.3,z+d*.2],.11,.013,6)}

    }
    const x=k*13.8,pts=[[x-4,.75,-6],[x+4,.75,-6],[x+4,1.6,6],[x-4,1.6,6]];
    const mist=four(g,0xbacbc0,...pts,-1);mist.alpha=[.02,.10,.01,.05]
   }
  });motes(root,s(.52),actors,{kind:'embers',c:0x92d4b3,count:18,height:3.5,width:32});break;
 case 'blackgate':
  // The Morannon opens visibly for the race; gate leaves retract before
  // the playable lane and leave the towers connected overhead.
  doorLeaves(root,s(.42),actors,{height:12,c:0x443b45,metal:0x8e7d72,kind:'gate'});
  for(const u of [.45,.61])at(u,g=>{for(const k of [-1,1])banner(g,k*10.35,10.6,.3,0x742f3c,'eye',-k*PI/2)});break;
 case 'ithilien':
  // Henneth Annûn is a refuge: a west-facing water window and a ranger
  // camp behind it. Supplies, benches and water reflections inside.
  for(const u of [.39,.51,.58])at(u,g=>{
   for(const k of [-1,1]){
    bench(g,k*10.25,0);barrel(g,k*11.1,-2,1.35);p(g,0x9f8359,k*10.6,.85,2,1.6,1.70,1.7);
    lamp(g,k*9.45,3.8,.4,0xffd699)
   }
  });
  at(.49,g=>{for(const k of [-1,1]){cyl(g,0x6c8c95,k*14.0,-.23,0,4.6,.41,4.6,18);cyl(g,0x92cdca,k*14.0,.01,0,4.3,.035,4.3,18,-1)}});
  burst(root,s(.27),actors,{side:-1});burst(root,s(.64),actors,{side:1});break;
 case 'dead':
  // Two gates and spectral figures above the causeway. All physical
  // scenery remains outside kart clearance.
  for(const u of [.39,.68])at(u,g=>{
   arch(g,{r:8.9,y:3.5,d:2.4,t:1.2,c:0x85898b,n:20});
   for(const k of [-1,1]){stonePanel(g,k*11.2,0,0,7.0,7.5,2.2,0x72777c);lamp(g,k*9.6,3.5,.3,0x94edce)}
  });motes(root,s(.53),actors,{kind:'embers',c:0x93d9b9,count:20,height:7,width:21});break;
 case 'minas':case 'coronation':
  // All seven gates are passed through, with portcullises open overhead.
  // The physical course is compressed; no claim of full-scale geography.
  for(let i=0;i<7;i++)at(.09+i*.129,g=>{
   g.rotation.x=0;g.rotation.z=0;
   const c=[0x716f72,0xded5c4,0xe5dfcf,0xcfc9bb,0xf0e9d6,0xd9d9d0,0xf0eadb][i];
   for(const k of [-1,1]){
    stonePanel(g,k*10.7,-2.2,0,3.9,13.3+i*.3,4.0,c);
    const z=.5;banner(g,k*9.0,8.4,z,0x455366,'tree');
    lamp(g,k*8.95,4.2,1.75)
   }
   arch(g,{r:8.45+(i%2)*.18,y:2.7+(i%3)*.45,d:2.6+(i%2)*.50,t:1.15+(i%3)*.08,c,n:21});
   for(const k of [-1,1])p(g,c,k*9.025,-1.1,0,1.27,2.2,2.7);
   p(g,c,0,12.75+i*.2,0,21.2,1.1,3.8);
   for(let j=-4;j<=4;j++)p(g,c,j*2.35,13.75+i*.2,1.45,1.45,.95,.75);
   if(i===0||i===6)sign(group(g,0,11.6,1.85),i===0?'THE GREAT GATE':'THE CITADEL',9.8,1.15,0x62696d);
   if(i===3||i===6)for(const k of [-1,1]){carvedPillar(g,k*9.8,1.1,10.3,c);ring(g,gold,k*9.8,8.1,1.75,.52,.075,.015,14)}

  });
  break;
 case 'osgiliath':
  for(const u of [.30,.54,.74])at(u,g=>{
   for(const k of [-1,1]){stonePanel(g,k*10.7,0,0,6.5,6.7,2.9,0xbcb6a6);for(let j=0;j<3;j++)p(g,0xa29b8d,k*(9.3+j*.35),.35,j*2.9-3,1.4,.70,1.2)}
   if(u<.7)arch(g,{r:8.55,y:3.6,d:2,t:.8,c:0xc1bcb3,n:16})
  });break;
 case 'pelennor':
  // Massed standards and moving battle dust, not a modern racetrack.
  for(const u of [.30,.57,.82])at(u,g=>{for(const k of [-1,1])for(let j=0;j<4;j++){const z=(j-1.5)*3.1;banner(g,k*(10.6+j%2*.8),5.8,z,k>0?0x4f724b:0x633848,k>0?'horse':'eye',-k*.24);rod(g,wood,[k*(10.6+j%2*.8),0,z],[k*(10.6+j%2*.8),6,z],.09,.01,6)}});motes(root,s(.61),actors,{kind:'embers',c:0xc7a273,count:14,height:6,width:25});break;
 case 'morgul':
  for(const u of [.39,.64])at(u,g=>{
   arch(g,{r:8.6,y:3.9,d:3.1,t:1.1,c:0x88bda7,n:20});
   for(const k of [-1,1]){crystal(g,k*9.9,0,.8,.85,4.0,0x8addb7);banner(g,k*11.2,9.0,.3,0x395f56,'eye',-k*PI/2)}
  });motes(root,s(.58),actors,{kind:'embers',c:0x9cfad2,count:15,height:12,width:20});break;
 case 'shelob':
  // An overhead web with a withdrawing spider silhouette. The passage
  // clears as the kart approaches, so steering is never obstructed.
  moving(root,s(.59),{
   build(g){
    const c=0x3c303d;ball(g,c,0,0,-.8,2.5,1.7,3.2,.02,11);ball(g,0x5b4550,0,-.3,1.85,1.5,1.05,1.4,.02,9);
    for(const k of [-1,1])for(let j=0;j<4;j++){const z=-2+j*1.25;rod(g,c,[k*1.4,.15,z],[k*4.0,.9,z+.3],.18,.02,8);rod(g,c,[k*4,.9,z+.3],[k*5.4,-1.0,z+1.3],.15,.015,7);ball(g,0xe87948,k*(.35+j*.23),-.23,3.0,.14,.17,.12,-1,7)}
   },
   pose(g,t,d){const u=clamp((d+55)/39);g.visible=d<45;g.position.set(Math.sin(t*1.7)*.6,7.9+u*7.8,0);g.rotation.z=.07*Math.sin(t*2)}
  },actors);break;
 case 'baraddur':
  // Sauron's Road begins under the western gate of the Dark Tower,
  // which towers over the race line before the iron bridge.
  at(.32,g=>{
   for(const k of [-1,1]){
    stonePanel(g,k*12.4,0,0,7.1,24,6.4,0x48404b);
    for(let j=0;j<4;j++){const z=(j-1.5)*2.2;crystal(g,k*(11.8+(j%2)*2.1),23.5,z,1.45,7.0+j*.84,0x51414c)}
    for(let j=0;j<5;j++)p(g,0x77626b,k*9.14,4.5+j*3.2,.4,.16,.38,7.0);
    banner(g,k*9.0,15.8,3.8,0x782e3b,'eye')
   }
   // High pointed arch, carved metal lintel and central eye emblem.
   for(const k of [-1,1]){
    for(let j=0;j<8;j++){
     const u=(j+.5)/8,q=p(g,tint(0x65515c,.87+.12*Math.sin(j*2.7)**2),k*9.8*(1-u),10.5+u*10.7,0,2.0,2.10,4.0);
     q.rotation.z=k*.74;
    }
    // Solid spandrels framing the open pointed aperture.
    four(g,0x4a3944,[k*10.5,10.5,2.1],[k*12.3,23.7,2.1],[0,23.7,2.1],[0,21.8,2.1]);
    four(g,0x45333d,[k*10.5,10.5,-2.1],[k*12.3,23.7,-2.1],[0,23.7,-2.1],[0,21.8,-2.1])
   }
   p(g,0x453640,0,23.1,0,24.2,3.3,4.6);
   sign(group(g,0,21.7,2.5),'BARAD-DÛR',10.8,1.15,0x48333c,0xffbd76);
   const emblem=group(g,0,24.5,2.5);ring(emblem,0xffa747,0,0,0,1.65,.15,-1,22);emblem.scale.x=1.64;
   p(emblem,0xff8650,0,0,0,.19,2.8,.1).gloss=-1;
  });
  for(const u of [.32,.43,.54])at(u,g=>{
   for(const k of [-1,1]){
    p(g,0x4c414a,k*8.35,.52,0,.31,1.05,15);
    for(let j=0;j<5;j++){p(g,0x695d64,k*8.35,1.3,(j-2)*3,.56,2.6,.55);rod(g,0x5f5056,[k*8.35,2.5,(j-2)*3],[k*10.0,8.0,(j-2)*3],.17,.01,7)}
    for(let j=0;j<5;j++)p(g,0x574a53,k*(10.2+j*.8),-2.3,Math.sin(j)*6,1.2,.75,5.1)
   }
   for(let j=-3;j<=3;j++)p(g,0x8c7373,0,.042,j*1.9,14.4,.075,.09)
  });break;
 case 'doom':
  // An enormous volcanic arch opens into a final chamber. The Ring
  // drops into the Crack as the kart passes, with a fiery burst below.
  at(.70,g=>{
   for(const k of [-1,1]){
    stonePanel(g,k*11.2,0,0,5.3,13.0,3.0,0x60404b);
    for(let j=0;j<4;j++)crystal(g,k*(9.7+j*.8),-1.3,Math.sin(j*2)*3,.50,3.8+j*.9,0xf46b31);
   }
   arch(g,{r:8.8,y:3.9,d:4.0,t:1.45,c:0x7e5359,n:19});
   sign(group(g,0,13.4,2.1),'THE CRACK OF DOOM',11.2,1.3,0x573139,0xffe1ae)
  });
  for(const u of [.75,.84,.91])at(u,g=>{
   for(const k of [-1,1]){
    p(g,0xff5a26,k*12.1,-.78,0,6.3,.10,span*.075).gloss=-1;
    for(let j=0;j<6;j++)p(g,0xffb746,k*(10.5+r()*2.8),-.69,(r()-.5)*17,1.0+r()*1.8,.025,.24).gloss=-1
   }
  });
  lavaPool(root,s(.13),s(.98));
  // Black stone bridge over the open fissure. Side abysses and glowing
  // fracture lines, without changing the underlying driving collision.
  for(let u=.79;u<.96;u+=.035)at(u,g=>{
   for(const k of [-1,1]){
    p(g,0x47343e,k*7.39,-.48,0,.66,1.01,span*.036);
    p(g,0xff732e,k*13.1,-2.12,0,6.4,.085,span*.039).gloss=-1;
   }
   flagstone(g,14.2,span*.034,0x715351);
  });
  ringFall(root,s(.82),actors);
  moving(root,s(.82),{
   build(g){for(let j=0;j<10;j++)cyl(g,[0xff7e2c,0xffb539,0xffd56d][j%3],12.5+(j%3)*.6,0,-3.0+j*.62,.55,5.2+j%3*.7,.04,7,-1)},
   pose(g,t,d){const u=clamp((d-8)/26);g.visible=d>8&&d<58;g.position.y=2+Math.sin(u*PI)*4;g.scale.y=.7+Math.sin(u*PI)*1.1}
  },actors);motes(root,s(.82),actors,{kind:'embers',c:0xffbc58,count:28,height:12,width:28});break;
 case 'eagles':
  motes(root,s(.28),actors,{kind:'embers',c:0xfca966,count:16,height:10,width:25});break;
 case 'scouring':
  at(.55,g=>{for(const k of [-1,1]){for(let j=0;j<5;j++)barrel(g,k*10.3,j*3.0-6,1.5);banner(g,k*11.2,6.6,.3,0x64804b,'tree',-k*PI/2)}});
  break;
 case 'havens':
  for(const u of [.30,.51,.74])at(u,g=>{
   for(const k of [-1,1]){
    carvedPillar(g,k*9.5,0,9.3,ivory);lamp(g,k*9.05,4.1,.2,0xffe9ba);bench(g,k*10.6,0)
   }
   arch(g,{r:8.6,y:2.7,d:1.2,t:.6,c:0xe1d9c9,n:20})
  });break;
 }
}
export function buildQuestMarks(root,id){
 const marks=questMarks(id);
 return marks.map(m=>{
  const base=along(root,m.s,m.x),q=group(base);
  // Leaf-shaped light hanging over a low circular trail sigil. No solid
  // gateposts on the racing lane and no confusing boost arrow.
  ring(q,0xf7cf74,0,.115,0,1.64,.070,-1,26).rotation.x=PI/2;
  ring(q,0xc9a35f,0,.119,0,1.24,.046,-1,23).rotation.x=PI/2;
  const token=group(base,0,1.7,0),leaf=[[0,.93,0],[-.48,.15,0],[-.34,-.44,0],[0,-.78,0],[.34,-.44,0],[.48,.15,0],[0,.10,.25],[0,.10,-.25]];
  faces(token,0xffd36c,leaf,[0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6,0,7,1,1,7,2,2,7,3,3,7,4,4,7,5,5,7,0],-1);
  rod(token,0xfff1b9,[0,-.60,.20],[0,.69,.20],.045,-1,6);
  sealScene(q,185);sealScene(token,185);base.moving=true;
  return {m,base,token}
 })
}
