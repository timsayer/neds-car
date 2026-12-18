// https://www.discoverireland.ie/limerick/foynes-flying-boat-maritime-museum
// https://www.discoverireland.ie/clare/scattery-island
// https://www.discoverireland.ie/kerry/fitzmaurice-castle
// https://www.discoverkerry.com/see-and-do/scenic-routes/wild-atlantic-way/
// https://www.discoverireland.ie/cork/illnacullin-garinish-island
// https://www.discoverireland.ie/cork/bantry-house-garden
// https://www.discoverireland.ie/cork/baltimore-harbour
// https://www.discoverireland.ie/cork/kinsale-yacht-club-marina
import {group,box,cyl,ball,rod,faces,quad,PI,TAU} from './render.js';
import {lettering} from './londonstreet.js';
import {cottage,reef} from './wildsouthcoast.js';
const both=[-1,1],wall=0x9b8978,ash=0x72695e,white=0xfff8e3,buff=0xe0c79a,iron=0x233349,
 red=0xb83033,slate=0x49495d,blue=0x2467a1,gold=0xfbbb28,moss=0x7f9938;
const {sin,cos}=Math;
export function yacht(g,c=red){
 box(g,c,0,0,-.3,3.02,1.56,7.1);
 for(const k of both)quad(g,c,[1.52*k,-.79,3.24],[0,-.79,5.65],[0,.81,5.71],[1.52*k,.81,3.24]);
 box(g,white,0,.82,0,3.15,.3,6.61);
 box(g,white,0,1.16,-1,2.1,.81,2.1);
 rod(g,iron,[0,.8,1],[0,13.5,1],.11,0,6);
 faces(g,white,[[0,13.4,1.18],[.7,1.77,1.18],[2.14,2.21,5.27]],[0,1,2]);
 faces(g,white,[[0,12.61,.7],[.2,2.64,.7],[-1.24,2.52,-4.2]],[0,1,2]);
 faces(g,c,[[0,12.61,.72],[-.61,7.56,-1.76],[.1,7.62,.72]],[0,1,2]);
 quad(g,white,[1.64,.22,-4.1],[9,-.24,-10.1],[.8,-.24,-3.1],[-.82,.21,-3.86]);
 quad(g,white,[-1.64,.22,-4.1],[-8,-.24,-10.1],[-.81,-.24,-3.1],[.82,.21,-3.86])
}
export function ferry(g,large=false){
 const c=large?0x295c90:0xcc473b;
 box(g,c,0,.65,0,7.3,2.76,17.54);
 for(const k of both){
  quad(g,c,[3.67*k,-.75,8.75],[0,-.75,12.24],[0,2.84,12.24],[3.67*k,2.03,8.75]);
  for(let i=0;i<7;i++)box(g,white,k*3.49,2.72,7-i*2.16,.11,1.66,.13)
 }
 box(g,white,0,2.11,0,7.41,.23,17.5);
 if(!large){
  box(g,white,0,3.75,-2.44,6.16,3.23,9);
  box(g,iron,0,4.14,-2.44,6.28,1.16,9.1);
  box(g,white,0,6.34,.18,4.42,2.02,4.62);
  box(g,iron,0,6.44,.18,4.61,1.12,4.72);
  box(g,c,0,7.56,.18,5.3,.48,5.5);
  cyl(g,c,0,6.91,-4.39,.91,3,.79,6);
  for(let i=0;i<4;i++)box(g,0xff7a25,0,5.87,-2.87-i,5.8,.57,.82)
 }else{
  for(const k of both){
   box(g,white,3.16*k,3.78,0,1.03,3.69,16.64);
   box(g,white,k*3,6,2,.93,5.62,1.15);
   box(g,red,k*3,8.83,2,1.27,.45,1.34)
  }
  box(g,white,0,7.58,2,7.42,2.61,3.38);
  box(g,iron,0,7.81,2,7.66,1.24,3.46);
  for(const k of both)for(let j=0;j<2;j++){
   const x=1.31*k,z=j*6-3;
   box(g,k<0?red:gold,x,2.77,z,2.07,1.13,4.17);
   box(g,iron,x,3.56,z,1.89,.76,2.72)
  }
 }
 rod(g,iron,[0,6.51,1],[0,11,1],.11);
 box(g,white,0,10,1,3.6,.21,.19)
}
export function clipper(g){
 // Foynes' four-engined Boeing 314 with triple vertical tails and sponsons.
 const aluminium=0xe2e5de;
 ball(g,aluminium,0,1.92,0,2.32,2.69,13.2,0,14);
 ball(g,iron,0,.61,0,2.11,1.66,12.48,0,12);
 ball(g,iron,0,3.57,8.42,1.51,.72,2.44,0,8);
 box(g,aluminium,0,.91,2.03,10.5,.67,5.1);
 box(g,aluminium,0,4.16,2,34,.76,4.2);
 for(let k of both){
  box(g,aluminium,k*17.56,4.16,1.55,1.61,.72,3.29);
  for(let i=0;i<9;i++)box(g,iron,k*(2.32-.009*(i-4)**2),2.24,5.5-i*1.36,.15,.55,.72);
  for(let x of [4.82,10.65]){
   ball(g,aluminium,k*x,4.4,4.03,1.05,1.11,2.96,.21,8);
   cyl(g,iron,k*x,4.4,6.23,1.05,.32,1.05,9).rotation.x=PI/2;
   rod(g,slate,[k*x-1.3,2.49,6.62],[k*x+1.3,6.24,6.62],.18)
  }
 }
 box(g,aluminium,0,3.21,-11.41,11.45,.52,3.45);
 for(let k of [-1,0,1]){
  ball(g,aluminium,k*5.22,4.34,-11.41,.31,3.2,2.19,0,8);
  for(let i=0;i<3;i++)box(g,i===1?white:blue,k*5.22,4.75+i*.56,-11.8,.63,.56,2.58)
 }
}
export function dolphin(g){
 const c=0x69859b;
 ball(g,c,0,0,0,.72,.8,2.81,.04,9);
 ball(g,0xd8dde4,0,-.31,.39,.65,.56,2.25,.04,9);
 ball(g,c,0,.02,2.52,.43,.32,.92,.04,8);
 faces(g,c,[[0,.26,.18],[0,1.6,-.78],[0,.67,-.62],[0,.32,-1.31]],[0,1,2,0,2,3]);
 for(const k of both){
  ball(g,iron,k*.44,.22,1.9,.11,.11,.11,0,5);
  ball(g,c,k*.87,-.15,.33,.81,.18,.38,.03,6).rotation.y=.46*k;
  ball(g,c,k*.58,0,-2.62,.81,.18,.38,.03,6).rotation.y=.46*k
 }
}
export function dolmen(g){
 // Tilted capstone and slender upright portal stones at Poulnabrone.
 const c=0x8a8491;
 for(let k of both){
  box(g,c,1.82*k,2.17,1.33,1.07,5.23,2.46).rotation.z=-k*.077;
  box(g,ash,k*2,1.45,-.83,.65,3.14,2.73);
  box(g,c,k*1.48,1.14,-2.83,2.08,2.87,1.77).rotation.x=.17
 }
 box(g,c,0,4.05,0,5.76,.83,8.71).rotation.x=-.36;
 box(g,0x969393,-.25,4.48,-.18,5.34,.45,7.51).rotation.x=-.36;
 for(let i=0;i<27;i++)box(g,i%2?0xa6a2a0:0x959493,5.52*cos(2.38*i),-.42,5.51*sin(2.38*i),1.74,1.4,1.08).rotation.y=i*.45
}
export function abbey(g,round=false){
 // Nave, unroofed choir and an arcade with open pointed windows.
 box(g,ash,0,.35,0,24,1.87,11.1);
 for(let j=0;j<2;j++){
  const z=j===1?-5:5;
  for(let i=0;i<8;i++){
   const x=-11.33+i*3.25,h=6.68+.4*cos(6*i+j);
   box(g,wall,x,h/2,z,1.56,h,1.21);
   for(const k of both)box(g,ash,x+1.61+k*.61,5.95,z,1.68,.88,1.39).rotation.z=-.71*k
  }
  box(g,ash,0,1.44,z,22.6,1.76,1.24)
 }
 for(let k of both){
  const x=11.3*k;
  box(g,ash,x,3.98,0,1.22,7.87,10);
  faces(g,wall,[[x,7.84,5.13],[x,12.77,0],[x,7.84,-5.13]],[0,1,2]);
  box(g,iron,x,5.62,0,1.39,4,1.71)
 }
 if(round){
  cyl(g,ash,11,12,-8,2.46,26,1.82,16);
  for(let i=0;i<5;i++)box(g,iron,11,2.31+i*4.91,-5.64-i*.13,.62,1.67,.31);
  cyl(g,wall,11,26.66,-8,2.11,3.93,.19,14)
 }else keep(g,-4,-.27,-1.23,17,3.33,0x726451)
}
export function keep(g,x,y,z,h,r,c=wall,ruin=false){
 const p=group(g,x,y,z);
 box(p,c,0,h/2-1,0,2*r,h+2,2*r);
 for(let k of both){
  if(!ruin)for(let j=0;j<5;j++){
   box(p,ash,k*r*.9,h+.46,(j/2-1)*r*.93,.95,1.76,.7);
   box(p,ash,(j/2-1)*r*.93,h+.46,k*r*.9,.7,1.76,.95);
  }
  for(let yy=3;yy<h-1;yy+=4.5){
   box(p,iron,k*r,yy,0,.16,1.77,.72);
   box(p,iron,k*r*.55,yy,r,.58,1.61,.18)
  }
 }
 if(ruin)for(let n=0;n<5;n++){
  box(p,c,-.7*r,h-1.22+2.26*sin(n*1.2),-r+2*n,2.5,4,1.8)
 }
 box(p,brown,0,1.4,r,1.74,3,.33)
}
export function norman(g){
 const turf=0x949185;
 box(g,turf,0,4,0,23,10,11);
 for(const k of both)for(let z of [-5.32,5.32]){
  const x=k*10;
  cyl(g,turf,x,5.59,z,4.26,14,3.86,14);
  cyl(g,ash,x,12.2,z,4.17,.66,4.17,14);
  for(let n=0;n<10;n++){
   const a=n*TAU/10;
   box(g,turf,x+3.63*cos(a),13.01,z+3.63*sin(a),1,1.71,1.21).rotation.y=-a
  }
  for(let y of [3,7,10])box(g,iron,x,y,z+4,.6,1.28,.31)
 }
 for(let i=-4;i<=4;i++)box(g,turf,i*1.9,9.6,5.2,.89,1.72,1.14);
 box(g,ash,0,6.33,4,10,13,5);
 box(g,iron,0,3.27,6.58,4.56,6.65,.26);
 for(let k of both)cyl(g,turf,k*3.72,8,6.44,2.21,17,2.21,12)
}
export function countryHouse(g,bantry=false){
 for(let i=-2;i<=2;i++){
  const x=i*6.26,z=i===0?1:Math.abs(i)===2?2:0,h=bantry?13:8.1;
  box(g,bantry?0xb76655:white,x,h/2-.9,z,6.27,h+1.8,9.6);
  for(let k of both){
   box(g,slate,x,h+.87,z+k*2.7,6.34,.52,5.85).rotation.x=k*.38;
   for(let y=2.12;y<h;y+=3.97){
    box(g,white,x+1.43*k,y,z+4.92,1.81,2.86,.22);
    box(g,iron,x+1.43*k,y,z+5.07,1.4,2.45,.19);
    box(g,white,x+1.43*k,y,z+5.17,1.44,.22,.16)
   }
  }
  box(g,wall,x,h+2.02,z-2.03,1.19,3.44,1.18)
 }
 box(g,white,0,4.6,7,7.76,.87,4.22);
 for(let x of [-3,-1,1,3])cyl(g,white,x,2.15,8,.26,4.2,.26,8);
 for(let k of both)for(let i=0;i<4;i++)ball(g,i%2?0x346236:0x50843c,k*(6+i*2.67),.23,9,1.71,1.4,1.85,0,7)
}
export function village(g,variant=0,title=''){
 const walls=[0xe16552,0x5faeab,0xf4c05d,0xb34372,0x84bada,0xe19156,0xe9d7a7];
 for(let j=0;j<3;j++){
  const c=walls[(j+variant)%walls.length],trim=j%2?0x205349:0x6a303a;
  const p=group(g,8.43*(j-1),0,0);
  p.scale.y=1+(variant+j)%3*.17;
  cottage(p,0,0,c,trim);
  box(p,trim,0,2.63,3.14,8.5,.88,.58);
  for(let k of both)box(p,glass,2.34*k,1.19,3.05,2.69,1.97,.29);
  for(const k of both){
   box(p,white,k*2.66,3.48,3.21,1.41,.087,.14);
   box(p,white,k*2.66,3.48,3.21,.08,1.23,.14);
   box(p,white,k*2.66,4.16,3.16,1.64,.17,.28);
   box(p,trim,k*3.94,1.02,3.16,.31,2.26,.32)
  }
  if(j===1&&title)lettering(p,title,0,2.77,3.51,7.9,.95,trim,white);
  if((variant+j)%3===1){
   for(let i=0;i<11;i++){
    const col=i%2?white:trim;
    box(p,col,(i-5)*.76,2.22,3.93,.77,.16,1.41).rotation.x=.33;
    box(p,col,(i-5)*.76,1.93,4.47,.77,.4,.21)
   }
  }
 }
}
export function surf(g){
 for(let i=0;i<5;i++){
  ball(g,[0xff8051,0x39cacd,0xfed23e,0xfe3945,white][i],i*1.53,2.71,0,.74,3.82,.22,.07,9).rotation.x=-.21;
  box(g,white,i*1.53,3.92,.49,1.4,.21,.27).rotation.y=.22
 }
 box(g,ash,3,2.15,-.59,9.25,.41,.43);
 for(let x of [0,6])box(g,ash,x,1,-.59,.39,3.44,.44)
}
const brown=0x6e4031,glass=0x31506f;

// St Mary's tower, louvred belfry and high roof on King's Island.
// https://www.limerick.ie/discover/eat-see-do/history-heritage/historic-attractions/st-marys-cathedral
export function cathedral(g){
 const flint=0x867e73;
 box(g,wall,3,4,0,23,12,12);
 for(let k of both){
  box(g,slate,3,12.2,k*3.38,24,.68,8.21).rotation.x=k*.62;
  faces(g,wall,[[3+11.5*k,9.84,-6],[3+11.5*k,15,0],[3+11.5*k,9.84,6]],[0,1,2])
 }
 for(let i=0;i<6;i++){
  const x=i*3-2;
  box(g,flint,x,3.92,6.36,.76,10.1,1.71);
  if(i<5){
   box(g,iron,x+1.5,5.04,6.08,1.27,5.46,.26);
   faces(g,iron,[[x+.85,7.74,6.22],[x+1.5,8.84,6.22],[x+2.15,7.74,6.22]],[0,1,2])
  }
 }
 keep(g,-9,-.34,2,23,5,flint);
 for(let k of both){
  for(let j of both)box(g,0x9e9180,-9+4.77*k,12,2+j*4.77,1.2,27.5,1.24);
  box(g,iron,-9+k*1.42,18.5,7.1,2.16,5.31,.33);
  for(let n=0;n<6;n++)box(g,flint,-9+k*1.42,16.16+n*.75,7.34,2.21,.16,.22)
 }
 box(g,flint,-9,14,2,10.73,.71,10.77);
 cyl(g,white,-9,26.5,2,.13,6,.13,5);
 box(g,white,-9,28.2,2,2.73,.22,.23)
}
export function georgian(g){
 for(let i=0;i<4;i++){
  const x=i*7.8-11.7,brick=[0xad5547,0x914234,0xb1664a,0x8b493d][i];
  box(g,brick,x,6,0,7.8,15,10);
  box(g,slate,x,13.51,0,7.8,.75,10.19);
  box(g,white,x,12.71,5,7.8,.31,.46);
  box(g,brick,x+2.91,14.21,-.13,1.09,3.1,1.22);
  for(let n=-1;n<=1;n++)for(let j=0;j<3;j++){
   const a=x+2.32*n,b=2.15+j*3.85;
   box(g,white,a,b,5.1,1.61,2.83,.21);
   box(g,iron,a,b,5.21,1.32,2.55,.19);
   box(g,white,a,b,5.3,1.33,.13,.13)
  }
  box(g,white,x+2.32,1.65,5.33,2.04,3.5,.18);
  box(g,[red,blue,0x116656,iron][i],x+2.32,1.48,5.53,1.77,3.01,.22)
 }
}

// The sea-facing bastions of the star fort across the entrance to Kinsale.
// https://www.discoverireland.ie/cork/charles-fort-military-fortress
export function charlesFort(g){
 reef(g,0,3,0,31,6,29);
 for(let i=0;i<10;i++){
  const a=i*TAU/10,b=(i+1)*TAU/10,r=i%2?14:24,s=i%2?24:14;
  const v=(t,k,y)=>[k*cos(t),y,k*sin(t)];
  const l=v(a,r+1.6,1),m=v(a,r,9),n=v(b,s,9),o=v(b,s+1.6,1);
  quad(g,i%2?ash:wall,l,m,n,o);
  faces(g,0x71913e,[m,n,[0,9,0]],[0,1,2]);
  rod(g,buff,m,n,.31,0,4)
 }

 const barracks=group(g,0,9,0);
 for(let k of both)cottage(barracks,5*k,-2,0xba8b70);
 cyl(g,white,4.2,15,5,.17,14,.17,5);
 for(let i=0;i<3;i++)box(g,[0x128158,white,0xf28f24][i],5.2+i*1.82,20,5,1.82,3,.18)
}

export function beach(g){
 // Red and yellow bathing flag and an elevated summer lifeguard station.
 for(const k of both)for(const u of both)box(g,ash,k*2,1.1,u*1.31,.36,4.21,.36);
 box(g,red,0,3.82,0,5.26,2.76,3.68);
 box(g,glass,0,4.74,0,5.3,1.49,3.72);
 for(let k=-2;k<=2;k++)box(g,white,k*1.28,4.69,1.89,.13,1.46,.17);
 box(g,white,0,5.66,0,5.98,.39,4.71);
 box(g,white,0,3.27,1.88,1.71,.41,.26);
 box(g,white,0,3.27,1.9,.42,1.69,.27);
 cyl(g,ash,3.21,3.51,0,.14,8,.14,6);
 for(let i=0;i<2;i++)box(g,i?red:gold,5,6.1+i*.79,0,3.58,.8,.16)
}

// A harbour-side crowd for the roll-out after the timing line.
// Body and waving forearm are separate rigid batches joined at the elbow.
const skin=[0xf4b995,0x925635,0xd78a60,0xeaa579,0xb87156];
export function spectator(g,i){
 const flesh=skin[i],coat=[0x3975c8,0xe54b52,0x128458,0xdd7a2e,0x8442a1][i];
 const hair=[0x9f5626,0x251e23,0x4e2b22,0xc28d3b,0x2c1b23][i];
 for(const k of both){
  box(g,0x25364c,k*.17,.49,0,.23,.93,.29);
  box(g,white,k*.17,.09,.08,.28,.19,.49)
 }
 cyl(g,coat,0,1.16,0,.39,.77,.36,8);
 cyl(g,white,0,1.45,0,.363,.068,.373,8);
 ball(g,flesh,0,1.86,0,.315,.37,.34,.04,8);
 ball(g,hair,0,2.038,-.071,.343,.247,.352,.04,8);
 if(i%2)ball(g,hair,.21,1.97,-.32,.22,.2,.28,.04,6);
 for(const k of both)ball(g,iron,k*.116,1.86,.319,.033,.052,.031,.04,5);
 rod(g,brown,[-.082,1.724,.323],[.082,1.724,.323],.022,.04,5);
 rod(g,coat,[-.3,1.4,0],[-.49,.92,.12],.14,.04,6);
 ball(g,flesh,-.5,.84,.12,.116,.15,.123,.05,6);
 rod(g,coat,[.26,1.4,0],[.59,1.57,.07],.14,.04,6)
}
export function cheer(g,i){
 const flesh=skin[i];
 rod(g,flesh,[0,0,0],[0,.44,0],.102,.04,6);
 ball(g,flesh,0,.56,0,.125,.184,.084,.04,6);
 if(i%2===0){
  cyl(g,ash,0,.87,0,.028,1.06,.028,5);
  for(let j=0;j<3;j++)box(g,[0x06834b,white,0xff8726][j],.16+j*.29,1.16,0,.29,.48,.05)
 }
}
export function promenade(g){
 box(g,0x9c8676,0,-4.57,0,14,9,72);
 for(let j=0;j<18;j++){
  const z=j*4-34;
  box(g,j%2?0xc8b798:0xbfaf90,0,-.08,z,14,.14,3.97);
  box(g,0xf1e8db,-6.77,.01,z,.49,.25,3.98);
  if(j%2)continue;
  cyl(g,iron,5.91,.41,z,.34,.85,.34,8);
  cyl(g,gold,5.91,.89,z,.47,.22,.47,8);
  if(j<16)for(let k of both)rod(g,ash,[5.91,.77,z+(k<0?0:8)],[5.91,.36,z+4],.082,.04,5);
  if(j%4)continue;
  cyl(g,iron,3.83,2.74,z,.11,5.44,.11,6);
  cyl(g,iron,3.83,.51,z,.23,1,.19,6);
  cyl(g,0xffed9d,3.83,5.71,z,.36,.93,.55,6,-1);
  cyl(g,iron,3.83,6.46,z,.67,.62,.06,6);
  for(let k=0;k<3;k++)box(g,[0x0e905d,white,0xf58e26][k],3.84,4.67,.33+.6*k+z,.09,1.06,.6)
 }
}
