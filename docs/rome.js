// Based on the stepped ruin, masonry orders and stone colours in the Rome
// tourism board's studies, with reduced widths for narrow race approaches.
// https://www.turismoroma.it/en/places/flavian-amphitheatre-colosseum
// https://www.turismoroma.it/en/places/trevi-fountain
// https://www.turismoroma.it/en/node/1278
import {frame} from './track.js';
import {PI,TAU,box,ball,rod,cyl,group,shade,batch,faces} from './render.js';
import {stone,trim,plinth,bronze,ink,glass,cream,gold,tile,slate,sides,turn,slab,bead,arch,pediment,pillar,figure,drum,palace,cityGate} from './romeforms.js';

const {sin,cos}=Math,travertine=0xe8c796,siena=0xa75735,water=0x44ccca;
function colosseum(p){
 // The missing south wall exposes the smaller inner ellipse. Each of the
 // eighty bays has its own tangent, three orders and a perforated attic.
 const inner=group(p);inner.scale.set(81,1,64);
 cyl(inner,0xad673f,0,14,0,1,28,1,80);
 for(let i=0;i<80;i++){
  const a=TAU*i/80,part=Math.min(i,80-i),broken=part<19;
  const x=broken?81:93,z=broken?64:77;
  const u=turn(p,Math.atan2(z*sin(a),x*cos(a)),x*sin(a),0,z*cos(a));
  const width=TAU/80*Math.hypot(x*cos(a),z*sin(a)),w=width*1.065;
  const floors=part<13?2:3,attic=part>=21;
  for(let j=0;j<floors;j++){
   const y=11.7*j,c=broken?(i+j)%3?0xca8d5e:0xd7a174:(i+j)%6?travertine:0xf5d7a4;
   box(u,c,0,y+5.87,-2.42,w,11.78,4.78);
   arch(u,0xb57d51,0,y+.55,.07,width*.83,9.91);
   arch(u,0x6c4330,0,y+.73,.13,width*.696,9.25);
   arch(u,0x302336,0,y+.9,.18,width*.60,8.87);
   slab(u,0x946440,0,y+.75,.22,width*.61,.54);
   if(!broken){
    cyl(u,0xf3d5a9,width/2,y+5.34,.03,.62,10.48,.51,7);
    box(u,trim,width/2,y+10.49,.11,1.59,.72,1.4);
    box(u,stone,0,y+10.73,.02,w,.26,1);
   }
   box(u,broken?0xca9565:cream,0,y+11.34,-.38,w+.1,.77,2.39)
  }
  if(attic){
   box(u,travertine,0,41.6,-2.45,w,13,4.94);
   box(u,cream,width/2,41.1,.06,1.24,12,.62);
   if(i%2)slab(u,ink,0,38.56,.15,2.6,3.73);
   for(const k of sides)box(u,plinth,k*1.49,44,.19,.77,.66,1.21);
   box(u,cream,0,47.53,-.21,w+.1,.99,1.96);
   box(u,plinth,0,46.55,-.21,w+.1,.38,1.3)
  }else{
   box(u,0xbb794d,0,floors*11.7+.46,-1.55,w,1.13+(i*23%5),3.18)
  }
 }
 shade(p,0,.01,0,102,88,.31,.83)
}
function constantine(p){
 // Three vaulted openings and an attic carried on four paired columns.
 box(p,stone,0,17.34,0,31,7.43,8);
 box(p,trim,0,20.94,0,31.66,1,8.78);
 for(const k of sides){
  for(const x of [6.4,13.2])box(p,cream,k*x,7,0,4.2,14,7.97);
  box(p,stone,10*k,11,0,6,6,8.05);
  const f=turn(p,k<0?PI:0,0,0,4.08);
  for(const h of sides){
   for(const x of [6,13.7]){
    pillar(f,h*x,1,.47,.72,11.59);
    figure(f,h*x,14.65,.34,3.09,plinth)
   }
   for(const x of [8.25,11.5])cyl(f,plinth,h*x,11.07,.23,1.34,.49,1.34,12).rotation.x=PI/2;
   slab(f,plinth,h*10,15.3,.015,4.18,3.15)
  }
  box(f,trim,0,13.52,.44,32,1.32,2.3);
  for(let j=0;j<6;j++)slab(f,plinth,0,15.42+j*.59,.09,7.4-(j%3)*.6,.23)
 }
}
function forum(p){
 box(p,0xcba785,0,.55,0,82,1.49,51);
 for(const x of [-32,-24,-16,-8,0,8,16,24,32]){
  for(const z of [-17,17]){
   const h=z===17&&x<0?18:2.1+Math.abs(x*.69-z)%12;
   pillar(p,x,1,z,1.53,h,0xe4ccaa)
  }
 }
 box(p,cream,-20,20.4,17,29,3,4.78);
 box(p,trim,-20,22.38,17,30,1.19,5.5);
 box(p,siena,24,5,0,17,10,17);
 for(let j=0;j<3;j++)arch(p,ink,19+5*j,1,8.56,3,7)
}
function altar(p){
 for(let j=0;j<10;j++)box(p,trim,0,j*1.53+.52,0,121-j*3.3,1.87,69-j*2.83);
 box(p,cream,0,24,-8,99,18.2,20);
 for(let i=-8;i<=8;i++)pillar(p,i*5,14.8,8,1.4,24,trim);
 box(p,trim,0,40,0,108,4,22);
 box(p,cream,0,43,0,109,1.2,23);
 for(const k of sides){
  box(p,trim,k*44,35,0,21,45,25);
  box(p,cream,k*44,58,0,23,2,28);
  for(let j=-1;j<=1;j++){
   arch(p,plinth,k*44+j*6,35,12.55,4,17);
   bead(p,bronze,k*44+3.4*j,61,1,1.6,2,4);
   bead(p,bronze,k*44+3.4*j,63,4,1.15,2.3,1.3)
  }
  figure(p,k*44,62,0,6.72,bronze,true);
  figure(p,k*23,43.4,4.4,5,trim)
 }
 box(p,cream,0,14,20,12,9,8);
 bead(p,bronze,0,22,21,6.3,2.9,2.72);figure(p,0,23,21,6.3,bronze)
}
function obelisk(p,h){
 box(p,cream,0,h*.11,0,h*.207,h*.22,h*.207);
 box(p,trim,0,h*.227,0,h*.25,h*.05,h*.25);
 const q=turn(p,PI/4);
 cyl(q,0xba7654,0,h*.6,0,h*.075,h*.72,h*.045,4);
 cyl(q,gold,0,h*.99,0,h*.045,.07*h,0,4);
 box(p,bronze,0,h*1.07,0,.37,h*.135,.37);box(p,bronze,0,h*1.09,0,h*.083,.33,.33)
}
function fountain(p,trevi){
 const c=0xffefd3;
 if(trevi){
  const g=group(p,0,0,-12.7);palace(g,58,24,13,0xe2bf93,11,4);
  box(p,cream,0,12.2,-4.71,35,24.9,4.7);
  for(const k of sides){
   for(const x of [6,15.4]){
    pillar(p,k*x,3,-.85,.9,19.82,trim);
    figure(p,k*x,24,-.65,3.61)
   }
   arch(p,plinth,k*10.7,6,-2.26,5.54,10);
   figure(p,k*10.7,5.9,-1.57,7);
   slab(p,stone,k*10.7,17,-2.27,6,4.26)
  }
  arch(p,0x7c5a46,0,4,-2.28,9.7,16.8);
  box(p,c,0,23.8,-1.42,36,1.93,4);
  pediment(p,0,25.4,-1.71,15,4.38);
  figure(p,0,5,0,8.31);
  for(const k of sides){
   bead(p,c,k*3.2,5.35,3,1.56,1.58,3);
   bead(p,c,k*3.5,6.83,4,1,2,1.35);
   figure(p,k*6,3.7,4.91,4.42)
  }
 }else obelisk(group(p,0,5,0),19);
 const pool=group(p);pool.scale.set(trevi?19:10,1,trevi?10:8);
 cyl(pool,trim,0,.71,0,1,1.41,1,28);
 cyl(pool,water,0,1.46,0,.94,.19,.94,28,-1.42);
 for(let i=-8;i<=8;i++){
  const x=i*(trevi?1.75:.74),y=2.1+(8-Math.abs(i))*.18;
  bead(p,i%2?cream:stone,x,y-.34,2+(i+8)%3,1.92,y*.52,1.64);
  if(i%2===0){
   rod(p,water,[x,y+1.12,3.8],[x+.7,1.61,6.71],.55,.07,6);
   bead(p,0xc5ffff,x+.65,1.7,6.43,.84,.29,.85)
  }
 }
 if(!trevi)for(let j=0;j<4;j++)figure(turn(p,j*PI/2),0,3.06,3.7,3.53)
}
function steps(p){
 for(let j=0;j<20;j++){
  const dx=5.6+3.13*sin(j*.42);
  for(const k of sides){
   box(p,j%4?cream:trim,k*dx,j*.94,18-j*1.6,12.26,1.1,1.64);
   box(p,trim,k*(dx+6.2),j*.94+1,18-j*1.6,1.1,1.5,2)
  }
 }
 box(p,stone,0,9.3,-20,47,19,18);
 const u=group(p,0,18.8,-20);
 palace(u,20,18,12,cream,3,2);pediment(u,0,18,6.3,20,5);
 for(const k of sides){
  box(u,trim,11*k,12,0,6.45,24,13);
  arch(u,ink,k*11,17.3,6.55,3,5);
  cyl(u,slate,k*11,28,0,4.67,8,.27,4).rotation.y=PI/4
 }
}
function pantheon(p){
 cyl(p,0xae704c,0,10,0,25,20,25,40);
 ball(p,0x998776,0,19.86,0,24.9,15.65,24.9,.03,36);
 for(let i=0;i<7;i++)cyl(p,plinth,0,20.13+i*.79,0,25.81-i*.3,1.2,25.81-i*.3,36);
 for(let i=0;i<20;i++)arch(turn(p,TAU*i/20),0x80563f,0,4.3,25.04,4,10);
 box(p,ink,0,8.4,25,24,17.1,4);
 for(let i=-3.5;i<=3.5;i++){
  pillar(p,i*4.42,.2,39,1.13,15.2,0xbda791);
  if(Math.abs(i)>1.6)pillar(p,i*4.42,.2,31,1.13,15.2)
 }
 box(p,stone,0,16.99,32,36,3,17.1);
 for(let i=-14;i<=14;i++)slab(p,0x584635,i,16.36,40.6,.52,.96);
 pediment(p,0,18.7,40.84,37.9,7.13)
}
function castel(p){
 box(p,siena,0,7.9,0,92,16,71);
 box(p,stone,0,16,0,95,1.52,73);
 for(const k of sides){
  const f=group(p,k*42,0,31);
  cyl(f,siena,0,8.14,0,9.32,16.28,8.25,8);
  cyl(f,stone,0,16.4,0,9.5,1.61,9.5,8);
  for(let j=0;j<8;j++){
   const q=turn(f,PI*j/4);box(q,cream,0,18.11,8.11,2.63,2.23,1.9);
   slab(q,ink,0,9,8.94,.68,2.67)
  }
  for(let j=1;j<=6;j++){
   slab(p,0x613323,k*(j*4.72+3.62),9,35.61,.97,2.42);
   box(p,0xc1764a,k*(j*4.72+3.62),12,35.78,2.26,.44,.65)
  }
 }
 arch(p,cream,0,0,35.56,12.4,12.87);
 arch(p,plinth,0,0,35.6,10.68,11.7);
 cyl(p,0xbe6c46,0,26,0,34,27,34,36);
 cyl(p,stone,0,38.84,0,35.4,2.84,36,36);
 for(let i=0;i<40;i++){
  const f=turn(p,i*TAU/40);
  box(f,cream,0,41,35.14,2.45,3.1,1.6);
  if(i%2)arch(f,ink,0,28,34.1,1.64,4.46)
 }
 palace(group(p,0,39,0),34,11,27,0xe2ac74,6,2);
 figure(p,0,51.22,0,7.4,bronze,true);
 for(let i=-8;i<=8;i++)box(p,cream,i*5.2,18.2,35.89,2.68,3,1.8);
 arch(p,ink,0,0,35.67,9.2,10.6)
}
function vatican(p){
 box(p,stone,0,20,0,105,40,112);drum(p,0,43,-9,26,0x77838a,cream);
 palace(group(p,0,0,49),116,37,19,stone,15,3);
 for(let i=-6;i<=6;i++){
  pillar(p,i*8.7,0,61,1.9,35,cream);figure(p,i*8.68,40,59,5.2)
 }
 box(p,cream,0,36.4,61,118,3,6);pediment(p,0,36.52,64,50,7.37);
 for(const k of sides){
  drum(p,k*42,40,27,9);
  for(let j=0;j<18;j++){
   const a=(j-8.5)*.075,f=turn(p,k*a,k*93*cos(a),0,153+93*sin(a));
   pillar(f,0,0,0,1.23,16,trim);
   box(f,cream,0,17,0,5.3,2.6,7.52);
   if(!(j%2))figure(f,0,18.38,0,3.31)
  }
 }
 obelisk(group(p,0,0,161),32)
}
export function rome(city){
 const {bridge,data}=city;
 // Sight lines on the short lap: stretch the monuments above the roofs.
 // Apply the larger footprint before the street-clearance pass.
 const L=(name,lat,lon,angle,r,build)=>{
  const wide=name==='Villa Farnesina'||name==='Circo Massimo'||name==='Basilica di San Pietro'?1:name==='Colosseo'?1.39:r>44?1.19:1.42;
  return city.landmark(name,lat,lon,angle,r,p=>{
   const g=group(p);
   g.scale.set(wide,name==='Circo Massimo'?1.6:name==='Basilica di San Pietro'?1.35:wide*1.22,wide);build(g)
  })
 };
 antiquities(city,L);
 L('Colosseo',41.89022,12.49226,215,94,colosseum);
 L('Arco di Costantino',41.88980,12.49051,164,14,constantine);
 L('Foro Romano',41.89243,12.48534,40,48,forum);
 L('Basilica di Massenzio',41.89181,12.48786,31,32,p=>{
  box(p,siena,0,15,-9,58,30,11);
  for(let j=-1;j<=1;j++){
   const x=j*18;
   arch(p,0x633924,x,0,-3.41,16.38,25.66);
   arch(p,ink,x,0,-3.36,14,23);
   for(let a=0;a<8;a++){
    const t=(a+.5)*PI/8;
    box(p,0xb46944,x+8.8*cos(t),17.31+8.8*sin(t),.51,1.32,3.72,8.1).rotation.z=t
   }
  }
  for(let j=-1.5;j<=1.5;j++)box(p,0xba6b47,j*18,9,1,2.12,18,10.57)
 });
 L('Colonna Traiana',41.89583,12.48429,247,8,p=>{
  box(p,cream,0,4,0,9,8,9);pillar(p,0,8,0,2.4,29,trim);
  for(let i=0;i<18;i++)cyl(p,stone,0,9.33+i*1.51,0,2.48-.016*i,.34,2.48-.016*i,14).rotation.z=.19;
  figure(p,0,37,0,4.33,bronze)
 });
 L('Vittoriano',41.89461,12.48283,0,60,altar);
 const trevi=L('Fontana di Trevi',41.90097,12.48329,144,30,p=>fountain(p,true));
 spray(city,trevi,1.42,3.9,1.69);
 L('Trinità dei Monti',41.90591,12.48391,234,22,steps);
 L('Obelisco Flaminio',41.91067,12.47635,0,6,p=>obelisk(p,33));
 for(const k of sides)L(k===1?'Santa Maria in Montesanto':'Santa Maria dei Miracoli',41.90990,12.47636+k*.00053,345,21,p=>{
  palace(p,27,16,28,cream,3,2);drum(p,0,16,-2,11);pediment(p,0,15,18,24,5);
  for(const x of [-9,-3,3,9])pillar(p,x,0,17,1,15)
 });
 L('Ara Pacis',41.90608,12.47560,279,27,p=>{
  box(p,glass,0,8,0,39,16,19);
  box(p,trim,0,16.5,0,49,1.5,25);
  box(p,cream,12,5,9,29,10,8);
  for(let i=-5;i<=5;i++)box(p,trim,i*3.7,8,9.68,.33,16,.56)
 });
 L('Pantheon',41.89861,12.47685,6,31,pantheon);
 const navona=L('Fontana dei Quattro Fiumi',41.89914,12.47307,219,12,p=>fountain(p,false));
 spray(city,navona,1.42,1.5,1.69);
 L('Sant’Agnese in Agone',41.89891,12.47226,86,25,p=>{
  palace(p,39,20,20,0xeab88d,7,2);drum(p,0,21,-3,11);
  for(const k of sides){const f=group(p,k*17,20,6);palace(f,8,12,8,cream,1,2);drum(f,0,12,0,3)}
 });
 L('Castel Sant’Angelo',41.90308,12.46629,195,48,castel);
 // Piazza Cavour and the stone courts above the right bank.
 // https://www.turismoroma.it/en/node/2076
 L('Palazzo di Giustizia',41.90482,12.46974,153,65,p=>{
  palace(p,117,31,31,cream,21,4,stone);
  for(const x of [-46,0,46]){
   const f=group(p,x,0,16);
   palace(f,27,32,14,stone,5,3,trim);
   for(let j=-2;j<=2;j++)pillar(f,j*5.23,10,8,1.15,19.53);
   pediment(f,0,31.86,8,27,5.5)
  }
  for(let j=-1.5;j<=1.5;j++){
   bead(p,bronze,j*3.5,39.1,19,1.4,2.31,3.31);
   bead(p,bronze,j*3.5,41.3,22,1.06,1.87,1.1)
  }
  figure(p,0,41,17,5.73,bronze,true)
 });
 L('Basilica di San Pietro',41.90222,12.45366,94,104,vatican);
 L('Villa Farnesina',41.89372,12.46738,135,23,p=>palace(p,42,17,22,0xd99a73,9,3));
 L('Teatro di Marcello',41.89199,12.47913,227,37,p=>{
  for(let j=-8;j<=8;j++){
   const a=j*.155,g=turn(p,a,34*sin(a),0,34*cos(a));
   box(g,stone,0,10,-2,5.7,20,4);
   for(let i=0;i<2;i++){
    arch(g,0x583224,0,i*10,.09,3.7,8.88);
    box(g,cream,0,i*10+9.17,.16,5.64,.95,.79)
   }
   box(g,0xcf8a56,0,23.86,-2.81,5.4,8.1,3.76);
   slab(g,glass,0,22,-.87,1.8,3.63);
   box(g,tile,0,28,-2.21,5.52,.67,4.4)
  }
 });
 L('Santa Maria in Cosmedin',41.88810,12.48148,285,20,p=>{
  palace(p,27,15,38,siena,5,2);
  palace(group(p,12,0,8),9,41,9,0xb65936,3,7)
 });
 L('Tempio di Ercole Vincitore',41.88883,12.48069,0,11,p=>{
  cyl(p,stone,0,5.5,0,5.61,11,5.61,20);
  for(let j=0;j<20;j++)pillar(turn(p,j*PI/10),0,0,8,.55,11);
  cyl(p,tile,0,13.65,0,10,5.7,0,24)
 });
 L('Circo Massimo',41.88636,12.48535,215,173,p=>{
  for(const [y,c,x,z] of [[.1,0x89a94e,173,46],[.24,0xb79059,166,38],[.4,0x9cb65a,149,17]]){
   const l=group(p);l.scale.set(x,1,z);cyl(l,c,0,y-.46,0,1,1,1,36)
  }
  // The broken red-brick arches of the Palatine flank the arena,
  // opposite the road. Long arcades replace the flat palazzi.
  // https://turismoroma.it/en/places/severian-arches
  for(let j=-12;j<=12;j++){
   const x=j*11,h=j<-7||j>8?1:2,b=j%4?0xb56138:0xc1794d;
   box(p,b,x,h*6.65,-43,11,h*13.4,8);
   for(let k=0;k<h;k++){
    const y=k*13.4;
    arch(p,0xe09d67,x,y,-38.9,9.71,12.79);
    arch(p,0x492d35,x,y,-38.79,8.5,12.1);
    box(p,b,x+4.89,y+6,-38.6,1.51,12.1,2.76);
    box(p,stone,x,y+12.91,-38.6,11,.59,2.74)
   }
   box(p,b,x,h*13.4,-43,11,1.61+(j+12)%5,8);
   if(j%3===0){
    cyl(p,0x695132,x,h*13.4+5,-45,.56,10,.45,6);
    for(let i=-1;i<=1;i++)bead(p,i?0x457037:0x699646,x+4*i,h*13.4+11-Math.abs(i)*2,-45,7,3.5,7)
   }
  }
  palace(group(p,-127,0,-5),10,26,11,siena,2,4)
 });
 for(const name of ['Ponte Sant’Angelo','Ponte Palatino'])bridge(name,(p,d)=>{
  const angels=name==='Ponte Sant’Angelo',b=data.bridges.find(b=>b.name===name),origin=frame(b.s);
  function side(x,z){
   const f=frame(b.s-z),pos=f.at(x).sub(origin.pos);
   return [pos.dot(origin.right),-pos.dot(origin.dir)]
  }
  for(const k of sides){
   const edge=k*10.26;
   // Follow both edges independently. The race turns sharply immediately
   // after leaving Ponte Sant’Angelo's final stone span.
   for(let j=-12;j<12;j++){
    const [x,z]=side(edge,j*d/24),[u,v]=side(edge,(j+1)*d/24),h=Math.hypot(u-x,v-z);
    const q=turn(p,Math.atan2(u-x,v-z),(x+u)/2,0,(z+v)/2);
    box(q,angels?stone:bronze,0,.79,0,.68,1.26,h+.018);
    box(q,angels?trim:ink,0,1.45,0,.8,.24,h+.024)
   }
   for(let j=-2;j<=2;j++){
    const [x,z]=side(edge,d*.206*j);
    box(p,cream,x,1.2,z,1.37,2.2,1.73);
    if(angels){
     // Alternating shoulders, sashes and feathered wings on the ten
     // individual sculptures above the parapets.
     const a=turn(p,-k*.52+.12*j,x,2.34,z);
     const tilt=(j%2===0?k:-k)*.16;
     cyl(a,cream,0,.36,0,.64,.72,.51,10);
     cyl(a,trim,0,1.16,0,.59,1.64,.31,10).rotation.z=tilt;
     bead(a,trim,.06,2.03,0,.42,.68,.32).rotation.z=-tilt;
     bead(a,stone,0,2.86,-.083,.344,.36,.32);
     bead(a,trim,.04,2.78,.11,.27,.34,.27);
     for(const h of sides){
      const y=2.01+h*tilt*1.2;
      rod(a,cream,[.29*h,2.26,0],[.56*h,y,.16],.14,.04,6);
      rod(a,trim,[.56*h,y,.16],[.25*h,y+.17,.58],.119,.04,6);
      for(let u=0;u<4;u++){
       const wing=bead(a,u%2?cream:trim,h*(.48+.112*u),2.78-.103*u,-.32,.192,1.1,.155);
       wing.rotation.z=-h*(.31+.172*u)
      }
     }
     rod(a,cream,[-.19,2.1,.62],[.24,1.96,.58],.11,.02,6);
     rod(a,trim,[-.26,1.83,.64],[.32,2.65,.58],.066,.02,6)
    }
    else {cyl(p,bronze,x,3.25,z,.11,4);bead(p,trim,x,5.4,z,.37,.55)}
   }
  }
 })
}

// Aqua Claudia branch to the Palatine, Via del Corso, Piazza di Spagna,
// Augustus’ concentric tomb and the Janiculum ridge above Trastevere.
// https://www.turismoroma.it/en/places/nero-aqueduct
// https://www.turismoroma.it/en/places/barcaccia-fountain
// https://www.turismoroma.it/en/places/mausoleum-augustus
// https://www.turismoroma.it/en/page/lighthouse-centre-rome
// https://turismoroma.it/en/places/fontanone-del-gianicolo-mostra-dellacqua-paola
function antiquities(city,L){
 L('Acquedotto Neroniano',41.88629,12.48811,98,48,p=>{
  for(let i=-5;i<=5;i++){
   const x=9*i,h=i<3?22:13;
   box(p,siena,x,h/2,0,3.38,h,4);
   box(p,0xc4875c,x,7,0,4,.79,4.61);
   if(i===5)break;
   for(let j=0;j<(i<2?2:1);j++){
    const u=group(p,x+4.5,7+j*9,0);
    for(let b=0;b<9;b++){
     const a=PI*(b+.5)/9;
     box(u,b%2?0xba6942:0xd28554,3.54*cos(a),3.54*sin(a),0,1.56,1.66,4.14).rotation.z=a
    }
    box(u,siena,0,5.13,0,9,2.68,4.15);
    box(u,stone,0,6.23,0,9,.51,4.37)
   }
  }
 });
 L('Palazzo Doria Pamphilj',41.89793,12.48103,76,46,p=>{
  palace(p,82,24,29,0xe49663,17,4);
  for(const x of [-32,0,32]){
   const q=group(p,x,0,15);
   for(const k of sides)pillar(q,6*k,1,0,.72,21);
   arch(q,ink,0,.07,.48,6.6,7.1);pediment(q,0,21.7,.67,14,3.69);
   box(q,cream,0,7.5,1,10.68,1.2,3.16);
   for(let i=-5;i<=5;i++)box(q,ink,i*.92,8.66,2.45,.24,1.41,.15);
   box(q,trim,0,9.38,2.45,10,.22,.28)
  }
 });
 L('Fontana della Barcaccia',41.90565,12.48232,258,10,p=>{
  const a=group(p);a.scale.set(11.5,1,7.8);
  cyl(a,trim,0,.72,0,1,1.55,1,22);
  cyl(a,water,0,1.49,0,.92,.18,.92,22,-1.42);
  for(let j=-4;j<=4;j++){
   const x=1.65*j,y=1.76+.14*j*j,z=2.51-.13*j*j;
   for(const k of sides)box(p,cream,x,y,k*z,2,1.37,.81).rotation.z=.22*j;
   box(p,water,x,y-.18,0,1.81,.23,z*2)
  }
  for(const k of sides){
   bead(p,trim,k*7.43,4.46,0,1.39,1.31,1.16);
   rod(p,0x8ffbfa,[k*6.81,4.53,0],[k*4,2.35,0],.24)
  }
 });
 L('Villa Medici',41.90757,12.48216,224,41,p=>{
  palace(p,70,18,26,0xffdfac,15,3);
  for(const k of sides){
   const q=group(p,21*k,18,0);palace(q,12,11,12,trim,3,2);
   cyl(q,tile,0,14,0,9.54,4,.69,4).rotation.y=PI/4;
   for(let j=0;j<4;j++)bead(p,0x2b6d39,k*(27+4*j),10,19,2.53,11+j%2*3,2.53)
  }
  for(const x of [-6,0,6])arch(p,ink,x,7,13.6,4,9.6);
  pediment(p,0,18,13,23,5)
 });
 L('Mausoleo di Augusto',41.90598,12.47708,180,45,p=>{
  for(let i=0;i<3;i++){
   const r=42-i*11;
   cyl(p,i===1?0x995537:0xb76a49,0,i*6+5,0,r,11,r,44);
   cyl(p,0xca9867,0,i*6+10,0,r+.35,1,r+.35,44);
   cyl(p,0x8aaa52,0,i*6+10.45,0,r,.44,r,44);
   for(let j=0;j<24;j++){
    const q=turn(p,j*TAU/24);
    box(q,0x965431,0,i*6+7,r,.94,7,.85);
    if(i===1&&j%2===0)bead(q,0x3f7037,0,21,r-2,2.51,7.61,2.51)
   }
  }
  box(p,stone,0,6,41,13,12,6);arch(p,ink,0,0,44.07,7,9)
 });
 L('San Luigi dei Francesi',41.89998,12.47491,270,25,p=>{
  palace(p,35,22,28,cream,5,2);
  for(let j=-2.5;j<=2.5;j++)pillar(p,j*6.47,0,14.42,.81,22);
  for(const x of [-13,13])for(const y of [3,14])figure(p,x,y,15.32,5.5,trim);
  pediment(p,0,22.52,14,20,5.3);pediment(p,0,8.46,14.3,7.2,2.71)
 });
 L('Palazzo Altemps',41.90103,12.47309,107,27,p=>{
  palace(p,43,18,29,0xd99059,9,3);
  const a=group(p,-14,18,7);
  palace(a,12,11,13,stone,3,2);box(a,tile,0,12,0,14,.74,14);
  for(const k of sides)for(const j of [-1,0,1])arch(turn(a,k>0?0:PI),ink,j*3.8,5.7,6.73,2.77,4.14)
 });
 cityGate(city,'Porta Santo Spirito',city.data.stops.find(v=>v.name==='Borgo').s+40,true);
 const faro=L('Faro del Gianicolo',41.89682,12.46045,57,23,p=>{
  cyl(p,0x547d41,0,5,0,23,14,13,12);
  cyl(p,stone,0,13,0,11,3,11,16);
  cyl(p,cream,0,26,0,5,24,3,18);
  for(const y of [18,36,38])cyl(p,trim,0,y,0,6,1.17,6,20);
  cyl(p,0xffde55,0,42,0,3.76,7,3.76,14,-1);
  for(let j=0;j<8;j++)box(turn(p,j*PI/4),bronze,0,42,3.8,.43,7,.44);
  cyl(p,bronze,0,47,0,5,3.1,.9,18);bead(p,gold,0,49,0,.81)
 });
 const light=group(faro,0,42*1.42*1.22,0);ball(light,0xfffcdc,0,0,0,6,6,6,-1,9);
 batch(light);light.moving=true;city.events.push(t=>light.scale.setScalar(.96+.32*sin(t*5)));
 L('Monumento a Garibaldi',41.89183,12.46178,48,23,p=>{
  cyl(p,0x709347,0,9,0,50,21,21,12);
  for(let i=0;i<4;i++)box(p,i%2?stone:trim,0,20+i*2,0,23-3*i,2.5,17-i*2);
  box(p,plinth,0,31,0,11,11,8);
  for(const k of sides)for(const x of [-4,3])rod(p,bronze,[x,42,k*1.5],[x+k,36,k*1.83],.97);
  bead(p,bronze,0,42,0,7.3,3.04,2.92);bead(p,bronze,5,45,0,2.1,4,1.96).rotation.z=-.4;
  bead(p,bronze,7.33,47.54,0,3.42,1.8,1.47).rotation.z=-.38;figure(p,-1,43,0,9.5,bronze)
 });
 const paola=L('Fontana dell’Acqua Paola',41.89198,12.46514,63,29,p=>{
  box(p,stone,0,12,0,51,24,6);
  for(let i=-2;i<=2;i++){
   const x=10*i;
   arch(p,0x88553f,x,2,3.1,8.92,Math.abs(i)===2?13:17);
   rod(p,0x90f7f6,[x,6,3.3],[x,1,8.1],1.39);
   bead(p,0xdbffff,x,1.68,8.2,2.32,.8,1.56)
  }
  for(let i=-2.5;i<=2.5;i++)pillar(p,i*10,0,4,.97,20);
  box(p,trim,0,20,3,53,1.16,5);
  box(p,cream,0,25,1,31,9,5);
  for(let j=0;j<5;j++)slab(p,plinth,0,22.14+j*1.09,3.61,24-j%3,.44);
  pediment(p,0,29.43,2,35,4.5);
  const a=group(p,0,0,5);a.scale.set(24,1,10);
  cyl(a,trim,0,.64,0,1,1.3,1,32);cyl(a,water,0,1.33,0,.94,.22,.94,32,-1.42)
 });
 spray(city,paola,1.42,5.56,1.69);
 L('Santa Maria in Trastevere',41.88946,12.46982,70,34,p=>{
  palace(p,32,19,38,0xcb7949,5,3);
  pediment(p,0,19.61,19,34,6);
  slab(p,0xdb9932,0,13.79,19.32,31,5.5);
  for(let j=-5;j<=5;j++){
   figure(p,j*2.7,14.34,19.55,4.23,j%2?bronze:trim);
   if(j%2===0)pillar(p,j*2.73,0,24,1,8.7)
  }
  box(p,stone,0,9,22,33,1.17,7);
  const a=group(p,14,0,9);palace(a,8,34,8,siena,2,6);
  for(let j=0;j<4;j++){
   const g=turn(a,j*PI/2);
   for(let k=-1;k<=1;k++)arch(g,ink,k*2.26,28.7,4.29,1.78,4.37)
  }
  cyl(a,tile,0,37.3,0,7,4.9,0,4).rotation.y=PI/4
 });
 // https://www.turismoroma.it/en/places/monte-citorio-obelisk
 L('Montecitorio',41.90111,12.47871,237,53,p=>{
  for(let j=-2;j<=2;j++){
   const g=turn(p,j*.091,j*19.5,0,Math.abs(j)*-2);
   palace(g,19.7,j===0?26:22,18,0xe5a471,4,4);
   if(!j){
    box(g,trim,0,31,5,11,10,8);
    cyl(g,ink,0,30,9.21,3.57,.36,3.57,14).rotation.x=PI/2;
    cyl(g,0xfff1ca,0,30,9.56,3.11,.23,3.11,14).rotation.x=PI/2;
    rod(g,ink,[0,30,9.77],[0,32.71,9.77],.21);rod(g,ink,[0,30,9.77],[1.7,29.4,9.77],.21);
    pediment(g,0,36,8,13,3.73)
   }
  }
  obelisk(group(p,0,0,28),32)
 });
 // https://turismoroma.it/en/places/church-santa-maria-della-pace
 L('Santa Maria della Pace',41.89954,12.47102,338,18,p=>{
  palace(p,28,19,17,cream,5,2);
  drum(p,0,18,-1,9.12,tile,trim);pediment(p,0,20,9,21,4);
  for(let i=-4;i<=4;i++){
   const a=.35*i;
   pillar(p,10*sin(a),0,8+10*cos(a),.64,8)
  }
  cyl(p,trim,0,8.67,8,10.81,1.53,10.81,20);
  cyl(p,stone,0,9.76,8,11,.67,11,20)
 });
 // The raised Passetto parallels the avenue on the north side.
 // https://www.turismoroma.it/en/places/passetto-di-borgo
 L('Passetto di Borgo',41.90332,12.46178,173,113,p=>{
  for(let i=-11;i<=11;i++){
   const x=i*9.61;
   box(p,0xb66a44,x,7.4,0,9.63,14.91,5);
   box(p,stone,x,14.88,0,9.71,.73,5.76);
   for(let k=-1;k<=1;k++)box(p,cream,x+3.21*k,16,0,1.95,2,5);
   if(i%4===0){
    arch(p,0xe19d67,x,0,2.53,7.4,11.56);
    arch(p,0x563635,x,0,2.64,6.01,10.85)
   }else slab(p,ink,x,10.63,2.62,.81,2.86)
  }
 });
 // The island is tiny after compression. Use a narrow campanile and
 // nave aligned with its long axis, keeping both banks visible.
 city.landmark('San Bartolomeo all’Isola',41.89071,12.47579,196,18,p=>{
  palace(p,27,16,11,0xf0c79b,5,2);
  pediment(p,0,17,6,24,5);
  const q=group(p,8,0,0);palace(q,7,34,7,0xb76134,2,6);
  for(let k=0;k<4;k++)for(let j=-1;j<=1;j++)arch(turn(q,k*PI/2),ink,j*2,29,3.91,1.44,3.76)
 });
 flypast(city)
}
function spray(city,p,width,pitch,y){
 const pool=group(p);pool.scale.set(width,1.22*width,width);
 const droplets=[];
 for(let i=0;i<3;i++){
  const f=group(pool);
  for(let j=-3;j<=3;j++)ball(f,i?0xdcffff:0x7ceeed,j*pitch,0,0,.36,.7,.38,-1,6);
  batch(f);f.moving=true;f.range=130;droplets.push(f)
 }
 city.events.push(t=>droplets.forEach((f,i)=>{
  const u=(t*1.34+i/3)%1;
  f.position.set(0,y+u*(1-u)*18.72,2.42+4.69*u)
 }))
}
// Tricolour flypast on the approach to Piazza Venezia. Tie its first
// pass to the driver so both fast and slow players get the full display.
function flypast(city){
 const s=city.data.stops.find(v=>v.name==='Piazza Venezia').s;
 const f=frame(s-125),wing=group(city.root);
 wing.rotation.y=f.yaw;wing.name='Frecce Tricolori';
 for(let j=-1;j<=1;j++){
  const paint=[0x09bb52,0xfffffd,0xe52638][j+1];
  const jet=group(wing,-Math.abs(j)*8,j*6.64,0);
  ball(jet,0x133989,0,0,0,8.3,1.36,1.45,.3,10);
  ball(jet,0x79c9f2,2,1,0,3.1,1.09,.95,.3,8);
  for(const k of sides){
   faces(jet,0x2446a3,[[4,0,0],[-4,0,8*k],[-6,0,8*k],[-4,0,0]],[0,1,2,0,2,3]);
   rod(jet,paint,[-4,0,8*k],[-6,0,8*k],.37);
   rod(jet,0x153578,[-5,0,0],[-7,0,k*3.81],.68)
  }
  faces(jet,0x214684,[[-4,0,0],[-8,0,0],[-8,3.5,0]],[0,1,2]);
  cyl(jet,paint,-98,0,0,2.27,180,.91,8,-1).rotation.z=PI/2
 }
 batch(wing);wing.moving=true;wing.range=525;
 city.events.push((t,q)=>{
  const d=(q?.s??0)-(s-316);
  wing.visible=d>-72&&d<268;
  if(wing.visible)wing.position.copy(f.at((d-96)*1.53,39+.023*d)).addScaledVector(f.dir,103-.28*d)
 })
}
