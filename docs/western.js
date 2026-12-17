// West coast vignettes, in metres from Perth. Horizontal landmarks stay
// level against the horizon even when the road is banked beside them.
import {group,box,ball,rod,cyl,quad,batch,shade,PI,TAU,V} from './render.js';
import {indianOceanStops} from './seaside.js';
import {frame} from './track.js';
import {seeded,stamp} from './ribbons.js';
import {sign} from './coastsign.js';
const {sin,cos,abs}=Math, sides=[-1,1];
const white=0xfffaed,iron=0x38505b,steel=0xc2d1cf,ochre=0xffb82d,red=0xc83e32,
 timber=0x81533e,ink=0x192f3b,teal=0x047678,glass=0x27708d,stone=0xe1bd83;
const beam=(g,c,a,b,w=.1)=>rod(g,c,a,b,w,.09,6);
const oval=(g,c,x,y,z,u,v,w)=>ball(g,c,x,y,z,u,v,w,.05,8);
function site(root,s,x,y=0,yaw=0){
 const f=frame(s),p=f.at(x),g=group(root,p.x,f.at(Math.sign(x)*8).y+y,p.z);
 g.rotation.y=f.yaw+yaw;
 return g
}
function label(g,title,x,y,z,w,h,c,angle=0){
 const t=sign(g,title,w,h,c,white);
 t.position.set(x,y,z);t.rotation.y=angle;t.range=185
}
function plaque(g,title,x,y,w,h,c){
 box(g,c,x,y,0,w+.14,h+.15,.27);
 for(const k of sides)box(g,iron,x+k*w*.32,(y-2)/2,0,.18,y+2,.17);
 batch(g).range=245;
 for(const k of sides)label(g,title,x,y,.16*k,w,h,c,k<0?PI:0)
}

function waterfront(root){
 // Elizabeth Quay. Curved suspended walkway and the two inclined hoops.
 const quay=site(root,103,-40,-.06,.15);
 const deck=(t,k)=>[t*42-15,1.22+1.61*sin(PI*t),k*1.76-1.45*cos(t*PI)];
 for(let i=0;i<24;i++){
  const a=i/24,b=(i+1)/24;
  quad(quay,0xd69a69,deck(a,-1),deck(a,1),deck(b,1),deck(b,-1));
  for(const k of sides){
   const [x,y,z]=deck(a,k),[u,v,w]=deck(b,k);
   beam(quay,white,[x,y,z],[u,v,w],.31);
   beam(quay,iron,[x,y+1,z],[u,v+1,w],.083);
   beam(quay,white,[x,y,z],[x,y+1,z],.067)
  }
 }
 for(let i=0;i<2;i++){
  const arc=t=>{
   const h=sin(t*PI);
   return [-15+42*(.44*i+.56*t),1+13.7*h,(i?1:-1)*(2.05+5*h)+2*t-1]
  };
  for(let j=0;j<14;j++){
   const t=j/14;
   beam(quay,0xe8edf2,arc(t),arc(t+1/14),.59);
   if(j>0&&j%2)beam(quay,steel,arc(t),deck(.44*i+.56*t,i?1:-1),.061)
  }
  box(quay,iron,-15+42*i,-2.6,0,3.42,8.12,8.36)
 }
 box(quay,steel,-15,-4,0,4,11,10);
 batch(quay).range=320;
 // Perth's bell tower. Two curved copper sails wrap the green glass spire.
 const g=site(root,201,20);
 cyl(g,stone,0,-1.75,0,8,5,7.5,10);
 cyl(g,0x47999a,0,10,0,4.91,20,3.65,10,.29);
 cyl(g,0x76d0cf,0,29,0,3.62,18,.085,10,.4);
 for(let i=0;i<10;i++){
  const a=i*TAU/10,pt=(r,y)=>[cos(a)*r,y,sin(a)*r];
  beam(g,iron,pt(4.92,0),pt(3.77,20),.14);
  beam(g,white,pt(3.77,20),pt(0,38),.091)
 }
 for(const k of sides){
  const skin=(u,t)=>[k*(6.7-2.68*t-2.51*u*u),1+(1-abs(u)**1.5)*(22.5+3*k)*t,6.1*u*(1-.38*t)];
  for(let j=0;j<12;j++){
   const u=j/6-1,v=u+1/6;
   quad(g,j%2?0xaa7953:0xc69168,skin(u,0),skin(v,0),skin(v,1),skin(u,1)).gloss=.14;
   beam(g,0x975132,skin(u,0),skin(u,1),.07)
  }
 }
 for(let y=2;y<20;y+=3)cyl(g,steel,0,y,0,5.21-y*.062,.23,undefined,12);
 batch(g).range=382;
 const board=site(root,187,15);
 plaque(board,'SWAN BELLS',0,3.75,9.34,1.85,teal);
 // A screen of glass with mullions, lit floors and stepped roof crowns.
 for(let i=0;i<9;i++){
  const h=[32,47,63,41,73,39,57,31,23][i],w=12+i%3*1.85;
  const b=site(root,36+19*i,26+[17,0,17][i%3]);
  const colour=[0x4e8cb3,0x42727c,0x5880a0,0x48648b][i%4];
  box(b,colour,0,h/2-6,0,w,h+12,14,0,.4);
  for(let y=2;y<h;y+=2.32){
   box(b,i%2?steel:iron,0,y,0,w+.26,.23,14.27);
   if(y%7<2.1)box(b,0xdbede8,-w*.5-.1,y-.91,2.5*cos(y),.12,.84,6,0,.37)
  }
  for(let k=-3;k<=3;k++){
   box(b,i%3?white:iron,-w/2-.2,h*.5,2.3*k,.28,h,.21);
   for(const d of sides)box(b,steel,k*w/6,h*.5,7.14*d,.15,h,.22)
  }
  box(b,steel,0,h+1,0,w*.72,2,10);
  if(i===2||i===4){
   box(b,glass,0,h+3,0,w*.46,4,7);
   cyl(b,steel,0,h+9,0,.17,13,.08,6)
  }
  batch(b).range=430
 }
}

// Freo's container wharf and a much larger ore carrier at Port Hedland.
function harbour(root,s,bulk){
 const g=site(root,s,bulk?-28:-22);
 box(g,0xb6afa0,0,-3.4,0,17,7.4,84);
 box(g,0xa78561,-8.4,-1.1,0,.6,3.6,84);
 for(let i=-40;i<=40;i+=5){
  cyl(g,iron,-8.8,-1.75,i,.66,5.51,.66,8);
  cyl(g,ochre,-8.8,.88,i,.76,.26,.76,8)
 }
 for(const k of sides){
  const z=k*18,c=bulk?0xecd99f:0xed6636;
  for(const a of sides)for(const j of sides){
   beam(g,c,[-1+a*5,0,z+j*4],[-1+a*3,14,z+j*3],.68);
   box(g,ink,-1+a*5,.8,z+j*4,2.3,1.6,4)
  }
  box(g,c,-2,14,z,14,1.9,8.56);
  box(g,white,-7,15,z+3,4,3.2,4);
  box(g,glass,-7,15,z+3,4.13,1.53,4.13);
  for(const j of sides){
   const u=z+j*2.36;
   box(g,c,-14.5,16.74,u,41,1.39,.91);
   beam(g,c,[-4,17,u],[-4,29,u],.55);
   for(const x of [-34,-23,5])beam(g,iron,[-4,29,u],[x,17,u]);
   beam(g,ink,[-18,16,u],[-18,10,u])
  }
  box(g,iron,-18,10,z,5.5,.58,6.2)
 }
 const ship=group(g,-21,-3.5,0);
 const profile=[[-9,34],[9,34],[9,-30],[6,-39],[0,-43],[-6,-39],[-9,-30]];
 for(let i=0;i<profile.length;i++){
  const p=(j,y)=>{const [x,z]=profile[j%profile.length];return [x*(y<1?.8:1),y,z]};
  quad(ship,red,p(i,-2),p(i+1,-2),p(i+1,1),p(i,1));
  quad(ship,bulk?ink:teal,p(i,1),p(i+1,1),p(i+1,5.5),p(i,5.5));
  quad(ship,iron,p(i,5.5),p(i+1,5.5),[0,5.5,0],[0,5.5,0]);
  beam(ship,white,p(i,5.5),p(i+1,5.5),.14)
 }
 box(ship,white,0,10,25,11,9,11);
 for(let i=0;i<3;i++){
  box(ship,glass,0,8.4+i*2.6,25,11.2,.75,11.2);
  box(ship,steel,0,9+i*2.6,25,11.5,.3,11.5)
 }
 cyl(ship,red,1.62,16,25,1.7,6,1.62,9);
 cyl(ship,ink,1.62,18.42,25,1.73,1.5,1.66,9);
 for(let j=-2;j<=2;j++){
  if(bulk){
   box(ship,0xa9714f,0,5.92,10*j-6,14,1,8.7);
   for(let i=0;i<7;i++)box(ship,0x703726,0,6.41,10*j+i-9,14,.2,.19)
  }else for(let k=-2;k<=2;k++)for(let d=0;d<2;d++)
   box(ship,[0xe89f33,0x198e9a,0xc34031,0x455c82][(k+4+j+d)%4],k*2.96,6.9+2.85*d,10*j-6,2.87,2.8,9.78)
 }
 batch(g).range=410
}
function lamp(root,s,x,k,ticks){
 const g=site(root,s,x);
 g.scale.setScalar(k);
 cyl(g,stone,0,-.88,0,7.66,3.14,6.33,14);
 cyl(g,white,0,10,0,3.13,20,1.86,20);
 for(let i=0;i<5;i++){
  box(g,iron,-2.95+.207*i,3.13+i*3.26,0,.47,1.27,.61);
  cyl(g,0xe5e5d7,0,2.12+3.26*i,0,3.1-.2*i,.22,undefined,16)
 }
 cyl(g,white,0,20,0,1.91,1.28,2.69);
 cyl(g,ink,0,20.78,0,2.98,.43);
 cyl(g,0xffe398,0,22.36,0,1.87,2.91,1.87,12,-1);
 for(let i=0;i<16;i++){
  const pt=(j,y,r=2.75)=>[cos(j*PI/8)*r,y,sin(j*PI/8)*r];
  beam(g,ink,pt(i,20.91),pt(i,22.43),.065);
  beam(g,ink,pt(i,22.43),pt(i+1,22.43),.069);
  if(i%2===0)beam(g,red,pt(i,20.9,1.9),pt(i,23.95,1.9),.11)
 }
 cyl(g,red,0,24,0,2.15,.54);
 cyl(g,red,0,24.93,0,2.14,1.44,.38);
 cyl(g,ink,0,26,0,.1,1.65);
 box(g,white,4.43,1.1,0,6.23,4.3,6.8);
 for(const a of sides)box(g,red,4.43,3.77,1.85*a,6.88,.28,4.1).rotation.x=.38*a;
 batch(g).range=460;
 const flash=group(g,0,22.43,0);
 oval(flash,white,0,0,1.89,.86,1,.31).gloss=-1;
 batch(flash).range=460;ticks.push(t=>flash.rotation.y=t*2.2)
}
function ferry(root,s,ticks){
 const f=site(root,s,-38);
 for(const k of sides){
  oval(f,teal,2.38*k,0,0,1.26,1.42,9.73);

  for(let j=-2;j<=2;j++)box(f,ink,k*3.17,2.74,2.54*j,.24,1.75,2.25)
 }
 box(f,white,0,1.27,0,7.43,.89,15.73);
 box(f,white,0,2.75,0,6.38,2.78,14.73);
 box(f,ochre,0,4.26,0,7.31,.51,15.11);
 box(f,white,0,5.4,3.21,5.15,2.12,5.34);
 box(f,glass,0,5.54,3.21,5.22,1.12,5.44);
 cyl(f,steel,0,7.4,2.8,.125,3.2);
 batch(f).range=265;
 ticks.push(t=>{f.position.y=-3.5+.18*sin(1.68*t+s);f.rotation.z=.037*sin(2*t)})
}
function busselton(root,ticks){
 const g=site(root,1554,-14);
 box(g,timber,-60,.34,0,123,.58,6);
 for(const side of sides){
  box(g,white,-60,1.85,side*2.89,123,.114,.12);
  box(g,iron,-60,.61,side*.87,123,.14,.17);
  for(let i=0;i<=120;i+=4){
   const p=side*2.82;
   cyl(g,timber,-i,-2.15,p,.235,8,.24,6);
   box(g,white,-i,1.33,p,.45,1.39,.45);
   if(i)beam(g,timber,[-i,.12,p],[4-i,-3.5,p],.17)
  }
 }
 for(let i=0;i<4;i++){
  const x=-2.66-4.65*i;
  box(g,0x258bd5,x,2.56,0,4.61,4,8.87);
  for(const k of sides){
   quad(g,0x258bd5,[x-2.32,4.4,4.46*k],[x+2.32,4.4,4.46*k],[x,6.05,4.46*k],[x,6.05,4.46*k]);
   box(g,white,x+1.19*k,5.26,0,3.03,.23,9.4).rotation.z=-k*.57;
   box(g,white,x,2.72,k*4.49,2.81,2.25,.18);
   box(g,glass,x,2.72,k*4.58,2.42,1.92,.1);
   box(g,white,x,2.72,k*4.65,.13,2.08,.1)
  }
 }
 cyl(g,0x3c85ae,-120,1.6,0,5.79,2.73);cyl(g,white,-120,3.21,0,6,.8,1);
 batch(g).range=375;
 for(const k of sides)label(g,'BUSSELTON JETTY',-9.48,1.53,4.84*k,15.5,1.58,teal,k<0?PI:0);
 const train=group(g,-72);
 for(let i=0;i<4;i++){
  const x=i*6;
  box(train,red,x,1.71,0,5.85,1.31,2.69);
  box(train,white,x,3.95,0,6.04,.38,2.91);
  for(const k of [-1,0,1])box(train,red,x+k*2.72,3,0,.24,1.68,2.48);
  for(const k of sides)beam(train,ink,[x+k*1.91,.95,-1.16],[x+k*1.91,.95,1.16],.36)
 }
 batch(train).range=305;
 ticks.push(t=>train.position.x=-72+29*sin(t*.29))
}

function vineyard(root,r){
 // Trellised vines, stone gate posts, a corrugated green roof and oak barrels.
 const vine=group(null);
 for(let j=-1;j<2;j++){
  cyl(vine,timber,0,.22,j*3,.11,4.08,undefined,5);
  for(const y of [1.22,1.96])box(vine,iron,0,y,j*3,.044,.05,3);
  oval(vine,j?0x75903e:0x5c802b,.24*r(),1.38+r()*.32,j*3,1,.87,1.87).gloss=0;
  for(const k of sides)oval(vine,0x493447,k*.73,1.21,j*3+.38,.18,.34,.22)
 }
 batch(vine);
 for(const side of sides)for(let j=0;j<5;j++){
  const d=12+4.16*j;
  for(let s=1714;s<1908;s+=9){
   if(side>0&&abs(s-1814)<22)continue;
   const f=frame(s),p=f.at(d*side);p.y=f.at(side*8).y;
   stamp(root,vine,p,f.yaw,1,164)
  }
 }
 const g=site(root,1814,23);
 box(g,stone,0,1.57,0,16,7.43,24);
 for(const k of sides){
  box(g,0x365948,k*4.62,6.84,0,10.37,.48,26).rotation.z=-k*.374;
  for(let n=-12;n<=12;n++)box(g,0x689b7f,k*4.62,7.1,n,10.26,.067,.11).rotation.z=-k*.374;
  for(let j=-3;j<=3;j++)box(g,glass,k*8.04,2.46,j*3,.23,2.66,2.09);
  box(g,0x5a3c32,0,1.98,k*12,5.84,4.36,.34);
  for(const i of sides)beam(g,0xbc9068,[i*2.85,0,12.25*k],[-i*2.85,4,12.25*k],.093);
  for(let i=0;i<3;i++){
   const z=k*(6+i*1.95);
   cyl(g,0xb67e41,-10,1.05,z,.92,2.14,.9,12);
   for(const h of [.28,1.1,1.83])cyl(g,iron,-10,h,z,.96,.14,undefined,12)
  }

  box(g,timber,-12.35,1.71,k*10,.4,5,.4)
 }
 box(g,timber,-10.32,4.14,0,5.23,.27,24).rotation.z=.17;
 for(let j=-2;j<=2;j++)box(g,timber,-12.35,1.71,j*3,.3,5,.3);
 batch(g).range=295;
 for(const k of sides)label(g,'CELLAR DOOR',-2.24,4.4,12.46*k,10.8,2.21,0x7b3750,k<0?PI:0);
 label(g,'MARGARET RIVER',-12.95,3.2,0,13.78,1.72,0x7b3750,-PI/2)
}

// Nambung. Vary the calcrete cap, the windward slope and the flutes
// independently so even neighbouring pillars have distinct silhouettes.
function pinnacles(root,r){
 const models=Array.from({length:9},(_,i)=>{
  const g=group(null),h=1.9+.41*i,lean=r()-.56;
  const n=9,base=Array.from({length:n},()=>.79+r()*.41);
  const rows=[[-.57,1.28],[.18,.89],[.41,.7],[.58,.6],[.66,.5],[.74,.63],[.88,.52],[.99,.17]];
  const slices=rows.map(([y,w])=>base.map((d,j)=>{
   const a=j*TAU/n,t=(i%2?.26:.07)*cos(a),rad=w*d*(.86+.31*r());
   return [rad*cos(a)+y*lean,h*(y+.043*r()+t*y*y),rad*sin(a)]
  }));
  const layers=[0xcf984f,0xe6b766,0xeaca86,0xcc9553,0xeabc7b,0xffdf94,0xffe1a6];
  for(let j=0;j<n;j++){
   const k=(j+1)%n;
   for(let z=1;z<rows.length;z++){
    const a=slices[z-1],b=slices[z];
    quad(g,layers[z-1],a[j],b[j],b[k],a[k]).gloss=0
   }
   const top=slices.at(-1),p=[lean,h*1.09,0];
   quad(g,0xecc990,top[j],p,top[k],top[j]).gloss=0
  }
  return batch(g)
 });
 for(const k of sides)for(let s=2640;s<2910;s+=2.3+r()*2.41){
  const f=frame(s),d=11.29+26*r()**2,p=f.at(k*d);
  p.y=f.at(k*8).y-.17;
  stamp(root,models[Math.floor(r()*models.length)],p,r()*TAU,.72+r()*(d>17?1.46:.78),265)
 }
}
function lagoon(root,r){
 // Fractured salt crust and shallow pink pools on the ocean side of the road.
 const pan=group(root);
 function edges(s){
  const f=frame(s),p=f.at(-10);
  const offsets=[0,2,4,8,13,23,43,70,92,95,100];
  return offsets.map((d,j)=>[p.x-d*(.31+.69*sin((s-3830)/160*PI))-.3-r(),
     j===0?p.y-.24:j===1?-1.38:j===9?-1.9:-2.44-.018*j,p.z])
 }
 let a=edges(3830);
 for(let s=3834;s<=3990;s+=4){
  const b=edges(s);
  const colours=[0xe8be8b,0xfdf9df,0xfacabe,0xffa3b5,0xef7397,0xe9668c,0xef7598,0xf688a0,0xffe0ce,0xeaeaaf];
  for(let j=0;j<colours.length;j++)quad(pan,colours[j],a[j],b[j],b[j+1],a[j+1]);
  for(let i=0;i<9;i++){
   const x=a[3][0]-r()*(a[3][0]-a[8][0]),z=a[3][2]-r()*3;
   quad(pan,i%3?0xffb5c8:0xffdec3,[x,-2.48,z],[x+.57,-2.48,z-.26],[x+4,-2.48,z],[x+2,-2.48,z])
  }
  a=b
 }
 batch(pan).range=415
}
function windowRock(root){
 // The uneven arch of Kalbarri's Nature's Window is open through to the
 // gorge. The weathered underside and outer shell use separate warm strata.
 const g=site(root,4160,22,0,-.51);
 const outline=[[-10,-4],[-11,3],[-9,6],[-10,8],[-8,9],[-7,11],[-4,11.6],
  [4,11],[10,10],[9,7],[8,6],[10,4],[10,-4],[4,-4],[-3,-4]];
 const hollow=[[-4,2],[-5,2.93],[-4.7,4],[-3.9,5.72],[-3.2,6.52],[-1.5,6.99],[-.4,7.9],
  [1.1,7.26],[3,7.02],[3.51,6.63],[4,5],[4.22,3],[3.19,2.16],[.4,1.79],[-3,1.95]];
 const colour=[0x9d3923,0xe68544,0xba4c29,0xc96431,0xf49c5c];
 const edge=(i,f,k=1)=>{
  const [x,y]=outline[i], [u,v]=hollow[i];
  return [x*f+u*(1-f),y*f+v*(1-f),k*(1.76+.33*sin(i*.916)+sin(f*PI))]
 };
 for(let i=0;i<outline.length;i++){
  const j=(i+1)%outline.length;
  for(const k of sides)for(let d=0;d<6;d++){
   const a=d/6,b=(d+1)/6;
   quad(g,colour[(i+d)%5],edge(i,a,k),edge(j,a,k),edge(j,b,k),edge(i,b,k)).gloss=.01
  }
  for(const u of [0,1])quad(g,u?0xbf5c3c:0x6e3020,edge(i,u),edge(j,u),edge(j,u,-1),edge(i,u,-1)).gloss=0
 }
 for(let i=0;i<12;i++){
  const x=2+sin(i*4),y=9.73+i*.23;
  box(g,colour[i%5],x,y,0,15-i*.61,.34,4.96+i%3*.39).rotation.z=-.055
 }
 batch(g).range=335
}
function shells(root,r){
 const bed=group(null);
 for(let i=0;i<15;i++){
  const x=r()*3.52,z=r()*1.6,c=i%3?0xfff8e8:0xe7b998;
  const point=t=>[x+.17*cos(t),.08+.06*sin(t),z+.2*sin(t)];
  for(let j=0;j<6;j++){
   const a=j*PI/6;
   quad(bed,j%2?c:0xf1d7b1,[x,.01,z],point(a),point(a+PI/6),[x,.01,z])
  }
 }
 batch(bed);
 for(let s=4503;s<4879;s+=1.83+r()*1.37){
  const f=frame(s);
  const shell=stamp(root,bed,f.at(3.84+r()*3,.017),f.yaw,.73+r()*.49,92);
  shell.rotation.set(f.pitch,f.yaw,f.bank,'YXZ')
 }
}
function reef(root,r){
 // Reef outcrops rising through the tidal flat. Fan, plate and branching
 // corals use three reusable shapes under the white breakers.
 const pieces=Array.from({length:3},(_,i)=>{
  const g=group(null);
  oval(g,0x106079,0,-1.64,0,3.21,2.12,3.14);
  for(let j=0;j<9;j++){
   const a=2.4*j,x=1.62*cos(a),z=1.62*sin(a),y=r()+.21;
   if(!i){
    cyl(g,0xc93c63,x,y*.4,z,1.17,.41,1.23,9);
    cyl(g,0xfa9168,x,y*.4+.23,z,1.32,.09,1.26,9)
   }else if(i===1){
    beam(g,0xf88458,[x,-.1,z],[x,y,z],.17);
    for(const k of sides)beam(g,0xffb848,[x,.29*y,z],[x+k*.35,y+.23,z+.28],.14)
   }else oval(g,0xb479c7,x,y-.31,z,.74,1,.76)
  }
  return batch(g)
 });
 for(const [a,b] of [[5405,5495],[5600,5680]]){
  for(let s=a;s<b;s+=4.42+r()*2.41){
   const p=frame(s).at(-20-r()*5);p.y=-2.8;
   stamp(root,pieces[Math.floor(r()*3)],p,r()*TAU,1.7+r()*.59,235)
  }
 }
}

function houses(root){
 // The blue Crawley Edge boatshed, raised on piles above the river.
 const shed=site(root,187,-28,.04,.97);
 box(shed,timber,0,-.14,8.18,2.6,.38,10);
 for(const k of sides){
  for(let i=-1;i<6;i++)cyl(shed,timber,k*1.27,-2.34,2*i+2,.131,5.63,.131,6);
  box(shed,white,1.27*k,.59,7.74,.13,.17,10.46);
  box(shed,white,k*1.91,5.51,0,4.56,.24,10).rotation.z=-k*.42
 }
 box(shed,0x247ccc,0,1.91,0,7.36,5.82,9.5);
 for(const k of sides){
  box(shed,white,0,2.21,4.85*k,3.95,4.46,.18);
  box(shed,white,k*3.65,2.72,0,.18,2.12,3.55);
  box(shed,glass,k*3.75,2.72,0,.07,1.86,3.25);
  box(shed,white,k*3.81,2.72,0,.06,1.9,.15)
 }
 for(let i=-4;i<=4;i++)box(shed,0xd3ddda,i*.41,2.21,4.99,.084,4.46,.13);
 for(const k of sides)quad(shed,0x247ccc,[-3.61,4.74,k*4.75],[3.61,4.74,k*4.75],[0,6.23,k*4.75],[0,6.23,k*4.75]);
 batch(shed).range=252;
 const fort=site(root,433,23);
 cyl(fort,stone,0,-1.7,0,13.43,8.34,11.7,12);
 cyl(fort,0xe8cf99,0,5.31,0,9.05,6.09,9,12);
 cyl(fort,0xddbd84,0,8.29,0,9.43,.57,9.32,12);
 for(let i=0;i<12;i++){
  const arch=group(fort);arch.rotation.y=TAU*(i+.5)/12;
  box(arch,0x6f5941,0,5.71,8.73,.66,1.38,.22);
  for(let k=0;k<6;k++)box(arch,0xc6a26d,0,2.85+.85*k,8.76,4.66,.057,.058)
 }
 for(let i=0;i<7;i++)box(fort,0xd8b990,-9.19-.55*i,1.92-.32*i,0,1.01,.88,3.8);
 box(fort,timber,-8.45,4.22,0,1.38,4.08,2.52);
 batch(fort).range=265;
 const towns=[
  [364,['FISH MARKET','PORT STORE','WEST END'],[0xd89f76,0xc47834,0xba745e]],
  [881,['BAKERY','ISLAND STORE','SALT LAKES'],[0xd9b863,0xd9a842,0xe4c276]],
  [1328,['CANAL QUAY','FISH AND CHIPS','SURF SHOP'],[0x438f9f,0xe19273,0xffbc52]],
  [7860,['PEARL SHED','SUN PICTURES','CHINATOWN','OLD JETTY'],[0x70afa7,0xb6c1bd,0xc27139,0x8e6e49]]
 ];
 for(const [s,labels,colours] of towns)for(let j=0;j<labels.length;j++){
  const g=site(root,s+j*19,20.24);
  const c=colours[j],trim=s===7860?0xaf3827:teal;
  box(g,c,0,1.86,0,10.42,7.6,15.43);
  for(const k of sides){
   box(g,white,k*2.81,6.62,0,6.22,.28,16.23).rotation.z=-k*.33;
   quad(g,c,[-5.19,5.61,k*7.7],[5.19,5.61,k*7.7],[0,7.55,k*7.7],[0,7.55,k*7.7]);
   for(let i=-2;i<=2;i++)box(g,trim,i*1.72,2.41,k*7.77,.17,4.77,.14);
   box(g,glass,0,2.65,k*7.75,5.17,2.1,.09)
  }
  for(let i=-2;i<=2;i++){
   box(g,white,-5.22,2.11,i*3, .16,3.46,2.52);
   box(g,glass,-5.32,2.1,i*3,.23,3.11,2.15);
   box(g,white,-5.45,2.1,i*3,.15,3.23,.16);
   box(g,trim,-8.17,.88,i*3,.22,5,.19);
   if(s===7860){
    oval(g,0xe54828,-7.63,2.98,i*3+1,.42,.67,.42);
    cyl(g,ochre,-7.63,2.32,i*3+1,.22,.22,undefined,6)
   }
  }
  box(g,trim,-6.69,3.93,0,3.84,.23,16.04).rotation.z=.24;
  box(g,white,-8.48,3.43,0,.29,.34,16.17);
  box(g,0xd59e71,-6.73,-.96,0,4.06,2.14,16.07);
  batch(g).range=253;
  label(g,labels[j],-7.79,4.32,0,12.37,1.63,trim,-PI/2);
  for(const k of sides)label(g,labels[j],.04,4.73,k*7.96,9.17,1.46,trim,k<0?PI:0)
 }
}

function dish(root){
 // The OTC dish at Carnarvon. Concave reflector, radial truss and feed.
 const g=site(root,5165,30);
 cyl(g,0xb3b4ab,0,3,0,6.98,16,5.63,10);
 cyl(g,white,0,11,0,7.26,1,7.26,12);
 for(let j=0;j<8;j++){const a=j*PI/4;box(g,ink,6.1*cos(a),8,6.1*sin(a),1.24,1.44,1.24)}
 for(const k of sides)box(g,iron,k*3.62,13,0,1.46,4.36,4.74);
 const bowl=group(g,0,15.54,0);
 bowl.rotation.set(.82,-.73,0,'YXZ');
 const p=(j,d,y=0)=>[d*cos(TAU*j/30),d*d*.036+y,d*sin(TAU*j/30)];
 for(let j=0;j<30;j++){
  for(let i=0;i<4;i++){
   const a=3*i,b=a+3;
   quad(bowl,j%2?white:0xd7dfdf,p(j,a),p(j,b),p(j+1,b),p(j+1,a)).gloss=.32;
   beam(bowl,steel,p(j,a,-.18),p(j,b,-.18),.14)
  }
  beam(bowl,white,p(j,12),p(j+1,12),.22);
  if(j%5===0){
   beam(bowl,iron,p(j,9),[0,10,0],.101);
   beam(bowl,iron,p(j,10),[0,-1.2,0],.25)
  }
 }
 cyl(bowl,white,0,10.21,0,1.11,1.65,.92,10);
 batch(g).range=449;
 const kiosk=site(root,5132,18);
 plaque(kiosk,'SPACE MUSEUM',0,3.48,11.74,2.05,0x14518e)
}

function mine(root,r,ticks){
 // Haul truck loading area. Overscale wheels, black tread, protective canopy.
 const truck=site(root,6197,18,0,-.2);
 box(truck,0x995535,0,-1.43,0,11.8,2.86,17.91);
 shade(truck,0,.015,0,5.85,8.42,.47);
 for(let k of sides)for(const z of [-3.6,3.62]){
  beam(truck,0x2a2222,[k*2.56,2.44,z],[k*4,2.44,z],2.31);
  beam(truck,ochre,[k*4,2.44,z],[k*4.1,2.44,z],1.3);
  beam(truck,iron,[k*4.1,2.44,z],[k*4.33,2.44,z],.63);
  for(let i=0;i<14;i++){
   const a=i*TAU/14;
   box(truck,0x393335,k*3.34,2.44+2.26*cos(a),z+2.26*sin(a),1.58,.36,.64).rotation.x=a
  }
 }
 box(truck,ochre,0,3.62,0,5.8,2.18,12.31);
 box(truck,ochre,0,5.62,4.55,7.37,1.92,4.48);
 box(truck,ink,0,4.51,6.82,4.59,2.72,.19);
 for(let j=0;j<7;j++)box(truck,steel,0,3.41+j*.36,6.94,4.47,.063,.08);
 box(truck,glass,-1.28,7.5,4.37,3.44,2.34,3.03);
 box(truck,ochre,-1.28,8.86,4.37,3.71,.47,3.21);
 for(const k of sides){
  box(truck,white,2.98*k,5.42,6.8,.93,.57,.15);
  box(truck,0xe38c13,k*3.83,6.64,-2.94,.86,3.41,11.63).rotation.z=-k*.17;
  for(let i=0;i<5;i++)box(truck,ochre,k*4.16,6.72,1-i*2.1,.38,3.75,.36).rotation.z=-k*.17;
  for(let i=0;i<6;i++)box(truck,iron,k*3.06,1.09+i*.51,6.34,1.15,.115,.15)
 }
 box(truck,ochre,0,5.01,-2.83,7.64,.52,11.44);
 box(truck,ochre,0,7.61,2,8.26,5.56,.47).rotation.x=.19;
 for(let i=0;i<14;i++)oval(truck,i%2?0x743630:0x93432d,cos(i*2)*1.85,7.49+r(),.47-r()*6,1.8,1.6,2.1);
 batch(truck).range=312;
 const truss=site(root,6111,-43);
 for(let i=-4;i<=4;i++){
  const z=i*10,h=10+1.37*i;
  box(truss,iron,0,h,z,3.81,.85,10.51).rotation.x=-.137;
  for(const k of sides){
   beam(truss,ochre,[k*1.56,-6,z],[k*1.56,h+1.34,z],.26);
   beam(truss,ochre,[k*1.56,h,z],[-k*1.56,0,z],.14);
   beam(truss,white,[k*1.56,h+1.19,z-5],[k*1.56,h+2.56,z+5],.073)
  }
 }
 box(truss,0xab4e36,0,12,39,9.56,9,8.74);
 box(truss,ochre,0,16.41,39,9.67,.36,8.87);
 for(let i=0;i<5;i++)cyl(truss,i%2?0x803729:0x98422d,-2+3*sin(i*1.3),1.34,i*15-35,8+r()*5,9,1.8,9);
 batch(truss).range=374;

 // Loaded ore wagons run alongside the coast approaching Port Hedland.
 const wagon=group(null);
 box(wagon,iron,0,1.01,0,3.24,.54,12.41);
 box(wagon,0x963928,0,2.65,0,3.61,3.18,11.68);
 box(wagon,0x603025,0,4.21,0,3.47,.37,11.52);
 for(const k of sides){
  for(let i=-4;i<5;i++)box(wagon,0xc97242,k*1.83,2.87,i*1.24,.14,3.12,.15);
  for(const z of [-4.87,4.87])cyl(wagon,ink,k*1.47,.54,z,.53,.47,.53,8).rotation.z=PI/2
 }
 for(let i=-4;i<=4;i++)oval(wagon,0x7f3b2b,.53*cos(i),4.38,i*1.11,1.04,.47,1.07);
 batch(wagon);
 const engine=group(null);
 box(engine,iron,0,1.02,0,3.52,.58,12.42);
 box(engine,red,0,2.64,0,3.3,2.89,11.8);
 box(engine,white,0,2.27,0,3.38,.38,11.92);
 box(engine,ochre,0,3.88,-3.43,3.57,2.28,4.78);
 box(engine,glass,0,4.17,-3.43,3.64,1.12,4.87);
 box(engine,iron,0,4.99,-3.43,3.78,.38,5.28);
 box(engine,ochre,0,2.14,-6,3.48,2,.31);
 for(const k of sides){
  box(engine,white,k,2.6,-6.2,.55,.51,.06,0,-1);
  for(let j=0;j<10;j++)box(engine,ink,k*1.7,3.31,.28+j*.51,.06,.94,.27);
  for(const z of [-4.67,-3.44,3.44,4.67])cyl(engine,ink,k*1.47,.54,z,.53,.47,.53,8).rotation.z=PI/2
 }
 batch(engine);
 const rail=group(root),cars=[];
 const adjust=(car,s)=>{
  const f=frame(s);
  car.position.copy(f.at(18));car.position.y=f.at(8).y+.45;
  car.rotation.set(f.pitch,f.yaw,0,'YXZ')
 };
 for(let i=0;i<13;i++){
  const car=stamp(root,i?wagon:engine,V(),0,1,330);
  adjust(car,6810-13*i);cars.push(car)
 }
 const railPoint=(s,x,h)=>{
  const f=frame(s),p=f.at(18+x);p.y=f.at(8).y+h;return p.toArray()
 };
 for(let s=6560;s<=6976;s+=4){
  const p=(x,h=.015)=>railPoint(s,x,h),q=(x,h=.015)=>railPoint(s+4,x,h);
  quad(rail,0x886d58,p(-2),p(2),q(2),q(-2));
  for(const k of sides)quad(rail,0x775747,p(2*k),p(4*k,-1.66),q(4*k,-1.66),q(2*k));
  for(const k of sides)beam(rail,steel,railPoint(s,k,.3),railPoint(s+4,k,.3),.135);
  beam(rail,timber,railPoint(s,-1.84,.14),railPoint(s,1.84,.14),.22)
 }
 batch(rail).range=580;
 ticks.push(t=>{
  const lead=6810+82*sin(t*.33);
  for(let i=0;i<cars.length;i++)adjust(cars[i],lead-i*13)
 })
}

function falls(root,r,ticks){
 // Fortescue Falls cascades across the iron-rich layers at Dales Gorge.
 const g=site(root,6465,-29,0,.43),rock=[0xb95536,0x963821,0xe27f51,0x703429];
 // Stagger broken steps and outlying pillars either side of the plume.
 const columns=[[-23,12,-1,15],[-17,10,8,23],[-10,7,3,27],[10,6,6,21],[14,6,1,24],[16,5,-7,17]];
 for(const [x,w,z,n] of columns){
  const seed=r()*8;
  for(let i=0;i<n;i++){
   const d=w*(1-.66*(i/n)**3),y=i-4;
   const slab=cyl(g,rock[(i+Math.round(seed))%4],x+1.28*sin(i*.41+seed),y,z-.19*i+.31*cos(i),d,1.44,d*(.86+r()*.2),8,.025);
   slab.scale.z*=.89+r()*.19;
   slab.rotation.set(.018*cos(i),.48+.23*sin(i*1.41),.07*sin(i*.18))
  }
 }
 for(let i=0;i<22;i++){
  box(g,rock[i%4],.2*cos(i),i-3.96,1-i*.48,19,1.45,13.4).rotation.z=-.035
 }
 for(let i=0;i<8;i++){
  const x=-6.72+i*1.72;
  const path=(s,d)=>[x+d,17.88-16.97*s,-2.3+10.85*s-.46*cos(s*TAU*4)+.14*sin(i*4)];
  for(let j=0;j<12;j++){
   const a=j/12,b=(j+1)/12;
   quad(g,[0x86d6de,0xa1e2eb,0x4eafcc,0xa4e3e7][i%4],path(a,-.96),path(a,.96),path(b,.96),path(b,-.96));
   const froth=t=>{const p=path(t,.39);p[2]+=.09;return p};
   beam(g,0xe5fdff,froth(a),froth(b),.055+r()*.13)
  }
  oval(g,white,x,.88,9.2,1.58,.62,1.91)
 }
 oval(g,0x2ca9a7,0,.17,9.19,9.27,.61,4.25);
 for(let i=0;i<19;i++){
  const x=r()*20-10,z=12+r()*2.77;
  if(abs(x)<5)continue;
  cyl(g,rock[i%4],x,-1.17,z,1.66+r(),2.73+r(),.34+r(),7)
 }
 batch(g).range=340;
 const streams=[];
 for(let i=0;i<7;i++){
  const jet=group(g);
  for(let j=0;j<6;j++)oval(jet,j%2?white:0xbbe8ed,r()*2-1,r()*2-1,0,.14,.61,.27);
  batch(jet).range=177;streams.push(jet)
 }
 ticks.push(t=>{
  for(let i=0;i<streams.length;i++){
   const d=(t*.74+i*.37)%1;
   streams[i].position.set(-5.7+i*1.85,17.34-d*16,-1.41+10.85*d)
  }
 })
}
function beach(root,r,ticks){
 // Pindan sandstone boulders before Cable Beach.
 for(const k of sides)for(let j=0;j<12;j++){
  const h=1+r()*(k<0?2:5),b=site(root,7470+j*6.16,k*(15+r()*3));
  for(let i=0;i<4;i++){
   const w=4.47+r()-i*.31;
   cyl(b,[0x822d1d,0xc33e25,0xdb522e,0xe78449][i],0,(i-1)*h*.41,0,w,h*.79,w*.91,8,0).rotation.y=.34*i
  }
  batch(b).range=265
 }
 // Dromedaries on the sunset walk. The legs swing on alternating sides
 // and the head dips to the same slow gait as the swaying saddle.
 const coat=0xbe7935,cream=0xe8ba7c,leather=0x59342b;
 const make=(g,c,x,y,z,w,h,d,a=0)=>{
  const part=oval(g,c,x,y,z,w,h,d);
  part.rotation.x=a;return part
 };
 const leg=group(null);
 make(leg,coat,0,-.35,0,.18,.59,.27);
 make(leg,cream,0,-1.22,.08,.111,.6,.125,-.13);
 make(leg,leather,0,-1.76,-.09,.141,.121,.263);
 batch(leg);
 const parade=Array.from({length:7},(_,i)=>{
  const camel=site(root,7618+i*6.91,-13.86,-.1,.18);
  camel.scale.setScalar(1.39);
  const shadow=group(camel);
  shade(shadow,0,.07,0,.99,2.41,.34);
  batch(shadow).range=190;
  const body=group(camel,0,1.86,0),rug=[teal,red,0x264a94,ochre][i%4];
  make(body,coat,0,.09,0,.56,.66,1.35);
  make(body,coat,0,.59,.14,.47,.68,.67);
  make(body,cream,0,-.17,-.19,.52,.45,1.12);
  for(const k of sides){
   make(body,rug,k*.46,.54,0,.2,.67,.88);
   make(body,ochre,k*.51,.24,0,.18,.077,.87);
   box(body,leather,k*.44,1.04,0,.15,.33,1.23)
  }
  make(body,leather,0,1.16,.03,.63,.18,.74);
  make(body,coat,0,-.3,1.31,.1,.71,.12,-.31);
  make(body,ink,0,-.94,1.47,.092,.24,.154,-.31);
  batch(body).range=230;
  const head=group(body,0,.04,-.83);
  make(head,coat,0,.22,-.42,.33,.37,.77,.43);
  make(head,coat,0,1.12,-1,.23,1.12,.32,-.28);
  make(head,cream,0,1.92,-1.44,.31,.32,.46);
  make(head,cream,0,1.84,-1.88,.27,.19,.39);
  make(head,leather,0,1.79,-2.17,.24,.13,.14);
  make(head,rug,0,1.84,-1.83,.29,.225,.084);
  for(const k of sides){
   make(head,coat,.17*k,2.17,-1.24,.089,.227,.13,.39);
   make(head,ink,.292*k,1.96,-1.56,.027,.044,.046)
  }
  batch(head).range=191;
  const legs=Array.from({length:4},(_,j)=>stamp(camel,leg,V(j%2?-.26:.26,1.84,j<2?.8:-.83),0,1,220));
  return {camel,body,head,legs,z:camel.position.z}
 });
 ticks.push(t=>{
  parade.forEach(({camel,body,head,legs,z},i)=>{
   const u=t*2.23+.72*i;
   camel.position.z=z-2.7*sin(t*.28);
   head.rotation.x=.117*cos(u);
   body.position.y=1.88+.045*cos(2*u);
   legs.forEach((l,j)=>l.rotation.x=(j%2?-1:1)*.28*cos(u+(j<2?.49:0))*cos(t*.28))
  })
 })
}

export function western(root){
 const ticks=[],r=seeded(86213);
 indianOceanStops(root,ticks);waterfront(root);
 harbour(root,326,false);
 houses(root);
 ferry(root,824,ticks);
 lamp(root,976,19,1.03,ticks);
 ferry(root,1346,ticks);
 busselton(root,ticks);
 vineyard(root,r);
 lamp(root,2122,-20,1.35,ticks);
 pinnacles(root,r);
 lagoon(root,r);
 windowRock(root);
 shells(root,r);
 dish(root);
 reef(root,r);
 lamp(root,5851,20,.8,ticks);
 mine(root,r,ticks);
 falls(root,r,ticks);
 harbour(root,6870,true);
 beach(root,r,ticks);
 return t=>{for(const tick of ticks)tick(t)}
}
