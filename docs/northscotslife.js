// Harbour craft, keepers' houses, wildlife and roadside vignettes.
// Northern Lighthouse Board's histories of Chanonry, Strathy Point, Dunnet
// Head and Cape Wrath, HES LB31799 & LB1890. White towers, yellow ochre
// trim, railed lantern galleries and dark copper domes.
// https://www.nlb.org.uk/lighthouses/
// https://www.northcoast500.com/explore-the-route/black-isle/
import {group,box,cyl,ball,PI,TAU,rod,quad,faces} from './render.js';
import {saltire} from './northscotsbuild.js';
const sky=0xb7eff4,white=0xfff9e4,red=0xda3724,gold=0xffad22,black=0x182034,wood=0x623c34,ochre=0xcc8230,both=[-1,1];
export function light(p,kind){
 const square=kind==='Strathy Point',short=kind==='Chanonry Point',cape=kind==='Cape Wrath';
 const h=square?12:short?15:cape?20:18;
 const g=group(p,square?5:2,0,1);
 for(let j=0;j<(square?2:1);j++){
  const z=j===1?-7:-3,x=j===1?5:-5;
  box(p,white,x,2.37,z,15,5.6,7);
  box(p,ochre,x,5.03,z,15.25,.49,7.4);
  box(p,black,x,5.42,z,14.86,.36,6.88);
  for(let i=-2;i<=2;i++){
   box(p,ochre,x+2.9*i,2.37,z+3.5,1.6,2.69,.1);
   box(p,black,x+2.9*i,2.37,z+3.58,1.29,2.4,.1)
  }
  for(const k of both)box(p,white,x+6*k,5.7,z,1.91,2.66,1.43)
 }
 if(square)box(g,white,0,h*.5,0,5.66,h,5.61);
 else cyl(g,cape?0xe6e5d8:white,0,h*.5,0,4.03,h,2.91,18);
 if(short)cyl(g,white,0,1.43,0,5.71,3.1,5.04,14);
 for(let j=0;j<3;j++){
  const y=4+j*(h-4)/3,z=square?2.86:4.06-y/h*1.12;
  box(g,ochre,0,y,z,1.07,1.74,.23);
  box(g,black,0,y,z+.1,.71,1.44,.23)
 }
 cyl(g,ochre,0,h-.47,0,2.93,1.37,3.86,18);
 cyl(g,black,0,h+.26,0,3.96,.32,3.96,18);
 cyl(g,black,0,h+.95,0,2.59,1.07,2.57,12);
 // The light behind the glazing is self-lit even in shadow.
 cyl(g,sky,0,h+2.5,0,2.41,2.13,2.41,12,-1);
 cyl(g,black,0,h+3.73,0,2.76,.38,2.76,16);
 ball(g,black,0,h+3.92,0,2.52,1.76,2.52,.41,12);
 cyl(g,black,0,h+6.24,0,.19,2.21,.06,6);
 for(let i=0;i<12;i++){
  const a=i*TAU/12,b=a+TAU/12;
  const v=(t,r,y)=>[r*Math.cos(t),h+y,r*Math.sin(t)];
  rod(g,black,v(a,2.4,1.42),v(a,2.4,3.7),.098,0,5);
  rod(g,black,v(a,3.66,.33),v(a,3.66,1.93),.077,0,5);
  rod(g,black,v(a,3.66,1.93),v(b,3.66,1.93),.094,0,5)
 }
}
export function boat(g,kind,hull=0x066887){
 const ferry=kind==='ferry',sail=kind==='sail';
 const w=ferry?23:sail?6:8,d=ferry?5.94:sail?1.86:3.03,h=ferry?5.2:sail?1.41:2.76;
 const loop=[[-.89,0],[-.71,.88],[.43,1],[.82,.58],[1,0],[.82,-.58],[.43,-1],[-.71,-.88],[-.89,0]];
 const at=([x,z],y,r=1)=>[x*w*r,y,z*d*r];
 for(let i=1;i<loop.length;i++){
  const a=loop[i-1],b=loop[i];
  quad(g,red,at(a,-1,.77),at(b,-1,.77),at(b,.55,.89),at(a,.55,.89));
  quad(g,ferry?black:hull,at(a,.55,.89),at(b,.55,.89),at(b,h),at(a,h));
  quad(g,white,at(a,h),at(b,h),at(b,h+.22),at(a,h+.22));
  faces(g,white,[at(a,h),at(b,h),[0,h,0]],[0,1,2])
 }
 if(sail){
  cyl(g,black,0,6,0,.074,11.31,.046,5);
  faces(g,white,[[-4.7,2,0],[-.13,11.54,0],[-.13,2.59,0]],[0,1,2]);
  faces(g,hull,[[.11,2.62,0],[.11,10.63,0],[4.67,2.28,0]],[0,1,2]);
  return
 }
 const x=ferry?9:2.3;
 if(ferry){
  box(g,white,-2,7,0,29,3.78,10.4);
  for(const side of both){
   for(let j=0;j<13;j++){
    box(g,black,-15.32+j*2.12,7,5.22*side,1.56,1.25,.18);
    box(g,sky,-15.32+j*2.12,7.48,5.34*side,1.5,.18,.06)
   }
   for(let i=0;i<2;i++)ball(g,gold,-11+i*5,9,5.07*side,2.1,.91,.98,0,7);
   cyl(g,red,-3,11,2.3*side,1.53,5.56,1.42,8);
   cyl(g,black,-3,13.89,2.3*side,1.45,1.33,1.47,8)
  }
 }
 const y=ferry?10.3:4.13,w2=ferry?10:5,d2=ferry?10.48:4.31;
 box(g,white,x,y,0,w2,3.42,d2);
 box(g,black,x,y+.55,0,w2+.17,1.12,d2+.24);
 box(g,ferry?white:hull,x,y+1.85,0,w2+1.29,.43,d2+.74);
 for(let k=-2;k<3;k++)box(g,white,x+k*w2*.23,y+.53,0,.17,1.23,d2+.31);
 cyl(g,white,x,y+4.61,0,.15,5.93,.11,7);
 for(const side of both){
  rod(g,white,[x,y+7,0],[x-3,h+1,d2*.5*side],.056,0,5);
  box(g,side===1?red:0x49be68,x,y+2.21,d2*.5*side,.69,.57,.58)
 }
 if(!ferry){
  rod(g,gold,[-4,h,-1],[-4,h+6,0],.19);
  rod(g,gold,[-4,h+5,0],[-7,h+3,0],.18);
  for(let i=0;i<4;i++)ball(g,i%2?red:gold,-3.6+i*1.4,h,2.75,.59,.66,.51,0,6)
 }
}
export function quay(g,drop){
 box(g,0x796b63,0,-drop/2,0,25,drop,7);
 box(g,0x9b8980,0,-1.1,0,25.31,2.22,7.21);
 for(let j=-3;j<=3;j++){
  const x=3.7*j;
  box(g,wood,x,-drop*.5,3.61,.58,drop+1,.74);
  box(g,white,x,.6,3.61,.6,.32,.79);
  cyl(g,black,x,-2,4.18,1.18,.46,1.18,8).rotation.x=PI/2
 }
 for(let j=0;j<5;j++)box(g,j%2?ochre:0x288684,-9+(j%2)*2,Math.floor(j/2)*1.23+.62,0,1.92,1.23,2.3);
 saltire(g,11,0,0,1.3)
}
export function bird(g,eagle=false){
 const c=eagle?0x653e2a:white;
 ball(g,c,0,0,0,.28,.25,.94,0,7);
 ball(g,gold,0,.04,.99,.137,.111,.28,0,5);
 for(const k of both){
  quad(g,c,[0,0,-.38],[k*1.21,.57,-.46],[k*1.3,.58,.4],[0,0,.38]);
  quad(g,eagle?black:0xbcc1c8,[k*1.21,.57,-.46],[k*2.69,.25,-.75],[k*2.41,.34,-.21],[k*1.3,.58,.4])
 }
}
export function dolphin(g){
 const body=0x496273;
 ball(g,body,0,0,0,2.46,.75,.62,0,12);
 ball(g,0xb9cbcc,.62,-.29,0,1.52,.61,.54,0,9);
 ball(g,body,2,.01,0,.95,.245,.31,0,8);
 for(const k of both){
  ball(g,black,1.82,.18,k*.39,.1,.1,.1,0,5);
  faces(g,body,[[1,0,0],[.5,0,0],[-.59,-.69,1.37*k]],[0,1,2]);
  faces(g,body,[[-1.8,0,0],[-3,0,k*1.38],[-2.83,0,0]],[0,1,2])
 }
 faces(g,body,[[-1,1.71,0],[.41,.38,0],[-.65,.29,0]],[0,1,2])
}
export function seals(g){
 for(let i=0;i<4;i++){
  const c=i%2?0x645856:0x767478,x=(i-1.5)*4,z=(i%2)*2;
  ball(g,0x4f4740,x,0,z,3.3,1.81,2.91,0,7);
  ball(g,c,x,2,z,1.41,.87,.85,0,7);
  ball(g,c,x+.96,2.92,z,.61,.76,.56,0,7);
  for(const k of both){
   ball(g,c,x-1.61,1.95,z+k*.35,.78,.28,.31,0,5).rotation.y=k*.55;
   ball(g,black,x+1.21,3,z+k*.43,.1,.12,.12,0,5)
  }
 }
}
export function animal(g,stag=false){
 const c=stag?0x985038:0xb14817,h=stag?1.72:1.53;
 ball(g,c,0,h,0,1.7,stag?.68:.91,.81,0,8);
 if(!stag){
  for(let i=-3;i<=3;i++)for(const k of both)cyl(g,i%2?0xc45a21:0xd16526,i*.41,h-.18,k*(.74-Math.abs(i)*.062),.07,1.74-Math.abs(i)*.11,.39,5)
 }
 const head=group(g,1.31,h+(stag?1.56:.19),.43);
 head.rotation.y=.58;
 if(stag)rod(g,c,[.97,h,0],[1.31,h+1.56,.43],.42,0,7);
 ball(head,c,0,0,0,.76,.77,.68,0,7);
 ball(head,stag?0x4f312d:0xf4aa76,0,-.36,.63,.52,.37,.24,0,7);
 for(const k of both){
  ball(head,black,k*.36,.05,.56,.102,.13,.111,0,6);
  ball(head,black,k*.18,-.32,.83,.086,.083,.057,0,5);
  ball(head,c,k*.73,.24,0,.39,.22,.17,0,5);
  for(const sign of both){
   cyl(g,c,sign*.94,.56,k*.35,.139,1.31,stag?.155:.28,6);
   cyl(g,black,sign*.94,.08,k*.35,.169,.27,.15,6)
  }
  if(stag){
   rod(head,wood,[k*.43,.42,0],[k*1.29,2.1,-.38],.105,0,5);
   for(let i=0;i<4;i++)rod(head,wood,[k*(.54+i*.2),.63+i*.39,-.11*i],[k*(.42+i*.21),1.23+i*.39,.39],.07,0,5)
  }else{
   rod(head,white,[k*.37,.46,0],[k*1.25,.69,0],.167,0,6);
   rod(head,white,[k*1.24,.69,0],[k*1.52,1.17,0],.11,0,6);
   for(let j=0;j<3;j++)cyl(head,0xdf7021,k*j*.21,.38,.55,.03,1-.17*j,.24,5)
  }
 }
}
export function puffins(g){
 for(let j=0;j<4;j++){
  const a=group(g,(j-1.5)*2.2,0,(j%2)*1.19);
  a.rotation.y=Math.sin(j*5.96)*1.17;
  ball(a,black,0,.77,0,.66,.89,.64,0,7);
  ball(a,white,0,.76,.27,.57,.81,.57,0,7);
  ball(a,black,0,1.65,0,.6,.64,.64,0,8);
  for(const k of both){
   ball(a,white,k*.19,1.65,.18,.46,.43,.5,0,7);
   ball(a,black,k*.36,1.73,.58,.09,.11,.085,0,5);
   ball(a,0xff7113,k*.24,.11,.37,.18,.14,.39,0,6)
  }
  cyl(a,red,0,1.54,.79,.33,.8,.01,6).rotation.x=PI/2;
  ball(a,gold,0,1.54,.59,.27,.32,.16,0,6)
 }
}
export function surfing(g){
 for(const k of [-1,0,1]){
  const x=1.46*k;
  ball(g,[0x56c3f0,red,0xf9c341][k+1],x,2,0,.71,3,.26,0,8).rotation.z=-k*.183;
  box(g,white,x,2,.21,.23,5.29,.09).rotation.z=-k*.183
 }
}
// Cromarty Firth's distinctive harbour skyline.
export function rig(g){
 for(const side of both)for(const k of both){
  cyl(g,0xaf372e,k*9,3,side*7,2.9,10,2.61,8);
  cyl(g,gold,k*9,10,side*7,2.69,6,2.5,8)
 }
 for(const j of [13,16])box(g,ochre,0,j,0,27,.94,21);
 for(let i=-3;i<=3;i++)for(const side of both)box(g,wood,i*4.1,14.61,side*9.5,.71,3.56,.84);
 box(g,white,8.66,19,1.51,6.41,7.28,15);
 for(const y of [19,21])box(g,black,8.68,y,1.55,6.61,.94,15.35);
 cyl(g,0x336c62,9,22.91,3,6.79,.51,6.79,8);
 for(const side of both)for(const k of both){
  const v=j=>[side*(3.86-.54*j),16+4.61*j,k*(3.86-.54*j)];
  rod(g,white,v(0),v(5),.31);
  for(let i=0;i<5;i++){
   const [x,y,z]=v(i+1);
   rod(g,i>=3?red:white,v(i),[-x,y,z],.14);
   rod(g,ochre,v(i+1),[x,y,-z],.2)
  }
 }
 rod(g,gold,[-8,16,3],[-8,23,3],.93);
 rod(g,gold,[-8,22,3],[-24,32,4],.73);
 rod(g,gold,[-24,32,4],[-24,23,4],.11)
}
