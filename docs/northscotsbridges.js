// Piers and suspension details follow the curved deck in race space.
// https://blog.historicenvironment.scot/2025/07/the-power-of-water-sailing-to-the-historic-highlands/
// HES LB52497: Kylesku's curved box girder, paired splayed legs.
// https://www.transport.gov.scot/media/sf3dehpz/nmc-schedule-2-appendix-4-structures-north-west.pdf#page=126
import {group,box,cyl,rod,quad,batch} from './render.js';
import {frame} from './track.js';
const steel=0x56707e,concrete=0xbab7ac,both=[-1,1],white=0xefeee2;
export function bridge(root,{name,s,span,height}){
 const centre=frame(s).pos,g=group(root,...centre.toArray()),depth=height+6;g.name=name;
 const at=(d,x,y)=>frame(s+d).at(x,y).sub(centre).toArray();
 const trial=(d,x,y)=>{
  const a=group(g,...at(d,x,y));a.rotation.y=frame(s+d).yaw;return a
 };
 const kessock=name==='Kessock Bridge',kylesku=name==='Kylesku Bridge',stone=name==='Laxford Bridge';
 const n=kessock||kylesku?2:stone?3:6,step=span/n;
 for(let j=0;j<n;j++){
  const d=(j-(n-1)*.5)*step,a=trial(d,0,-depth);
  if(stone){
   box(a,0x857565,0,depth*.42,0,16.5,depth*.86,3.47);
   for(const k of both)for(let i=0;i<12;i++){
    const pt=(i,r)=>[k*8.63,depth-9+r*Math.sin(i*Math.PI/12),step*.5+r*Math.cos(i*Math.PI/12)];
    quad(a,0x998d7d,pt(i,7),pt(i+1,7),pt(i+1,9),pt(i,9));
    quad(a,0x766d62,pt(i,9),pt(i+1,9),[8.63*k,depth-1,pt(i+1,9)[2]],[8.63*k,depth-1,pt(i,9)[2]])
   }
  }else if(kylesku){
   box(a,concrete,0,1,0,12,6,6);
   for(const k of both)for(const e of both)rod(g,concrete,at(d,4*k,-depth+2),at(d+step*.28*e,k*6.84,-1.43),1.71,0,4)
  }else{
   for(const k of both)cyl(a,concrete,k*6.11,depth*.5-.93,0,1.49,depth-1.86,1.41,8);
   box(a,concrete,0,depth-2.67,0,kessock?23.84:17.63,2.84,4.17)
  }
  if(!kessock)continue;
  for(const k of both){
   box(a,steel,k*10.71,depth+13.34,0,1.64,30.92,2.58);
   box(a,white,k*10.71,depth+28.92,0,1.78,.83,2.71);
   cyl(a,0xdb4127,k*10.71,depth+29.67,0,.27,.65,.27,6,-1);
   for(const e of both)for(let i=0;i<6;i++){
    const u=d+e*(9+i*4.06),v=8.54+i*3.66;
    const pt=b=>at(d+(u-d)*b,10.62*k,v+(.96-v)*b);
    for(let z=0;z<4;z++)rod(g,white,pt(z/4),pt((z+1)/4),.137,.35,6);
    box(trial(u,k*10.42,0),steel,0,.14,0,1.13,2.19,1.16)
   }
  }
 }
 for(const k of both)for(let j=0;j<16;j++){
  const d=-span*.5+j*span/16;
  rod(g,stone?0x907a68:kessock?steel:concrete,at(d,9.4*k,-.98),at(d+span/16,9.4*k,-.98),.83,0,5)
 }
 batch(g);g.range=450
}
// Compact stone pavements, timber benches, lamps and planters. Sampling the
// race line directly keeps the kerb aligned as the street curves away.
export function pavement(root,s,width,side,city=false){
 const p=frame(s).pos,g=group(root,...p.toArray()),iron=0x1b353c;
 const at=(u,x,y)=>frame(s+u).at(x*side,y).sub(p).toArray();
 const n=Math.ceil(width/2.4),h=width/n;
 for(let i=0;i<n;i++){
  const a=i*h-width/2,b=a+h;
  const strip=(x,y,z,w,c)=>quad(g,c,at(a,x,y),at(a,z,w),at(b,z,w),at(b,x,y));
  strip(9.37,-.11,9.37,.18,0x91877d);
  strip(9.37,.18,9.77,.18,i%2?0xe2d3ba:0xd6c8bb);
  strip(9.77,.18,20.8,.14,i%2?0xaf9e8f:0xb5a496);
  strip(20.8,.14,20.8,-3.55,0x78685c)
 }
 for(const k of [-1,1]){
  const d=width*.5*k;
  quad(g,0x797061,at(d,9.37,.16),at(d,20.8,.14),at(d,20.8,-3.55),at(d,9.37,-3.55))
 }
 const count=city?7:2;
 for(let i=0;i<count;i++){
  const u=(i-(count-1)/2)*(width-8)/(count-1),f=frame(s+u);
  const lamp=group(g,...at(u,11.23,0));lamp.rotation.y=f.yaw;
  cyl(lamp,iron,0,.89,0,.34,1.62,.28,8);
  cyl(lamp,iron,0,3.66,0,.164,7.51,.113,7);
  cyl(lamp,iron,0,6.96,0,.5,.37,.62,5);
  cyl(lamp,0xffdb78,0,7.67,0,.48,1.22,.74,5,-1);
  cyl(lamp,iron,0,8.61,0,.94,.77,.13,5);
  if(i===count-1)continue;
  const bench=group(g,...at(u+4.12,12,.15));bench.rotation.y=f.yaw;
  if(i%2&&city){
   for(const j of [-1,1])box(bench,iron,0,.45,j*1.47,1.02,.96,.21);
   box(bench,0x794e34,0,.94,0,1.27,.28,4.19);
   box(bench,0x794e34,side*.56,1.47,0,.19,.99,4.17)
  }else{
   box(bench,0x605044,0,.57,0,1.2,1.2,4.7);
   for(let j=0;j<8;j++){
    const z=(j-3.5)*.54;
    cyl(bench,0x467337,0,1.21,z,.72,.88,.41,5);
    cyl(bench,[0xe54972,0xfbd35b,0xf5f3e8][j%3],0,1.74+.19*Math.sin(j*1.71),z,.47,.33,.23,5)
   }
  }
 }
 batch(g);g.range=260
}
