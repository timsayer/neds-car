// Reusable low-poly roadside scenery for the island road and the Cordillera.
import {group,box,quad,ball,cyl,rod,faces,batch,PI,TAU} from './render.js';
import {seeded,stamp} from './ribbons.js';
const cream=0xfff3d3,white=0xfafaf2,navy=0x1d344b,both=[-1,1],cache=new Map();
function cached(key,build){
 if(!cache.has(key)){const p=group(null);build(p);cache.set(key,batch(p))}
 return cache.get(key)
}
// Split and offset the facets at each snow line so snow builds up in the
// gullies. At lower elevations exposed strata are continuous around spurs.
export function crag(type,v){
 return cached(type+v,p=>{
  const r=seeded(97621+375*v),andes=type==='ochre'||type==='summit',snow=type==='summit'||type==='granite',skerry=type==='island';
  const palette=type==='summit'?[0x574653,0x775858,0x956e63,0x996856,0xaa7f65,0xbb9a90,0x877b85,0x756b7d]:andes?[0x633e43,0x9e5944,0xbc6942,0xd88544,0xf4ae6a,0xa56151,0x71444a,0x81585c]:
    skerry?[0x3b5057,0x58676b,0x827d75,0xa59b87,0x596745,0x779542,0x96ac4e,0xb0c964]:
    [0x223b44,0x354c51,0x366155,0x4a705c,0x5d665d,0x616067,0x686776,0x958e90];
  const n=15,sectors=Array.from({length:n},(_,i)=>[TAU*i/n,r()*.26+.73, r()*.22-.09, r()*.12-.08]);
  const dx=r()*.37-.18,dz=r()*.42-.24;
  let last;
  for(let l=0;l<=9;l++){
   const row=sectors.map(([angle,radius,groove,fault],j)=>{
    const y=l===9?1:l===0?-.27:l*.106+groove*.52+fault;
    const w=radius*(l===9?0:l===0?1:(1-y)**(skerry?.48:.85))*(.9+r()*.12);
    return [w*Math.cos(angle)+dx*y,y,w*Math.sin(angle)+dz*y]
   });
   if(last)for(let j=0;j<n;j++){
    const t=(j+1)%n,spine=sectors[j][1]>.89,cap=snow&&(l>=8||l===7&&!spine||l===6&&r()>.77);
    const face=(i,j,k,highlight)=>{
     const col=cap?(highlight?0xfff9eb:0xc2e2f4):palette[Math.min(7,Math.max(0,l-2+(highlight?1:0)-(spine?1:0)))];
     faces(p,col,[i,j,k],[0,1,2],-1)
    };
    face(last[j],row[j],last[t],spine);
    if(l!==9)face(row[j],row[t],last[t],r()<.45)
   }
   last=row
  }
 })
}
export function lodge(type,v){
 return cached(type+'-'+v,p=>{
  const north=type==='timber',ski=type==='ski',roof=ski?0xf3fcff:north?0x313d49:0xa63e22;
  const board=(north?[0xb43322,0xfaa72f,0xf2e9cc,0x147175,0x9e261e]:ski?[0xb65e30,0x9b4932,0xdfc591,0x24405a,0xa7281c]:[0xf4c68a,0xffede0,0xf59556,0xf2da90,0xf7e2c3])[v];
  const h=4.3+(v%2)*2.7,peak=h+(north||ski?3:1.4);
  box(p,board,0,h*.5-.9,0,9,h+1.8,8);
  box(p,0x615355,0,-.87,0,9.2,2,8.2);
  for(const k of both){
   faces(p,board,[[-4.5,h,4*k],[4.5,h,4*k],[0,peak,4*k]],[0,1,2]);
   quad(p,roof,[0,peak+.12,-4.6],[5*k,h-.22,-4.6],[5*k,h-.22,4.6],[0,peak+.12,4.6]);
   rod(p,white,[0,peak,4.59],[5*k,h-.35,4.59],.16,0,5);
   box(p,cream,4.52*k,h/2,4,.22,h,.23);
   for(let y=2.1;y<h;y+=2.68){
    box(p,cream,k*2.92,y,4.01,1.86,1.87,.12);
    box(p,navy,k*2.92,y,4.09,1.56,1.54,.11);
    box(p,cream,k*2.92,y,4.19,.12,1.6,.08);
    box(p,navy,4.52*k,y,-.45,.09,1.41,4.7);
    box(p,cream,4.61*k,y-.73,-.45,.22,.18,5.2)
   }
   if(north)for(let i=1;i<6;i++)box(p,board,4.52*k,h/2,4-i*1.4,.1,h,.12)
  }
  box(p,0x783528,2.49,h+1,1,.9,2.55,1);
  box(p,white,2.49,h+2.3,1,1.24,.21,1.3);
  box(p,cream,0,1.63,4.06,2.17,3.39,.14);
  box(p,navy,0,1.53,4.19,1.76,3,.16);
  if(north||ski){box(p,cream,0,h+.78,4.08,1.65,1.33,.18);box(p,navy,0,h+.78,4.2,1.28,1.04,.14)}
  else {
   box(p,roof,0,3.57,5,9.5,.27,2.41).rotation.x=.12;
   for(const k of both)box(p,cream,k*4,1.55,5.83,.25,3.5,.25)
  }
 })
}
function plant(type,v){
 return cached(type+v,p=>{
  const r=seeded(1512+v*23);
  if(type==='tussock'||type==='lupin'){
   for(let j=0;j<10;j++){
    const x=r()*3-1.5,z=r()-.5,y=.45+r();
    quad(p,type==='lupin'?(j%2?0x7852b1:0xea86b8):(j%2?0xa8903b:0xeabb59),[x,-.3,z],[x+.25,-.3,z],[x+.48,y,z+.22],[x+.35,y-.16,z+.18])
   }
  }else if(type==='pine'){
   cyl(p,0x613e24,0,1,0,.24,5,.16,6);
   for(let j=0;j<4;j++)cyl(p,[0x154334,0x155640,0x227054,0x479347][j],0,3.5+j*1.56,0,2.52-.4*j,4.82,.03,7)
  }else if(type==='vines'){
   for(const j of both)box(p,0x7a5829,0,.64,j*4,.2,2.55,.2);
   for(let j=-3;j<=3;j+=2)ball(p,j<0?0x568b20:0x799c1c,.19,1.38,j,.95,.91,1.46,0,6);
   for(let j=-3;j<4;j++)ball(p,0x61315a,-.89,.98,j,.25,.48,.29,0,5)
  }else{
   const tall=type==='poplar';
   cyl(p,0x694329,0,2,0,.45,7,.21,7);
   for(let w=0;w<4;w++)ball(p,[0x357538,0x4c9122,0x80a625,0xabc531][w],Math.cos(w*2)*(tall?.66:2.24),4+w*1.4,Math.sin(w*2)*(tall?.54:2),tall?1.45:3.32,tall?5:2.95,tall?1.62:3.46,0,7)
  }
 })
}
function water(m,a,b,k,x,z,y,c,shader=-1.42){
 const flat=(f,x)=>f.at(k*x).setY(y);
 m.face(flat(a,x),flat(a,z),flat(b,z),flat(b,x),c,shader)
}
export function andesSide({g,id,s,stop,a,b,m,band,k,i,street,r,clear}){
 const nor=id===41,town=stop.biome==='city',abs=Math.abs(s-stop.s);
 const tunnel=!nor&&s>4552&&s<4880,green=!nor&&(s<578||s>6930||Math.abs(s-1704)<170);
 const wine=!nor&&(s>194&&s<632||s>6930&&s<7350),alpine=nor?s>5600:s>2750&&s<6360;
 const glacier=!nor&&s>3700&&s<5570,snow=glacier||nor&&s>6880;
 const sea=nor&&s<5530;
 const ferry=nor&&s>4600&&s<4872;
 const islands=nor&&s>549&&s<2492;
 const bridge=sea&&(ferry||s>575&&s<700||s>900&&s<1040||s>1320&&s<1990||
    s>2016&&s<2208||s>2272&&s<2420||s>3910&&s<4440);
 const fall=nor&&Math.abs(s-6944)<56;
 const lake=!nor&&(s>685&&s<1010||s>4930&&s<5320);
 const river=!nor&&((s>=1010&&s<4020||s>6120&&s<6930)&&k===(s>3110&&s<4020?-1:1));
 const wet=bridge||sea&&k===1||fall||lake&&k===1||river;
 const style=nor?'timber':alpine?'ski':'adobe';
 const shoulder=town?0xb0a699:glacier?0xe9eeef:nor?0xaca794:0xd6a16b;
 const ground=nor?(snow?0x8d938e:0x759243):green?0x9daa4c:glacier?0xc8cdd5:0xcf884d;
 const place=(mesh,x,y,yaw,scale,range=270,rad=0)=>{
  const pos=a.at(k*x,y);
  if(rad&&!clear(pos,rad))return;
  return stamp(g,mesh,pos,a.yaw+yaw,scale,range)
 };
 const deck=bridge||fall;
 if(tunnel){
  for(const [x,z,h,u,col] of [[8.2,8.23,0,5.8,0x4b5366],[8.14,8.14,.93,1.57,0xff9f16],[8.23,6,5.8,9,0x374054],[6,3,9,10.4,0x313444],[3,0,10.4,10.4,0x1d2638],[5.95,3.4,8.89,10.04,i%3?0x383b48:0xfff0be]])band(x*k,z*k,h,u,col);
  if(i%3===0){
   const p=group(street,...a.at(k*8.2).toArray());p.rotation.y=a.yaw;
   box(p,0xbdc1ba,0,2.8,0,.26,6,.29);
   box(p,0xffec80,0,3.7,0,.33,1.24,.4,0,-1)
  }
  return
 }
 if(!town||wet){
  band(k*8.41,k*8.41,.51,.74,deck?0x3b485d:0xb9bdba);
  band(k*8.41,k*8.72,.74,.74,cream);
  if(deck)band(k*8.45,k*8.45,1.14,1.28,ferry?0xff6633:0x373b45);
  const pole=group(street,...a.at(k*8.58).toArray());pole.rotation.y=a.yaw;
  box(pole,0x5b5b5e,0,.26,0,.15,deck?2:1,.2);
  if(i%4===1)box(pole,nor?white:0xffce43,0,.99,0,.24,.57,.22,0,-1)
 }
 if(wet){
  const level=sea?-4:lake?(s>4000?133:11):0;
  const edge=deck?8.25:11.83;
  if(!deck)band(8.25*k,k*edge,.003,-.23,town?0xbab3a7:ground,-.95);
  band(edge*k,edge*k,.01,deck?-2:-37,deck?0x646b76:0x846757);
  if(sea||lake){
   water(m,a,b,k,deck?0:edge,19,level,lake?0x4ed5ca:0x2fa3b8);
   water(m,a,b,k,19,54,level,lake?0x2abab9:0x1683a8);
   water(m,a,b,k,54,275,level,lake?0x1988a9:0x145e95);
   if(i%2===1)water(m,a,b,k,19+r()*3,22+r()*4,level+.06,0xa2f4f9,-1);
   if(ferry){
    band(k*8.25,k*11.2,.04,.15,0x9ba7ac);band(k*11.2,k*11.2,.15,-3.1,white);
    band(k*11.2,k*11.2,-3.1,-4.8,0x19385a);
    band(k*11.2,k*11.2,.05,2.2,white);band(k*11.2,k*11.2,2.2,2.7,navy);
    if(i%5===0){
     const post=group(street,...a.at(k*11.72).toArray());post.rotation.y=a.yaw;
     box(post,0xffbd32,0,3.28,0,2.2,1.2,2.2);
     box(post,0xeb4732,0,6.55,0,.3,6,.3)
    }
   }else if(bridge&&i%10===0){
    const support=group(street,...a.at(k*6).toArray());support.rotation.y=a.yaw;
    box(support,0x888384,0,-15,0,1.35,28,2.1);
    box(support,0xa4a1a1,0,-1.55,0,4,1.6,3.18)
   }
  }else{
   band(k*edge,k*21,-4.1,-4.24,0x5fcfc8,-1.42);
   band(k*21,k*38,-4.24,-4.59,0x308ba1,-1.42);
   band(k*38,k*47,-4.59,-2,0xcba784,-.95);
   band(k*47,k*195,-2,-155,ground,-.95);
   if(i%2===0)band(14*k,k*(15+r()*2),-4,-4,0xc9ffff)
  }
 }else{
  band(k*8.25,k*10.7,0,-.14,shoulder,town?-.88:-.95);
  band(k*10.7,k*24,-.14,-.6,ground,-.95);
  band(k*24,k*53,-.6,-6,ground,-.95);
  band(k*53,k*215,-6,-155,ground,-.95);
  if(town)band(k*8.44,k*15,.06,.08,0xc9b7a4,-.88)
 }
 // The outer skyline runs well beyond the immediate curve. Clearance is
 // measured against the entire route, including the other side of hairpins.
 if(i%10===3){
  const out=sea&&(k===1||islands)&&s<3600,high=nor?s>4260:s>1700&&s<6850;
  const kind=out?'island':nor||high&&s>2900?'granite':'ochre';
  const peak=place(crag(kind==='granite'&&!nor?'summit':kind,i%4),124+r()*34,-17,r()*TAU,1,474,95);
  if(peak){
   peak.scale.set(89, out?15+r()*12:high?92+r()*83:38+r()*36,78);
   peak.position.y=a.pos.y-13
  }
 }
 if(i%6===0&&!town){
  if(sea){
   const isle=place(crag('island',(i/6)%5),31+r()*44,0,r()*TAU,1,307,25);
   if(isle){isle.scale.set(16+r()*6,4+r()*7,16);isle.position.y=-5}
  }else if(!fall){
   const bluff=place(crag(nor?'granite':snow?'summit':'ochre',i%5),wet?77:48+r()*11,-5,r()*TAU,1,328,44);
   if(bluff){bluff.scale.set(31,green?12+r()*7:19+r()*(alpine?48:27),32);bluff.position.y=a.pos.y-5}
  }
 }
 const reserved=abs<93||Math.abs(s-1705)<110&&!nor||nor&&s>460&&s<503;
 const square=!nor&&k===1&&(Math.abs(s-49)<31||Math.abs(s-7452)<46);
 if(!wet&&!square&&i%3===0){
  const hamlet=nor?(town||Math.abs(s-3334)<141||s>409&&s<590||s>4860&&s<5020):
    town||s>1545&&s<1850&&Math.abs(s-1742)>34||s>4150&&s<4430&&k===1||s>2950&&s<3145||s>6960&&s<7100;
  if(hamlet&&(!reserved||town&&k===-1||!nor&&s>1550&&s<1800)){
   place(lodge(style,Math.floor(r()*5)),17.5,0,-k*1.42,.89+r()*.22,260,14);
  }else if(wine){
   for(let j=0;j<4;j++)place(plant('vines',0),13+3.2*j,-.27,k<0?PI:0,1.25,150,10)
  }else if(!reserved||town){
   if((nor&&!islands&&!snow||green)&&!wine)place(plant(nor?'pine':town?'canopy':'poplar',0),12+r()*6,-.38,r(),.6+r()*.71,222,11);
   else if(!town){
    const stone=place(crag(nor?'island':'ochre',i%4),14+r()*4,-.7,r()*TAU,1,180,12);
    if(stone)stone.scale.set(2.85,1.5+r()*3.8,2+r()*2)
   }
  }
 }
 if(glacier&&!wet&&i%2===0){
  const drift=group(street,...a.at(k*(11.7+2*r()),-.23).toArray());
  drift.rotation.y=a.yaw;
  ball(drift,0xddeefd,0,0,0,1.6+r()*.96,.33+r()*.74,3.1+r()*2,-1,6)
 }
 if(!wet&&!town&&!snow&&i%2===0)place(plant(nor?'lupin':'tussock',i%5),9.5+r()*2,-.14,r(),.42+r()*.76,128)
}
