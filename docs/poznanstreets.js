// Poznań's different streetscapes, a working tramway on Grunwaldzka and the
// Maltanka park railway. Geometry is shared by colourway, including the
// cheaper skyline equivalent for buildings beyond shop-reading distance.
import {group,batch,box,cyl,ball,rod,faces,quad,shade,V,PI} from './render.js';
import {frame,point,length,bend} from './track.js';
import {seeded,stamp,ribbonBatch} from './ribbons.js';
import {lettering} from './londonstreet.js';

const both=[-1,1],chalk=0xffefcf,white=0xfffced,glass=0x32516a,iron=0x283547,blue=0x0e487e,
 tile=0x9e422c,copper=0x43776f,brick=0xad533a,zinc=0x536374,gold=0xffbc32,green=0x017943;
const palette=[0xecc586,0xfce5ae,0xc1d6b1,0xdb8f73,0xf2d9ba,0xacc7d3,0xc77155,0xf1cf9a],
 shops=['PIEKARNIA','LODY','APTEKA','ROGALE','KWIATY','KAWA','TARG','BAR MLECZNY'],
 paint=[0x8f3522,0x147681,0x097257,0x843143,0x416343,0x5d4135,0x215484,0x19577b];
const models=new Map();
function model(name,build){
 if(!models.has(name)){
  const p=group(null);build(p);models.set(name,batch(p))
 }
 return models.get(name)
}
function face(p,x,y,z,yaw=0){
 const q=group(p,x,y,z);q.rotation.y=yaw;return q
}
function rect(p,col,x,y,z,w,h){
 const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2;
 quad(p,col,[l,b,z],[r,b,z],[r,t,z],[l,t,z])
}
function gable(p,col,x,y,z,w,h){
 faces(p,col,[[x-w,y,z],[x+w,y,z],[x,y+h,z]],[0,1,2])
}
function roof(p,col,y,rise,w=9,d=5.4){
 for(const j of both){
  quad(p,j>0?col:0x70392e,[-w,y,j*d],[w,y,j*d],[w,y+rise,0],[-w,y+rise,0]);
  faces(p,0xb99073,[[j*(w-.4),y,-d],[j*(w-.4),y,d],[j*(w-.4),y+rise,0]],[0,1,2])
 }
}
function windowBay(p,x,y,z,k,far,sz=1){
 const h=1.97*sz,w=1.45*sz;
 rect(p,chalk,x,y,z,w+.34,h+.31);
 rect(p,k%6===0?0xffca74:k%3?glass:0x466778,x,y,z+.03,w,h);
 if(far)return;
 rect(p,white,x,y,z+.074,.09*sz,h);rect(p,white,x,y+.37,z+.079,w,.104*sz);
 rect(p,0xbd9a73,x,y-h/2-.21,z+.044,w+.49,.16)
}
function shop(p,k,x,y,z,w,far){
 const col=paint[k];
 rect(p,col,x,y+2.07,z,w,4.14);
 for(const i of both){
  const a=x+i*w*.315;
  rect(p,0x19374a,a,y+1.72,z+.082,w*.318,2.34);
  rect(p,0x517b8b,a,y+2.46,z+.1,w*.293,.66);
  if(!far)rect(p,0xabc4b3,a,y+1.74,z+.11,.067,2.16)
 }
 rect(p,0x162b37,x,y+1.51,z+.08,1.67,2.92);
 rect(p,0x64959d,x,y+1.88,z+.11,1.25,1.93);
 if(far)return;
 lettering(p,shops[k],x,y+3.58,z+.16,w*.89,1.08,col,white);
 if(k===2){
  const a=face(p,x+w*.4,y+3.32,z+1.24,PI/2);
  box(p,iron,x+w*.4,y+4.23,z+.83,.082,.11,1.58);
  box(a,green,0,0,0,1.75,.67,.23);box(a,green,0,0,0,.67,1.75,.23);
  box(a,white,0,0,0,1.42,.42,.24);box(a,white,0,0,0,.42,1.42,.24)
 }else if(k%2){
  const n=11;
  for(let i=0;i<n;i++){
   const v=x+((i+.5)/n-.5)*w,c=i%2?white:col;
   quad(p,c,[v-w/2/n,y+3.15,z+.13],[v+w/2/n,y+3.15,z+.13],
    [v+w/2/n,y+2.68,z+1.83],[v-w/2/n,y+2.68,z+1.83]);
   rect(p,c,v,y+2.54,z+1.835,w/n+.013,.31)
  }
 }
}
function rearAndSides(p,floors,base,step,k){
 for(const j of [-1,0,1]){
  const end=face(p,8.76*j,0,j?0:-5.02,j?j*PI/2:PI);
  for(let a=0;a<floors;a++)for(let b=j?-1:-2;b<=(j?1:2);b++){
   const x=b*3.23,y=base+step*a;
   rect(end,(a+b+k)%5===0?0x728395:0x39536a,x,y,.03,1.41,1.88);
   rect(end,chalk,x,y-.97,.075,1.75,.11)
  }
 }
}
// Jeżyce: tiled roof and asymmetrical bay with a copper cap, a gable
// and different balcony or timber ornaments depending on the elevation.
function tenement(p,k,far){
 const col=palette[k],floors=3+k%2,h=floors*3.24+4.46,
  eave=k%3?tile:0x805543,orn=k%3?chalk:0xe7d8b8;
 box(p,col,0,h/2-.33,0,17.5,h+.66,10);
 roof(p,eave,h,3.52);
 box(p,orn,0,h-.12,0,17.86,.43,10.56);
 rearAndSides(p,floors+1,2.64,3.24,k);
 const turret=k%4===0,oriel=k%2?3.45:-3.45;
 for(let i=0;i<floors;i++){
  const y=6.05+3.24*i;
  rect(p,orn,0,y-1.4,5.032,17.5,.12);
  for(let a=-2;a<=2;a++){
   if(a*3.45===oriel||turret&&a===2)continue;
   const x=a*3.45;
   windowBay(p,x,y,5.06,k+i+a,far);
   if(far)continue;
   if(!i)gable(p,orn,x,y+1.11,5.12,1.28,.39);
   if(a*3.45===-oriel&&i%2!==1){
    box(p,orn,x,y-1.26,5.64,3.18,.22,1.59);
    for(const q of [-1,1])rect(p,iron,x,y-.78+q*.41,6.46,3.02,.084);
    for(let j=-4;j<=4;j++)rect(p,iron,x+j*.365,y-.76,6.47,.064,.83);
    for(const j of both){
     box(p,iron,x+j*1.47,y-.37,5.76,.064,.068,1.49);
     box(p,0x205b38,x+j*.89,y-.59,6.49,.73,.35,.22);
     box(p,0xee4b43,x+j*.89,y-.31,6.49,.81,.25,.23)
    }
   }
  }
 }
 box(p,col,oriel,h*.5+2.24,5.84,3.69,h-4.26,1.84);
 for(let i=0;i<floors;i++){
  const y=6.05+3.24*i;
  rect(p,orn,oriel,y-1.36,6.83,3.91,.28);
  for(const j of both)windowBay(p,oriel+j*.875,y,6.78,k+i,far,.87)
 }
 if(k%3){
  gable(p,col,oriel,h-.21,6.83,2.34,3.73);
  for(const j of both)rod(p,eave,[oriel+2.41*j,h-.26,6.86],[oriel,h+3.56,6.86],.17,0,5);
  windowBay(p,oriel,h+.84,6.86,4,true,.67)
 }else{
  box(p,orn,oriel,h-.08,5.85,4.08,.31,2.32);
  cyl(p,copper,oriel,h+1.41,5.47,2.42,3.12,.058,8)
 }
 if(turret){
  cyl(p,col,6.86,h*.5+3.33,4.68,2.16,h-1.72,2.16,8);
  for(let i=0;i<=floors;i++){
   const y=5.89+3.19*i;
   cyl(p,orn,6.86,y-1.12,4.68,2.28,.21,2.24,8);
   for(const a of [-1,0,1,2]){
    const g=face(p,6.86,y,4.68,(a+.5)*PI/4);
    windowBay(g,0,0,2.028,k+i+a,far,.74)
   }
  }
  cyl(p,copper,6.86,h+2.83,4.68,2.55,1.11,1.68,8);
  cyl(p,copper,6.86,h+4.91,4.68,1.71,3.11,.118,8);
  cyl(p,gold,6.86,h+6.83,4.68,.078,1.64,.039,6)
 }
 if(!far){
  for(const j of both)box(p,brick,6.22*j,h+2.81,-.61,.89,3.93,1.39);
  if(k===2||k===5){
   const oak=0x59402f;
   const y=h-1.75;
   rect(p,oak,0,h-.57,5.18,17.4,.13);
   for(let i=-2;i<=2;i++){
    const x=i*3.45;
    if(oriel===x)continue;
    rect(p,oak,x-1.577,y,5.21,.163,2.91);
    for(const j of both)rod(p,oak,[x+j*1.56,y-1.33,5.24],[x+j*.82,y-.42,5.24],.09,.04,4)
   }
  }
 }
 for(const j of both)shop(p,j>0?k:(k+3)%8,4.36*j,0,5.14,8.68,far)
}
// A narrow pair of coloured gabled houses in the Old Town, with stepped
// parapets masking the roofline, and a shop front on each plot.
function townhouse(p,k,far){
 for(const j of both){
  const kind=(k+(j>0?0:3))%8,col=palette[kind],h=kind%2?14.4:11.3;
  const g=group(p,4.39*j,0,0);
  box(g,col,0,h/2-.22,0,8.758,h+.44,10);
  roof(g,tile,h,3.04,4.39,5.07);
  for(let i=0;i<3;i++){
   const w=7.36-i*2.29;
   box(g,col,0,h+i*1.03+.42,4.91,w,1.28,.44);
   box(g,chalk,0,h+i*1.03+1.05,4.91,w+.35,.17,.54)
  }
  windowBay(g,0,h+1.27,5.184,2,true,.68);
  rect(g,chalk,0,h-.06,5.19,8.764,.32);
  for(let i=0;i<(kind%2?3:2);i++){
   for(let a=-1;a<=1;a++)windowBay(g,a*2.58,6.08+i*3.16,5.027,i+k+a,far,.91);
   const side=face(g,4.39*j,6.08+i*3.16,0,j*PI/2);
   for(let a=-1;a<=1;a++)rect(side,glass,a*2.98,0,.04,1.21,1.68)
  }
  shop(g,kind,0,0,5.1,8.56,far)
 }
}
function block(p,k,far){
 const floors=4+k%3,h=floors*2.98+.53,col=[0xdccba9,0xe3d7ce,0xe6e3cf,0xd4dcdb][k%4],stripe=[0x5f978b,0xc49242,0x927969,0xcc744c][k%4];
 box(p,col,0,h/2-.17,0,17.5,h+.36,10);
 box(p,zinc,0,h,0,17.72,.27,10.21);
 rearAndSides(p,floors,1.8,2.98,k);
 for(let i=-2;i<=2;i++){
  const x=3.5*i,balcony=(i+k)%3===0;
  if(balcony)rect(p,stripe,x,h/2,5.02,3.39,h);
  for(let j=0;j<floors;j++){
   const y=j*2.98+1.89;
   windowBay(p,x,y,5.047,i+j+k,far,.88);
   if(!balcony)continue;
   rect(p,chalk,x,y-.91,6.239,3.44,.84);
   if(!far){
    box(p,chalk,x,y-1.29,5.59,3.49,.2,1.29);
    for(const a of both)box(p,chalk,x+1.689*a,y-.23,5.61,.121,2.06,1.17)
   }
  }
 }
 if(!far)box(p,stripe,0,2.96,5.71,3.38,.27,1.44)
}
function villa(p,k,far){
 const h=k%2?5.59:6.68,c=palette[k],r=k%3===0?zinc:tile;
 box(p,c,0,h/2-.27,0,12.73,h+.54,8.26);
 roof(p,r,h,3.11,6.87,4.58);
 box(p,brick,4.56,h+2.86,-1,.97,2.11,1.26);
 for(const a of both)for(const i of [1.75,4.62]){
  windowBay(p,a*3.95,i,4.15,k,far,.88);
  windowBay(face(p,a*6.39,i,-.44,a*PI/2),0,0,.05,k,far,.82)
 }
 rect(p,0x704432,0,1.43,4.156,1.67,2.83);
 box(p,chalk,0,2.91,4.1,2.61,.23,1.61);
 rect(p,glass,0,4.55,4.166,1.13,1.26);
 const rear=face(p,0,0,-4.156,PI);
 for(const a of both)for(const i of [1.81,4.72]){
  windowBay(rear,3.14*a,i,.023,k+1,true,.87);
  const wall=face(p,6.383*a,i,0,a*PI/2);
  for(const j of both)windowBay(wall,j*2.76,0,.038,k+2,true,.74)
 }
 for(const a of both){
  const attic=face(p,6.496*a,h+.791,0,a*PI/2);
  windowBay(attic,0,0,.047,k+3,true,.53)
 }
 if(far)return;
 box(p,0x659745,0,.01,0,17.47,.15,14.16,0,-.95);
 for(const a of both){
  box(p,0x34633d,a*5.02,.67,6.43,7.39,1.39,1.21);
  for(const i of [1.68,8.33])box(p,c,a*i,.91,6.56,.59,1.91,.62);
  for(const i of [2.61,6.61]){
   cyl(p,0x3b7845,a*i,1.59,5.43,.87,3.11,.26,7)
  }
 }
 box(p,0xd2c4a2,0,.125,5.42,2.32,.11,3.63)
}
function works(p,k,far){
 const h=6+k%3,clad=k%2?brick:0xc9cdd1;
 box(p,clad,0,h/2-.17,0,17.5,h+.37,10);
 box(p,zinc,0,h,0,17.76,.5,10.33);
 for(const j of both){
  rect(p,zinc,4.24*j,h*.39,5.021,6.52,h*.73);
  for(let i=1;i<5;i++)rect(p,0x94a6b0,4.24*j,.142*h*i,5.06,6.59,.12);
  rect(p,glass,4.24*j,h-.92,5.079,7.61,.66);
  if(!far){
   for(let k=-2;k<=2;k++)rect(p,chalk,4.24*j+k*1.33,h-.91,5.12,.091,.69);
   box(p,gold,j*7.77,.835,5.61,.21,1.74,.21)
  }
 }
 if(k%2&&far){
  cyl(p,brick,6,h+6,-2,1.16,13,.74,9);
  for(let i=0;i<3;i++)cyl(p,chalk,6,h+10+i,-2,.87,.54,.87,9)
 }
}

// Low-floor, three-section tram inspired by the double-ended Moderus Gamma
// LF04. Each car follows its own tangent so the bellows flex on bends.
function tramCar(p,driving){
 const green0=0x06864c,lemon=0xffcd1c,black=0x122230;
 const nose=driving?4.68:5.01;
 box(p,black,0,.53,0,2.23,.62,nose*2);
 box(p,green0,0,1.14,0,2.41,1.13,nose*2);
 box(p,black,0,2.35,0,2.43,1.79,nose*2);
 box(p,lemon,0,1.38,0,2.475,.182,nose*2+.022);
 box(p,green0,0,3.27,0,2.44,.28,nose*2+.032);
 box(p,lemon,0,3.079,0,2.461,.134,nose*2+.022);
 box(p,0xd0d6c2,0,3.57,0,1.73,.36,6.17);
 for(const d of both){
  const flank=face(p,d*1.231,0,0,d*PI/2);
  for(let a=-3;a<=3;a++){
   const x=a*1.29;
   if(Math.abs(a)===2){
    rect(flank,black,x,1.87,.004,1.26,2.52);
    for(const j of both)rect(flank,0x385467,x+.296*j,2,.026,.506,2.04);
    rect(flank,lemon,x,.655,.029,1.23,.08)
   }else{
    rect(flank,0x38566b,x,2.29,.006,1.18,1.36);
    rect(flank,0x658596,x,2.64,.028,1.18,.35);
    rect(flank,0xedefdc,x,2.92,.037,1.16,.042)
   }
  }
  for(const z of [-3.51,-2.11,2.11,3.51]){
   cyl(p,black,1.036*d,.34,z,.346,.31,.347,8).rotation.z=PI/2;
   cyl(p,zinc,1.2*d,.34,z,.22,.055,.22,8).rotation.z=PI/2
  }
  if(!driving){
   box(p,iron,0,1.97,d*5.33,2.24,2.78,.87);
   for(let i=0;i<4;i++)box(p,zinc,0,1.97,d*(5.06+i*.18),2.29,2.83,.08)
  }
 }
 if(driving){
  const cab=face(p,0,0,-nose,PI);
  box(cab,green0,0,.82,.13,2.36,.88,1.01);
  box(cab,black,0,2.17,.249,2.3,2.12,.53).rotation.x=-.14;
  quad(cab,0x395970,[-1.052,1.56,.633],[1.052,1.56,.633],[1,2.71,.466],[-1,2.71,.466]);
  lettering(cab,'15',0,2.966,.51,1.08,.49,black,lemon);
  for(const j of both){
   box(cab,white,j*.851,1.05,.655,.511,.139,.065,0,-1);
   box(cab,lemon,j*1.099,1.27,.628,.087,.43,.068);
   box(cab,green0,j*1.158,2.28,.21,.14,2.07,.67).rotation.x=-.13
  }
 }else{
  for(const j of both){
   rod(p,iron,[j*.36,3.69,-1.42],[j*.53,4.71,1.4],.067,.06,6);
   rod(p,iron,[j*.53,4.71,1.4],[j*.72,5.85,-.63],.059,.04,6)
  }
  box(p,iron,0,5.85,-.63,1.93,.072,.22)
 }
}
function shelter(p,name){
 const red=0xc22d28;
 box(p,0xcbc3ad,0,.139,0,12.2,.3,3.93);
 box(p,iron,0,3.37,0,6.07,.14,2.49);
 box(p,red,0,3.23,0,6.13,.15,2.51);
 box(p,0x83a6ad,0,1.85,-.951,5.69,2.39,.079);
 for(let j=-1;j<=1;j++)box(p,zinc,j*2.84,1.78,-.826,.11,2.98,.14);
 for(const j of both)box(p,iron,j*1.48,.51,-.16,.13,.91,.17);
 box(p,0xaf6e32,0,.93,-.15,3.82,.136,.577);
 box(p,white,2.143,1.93,-.877,.99,1.291,.11);
 for(let i=0;i<5;i++)rect(p,i===0?blue:zinc,2.143,2.39-i*.22,-.796,.84,.078);
 cyl(p,zinc,4.15,2.37,-.261,.081,4.22,.081,6);
 const blade=face(p,4.15,4.1,-.261,-PI/2);
 box(blade,blue,0,0,0,1.058,1.32,.07);
 rect(blade,white,0,0,.049,.9,1.14);
 rect(blade,blue,0,.064,.061,.567,.67);
 rect(blade,white,0,.119,.084,.427,.277);
 for(const j of both)rod(blade,blue,[.16*j,-.17,.078],[.34*j,-.45,.078],.044,.04,5);
 lettering(p,name,0,3.73,1.156,6.21,.742,white,blue)
}
function tramline(city){
 const {root,geo,free,bridgeAt}=city,segments=[];
 let block=null;
 for(let s=20;s<length-15;s+=4){
  const f=frame(s),[lat,lon]=geo(f.pos);
  // The straight reserved track along Grunwaldzka towards Junikowo.
  const ok=lon>16.850&&lon<16.903&&lat>52.387&&lat<52.408&&
   Math.abs(f.dir.x)>.7&&Math.abs(bend(s))<.024&&!bridgeAt(s,13);
  if(ok){
   if(!block){block={from:s,to:s};segments.push(block)}
   block.to=s
  }else block=null
 }
 const lane=segments.sort((a,b)=>(b.to-b.from)-(a.to-a.from))[0];
 if(!lane||lane.to-lane.from<95)return;
 const {from,to}=lane,side=frame(from+15).dir.x<0?-1:1;
 // Keep a single reserved track on the south side of the boulevard.
 const x=side*10.98;
 let a=frame(from);
 for(let s=from;s<to;s+=88){
  const slab=ribbonBatch(root,346);
  for(let d=s;d<Math.min(s+88,to);d+=2){
   const b=frame(d+2),strip=slab.between(a,b);
   strip(x-1.76,x+1.76,.252,.252,0x77934e,-.95);
   for(const j of both){
    const rx=x+j*.719;
    strip(rx-.136,rx+.136,.266,.266,iron);
    strip(rx-.062,rx+.062,.274,.274,0xe1ebeb)
   }
   strip(x-.047,x+.047,6.134,6.134,iron);
   strip(x,x,6.102,6.18,iron);
   a=b
  }
  slab.finish()
 }
 const poles=model('tram-pole',p=>{
  cyl(p,zinc,0,3.42,0,.14,6.81,.084,6);
  rod(p,iron,[0,6.15,0],[2.81,6.15,0],.063,0,5);
  rod(p,iron,[0,6.71,0],[2.02,6.15,0],.043,0,5);
  box(p,iron,2.32,6.187,0,.22,.28,.14)
 });
 for(let s=from;s<to;s+=27){
  const f=frame(s);
  stamp(root,poles,f.at(13.28*side,.04),f.yaw+(side>0?PI:0),1,198)
 }
 const stations=[];
 for(const [t,name] of [[.21,'15 JUNIKOWO'],[.85,'15 STADION']]){
  const u=from+(to-from)*t;
  for(let j=0;j<40;j+=4){
   const s=u-j,f=frame(s),p=f.at(15.17*side,-.064);
   if(!free(p,4.7))continue;
   const q=stamp(root,model(name,g=>shelter(g,name)),p,f.yaw-side*PI/2,1,208);
   q.name='Przystanek · '+name;stations.push(s);break
  }
 }
 const cars=[-1,0,1].map(i=>{
  const g=stamp(root,model('tram-'+Math.abs(i),p=>tramCar(p,i!==0)),V(),0,1,299);
  g.moving=true;g.name='Tram 15';return g
 });
 const gap=to-from-39;
 city.events.push(t=>{
  const phase=t*19/gap,centre=from+19.5+gap*(1-Math.cos(phase))*.5;
  for(let j=-1;j<=1;j++){
   const f=frame(centre+j*10.58),g=cars[j+1];
   g.position.copy(f.at(x,.28));g.rotation.y=f.yaw+(j<0?PI:0)
  }
 });
 return {from,to,side,stations}
}

function maltanka(p){
 const blue0=0x165fa3,yellow=0xffcd22,red=0xcb2521,coal=0x15222b;
 for(const j of both)box(p,zinc,0,.12,.42*j,22,.09,.081);
 for(let i=-19;i<=19;i++)box(p,0x81583f,i*.564,.058,0,.14,.11,1.34);
 function wheel(x,z){
  cyl(p,coal,x,.51,z,.36,.159,.36,10).rotation.x=PI/2;
  cyl(p,red,x,.51,z*1.22,.282,.061,.282,9).rotation.x=PI/2;
  cyl(p,gold,x,.51,z*1.32,.099,.075,.099,6).rotation.x=PI/2
 }
 for(let cnt=0;cnt<3;cnt++){
  const x=-6.09+cnt*5.7;
  box(p,coal,x,.84,0,5.63,.26,1.55);
  for(const j of both)for(const v of both)wheel(x+1.64*j,.46*v);
  if(cnt!==2){
   box(p,blue0,x,1.26,0,5.24,.79,1.94);
   box(p,yellow,x,1.65,0,5.26,.19,1.99);
   for(const j of both)for(let i=-2;i<=2;i++)box(p,blue0,x+i*1.259,2.16,j*.933,.066,1.168,.077);
   for(let i=-1;i<=1;i++)box(p,0x9c6635,x+1.36*i,1.71,0,.215,.53,1.72);
   box(p,yellow,x,2.82,0,5.37,.228,2.14);
   continue
  }
  box(p,red,x,.94,0,5.36,.37,1.93);
  cyl(p,green,x+.83,1.831,0,.73,3.35,.73,12).rotation.z=PI/2;
  cyl(p,coal,x+2.44,1.831,0,.729,.42,.729,12).rotation.z=PI/2;
  cyl(p,gold,x+2.69,1.831,0,.258,.13,.258,8).rotation.z=PI/2;
  cyl(p,coal,x+1.97,2.92,0,.288,1.2,.41,8);
  cyl(p,coal,x+1.97,3.6,0,.492,.21,.508,8);
  cyl(p,green,x+.44,2.551,0,.29,.504,.23,8);
  box(p,green,x-1.47,2.05,0,1.911,2.73,1.96);
  box(p,coal,x-1.47,3.43,0,2.25,.224,2.18);
  for(const j of both){
   box(p,glass,x-1.47,2.704,j*.996,1.36,.892,.051);
   box(p,green,x+.292,1.48,j*.765,2.97,.73,.5);
   box(p,chalk,x,.51,j*.624,3.61,.085,.071)
  }
 }
 for(const j of both){
  box(p,iron,j*3.75,2.12,-1.67,.146,4.42,.146);
  const g=face(p,0,4.15,-1.67,j>0?0:PI);
  lettering(g,'MALTANKA',0,0,.176,8.18,1.45,blue,white)
 }
}

function literacka(p){
 const labels=['CUKIERNIA','PIEKARNIA','DELIKATESY'],colours=[0x8f3b52,0x91401d,0x166643];
 box(p,0xe9dcb8,0,3.6,0,26.04,7.92,9.51);
 box(p,tile,0,7.49,0,26.36,.45,10.04);
 roof(p,tile,7.65,2.78,13.39,5.12);
 for(let i=0;i<3;i++){
  const front=face(p,(i-1)*8.6,0,4.771),tint=colours[i];
  shop(front,0,0,0,0,8.48,true);
  for(const j of both)rect(front,tint,j*4.112,1.53,.162,.61,3.19);
  rect(front,tint,0,3.51,.16,8.54,1.34);
  lettering(front,labels[i],0,3.51,.196,8.56,1.33,tint,white);
  for(const j of both){
   windowBay(front,j*1.939,5.97,.06,i*2+j,false);
   box(front,tint,j*1.939,4.941,.326,1.99,.34,.49);
   for(let k=-1;k<2;k++)box(front,k?0xeb4154:0xffb807,j*1.939+k*.56,5.17,.362,.32,.24,.23);
   for(const y of [1.12,1.69]){
    rect(front,0xdcb679,j*2.67,y,.164,2.63,.084);
    for(let k=-1;k<2;k++){
     if(i===0){
      rect(front,0xffecd8,j*2.67+k*.81,y+.175,.181,.676,.33);
      rect(front,0xdf5369,j*2.67+k*.81,y+.28,.194,.67,.094)
     }else if(i===1){
      ball(front,0xe8a246,j*2.67+k*.81,y+.196,.19,.346,.191,.14,.04,7)
     }else rect(front,k?green:0xe0463c,j*2.67+k*.81,y+.208,.18,.435,.389)
    }
   }
  }
  box(front,0x805537,0,2.781,1.13,8.42,.15,1.94).rotation.x=.099;
  for(let j=-5;j<6;j++)rect(front,j%2?tint:white,.764*j,2.61,2.139,.772,.26)
 }
 box(p,0xbfae9a,0,-.02,6.38,27,.23,3.36);
 for(const j of both){
  const g=face(p,13.132*j,0,0,PI/2*j);
  for(const x of [-3,0,3])windowBay(g,x,5.918,.021,4,false,.89);
  for(const x of [-2.42,2.42]){
   rect(g,0x293941,x,1.9,.031,3.318,2.44);
   rect(g,0x628091,x,2.09,.053,3.16,1.8);
   rect(g,chalk,x,2.09,.061,.091,1.8)
  }
  lettering(g,'PIEKARNIA',0,3.78,.061,8.2,1.15,0x91401d,white)
 }
}
function foliage(p,k,far){
 const tall=k===2,oak=k===0;
 cyl(p,0x65402b,0,2.68,0,.286,5.53,.198,6);
 const leaf=[0x4d8036,0x62953e,0x497934,0x386436][k];
 if(far){
  ball(p,leaf,0,tall?7.11:5.79,0,tall?2.12:3.64,tall?5.82:3.82,tall?2.26:3.33,0,6);
  return
 }
 if(tall){
  ball(p,leaf,0,6.27,0,2.04,4.18,2.09,0,6);
  ball(p,0x699446,0,9.43,0,1.71,3.44,1.68,0,6)
 }else{
  for(let j=0;j<4;j++){
   const a=j*2.47,x=1.661*Math.cos(a),z=1.692*Math.sin(a),y=4.9+.41*(j%3);
   rod(p,0x65402b,[0,2.5,0],[x,y,z],.129,0,5);
   ball(p,j%3?leaf:0x3b662c,x,y,z,2.226,oak?2.28:2.61,2.28,0,6)
  }
  ball(p,oak?0x7ba849:0x639d41,0,7.36,0,2.63,2.84,2.62,0,7)
 }
 shade(p,.33,.023,.46,3.58,2.92,.42)
}
function light(p,central){
 const shade=central?0x224640:0x627584;
 cyl(p,shade,0,3.25,0,.11,6.53,.078,6);
 if(central){
  cyl(p,shade,0,.766,0,.259,1.53,.169,6);
  for(const k of both){
   rod(p,shade,[0,4.6,0],[k*.866,5.65,0],.072,.05,6);
   cyl(p,0xffedbb,k*.866,6.042,0,.284,.843,.475,5,-1);
   cyl(p,shade,k*.866,6.589,0,.563,.259,.125,5)
  }
  cyl(p,gold,0,6.598,0,.121,.42,.035,6)
 }else{
  rod(p,shade,[0,6.37,0],[0,6.95,1.6],.083,.05,6);
  box(p,shade,0,6.93,1.86,.44,.16,1.37);
  box(p,0xfff2d1,0,6.76,1.86,.372,.18,1.293,0,-1)
 }
}
function bench(p){
 for(const j of both)box(p,iron,j*1.038,.42,0,.128,.941,.811);
 for(let k=0;k<4;k++)box(p,0xb07139,0,.816,.214*k-.31,2.811,.097,.186);
 for(let k=0;k<3;k++)box(p,0x93532c,0,.981+.21*k,-.42,2.795,.16,.117)
}
function market(p,k){
 const shade=k?0x19734c:0x3d9057;
 for(const j of both){
  for(const i of both)box(p,chalk,i*2.41,1.414,j*1.29,.12,2.83,.13);
  quad(p,shade,[-2.65,2.83,j*1.59],[2.65,2.83,j*1.59],[2.65,3.78,0],[-2.65,3.78,0]);
  faces(p,shade,[[j*2.65,2.83,-1.593],[j*2.65,2.83,1.593],[j*2.65,3.78,0]],[0,1,2])
 }
 rect(p,shade,0,2.649,1.588,5.314,.391);
 box(p,0x93653c,0,.572,.46,4.38,1.132,1.691);
 for(let i=-1;i<=1;i++){
  box(p,0xe0bc77,1.411*i,1.132,.46,1.326,.311,1.64);
  for(let j=-1;j<=1;j++)for(let k=0;k<2;k++)
   ball(p,[0xed5235,0xf6ba21,0x76a631][i+1],1.417*i+j*.357,1.38,.844-.562*k,.234,.258,.243,.02,5)
 }
}
function flowerbed(p,k){
 box(p,0x8d6b53,0,.464,0,3.42,.834,1.19);
 box(p,0x436e34,0,.887,0,3.32,.237,1.15);
 for(let i=-4;i<=4;i++)for(let j=0;j<2;j++)
  ball(p,(i+j+k)%2?0xffefda:0xe34c60,i*.373,1.116,.226-j*.478,.184,.221,.202,0,5)
}
function flags(p){
 cyl(p,0xd2c399,0,3.519,0,.095,7,.081,6);
 for(let i=0;i<2;i++){
  const y=6.946-.664*i;
  quad(p,i?0xd51d41:white,[0,y,0],[0,y-.664,0],[1.141,y-.741,.272],[1.141,y-.077,.272]);
  quad(p,i?0xc6173d:0xf2ead3,[1.141,y-.077,.272],[1.141,y-.741,.272],[2.078,y-.684,-.113],[2.078,y-.02,-.113])
 }
}

// Compact runabouts sit in marked parking bays beyond the cycle lane.
function parked(p,k){
 const body=[0x9d3029,0xe8e2ca,0x195a85,0x5d6c63,0xa97138][k];
 box(p,0x8e8e83,0,-.126,0,6.33,.283,2.92);
 for(const j of both)box(p,white,3.029*j,.028,0,.112,.054,2.72);
 box(p,iron,0,.392,0,4.48,.34,1.92);
 box(p,body,0,.796,0,4.38,.69,1.958);
 box(p,0x364a5a,-.177,1.431,0,2.728,.658,1.812);
 for(const j of both){
  const end=face(p,2.206*j,0,0,PI/2*j);
  rect(end,white,0,.663,.025,.646,.179);rect(end,blue,-.28,.671,.046,.063,.171);
  for(const a of both){
   rect(end,j===1?white:0xf72717,a*.715,.91,.042,.361,.214);
   cyl(p,0x1c2428,1.449*j,.384,a*.905,.369,.31,.369,8).rotation.x=PI/2;
   cyl(p,0xc7c7bd,1.449*j,.384,a*1.082,.23,.061,.23,8).rotation.x=PI/2
  }
  box(p,body,-.14,1.412,.916*j,.115,.682,.06);
  box(p,body,1.169,1.234,1.052*j,.25,.16,.24);
  box(p,glass,j*1.483-.177,1.383,0,.1,.797,1.795).rotation.z=.41*j
 }
 box(p,body,-.177,1.768,0,2.68,.163,1.878);
 shade(p,0,.046,.08,2.693,1.346,.39)
}

function views(sights){
 const targets=[];
 for(const {s,pos,x,z} of sights){
  if(s==null)continue;
  for(const d of [26,54,96,138,182,237]){
   const p=point(s-d),a=pos.x-p.x,b=pos.z-p.z,l=Math.hypot(a,b);
   if(l<.1)continue;
   targets.push({p,u:a/l,v:b/l,l,pad:Math.min(54,Math.max(11,Math.max(x,z)*.83))})
  }
 }
 return (p,r)=>targets.some(t=>{
  const a=p.x-t.p.x,b=p.z-t.p.z,d=a*t.u+b*t.v;
  return d>0&&d<t.l+10&&Math.abs(a*t.v-b*t.u)<r+t.pad*d/t.l
 })
}

function area([a,b]){
 if(a>=52.451)return 'reserved';
 if(b>16.95){
  if(a>52.409)return 'town';
  if(a>52.398&&b>16.954)return 'lake';
  if(a<52.3895&&b>16.977)return 'works';
  return 'block'
 }
 if(a>=52.4383)return 'villa';
 if(a>=52.421&&b>=16.862&&b<16.892||a>=52.425&&a<52.435&&b<16.862)return 'forest';
 if(a>52.418&&a<52.422&&b<16.9)return 'garden';
 if(a>=52.415&&b<16.875)return 'villa';
 if(a>52.412&&b<16.910&&b>16.886)return 'tenement';
 if(a>52.395&&a<52.4132&&b<=16.8582)return 'forest';
 if(a>52.406&&a<52.414&&b<16.88)return 'block';
 if(b<16.896)return a>52.4?'villa':'block';
 if(a>52.402&&b>16.93)return 'town';
 if(a>52.406&&b>16.91&&b<16.92)return 'garden';
 return 'tenement'
}

import {posterSites} from './cheers.js';
export function poznanStreets(city){
 const signs=posterSites(city.data);
 const inView=(s,j)=>signs.some(o=>j===o.side&&s>o.s-57&&s<o.s+9);
 const {root,geo,project,wet,free,bridgeAt,nearest,data}=city;
 const hall=project(52.40861,16.93417),square=p=>p.distanceToSquared(hall)<68*68;
 const rng=seeded(171041),used=[],fronts=[];
 // Shops use the same local size as the other street fronts. The railway
 // is enlarged slightly so its small trucks are visible from the road.
 const size=(build,k=1)=>p=>{
  const q=group(p);q.scale.setScalar(k/data.scale);build(q)
 };
 city.landmark('Maltanka',52.40858,16.95748,281,34,size(maltanka,1.31));
 city.landmark('Malta Ski',52.39907,16.97932,35,104,maltaSki);
 city.landmark('Sklepy przy Literackiej',52.44633,16.874,248,34,size(literacka));
 city.tram=tramline(city);
 const lightCone=views(city.sights);
 const transit=(s,j)=>city.tram&&s>city.tram.from-8&&s<city.tram.to+8&&j===city.tram.side;
 const inUse=(p,r)=>used.some(q=>(q.x-p.x)**2+(q.z-p.z)**2<(r+q.radius)**2);
 const occupied=(p,r)=>used.push({x:p.x,z:p.z,radius:r});
 const adjacent=(pos,f,sx,sz)=>{
  for(const x of both)for(const z of [-1,0,1]){
   const edge=pos.clone().addScaledVector(f.right,sx*x).addScaledVector(f.dir,sz*z);
   if(wet(edge,.7)||geo(edge)[0]>=52.451||square(edge))return true
  }
  return false
 };
 const buildings={tenement,town:townhouse,block,villa,works};
 const landscape=kind=>kind==='lake'||kind==='forest'||kind==='garden';
 function place(s,j,key,draw,offset,h,k=1,range=185){
  const f=frame(s),p=f.at(j*offset,h);
  const o=stamp(root,model(key,draw),p,f.yaw-j*PI/2,k,range);o.name=key;
  return o
 }
 // High-detail, near terraces share the same geometry with far rooflines.
 // Block spacing and height change between the river, Jeżyce and the villas.
 for(const row of [0,1,2])for(const j of both){
  for(let i=0,s=j===1?3:13;s<length;i++,s+=row===0?18.83:row===1?22.32:27.25){
   if(bridgeAt(s,16))continue;
   const f=frame(s),x=row===0?(transit(s,j)?28.25:22.24):row===1?51+7*Math.sin(s*.027):102+14*Math.sin(s*.019);
   const p=f.at(x*j,-.25),where=geo(p),kind=area(where),build=buildings[kind];
   if(!build||square(p))continue;
   // Leave the riverside cycleway and the football grounds visible. Break
   // the shop terraces into small blocks rather than an uninterrupted mall.
   if(row===0&&((s>1540&&s<1718&&j<0)||(kind==='tenement'||kind==='town')&&i%5===2))continue;
   if(row===0&&((kind==='block'||kind==='villa')&&i%4===0||kind==='works'&&i%3===0))continue;
   const k=Math.floor(rng()*(kind==='block'||kind==='works'?4:8));
   const scale=row===0?1:row===1?1.11:1.25;
   if(!free(p,11.2*scale)||adjacent(p,f,7*scale,9*scale)||inUse(p,9.2*scale)||lightCone(p,8.31*scale))continue;
   if(row===0&&city.tram?.stations.some(t=>Math.abs(t-s)<16))continue;
   if(kind==='town'&&where[1]<16.944&&where[0]>52.405&&where[0]<52.410&&p.distanceTo(hall)<84)continue;
   const prefix='pl-'+kind+'-'+k;
   const g=place(s,j,prefix+(row?'-outline':''),p=>build(p,k,!!row),x,-.25,scale,row?342:306);
   g.facade=true;
   if(!row)fronts.push({g,near:g.data,far:model(prefix+'-outline',p=>build(p,k,true)).data});
   else if(kind==='block')g.scale.y*=1.14+rng()*.37;
   occupied(p,9.2*scale)
  }
 }
 // A red cycle path and pale kerbstones around Lake Malta.
 const path=ribbonBatch(root,1440);
 let strips=0;
 for(let s=4;s<length-2;s+=3){
  const a=frame(s),coordinates=geo(a.pos);
  if(area(coordinates)!=='lake'||bridgeAt(s,4))continue;
  const x=-1;
  if(wet(a.at(x*11),2)||nearest(a.at(x*11),9.1))continue;
  const strip=path.between(a,frame(s+3));
  strip(x*8.86,x*10.46,.246,.246,0xa34d3c);
  strip(x*10.49,x*10.62,.252,.252,chalk);strips++
 }
 if(strips)path.finish();
 const route=ribbonBatch(root,305);
 for(let s=1554;s<1707;s+=3){
  const strip=route.between(frame(s),frame(s+3));
  strip(-14.43,-11.46,.242,.242,0xab523a);
  strip(-11.56,-11.46,.252,.252,0xfff5de)
 }
 route.finish();
 // Forested lake shores and the western edge of Marcelin. A single
 // silhouette clusters distant trees, while the near canopy has branches.
 const tree=(s,j,x,k,h,scale,far)=>{
  if(x<28&&inView(s,j))return;
  const f=frame(s),p=f.at(j*x,h);
  const r=(k===2?1.89:3.22)*scale;
  if(wet(p,1.27)||square(p)||!free(p,r)||lightCone(p,r)||inUse(p,r)||geo(p)[0]>=52.451)return;
  const g=place(s,j,'pl-tree-'+k+(far?'-far':''),q=>foliage(q,k,far),x,h,scale,far?292:224);
  g.rotation.y+=rng()*PI;
  occupied(p,r*.74)
 };
 for(const j of both)for(let s=9;s<length;s+=8.75){
  if(bridgeAt(s,9))continue;
  const f=frame(s),kind=area(geo(f.at(j*21)));
  if(!landscape(kind))continue;
  if(j>0&&(kind==='lake'||kind==='forest'&&geo(f.pos)[1]>16.879))continue;
  const forest=kind==='forest';
  const first=forest?15:19;
  if(forest||rng()<.67)tree(s,j,first+6*rng(),Math.floor(rng()*4),-.26,.85+rng()*.52,false);
  for(let i=0;i<(forest?6:3);i++){
   const x=(forest?28:34)+i*16+13*rng();
   const where=area(geo(f.at(j*x)));
   if(landscape(where))tree(s+4*rng(),j,x,Math.floor(rng()*4),-.26,1.14+rng()*1.17,true)
  }
 }
 // Draw trees on the far shore using the same contours as the two lakes.
 // Near the kart keep the viewing stands and the rowing lane flags clear.
 for(const coast of data.mapWater.slice(2)){
  const count=coast.length,a=V(),b=V();
  for(let i=0;i<count;i++){
   const u=coast[i],v=coast[(i+1)%count];
   a.set(u.x,0,u.y);b.set(v.x,0,v.y);
   const d=a.distanceTo(b);
   if(d<1)continue;
   const n=V((v.y-u.y)/d,0,(u.x-v.x)/d);
   for(let j=0;j<d;j+=9.4){
    const edge=a.clone().lerp(b,j/d);
    const dir=wet(edge.clone().addScaledVector(n,4))?-1:1;
    const p=edge.addScaledVector(n,dir*(10+11*rng()));
    if(!free(p,7)||wet(p,5)||nearest(p,52)||inUse(p,5)||lightCone(p,6))continue;
    const k=Math.floor(rng()*4);p.y=-.26;
    const g=stamp(root,model('pl-tree-'+k+'-far',q=>foliage(q,k,true)),p,rng()*PI,1.21+1.02*rng(),427);
    g.name='pl-shore';g.facade=true;occupied(p,3)
   }
  }
 }
 for(const j of both)for(let i=j>0?5:0,s=j>0?8:22;s<length;i++,s+=12.54){
  if(j<0&&s>1540&&s<1718)continue;
  if(bridgeAt(s,6)||transit(s,j)||j<0&&s<32||inView(s,j))continue;
  const f=frame(s),pos=f.at(j*12.23),location=geo(pos),kind=area(location);
  if(kind==='reserved'||square(pos)||wet(pos,2.93)||nearest(pos,10.37))continue;
  const central=kind==='town'||kind==='tenement',vista=lightCone(pos,2.9);
  if(i%3===0&&kind!=='forest'){
   const offset=kind==='lake'?12.81:9.18;
   if(!nearest(f.at(offset*j),8.96))place(s,j,'pl-lamp-'+central,p=>light(p,central),offset,.225);
   continue
  }
  if(kind==='lake'||kind==='garden'||kind==='forest'){
   if(kind!=='forest'&&i%2===0)place(s,j,'pl-park-bench',bench,12.59,.225);
   continue
  }
  if(!vista&&!central&&i%2===1&&Math.abs(bend(s))<.008){
   const bay=f.at(j*15.17);
   if(free(bay,3.64)&&!inUse(bay,3.73)){
    const g=place(s,j,'pl-parking-'+(i%5),p=>parked(p,i%5),15.18,-.19,.963,147);
    if(j<0)g.rotation.y+=PI;
    occupied(bay,3.54);continue
   }
  }
  if(!vista&&central&&i%7===2&&free(pos,2.12)&&!inUse(pos,2.25)){
   place(s,j,'pl-produce-'+(i%2),p=>market(p,i%2),11.98,.229,.91);
   continue
  }
  if(!vista&&(kind==='villa'||kind==='block'||i%4===3)){
   tree(s,j,13.25,i%4,.224,.78+.24*rng(),false);continue
  }
  if(!vista&&central&&i%9===4)place(s,j,'pl-flag',flags,11.38,.225);
  else if(i%4===1)place(s,j,'pl-flowers-'+(i%2),p=>flowerbed(p,i%2),12.26,.225);
  else if(i%4===2)place(s,j,'pl-park-bench',bench,12.54,.225)
 }
 let previous=-1e6;
 city.events.push((t,q)=>{
  if(!q||Math.abs(q.s-previous)<4)return;
  const eye=point(q.s);previous=q.s;
  for(const {g,near,far} of fronts){
   const d=g.position.distanceToSquared(eye);
   if(d>132*132)g.data=far;
   if(d<118*118)g.data=near
  }
 })
}

// The green sides of Kopiec Wolności and the pale artificial slope face
// the lakeside. A platter lift runs on the same gradient as the main piste.
function maltaSki(p){
 const slope=V(0,46.4,-71);
 for(const side of both){
  const toe=[side*16,.16,71],top=[side*8,46.4,-71],back=[side*31,-1,-111],foot=[side*61,-1,-24];
  faces(p,side>0?0x699834:0x789f4d,[toe,top,back,foot,[side*31,-1,66]],[0,1,3,1,2,3,0,3,4]);
  quad(p,side>0?0x587d39:0x689142,back,top,[0,46.4,-71],[0,-1,-111]);
  const a=[side*16,.35,71],b=[side*8,46.55,-71];
  rod(p,0xd05b38,a,b,.28,.01,6);
  for(let k=0;k<12;k++){
   const at=V(...a).lerp(V(...b),k/12);
   cyl(p,0xee723d,at.x,at.y+.857,at.z,.133,1.8,.136,5)
  }
 }
 quad(p,0xe9ede1,[-16,.22,71],[16,.22,71],[8,46.53,-71],[-8,46.53,-71]);
 for(let i=0;i<4;i++){
  const u=i/3,x=13-u*6,y=.34+46.47*u,z=71-142*u;
  cyl(p,iron,x,y+3.21,z,.33,6.4,.29,7);
  box(p,iron,x,y+6.42,z,4.24,.42,.64)
 }
 for(const j of both){
  const a=[13+j*1.74,6.99,71],b=[7+j*1.74,53.39,-71];
  rod(p,iron,a,b,.144,.04,6);
  for(let i=0;i<9;i++){
   const at=V(...a).lerp(V(...b),i/9);
   cyl(p,iron,at.x,at.y-1.82,at.z,.065,3.64,.067,4);
   cyl(p,0xd84727,at.x,at.y-3.62,at.z,.58,.2,.58,7)
  }
 }
 const lodge=group(p,slope.x,slope.y,slope.z);
 box(lodge,0x9d4a31,0,2.38,0,13,5.32,9.41);
 roof(lodge,tile,5,3.5,7.64,5.39);
 for(let i=-1;i<=1;i++)windowBay(lodge,4.27*i,2.29,4.76,i,true,1.34);
 const flag=group(lodge,-8.45,-1.09,0);flag.scale.setScalar(3.4);flags(flag);
 for(const j of both)cyl(p,iron,j*14.4,4.16,70,.225,8.34,.22,6);
 lettering(p,'MALTA SKI',0,9.11,70.4,32,6.79,blue,white)
}
