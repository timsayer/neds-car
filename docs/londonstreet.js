// Street furniture and vehicles from London. The caller stamps the finished
// meshes so a line of cabs or kiosks shares the same vertex buffer.
import {group,box,ball,cyl,rod,quad,faces,PI,TAU} from './render.js';
import {sign} from './roadsigns.js';
const both=[-1,1],red=0xe31729,navy=0x122034,black=0x141821,ivory=0xffefca,
 gold=0xffc131,cream=0xfff6de,chrome=0xadc0c9,glass=0x336187,jet=0x131923,white=0xfffbee;

function face(p,x,y,z,theta=0){const g=group(p,x,y,z);g.rotation.y=theta;return g}
function rect(p,c,x,y,z,w,h){
 const l=x-w*.5,r=x+w*.5,b=y-h*.5,t=y+h*.5;
 quad(p,c,[l,b,z],[r,b,z],[r,t,z],[l,t,z])
}
// Reuse the road lettering before the enclosing mesh is batched. Compress
// its extrusion, as destination blinds and enamel signs sit behind glass.
export function lettering(p,label,x,y,z,w,h,bg,ink){
 const {v,idx}=sign(null,label,w,h,bg,ink).data,coords=[],colors=[];
 for(let i=0;i<v.length;i+=11){
  coords.push([v[i],v[i+1],v[i+2]*.24]);
  colors.push(v[i+6]<<16|v[i+7]<<8|v[i+8])
 }
 faces(p,colors,coords,Array.from(idx)).position.set(x,y,z)
}
function wheel(g,x,z,r,hub){
 cyl(g,0x121926,x,r,z,r,.22,r,10).rotation.z=PI/2;
 cyl(g,hub,x+Math.sign(x)*.105,r,z,r*.55,.073,r*.55,9,.24).rotation.z=PI/2
}
function bus(p){
 // Open-platform double-decker with offset cab, split windscreen,
 // cream waistline and the old cross-city route 15 destination blind.
 box(p,red,0,2.18,-.56,2.59,3.48,9.17);
 box(p,red,0,3.57,0,2.67,1.94,10.72);
 box(p,black,0,.61,-.53,2.66,.32,9.22);
 box(p,red,0,2.34,0,2.65,.61,10.66);
 box(p,ivory,0,2.09,0,2.69,.11,10.73);
 box(p,ivory,0,4.42,0,2.7,.11,10.64);
 ball(p,red,0,4.48,0,1.36,.39,5.38,.09,12);
 for(const s of both){
  wheel(p,s*1.24,-3.73,.55,red);wheel(p,s*1.24,3.04,.55,red);
  const q=face(p,s*1.34,0,0,s*PI/2);
  for(let j=-3;j<=3;j++){
   const x=j*1.48;
   rect(q,navy,x,3.71,.02,1.34,1.15);
   rect(q,glass,x,3.76,.04,1.19,1);
   rect(q,chrome,x,4.01,.06,1.31,.059);
   if(x*s< -3.6)continue;
   rect(q,navy,x,1.59,.02,1.33,.87);
   rect(q,glass,x,1.59,.04,1.16,.74)
  }
  lettering(q,'LONDON',0,2.63,.04,5.22,.84,0x133f63,ivory);
  box(p,red,s*1.12,1.23,-5.23,.36,1.72,.51);
  box(p,ivory,s*1.07,.8,-5.53,.26,.22,.13);
  box(p,red,s*.98,1.29,5.22,.31,1.89,.23)
 }
 const front=face(p,0,0,-5.4,PI);
 lettering(front,'15  TOWER HILL',0,2.45,.07,2.56,.76,jet,ivory);
 for(const s of both)rect(front,glass,s*.64,3.69,.02,1.14,1.14);
 box(front,red,-.51,1.2,0,1.14,1.48,.46);
 rect(front,glass,-.54,1.57,.24,.97,.79);
 rect(front,black,.46,1.27,.07,1.03,1.36);
 box(front,chrome,0,.49,.23,2.57,.12,.16);
 for(let i=-2;i<=2;i++)rect(front,chrome,.47+i*.17,1.17,.09,.069,.81);
 // Rear stairs, conductors' pole, platform and UK yellow rear plate.
 for(let j=0;j<4;j++)box(p,0x542b2d,.64,.4+j*.44,4.21+j*.23,1,.38,.7);
 box(p,red,.45,1.24,5.21,1.45,1.89,.18);
 box(p,navy,0,.26,4.61,2.54,.23,1.56);
 cyl(p,gold,-.91,1.23,4.47,.054,1.98,.054,5);
 rect(p,gold,.52,.65,5.34,.75,.23);
 rect(p,red,.75,1.27,5.37,.39,.33);
 lettering(p,'15',0,2.52,5.39,.89,.64,navy,white);
 rect(p,glass,0,3.6,5.37,2.02,1.04)
}
function taxi(p){
 box(p,jet,0,.69,0,1.98,.86,4.83,0,.24);
 box(p,black,0,1.21,.43,1.92,1.05,3.55,0,.18);
 ball(p,black,0,1.75,.43,1.02,.29,1.94,.22,10);
 for(const s of both){
  wheel(p,s*.94,1.58,.39,chrome);wheel(p,s*.94,-1.55,.39,chrome);
  const g=face(p,s*.98,0,.38,PI/2*s);
  for(let j=-1;j<=1;j++)rect(g,glass,j*1.12,1.38,.012,.98,.62);
  rect(g,chrome,0,1.02,.027,3.51,.06);
  for(const z of [-1,.14])rect(g,chrome,z,.88,.044,.22,.08);
  box(p,black,s*1.06,1.23,-1.12,.27,.19,.26);
  cyl(p,ivory,s*.73,.8,-2.43,.19,.09,.19,8,-1).rotation.x=PI/2;
  box(p,0xcf2c24,s*.83,.83,2.42,.23,.37,.09)
 }
 rect(p,glass,0,1.34,2.22,1.62,.59);
 box(p,chrome,0,.41,0,1.97,.11,4.97);
 box(p,0xe8a42b,0,2.11,-.33,1.03,.33,.33);
 lettering(p,'TAXI',0,2.11,-.14,.96,.32,gold,jet);
 const front=face(p,0,0,-1.35,PI);
 rect(front,glass,0,1.39,.02,1.74,.61);
 lettering(front,'TAXI',0,2.11,-.85,.96,.32,gold,jet);
 for(let i=-4;i<=4;i++)rect(front,chrome,i*.1,.79,1.09,.056,.59);
 rect(p,gold,0,.69,2.44,.71,.18)
}
function kiosk(p){
 box(p,navy,0,.14,0,1.23,.18,1.23);
 box(p,red,0,1.44,0,1.18,2.68,1.18);
 box(p,red,0,2.79,0,1.31,.13,1.31);
 ball(p,red,0,2.81,0,.74,.29,.74,.16,9);
 for(let j=0;j<4;j++){
  const g=face(p,0,0,0,j*PI/2);
  for(let i=0;i<8;i++){
   rect(g,0x244565,0,.44+i*.225,.61,.91,.179);
   for(const s of both)rect(g,red,s*.29,.44+i*.225,.64,.037,.2)
  }
  lettering(g,'TELEPHONE',0,2.3,.625,1.04,.26,white,jet);
  rect(g,gold,0,2.59,.61,.27,.08);
  for(const k of [-1,0,1])rect(g,gold,k*.12,2.66,.62,.05,k?.085:.166)
 }
}
function tube(p){
 for(const s of both)cyl(p,0x1a3454,s*1.02,1.9,0,.056,3.8,.056,6);
 const at=(t,r)=>[r*Math.sin(t*TAU/24),r*Math.cos(t*TAU/24)+3.44,0];
 for(let j=0;j<24;j++)quad(p,red,at(j,.61),at(j,.92),at(j+1,.92),at(j+1,.61));
 for(const s of both)lettering(face(p,0,0,0,s===1?0:PI),'UNDERGROUND',0,3.44,.04,2.36,.52,0x142e7e,white)
}
function chips(p){
 const tile=0x186d78;
 box(p,0xac563b,0,3.81,0,11.6,8.11,6.6);
 box(p,navy,0,7.94,0,12,.36,6.89);
 for(let j=-2;j<=2;j++){
  const x=j*2.19;
  rect(p,white,x,6.36,3.34,1.62,2.21);
  rect(p,glass,x,6.36,3.37,1.38,1.98);
  rect(p,white,x,6.51,3.41,1.44,.08);
  box(p,ivory,x,5.22,3.42,1.89,.15,.41)
 }
 box(p,tile,0,2,3.43,11.72,4.24,.47);
 for(const s of both){
  rect(p,navy,s*3.28,1.85,3.69,3.74,2.52);
  rect(p,glass,s*3.28,1.86,3.74,3.43,2.28);
  box(p,ivory,s*3.28,.82,3.91,3.85,.29,.69);
  for(let j=-2;j<=2;j++){
   const x=s*3.28+j*.61;
   box(p,0xd6a647,x,1.15,3.97,.44,.21,.32);
   box(p,white,x,1.05,4,.57,.16,.41)
  }
 }
 box(p,ivory,0,1.53,3.67,1.92,3.01,.22);rect(p,navy,0,1.74,3.81,1.63,2.29);
 lettering(p,'OPEN',0,1.94,3.85,1.18,.47,red,white);
 lettering(p,'FISH & CHIPS',0,4.34,3.73,11.61,1.39,0x102b44,cream);
 for(let j=-8;j<=8;j++){
  const x=j*.68,c=j%2?white:red;
  quad(p,c,[x-.34,3.53,3.64],[x+.34,3.53,3.64],[x+.34,3.06,4.88],[x-.34,3.06,4.88]);
  rect(p,c,x,2.91,4.87,.68,.32)
 }
 // Double-sided projecting fish sign, legible well before the storefront.
 rod(p,navy,[4.73,6.48,3.52],[4.73,6.48,6.89],.07,.02,6);
 for(const s of both)cyl(p,navy,4.73,6.01,5.63+s*.57,.051,.94,.051,6);
 const fish=face(p,4.73,5.33,5.67,PI/2);
 ball(fish,0x1f9db7,0,0,0,.96,.49,.18,.18,8);
 faces(fish,gold,[[-.71,.01,0],[-1.41,.48,0],[-1.41,-.47,0]],[0,1,2]);
 ball(fish,white,.56,.1,0,.11,.11,.17,.07,6)
}
export function londonProp(p,type){
 ({bus,taxi,phone:kiosk,tube,shop:chips})[type](p)
}
