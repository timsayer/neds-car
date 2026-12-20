// Original cinematic stagecraft for the quest. Built with modular low-poly
// performers, reused batched geometry and distance-scrubbed blocking.
import {along,frame,length} from './track.js';
import {ball,box,cyl,faces,group,rod,ring,PI,TAU,clamp} from './render.js';
import {sealScene,person,mounted,giant,wing} from './ringsscenes.js';
import {terrainHeight} from './ringsterrain.js';
import {theatreChallenges} from './ringscinema.js';
import {seeded} from './ribbons.js';
import {sign} from './roadsigns.js';
const warm=0xffd08b,wood=0x7a5031,iron=0x3c3740,black=0x292532,gold=0xffbd52;
const ease=t=>{t=clamp(t);return t*t*(3-2*t)};
function at(root,s,x=0,y=0){const g=along(root,s,x,y);g.rotation.set(0,frame(s).yaw,0);return g}
function stage(root,s,range,build,pose,actors){
 const a=at(root,s),g=group(a);build(g);sealScene(g,range);a.moving=true;
 actors.push({s,update(t,carS){pose(g,t,carS-s)}});return g
}
function lantern(g,x,y,z,c=warm){box(g,wood,x,y+.35,z,.43,.17,.43);box(g,c,x,y,z,.32,.51,.32,0,-1);box(g,wood,x,y-.31,z,.43,.13,.43)}
function canopy(g,x,z,c){const w=7.2,d=8.8,h=4.1;for(const k of [-1,1])for(const v of [-1,1])rod(g,wood,[x+k*w/2,0,z+v*d/2],[x+k*w/2,h,z+v*d/2],.11,.01,7);
 for(const k of [-1,1]){faces(g,c,[[x,h+1.55,z-d/2],[x+k*w/2,h,z-d/2],[x+k*w/2,h,z+d/2],[x,h+1.55,z+d/2]],[0,1,2,0,2,3],.015);for(let j=0;j<9;j++)box(g,j%2?0xe2b65d:c,x+k*w/2,h-.17,z-d/2+(j+.5)*d/9,.14,.44,d/9)}
 for(const k of [-1,1])for(const v of [-1,1])lantern(g,x+k*w*.47,h-.7,z+v*d*.44)
}
function partyLane(root,s,ch){
 const g=at(root,s);
 for(const k of [-1,1]){
  rod(g,wood,[k*9.4,0,0],[k*9.4,9.1,0],.17,.01,8);
  lantern(g,k*9.4,6.2,0);
  // Post-foot light pools are warm painted stones on the outside shoulder.
  for(let j=0;j<5;j++)ball(g,0xc2a06d,k*(8.75+j*.6),.14,Math.sin(j*6)*.9,.32,.15,.28,.01,7)
 }
 for(let j=0;j<18;j++){
  const x=-9.4+j*18.8/18,y=9.1-1.3*Math.sin(j*PI/18),xx=x+18.8/18,yy=9.1-1.3*Math.sin((j+1)*PI/18);
  rod(g,wood,[x,y,0],[xx,yy,0],.043,.01,5);
  if(j%2===0)lantern(g,x,y-.29,0,[0xffcf75,0xff9a66,0xffe9ae][j%3]);
  else faces(g,[0xb95545,0x5d8e77,0xe2ba55][j%3],[[x,y-.08,.05],[xx,y-.08,.05],[(x+xx)/2,y-.88,.05]],[0,1,2],.01)
 }
 sealScene(g,230)
}
function party(root,ch,end,actors){
 const span=end-ch.s,s=u=>ch.s+span*u;
 for(const u of [.015,.055,.29,.38,.49,.59,.69,.80,.92])partyLane(root,s(u),ch);
 // The first turn is the actual party entrance, not an ordinary road
 // sign. Two clusters of guests frame the approach to a illuminated arch.
 const intro=at(root,s(.039));
 for(const k of [-1,1]){
  rod(intro,wood,[k*9.55,0,0],[k*9.55,11.2,0],.24,.01,9);
  for(let i=0;i<3;i++)lantern(intro,k*9.55,5.2+i*1.76,.17,[0xffb95b,0xffe3a4,0xed9d5b][i]);
  for(let j=0;j<5;j++){const x=k*(11.0+j*.66);ball(intro,[0xda9d56,0x9bb969,0xc46152][j%3],x,.58+(j%2)*.22,.65+j*.42,.52,.56,.50,.01,9)}
 }
 rod(intro,wood,[-9.55,10.4,0],[9.55,10.4,0],.14,.01,7);
 box(intro,0x9b5741,0,9.5,.1,17.2,1.95,.15);sign(group(intro,0,9.5,.25),'BILBO’S BIG BIRTHDAY',16.8,1.70,0x753d35,0xffdf91);
 sealScene(intro,300);
 for(let j=0;j<16;j++){const k=j%2?1:-1,ss=s(.031+(j%8)*.0078);actors.push(person(root,ss,k*(10.9+(j%3)*1.35),{h:2.5,coat:[0xa35a48,0xa4914b,0x507b69,0x6c80a5][j%4],hair:j%2?wood:0xc7a06e,phase:j*1.8,walk:.54,wave:true,dance:true}));}

 for(const [u,k] of [[.055,-1],[.32,1],[.35,-1],[.47,1],[.58,-1],[.73,1],[.85,-1]]){
  const ss=s(u),g=at(root,ss,k*20,Math.max(-.4,terrainHeight(ch,ss,k*20))),r=seeded(Math.floor(ss));
  canopy(g,0,0,k===1?0x926447:0x6e7b50);
  for(let j=0;j<3;j++){
   const x=(j-1)*2.1,z=3.4;box(g,wood,x,.88,z,1.65,.16,1.15);for(const a of [-1,1])box(g,wood,x+a*.6,.44,z,.12,.88,.92);
   for(let i=0;i<4;i++){cyl(g,0xc9b08a,x-.52+i*.35,.989,z,.18,.05,.18,9);ball(g,[0xb06538,0xe4bd57,0x956c39][i%3],x-.52+i*.35,1.1,z,.12,.10,.12,.01,7)}
  }
  for(let j=0;j<3;j++){const x=(j-1)*1.8,z=-3;ball(g,[0xe1ab68,0xbb5b4d,0x8daa6e][j],x,3.4+r()*.6,z,.28,.44,.28,-1,9);rod(g,0xd8bf82,[x,3.15,z],[x,.15,z],.021,.01,5)}
  sealScene(g,250);
  for(let j=0;j<4;j++)actors.push(person(root,ss+(j-1.5)*3.3,k*(11.9+j%2*3.8),{h:2.42,coat:[0x8d423e,0xb48b46,0x4e7e64,0x597b9b][j],hair:j%2?wood:0xa48156,phase:j*1.6+u,walk:.8,wave:true,ground:Math.max(0,Math.min(1.2,terrainHeight(ch,ss,k*13))),dance:true}));
 }
 // A decorated speech platform with the birthday cake, elderly host and
 // audience; original dragon-shaped pyrotechnic figure streaks over the lane.
 const ss=s(.065),g=at(root,ss,17,.1);
 box(g,wood,0,.55,0,10,1.1,6);for(let i=0;i<5;i++)box(g,wood,0,.10+i*.16,3.0-i*.50,4.2,.19,.52);
 for(const k of [-1,1]){rod(g,wood,[k*4.6,.9,-2.2],[k*4.6,6.8,-2.2],.17);lantern(g,k*4.6,5.8,-2.2)}
 sign(group(g,0,5.95,-2.1),'BILBO’S 111TH BIRTHDAY',9.5,1.3,0x664332,0xffe5ab);
 for(let i=0;i<3;i++)cyl(g,0xffe3b2,0,1.35+i*.36,0,1.2-i*.26,.33,1.2-i*.26,18);
 for(let j=0;j<10;j++){const a=j*TAU/10,x=Math.cos(a)*.63,z=Math.sin(a)*.63;rod(g,warm,[x,2.08,z],[x,2.43,z],.035,-1,5);ball(g,0xffa52d,x,2.51,z,.075,.14,.075,-1,7)}
 sealScene(g,250);actors.push(person(root,ss,13.4,{h:2.7,coat:0x9a704e,hair:0xd8cfb7,label:'Bilbo',wave:true,ground:1.0,dance:true}));
 firework(root,s(.16),actors,0);firework(root,s(.48),actors,1);firework(root,s(.76),actors,2);
}
function firework(root,s,actors,phase){
 const g=at(root,s),dragon=group(g),sparks=[],r=seeded(557+phase),colour=[0xffd066,0xff8052,0xc6eeef,0xf5e5af];
 for(let i=0;i<12;i++){const z=-i*1.35,x=Math.sin(i*.60)*.72,y=Math.sin(i*.82)*.46,rr=Math.max(.11,.83-i*.062);ball(dragon,colour[i%2],x,y,z,rr,rr*.8,rr*1.55,-1,8)}
 ball(dragon,0xffb14d,0,.2,1.55,1.25,.79,1.6,-1,10);for(const k of [-1,1]){
  ball(dragon,0xf8f7da,k*.72,.53,2.41,.18,.19,.21,-1,8);rod(dragon,0xff9c47,[k*.7,.76,1.2],[k*1.50,1.85,.68],.16,-1,7);
  faces(dragon,0xff8050,[[k*.55,0,-.8],[k*4.2,3.0,-1.7],[k*8.8,2.4,-5.8],[k*5.1,.2,-4.1],[k*3.4,-.15,-5.8],[k*.60,-.25,-4.2]],[0,1,2,0,2,3,0,3,4,0,4,5],-1);
  for(let j=0;j<3;j++)rod(dragon,0xffdc77,[k*.65,.1,-1.5],[k*(3.2+j*2.2),2.6-j*.4,-4.7],.075,-1,5)
 }
 sealScene(dragon,320);
 const proto=group(null);ball(proto,0xffd77a,0,0,0,.25,.25,.25,-1,6);sealScene(proto);
 const p2=group(null);ball(p2,0xf18d49,0,0,0,.25,.25,.25,-1,6);sealScene(p2);
 for(let i=0;i<48;i++){const p=group(g);p.data=(i%3?proto:p2).data;p.range=330;sparks.push({p,a:r()*TAU,v:.7+r()*1.4,dy:r()*2-1})}
 g.moving=true;actors.push({s,update(t,carS){
  const d=carS-s,u=ease((d+105)/133),burst=ease((d+4)/63),fly=d>-110&&d<9;dragon.visible=fly;
  dragon.position.set(-29+58*u,13+13*Math.sin(u*PI),-13-15*u);dragon.rotation.y=PI*.43;dragon.rotation.z=.22*Math.sin(u*TAU);dragon.scale.setScalar(1.12+u*.52);
  for(let i=0;i<sparks.length;i++){const {p,a,v,dy}=sparks[i];p.visible=d>-104&&d<74;
   if(d<0){const f=Math.max(0,u-i*.009);p.position.set(-29+58*f+Math.sin(a)*1.5,13+13*Math.sin(f*PI)+dy,-13-15*f+Math.cos(a)*2)}
   else p.position.set(14+Math.cos(a)*v*16*burst,23+dy*v*14*burst-8*burst*burst,-24+Math.sin(a)*v*17*burst);
   p.scale.setScalar(Math.max(.05,(d<0?.75:1-burst)*(.7+v*.3)))
  }
 }});
}
function crossing(root,e,actors){
 // An original infantry troupe, animated by kart approach. At the
 // challenge station the occupied lane matches the HUD's advisory cue.
 for(let i=0;i<5;i++)actors.push(person(root,e.s+(i-2)*3.15,e.side*11,{h:3.6,coat:0x53464b,skin:0x989666,hat:'helmet',prop:i%2?'shield':'sword',boots:0x343039,walk:1.6,phase:i*1.5,wave:false,crossing:{station:e.s,side:e.side,offset:i}}));
}
function particles(root,s,actors,kind,side=0){
 const g=at(root,s),list=[],r=seeded(Math.floor(s*3)),proto=group(null);
 const col=kind==='rain'?0xbac8de:kind==='spray'?0xc9e8e8:kind==='smoke'?0x77727b:0xffa74f;
 if(kind==='rain')rod(proto,col,[0,0,0],[.07,.65,.13],.022,-1,5);
 else if(kind==='smoke')ball(proto,col,0,0,0,.85,.65,.85,.008,7);
 else ball(proto,col,0,0,0,.21,.22,.20,-1,6);
 sealScene(proto);for(let j=0;j<(kind==='rain'?56:27);j++){const p=group(g);p.data=proto.data;p.range=180;list.push({p,x:(r()-.5)*34,z:(r()-.5)*46,phase:r(),v:.5+r()})}
 g.moving=true;actors.push({s,update(t,carS){let d=carS-s;
  list.forEach(({p,x,z,phase,v})=>{
   const u=(t*v*(kind==='rain'?.8:.35)+phase)%1;
   p.visible=Math.abs(d)<135;
   if(kind==='rain')p.position.set(x+u*.9,18*(1-u),z);
   else if(kind==='smoke'){p.position.set(side*(13+Math.abs(x)*.39)+u*3,1+u*19,z*.29);p.scale.setScalar(.6+u*2.2)}
   else if(kind==='spray')p.position.set(side*(8.7+Math.abs(x)*.48),.4+Math.sin(u*PI)*4,z*.7);
   else{const b=ease((d+35)/70);p.visible=d>-45&&d<47;p.position.set(side*(12+Math.abs(x)*b),1+Math.sin(b*PI)*v*12,z*b);p.scale.setScalar(1-b*.6)}
  })
 }})
}
function siege(root,ch,end,actors){
 const span=end-ch.s,s=u=>ch.s+span*u;
 for(const u of [.07,.26,.48,.68])particles(root,s(u),actors,'rain');
 for(let n=0;n<18;n++){const u=.16+(n%6)*.107,k=n%2?1:-1,x=k*(13+Math.floor(n/6)*5.0);
  actors.push(person(root,s(u),x,{h:3.55,coat:0x52454b,skin:0xa09e6c,hat:'helmet',prop:n%3?'shield':'sword',boots:0x302d35,walk:1.8,wave:false,phase:n*1.3,march:true}));
 }
 // Defenders on the curtain wall and a burst beyond the gate. Raining
 // sparks and masonry fall away from the racing line.
 for(let j=0;j<6;j++)actors.push(person(root,s(.39+j*.027),j%2?10.9:-10.9,{h:3.4,coat:0x6a7959,hat:'helmet',prop:'bow',ground:7.1,phase:j,wave:false}));
 particles(root,s(.58),actors,'embers',-1);particles(root,s(.61),actors,'smoke',-1);
 stage(root,s(.60),220,g=>{
  for(let j=0;j<10;j++){const a=j*2.4,x=Math.sin(a)*2.4,y=Math.cos(a)*2+2.5;
   ball(g,j%2?0xffc269:0xf6793d,-13+x,y,-1+Math.sin(j),1.5,1.7,1.3,-1,9)}
  for(let j=0;j<8;j++){const a=j*TAU/8;rod(g,0xffd98b,[-13,2.0,0],[-13+Math.cos(a)*3.5,2.5+Math.sin(a)*3.1,Math.sin(j)*2.5],.17,-1,6)}
 },(g,t,d)=>{const u=ease((d+46)/66);g.visible=d>-45&&d<18;g.position.set(-4*u,1+Math.sin(u*PI)*7,0);g.scale.setScalar(.9+u*.64)},actors);
 // More fighting figures are visible just inside the opening and behind
 // the wall, with moving limbs rather than isolated roadside characters.
 for(let j=0;j<10;j++)actors.push(person(root,s(.46+j*.028),j%2?10.9:-10.9,{h:3.6,coat:j%2?0x5c7459:0x59464d,skin:j%2?0xe1b587:0x9b9d71,hat:'helmet',prop:j%3?'sword':'shield',phase:j*1.9,walk:1.35,wave:false,march:true}));

}
function isengard(root,ch,end,actors){
 const span=end-ch.s,s=u=>ch.s+span*u;
 // Ents strike stonework in coordinated waves as the kart advances.
 for(let j=0;j<7;j++){const k=j%2?1:-1;actors.push(giant(root,s(.30+j*.083),k*(14+Math.floor(j/3)*5),'ent',j*.8,{attack:true}));}
 for(const [u,k] of [[.29,-1],[.45,1],[.63,-1],[.80,1]]){
  particles(root,s(u),actors,'spray',k);
  stage(root,s(u),240,g=>{
   for(let j=0;j<7;j++){
    const x=k*(10.0+j*1.8),z=(j-3)*1.9;
    ball(g,0x65abb7,x,.30+j*.05,z,2.8,.42+j*.16,1.4,.015,9);
    rod(g,0xd1ecea,[x-k*1.5,1.0+j*.10,z+1.1],[x+k*1.6,1.2+j*.15,z-1.0],.14,-1,6)
   }
  },(g,t,d)=>{const u=ease((d+65)/100);g.visible=d>-95&&d<110;g.position.set(k*(1+2*u),.20+1.6*Math.sin(u*PI),-7+u*14);g.rotation.y=.13*Math.sin(t)},actors);

  stage(root,s(u),200,g=>{for(let j=0;j<9;j++){const a=j*2.4,xx=k*(12+Math.abs(Math.sin(a))*4);box(g,0x746f72,xx,.4+(j%3)*.2,Math.cos(a)*6,1.1,.82,1.4).rotation.y=a}},(g,t,d)=>{const b=ease((d+40)/55);g.rotation.z=k*.07*b;g.position.y=2.7*Math.sin(b*PI);g.position.x=k*b*3},actors);
 }
 // Saruman is framed high on the tower rather than a casually roadside figure.
 const ss=s(.63);actors.push(person(root,ss,-55,{h:4,coat:0xd7d5cc,cloak:0xe9e1d8,hair:0xd6d3ca,prop:'staff',wave:false,ground:31,label:'Saruman'}));
}
function charge(root,ch,end,actors){
 const span=end-ch.s,s=u=>ch.s+span*u;
 for(let j=0;j<16;j++){
  const k=j%2?1:-1,x=k*(11.4+Math.floor(j/6)*5.4),ss=s(.10+(j%8)*.094);
  actors.push(mounted(root,ss,x,{coat:[0x5f7951,0x66714c,0x8a7650][j%3],horseTint:[0x7b5139,0x553d36,0xb39b7d,0x79746b][j%4],phase:j*.95,charge:true}));
 }
 for(let i=0;i<12;i++)actors.push(person(root,s(.35+i*.043),i%2?17:-17,{h:3.65,coat:0x4f4449,skin:0x96996d,hat:'helmet',prop:'shield',wave:false,walk:1.8,phase:i,march:true}));
 for(const u of [.23,.53,.74])particles(root,s(u),actors,'smoke',u>.5?1:-1);
 actors.push(wing(root,s(.34),-6,{phase:1.7,dive:true}),wing(root,s(.78),5,{phase:2.1,dive:true}));
}
function citadel(root,ch,end,actors){
 const s=ch.s+(end-ch.s)*.89,g=at(root,s,-17,0);
 // The crisis is told with an empty ceremonial pyre and smoke, plus
 // the wizard and halfling hurrying to the rescue: never show self-harm.
 for(let j=0;j<5;j++)box(g,0xc1b7aa,0,.20+j*.26,0,8-j*.7,.27,6-j*.54);
 for(let j=0;j<8;j++)rod(g,wood,[-2.4,.2+(j%2)*.14,(j-3.5)*.43],[2.4,1.52,(j-3.5)*.43],.19,.01,7);
 for(let j=0;j<7;j++)cyl(g,[0xffa040,0xffc578,0xf77742][j%3],(j-3)*.5,2.0,-.1,.31,1.3+Math.sin(j)*.35,.03,7,-1);
 sealScene(g,220);particles(root,s,actors,'smoke',-1);
 actors.push(person(root,s-6,11,{h:4.0,coat:0xe1ddc8,hat:'wizard',cloak:0xe5e1d3,prop:'staff',wave:false,walk:1.7,march:true}),person(root,s+3,11.2,{h:2.4,coat:0xb8a06a,walk:1.4,march:true,wave:false}));
}
export function theatreScene(root,ch,end,actors,id){
 const g=group(root);g.name='theatre:'+ch.key;
 const s=u=>ch.s+(end-ch.s)*u;
 switch(ch.key){
 case 'hobbiton':party(g,ch,end,actors);break;
 case 'ferry':case 'weathertop':for(let j=0;j<3;j++)actors.push(mounted(g,s(.36+j*.18),j%2?13:-13,{horseTint:0x302a34,coat:0x332d38,darkRider:true,phase:j,charge:true}));break;
 case 'bree':particles(g,s(.33),actors,'rain');particles(g,s(.72),actors,'rain');break;
 case 'moria':for(let j=0;j<6;j++)actors.push(person(g,s(.48+j*.065),j%2?11.2:-11.2,{h:3.6,coat:0x504650,skin:0x92976a,hat:'helmet',prop:'sword',walk:2,march:true,wave:false,phase:j}));break;
 case 'balrog':particles(g,s(.55),actors,'embers',1);break;
 case 'helmsdeep':siege(g,ch,end,actors);break;
 case 'isengard':isengard(g,ch,end,actors);break;
 case 'minas':citadel(g,ch,end,actors);break;
 case 'pelennor':charge(g,ch,end,actors);break;
 case 'osgiliath':case 'morgul':actors.push(wing(g,s(.58),3,{phase:2.4,dive:true}));particles(g,s(.46),actors,'smoke',-1);break;
 case 'doom':particles(g,s(.72),actors,'embers',1);particles(g,s(.91),actors,'smoke',-1);break;
 }
 const event=theatreChallenges(id).find(e=>e.key===ch.key);
 if(event)crossing(g,event,actors);
}
