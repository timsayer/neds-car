// The ceremonial section of the London circuit. Buildings use the same
// map projection as the Thames. The parade and flagpoles use street units.
import {group,box,cyl,ball,rod,quad,faces,shade,batch,PI} from './render.js';
import {along,frame} from './track.js';
import {lettering} from './londonstreet.js';
const white=0xfff6de,stone=0xe2d2b7,grey=0xb7a78f,ink=0x172439,blue=0x123a90,red=0xee172c,
 brass=0xffb71d,glass=0x345571,dark=0x131828,both=[-1,1];
function plate(p,c,x,y,z,w,h){
 quad(p,c,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z])
}
// The Portland-stone east front, with the central balcony, Corinthian
// portico, stepped parapet, side pavilions and gilded palace gates.
function palace(p){
 const facade=group(p);facade.scale.set(1.39,1.58,1);
 for(const [x,w,d] of [[0,30,18],[-34,38,13],[34,38,13],[-64,22,17],[64,22,17]]){
  const g=group(facade,x,0,d);
  box(g,stone,0,11.5,-d, w,24,d*2);
  for(let i=0;i<8;i++)plate(g,grey,0,.9*i,.1,w,.11);
  for(const y of [1,7,19.4,22.6]){
   box(g,grey,0,y-.29,.31,w,.49,.8);
   box(g,white,0,y,.41,w+.3,.45,1.31)
  }
  for(let i=0;i<2;i++)box(g,white,0,23+i*1.63,.2,w,.38,.64);
  for(let i=-w/2;i<=w/2;i++)box(g,white,i,23.84,.14,.45,1.53,.45);
  let n=x===0?5:w>30?9:5,dx=w/n;
  for(let i=0;i<n;i++){
   let a=(i+.5)*dx-w/2;
   for(const [y,h] of [[1,4.8],[8,5.4],[15.2,2.8],[20.15,1.56]]){
    let c=x===0&&y<9?ink:glass;
    plate(g,white,a,y-.18,.18,2.68,h+.45);
    plate(g,c,a,y,.25,2.13,h);
    plate(g,stone,a,y,.31,.16,h);plate(g,stone,a,y+h*.57,.34,2.16,.16);
    if(y===8){
     box(g,white,a,y+h+.44,.5,3.27,.36,1.11);
     faces(g,white,[[a-1.67,13.95,.73],[a+1.67,13.95,.73],[a,14.92,.73]],[0,1,2])
    }
   }
   if(i>0&&w>30)box(g,white,a-dx/2,13.2,.41,.41,11.98,.56)
  }
  if(w>30){
   for(const a of [-14,0,14])box(g,grey,a,25.7,-12,2.46,5.66,3.2);
   continue
  }
  for(let i=0;i<=n;i++){
   const a=i*dx-w/2;
   box(g,white,a,3.4,1.46,1.45,6.81,2.98);
   cyl(g,white,a,13.06,2.17,.68,12,.55,9);
   for(let y of [7.66,18.63,19.12])box(g,white,a,y,2.17,1.66,.48,1.66)
  }
  for(let y of [7,19.44,22.57])box(g,white,0,y,2.21,w+2,.6,3.36);
  if(x===0){
   box(g,stone,0,6.77,5.01,17.62,.74,3);
   for(let y of [7.2,8.6])box(g,ink,0,y,6.45,17.5,.18,.23);
   for(let i=-14;i<=14;i++)box(g,i%4===0?brass:ink,i*.61,7.9,6.43,.21,1.4,.2);
   box(g,white,0,24,1,16,3.48,4.44);
   for(let s of both){
    ball(g,grey,3.23*s,24.76,3.52,2.5,1.7,.77,.04,6);
    ball(g,white,2*s,25.51,3.72,1.6,2.11,.86,.04,6)
   }
   ball(g,stone,0,25,4,2.3,2.41,.87,.06,8);
   cyl(g,brass,0,27.54,4,.88,1.61,1.6,7)
  }
 }
 const gate=group(p,0,0,32);
 for(let j=-4;j<=4;j++){
  const x=j*21;
  for(const y of [1,4.8])box(gate,ink,x,y,0,21,.36,.37);
  for(let k=-7;k<=7;k++){
   const a=x+k*1.41,h=5.6+(j===0?2.1*(1-k*k/49):0);
   box(gate,ink,a,h/2,0,.4,h,.41);
   cyl(gate,brass,a,h+.27,0,.41,1,.07,4)
  }
  if(!j)for(let s of both)ball(gate,brass,4*s,4,.39,1.32,1.73,.36,.11,7)
 }
 for(const s of both)for(const x of [10.5,52.5,94.5]){
  box(gate,stone,x*s,3.8,0,2.92,8.2,3);
  box(gate,white,x*s,7.92,0,4,.63,4);
  cyl(gate,ink,x*s,9.44,0,.41,2.8,.93,6);
  ball(gate,brass,x*s,11.31,0,1.06,1.22,1.06,.2,7)
 }
}
function memorial(p){
 const pool=0x42cbe8;
 for(const [y,r,h,c] of [[.28,20,1.23,grey],[1.04,19,1.1,white],[1.61,18,.12,pool],[2,10,2,stone],[3.47,8.13,1,white],[5,6.7,2,grey],[10.6,6,11,white],[16,6.75,.8,stone],[22,4,12,white],[28,3.8,1.27,stone]]){
  cyl(p,c,0,y,0,r,h,y===22?2.61:r,12)
 }
 for(let i=0;i<4;i++){
  const g=group(p);g.rotation.y=i*PI/2;
  box(g,stone,0,4.5,7,5,5,5);
  cyl(g,white,0,9,7,2.83,6,1.41,7);
  ball(g,white,0,13.2,7,1.29,1.6,1.37,.01,7);
  for(let s of both)ball(g,white,1.3*s,10.7,8.41,.63,1.62,.62,.02,6)
 }
 cyl(p,brass,0,32,0,2.21,7,.87,7);
 ball(p,brass,0,36.61,0,.88,1.24,.93,.33,7);
 for(let s of both){
  for(let j=0;j<3;j++)ball(p,brass,(2.11+j*1.05)*s,36-j*.7,-1,1.13,5.6,.72,.27,7).rotation.z=-s*(.38+j*.23);
  rod(p,brass,[0,34,0],[2.13*s,36,2],.53,.24,5)
 }
}
// Six individually hinged strips share edges as a wind wave travels
// towards the fly end. Both saltires and St George's Cross deform with it.
function banner(parent,width){
 const root=group(parent),links=[];root.moving=true;root.scale.setScalar(width);
 let prev=root;
 for(let i=0;i<6;i++){
  const g=group(prev,i?1/6:0,0,0),surface=group(g);
  function stripe(c,a,b,h,z){
   for(const zz of z?[z,-z]:[0])quad(surface,c,[0,a-h,zz],[1/6,b-h,zz],[1/6,b+h,zz],[0,a+h,zz])
  }
  stripe(blue,0,0,.28,0);
  for(const s of both){
   const a=(i-3)*.086*s,b=(i-2)*.086*s;
   stripe(white,a,b,.054,.002);stripe(red,a,b,.023,.004)
  }
  if(i===2||i===3){
   let s=i===2?1:-1;
   for(let k of both)plate(surface,white,1/12+s*.028,-.28,k*.006,.11,.56);
   for(let k of both)plate(surface,red,1/12+s*.049,-.28,k*.011,.071,.56)
  }
  stripe(white,0,0,.093,.008);stripe(red,0,0,.061,.013);
  batch(surface);links.push(g);prev=g
 }
 return t=>{
  let last=0;
  links.forEach((g,i)=>{
   let angle=.52*Math.sin(t*4-i);
   g.rotation.y=angle-last;last=angle
  })
 }
}
function guard(p,skin){
 const body=group(p);
 ball(body,skin,0,1.85,0,.244,.28,.242,.02,7);
 cyl(body,dark,0,2.28,-.025,.28,.66,.316,8);
 ball(body,dark,0,2.56,-.025,.318,.21,.315,.02,8);
 for(let s of both){
  ball(body,dark,s*.09,1.88,.224,.028,.035,.018,.03,5);
  rod(body,brass,[s*.215,1.94,.12],[0,1.68,.207],.025,.06,4);
  box(body,brass,.26*s,1.59,0,.19,.081,.31)
 }
 cyl(body,red,0,1.22,0,.247,.77,.323,8).scale.z=.189;
 box(body,red,0,.84,0,.55,.28,.41);
 box(body,white,0,1.02,0,.568,.102,.451);
 box(body,brass,0,1.02,.24,.148,.104,.034);
 for(let i=0;i<4;i++)ball(body,brass,0,1.16+i*.115,.209,.038,.038,.034,0,5);
 shade(body,0,.015,0,.74,.46,.58);batch(body);
 return both.map(s=>{
  const leg=group(p,s*.15,.86,0),arm=group(p,s*.342,1.53,0);
  box(leg,dark,0,-.35,0,.24,.77,.27);
  box(leg,red,s*.12,-.36,0,.021,.74,.061);
  box(leg,dark,0,-.77,.055,.249,.18,.44);batch(leg);
  cyl(arm,red,0,-.26,0,.117,.61,.14,6);
  cyl(arm,ink,0,-.56,0,.127,.16,.125,6);
  ball(arm,white,0,-.73,0,.116,.15,.128,.02,6);batch(arm);
  return step=>{leg.rotation.x=s*step;arm.rotation.x=-s*step*1.39}
 })
}
function parade(city,start){
 const company=group(city.root);company.moving=true;company.name='Changing of the Guard';
 const band=[];
 for(let i=0;i<12;i++){
  const p=group(company),dir=i<6?-1:1;
  p.scale.setScalar(1.31);
  const arms=guard(p,[0xb56c46,0xffbd8b,0xe69e76,0x8f533c][i%4]);
  band.push(t=>{
   const phase=t*.36,pace=Math.sin(phase)*dir;
   const f=frame(start-14+(i%6-2.5)*2.54-pace*11);
   p.position.copy(f.at(dir<0?-9.78:-12.33,.246));
   p.rotation.y=f.yaw+(dir>0?0:PI)+Math.atan2(.065,Math.cos(phase));
   const step=.718*Math.sin(13.5*pace)*Math.min(1,4*Math.abs(Math.cos(phase)));
   for(const move of arms)move(step)
  })
 }
 city.animate(company,(t,q)=>{
  company.visible=Math.abs(q.s-start)<226;
  if(company.visible)for(const step of band)step(t)
 })
}
function arch(city,s){
 // The centre arch spans both kart lanes. The wings recede towards the
 // Mall and leave enough room to turn into Trafalgar Square.
 const g=along(city.root,s);g.name='Admiralty Arch';
 for(let side of both){
  const p=group(g,side*20,0,0);p.rotation.y=side*.11;
  box(p,stone,0,9,0,18,18,5.6);
  for(let y of [1,3,5,7,9,11,14,18])box(p,y===18?white:grey,0,y,0,18.5,y===18?.92:.2,6);
  for(let j=-2;j<=2;j++){
   for(let y of [11,14.4])plate(p,glass,j*3.51,y,.18+2.82,1.94,2.38);
   box(p,white,j*3.51,4.7,3,.62,9.56,.75)
  }
  plate(p,ink,0,0,3.51,5.45,7);
  for(let i=0;i<8;i++){
   const a=i*PI/16,b=(i+1)*PI/16;
   const x=u=>side*11.36*Math.sin(u),y=u=>7.76+6.88*Math.cos(u);
   quad(g,stone,[x(a),y(a),3],[x(b),y(b),3],[x(b),17,3],[x(a),17,3]);
   rod(g,white,[x(a),y(a),3],[x(b),y(b),3],.41,.04,6)
  }
 }
 box(g,white,0,17.3,0,24,3,6.62);
 lettering(g,'VICTORIAE REGINAE CIVES GRATISSIMI',0,17.24,3.57,22,1.76,stone,ink);
 batch(g);g.range=432
}
export function royalLondon(city){
 const mark=name=>city.data.stops.find(o=>o.name===name).s;
 const arrival=mark('Buckingham Palace'),exit=mark('Admiralty Arch'),mall=mark('The Mall');
 const front=city.landmark('Buckingham Palace',51.50109,-.14208,59,74,palace);
 city.landmark('Victoria Memorial',51.50185,-.14058,59,19,memorial);
 city.landmark('Guards Chapel',51.49943,-.13699,352,55,chapel);
 gardens(city,arrival,mall,exit);
 const flags=[];
 const crown=group(front,0,39,0),pole=group(crown);
 cyl(pole,ink,0,10,0,.36,21,.36,6);batch(pole);
 flags.push(banner(group(crown,0,15,0),16));
 parade(city,arrival);
 arch(city,exit-33);
 // A processional avenue framed by London planes.
 for(let s=mark('Birdcage Walk');s<exit-55;s+=14)for(let side of both){
  if(s>arrival-78&&s<mall-88||s<arrival-189&&side<0)continue;
  const x=side*18;
  if(!city.free(frame(s).at(x),3.1))continue;
  const p=along(city.root,s,x,-.23);
  box(p,0x7ba24c,3*side,0,0,14,.21,16);
  box(p,0x436c31,-3.56*side,.64,0,1.21,1.36,14);
  cyl(p,0x64402b,0,3.24,0,.52,6.62,.28,7);
  for(let k of both)ball(p,k<0?0x448034:0x709b35,k*1.38,6.5,0,3.19,3.25,3.22,.012,7);
  ball(p,0x8cb339,0,9,0,3.36,3.7,3.62,.02,7);batch(p);p.range=332
 }
 for(let s=mall-78;s<exit-56;s+=29)for(let side of both){
  const p=along(city.root,s,11.62*side,.22),post=group(p);
  cyl(post,ink,0,5.74,0,.147,11.7,.101,6);
  ball(post,brass,0,11.7,0,.26,.31,.26,.16,7);
  batch(post);
  const f=group(p,0,10,0);f.rotation.y=side>0?PI:0;
  flags.push(banner(f,4.71))
 }
 city.animate(crown,(t,q)=>{
  if(q.s>arrival-420&&q.s<exit+60)flags.forEach((wave,i)=>wave(t+.312*i))
 })
}

// The chapel and brick barrack block opposite the park. A trapezoidal
// clock tower and the tall sanctuary windows break up the long frontage.
function chapel(g){
 const brick=0x9e4a34;
 box(g,brick,0,11,-11,153,24,21);
 for(let y of [2,11,21,23])box(g,stone,0,y,0,154,1.06,1);
 for(let j=-13;j<=13;j++){
  const x=j*5.47;
  if(Math.abs(x)<21)continue;
  for(let y of [4,13]){
   plate(g,stone,x,y,.22,3.19,5.8);
   plate(g,glass,x,y+.25,.24,2.66,5.27);
   plate(g,white,x,y+.25,.31,.21,5.27)
  }
 }
 box(g,stone,-3,12,7,36,25,17);
 for(let i=-3;i<=3;i++){
  plate(g,0x5e573c,i*4.1-3,5,15.67,2.88,18);
  for(let y of [10,14,19])plate(g,brass,i*4.1-3,y,15.77,2.88,.27)
 }
 box(g,grey,-3,25.4,5,38,1.4,25);
 box(g,white,17,19,8,9,39,11);
 box(g,grey,17,36,8,10,1.2,12);
 for(let x of [14,16,18,20])plate(g,ink,x,28,13.6,1.03,7.06);
 box(g,ink,17,41,8,.54,6,.5);box(g,ink,17,42,8,4,.64,.5);
 lettering(g,'WELLINGTON BARRACKS',-3,3.22,15.88,32,3.93,ink,white)
}
function gardens(city,arrival,mall,exit){
 const garden=group(city.root,...frame(arrival).pos.toArray());
 garden.name='St James’s Park';
 const tree=group(null);
 cyl(tree,0x70442e,0,2,0,.48,5,.24,6);
 for(let side of both)ball(tree,side===1?0x427039:0x61923e,side*1.74,5.1,0,4.3,4.76,4.11,.03,6);
 ball(tree,0x87ad41,0,8,0,4.41,4.55,4.3,.02,7);
 batch(tree);
 const lawn=group(garden);
 // A continuous park behind the short course hedges, with a clear paved
 // crescent between the palace and the two sides of the parade.
 let seed=918;
 const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let dx=-176;dx<353;dx+=18)for(let dz=-208;dz<165;dz+=18){
  const pos=garden.position.clone();pos.x+=dx;pos.z+=dz;
  const road=city.nearest(pos,550);
  if(!road||road.s<arrival-275||road.s>exit-19)continue;
  if(road.d>23){
   box(lawn,(dx+dz)%36?0x87ad4c:0x86af4c,dx,-.214,dz,18.1,.08,18.1);
   if(road.d>36&&city.free(pos,9)&&(road.d>96||rng()<.49)){
    let t=group(garden,dx+rng()*6,-.15,dz+rng()*6);
    t.scale.setScalar(.84+rng()*.86);t.data=tree.data;t.range=339
   }
  }
 }
 batch(lawn);
 // Red and gold flower beds around the memorial and palace perimeter.
 for(let s=arrival-61;s<mall-76;s+=12.6)for(let side of both){
  if(side<0&&s<arrival+26&&s>arrival-38)continue;
  const loc=frame(s).at(15.76*side);
  if(!city.free(loc,3.73))continue;
  const p=along(city.root,s,side*15.76);
  box(p,stone,0,.13,0,3.56,.59,11.6);
  box(p,0x45712f,0,.48,0,3.18,.68,11.2);
  for(let j=0;j<13;j++)for(let k of both)ball(p,k===side?brass:red,.67*k,.84,j*.81-4.86,.81,.46,.76,0,5);
  batch(p);p.range=166
 }
}
