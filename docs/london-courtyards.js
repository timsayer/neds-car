import {group,box,cyl,ball,faces,quad,rod,batch,PI,TAU,shade,V} from './render.js';
import {lettering} from './londonstreet.js';
import {frame,along,separation} from './track.js';
import {squareCentre} from './capitals.js';
const gold=0xfec545,white=0xfff8e4,maroon=0x882d3e,black=0x192238,bronze=0x47605a,red=0xd62538,stone=0xd6c5a9,ash=0x958878,both=[-1,1];

export function londonCourtyards(city){
 const at=name=>city.data.stops.find(o=>o.name===name).s;
 city.landmark('Golden Hinde',51.50655,-.09184,258,24,galleon);
 const centre=city.project(...squareCentre);
 city.reserved.push({p:centre,c:1,t:0,x:16,z:16});
 const green=city.project(51.50851,-.07726);
 city.reserved.push({p:green,c:1,t:0,x:62,z:43});
 parliament(city,centre,at);
 fortress(city,at);
 pearlies(city,at('Borough Market')+16)
}
// Dry dock, raised sterncastle, three spars and a long bowsprit.
function galleon(p){
 const oak=0x713d28,dark=0x432722,enamel=0x155951;
 box(p,0x327c91,0,.08,0,30,.28,58);
 for(const k of both){
  box(p,ash,14.6*k,.57,0,1,1.1,58);
  for(let j=-3;j<=3;j++)cyl(p,dark,13*k,1,j*8,.58,2,.58,7)
 }
 const hull=group(p);hull.scale.setScalar(1.23);
 const stations=[[-16,3.5,7],[-10,4.6,6],[-7,4.9,4],[5,5,4],[10,4,5],[15,1,6],[16,.1,6]];
 for(let j=1;j<stations.length;j++){
  const [a,r,h]=stations[j-1],[b,w,t]=stations[j];
  quad(hull,oak,[-r,h,a],[r,h,a],[w,t,b],[-w,t,b]);
  for(const k of both){
   const v=(u,y)=>[(r*(1-u)+w*u)*k,(h*(1-u)+t*u)*y,a+(b-a)*u];
   quad(hull,dark,v(0,0),v(1,0),v(1,1),v(0,1));
   for(const y of [.43,.83,1])rod(hull,gold,v(0,y),v(1,y),.16);
   for(let i=0;i<5;i++)faces(hull,i%2?white:enamel,[v(i/5,.85),v((i+1)/5,.85),v((i+.5)/5,1)].map(([x,y,z])=>[x+.03*k,y,z]),[0,1,2])
  }
 }
 box(hull,oak,0,4,-15.5,7,7,1);
 for(let j=-2;j<=2;j++)box(hull,gold,j*1.2,5.3,-16.1,.84,1.6,.22);
 rod(hull,oak,[0,5,11],[0,10,23],.25);
 for(const [z,h,r] of [[-11,19,4],[-1,28,7],[9,24,5.5]]){
  cyl(hull,oak,0,h/2,z,.34,h,.14,8);
  cyl(hull,dark,0,h-6,z,1,1.5,1.57,10);
  faces(hull,red,[[0,h,z],[0,h-2,z],[.4,h-1,z-6]],[0,1,2]);
  for(const k of both)rod(hull,oak,[k*4,4,z-2],[0,h-5,z],.074);
  for(const y of [h-7,h-1.9]){
   const w=y>h-6?r*.64:r,drop=w*1.16;
   rod(hull,dark,[-w-.7,y,z],[w+.7,y,z],.14);
   for(let i=0;i<5;i++){
    const point=(j,k)=>[(2*j/5-1)*w*(1-.12*k),y-k*drop,z+.92*Math.sin(j*PI/5)+.15];
    quad(hull,i%2?0xf4dfb2:white,point(i,0),point(i+1,0),point(i+1,1),point(i,1))
   }
   if(z===-1&&w===7){
    box(hull,red,0,y-3.5,z+1.16,1,5.8,.12);
    box(hull,red,0,y-3,z+1.16,4.6,1,.15)
   }
  }
 }
 for(const k of both){
  const sign=group(p,11*k,2,0);sign.rotation.y=k*PI/2;
  lettering(sign,'GOLDEN HINDE',0,0,0,17,3.3,enamel,gold)
 }
}
// Static bronze monuments framed by pale plinths on the lawn.
function parliament(city,centre,at){
 const lawn=group(city.root,centre.x,0,centre.z);lawn.name='Parliament Square Garden';
 cyl(lawn,0xdbcfb1,0,-.11,0,16.5,.37,16.5,32);
 cyl(lawn,0x81a349,0,.075,0,14.3,.15,14.3,32);
 for(const a of [0,PI/2,PI/4,-PI/4])box(lawn,0xd0b89a,0,.16,0,1.17,.05,28).rotation.y=a;
 for(let j=0;j<28;j++){
  const a=j*TAU/28,x=Math.cos(a),z=Math.sin(a);
  if(j%7===0)continue;
  box(lawn,0x46773a,x*12.7,.51,z*12.7,2.76,.71,1.3).rotation.y=Math.atan2(x,z);
  for(const k of both)ball(lawn,j%2?red:gold,x*12.7+k*.53*z,.97,z*12.7-k*.53*x,.42,.22,.42,.03,5)
 }
 for(const [name,dx,dz] of [['CHURCHILL',10,-8.9],['MANDELA',-9.8,9]]){
  const p=group(lawn,dx,.1,dz),coat=name==='CHURCHILL';
  p.rotation.y=Math.atan2(dx,dz)-1.23;
  box(p,ash,0,.32,0,5.8,.62,3.7);
  box(p,stone,0,1.62,0,4.1,2.31,2.8);
  box(p,ash,0,2.87,0,4.6,.27,3.1);
  lettering(p,name,0,1.66,1.48,4.07,1.09,black,white);
  const metal=coat?0x39494a:bronze;
  for(const k of both){
   box(p,metal,k*.43,3.76,.04,.6,1.6,.71);
   box(p,metal,k*.43,3.19,.27,.64,.31,.98);
   rod(p,metal,[k*.71,5.76,0],[k*(coat?1:1.24),5.01,.32],.29);
   const hand=[k*(coat?.94:1.01),coat?4.62:5.79,.97];
   rod(p,metal,[k*(coat?1:1.24),5.01,.32],hand,.25);
   ball(p,metal,...hand,.27,.32,.26,0,7)
  }
  cyl(p,metal,0,5,0,coat?1.24:.85,coat?2.63:1.99,.83,9);
  if(coat)rod(p,metal,[.96,3,1.19],[.94,4.88,.97],.093);
  ball(p,metal,0,6.68,.14,.69,.78,.66,.14,10);
  if(!coat)ball(p,0x374f49,0,7.12,.04,.7,.4,.64,.13,9);
  for(const k of both){
   ball(p,0x213837,k*.24,6.78,.738,.078,.059,.063,0,6);
   ball(p,metal,k*.65,6.62,.09,.116,.19,.119,.11,6);
   rod(p,0x6b8272,[k*.12,6.91,.753],[k*.37,6.85,.696],.047)
  }
  box(p,0x283e3b,0,6.41,.747,.36,.04,.045);
  ball(p,metal,0,6.64,.73,.14,.22,.23,.11,6);
  for(const k of both)rod(p,0x6b8272,[k*.65,5.9,.49],[0,5.25,.91],.12)
 }
 batch(lawn);
 for(const [name,s] of [['Mandela statue',at('Parliament Square west')+22],['Churchill statue',at('Churchill')+21]]){
  city.sights.push({name,s,pos:frame(s).at(-14),x:2,z:2,secondary:true})
 }
}
function host(parent,skin,kind){
 const queen=kind==='queen',warder=kind==='warder',coat=warder?0xbb1831:0x151b2b;
 const p=group(parent);
 for(const k of both){
  box(p,black,k*.19,.55,0,.31,1,.38);box(p,black,k*.19,.14,.09,.32,.27,.51);
  if(warder)box(p,gold,k*.32,.58,.14,.055,.81,.047)
 }
 cyl(p,coat,0,1.41,0,.53,1.14,.41,10);
 if(queen||warder)cyl(p,coat,0,queen?.72:1.02,0,queen?.75:.63,queen?1.07:.59,.46,12);
 cyl(p,warder?white:gold,0,1.94,0,.51,.18,.34,12);
 ball(p,skin,0,2.34,0,.435,.48,.43,.02,10);
 for(const k of both){
  ball(p,black,k*.163,2.36,.395,.058,.071,.047,0,5);
  rod(p,coat,[k*.41,1.77,0],[k*.67,1.28,.08],.16);
  rod(p,coat,[k*.67,1.28,.08],[k*.57,1.17,.45],.148);
  ball(p,skin,k*.56,1.19,.46,.17,.18,.19,0,6)
 }
 box(p,maroon,0,2.17,.42,.17,.044,.05);
 cyl(p,black,0,2.67,0,queen?.84:.67,.105,queen?.84:.67,14);
 cyl(p,black,0,2.87,0,.49,.39,.43,12);
 cyl(p,warder?red:white,0,2.79,0,.51,.091,.51,12);
 if(warder){
  cyl(p,black,0,1.14,0,.55,.15,.55,10);
  for(let j=-1;j<2;j++)box(p,gold,j*.14,1.62,.45,.107,.25,.1);
  box(p,gold,0,1.46,.46,.46,.11,.08);
  for(const k of both)rod(p,gold,[k*.41,1.86,.17],[k*.29,1.22,.39],.035)
 }else{
  for(const k of both)for(let j=0;j<8;j++){
   const x=k*(.14+.18*Math.abs(Math.cos(j*PI/7)));
   ball(p,white,x,1.84-j*.128,.46,.06,.06,.06,.18,5);
   ball(p,white,k*.56,1.72-j*.083,.2,.051,.051,.051,.16,5)
  }
  for(let i=0;i<20;i++){
   const a=i*PI/10;
   ball(p,white,.465*Math.sin(a),2.93,.465*Math.cos(a),.064,.064,.064,.2,5);
   if(queen)ball(p,white,.72*Math.sin(a),.34,.72*Math.cos(a),.078,.078,.078,.2,5)
  }
  if(queen)for(let j=0;j<5;j++)ball(p,j%2?white:red,.43+j*.06,2.82+j*.08,.18,.16,.16,.14,.05,5)
 }
 batch(p);return p
}
function pearlies(city,s){
 for(const k of both){
  const p=along(city.root,s+2*k,-10.45,.235);p.name=k===1?'Pearly King':'Pearly Queen';
  const g=host(p,k===1?0x975639:0xf1ab76,k===1?'king':'queen');g.scale.setScalar(1.32);
  g.rotation.y=.86;g.moving=true;
  city.events.push(t=>{g.rotation.z=k*.082*Math.sin(t*3.2)})
 }
}
// Open gatehouses straddle the measured road, including the full kart
// width and the high chase camera. The White Tower sits inside the turn.
function fortress(city,at){
 const stonework=group(city.root),turret=(p,x,z,h)=>{
  cyl(p,ash,x,h/2,z,4.48,h,4.12,14);
  cyl(p,stone,x,h-.25,z,4.58,.9,4.58,14);
  for(let j=0;j<12;j++){
   const a=j*PI/6,f=group(p,x,0,z);f.rotation.y=a;
   box(f,stone,0,h+.6,4.14,1.11,1.15,.85);
   if(j%2)for(let y=3;y<h-1;y+=4)box(f,black,0,y,4.33-y*.016,.38,2,.33)
  }
 };
 function wall(x,z,u,v,h=6.5){
  const g=group(stonework,(x+u)/2,0,(z+v)/2),l=Math.hypot(x-u,z-v);
  g.rotation.y=Math.atan2(z-v,u-x);
  box(g,ash,0,h/2-.14,0,l,h+.3,2.31);box(g,stone,0,h,0,l,.58,2.71);
  for(let j=1;j<l;j+=2.1){
   box(g,stone,j-l/2,h+.76,0,1.09,1.2,2);
   if(j%3<1)box(g,black,j-l/2,h-1.7,0,.31,1.72,2.4)
  }
 }
 wall(-110,-12,-105,-47);wall(-105,-47,-20,-54);wall(-115,16,-23,12,4.7);wall(-22,12,-23,-17);
 for(const [x,z] of [[-105,-47],[-82,-49],[-52,-52],[-23,12],[-74,14]])turret(stonework,x,z,8.9);
 for(const [name,s] of [['Tower of London',at('West Gate')+5],['Tower Bridge',at('East Gate')-22]]){
  const gate=along(stonework,s);gate.name=name;
  for(const k of both){
   turret(gate,k*14.3,0,15.5);
   for(let j=0;j<5;j++)box(gate,stone,k*(10.5-j*.44),8.1+j*.81,0,1.85,.92,5.1);
   cyl(gate,black,k*14.3,18.8,0,.095,6,.095,6);
   box(gate,red,k*14.3+1.38,21,0,2.73,1.52,.06);
   box(gate,gold,k*14.3+.86,21,0,.36,1.5,.11)
  }
  box(gate,stone,0,12.97,0,21,3.24,5.17);
  for(let x=-9;x<10;x+=2)box(gate,stone,x,15.09,0,1,1.14,5);
  lettering(gate,name.toUpperCase(),0,12.92,2.68,16.87,2.21,maroon,white);
  for(const k of both){
   const guard=along(city.root,s-6,k*10.4,.23);guard.name='Yeoman Warder';
   const g=host(guard,k<0?0xf4b580:0xa56243,'warder');g.scale.setScalar(1.22);g.rotation.y=-k*.57
  }
 }
 // Tudor lodging overlooking the ward.
 const lodge=group(stonework,-96,0,-27);
 box(lodge,white,0,3.13,0,12,6.5,28);
 for(let j=-13;j<=13;j+=2){
  box(lodge,black,6,3,j,.4,6.61,.26);
  if(j%4===1)box(lodge,0x35536a,6,4.8,j+1,.43,1.55,1.2)
 }
 for(const k of both)box(lodge,0x463945,k*3,8,0,7.6,.56,29).rotation.z=-k*.54;
 for(const h of [.7,3.44,6.27])box(lodge,black,0,h,0,12.61,.33,28.71);
 for(let z of [-10,-4,7])box(lodge,0x9a553b,0,10,z,1.1,4,2);
 batch(stonework);stonework.name='Tower curtain walls';
 for(let i=0;i<7;i++){
  const bird=along(city.root,at('West Gate')+13+i*11,i%2?10.06:-10.2,.25);bird.name='Tower raven';
  const body=group(bird);
  ball(body,0x182033,0,.61,0,.45,.42,.81,.16,7);ball(body,black,0,1.02,.57,.4,.42,.39,.12,7);
  cyl(body,0x34364a,0,.99,1,.16,.61,.01,6).rotation.x=PI/2;
  for(const k of both){
   ball(body,0xedd99a,k*.28,1.11,.82,.048,.06,.054,.08,5);
   rod(body,black,[.18*k,.02,0],[.13*k,.49,.05],.066)
  }
  box(body,black,0,.67,-.85,.63,.13,1.01).rotation.x=.21;
  batch(body);body.moving=true;
  const wings=both.map(k=>{
   const w=group(body,k*.28,.76,0);
   faces(w,0x292e43,[[0,0,.33],[k*.71,.09,.04],[k*1.34,0,-1.04],[0,0,-.57]],[0,1,2,0,2,3]);
   batch(w);w.moving=true;return w
  });
  city.events.push((t,q)=>{
   if(q&&Math.abs(separation(q.s,at('Tower of London')))>205)return;
   const flight=Math.max(0,Math.sin(1.37*t+i*2.71));
   body.rotation.y=(i%2?-1:1)*.83;
   body.position.y=flight*flight*(i%3===1?3.45:.57);body.position.z=flight*1.26;
   wings.forEach((w,j)=>w.rotation.z=both[j]*(-1.14+flight*(1.31+.79*Math.sin(t*19+i))))
  })
 }
}
