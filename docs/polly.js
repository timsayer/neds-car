import {PI,TAU,group,box,cyl,ball,ring,faces,quad,rod,batch,shade,V} from './render.js';
import {frame,along,length,d2} from './track.js';
import {ribbonBatch,seeded,stamp} from './ribbons.js';
import {realm} from './pollypath.js';

const {sin,cos}=Math,both=[-1,1];
const white=0xfffafa,cream=0xffefce,gold=0xffc72e,pink=0xff529b,rose=0xcb347e,
 lilac=0xb792ff,plum=0x513677,purple=0x7841d6,blue=0x277bf4,aqua=0x54f6fd,
 mint=0x31d4af,ink=0x302043,sun=0xffee74;
const rainbow=[0xff4676,0xff8d35,0xffda44,0x7cea65,0x26d2ce,0x428dff,0x8c52ec,0xff70d5];
const {dive,surface,fly,land,dawn}=realm;
const gem=(g,c,x,y,z,w,h=w,d=w)=>ball(g,c,x,y,z,w,h,d,.075,8);
const rod6=(g,c,a,b,r)=>rod(g,c,a,b,r,.025,6);
function star(g,x,y,z,r,c=gold,n=5){
 const pts=[[x,y,z+.23*r]],idx=[];
 for(let i=0;i<2*n;i++){
  const a=PI*i/n,t=i%2?r*.414:r;
  pts.push([x+t*sin(a),y+t*cos(a),z]);idx.push(0,1+i,1+(i+1)%(2*n))
 }
 return faces(g,c,pts,idx,-1)
}
function arch(root,s,water=false){
 const g=along(root,s),cols=water?[0x8847bd,0xff6dcb,white,aqua]:rainbow;
 const h=water?0:1;
 for(let i=0;i<cols.length;i++){
  const r=8.25+i*1.85/cols.length;
  const p=(j,t)=>[cos(j*PI/32)*(r+t),sin(j*PI/32)*(r+t)+h,0];
  for(let j=0;j<32;j++)quad(g,cols[i],p(j,0),p(j+1,0),p(j+1,1.87/cols.length),p(j,1.87/cols.length))
 }
 for(let k of both){
  cyl(g,gold,9.2*k,.63,0,1.12,1.5,.82,10);
  for(let j=0;j<5;j++){
   const a=(j+1)*PI/11;
   star(g,k*cos(a)*9.3,sin(a)*9.3+h,.13,.44,white,4)
  }
 }
 star(g,0,h+9.2,.27,1.52,gold);star(g,0,h+9.2,.65,.91,white);
 batch(g).range=210
}
function ribbon(root){
 const n=1200,h=length/n;
 let m,a=frame(0);
 for(let i=0;i<n;i++){
  const t=i/n,b=frame((i+1)*h),water=t>=dive&&t<surface,sky=t>=surface&&t<land,
   night=t>=land&&t<dawn,ground=!sky&&!night;
  if(i%40===0)m=ribbonBatch(root,265);
  const strip=m.between(a,b),edge=water?aqua:night?0xff98ef:gold;
  if(sky){
   for(let j=0;j<8;j++)strip((j-4)*1.65,(j-3)*1.65,0,0,rainbow[j]);
  }else{
   strip(-6.6,6.6,0,0,water?0x237ba3:night?0x3d3475:0x836596,-1.23);
   if(i%7<3)strip(-.073,.073,.012,.012,water?0x86fef2:night?lilac:cream)
  }
  for(let k of both){
   strip(k*6.34,k*6.57,.015,.015,white);
   strip(k*6.6,k*7.28,0,.078,i%4<2?edge:white);
   strip(k*7.28,k*8.2,.078,.05,night?purple:water?0x385c99:rose);
   strip(k*8.2,k*8.2,-.9,.59,water?0x184b78:night?plum:purple);
   strip(k*8.18,k*8.18,.19,.38,edge);
   strip(k*8.2,k*8.64,.59,.59,white);
   strip(k*8.64,k*8.64,.59,-1,plum);
   if(ground){
    strip(k*8.28,k*19,-.36,-.51,water?0x398ea7:0x82c655);
    strip(k*19,k*31,-.51,-1.35,water?0x2380a2:0x70bb5d);
    strip(k*31,k*54,-1.35,-10,water?0x20669d:0x509759)
   }
  }
  if(i%40===39)m.finish();a=b
 }
 const start=along(root,14);
 for(let i=0;i<22;i++)for(let j=0;j<3;j++)box(start,(i+j)%2?white:plum,(i-10.5)*.56,.032,(j-1)*.56,.562,.022,.562,0,-1);
 batch(start);
 for(let t of [14/length,dive,surface,fly,land,dawn])arch(root,t*length,t===dive||t===surface)
}

// Pointed roofs, pinstriped spires, pennants and tall arched windows.
function turret(g,x,z,h,w,c){
 const q=group(g,x,0,z);
 cyl(q,0xffd6d4,0,h*.5,0,w,h,w*.86,12);
 for(let i=0;i<8;i++){
  const wdw=group(q);wdw.rotation.y=i*PI/4;
  for(let j of [0,.36]){
   const y=h*(.29+j),p=w*(.968-j*.13);
   box(wdw,plum,0,y,p,w*.33,h*.134,.058);
   gem(wdw,plum,0,y+h*.067,p,w*.165,w*.19,.07);
   box(wdw,aqua,0,y,p+.04,w*.16,h*.108,.05,0,-1)
  }
 }
 for(let y of [.14,.8,.947,1])cyl(q,y===.8?white:gold,0,h*y,0,w*1.08,.26,w*1.07,12);
 cyl(q,c,0,h+w*1.35,0,w*1.32,w*2.8,.04,12);
 cyl(q,c,0,h+w*.4,0,w*1.37,w*.85,w*.83,12);
 const top=h+w*2.86;
 gem(q,gold,0,top,0,.26*w);
 rod6(q,gold,[0,top,0],[0,top+w*1.2,0],.05*w);
 faces(q,pink,[[0,top+w,0],[1.3*w,top+.87*w,0],[0,top+.38*w,0]],[0,1,2])
}
function palace(root,t,k){
 const f=frame(t*length),g=group(root,...f.at(k*23,-1.5).toArray());
 g.rotation.y=f.yaw-.44*k;
 box(g,cream,0,4,-1,17,9,6);
 for(let j=-4;j<=4;j++)box(g,0xffe2e2,j*1.88,9,-1,.97,1.6,6);
 turret(g,0,-3,15,3.12,rose);
 for(let j of both){
  turret(g,j*4.2,-1,11,1.94,purple);
  turret(g,j*8,1,8,1.85,pink)
 }
 star(g,0,6,2.1,2.3,gold);batch(g).range=235
}
function meadow(root,r){
 const pines=[0x317e65,0x266755,0x228466].map(c=>{
  const g=group(null);cyl(g,0x884e38,0,1.4,0,.35,3,.26,6);
  for(let i=0;i<3;i++)cyl(g,i===2?0x5bb469:c,0,2.6+i*1.48,0,2.05-i*.425,3.34,0,7);
  return batch(g)
 });
 const bouquet=group(null);
 for(let i=0;i<16;i++){
  const x=r()*5-2.5,z=r()*6-3,h=.31+r()*.58;
  rod6(bouquet,0x288652,[x,0,z],[x,h,z],.035);
  cyl(bouquet,[sun,pink,white,lilac][i%4],x,h,z,.068,.28,.22,5)
 }
 batch(bouquet);
 for(let s=-128;s<length*dive-8;s+=5){
  const f=frame(s),next=frame(s+5);
  for(let k of both){
   if(s>40&&s<300){
    const q=group(root);
    for(let h of [.14,.59])rod6(q,cream,f.at(9.6*k,h).toArray(),next.at(9.6*k,h).toArray(),.072);
    const v=f.at(9.6*k,.14);
    box(q,white,v.x,v.y,v.z,.18,1.48,.18);
    batch(q).range=130
   }
   if(r()>.25)stamp(root,pines[r()*3|0],f.at(k*(20+r()*11),-1.92),r()*2,.63+r()*.89,198);
   if(r()>.3)stamp(root,bouquet,f.at(k*(10.5+r()*3),-.5),r()*.34,.86+r()*.52,90)
  }
 }
 // Two tones of slate underneath jagged snow lines.
 for(let s=-104;s<364;s+=18)for(let k of both){
  const p=frame(s).at(k*(62+r()*35),-24),g=group(root,...p.toArray());
  if(d2(p.x,p.z)<44*44)continue;
  let h=41+r()*48,w=22+r()*17;
  for(let j=0;j<9;j++){
   const pt=(u,v)=>[cos(u*TAU/9)*w*(1-v)+v*8,h*v,w*sin(u*TAU/9)*(1-v)];
   const a=pt(j,.55+.055*(j%2)),b=pt(j+1,.55+.055*((j+1)%2));
   quad(g,j%3?0x7792b4:0x596a95,pt(j,0),pt(j+1,0),b,a);
   faces(g,j%3?white:0xcddfff,[a,b,pt(0,1)],[0,1,2])
  }
  batch(g).range=255
 }
 for(let k of both){
  const g=along(root,14);turret(g,k*11,0,7.4,1.875,k<0?purple:pink);batch(g).range=202
 }
 palace(root,.047,1);palace(root,.968,-1);
}

// Separated shoulders and legs let the same horse canter or soar.
function wings(g,w){
 return both.map(k=>{
  const q=group(g,k*.36,0,0);
  q.scale.setScalar(w);
  for(let i=0;i<6;i++){
   const l=1.52-.133*i;
   gem(q,i%2?white:0xe5e3ff,k*l,.03+i*.16,.24+i*.16,l+.04,.25,.38).rotation.z=k*(.19+.07*i);
  }
  gem(q,white,k*.74,.34,.09,.97,.36,.46).rotation.z=k*.32;
  batch(q).range=108;
  return q
 })
}
function flap(pair,beat){
 pair.forEach((p,i)=>p.rotation.z=both[i]*beat)
}
function steed(root,magic,k,index){
 const g=group(root),body=group(g),coat=magic?white:[0xd6854b,0x633324,0xaf5636][index%3];
 const mane=magic?(k>0?pink:0x6852e4):0x412636;
 gem(body,coat,0,1.5,0,.55,.56,1.23);
 gem(body,coat,0,1.56,.65,.59,.61,.63);
 gem(body,coat,0,1.98,-.91,.42,.98,.44).rotation.x=-.42;
 gem(body,coat,0,2.78,-1.37,.47,.53,.56);
 gem(body,coat,0,2.62,-1.72,.36,.36,.57).rotation.x=-.46;
 gem(body,magic?0xffced6:0xf5c699,0,2.41,-1.99,.39,.31,.35);
 for(let j of both){
  cyl(body,coat,j*.25,3.25,-1.19,.15,.56,.01,7).rotation.z=-j*.34;
  gem(body,ink,j*.2,2.49,-2.27,.051,.06,.04);
  gem(body,ink,j*.393,2.82,-1.61,.092,.15,.112);
  gem(body,white,j*.44,2.866,-1.68,.035);
 }
 if(magic){
  cyl(body,gold,0,3.49,-1.91,.152,1.18,.009,8,.3).rotation.x=-.48;
  rod6(body,gold,[-.37,2.3,-1.22],[.37,2.3,-1.22],.088);
  gem(body,pink,0,2.31,-1.32,.17)
 }
 for(let i=0;i<6;i++){
  let c=magic?rainbow[(i+index*3)%8]:mane;
  gem(body,c,.17*k,3.16-i*.179,-1.24+i*.177,.26,.274,.444).rotation.x=.47;
  gem(body,c,sin(i*1.7)*.091,1.74-i*.149,1.20+.177*i,.195,.215,.405).rotation.x=.51
 }
 batch(body).range=110;
 const legs=[];
 for(let x of both)for(let z of both){
  const leg=group(g,x*.29,1.56,z*.76);
  gem(leg,coat,0,-.326,0,.213,.513,.24);
  rod6(leg,coat,[0,-.72,0],[0,-1.34,-.1],.119);
  cyl(leg,magic?gold:ink,0,-1.39,-.11,.176,.206,.139,8);
  batch(leg).range=110;legs.push(leg)
 }
 const pair=magic?wings(group(g,0,1.83,.04),1):[];
 const shadow=group(g);
 if(!magic){shade(shadow,0,0,0,.77,1.8);batch(shadow).range=82}
 const start=.03+.024*index;
 return (fraction,t,kart,home,cockpit,q)=>{
  const phase=t*(magic?3.15:9.75)+index;
  g.visible=magic?fraction>.493&&fraction<.77:fraction<.21;
  if(!g.visible)return;
  const f=frame(magic?fraction*length+5+sin(phase*.62)*2+index*4:
   length*(start+.39*fraction)+sin(t*.65+index)*7);
  const away=Math.max(0,fly-fraction,fraction-land)*157;
  const x=magic?9.7+sin(phase*.56)*1+away*2:14+1.5*sin(phase*.23);
  g.position.copy(f.at(k*x,magic?1.28+cos(phase*.84)*.76+away:.07-.49+.12*sin(phase*2)));
  if(magic)g.position.y+=.76*(q?.air||0);
  g.rotation.set(f.pitch,f.yaw+k*(magic?.93:.36),0,'YXZ');
  g.scale.setScalar(magic?1.12:1.26);
  flap(pair,.14+.59*sin(phase));
  legs.forEach((leg,i)=>leg.rotation.x=magic?(i%2?.92:-.8)+.13*sin(phase+i):.73*sin(phase+[0,2.1,3.2,5.1][i]));
  shadow.position.y=-.12*sin(phase*2);
 }
}

function figure(root,t,k,kind,colour,index){
 const sea=kind==='siren',angel=kind==='angel',anchor=along(root,t*length,k*(sea?9.92:10.8),sea?3.55:angel?3.6:2.25);
 anchor.rotation.y-=k*.54;
 const g=group(anchor),body=group(g),skin=[0xffc69d,0xae623f,0xeeaa78][index%3];
 const hair=[0xb03555,0x562752,0xffae35][index%3];
 gem(body,hair,0,.84,-.3,.691,.852,.52);
 gem(body,skin,0,.9,0,.573,.611,.529);
 gem(body,hair,0,1.34,-.06,.63,.346,.54);
 for(let e of both){
  gem(body,hair,.504*e,.683,-.02,.21,.65,.31).rotation.z=e*.29;
  gem(body,ink,.22*e,.972,.489,.063,.106,.053);
  gem(body,white,.22*e+.018,1.019,.526,.025);
  gem(body,0xff8992,.304*e,.805,.426,.078,.039,.03);
  rod6(body,rose,[0,.69,.492],[e*.088,.724,.48],.014)
 }
 if(angel)ring(body,sun,0,1.925,0,.49,.058,-1,22).rotation.x=PI/2;
 else{
  cyl(body,gold,0,1.625,0,.33,.18,.423,9);
  for(let i=-1;i<=1;i++)cyl(body,gold,.247*i,1.791,-.19,.124,i?.324:.51,0,6);
  gem(body,blue,0,1.69,.39,.084)
 }
 cyl(body,colour,0,.03,0,.338,.73,.451,10);
 gem(body,gold,0,.22,.432,.103);
 if(!sea){
  cyl(body,colour,0,-.97,0,1.16,1.47,.35,16);
  cyl(body,cream,0,-1.796,0,1.24,.215,1.16,16);
  for(let j=0;j<7;j++)gem(body,white,cos(j*PI/6)*.813,-1.15,.83*sin(j*PI/6),.182,.168,.162)
 }
 batch(body).range=105;
 const arms=both.map(e=>{
  const a=group(g,.39*e,.21,0);
  gem(a,colour,.094*e,0,0,.211);
  rod6(a,skin,[0,0,0],[.638*e,.15,.154],.109);
  gem(a,skin,.67*e,.147,.154,.135);
  batch(a).range=105;return a
 });
 const tail=group(g,0,-.296,0);
 if(sea){
  cyl(tail,0x29ddb8,0,-.73,0,.118,1.58,.397,14);
  for(let j=0;j<5;j++)gem(tail,0x157ebe,0,-.19-.238*j,.35-j*.04,.224-.022*j,.08,.061);
  for(let j of both)gem(tail,aqua,j*.33,-1.77,0,.226,.543,.142).rotation.z=.827*j;
  batch(tail).range=105
 }
 const pair=angel?wings(group(g,0,0,-.421),.695):[];
 return (_,clock)=>{
  const a=clock*2.44+index;
  g.scale.setScalar(1.59);g.position.y=sea?.61*sin(a):angel?.45*cos(a):0;
  arms[1].rotation.z=.94+.43*cos(a*1.76);arms[0].rotation.z=.37*cos(a);
  if(sea){g.rotation.z=k*.228;tail.rotation.z=.69*sin(a)-k*.405}
  flap(pair,-.14+.43*sin(a*1.7))
 }
}
function lagoon(root,r,animate){
 const coral=[0xff5967,0xf98ada,0x9f6fea,0x2afbbb].map(c=>{
  const g=group(null);
  for(let j=-2;j<=2;j++){
   const h=1.86+r()*1.1;
   rod6(g,c,[0,0,0],[j*.62,h*.65,j*.18],.173);
   rod6(g,c,[j*.62,h*.65,j*.18],[j*.62,h,j*.18],.144);
   gem(g,c,j*.62,h,j*.18,.144);
   rod6(g,c,[j*.62,h*.65,j*.18],[j*.62+.356,h-.21,j*.18],.089)
  }
  gem(g,0x72458e,0,.015,0,1.88,.62,1.14);
  return batch(g)
 });
 const school=group(null);
 for(let j=0;j<8;j++){
  const f=group(school,r()*6-3,r()*3,r()*4),c=[0xff7b34,gold,0xff628e][j%3];
  gem(f,c,0,0,0,.58,.34,.222);
  gem(f,white,.04,0,0,.136,.353,.231);
  faces(f,c,[[-.44,0,0],[-.79,.33,0],[-.79,-.33,0]],[0,1,2]);
  for(let k of both)gem(f,ink,.31,.082,k*.161,.053)
 }
 batch(school);
 for(let j=0;j<18;j++){
  const s=(dive+.003+j*.0126)*length,k=both[j%2],f=frame(s);
  const fish=stamp(root,school,f.at(k*11,4),f.yaw+(j%3===0?PI:0),1.24,90);
  animate.push((_,t)=>fish.position.copy(f.at(k*(9+4*sin(t*.77+j)),3+2*cos(t*.95+j*4))));
  const g=along(root,s);
  for(let i=0;i<3;i++){
   const x=k*(11+r()*9),z=r()*13;
   const ray=quad(g,0x9bfff7,[x,-1,z],[x+1,-1,z],[x+7,23,z],[x+1,23,z]);
   ray.alpha=[0,0,.18,.12];
   for(let v=0;v<5;v++)ring(g,0xacffff,x+r(),v*1.5+r(),z,.071+r()*.23,.023,-1,10)
  }
  batch(g).range=112
 }
 for(let s=dive*length;s<surface*length;s+=6.4)for(let k of both){
  const f=frame(s);
  stamp(root,coral[r()*4|0],f.at(k*(11+r()*7),-.62),f.yaw+r()*.75,.57+r()*1.06,116);
  const g=along(root,s,k*26,-3);
  for(let i=0;i<3;i++)cyl(g,i%2?0x2f6199:0x3851a2,r()*5,r()*4-2,r()*12,4+r()*3,9+r()*14,.42+r()*2,6);
  batch(g).range=139
 }
}
function heavens(root,r){
 const cloud=group(null);
 for(let j=0;j<7;j++)gem(cloud,j%3?white:0xffddfa,r()*9-4.5,r()*2,r()*2,3,1.86+r(),3);
 batch(cloud);
 for(let j=0;j<62;j++){
  let f=frame((surface+r()*.295)*length);
  stamp(root,cloud,f.at(both[j%2]*(20+r()*33),r()*23-18),r()*4,1.33+r()*1.34,183)
 }
 for(let s=surface*length;s<dawn*length;s+=9.44){
  const g=along(root,s),night=s>land*length;
  for(let k of both){
   star(g,8.45*k,1.4,0,.49,night?sun:white,4);
   for(let i=0;i<(night?16:3);i++)
    star(g,k*(9.4+r()*43),r()*34-5,r()*14,.132+r()*.61,[sun,white,0xffacf4][i%3],i%4?4:5);
   if(night){
    const x=k*12,h=r()*6+2;
    cyl(g,0x5547af,x,h*.5-5,0,.84,h+10,.92,6);
    cyl(g,0xff88d6,x,h+1.5,0,.92,3,0,6,-1)
   }
  }
  batch(g).range=171
 }
 const moon=along(root,.844*length,-20,13);
 // Crescent silhouette with a tapering inner rim.
 const point=(j,outer)=>{
  const a=PI*(j/20-.5);
  return [-(outer?8:4.5)*cos(a),8*sin(a),0]
 };
 for(let i=0;i<20;i++)quad(moon,sun,point(i,true),point(i,false),point(i+1,false),point(i+1,true));
 star(moon,.5,0,0,2.44,white);batch(moon).range=190
}
function cartEffects(root){
 const helmet=group(root),jet=group(root),foam=[];
 const globe=ball(helmet,0x77f9ff,0,1.8,0,1.39,1.44,1.39,-1,24);
 const normals=globe.geo.attributes.normal;
 globe.alpha=Array.from({length:normals.count},(_,i)=>.031+.33*(1-Math.abs(normals.getZ(i)))**4);
 ring(helmet,aqua,0,1.8,0,1.395,.023,-1);
 for(let j=0;j<4;j++)gem(helmet,white,-.74+j*.11,2.66+j*.07,.82,.065,.08,.045);
 batch(helmet);
 const puff=group(null);
 ring(puff,0xb4fcff,0,0,0,.12,.017,-1,12);gem(puff,white,.05,.058,0,.027);
 batch(puff);
 for(let i=0;i<24;i++)foam.push(stamp(root,puff,V(),0,1,16));
 for(let k of both)for(let i=0;i<8;i++){
  const p=(j,z)=>[k*(.36+z*.15)+(j-4)*(.04+.016*z),.40+.018*z*z,z+1.28];
  for(let z=0;z<4;z++)quad(jet,rainbow[i],p(i,z),p(i+1,z),p(i+1,z+1),p(i,z+1));
  if(i%2===0)star(jet,...p(i,1.11+i*.34),.09,white,4)
 }
 batch(jet);
 return (t,clock,kart,home,cockpit,q)=>{
  const wet=t>=dive&&t<surface&&!home,air=t>=fly&&t<land&&!home;
  const car=kart.root;
  helmet.visible=wet&&!cockpit;jet.visible=air;
  if(wet){helmet.position.copy(car.position);helmet.quaternion.copy(car.quaternion)}
  if(air){
   jet.position.copy(car.position);jet.position.y+=q?.air||0;
   jet.quaternion.copy(car.quaternion);
   if(kart.lean?.parent)jet.quaternion.multiply(kart.lean.parent.quaternion);
   jet.scale.z=1+.056*sin(clock*17)
  }
  foam.forEach((p,i)=>{
   p.visible=wet;if(!wet)return;
   const a=(clock*1.26+i/24)%1;
   p.position.set(both[i%2]*(.43+a*.92)+.18*sin(clock*3+i),.46+a*a*1.59,1.48+3.6*a);
   p.position.applyQuaternion(car.quaternion).add(car.position);
   p.quaternion.copy(car.quaternion);p.scale.setScalar((.45+sin(i*9)**2)*sin(a*PI))
  })
 }
}
export function pollyWorld(root){
 const r=seeded(7187),animate=[];
 ribbon(root);meadow(root,r);lagoon(root,r,animate);heavens(root,r);
 for(let i=0;i<4;i++)animate.push(steed(root,false,both[i%2],i));
 for(let i=0;i<2;i++)animate.push(steed(root,true,both[i],i));
 for(let [t,k,c,i] of [[.018,-1,pink,0],[.125,1,lilac,1],[.957,-1,pink,2]])
  animate.push(figure(root,t,k,'princess',c,i));
 for(let [i,t] of [.24,.28,.32,.365,.405,.438].entries())animate.push(figure(root,t,both[i%2],'siren',i%2?purple:pink,i));
 for(let [i,t] of [.728,.788,.824,.89].entries())animate.push(figure(root,t,both[i%2],'angel',white,i));
 animate.push(cartEffects(root));
 return {update(s,time,kart,home,cockpit,q){
  for(let tick of animate)tick(s/length,time,kart,home,cockpit,q)
 }}
}
