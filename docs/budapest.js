// Chain Bridge and Liberty Bridge use the measured road tangent for
// every hanger. The slightly bent racing approach clears both portals.
// https://visithungary.com/en/places-to-go/attractions/liberty-bridge.html
// https://www.budapestinfo.hu/en/parliament
// https://www.budapestinfo.hu/en/matthias-church-1
// https://ligetbudapest.hu/en/heroes-square
import {PI,TAU,box,rod,cyl,group,faces,batch,ring,ball} from './render.js';
import {frame,point} from './track.js';
import {stone,trim,plinth,bronze,ink,glass,cream,gold,tile,slate,sides,turn,slab,bead,arch,crown,pediment,pillar,figure,drum,palace,cityGate} from './romeforms.js';
const {sin,cos}=Math,ivory=0xfff3dc,iron=0x20584d,verdigris=0x468c73,
 ruby=0x993240,patina=0x26786e,ochre=0xe8ad54,pearl=0xeddbbc,steel=0x3e5257;
function lion(p){
 box(p,plinth,0,.9,0,2.26,1.62,4.5);
 box(p,cream,0,1.71,0,2.45,.28,4.69);
 bead(p,cream,0,2.42,-.3,.81,.66,1.56);
 bead(p,stone,0,2.95,.87,.79,.96,.73);
 for(let i=0;i<13;i++){
  const a=i*TAU/13;
  bead(p,i%3?cream:stone,.66*sin(a),2.99+.73*cos(a),1.19,.18,.28,.24).rotation.z=-a
 }
 bead(p,trim,0,3.08,1.21,.6,.57,.55);
 for(const k of sides){
  bead(p,cream,k*.42,2.06,1.13,.32,.31,1.03);
  bead(p,cream,k*.5,3.49,1.29,.19,.22,.12);
  bead(p,0x685542,k*.25,3.13,1.73,.065,.082,.059);
  bead(p,cream,k*.28,3.24,1.73,.175,.057,.1).rotation.z=k*.18;
  for(let j=-1;j<=1;j++)bead(p,trim,k*.42+j*.13,2.04,2.07,.071,.12,.159)
 }
 bead(p,trim,0,2.9,1.63,.36,.29,.33);
 bead(p,plinth,0,3.02,1.94,.16,.09,.079)
}
function crest(p){
 for(const k of sides){
  const f=turn(p,k<0?PI:0);
  box(f,ruby,0,0,.02,1.31,1.51,.13);
  for(let i=0;i<3;i++)slab(f,ivory,-.31,i*.41-.58,.097,.69,.22);
  box(f,ivory,.31,.09,.095,.093,.93,.025);
  for(const h of [0,.32])box(f,ivory,.31,h,.096,.48,.11,.025);
  bead(f,iron,.31,-.55,.099,.32,.25,.11);
  bead(f,gold,0,.89,.1,.76,.32,.24);
  box(f,gold,0,1.31,.1,.11,.38,.12).rotation.z=.49
 }
}
function gate(p){
 const sand=0xe3c99e,light=0xf9e8c7;
 // Real openings under the stone arch. The inner edge rises from the
 // racing clearance line, with a ring of individual keystones.
 for(const k of sides){
  box(p,plinth,k*10.4,2.09,0,4.2,16,6.39);
  box(p,sand,k*10.48,10,0,4.3,16,6);
  for(const y of [.34,2.48,9,16.52])box(p,light,k*10.53,y,0,4.55,.45,6.71);
  for(const h of sides){
   for(let j=0;j<14;j++)slab(turn(p,h===1?0:PI),0xc7a982,k*10.48,j+2.57,3.015,4.16,.056)
  }
 }
 for(let j=0;j<24;j++){
  const a=PI*j/24,b=PI*(j+1)/24;
  for(const k of sides){
   const v=(a,r,z=3.03*k)=>[r*cos(a),8.47+r*sin(a),z],A=v(a,8.46),B=v(b,8.46);
   faces(p,sand,[A,B,[B[0],18.06,A[2]],[A[0],18.06,B[2]]],[0,1,2,0,2,3],.04);
   const z=3.21*k;
   faces(p,j%3?light:cream,[v(a,8.46,z),v(b,8.46,z),v(b,9.56,z),v(a,9.56,z)],[0,1,2,0,2,3],.06)
  }
  const v=(a,z)=>[8.46*cos(a),8.47+8.46*sin(a),z];
  faces(p,plinth,[v(a,-3.1),v(b,-3.1),v(b,3.1),v(a,3.1)],[0,1,2,0,2,3],.02)
 }
 box(p,sand,0,19.4,0,25.21,3.16,6.23);
 for(const y of [18.06,20.64])box(p,light,0,y,0,26.12,.57,7.17);
 for(let j=-12;j<=12;j++)box(p,cream,j,20.11,0,.6,.47,6.87);
 for(const k of sides){
  const f=turn(p,k<0?PI:0,0,18.97,k*3.73);
  bead(f,trim,0,0,0,1.78,1.84,.54);crest(group(f,0,0,.53));
  for(let j=1;j<15;j++)for(const h of sides)slab(f,plinth,h*(2+j*.55),-.21,.01,.27,.49)
 }
}
function turul(p){
 bead(p,steel,0,0,0,.37,.75,.39);
 bead(p,steel,0,.64,.14,.32,.3,.32);
 bead(p,gold,0,.57,.47,.16,.13,.23);
 for(const k of sides){
  bead(p,steel,.85*k,.47,0,1.12,.32,.38).rotation.z=k*.54;
  for(let j=0;j<4;j++)bead(p,steel,(1.4+j*.17)*k,.77+j*.19,0,.41,.13,.27).rotation.z=k*(.23+j*.17)
 }
}
function bridges(city){
 for(const b of city.data.bridges)city.bridge(b.name,(p,d)=>{
  const chain=b.name==='Széchenyi lánchíd',h=d/2,pier=d*(chain?.278:.257);
  const f=frame(b.s),xAt=z=>point(b.s-z).sub(f.pos).dot(f.right);
  for(const k of sides){
   const z=k*pier,g=group(p,xAt(z),0,z);
   if(chain){
    gate(g);
    for(const r of sides)lion(turn(p,k===1?0:PI,xAt(k*h)+r*10.21,0,k*(h-1.5)))
   }else{
    for(const r of sides){
     const q=group(g,r*9.76,0,0);
     box(q,iron,0,5.7,0,1.86,24.7,2.76);
     box(q,verdigris,0,9.25,0,1.97,16.3,1.6);
     for(const y of [1,11,17.7])box(q,iron,0,y,0,2.32,.81,3.12);
     cyl(q,iron,0,19,0,1.54,2.3,.48,4).rotation.y=PI/4;
     bead(q,gold,0,20.16,0,.48);turul(group(q,0,21.12,0));
     rod(g,iron,[r*9.75,9.41,0],[r*5.78,14.41,0],.41,.12,6);
     rod(g,verdigris,[r*9.75,17.9,0],[0,14.43,0],.41,.12,6)
    }
    for(const y of [13.6,15.2])box(g,iron,0,y,0,19.55,.46,1.53);
    for(let j=-6;j<6;j++)rod(g,verdigris,[j*1.57,13.6,0],[(j+1)*1.57,15.22,0],.19,.13,5);
    for(const r of sides)crest(turn(g,r===1?0:PI,0,14.64,r*.92))
   }
  }
  const top=z=>{
   const a=Math.abs(z);
   if(a>pier)return (chain?15.4:16.7)-(a-pier)/(h-pier)*(chain?14.2:15.35);
   return chain?3.89+11.51*(a/pier)**2:3.17+13.53*(a/pier)**1.6
  };
  for(const k of sides){
   const v=(z,y)=>[xAt(z)+k*9.79,y,z];
   for(const [lo,hi,n] of [[-h,-pier,10],[-pier,pier,24],[pier,h,10]])for(let j=0;j<n;j++){
    const z=lo+(hi-lo)*j/n,q=lo+(hi-lo)*(j+1)/n,a=top(z),b=top(q);
    for(const y of [.6,1.42])rod(p,iron,v(z,y),v(q,y),y>1?.14:.29,.08,5);
    rod(p,iron,v(z,.42),v(z,a),chain?.102:.179,.09,5);
    for(const y of [0,-.57])rod(p,y?iron:verdigris,v(z,a+y),v(q,b+y),chain?.235:.29,.15,6);
    if(chain){
     const w=v(z,a-.29);
     cyl(p,iron,...w,.43,.48,.43,9).rotation.z=PI/2;
     cyl(p,gold,...w,.12,.5,.12,7).rotation.z=PI/2
    }else{
     rod(p,verdigris,v(z,j%2?1.22:a-.55),v(q,j%2?b-.55:1.22),.183,.12,5)
    }
   }
  }
 })
}
function roof(p,w,d,y,h){
 // Glazed ridges and staggered polychrome tile diamonds on both pitches.
 const c=[ruby,0x2d806f,0xf9d25f,ivory,0xde7031];
 for(const k of sides){
  const f=turn(p,k>0?0:PI,0,y,0),v=(x,t,b=0)=>[x*w/2,t*h,(1-t)*d/2+b];
  faces(f,0xdb7038,[v(-1,0),v(1,0),v(1,1),v(-1,1)],[0,1,2,0,2,3],.07);
  for(let i=-5;i<=5;i++)for(let j=1;j<=5;j++){
   const x=i/5.6,t=j/6,b=.11;
   faces(f,c[(Math.abs(i)+j)%5],[v(x-.082,t,b),v(x,t-.156,b),v(x+.082,t,b),v(x,t+.156,b)],[0,1,2,0,2,3],.1)
  }
  crown(turn(p,k*PI/2,k*w/2,y,0),cream,0,0,0,d,h);
  box(f,patina,0,0,d*.5,w+1,.76,.84)
 }
}
function turret(p,x,y,z,r,h,cap,c=cream){
 const u=group(p,x,y,z);
 cyl(u,c,0,h/2,0,r,h,r,8);
 cyl(u,trim,0,h*.76,0,r*1.12,h*.066,r*1.12,8);
 cyl(u,trim,0,h,0,r*1.14,h*.057,r*1.14,8);
 for(let i=0;i<8;i++)arch(turn(u,TAU*i/8),ink,0,.475*h,r+.035,r*.43,h*.23,.38);
 cyl(u,cap,0,h+r*1.72,0,r*1.23,r*3.44,.14,8);
 bead(u,gold,0,h+r*3.52,0,r*.13)
}
function matthias(p){
 palace(p,45,23,21,ivory,9,2,slate);
 roof(p,46,23,24,16);
 turret(p,-18,0,9,6.7,54,slate,ivory);
 turret(p,18,0,9,4.15,25,0xd8764b,ivory);
 for(let i=-2;i<=2;i++){
  const x=i*6.6;
  arch(p,glass,x,6.4,10.86,4.62,14.8,.86);
  box(p,trim,x,12,11,.32,10,.29);
  box(p,ivory,x+3.31,11.3,11.54,.94,23.5,2.7);
  cyl(p,cream,x+3.31,26,11.56,1.32,6,0,4)
 }
 for(let j=0;j<4;j++)turret(turn(p,PI*j/2,-18,0,9),4.83,39,4.84,1.46,12.2,cream,trim)
}
function bastion(p){
 // Seven white turrets of Fisherman's Bastion.
 for(let j=-3;j<=3;j++){
  const x=j*14.66,z=2.16*Math.abs(j);
  turret(p,x,0,z,5.29,j%3?14:20,0xe5d5b3,ivory);
  if(j<3){
   const g=group(p,x+7.33,0,z);
   box(g,pearl,0,6,0,11,12,6);box(g,trim,0,12.02,0,11.2,.83,6.83);
   for(const k of sides)for(const h of sides)arch(turn(g,k>0?0:PI),ink,h*2,4,3.02,3,6.46)
  }
 }
}
function buda(p){
 box(p,0xa88164,0,10,0,157,20,49);
 for(const k of sides){
  box(p,cream,0,20,0,159,2,51);
  for(let j=-12;j<=12;j++)arch(turn(p,k>0?0:PI),0x66483a,j*6,2,24.55,3.5,12)
 }
 const g=group(p,0,21,0);
 palace(g,147,24,31,0xe5bc89,25,4,patina);
 for(const x of [-62,0,62]){
  const f=group(g,x,0,0);palace(f,25,27,45,cream,5,4,verdigris);
  for(const k of sides)pediment(turn(f,k>0?0:PI),0,27,22.96,26,6)
 }
 drum(g,0,29,0,15,0x328572,cream)
}
function parliament(p){
 // The red drum, 16 radial stone ribs, twin spires and long stepped
 // symmetrical wings read both from Kossuth tér and across the river.
 palace(p,209,23,29,pearl,39,3,ruby);
 box(p,0xb03943,0,26.64,0,204,5,27);
 for(const k of sides){
  const f=turn(p,k>0?0:PI);
  for(let i=-17;i<=17;i++){
   const x=i*5.65;
   box(f,ivory,x+2.8,13.7,15.1,.85,28,1.69);
   arch(f,glass,x,12,14.81,3.24,9,.94);
   crown(f,ivory,x,23.4,15.7,5.8,i%2?5.1:6.9);
   cyl(f,pearl,x+2.83,30,15.18,1.1,7.21,0,4)
  }
  for(const x of [-95,-48,0,48,95]){
   const g=group(f,x,0,16),big=x===0;
   palace(g,big?37:23,29,21,ivory,big?7:5,3,ruby);
   crown(g,ruby,0,29.41,10.73,big?32:21,11);
   for(const h of sides){
    turret(g,h*(big?15:10),0,9,big?3.38:2.11,big?54:38,slate,ivory);
    rod(g,trim,[h*(big?15:10),29.43,11],[0,41.8,11],.59,.1,5)
   }
   for(let j=-2;j<=2;j++)arch(g,glass,j*3,15,10.73,2.57,11,.84);
   arch(g,ink,0,.23,10.73,6.4,12,.85)
  }
 }
 for(const k of sides){
  const f=turn(p,k*PI/2,k*104,0,0);
  palace(f,43,25,18,cream,7,3,ruby);
  for(const h of sides)turret(f,h*19,0,9,3,32,ruby,ivory);
  pediment(f,0,25,10,30,9)
 }
 drum(p,0,32,0,23.5,ruby,cream);
 for(let j=0;j<16;j++)cyl(turn(p,j*TAU/16),trim,0,50,23,1.61,21,0,6)
}
function liberty(p){
 // A wooded escarpment and the palm leaf silhouette above Gellért hill.
 const g=group(p);g.scale.set(133,1,87);
 cyl(g,0x638543,0,22,0,1,52,.48,20);cyl(g,0x88a152,0,51,0,.49,6,.35,20);
 for(let j=0;j<43;j++){
  const a=j*2.4,r=.51+(j%8)*.064;
  bead(p,j%3?0x4a8035:0x748d3d,127*r*sin(a),47*(1.1-r)*1.9,86*r*cos(a),13,12,12)
 }
 box(p,plinth,0,54,0,53,7,24);
 box(p,cream,0,66,0,9,20,9);
 figure(p,0,76,0,14,bronze);
 for(const k of sides)rod(p,bronze,[k*1.24,85,0],[k*5,94,0],.77);
 bead(p,bronze,0,94,0,10,1.64,1.38).rotation.z=.13
}
function market(p){
 palace(p,62,17,32,0xc66839,11,2,patina);
 roof(p,63,34,18,15);
 for(const k of sides){
  const f=turn(p,k>0?0:PI);
  crown(f,0xc86b40,0,16,17,27,14.6);
  arch(f,glass,0,7,17.1,19,17.4);
  for(let j=-3;j<=3;j++)box(f,iron,j*2.52,14.11,17.22,.49,j%3?16:13,.5);
  for(let j=-1;j<=1;j++)arch(f,ink,j*6.2,0,17.55,5.67,7);
  box(f,cream,0,7.1,17.39,21,.88,1.27);
  for(const r of sides)turret(f,r*25,0,13,3.33,23,patina,0xc86b40)
 }
}
function synagogue(p){
 palace(p,34,23,23,0xd48556,9,3,ruby);
 for(let j=0;j<11;j++)box(p,ochre,0,1.7+j*2,0,34.16,.58,23.24);
 for(const k of sides){
  const x=k*14.4;
  cyl(p,cream,x,18,11,4.09,36,4.09,8);
  for(let j=1;j<=12;j++)cyl(p,0xc77943,x,j*2.7,11,4.17,.82,4.17,8);
  for(let j=0;j<8;j++)arch(turn(p,TAU*j/8,x,0,11),ink,0,24,4.13,1.73,8);
  bead(p,0x45354a,x,39,11,4.53,5.11,4.53);
  cyl(p,gold,x,44,11,2,4.62,0,12);
  bead(p,gold,x,46.45,11,.66)
 }
 arch(p,ink,0,0,11.75,9.44,10);
 for(let j=0;j<12;j++){
  const u=group(p,0,16.3,11.82);u.rotation.z=j*PI/6;
  bead(u,glass,0,2.93,0,.63,1.91,.31)
 }
 crown(p,ochre,0,23,11.5,24,5.3)
}
function monument(p){
 pillar(p,0,4,0,2,34,trim);figure(p,0,38,0,5.66,bronze,true);
 cyl(p,cream,0,2.2,0,10.63,4.6,10.63,16);
 for(let j=-3;j<=3;j++){
  const g=turn(p,j*.68);bead(g,bronze,0,6.37,7.93,1.41,1.55,2.65);figure(g,0,7,8,3.3,bronze)
 }
 for(const k of sides){
  for(let j=0;j<7;j++){
   const a=.26+j*.177,f=turn(p,-k*a,k*41*sin(a),0,-41*cos(a));
   box(f,pearl,0,1.6,0,7.56,3.2,6);
   box(f,trim,0,15,0,7.77,2.51,6.23);
   pillar(f,-3.17,3.16,1.2,.94,11);pillar(f,3.17,3.16,1.2,.94,11);
   figure(f,0,3.1,0,5.3,bronze);
   if(j%6===0)figure(f,0,16.1,0,5,bronze)
  }
 }
}
function museum(p){
 palace(p,66,21,30,cream,15,3,slate);
 box(p,stone,0,1.91,17,39,4,23);
 box(p,cream,0,21,21,40,2,14);
 for(let j=-3.5;j<4;j++)pillar(p,j*4.7,4,26,1.09,17,trim);
 pediment(p,0,22,27,42,9)
}
function cathedral(p){
 palace(p,47,30,38,cream,9,4,verdigris);
 drum(p,0,37,0,20,patina);
 for(const k of sides){
  const g=group(p,k*21,0,16);palace(g,11,48,12,cream,2,5,slate);
  arch(g,ink,0,34,6.27,5.71,11);
  drum(g,0,49,0,5.24,patina);
  cyl(g,ivory,0,28.5,6.1,2.3,.47,2.3,16).rotation.x=PI/2
 }
 for(let i=-2.5;i<=2.5;i++)pillar(p,i*5.34,.1,25,1.29,28);
 arch(p,ink,0,0,19.04,9.33,16.55);
 pediment(p,0,29,25,36,9)
}
export function budapest(city){
 // The street frontage stays in game scale. Preserve the visibility of
 // the skyline above the foreground houses in the compressed city.
 const L=(name,lat,lon,angle,r,build)=>{
  const wide=name==='Millennium Monument'?1.11:name==='Rudas fürdő'?.97:name==='Gellért-hegy'||name==='Országház'?1.08:r>65?1.31:name==='Halászbástya'?1.13:1.58;
  return city.landmark(name,lat,lon,angle,r,p=>{
   const g=group(p);
   g.scale.set(wide,wide*(r>65?1.41:1.28),wide);build(g)
  })
 };
 bridges(city); cityGate(city,'Bécsi kapu',city.data.stops.find(v=>v.name==='Bécsi kapu').s,false);
 pestBoulevards(city,L);
 // https://budapestinfo.hu/en/gresham-palace
 L('Gresham-palota',47.49989,19.04862,255,37,p=>{
  palace(p,69,26,24,0xdbbc96,15,5,slate);
  for(const x of [-26,26]){
   const f=group(p,x,0,10);palace(f,11,27,11,cream,3,4,patina);
   cyl(f,slate,0,30,0,8.45,7,3.52,4).rotation.y=PI/4;
   bead(f,gold,0,34,0,.82)
  }
  arch(p,cream,0,0,12.22,25,31.44);arch(p,patina,0,0,12.26,22,29.55);
  arch(p,glass,0,0,12.32,19,27.8);
  for(let i=-3;i<=3;i++)box(p,patina,i*2.61,12.63,12.43,.41,25,.72);
  for(let j=1;j<=4;j++)box(p,cream,0,5.6*j,12.56,19,.65,.94);
  for(let j=-1;j<=1;j++)arch(p,ink,j*5.77,0,12.63,5.32,7.56)
 });
 L('Szent Anna-templom',47.50564,19.03797,340,21,p=>{
  palace(p,26,22,27,0xe5b87c,5,3,patina);
  for(const k of sides){
   palace(group(p,k*9,0,12),7,33,7,cream,1,4,patina);
   drum(p,k*9,33,12,4.51,patina);
   cyl(p,ivory,k*9,29,15.6,1.67,.28,1.67,14).rotation.x=PI/2
  }
  pediment(p,0,24,15,13,6.4)
 });
 L('Halászbástya',47.50215,19.03498,76,45,bastion);
 L('Mátyás-templom',47.50189,19.03416,232,28,matthias);
 L('Budavári Palota',47.49616,19.03963,69,77,buda);
 L('Várkert Bazár',47.49432,19.04225,112,44,p=>{
  palace(p,84,14,12,0xc6814e,16,2,patina);
  for(const k of sides)palace(group(p,k*37,0,0),12,21,17,cream,3,3,patina)
 });
 L('Gellért-hegy',47.48689,19.04654,96,130,liberty);
 L('Gellért fürdő',47.48384,19.05192,43,43,p=>{
  palace(p,76,27,22,0xeab982,14,4,verdigris);
  drum(p,0,26,0,11.9,verdigris);
  for(const k of sides)turret(p,k*34,0,9,5,31,patina)
 });
 L('Nagyvásárcsarnok',47.48702,19.05891,314,36,market);
 L('Magyar Nemzeti Múzeum',47.49130,19.06282,247,38,museum);
 L('Dohány utcai zsinagóga',47.49587,19.06051,290,22,synagogue);
 L('Operaház',47.50283,19.05838,144,33,p=>{
  palace(p,51,24,37,pearl,9,3,patina);
  palace(group(p,0,0,22),33,20,13,stone,5,2,trim);
  for(let j=-3;j<=3;j++)figure(p,j*4.6,21.42,27,3.19,bronze);
  for(const k of sides)for(const h of sides)box(p,cream,k*11+h*5.2,11,28.5,.82,22,2)
 });
 L('Millennium Monument',47.51525,19.07771,226,48,monument);
 L('Vajdahunyad vára',47.51479,19.08315,327,41,p=>{
  palace(p,51,19,27,0xd6a276,8,2,ruby);
  turret(p,-19,0,10,7.17,36,slate,stone);turret(p,23,0,10,4,28,ruby);
  arch(p,ink,0,0,13.93,9.33,13,.84)
 });
 L('Széchenyi fürdő',47.51869,19.08132,153,50,p=>{
  palace(p,90,17,23,ochre,17,3,verdigris);drum(p,0,17,0,12,verdigris);
  for(const k of sides)drum(p,k*34,17,0,6,patina)
 });
 L('Szépművészeti Múzeum',47.51621,19.07691,138,40,museum);
 L('Nyugati pályaudvar',47.51091,19.05679,224,40,p=>{
  box(p,glass,0,13,0,43,26,48);
  crown(p,glass,0,26,24,43,9);
  for(let i=-4;i<=4;i++)box(p,iron,i*4.17,15,24.39,.61,33-Math.abs(i),1);
  for(const k of sides){
   rod(p,steel,[k*22,26,24],[0,35,24],.66);
   palace(group(p,k*28,0,0),17,23,50,0xcf875f,4,3,patina)
  }
 });
 L('Országház',47.50718,19.04588,279,113,parliament);
 L('Szent István-bazilika',47.50087,19.05398,275,37,cathedral)
}

// The funicular overlooks Clark Ádám tér. Two cars with three staggered
// cabins counterbalance one another along the hillside above the square.
// https://budapestinfo.hu/en/this-city-is-on-track
function funicular(city){
 const p=city.landmark('Budavári Sikló',47.49789,19.03838,78,58,q=>{
  const g=group(q);g.scale.set(1.22,1.15,.84);
  // The ramp and the earth below it slope towards the bridge.
  for(let i=0;i<24;i++){
   const y=53-2.18*i,z=4*i-46;
   box(g,i%2?0x778d52:0x789754,0,y/2,z,37,y,4.23);
   for(const k of sides)if(i%3===0)bead(g,i%2?0x507836:0x35603a,k*16,y+2,z,6,7.45,6.7)
  }
  const bed=group(g,0,29.1,0);bed.rotation.x=.498;
  box(bed,0x905f46,0,0,0,24,1.84,108);
  for(let i=-21;i<=21;i++)box(bed,0x67453a,0,.98,i*2.5,22,.41,.76);
  for(const k of sides){
   box(bed,stone,k*11.66,1,0,1.9,3.4,108);
   for(const j of sides)box(bed,steel,k*5.15+j*2.31,1.47,0,.5,.67,108)
  }
  const upper=group(g,0,54,-51);
  palace(upper,27,9,13,cream,5,1,patina);
  for(const k of sides){
   box(g,cream,k*12,6.3,48,1.74,12.6,6.73);
   box(g,stone,k*12,13.3,48,2.36,1.56,7.42)
  }
  box(g,iron,0,14.1,48,28,1.45,6.73)
 });
 const g=group(p);g.scale.set(1.22,1.15,.84);
 const cars=sides.map(k=>{
  const trolley=group(g,k*5.15,0,0);
  for(let i=-1;i<=1;i++){
   const q=group(trolley,0,5.71-i*2.5,i*4.61);
   box(q,0xa33025,0,0,0,8,5.38,4.5);
   box(q,glass,0,2.51,0,7.52,3.77,4.56);
   box(q,0xffcb62,0,.54,0,8.13,.51,4.79);
   box(q,iron,0,4.62,0,8.64,.79,4.99);
   for(let j=-2;j<=2;j++)box(q,0x923425,j*1.91,2.57,0,.33,3.82,4.7)
  }
  batch(trolley);trolley.moving=true;trolley.range=325;return trolley
 });
 city.events.push(t=>cars.forEach((c,i)=>{
  const z=38*sin(t*.54)*sides[i];c.position.set(sides[i]*5.15,29-z*.543,z)
 }))
}
// Independent pivots keep the gondolas horizontal on the Erzsébet tér wheel.
// https://www.budapestinfo.hu/en/best-photo-spots-in-budapest
function eye(city){
 const p=city.landmark('Budapest Eye',47.49847,19.05269,123,55,q=>{
  box(q,0x32778c,0,2.1,0,94,4.71,21);
  box(q,trim,0,4.73,0,98,1.27,22);
  for(const k of sides)for(const h of sides){
   rod(q,ivory,[k*26,5,h*9],[0,57,h*6],1.87);
   rod(q,patina,[k*15,5,h*8.8],[0,57,h*6],1.22)
  }
  cyl(q,0x2c8695,0,57,0,6,19,6,20).rotation.x=PI/2;
  for(const h of sides)cyl(q,ivory,0,57,10*h,4.69,1.79,4.69,20).rotation.x=PI/2
 });
 const wheel=group(p,0,57,0);
 for(const h of sides){
  ring(wheel,ivory,0,0,h*3,47,.94,.09,48);ring(wheel,0xa4e6ff,0,0,h*3,43,.61,.12,48);
  for(let j=0;j<24;j++){
   const a=TAU*j/24,b=TAU*(j+.5)/24;
   rod(wheel,ivory,[0,0,h*4.61],[47*sin(a),47*cos(a),h*3],.37,.05,4);
   for(const k of sides)rod(wheel,ivory,[43*sin(b),43*cos(b),h*3],[47*sin(b+k*PI/24),47*cos(b+k*PI/24),h*3],.37,.05,4)
  }
 }
 batch(wheel);wheel.range=400;wheel.moving=true;
 const pod=group(null);
 box(pod,0x2370a0,0,-2.7,0,7.7,5.21,5.98);
 box(pod,ivory,0,-4.72,0,8.11,1.91,6.32);
 box(pod,ivory,0,.26,0,8.26,.94,6.56);
 for(const k of sides)box(pod,ivory,k*3.61,-2,0,.43,4.11,6.24);
 box(pod,ivory,0,-2,0,.39,4.11,6.24);batch(pod);
 const cabins=[];
 for(let j=0;j<24;j++){
  const a=TAU*j/24,g=group(wheel,47*sin(a),47*cos(a),0);
  g.data=pod.data;g.moving=true;g.range=400;cabins.push(g)
 }
 city.events.push(t=>{
  wheel.rotation.z=.21*t;
  for(const q of cabins)q.rotation.z=-wheel.rotation.z
 })
}
// City Park's red and white tethered balloon lifts and descends vertically.
// https://ligetbudapest.hu/en/the-project/balloonfly
function balloon(city){
 const p=city.landmark('BalloonFly',47.51754,19.08568,224,27,q=>{
  cyl(q,0x719b46,0,1,0,25,2,24,16);
  cyl(q,stone,0,2,0,18,1.34,18,22);
  for(let j=0;j<14;j++)cyl(turn(q,TAU*j/14),trim,0,3,16,.42,4,.42,6)
 });
 const g=group(p),wire=group(p);
 cyl(wire,ink,0,.5,0,.31,1,.31,5);batch(wire);wire.moving=true;wire.range=445;
 const a=(i,j)=>[25*sin(i*PI/10)*cos(j*PI/20),45+26*sin(j*PI/20),25*cos(i*PI/10)*cos(j*PI/20)];
 for(let i=0;i<20;i++)for(let j=-10;j<10;j++){
  faces(g,i%2?0xf33e28:ivory,[a(i,j),a(i+1,j),a(i+1,j+1),a(i,j+1)],[0,1,2,0,2,3],.11)
 }
 for(let i=0;i<10;i++){
  const angle=i*PI/5;
  rod(g,ink,[8*sin(angle),4,8*cos(angle)],a(i*2,-6),.27)
 }
 cyl(g,0xe53e29,0,2.5,0,7.9,5,8.6,16);cyl(g,trim,0,5.21,0,8.88,1.15,8.85,16);
 batch(g);g.moving=true;g.range=445;
 city.events.push(t=>{
  g.position.y=57+47*sin(.277*t);wire.scale.y=g.position.y
 })
}
// A blue suburban train moves beside Podmaniczky utca between the
// overpass and the train shed at the Western station.
function railway(city){
 const station=city.data.stops.find(v=>v.name==='Nyugati pályaudvar').s;
 const start=frame(station-291).at(23),end=frame(station-66).at(27);
 const d=start.distanceTo(end),yaw=Math.atan2(end.x-start.x,end.z-start.z);
 const base=group(city.root,...start.toArray());base.rotation.y=yaw;
 const way=group(base);
 box(way,0x827972,0,-.16,d*.5,11,.28,d);
 for(let j=0;j<d;j+=1.6)box(way,0x5e4841,0,.034,j,5.65,.22,.49);
 for(const k of sides)box(way,steel,k*1.79,.2,d*.5,.28,.22,d);
 for(let i=0;i<d;i+=22){
  box(way,steel,4.72,4.2,i,.27,8.64,.31);box(way,iron,2,8.43,i,6.84,.28,.41)
 }
 box(way,steel,0,8.28,d*.5,.14,.11,d);
 for(const k of sides)box(way,plinth,k*7.65,4.51,8,2.65,9.51,14);
 box(way,cream,0,10,8,19,2.6,14);
 batch(way);way.name='Nyugati • tracks';way.range=395;
 const train=group(base);
 for(let i=-1;i<=1;i++){
  const car=group(train,0,0,i*19.6);
  box(car,0x1b5891,0,2.89,0,5.1,4.12,18.97);
  box(car,0xf3f5e5,0,4.62,0,5.16,2.4,18.98);
  box(car,0x233241,0,4.28,0,5.18,1.89,19.05);
  box(car,0x1b5891,0,5.93,0,5.2,.55,19.17);
  box(car,0x8dc9dc,0,2.47,0,5.19,.36,19);
  for(let j=-3;j<=3;j++)box(car,ivory,0,4.31,j*2.59,5.22,2,.25);
  for(const k of sides){
   box(car,0xeeac21,0,2.11,k*9.45,5,2.13,.43);
   box(car,0x20394b,0,.71,k*6,4.42,1.15,4.92);
   for(const h of sides)box(car,ivory,1.83*h,2.24,k*9.68,.73,.66,.22,0,-1)
  }
 }
 batch(train);train.moving=true;train.range=320;train.name='Nyugati • train';
 city.events.push((t,q)=>{
  const u=(q?.s??0)-(station-291);
  // Pass the opposite way on each approach, then continue shuttling.
  train.position.z=d*.5+(d*.5-30)*(u>=-120&&u<350?cos(PI*Math.max(0,Math.min(1,(u+34)/(d+27)))):sin(.39*t))
 })
}
function pestBoulevards(city,L){
 funicular(city);eye(city);balloon(city);railway(city);gardenSquares(city,L);
 L('Szilágyi Dezső téri református templom',47.5034,19.03851,237,32,p=>{
  palace(p,37,21,32,0xc27547,5,2);
  roof(p,39,33,22,19);
  turret(p,-13,0,9,6.5,43,0x368279,0xb35833);
  arch(p,glass,4,6,16.22,11,15,.72);
  for(let i=-1;i<=1;i++)box(p,stone,4+3*i,11,16.39,.5,12,.37);
  for(const k of sides)turret(p,k*15,0,-14,3.26,21,patina,stone)
 });
 L('Mária Magdolna-torony',47.50356,19.02865,88,26,p=>{
  palace(p,18,28,19,cream,3,3,slate);
  turret(p,0,24,0,8.61,19,0x468580,ivory);
  for(const k of sides){
   box(p,stone,k*8,11,9,3,23,5);
   arch(p,ink,k*4,16,9.92,5,11,.74)
  }
  arch(p,ink,0,0,9.84,7,13,.95);
  for(let j=0;j<5;j++)pillar(p,13+j*4,0,4,1.2,3+j%3)
 });
 L('Rudas fürdő',47.48955,19.04731,230,32,p=>{
  palace(p,52,15,18,0xead1a9,9,2,slate);
  const a=group(p,6,0,1);
  cyl(a,stone,0,15,0,12,6,12,8);
  ball(a,0x758299,0,18,0,12,9,12,.18,16);
  for(let j=0;j<8;j++)bead(turn(a,TAU*j/8),glass,0,24.32,8.29,.76,.55,.88);
  cyl(p,ivory,-15,16,0,7,2.5,7.8,16);
  cyl(p,0x62dedf,-15,17.37,0,7.14,.24,7.14,16)
 });
 // Four statues at the circular garden crossing on Andrássy út.
 for(const k of sides)L(k>0?'Kodály körönd':'Körönd-palota',47.50972-.00066*k,19.07059+.00088*k,k>0?314:134,42,p=>{
  for(let i=-2;i<=2;i++){
   const a=i*.26,f=turn(p,-a,58*sin(a),0,58*(1-cos(a))-11);
   palace(f,15.7,24,12,k===1?0xdba66f:0xe2cc99,3,4,patina);
   if(!i)pediment(f,0,24,6.61,16,5.63)
  }
  for(const h of sides){
   const g=group(p,21*h,0,12);
   cyl(g,0x699d43,0,.37,0,11,.9,10.81,16);
   box(g,cream,0,3,0,5.21,6,5.21);
   box(g,trim,0,6.44,0,6.38,.86,6.38);
   figure(g,0,6.92,0,8.3,bronze);
   for(let j=0;j<5;j++)bead(g,j%2?0xc43331:0xffc136,3*j-6,1.24,6,1.43,.67,1.47)
  }
 });
 L('Műcsarnok',47.51396,19.07894,313,50,p=>{
  palace(p,72,17,33,0xd88742,11,2,patina);
  for(let j=-2.5;j<=2.5;j++)pillar(p,j*6.1,0,24,1.34,17);
  pediment(p,0,18,25,39,10);
  for(let j=-3;j<=3;j++)figure(p,j*3.3,19.51,25.34,6-Math.abs(j)*1.33,j%2?gold:bronze)
 });
 L('Elefántház',47.51818,19.07704,160,36,p=>{
  palace(p,46,14,21,0xe4b85f,7,2,patina);
  drum(p,-6,14,0,10,0x439c97,ochre);
  cyl(p,cream,19,19,0,3.1,38,2.7,12);
  cyl(p,patina,19,33,0,4.81,3.1,4.81,12);
  cyl(p,patina,19,45,0,3.4,14,.22,12);
  for(const k of sides)drum(p,k*17,13,6,4.4,patina,ochre)
 });
 L('Vígszínház',47.51277,19.05178,206,32,p=>{
  palace(p,48,19,21,0xf3cc83,9,3,patina);
  drum(p,0,18,-2,12,0x546f7e,cream);
  for(const k of sides){
   const f=group(p,k*19,0,9);
   palace(f,11,21,9,cream,3,3,slate);
   cyl(f,slate,0,25,0,8.56,7.45,3.65,4).rotation.y=PI/4
  }
  for(let j=-1.5;j<=1.5;j++)pillar(p,j*6.8,5,12,1.03,15);
  box(p,cream,0,6.18,13,26,1.14,5);
  pediment(p,0,20.5,12,24,4.4)
 })
}

// The jets around Liberty Square rise in a ripple just as the car passes.
// https://www.budapestinfo.hu/en/best-places-for-a-picnic-in-budapest
function gardenSquares(city,L){
 const fountain=city.landmark('Szabadság tér',47.50321,19.05091,122,29,p=>{
  box(p,0x608745,0,.37,0,57,1.11,42);
  box(p,cream,0,1.24,0,47,1.43,35);
  box(p,0x2e8493,0,2,0,43,.33,31);
  box(p,stone,0,2.12,0,31,.35,19);
  for(const k of sides){
   for(let j=-3;j<=3;j++)bead(p,0x47733f,j*8,2.5,k*19,3.9,2.5,2.5);
   for(const h of sides){
    cyl(p,0x55352a,k*25,7,h*19,1,14,1,7);
    bead(p,0x588739,k*25,16,h*19,6.7,8.74,6.7)
   }
  }
 });
 const jets=[];
 for(let j=0;j<5;j++){
  const wave=group(fountain,0,2.11,0);
  for(let i=-1;i<=1;i++)for(const k of sides){
   const x=i*13+(j-2)*2.61;
   cyl(wave,0x78ecff,x,5,k*13,.73,10,.52,5,-1);
   bead(wave,0xd5ffff,x,10,k*13,.93,1.42,.91)
  }
  batch(wave);wave.moving=true;wave.range=165;jets.push(wave)
 }
 city.events.push(t=>jets.forEach((wave,j)=>wave.scale.y=1.4+1.24*sin(t*4.7+j*1.24)));
 L('Sándor-palota',47.4981,19.03668,240,34,p=>{
  palace(p,56,17,24,ivory,11,2,patina);
  for(let j=-2;j<=2;j++)pillar(p,j*5.72,0,12.74,.77,17,trim);
  for(let j=-1;j<=1;j++)arch(p,ink,j*5.2,0,12.85,4.4,6.53);
  box(p,stone,0,7.72,13.35,17,.63,3.44);
  for(let i=-10;i<=10;i++)box(p,iron,i*.8,8.61,14.87,.24,1.32,.28);
  box(p,iron,0,9.29,14.87,16.5,.26,.28);
  pediment(p,0,18,12,24,5);
  cyl(p,trim,0,29,10,.24,17,.23,6);
  for(let j=0;j<3;j++)box(p,[iron,ivory,ruby][j],4.7,32+j*1.78,10,9.55,1.84,.2)
 });
 // A row of villas, trees and the paired gatehouses on Andrássy út.
 L('Hopp Ferenc Múzeum',47.51344,19.07539,139,30,p=>{
  palace(p,33,18,19,0xe0ac72,7,3,patina);
  box(p,cream,0,18,11,22,1.33,5.7);
  for(const k of sides)for(let i=0;i<2;i++)pillar(p,k*(9.36-i*6.23),0,13,.87,18);
  pediment(p,0,18.56,13,23,5);
  for(const k of sides){
   box(p,0x557f34,k*14,.77,17,19,1.84,9);
   for(const h of [10,20]){
    cyl(p,stone,k*h,3,20,.68,6,.71,7);
    cyl(p,slate,k*h,6.82,20,2.5,1.34,.5,4);
    bead(p,glass,k*h,5.52,20,1.02,.66,1.03)
   }
   for(let j=0;j<3;j++)bead(p,0x527938,k*(19+3*j),6,5*j,3.8,7.73,3.8)
  }
 });
 L('Pesti Vigadó',47.49543,19.04889,254,44,p=>{
  palace(p,69,25,22,0xe4c493,11,3,slate);
  for(let i=-2;i<=2;i++){
   const x=10*i;
   arch(p,trim,x,8,11.61,9.3,14.74);arch(p,glass,x,8.71,11.65,8,13);
   for(const k of sides)box(p,cream,x+1.81*k,14,11.8,.37,11,.4);
   figure(p,x,26.1,11,4.45,stone)
  }
  for(const k of sides)turret(p,k*31.6,0,10,3.45,25,patina,stone)
 })
}
