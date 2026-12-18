// Street modules share vertex buffers between blocks. Stone bands, shop fronts
// and tiles use the same proportions in the full and distant versions.
import {box,cyl,ball,rod,quad,shade,PI} from './render.js';
import {lettering} from './londonstreet.js';
const sides=[-1,1],iron=0x253739,glass=0x2d4254,cream=0xfff2d1;
const italy=[0xdc905d,0xd09866,0xddaa74,0xce785a,0xe6be88,0xe0b587,0xc96c48,0xe8c9a0];
const hungary=[0xc7b598,0xedcd95,0x9bb9af,0xd9aea0,0xebceae,0xe1ba7c,0xc5b9aa,0x97b1ba];
const shops=[
 ['GELATO','PIZZERIA','LIBRI','FORNO','CAFFÈ','PASTA','FIORI','TRATTORIA'],
 ['PÉKSÉG','CUKRÁSZDA','KÖNYV','KÁVÉHÁZ','VIRÁG','PIAC','PRESSZÓ','ÉTTEREM']
];
function panel(p,c,x,y,z,w,h){
 const a=x-w/2,b=x+w/2,l=y-h/2,u=y+h/2;
 quad(p,c,[a,l,z],[b,l,z],[b,u,z],[a,u,z])
}
function arch(p,x,y,z,r,trim){
 for(let i=0;i<8;i++){
  const v=(k,d)=>[x+Math.cos(k*PI/8)*d,y+Math.sin(k*PI/8)*d,z];
  quad(p,trim,v(i,r),v(i,r+.2),v(i+1,r+.2),v(i+1,r));
  quad(p,glass,v(i,r),v(i+1,r),[x,y,z],[x,y-.01,z])
 }
}
export function elevation(p,rome,k,far){
 const col=(rome?italy:hungary)[k],ink=[0x204239,0x793b32,0x203b41,0x3c564b][k%4];
 const roof=rome?[0xa54f3d,0xb76744,0xc06546][k%3]:[0x3b5460,0x51726d,0x524c56,0x8c5341][k%4];
 const stone=rome?0xefd1a1:0xf1e4c7,trim=rome?0xc5a17a:0xbfa787;
 const levels=rome?2+k%3:3+k%2,step=rome?3.46:3.95,h=5.05+levels*step;
 box(p,col,0,h/2-.69,0,17.5,h+1.38,10);
 box(p,stone,0,2,0,17.63,5.57,10.22);
 for(const s of sides){
  const rise=rome?.3:.65;
  box(p,roof,0,h+rise*2.5,2.6*s,17.83,.49,5.62/Math.cos(rise)).rotation.x=s*rise;
  box(p,stone,8.22*s,h/2,5.056,.8,h,.19);
  box(p,trim,s*5.6,h+(rome?1.53:2.48),-1.08,1,2.33,.89);
  box(p,roof,s*5.6,h+(rome?2.74:3.66),-1.08,1.25,.22,1.21)
 }
 for(const y of [4.9,h-.15])box(p,cream,0,y,0,17.96,.37,10.73);
 // Exposed end walls are visible above parks and on the outside of bends.
 for(const side of sides){
  for(let j=0;j<levels;j++)for(const z of [-2.65,0,2.65]){
   const y=5.02+(j+.46)*step;
   const end=(c,w,h,dx,dy=0)=>{
    const x=side*(8.75+dx),l=z-w/2,r=z+w/2,a=y+dy-h/2,b=y+dy+h/2;
    quad(p,c,[x,a,l],[x,b,l],[x,b,r],[x,a,r])
   };
   end(stone,1.67,2.36,.023);end(glass,1.29,2.04,.052);
   if(!far){end(cream,.073,2.04,.075);end(cream,1.91,.15,.085,-1.15)}
  }
  // Close the pitched roof beneath the terracotta or slate ridge.
  const x=side*8.73;
  quad(p,col,[x,h-.34,-5],[x,h-.34,5],[x,h+(rome?1.53:3.42),.12],[x,h+(rome?1.53:3.42),-.12])
 }
 for(let j=0;j<levels;j++){
  const y=5.02+(j+.46)*step;
  for(let i=-2;i<=2;i++){
   const x=i*3.33,w=rome?1.27:1.66;
   panel(p,stone,x,y,5.12,w+.37,2.47);
   panel(p,glass,x,y,5.14,w,2.14);
   if(rome)for(const s of sides)panel(p,ink,x+s*1.035,y,5.18,.55,2.17);
   if(far)continue;
   panel(p,cream,x,y,5.17,.078,2.14);panel(p,cream,x,y+.49,5.18,w,.081);
   box(p,stone,x,y-1.18,5.21,w+.52,.145,.48);
   if(!rome){
    for(const s of sides)box(p,cream,x+s*.567,y+1.42,5.17,1.27,.159,.36).rotation.z=-s*.34;
    if(j===0&&i===0){
     box(p,stone,0,y-1.04,5.65,3.9,.25,1.47);
     for(let n=-6;n<=6;n++)panel(p,iron,n*.29,y-.59,6.34,.075,.95);
     box(p,iron,0,y-.17,6.34,3.8,.1,.1)
    }
   }else if((i+k+j)%5===0){
    box(p,0xa8533a,x,y-1.04,5.36,1.38,.29,.35);
    for(let n=-2;n<=2;n++)ball(p,n%2?0x488342:0xdb3651,x+n*.26,y-.81,5.4,.18,.16,.16,0,6)
   }
  }
 }
 for(let i=-2;i<=2;i++){
  const x=i*3.26;
  panel(p,glass,x,1.39,5.19,2.53,2.93);
  arch(p,x,2.85,5.2,1.265,trim);
  panel(p,ink,x,.52,5.23,2.53,.63);
  if(!far)panel(p,stone,x,1.75,5.24,.11,2.25)
 }
 if(!rome&&k%2===0){
  // Copper corner cupola, drum, ribs and spire.
  const x=k%4?6.34:-6.34;
  cyl(p,stone,x,h+1.1,2.59,2.36,2.8,2.28,8);
  cyl(p,roof,x,h+3.78,2.59,2.64,2.95,1.23,8);
  cyl(p,roof,x,h+6.22,2.59,1.24,2.1,.14,8);
  ball(p,0xe5b647,x,h+7.41,2.59,.29,.35,.29,0,6)
 }
 if(far)return;
 lettering(p,shops[rome?0:1][k],0,4.22,5.47,8.45,.99,ink,cream);
 if(rome||k%3!==0){
  for(let i=-6;i<=6;i++){
   const c=i%2?cream:ink;
   box(p,c,i*.82,3.31,5.94,.83,.1,1.56).rotation.x=.36;
   panel(p,c,i*.82,2.91,6.68,.83,.27)
  }
 }
}
export function umbrellaPine(p,k){
 const h=8+k*1.56;
 cyl(p,0x704932,0,h*.43,0,.34,h*.86,.22,8);
 for(let i=0;i<6;i++){
  const x=2*Math.cos(i*2.4),z=2*Math.sin(i*2.4);
  rod(p,0x704932,[0,h*.59,0],[x,h-.25,z],.14,0,6);
  ball(p,[0x395836,0x426532,0x597d38][(i+k)%3],x,h+i*.1,z,2.33,1.13,2.41,0,7)
 }
 ball(p,0x668b43,0,h+1,0,3.37,1.31,3.22,0,8);
 shade(p,0,.03,.1,3.58,3.58,.25)
}
export function kiosk(p,rome){
 const trim=rome?0xb8423e:0x1c5952;
 box(p,trim,0,.61,0,2.99,1.12,1.37);
 for(const side of sides){
  cyl(p,iron,side*1.32,.48,0,.45,.18,.45,10).rotation.z=PI/2;
  box(p,trim,side*1.37,1.92,0,.09,1.94,.1)
 }
 box(p,cream,0,1.21,0,3.28,.14,1.67);
 for(let i=-3;i<=3;i++){
  box(p,i%2?cream:trim,i*.48,2.78,0,.49,.17,2).rotation.x=.13;
  if(rome)ball(p,[0xf58786,0xf0dfa8,0x9fc775,0xa16d5e][Math.abs(i)],i*.38,1.34,.16,.213,.31,.19,0,7);
  else for(let d=0;d<3;d++)cyl(p,d%2?0xc77335:0xf0ae4f,i*.38,1.35+d*.115,0,.18,.16,.16,8)
 }
 lettering(p,rome?'GELATI':'LÁNGOS',0,2.48,1,3.41,.67,trim,cream)
}
