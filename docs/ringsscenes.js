// Original stylised miniature scenery made from the game's own 3D geometry.
// Locations and characters are literary references; no film/game meshes or images.
import {along,frame,length,openRoad} from './track.js';
import {PI,TAU,ball,batch,box,cyl,faces,group,ring,rod,shade,clamp} from './render.js';
import {sign} from './roadsigns.js';
import {terrainHeight} from './ringsterrain.js';
const cream=0xf0d5a5, ivory=0xfff1d2, gold=0xffcb70, bark=0x69432b, iron=0x45424c,
 rock=0x737075, dark=0x26212c, grass=0x7da33d, light=0xffbb77, water=0x3d91a9;
const pick=(n,a)=>a[Math.abs(n*19+7)%a.length];
// Keep already batched nested signs and architectural details when merging
// the surrounding mesh. The renderer's batch() consumes geometry children,
// so reparent pre-batched descendants with their exact local transforms.
export function sealScene(g,range=430){
 g.updateWorldMatrix(true,true);
 const inverse=g.matrixWorld.clone().invert(),children=[];
 g.traverse(q=>{if(q!==g&&q.data)children.push({q,m:inverse.clone().multiply(q.matrixWorld)})});
 for(const {q} of children)q.removeFromParent();
 batch(g).range=range;
 for(const {q,m} of children){
  m.decompose(q.position,q.quaternion,q.scale);g.add(q);
 }
 return g;
}
const seal=sealScene;
const rot=(q,y)=>{q.rotation.y=y;return q};
function medallion(g,x,y,z,c,r=.3){
 cyl(g,c,x,y,z,r,.14,r,16).rotation.x=PI/2;
}
function panel(g,x,y,z,c,w,h){box(g,c,x,y,z,w,h,.14,0,.02)}
function arch(g,w,h,d,c,z=0,y=0,base=.75){
 // Wedge-like voussoirs, narrow seams, large silhouette rather than a flat sign.
 const r=w/2,vertical=h-r;
 for(const k of [-1,1])for(let j=0;j<Math.ceil(vertical/base);j++){
  const m=Math.min(base,vertical-j*base);
  if(m>0)box(g,c,k*(r+.52),y+j*base+m/2,z,1.1,m-.035,d);
 }
 for(let j=0;j<16;j++){
  const a=(j+.5)*PI/16,x=Math.cos(a)*(r+.53),q=box(g,pick(j,[c,c,0xa59b87]),x,y+vertical+Math.sin(a)*(r+.53),z,1.17,(r+.53)*PI/16-.035,d);
  q.rotation.z=a;
 }
}
function roof(g,x,y,z,w,d,h,c){
 const a=[x-w/2,y,z-d/2],b=[x+w/2,y,z-d/2],e=[x,y+h,z-d/2],
       f=[x-w/2,y,z+d/2],j=[x+w/2,y,z+d/2],k=[x,y+h,z+d/2];
 faces(g,c,[a,e,k,f,b,j,k,e,a,b,e,f,k,j],[0,1,2,0,2,3,4,5,6,4,6,7,8,9,10,11,12,13],.025);
 rod(g,0x785035,e,k,.13);
 for(let i=-1;i<=1;i++){const zz=z+i*d*.27;rod(g,c,[x-w/2,y,zz],[x,y+h,zz],.055)}
}
function window(g,x,y,z,r=.48,c=0xf8cf76){
 medallion(g,x,y,z,0x674931,r+.095);medallion(g,x,y,z+.08,c,r);
 box(g,0x694a32,x,y,z+.18,.065,2*r,.07);box(g,0x694a32,x,y,z+.18,2*r,.065,.07);
}
function lantern(g,x,y,z,c=0xffc36a){
 box(g,0x443b39,x,y,z,.31,.53,.31);
 box(g,c,x,y,z+.04,.22,.37,.24,0,-1);
 cyl(g,0x3b3838,x,y+.33,z,.25,.18,.12,6);
}
function banner(g,x,y,z,w,h,c,emblem){
 rod(g,0x755035,[x,y-h*.5-.5,z],[x,y+h*.66,z],.085);
 box(g,c,x+w*.49,y,z,w,h,.08,0,.01);
 if(emblem==='tree'){
  rod(g,ivory,[x+w*.5,y-h*.28,z+.07],[x+w*.5,y+h*.25,z+.07],.075);
  for(const k of [-1,1])for(let j=0;j<3;j++)rod(g,ivory,[x+w*.5,y+h*(j*.13-.12),z+.08],[x+w*(.5+k*.25),y+h*(j*.13+.03),z+.08],.048)
 }else if(emblem==='horse'){
  ball(g,ivory,x+w*.49,y,z+.07,w*.28,h*.16,.035);
  rod(g,ivory,[x+w*.65,y,z+.07],[x+w*.72,y+h*.21,z+.07],.11);
  ball(g,ivory,x+w*.74,y+h*.23,z+.07,w*.14,h*.085,.035)
 }else if(emblem==='star'){
  for(let a=0;a<8;a++)rod(g,ivory,[x+w*.5,y,z+.06],[x+w*(.5+.29*Math.sin(a*PI/4)),y+h*.21*Math.cos(a*PI/4),z+.06],.043)
 }
}
function fence(g,x,z,len,axis='z',c=0x8b623f){
 for(let i=0;i<=len;i+=2.5){
  const xx=x+(axis==='x'?i:0),zz=z+(axis==='z'?i:0);
  box(g,c,xx,.76,zz,.16,1.45,.16);
  if(i<len)for(const y of [.42,1.05])box(g,c,xx+(axis==='x'?1.25:0),y,zz+(axis==='z'?1.25:0),axis==='x'?2.5:.14,.11,axis==='z'?2.5:.14)
 }
}
function flowering(g,x,z,n=8){
 for(let i=0;i<n;i++){
  const xx=x+(i%4)*.63, zz=z+Math.floor(i/4)*.66;
  rod(g,0x458045,[xx,0,zz],[xx,.56,zz],.035);
  ball(g,pick(i,[0xfbc338,0xffe3e9,0xb14f9a,0xff8c55]),xx,.61,zz,.20,.15,.20,.07,7)
 }
}
function tree(g,x,z,h=9,tint=0x4f803f,shape='oak'){
 const t=group(g,x,0,z);
 const lean=h*.05;
 rod(t,bark,[0,-.3,0],[lean,h*.79,0],h*.07, .01,8);
 if(shape==='pine'){
  for(let j=0;j<4;j++)cyl(t,tint,lean,h*(.42+j*.155),0,h*(.27-j*.039),h*.39,.08,7)
 }else{
  for(let i=0;i<5;i++){
   const a=i*TAU/5,xx=Math.cos(a)*h*.24,zz=Math.sin(a)*h*.23;
   rod(t,bark,[lean,h*.40,0],[xx+lean,h*.75,zz],h*.036,.015,7);
   ball(t,pick(i,[tint,tint,0x73964d]),xx+lean,h*(.80+(i%2)*.1),zz,h*.25,h*.24,h*.24,.01,9)
  }
  ball(t,tint,lean,h*.98,0,h*.25,h*.23,h*.24,.01,9)
 }
 return t
}
function rugged(g,x,z,h,r,c=rock,snow=false){
 // Hand-shaped crags, with ledges and offset crowned peaks rather than cones.
 const n=7,pts=[],ix=[],cap=[];
 const wave=(i,j)=>.84+.24*Math.sin((i+1)*4.72+j*2.6+x*.037+z*.11);
 const levels=[[-.4,1],[h*.20,.97],[h*.52,.79],[h*.73,.54],[h*.92,.23],[h,.035]];
 for(let j=0;j<levels.length;j++)for(let i=0;i<n;i++){
  const a=i*TAU/n,rad=r*levels[j][1]*wave(i,j);
  pts.push([x+Math.cos(a)*rad+j*h*.014,levels[j][0]+(j&&j<5?Math.sin(i*2.1+j)*h*.027:0),z+Math.sin(a)*rad*.84-j*h*.019]);
 }
 for(let j=0;j<levels.length-1;j++)for(let i=0;i<n;i++){
  const k=j*n+i,l=j*n+(i+1)%n,ar=snow&&j>=3?cap:ix;
  ar.push(k,l,l+n,k,l+n,k+n)
 }
 faces(g,c,pts,ix,.005);
 if(cap.length)faces(g,0xe6eeed,pts,cap,.005);
}
function boulder(g,x,y,z,w,h,d,c=rock){let q=ball(g,c,x,y,z,w,h,d,.015,7);q.rotation.y=x*.17;q.rotation.z=z*.09;return q}
function wall(g,x,y,z,w,h,d,c=rock,stoneW=2.5){
 box(g,c,x,y+h/2,z,w,h,d);
 for(let j=0;j<Math.floor(h/1.35);j++)for(let i=0;i<Math.floor(w/stoneW);i++){
  let xx=x-w/2+(i+.5)*stoneW+(j%2?.24:0);
  box(g,pick(i+j,[c,c,0x9c978b,0x77716f]),xx,y+.55+j*1.35,z+d/2+.02,stoneW-.08,1.21,.05);
 }
}
function battlements(g,x,y,z,w,c=ivory,step=2.8){
 for(let i=-w/2+step/2;i<w/2;i+=step)box(g,c,x+i,y+.65,z,step*.50,1.3,.78);
}
function tower(g,x,z,h,r,c=ivory,point=false){
 cyl(g,c,x,h*.48,z,r,h*.96,r*.82,12,.015);
 for(let j=0;j<Math.floor(h/4);j++)cyl(g,pick(j,[c,0xb6b2a6]),x,2+j*4,z,r*1.012,.21,r*1.012,12,.01);
 for(let j=0;j<3;j++)box(g,0x35323d,x,h*(.30+j*.22),z+r*.89,.50,1.48,.13);
 if(point)cyl(g,0x57636f,x,h+3,z,r*1.22,7,.08,8);
 else{
  cyl(g,c,x,h,z,r*1.16,.78,r*1.16,12);
  for(let i=0;i<12;i++)box(g,c,x+r*Math.sin(i*TAU/12),h+.87,z+r*Math.cos(i*TAU/12),.87,1.4,.85)
 }
}
function cottage(g,w=9,d=7,c=cream,tiles=0x976736){
 wall(g,0,0,0,w,3.9,d,c,2.3);
 roof(g,0,3.95,0,w+.8,d+.8,2.5,tiles);
 panel(g,0,1.3,d/2+.09,0x67462f,1.1,2.72);
 for(const x of [-w*.29,w*.29]){
  panel(g,x,2.20,d/2+.085,0x774e35,1.20,1.45);
  panel(g,x,2.20,d/2+.18,0xe6bd70,1.02,1.22);
  box(g,0x775039,x,2.20,d/2+.27,.10,1.28,.13);
  box(g,0x775039,x,2.20,d/2+.27,1.10,.10,.13);
  box(g,0x946944,x,1.45,d/2+.25,1.4,.18,.50);
 }
 for(const k of [-1,1]){
  box(g,0x795039,k*w*.46,2.0,d/2+.08,.20,4.0,.18);
  rod(g,0x795039,[k*w*.44,3.48,d/2+.15],[k*w*.16,1.90,d/2+.15],.082);
 }
 box(g,0x795039,0,3.78,d/2+.08,w,.19,.21);
 rod(g,0x795039,[-w*.46,3.96,d/2+.18],[0,6.20,d/2+.18],.085);
 rod(g,0x795039,[w*.46,3.96,d/2+.18],[0,6.20,d/2+.18],.085);
 box(g,0x9e8063,w*.29,5.25,-d*.12,.72,1.8,.8);
 lantern(g,.95,2.55,d/2+.20)
}
function hobbitHole(g,door=0x497e43,hill=0x8eab4f,scale=1){
 const p=group(g);p.scale.setScalar(scale);
 ball(p,hill,0,1,-4.8,8.5,5.6,6.7,.01,16);
 // A low, curving earthbank with the round door and two round windows set into a plaster front.
 box(p,cream,0,1.7,2.1,9.35,3.25,1.15,.07);
 for(const k of [-1,1]){
  window(p,k*3.1,1.88,2.79,.68);
  box(p,0x986438,k*3.1,.99,2.91,1.6,.20,.45);
  flowering(p,k*3.1-.8,3.2,8);
 }
 medallion(p,0,1.56,2.83,0x6f4a2c,1.55);
 medallion(p,0,1.56,2.96,door,1.40);
 ring(p,0xc1a56f,0,1.56,3.10,1.42,.075,.025,28);
 for(let i=-3;i<=3;i++)box(p,0x5f5735,i*.35,1.56,3.12,.035,2*Math.sqrt(1.35**2-(i*.35)**2),.05);
 ball(p,gold,.93,1.52,3.26,.14,.14,.11,.07);
 box(p,0x9a6e52,4.9,4.4,-2,.82,2.0,.82);
 box(p,0x6e533e,4.9,5.43,-2,1.08,.17,1.08);
 for(let i=0;i<4;i++)box(p,0xbba17b,0,.09,3.6+i*.66,2.7+i*.13,.16,.64);
 fence(p,-7.2,5,5,'x');fence(p,2.1,5,5,'x');
 flowering(p,-6.7,4.2,12);flowering(p,4.9,4.1,12)
}
function table(g,x,z){
 box(g,0x8b5d31,x,.95,z,1.65,.14,1.10);
 for(const k of [-1,1])for(const n of [-1,1])box(g,0x795232,x+k*.62,.46,z+n*.40,.11,.94,.11);
 for(let j=-1;j<=1;j++)cyl(g,0x5f9066,x+j*.4,1.14,z,.13,.27,.14,7)
}
function stoneCircle(g,rad=12,height=4){
 for(let i=0;i<11;i++){
  const a=i*TAU/11,h=height*(.75+(i%4)*.16),q=boulder(g,Math.cos(a)*rad,h*.42,Math.sin(a)*rad,.82,h*.58,.68,0x8e8c83);
  q.rotation.z=Math.sin(i)*.16;
 }
}
function grate(g,w,h,z,c=0x383d42){
 for(let i=-w/2;i<=w/2;i+=.9)box(g,c,i,h/2,z,.24,h,.30);
 for(let y=1;y<h;y+=2.2)box(g,c,0,y,z,w,.26,.31)
}
function whiteTree(g,x,z){
 const t=group(g,x,0,z);
 rod(t,ivory,[0,0,0],[0,7,0],.43);
 for(let i=0;i<7;i++){
  const a=i*TAU/7,tip=[Math.cos(a)*4,6.5+(i%3)*.65,Math.sin(a)*4];
  rod(t,ivory,[0,3+i%3,0],tip,.18);
  rod(t,ivory,tip,[tip[0]*1.2,tip[1]+1.1,tip[2]*1.2],.075);
 }
 return t
}
function elvenHall(g,scale=1){
 g.scale.multiplyScalar(scale);
 const c=0xe3d3b6,d=0xd5a162;
 box(g,c,0,.55,0,21,1.1,12);
 for(const k of [-1,1])for(let i=-4;i<=4;i++){
  const x=i*2.15;
  cyl(g,c,x,3.1,k*4.8,.30,5.2,.23,8);
  cyl(g,d,x,5.7,k*4.8,.49,.36,.35,8);
 }
 for(const k of [-1,1]){
  box(g,0x6299a8,k*5.1,7.4,0,11,.53,14).rotation.z=-k*.5;
  for(let i=-4;i<=4;i++)rod(g,d,[i*2.35,6,k*6.6],[i*2.35,10,0],.06)
 }
 box(g,d,0,10.05,0,.23,.24,14.9);
 arch(g,4.3,6.2,.55,d,5.5,1.1);
 for(let i=-2;i<=2;i++)box(g,c,0,.14-i*.06,6.6+i*.58,7+i*.5,.28,.58)
}
function falls(g,w=8,h=14){
 // A waterfall tumbles down stepped, fractured rock ledges into a turquoise
 // plunge pool. Irregular ribbons rather than a flat blue-striped wall.
 for(let j=0;j<3;j++){
  const y=h*(.20+j*.30),z=-1.9-j*1.05;
  boulder(g,0,y,z,w*(.77+j*.05),h*.22,3.9,0x657c86);
  for(const k of [-1,1]){
   boulder(g,k*w*.48,y+.38,z+1,w*.25,h*.19,2.8,pick(j,[0x7b8b83,0x677a7e,0x858c83]));
   for(let a=0;a<3;a++)ball(g,0x647f56,k*(w*.55+a*.45),y+1.4,z+1.1,.45,.30,.62,.015,8);
  }
 }
 for(let i=0;i<19;i++){
  const x=(i-9)*w/19,dx=.10*Math.sin(i*3.1),width=w/19*.97;
  const v=[];
  for(let j=0;j<=7;j++){
   const u=j/7,xx=x+dx*Math.sin(j*1.8),z=-1.15+u*5.3+.43*Math.sin(j*1.28);
   v.push([xx-width*.5,h*(1-u)+.14,z],[xx+width*.5,h*(1-u)+.14,z+.11]);
  }
  const idx=[];for(let j=0;j<7;j++){const k=j*2;idx.push(k,k+1,k+2,k+2,k+1,k+3,k+2,k+1,k,k+3,k+1,k+2)}
  faces(g,pick(i,[0xc7ebeb,0x8edbe1,0x58b9cb,0xd8f3ec,0x6fc7d4]),v,idx,-1);
 }
 ball(g,0x60c2cd,0,.13,5,w*.83,.20,5.6,.02,16);
 for(let i=0;i<20;i++){
  const a=i*TAU/20;
  ball(g,pick(i,[ivory,0xdaefec,0xa9d7d9]),Math.cos(a)*w*.48,.42+.13*Math.sin(i),4.6+Math.sin(a)*1.9,.72,.28,.51,.03,9);
 }
 for(const k of [-1,1])for(let j=0;j<5;j++)boulder(g,k*(w*.65+j*.65),.25,4+j*.74,.8,.48,.83,0x8c998c);
}
function statue(g,h=20,colour=0xb7b4a5,pose='king'){
 const base=group(g);
 box(base,colour,0,1,0,5,2,4);
 box(base,colour,0,3.15,0,4,2.3,3.5);
 ball(base,colour,0,h*.46,0,h*.12,h*.24,h*.095,.02,9);
 for(const k of [-1,1])rod(base,colour,[k*h*.055,h*.31,0],[k*h*.055,3,.3],h*.045,.01,8);
 ball(base,colour,0,h*.76,0,h*.077,h*.095,h*.073,.01,9);
 cyl(base,colour,0,h*.88,0,h*.081,h*.08,h*.073,8);
 for(let j=0;j<7;j++)box(base,colour,Math.sin(j*TAU/7)*h*.067,h*.935,Math.cos(j*TAU/7)*h*.07,h*.018,h*.07,h*.025);
 for(const k of [-1,1]){
  ball(base,0x8a8982,k*h*.028,h*.79,h*.066,h*.013,h*.011,h*.006,.01,7);
  rod(base,colour,[k*h*.08,h*.57,h*.055],[k*h*.065,h*.34,h*.081],h*.012,.01,6)
 }
 rod(base,colour,[0,h*.79,h*.070],[0,h*.735,h*.092],h*.014,.01,6);
 ball(base,colour,0,h*.713,h*.048,h*.051,h*.063,h*.052,.01,10);
 for(let j=-2;j<=2;j++)rod(base,colour,[j*h*.025,h*.32,h*.083],[j*h*.036,h*.18,h*.074],h*.011,.01,6);
 if(pose==='king'){
  rod(base,colour,[-h*.10,h*.59,0],[-h*.18,h*.72,.5],h*.037,.01,8);
  rod(base,colour,[-h*.18,h*.72,.5],[-h*.18,h*.87,.45],h*.033,.01,8);
  ball(base,colour,-h*.18,h*.91,.45,h*.047,h*.06,.035*h,.01,8);
  for(let j=0;j<4;j++)rod(base,colour,[-h*.18+(j-1.5)*h*.019,h*.93,.46],[-h*.18+(j-1.5)*h*.019,h*.985,.5],h*.009,.01,6);
  rod(base,colour,[h*.1,h*.57,0],[h*.18,h*.34,.2],h*.042);
  box(base,colour,h*.18,h*.36,.2,.25,h*.46,.25);
 }else{
  for(const k of [-1,1])rod(base,colour,[k*h*.10,h*.62,0],[k*h*.15,h*.35,.5],h*.042)
 }
}
function tent(g,c=0xd4aa77,w=6,d=5,h=4){
 faces(g,c,[[-w/2,0,-d/2],[w/2,0,-d/2],[0,h,-d/2],[-w/2,0,d/2],[w/2,0,d/2],[0,h,d/2]],[0,2,5,0,5,3,1,4,5,1,5,2,0,1,2,3,5,4],.015);
 rod(g,bark,[0,0,d/2],[0,h,d/2],.075);rod(g,bark,[0,0,-d/2],[0,h,-d/2],.075);
}
function boat(g,sail=false){
 const w=3.2,d=9;
 faces(g,0x875b36,[[-w/2,.3,-d*.39],[w/2,.3,-d*.39],[0,1,-d*.57],[-w/2,.3,d*.39],[w/2,.3,d*.39],[0,1,d*.59],[0,-.35,0]],[2,0,6,2,6,1,0,3,6,1,6,4,3,5,6,4,6,5],.03);
 box(g,0xb48a4b,0,.29,0,2.8,.2,6.3);
 for(let i=-2;i<=2;i++)box(g,0x714c37,0,.54,i*1.25,2.9,.14,.27);
 if(sail){
  rod(g,bark,[0,.4,0],[0,9,0],.13);
  faces(g,0xf8e9c4,[[0,8.8,0],[0,1.4,0],[4.5,2.2,.9],[2.3,6.5,.55]],[0,1,2,0,2,3],.015);
  rod(g,bark,[0,1.4,0],[4.6,2.2,.9],.09);
 }else for(const k of [-1,1])rod(g,bark,[k*.6,.95,0],[k*2.8,.32,1.5],.075)
}
function campfire(g,x=0,z=0){
 for(let i=0;i<7;i++){
  const a=i*TAU/7;
  boulder(g,x+Math.cos(a)*.92,.17,z+Math.sin(a)*.92,.39,.27,.34,0x807568);
  rod(g,bark,[x-.72*Math.cos(a),.17,z-.72*Math.sin(a)],[x+.72*Math.cos(a),.25,z+.72*Math.sin(a)],.12)
 }
 for(let i=0;i<4;i++)cyl(g,pick(i,[0xff682d,0xffda60,0xffa12f]),x+(i-1.5)*.20,.72+i*.12,z,.38-i*.055,1.38-i*.10,.02,6,-1)
}
function flame(g,x,y,z,h=3){
 for(let i=0;i<4;i++){
  const p=cyl(g,pick(i,[0xff4a20,0xff891e,0xffde67,0xfff2a5]),x+(i-1.5)*h*.11,y+h*.41,z+(i%2)*.10,h*(.27-i*.03),h*(.92-i*.12),.025,6,-1);
  p.rotation.z=(i-1.5)*.19;
 }
}
function volcano(g,h=62,r=44){
 cyl(g,0x514049,0,h*.40,0,r,h*.80,r*.32,13,.008);
 cyl(g,0x332d39,0,h*.84,0,r*.36,h*.21,r*.25,12,.008);
 cyl(g,0xff642e,0,h*.948,0,r*.247,1.2,r*.25,14,-1);
 for(let i=0;i<9;i++){
  const a=i*TAU/9;
  for(let j=0;j<5;j++){
   const rr=r*(.27+j*.135),yy=h*(.91-j*.17);
   ball(g,pick(i+j,[0xff8e29,0xff4a23,0xe22d27]),rr*Math.cos(a),yy,rr*Math.sin(a),r*.11,1.1,r*.11,-1,8)
  }
  flame(g,r*.21*Math.cos(a),h*.95,r*.21*Math.sin(a),3+(i%4)*1.6)
 }
}
function blackTower(g,h=52){
 for(let i=0;i<4;i++){
  const r=13-i*2.4;cyl(g,pick(i,[0x413340,0x302734,0x4a3640]),0,(i+.5)*10,0,r,10.4,r*.72,8,.01);
  for(let k=0;k<4;k++)rugged(g,Math.cos(k*PI/2)*r*.90,Math.sin(k*PI/2)*r*.90,12+i*7,2.2,0x302633)
 }
 for(const k of [-1,1])rugged(g,k*4.5,0,h,3.7,0x302532);
 // Fiery eye emblem suspended between the forked summit, an original stylised silhouette.
 const e=ball(g,0xffa22d,0,h*.82,1.3,4.1,1.7,1.45,-1,12);
 ball(g,0x941b23,0,h*.82,2.43,2.75,1.06,.44,-1,10);
 box(g,0x332335,0,h*.82,2.88,.28,1.76,.16,0,-1);
}
function web(g,x,y,z,r=4){
 const t=group(g,x,y,z);
 for(let i=0;i<10;i++){
  const a=i*TAU/10,b=(i+1)*TAU/10;
  rod(t,0xcbd5ce,[0,0,0],[r*Math.cos(a),r*Math.sin(a),0],.035,.04,5);
  for(let j=1;j<=4;j++)rod(t,0xb2c4c5,[r*j/4*Math.cos(a),r*j/4*Math.sin(a),0],[r*j/4*Math.cos(b),r*j/4*Math.sin(b),0],.022,.03,5)
 }
}
function skeletal(g,h=4){
 const c=0xd6cfc0;
 ball(g,c,0,h*.82,0,h*.096,h*.12,h*.085,.02,8);
 for(const k of [-1,1]){
  ball(g,dark,k*h*.041,h*.84,h*.071,h*.028,h*.03,.04,.01,7);
  rod(g,c,[k*.10,h*.44,0],[k*h*.13,h*.08,.1],h*.025,.02,6);
  rod(g,c,[k*h*.07,h*.62,0],[k*h*.20,h*.45,.1],h*.024,.02,6)
 }
 rod(g,c,[0,h*.3,0],[0,h*.71,0],h*.027,.02,6);
 for(let j=0;j<4;j++){let f=ring(g,c,0,h*(.44+j*.055),0,h*.09,h*.014,.02,12);f.rotation.x=PI/2;}
}
export function person(root,s,x,opts={}){
 // Modular original character: independent limb animation, distinctive hats,
 // cloaks, shields and accessories. Sizes exaggerated so they read from a kart.
 const {h=3.2,coat=0x4c775e,hat=null,hair=0x774d31,skin=0xf3bb88,boots=0x573d32,
  cloak=null,prop='',phase=0,walk=0,wave=true,label='',fallAt=null,ground=0,crossing=null,dance=false,march=false}=opts;
 const base=along(root,s,x,ground),rig=group(base),body=group(rig),arms=[],legs=[];
 rig.scale.setScalar(h/3.2);
 if(cloak!=null){
  cyl(body,cloak,0,1.45,-.1,.75,1.84,.33,10,.015);
  // Hood opening visible, so dark riders have a black face instead of a copied mask.
  ball(body,cloak,0,2.54,-.03,.41,.51,.38,.01,10);
 }
 ball(body,coat,0,1.72,.01,.44,.64,.34,.025,10);
 box(body,0x6d4e31,0,1.38,.22,.76,.16,.13);
 if(hat!=='hood')ball(body,skin,0,2.46,.07,.36,.39,.32,.03,12);
 else ball(body,skin,0,2.49,.22,.28,.35,.21,.01,10);
 if(hat==='wizard'||hat==='blue'){
  cyl(body,hat==='blue'?0x254a78:0x929499,0,2.72,.02,.66,.09,.66,12);
  cyl(body,hat==='blue'?0x274e86:0x777c86,.08,3.13,.01,.41,.85,.04,9).rotation.z=-.18;
 }else if(hat==='helmet'){
  ball(body,0x99928b,0,2.67,0,.40,.28,.37,.02,9);
  box(body,0xa6a3a0,0,2.51,.34,.11,.38,.09);
 }else if(hat==='crown'){
  cyl(body,gold,0,2.82,.01,.37,.24,.37,10);
  for(let j=0;j<8;j++)cyl(body,gold,.30*Math.sin(j*TAU/8),3,.30*Math.cos(j*TAU/8),.075,.28,.02,5);
 }else if(hat!=='hood'){
  ball(body,hair,0,2.68,-.04,.37,.21,.34,.01,10);
  if(h<2.8)for(let j=0;j<9;j++){const a=j*TAU/9;ball(body,hair,.27*Math.sin(a),2.73+.045*Math.sin(j),.22*Math.cos(a),.125,.14,.12,.025,7);}
 }
 if(hat!=='hood'){
  ball(body,skin,0,2.42,.36,.078,.085,.072,.02,8);
  box(body,0xa76d52,0,2.29,.34,.14,.026,.035);
  for(const k of [-1,1])ball(body,skin,k*.35,2.46,.05,.085,.13,.085,.02,8)
 }
 for(let j=0;j<3;j++)ball(body,gold,0,1.54+j*.17,.34,.035,.038,.026,.03,7);
 if(h<2.8){box(body,0x88643e,-.33,1.53,-.18,.31,.60,.36,.035);rod(body,0xa68752,[-.34,2.08,.25],[.22,1.41,.33],.04)}
 for(const k of [-1,1]){
  if(hat!=='hood')ball(body,dark,k*.11,2.51,.36,.045,.05,.025,.01,7);
  const a=group(rig,k*.43,2.02,0);rod(a,coat,[0,0,0],[k*.16,-.51,.04],.14);
  ball(a,skin,k*.16,-.61,.05,.14,.15,.13,.02,9);
  if(k===1&&prop==='staff'){
   rod(a,0x936539,[.15,-1.18,.12],[.15,1.5,.12],.065);
   ball(a,light,.15,1.53,.12,.14,.17,.14,.02,8);
  }else if(k===1&&prop==='sword'){
   rod(a,0xddd9d4,[.15,-.6,.15],[.15,.74,.15],.065);
   box(a,0xc0a77b,.15,-.23,.15,.44,.12,.13);
  }else if(k===-1&&prop==='shield'){
   medallion(a,-.18,-.46,.24,0x526943,.45);medallion(a,-.18,-.46,.34,0xab9b77,.15);
  }else if(k===1&&prop==='bow'){
   ring(a,0x9d7249,.12,-.22,.13,.55,.055,.01,12);
   rod(a,ivory,[.12,.31,.13],[.12,-.76,.13],.018)
  }
  arms.push(seal(a,270));
  const l=group(rig,k*.23,1.13,0);rod(l,0x6d5446,[0,0,0],[0,-.79,0],.15);
  box(l,boots,0,-.90,.11,h<2.8?.42:.34,.20,h<2.8?.63:.49);
  legs.push(seal(l,270));
 }
 if(hat==='wizard')ball(body,0xd3d2c4,0,2.22,.26,.23,.34,.21,.01,10);
 if(label==='Gimli'){ball(body,0x9d6037,0,2.20,.29,.29,.45,.22,.02,10);for(let i=0;i<3;i++)ball(body,0xb07b47,(i-1)*.13,1.9,.37,.095,.20,.10,.01,8);}
 if(label==='Elrond'||label==='Galadriel'||label==='Arwen'){
  for(const k of [-1,1])rod(body,hair,[k*.26,2.64,-.10],[k*.32,2.02,-.10],.13,.01,8);
  cyl(body,0xd6c393,0,2.80,.01,.37,.055,.37,12,.02);
 }
 seal(body,270);
 if(label){
  const name=group(base,0,h+.75,.15);
  sign(name,label.toUpperCase(),Math.max(3.7,label.length*.45),.64,0x4a493d,0xffefd1).range=150;
 }
 base.moving=true;
 return {s,update(t,carS){
  const d=carS-(crossing?.station??s),u=t*(crossing||march?8:dance?5:2.7)+phase;
  let xx=x+walk*Math.sin(u*.55),at=s+walk*.75*Math.cos(u*.40);
  if(crossing){const a=clamp((d+71-crossing.offset*4)/78);xx=crossing.side*(14-10.6*Math.sin(a*PI*.5));if(d>10)xx+=crossing.side*clamp((d-10)/30)*10}
  if(march){at=s+Math.min(25,Math.max(-20,d*.21));xx=x+Math.sin(u*.47)*.62}
  const f=frame(clamp(at,0,length));
  const down=fallAt===null?0:clamp((carS-fallAt)/24)*3.8;
  base.position.copy(f.at(xx,ground+.02-down));base.rotation.y=f.yaw+(crossing?-crossing.side*PI/2:march?PI:x>0?-0.65:.65);if(dance)rig.rotation.z=.12*Math.sin(u);
  for(let j=0;j<2;j++){
   legs[j].rotation.x=walk?.4*Math.sin(u+(j?PI:0)):0;
   arms[j].rotation.x=walk?-.38*Math.sin(u+(j?PI:0)):.09*Math.sin(u+j);
   arms[j].rotation.z=dance?(j?1:-1)*(.64+.28*Math.sin(u+j)):wave&&j===1?.65+.36*Math.sin(u):0
  }
 }};
}
export function mounted(root,s,x,opts={}){
 const {coat=0x655a4c,horseTint=0x7e4d30,darkRider=false,phase=0,label='',crowned=false,charge=false}=opts;
 const base=along(root,s,x),rig=group(base),body=group(rig),legs=[];
 ball(body,horseTint,0,2.2,0,1.0,.84,2.15,.02,12);
 rod(body,horseTint,[0,2.1,1.05],[0,3.66,2.0],.51,.01,9);
 ball(body,horseTint,0,3.49,2.6,.52,.54,.83,.02,10);
 for(const k of [-1,1]){rod(body,horseTint,[k*.27,3.75,2.45],[k*.35,4.37,2.43],.13);ball(body,dark,k*.41,3.54,2.84,.09,.1,.09)}
 rod(body,0x372b31,[0,2.55,-1.85],[.22,1.2,-3.1],.23,.01,8);
 box(body,0x513b33,0,3.02,-.29,1.4,.32,1.9);
 ball(body,coat,0,4.01,-.25,.68,.98,.53,.01,10);
 cyl(body,coat,0,3.59,-.60,.73,1.25,.47,9);
 ball(body,darkRider?0x27222d:0xe0b085,0,5.10,-.11,.39,.46,.35,.015,10);
 if(darkRider)ball(body,0x332b38,0,5.19,-.31,.51,.59,.45,.01,10);
 else cyl(body,0x8f8d79,0,5.38,-.14,.49,.42,.27,8);
 for(const k of [-1,1]){
  rod(body,coat,[k*.42,4.30,.05],[k*.47,3.54,1.1],.15);
  rod(body,0x42352d,[k*.40,3.86,-.15],[k*.79,2.65,.05],.17);
  if(!darkRider)medallion(body,k*.70,3.98,-.05,0x8e9e63,.45);
 }
 if(crowned){
  cyl(body,0x828087,0,5.63,-.15,.39,.20,.41,10);
  for(let i=0;i<7;i++)cyl(body,0x98949a,.35*Math.sin(i*TAU/7),5.92,-.15+.35*Math.cos(i*TAU/7),.07,.48,.018,5);
 }
 if(darkRider)rod(body,0xa4a2a8,[.45,4.10,.25],[1.9,3.4,2.0],.075);
 for(const k of [-1,1])for(const z of [-1.38,1.30]){
  const l=group(rig,k*.64,1.96,z);rod(l,horseTint,[0,0,0],[0,-1.65,.12],.16,.02,8);box(l,0x403137,0,-1.73,.19,.37,.25,.52);legs.push(seal(l,280))
 }
 seal(body,320);
 if(label)sign(group(base,0,6.55,.25),label,Math.max(4.6,label.length*.50),.7,0x4b483e,0xffefd1).range=180;
 base.moving=true;
 return {s,update(t,carS){const u=t*(charge?10:6)+phase,d=carS-s,progress=charge?clamp(d*.55+15,-35,42):Math.sin(t*.65+phase)*26,f=frame(clamp(s+progress,0,length));base.position.copy(f.at(x+Math.sin(t*1.15+phase)*.68,.16*Math.sin(u)));base.rotation.y=f.yaw+(charge?PI:0);rig.rotation.x=charge?.10*Math.sin(u):0;legs.forEach((l,i)=>l.rotation.x=(charge?.80:.53)*Math.sin(u+i*PI*.65))}}
}
export function giant(root,s,x,type,phase=0,{attack=false}={}){
 const base=along(root,s,x),rig=group(base),body=group(rig),arms=[],legs=[];
 const ent=type==='ent',balrog=type==='balrog',troll=type==='troll',colour=ent?0x6e5030:balrog?0x342635:0x858474;
 const h=balrog?13:ent?12:troll?7.5:10;
 const r=h/10;rig.scale.setScalar(r);
 if(ent){
   cyl(body,colour,0,4.95,0,1.35,6.5,.84,9);
   for(let j=0;j<9;j++){const a=j*TAU/9;rod(body,j%2?0x493823:0x987249,[1.15*Math.sin(a),2.4,1.0*Math.cos(a)],[.75*Math.sin(a+.17),7.3,.80*Math.cos(a+.17)],.105,.01,7)}
   ball(body,colour,0,7.65,.29,1.25,1.42,.97,.01,10);
   ball(body,0x5d7543,0,7.0,.85,.65,.75,.42,.01,9);
   rod(body,0x805c39,[0,7.9,1.02],[0,7.43,1.31],.22,.01,7);
   for(const k of [-1,1]){
    rod(body,0x3e3225,[k*.14,8.1,1.13],[k*.77,8.24,.89],.14,.01,7);
    rod(body,colour,[k*.9,8.38,0],[k*2.0,10.0,-.27],.28,.01,7);
    rod(body,colour,[k*2,10,-.27],[k*2.85,10.8,-.81],.15,.01,6);
    for(let j=0;j<3;j++)ball(body,[0x4d6b3e,0x6c8547,0x58733e][j],k*(.8+j*.70),9.45+j*.18,-.25,1.05,.75,1.0,.01,9)
   }
 }
 else{ball(body,colour,0,4.95,0,2.3,3.10,1.35,.01,12);ball(body,colour,0,7.55,.12,1.24,1.42,1.05,.01,10)}
 for(const k of [-1,1]){
  ball(body,balrog?0xffca42:0xe9c77a,k*.43,7.70,.95,.27,.23,.14,-1,8);
  const a=group(rig,k*1.64,6.12,0);
  rod(a,colour,[0,0,0],[k*1.10,-2.55,.03],.48,.015,8);
  ball(a,colour,k*1.15,-2.78,.14,.55,.69,.48,.015,8);
  if(ent){for(let j=0;j<4;j++)rod(a,colour,[k*.45,-.85,0],[k*(1.3+j*.27),.7+j*.3,j*.22],.16,.01,7);ball(a,0x53713e,k*1.86,.5,.4,1.4,1.1,1.4,.01,9)}
  if(balrog&&k===1){rod(a,0xffb941,[k*1.1,-2.65,.10],[k*4.0,-2.4,.95],.14,-1,8);for(let j=0;j<5;j++)flame(a,k*(1.3+j*.56),-2.45,j*.2,1.0)}
  arms.push(seal(a,330));
  const l=group(rig,k*.90,3.0,0);rod(l,colour,[0,0,0],[k*.26,-2.45,0],.55,.01,8);box(l,colour,k*.26,-2.5,.4,1.35,.72,1.75);legs.push(seal(l,330));
  if(balrog){rod(body,colour,[k*.75,8.2,.1],[k*1.6,9.6,.05],.28);flame(body,k*.88,8.1,0,2.1)}
 }
 if(balrog){
  for(const k of [-1,1]){
   faces(body,0x453044,[[k*.8,6.5,-.8],[k*4.3,9,-.8],[k*7,6,-1.1],[k*4.8,4,-1.7],[k*2.2,5,-2]],[0,1,2,0,2,3,0,3,4],.01);
   flame(body,k*1.4,5.0,-1.0,2.8)
  }
  for(let i=0;i<5;i++)flame(body,(i-2)*.5,8.0,0,2.4+i*.32);
 }
 seal(body,430);
 if(balrog||ent&&phase===0)sign(group(base,0,h+1.35,1.2),balrog?'THE BALROG':'TREEBEARD',balrog?6.4:5.8,.85,0x4a463d,0xffefd1).range=240;
 base.moving=true;
 return {s,update(t,carS){if(troll)return;const u=t*2.0+phase,impact=attack?Math.sin(clamp((carS-s+55)/78)*PI):0;
  rig.rotation.z=.05*Math.sin(u);arms.forEach((a,i)=>{a.rotation.x=.35*Math.sin(u+i*PI)-impact*1.24;a.rotation.z=(i?1:-1)*(.16+.15*Math.sin(u)+impact*.77)});
  legs.forEach((l,i)=>l.rotation.x=ent?.24*Math.sin(u+i*PI):0);
 }}
}
export function wing(root,s,x,{bird=false,phase=0,dive=false}={}){
 const base=group(root),body=group(base),wings=[];
 const c=bird?0x94704b:0x42303c,d=bird?0xe0c49a:0x713c59,span=bird?9:14;
 ball(body,c,0,0,0,1.15,1.0,3.2,.01,10);
 ball(body,bird?cream:c,0,.32,2.5,.74,.68,1.1,.02,10);
 if(bird)cyl(body,gold,0,.15,3.6,.35,.71,.1,6).rotation.x=PI/2;
 else{rod(body,c,[0,-.1,-2.4],[.1,-.4,-7.3],.20);for(const k of [-1,1])ball(body,0xffad3b,k*.44,.38,3.28,.16,.19,.13,-1,7)}
 for(const k of [-1,1]){
  const p=group(base,k*.8,.2,-.1);
  faces(p,c,[[0,0,1.2],[k*3.8,.23,2.4],[k*span,.17,-.7],[k*span*.72,0,-2.3],[k*span*.45,-.05,-3.7],[0,0,-2]],[0,1,2,0,2,3,0,3,4,0,4,5],.015);
  for(let i=0;i<5;i++){
   const a=.43+i*.105;
   rod(p,d,[k*3.3,.24,1.75],[k*span*a,.15,-2.8+i*.34],.085,.01,6)
  }
  if(bird)for(let i=0;i<8;i++){const xx=k*(2.8+i*.73);faces(p,pick(i,[c,d]),[[xx,0,-1.1],[xx+k*.45,0,-4.2+i*.24],[xx+k*.75,.03,-1]],[0,1,2],.015)}
  wings.push(seal(p,450));
 }
 if(bird)for(const k of [-1,1])rod(body,gold,[k*.35,-.73,.2],[k*.56,-1.2,.8],.12);
 else{
  // Rider, hood, long neck and a separate dragonlike head silhouette.
  rod(body,c,[0,.15,1.9],[0,.4,3.12],.57,.01,9);ball(body,c,0,.22,3.72,.60,.48,1.0,.02,9);
  for(const k of [-1,1]){rod(body,c,[k*.35,.46,3.33],[k*.70,.99,2.53],.14,.01,7);rod(body,0xc3aaa0,[k*.34,-.1,4.3],[k*.32,-.49,3.95],.07,.01,6)}
  cyl(body,0x29242f,0,1.39,-.38,.69,1.9,.43,10,.015);ball(body,0x352b3a,0,2.64,-.31,.48,.63,.43,.01,10);
  ball(body,0x151520,0,2.61,.02,.30,.39,.19,.01,8);
  for(const k of [-1,1])rod(body,0x322a34,[k*.41,1.8,-.1],[k*.60,1.08,1.32],.14,.01,7);
  rod(body,0xc2bcaf,[.48,1.75,.20],[1.60,2.8,1.2],.08,.01,7)
 }
 seal(body,450);base.moving=true;
 return {s,update(t,carS){const u=t*.62+phase;
  // The eagles swoop into view well ahead of the kart. Their flight stays
  // anchored to this chapter rather than vanishing off the camera to one side.
  const f=frame(clamp(bird?s+35+Math.cos(u)*13:s+Math.cos(u)*37,0,length));
  if(dive){const d=carS-s,q=clamp((d+90)/135),station=clamp(s+34-65*q,0,length),ff=frame(station);
   base.position.copy(ff.at(x*(1-q)+Math.sin(q*PI*2)*8,Math.max(8.7,27-19*Math.sin(q*PI))));
   base.rotation.y=ff.yaw+PI*.20*Math.sin(q*PI*2);base.rotation.z=.22*Math.sin(q*TAU);base.rotation.x=.15*Math.cos(q*PI);
  }else{base.position.copy(f.at(bird?x*.48+Math.sin(u)*9:x+Math.sin(u)*19,(bird?10:17)+(bird?2.5:5)*Math.cos(u*1.8)));base.rotation.y=f.yaw+(bird?Math.sin(u)*.65:u);}

  wings.forEach((p,i)=>p.rotation.z=(i?1:-1)*(.15+.5*Math.sin(t*3.3+phase)))
 }}
}
function spider(root,s,x){
 const base=along(root,s,x),body=group(base),legs=[];
 ball(body,0x302632,0,2.1,-1.1,2.8,2.15,3.5,.025,12);
 ball(body,0x56424a,0,2.0,1.9,2.14,1.45,1.8,.02,10);
 for(const k of [-1,1]){
  for(let i=0;i<4;i++){
   ball(body,i===1?0xffe072:0xc54c37,k*(.37+i*.32),2.37-(i%2)*.28,3.28,.20,.22,.14,-1,8);
   const z=i*1.3-2.3,l=group(base,k*1.64,1.8,z);
   rod(l,dark,[0,0,0],[k*3.1,2.8,-.28],.22);rod(l,0x493440,[k*3.1,2.8,-.28],[k*4.9,-1.32,1.1-i*.57],.17);legs.push(seal(l,300))
  }
  rod(body,ivory,[k*.85,1.6,3.15],[k*.51,.66,3.6],.16)
 }
 seal(body,330);base.moving=true;
 return {s,update(t){legs.forEach((l,i)=>l.rotation.y=.29*Math.sin(t*4.2+i*2));const f=frame(s+7*Math.sin(t*.7));base.position.copy(f.at(x+1.2*Math.sin(t*1.2),0));base.rotation.y=f.yaw+(x>0?-1:1)}}
}
function mumak(root,s,x,phase=0){
 const base=along(root,s,x),rig=group(base),b=group(rig),legs=[];
 ball(b,0x8f8580,0,5,0,3.1,3.0,4.4,.02,12);
 ball(b,0x898078,0,5.4,3.7,2.2,2.2,1.8,.02,10);
 for(const k of [-1,1]){
  ball(b,0xb3a39a,k*2.10,5.55,3.3,1.05,1.98,.43,.02,10);
  rod(b,ivory,[k*.86,4.85,4.65],[k*1.9,3.55,7.6],.22);
  rod(b,ivory,[k*1.9,3.55,7.6],[k*1.96,4.42,8.4],.14);
  for(const z of [-2.45,2.3]){
   const l=group(rig,k*1.62,3.7,z);rod(l,0x887c78,[0,0,0],[0,-3.25,0],.65,.01,9);box(l,0x776f70,0,-3.22,.20,1.4,.58,1.61);legs.push(seal(l,340))
  }
 }
 rod(b,0x827777,[0,5.3,4.6],[0,2.1,5.5],.46);rod(b,0x827777,[0,2.1,5.5],[0,2.2,6.8],.34);
 box(b,0xad6742,0,7.75,-.5,5.7,.45,5.2);
 for(const k of [-1,1]){
  box(b,0xb57b46,k*2.40,8.7,-.5,.24,1.8,5.2);
  banner(b,k*2.3,9.9,-.5,1.3,2.3,0xa6463f,'star');
 }
 seal(b,450);base.moving=true;
 return {s,update(t){const u=t*2.3+phase,f=frame(s+12*Math.sin(t*.32+phase));base.position.copy(f.at(x,.16*Math.sin(u)));base.rotation.y=f.yaw;legs.forEach((l,i)=>l.rotation.x=.22*Math.sin(u+i*PI*.5))}}
}

// Each chapter has its own arrangement, scale, props, landmark and actors.
export function buildChapter(root,ch,end,actors){
 const span=end-ch.s,at=(u,x=0,y=0)=>along(root,Math.min(end-7,ch.s+Math.max(2,span*u)),x,y);
 const staticAt=(u,x,fn,angle=0,range=430)=>{
  const g=at(u,x);
  if(Math.abs(x)>8){
   const f=frame(Math.min(end-7,ch.s+Math.max(2,span*u))),xx=Math.abs(x);
   const ground=terrainHeight(ch,Math.min(end-7,ch.s+Math.max(2,span*u)),x);
   g.rotation.set(0,f.yaw,0);g.position.y+=ground;
  }
  g.rotation.y+=angle;fn(g);return seal(g,range)
 };
 const p=(u,x,opts)=>actors.push(person(root,ch.s+span*u,x,{...opts,ground:Math.max(0,Math.min(2.4,terrainHeight(ch,ch.s+span*u,x)))}));
 const rider=(u,x,opts)=>actors.push(mounted(root,ch.s+span*u,x,opts));
 const creature=(u,x,type,phase)=>actors.push(giant(root,ch.s+span*u,x,type,phase));
 const fly=(u,x,o)=>actors.push(wing(root,ch.s+span*u,x,o));
 const short={h:2.35,coat:0x648040,boots:0xa77749,hair:0x744d2d,walk:.45};
 const wizard={h:4.15,coat:0x898d91,hat:'wizard',cloak:0x7b818b,prop:'staff'};
 const ranger={h:3.8,coat:0x435d43,cloak:0x4b5549,prop:'sword',hair:0x61412c};
 const wraith={horseTint:0x332a32,coat:0x332934,darkRider:true};
 const soldier={h:3.55,coat:0x657355,hat:'helmet',prop:'shield',walk:1.15};
 const orc={h:3.75,coat:0x694d4e,skin:0xa0a36d,hat:'helmet',prop:'sword',walk:1.7,boots:0x352933};
 switch(ch.key){
 case 'hobbiton': case 'home':
  // Walkable village lanes and round-doored earth homes on both banks.
  for(let j=0;j<7;j++)for(const k of [-1,1]){
   const u=.055+j*.132+(k===1?.034:0);
   if(u>.07&&u<.27)continue;
   const bag=j===1&&k===-1;
   staticAt(u,k*(bag?16.8:16.4+(j%3)*1.9),g=>{
    hobbitHole(g,bag?0x386b3e:pick(j+(k+1)*2,[0x426c42,0x805645,0xa58d43,0x4e7280]),pick(j,[0x86a448,0x97b64e,0x83a444]),bag?1.19:1.04);
    if(bag)sign(group(g,0,4.5,3.35),'BAG END',4.8,.84,0x4f7040);
   },-k*.98);
  }
  for(let j=0;j<6;j++)staticAt(.08+j*.152,j%2?37:-34,g=>hobbitHole(g,pick(j,[0x517d43,0x916746,0x53778b]),0x86a74d,1.14),j%2?-1.18:1.18,350);
  staticAt(.12,19,g=>{tree(g,0,-5,14);table(g,0,4);table(g,3,4);fence(g,-6,-6,12,'z');});
  for(let j=0;j<5;j++)staticAt(.11+j*.17,j%2?37:-39,g=>{
   // Kitchen gardens, bordered vegetable rows and a traditional stone wall.
   for(let r=0;r<7;r++){
    box(g,0x795435,(r-3)*1.36,.055,0,1.20,.11,11.6);
    for(let k=0;k<11;k++){
     const z=(k-5)*1.01;
     ball(g,pick(r+k,[0x6e9843,0x8bb448,0x5f8241]),(r-3)*1.36,.23,z,.30,.26,.36,.02,7);
     if(r%3===0)ball(g,0xdb9a43,(r-3)*1.36,.13,z+.12,.18,.19,.18,.02,7)
    }
   }
   fence(g,-6.1,-6,12,'z');fence(g,6.1,-6,12,'z');
   for(let k=-5;k<=5;k++)boulder(g,k*1.02,.25,6.3,.63,.34,.40,0xa99b7c);
  },j%2?-.38:.38,350);
  staticAt(.58,17,g=>{
   // Party field: hand-made bunting, picnic tables and a tall carved tree.
   tree(g,0,-3,14,0x638c42);table(g,-5,4);table(g,3,6);
   for(const x of [-6,6])rod(g,bark,[x,0,5],[x,4.7,5],.11);
   rod(g,0xa48a57,[-6,4.7,5],[6,4.7,5],.04);
   for(let j=0;j<12;j++){const x=-5.5+j,yy=4.7-.52*Math.sin(j*PI/11);faces(g,pick(j,[0xefba55,0xb85d4e,0x52778f]),[[x-.35,yy,5.03],[x+.35,yy,5.03],[x-.10,yy-.63,5.03]],[0,1,2]);}
  },-.65);

  for(let i=0;i<7;i++)p(.05+i*.105,i%2?10.4:-10.4,{...short,coat:pick(i,[0x568449,0xaa8952,0x914e43,0x587a86]),phase:i});
  p(.43,11,{...wizard,wave:true,label:'Gandalf'});
  if(ch.key==='hobbiton')p(.20,11.7,{...short,coat:0x9a704e,hair:0xc3b7a2,label:'Bilbo'});
  p(.14,-10.6,{...short,label:'Frodo'});p(.30,10.6,{...short,coat:0xa98b56,label:'Sam'});p(.54,-10.6,{...short,coat:0x97674a,label:'Merry'});p(.66,10.5,{...short,coat:0x547785,label:'Pippin'});break;
 case 'ferry':
  staticAt(.35,0,g=>{
   for(const k of [-1,1]){
    box(g,water,k*34,-1.5,0,53,.35,35,0,.02);
    for(let j=0;j<10;j++)box(g,0xa8d7d7,k*(11+j*4.5),-1.29,Math.sin(j)*10,2.7,.045,.22,0,-1);
    for(let j=0;j<6;j++)box(g,0x987247,k*8.0,.70,(j-2.5)*5.1,.23,1.41,.25);
    for(const y of [.4,1.1])box(g,0xb89559,k*8,y,0,.23,.13,31);
   }
   for(let j=-15;j<=15;j++)box(g,pick(j,[0x9d7242,0xb6925e,0x9b8054]),0,.061,j*1.04,14.1,.06,1.0);
   const b=group(g,-18,-.9,5);boat(b);
   for(let j=0;j<7;j++)box(g,0x946f43,-11-j*.9,.0,-6,.85,.13,4.5);
  });
  for(let i=0;i<3;i++)p(.18+i*.05,-10.5,{...short,phase:i,coat:pick(i,[0x648040,0x886d44,0x5b788d])});
  rider(.63,12,{...wraith,phase:1});rider(.72,15,{...wraith,phase:2});break;
 case 'oldforest':
  for(let j=0;j<7;j++)staticAt(.06+j*.13,j%2?13:-13,g=>{
   const t=tree(g,0,0,18+(j%3)*3,0x365b3e);
   for(const k of [-1,1])rod(t,bark,[0,2,0],[k*4.4,.2,k*2.4],.44);
  },0,360);
  for(const u of [.23,.67,.88])staticAt(u,0,g=>{
   for(const k of [-1,1]){rod(g,0x5b432c,[k*10.7,0,0],[k*9.6,11,0],.89);rod(g,0x5b432c,[k*9.6,8,0],[k*2.2,12.7,-1.5],.39);ball(g,0x3d693e,k*3.0,13.4,-1.5,5.5,2.5,3.8,.01,10);}
  });
  staticAt(.38,-14,g=>{const t=group(g);rod(t,bark,[0,0,0],[.9,14,0],2.1);
   for(let i=0;i<13;i++){const a=i*TAU/13,xx=Math.cos(a)*5,zz=Math.sin(a)*5;rod(t,bark,[.8,10,0],[xx,15,zz],.44);
    for(let j=1;j<=4;j++)rod(t,0x73934b,[xx,15,zz],[xx*1.32,15-j*2.2,zz*1.22],.18,.02,6)}
   for(const k of [-1,1]){ball(t,0x805f37,k*1.03,5.0,1.93,.64,.60,.26,.01,9);ball(t,0x3f372b,k*1.04,5.0,2.17,.31,.34,.14)}
   rod(t,0x382c22,[-.7,3.5,2],[.7,3.5,2],.20);
  });p(.52,10.2,{...short,coat:0xb4a365});break;
 case 'bombadil':
  staticAt(.17,17,g=>{cottage(g,12,9,0xd5b58b,0xa37c43);flowering(g,-7,5,28);flowering(g,3.2,5,28);table(g,-8,8);sign(group(g,0,4.3,4.55),'TOM BOMBADIL',7.0,.88,0x6d8051);},-.72);
  staticAt(.49,-18,g=>{falls(g,10,8);for(let i=0;i<9;i++)flowering(g,-5+i*.8,7,8);});
  p(.33,10.8,{h:4.1,coat:0x2a75a9,hat:'blue',boots:0xf2ca4c,prop:'staff',phase:4,label:'Tom Bombadil'});
  p(.42,11.6,{h:3.4,coat:0x74a98c,hair:0xd5af59,wave:true,label:'Goldberry'});break;
 case 'barrows':
  for(let j=0;j<5;j++)staticAt(.09+j*.18,j%2?19:-19,g=>{ball(g,0x899477,0,-.8,0,13,6,10,.01,12);
   arch(g,2.8,3.8,.7,0x96928a,8.1);panel(g,0,1.4,8.0,0x33363b,2.6,3.1);stoneCircle(g,10,3.6);},j%2?-.62:.62);
  staticAt(.62,-12,g=>{skeletal(g,3.9);boulder(g,2,.5,-1,.6,.8,.4,0xb4b4a5);});
  break;
 case 'bree':
  staticAt(.12,0,g=>{for(const k of [-1,1]){tower(g,k*10.6,0,7,2.25,0xada086);wall(g,k*19,0,0,14,5.2,1.9,0xa69a82);}arch(g,15.0,9,2.1,0xafa78d);});
  for(let i=0;i<5;i++)staticAt(.24+i*.132,i%2?16:-17,g=>cottage(g,9+i%2*2,8,0xcdb99c,pick(i,[0x754a3e,0x976333,0x676b68])),i%2?-.5:.5);
  staticAt(.34,17,g=>{cottage(g,16,10,0xd1b18a,0x7a4a35);box(g,bark,0,2.95,5.12,16,.19,.18);
   for(let j=-1;j<=1;j++)box(g,bark,j*5,2.1,5.15,.18,4.0,.16);
   sign(group(g,0,4.65,5.75),'THE PRANCING\nPONY',8.8,1.70,0x5c4534);
   // Painted inn insignia: an original rearing horse silhouette, with a hanging lantern.
   const plac=group(g,-5.6,3.6,7.0);rod(plac,bark,[0,0,0],[0,0,-1.6],.10);box(plac,0x574635,0,-.75,.02,1.6,1.55,.14);
   ball(plac,gold,-.12,-.76,.14,.36,.23,.04,.01,10);rod(plac,gold,[.05,-.75,.14],[.48,-.18,.14],.070);ball(plac,gold,.47,-.18,.14,.16,.20,.045,.01,8);
   for(const k of [-1,1])rod(plac,gold,[-.2,-.90,.14],[-.18+k*.25,-1.30,.14],.045);
   lantern(g,6.4,4.25,5.48);
   table(g,-6,7);table(g,-3,7);for(let j=0;j<4;j++)cyl(g,0x9f6d35,5+j*.7,.56,6.4,.38,1.12,.38,10);},-.72);
  p(.37,10.9,{...ranger,hat:'hood',skin:0xe8b38a,wave:false,label:'Strider'});p(.45,-10.6,{...short,label:'Nob'});p(.63,-9.3,{h:3.7,coat:0xa47b4e,hair:0x976f44,label:'Barliman Butterbur'});break;
 case 'weathertop':
  staticAt(.52,28,g=>{ball(g,0x8c9476,0,1,-10,24,11,21,.01,12);
   const q=group(g,0,10,-10);stoneCircle(q,9,8);
   for(let j=0;j<6;j++){const a=j*PI/3;const w=group(q,12*Math.cos(a),0,12*Math.sin(a));w.rotation.y=-a;wall(w,0,0,0,7,3+j%3,1.65,0x9d9b8e);battlements(w,0,3+j%3,0,7,0x9d9b8e);}
   campfire(q,1,0);
  },-.4,570);
  staticAt(.55,-13,g=>campfire(g));p(.57,-10.8,{...short,coat:0x4b775a,wave:false});p(.70,-11.5,{...ranger,wave:false});
  for(let j=0;j<4;j++)rider(.36+j*.14,j%2?11.4:-12.8,{...wraith,phase:j*1.1});break;
 case 'trolls':
  for(let j=0;j<3;j++){staticAt(.16+j*.30,j%2?37:-37,g=>{rugged(g,0,-6,22,12,0x8b8b7c);boulder(g,0,2,5,4,3,3);});creature(.22+j*.30,j%2?13:-13,'troll',j)}
  staticAt(.70,18,g=>{boulder(g,0,3,0,7,4,5);arch(g,3.6,4.8,.6,rock,3.8);panel(g,0,2.0,3.72,0x292932,3.8,4.0);});break;
 case 'ford':
  staticAt(.35,0,g=>{
   for(const k of [-1,1]){
    box(g,0x4b98b0,k*32,-1.0,0,48,.45,42);
    for(let j=0;j<8;j++){const z=(j-3.5)*4.8;box(g,0xd9efed,k*(10+j*4.1),-.69,z,4.8,.09,.37,0,-1);}
    for(let j=0;j<5;j++){
     ball(g,0xe2f0e9,k*(11+j*2.7),.4,j*3-9,1.8,.48,2.9,.03,9);
     if(j<3){rod(g,ivory,[k*(11+j*2.7),1.6,j*3-9],[k*(12+j*2.7),3.0,j*3-8],.36);ball(g,ivory,k*(12.3+j*2.7),2.9,j*3-7.3,.34,.45,.71,.02,9)}
    }
   }
   for(let j=-10;j<=10;j++)box(g,pick(j,[0xcbd4c6,0xb0b8ab,0xb7c3bb]),0,.055,j*2.0,14.3,.03,1.88);
  });
  for(let j=0;j<3;j++)rider(.26+j*.18,j%2?-12.1:12.1,{...wraith,phase:j});
  rider(.80,-11.2,{horseTint:0xe7e4d5,coat:0xa0bfaf,phase:2,label:'Glorfindel'});break;
 case 'rivendell': case 'returnvalley':
  staticAt(.15,27,g=>{elvenHall(g,1.35);tree(g,-12,-5,14,0xc8aa70);tree(g,12,-6,14,0xc8aa70);},-.7);
  staticAt(.35,-20,g=>{falls(g,13,22);elvenHall(group(g,-6,0,7),.68);},.5);
  staticAt(.70,17,g=>{elvenHall(g,1);for(let i=0;i<8;i++)flowering(g,-8+i*2,8,10);},-.65);
  staticAt(.46,0,g=>{for(const k of [-1,1]){cyl(g,ivory,k*9.5,4.5,0,.52,9,.43,10);ball(g,gold,k*9.5,9.2,0,.43,.54,.43,.02,10);}arch(g,16,11,1.3,0xe3d8b9);});
  p(.19,-10.9,{h:4.1,coat:0x6a8592,cloak:0xc5bda4,hair:0x543e32,label:'Elrond'});
  p(.53,11.6,{h:3.8,coat:0x85b2b1,cloak:0xc3d5c9,hair:0x422e23,label:'Arwen'});
  p(.3,11,{h:3.8,coat:0x8c9ab0,cloak:0xc7d3bf,prop:'bow',hair:0xc7a56f,label:'Legolas'});p(.44,-11,{...wizard,label:'Gandalf'});p(.64,10.5,{...short,label:'Frodo'});p(.65,-11,{...soldier,h:2.8,coat:0x9e6548,prop:'shield',label:'Gimli'});p(.79,-9.1,{...ranger,coat:0x916b52,label:'Boromir',wave:false});p(.86,9.1,{...ranger,label:'Aragorn',wave:false});break;
 case 'caradhras':
  for(let j=0;j<6;j++)staticAt(.06+j*.15,j%2?52:-52,g=>{
   for(let i=0;i<3;i++)rugged(g,(i-1)*12,-7-i*5,32+i*11,11+i*3,0x7e8791,true);
   for(let i=0;i<5;i++)boulder(g,(i-2)*3,.75,6-i*2,2,1.8,2.7,0xe3e9e7);
  },0,590);
  for(let j=0;j<4;j++)p(.17+j*.15,j%2?10.5:-10.5,{...short,coat:pick(j,[0x925545,0x557059,0x606c83]),wave:false,walk:1,phase:j});p(.6,-10.7,wizard);break;
 case 'westgate':
  staticAt(.25,-17,g=>{boulder(g,0,9,-5,16,14,9,0x5a5764);
   arch(g,5.8,9.3,1.1,0xc0d8e1,5.1);panel(g,0,3.7,5.0,0x343641,5.5,7.4);
   for(const k of [-1,1]){rod(g,0x9fdced,[k*1.7,1,5.24],[k*1.7,6.2,5.24],.065,-1);for(let j=0;j<3;j++)rod(g,0xaee4ed,[k*1.7,3+j*.85,5.24],[k*2.3,3.78+j*.85,5.24],.055,-1)}
   ring(g,0xb0e6ee,0,6.6,5.34,.65,.055,-1,16);sign(group(g,0,8.1,5.52),'DOORS OF DURIN',5.8,.66,0x383b50);
  },.7);
  p(.35,-10.6,wizard);p(.42,-11.7,short);break;
 case 'moria':
  for(let j=0;j<6;j++)staticAt(.07+j*.155,0,g=>{
   for(const k of [-1,1]){
    box(g,0x756f7b,k*10.9,8.2,0,2.3,16.4,2.75);
    box(g,0x9b95a0,k*10.9,.55,0,3.4,1.1,3.6);box(g,0x9b95a0,k*10.9,15.7,0,3.5,1.3,3.6);
    lantern(g,k*9.56,5.0,.15,0xe0b66f);box(g,0x45404a,k*16.6,8.5,0,1.7,17.0,10);
   }
   box(g,0x534d5e,0,17.1,0,29,2.5,3.8);
  },0,400);
  staticAt(.52,15,g=>{box(g,rock,0,.86,0,5,1.72,8);box(g,0xbcb7b3,0,1.8,0,5.6,.3,8.4);sign(group(g,0,3.1,2.9),'BALIN',4.0,1.0,0x55515c);for(let i=0;i<4;i++)skeletal(group(g,2.6+i*.7,0,-3+i*.5),1.8);});
  for(let i=0;i<3;i++)p(.45+i*.13,i%2?11.3:-11.2,orc);p(.41,-11.1,wizard);break;
 case 'balrog':
  staticAt(.32,0,g=>{
   for(const k of [-1,1]){
    box(g,0x28232e,k*17,-2.2,0,19,.23,47);
    box(g,0xff5824,k*11.6,-1.1,0,4.9,.11,46,0,-1);
    for(let j=0;j<12;j++)flame(g,k*(10+j%2*2.8),-.9,j*3.5-19,1.4+j%4*.55);
   }
   for(let j=-10;j<=10;j++)box(g,0x908b8f,0,.05,j*2.0,14.1,.045,1.91);
  });creature(.47,12.5,'balrog',2);p(.43,-10.7,{...wizard,label:'Gandalf',fallAt:ch.s+span*.43-6});p(.64,-11,{...short,wave:false,label:'Frodo'});break;
 case 'lorien':
  for(let j=0;j<7;j++)staticAt(.05+j*.13,j%2?19:-19,g=>{
   tree(g,0,0,21+(j%3)*4,0xd0aa44);for(let a=0;a<6;a++){const t=a*TAU/6;ball(g,0xe7c45e,Math.cos(t)*5,16+(a%3)*2,Math.sin(t)*4,3.9,2.8,3.7,.02,8)}
   cyl(g,0xc79c60,0,8.0,0,6.2,.40,6.2,16);
   for(let i=0;i<9;i++)cyl(g,ivory,Math.cos(i*TAU/9)*5.8,8.67,Math.sin(i*TAU/9)*5.8,.14,1.2,.14,7);
   for(let i=0;i<10;i++)box(g,0x9a7449,5.8*Math.cos(i*.36),.6+i*.7,5.8*Math.sin(i*.36),1.12,.19,.83);
   for(let i=0;i<6;i++){const a=i*TAU/6;rod(g,0xd4bd86,[5.1*Math.cos(a),8.25,5.1*Math.sin(a)],[5.1*Math.cos(a),11.4,5.1*Math.sin(a)],.09);}
   cyl(g,0xc8ba75,0,12,0,5.55,2.1,.8,12,.01);
   ring(g,0xc7b981,0,11.1,0,5.45,.12,.02,20).rotation.x=PI/2;
   for(let i=0;i<4;i++)lantern(g,3.8*Math.cos(i*PI/2),9.3,3.8*Math.sin(i*PI/2),0xf4dfab);
  },0,450);
  staticAt(.49,-14,g=>{cyl(g,ivory,0,.5,0,5,1.0,5,16);cyl(g,0xc2d3c0,0,1.55,0,2.8,.33,2.4,16);cyl(g,0x85d7db,0,1.78,0,2.3,.12,2.3,18,-1);});
  p(.48,-10.7,{h:4.0,coat:0xecdfc3,cloak:0xe7e2d1,hair:0xe3c16f,prop:'staff',label:'Galadriel'});p(.65,11.3,{h:3.8,coat:0xa8b590,prop:'bow'});break;
 case 'argonath':
  staticAt(.44,0,g=>{
   for(const k of [-1,1]){
    box(g,0x5199ae,k*35,-1.5,0,55,.28,65);
    for(let j=0;j<8;j++)box(g,0xaecccb,k*(11+j*5.4),-1.26,Math.sin(j)*23,3.2,.035,.38,0,-1);
    const b=group(g,k*16,.1,4);statue(b,29,0xb8b5a5,'king');b.rotation.y=-k*.21;
    rugged(g,k*30,-13,30,13,0x7c8583);rugged(g,k*39,-30,40,18,0x747c7d);
   }
   for(let j=-31;j<32;j+=4)for(const k of [-1,1])box(g,0xc9c2a7,k*7.8,.51,j,.31,1.04,.32);
  },0,650);
  staticAt(.73,-20,g=>{boat(g);boat(group(g,5,0,4));});break;
 case 'amonhen':
  staticAt(.55,31,g=>{ball(g,0x859070,0,1,-7,20,10,20,.01,11);let q=group(g,0,10,-7);
   for(let i=0;i<6;i++)cyl(q,0xc7bb9d,0,i*.63,0,8-i*.73,.64,8-i*.73,16);
   box(q,0xb1ab97,0,5.7,0,4,4.6,2.2);box(q,0xb1ab97,0,4.2,1.8,4,.5,2.8);
   stoneCircle(q,9,2.7);
  });
  p(.38,-11,ranger);p(.45,-11.8,{...soldier,coat:0x8a664d,prop:'shield',label:'Boromir'});p(.48,11,short);for(let j=0;j<4;j++)p(.56+j*.085,j%2?11.2:-11.1,orc);break;
 case 'emyn':
  for(let j=0;j<4;j++)staticAt(.12+j*.22,j%2?24:-24,g=>{
   rugged(g,0,-5,25,12,0x9a9e92);rugged(g,10,-16,19,9,0x838b83);
   for(let i=0;i<6;i++)boulder(g,(i-2.5)*2.4,.55,i%2*3,1.3,1.1,1.2,0x92968b);
   const q=group(g,0,4,2);rod(q,0xbca16f,[-1,6,0],[.2,.6,1.0],.060);
  },0,490);
  p(.35,-10.8,{...short,label:'Frodo'});p(.55,-11.4,{...short,coat:0xa89051,label:'Sam'});p(.6,10.8,{h:2.6,skin:0xb0b18d,coat:0x8d9175,hair:0x7c8071,label:'Gollum',walk:1.5,wave:false});break;
 case 'fangorn':
  for(let j=0;j<5;j++){staticAt(.12+j*.16,j%2?21:-21,g=>{tree(g,0,0,24,0x4a7046);tree(g,6,-7,20,0x678242);});creature(.12+j*.175,j%2?13:-13,'ent',j)}
  p(.46,-10.4,{...short,coat:0x9a8053,label:'Merry'});p(.54,10.4,{...short,coat:0x58724e,label:'Pippin'});break;
 case 'edoras':
  staticAt(.60,38,g=>{
   ball(g,0xaaa652,0,-.4,-6,26,6.4,20,.01,12);
   const q=group(g,0,5.2,-3);
   wall(q,0,0,0,24,7.2,18,0x9c6944);
   roof(q,0,7.4,0,26,20,7.5,0xd8ae45);
   for(let j=-4;j<=4;j++){const x=j*2.5;box(q,0xe7bc5a,x,3.5,9.10,.29,7.1,.19);}
   for(const k of [-1,1]){box(q,0x775037,k*10.8,3.5,9.2,1.2,7.3,.56);banner(q,k*6,7.2,9.4,2.2,3.7,0x4c7445,'horse');}
   sign(group(q,0,7.4,9.6),'MEDUSELD\nGOLDEN HALL',11,1.7,0x715238);
   for(let j=0;j<10;j++)box(g,0xb29a73,0,.33+j*.55,18-j*1.3,7,.56,1.4);
  },-.55,620);
  for(let j=0;j<3;j++)staticAt(.1+j*.25,-17,g=>{cottage(g,9,8,0xa98b57,0x967943);fence(g,-5,5,9,'x');},.65);
  for(let j=0;j<4;j++)rider(.25+j*.16,j%2?12.0:-12.2,{coat:0x61724a,phase:j,label:j===2?'Éomer':'',horseTint:pick(j,[0x916342,0xd1bb90,0x694b3d])});p(.59,10.4,{...soldier,hat:'crown',coat:0x7b8b4b,label:'Théoden'});
  p(.69,-10.7,{h:3.8,coat:0xe0d2a4,cloak:0x82955b,hair:0xe2bf70,label:'Éowyn'});break;
 case 'helmsdeep':
  staticAt(.34,0,g=>{
   for(const k of [-1,1]){
    rugged(g,k*42,-12,52,22,0x85878b);tower(g,k*14.4,-6,18,5.1,0x9b9991);
    wall(g,k*27,0,-4,24,11,3.2,0xa49f92);battlements(g,k*27,11,-2.4,24,0xa49f92);
   }
   arch(g,16,10.4,3.6,0xb3afa3,0);
   box(g,0x99968e,0,11.24,0,20,1.3,4.6);battlements(g,0,11.8,2.0,20,0xb2afa4);
   for(const k of [-1,1])banner(g,k*11.2,15.2,1.8,2.2,3.8,0x527342,'horse');
   for(const k of [-1,1])for(let i=0;i<4;i++){
    const x=k*(19+i*4.5);box(g,0x777361,x,2.7,2.0,.88,5.4,.34);box(g,0xb4aea1,x,5.6,2.05,1.3,.38,.55);
   }
   
  },0,650);
  for(let j=0;j<3;j++)staticAt(.55+j*.12,j%2?18:-18,g=>{
    // Siege ladders, shattered palisade, shields in front of the fortress.
    for(const k of [-1,1])rod(g,bark,[k*.48,.22,4],[k*.48,7.0,-1],.09);
    for(let i=0;i<8;i++)rod(g,bark,[-.48,i*.85+.4,3.7-i*.61],[.48,i*.85+.4,3.7-i*.61],.064);
    for(let i=0;i<4;i++){medallion(g,(i-1.5)*1.1,.72,5.2,0x776b52,.48);rod(g,0x967448,[(i-1.5)*1.1,.18,5.4],[(i-1.5)*1.1,2.25,5.4],.04)}
   },j%2?-.4:.40);
  for(let j=0;j<5;j++)p(.38+j*.105,j%2?10.8:-10.8,{...soldier,prop:j%2?'bow':'shield'});for(let j=0;j<3;j++)p(.65+j*.08,-12.8,orc);break;
 case 'isengard':
  staticAt(.63,-55,g=>{
   cyl(g,0x373642,0,27,0,12,54,7.4,8,.01);
   for(let k=0;k<4;k++){
    const a=k*TAU/4+.35,x=Math.cos(a)*7.0,z=Math.sin(a)*7.0;
    rugged(g,x,z,73,4.5,0x333039);
    rod(g,0x4d4b58,[x*1.30,1,z*1.30],[x*.88,51,z*.88],.72,.01,7);
   }
   for(let j=0;j<9;j++){
    const radius=12-j*.46,y=4+j*5.0;cyl(g,0x5d5b66,0,y,0,radius,.56,radius,8);
    for(let k=0;k<4;k++){const a=k*TAU/4;const q=group(g,Math.sin(a)*(radius-.25),y+1.1,Math.cos(a)*(radius-.25));q.rotation.y=a;box(q,0x1e1b2a,0,0,.14,.75,2.45,.15)}
   }
   cyl(g,0x393440,0,55,0,8.0,4.0,7.3,8);
   for(let k=0;k<4;k++){const a=k*TAU/4+.35;rod(g,0x262531,[Math.cos(a)*6.7,54,Math.sin(a)*6.7],[Math.cos(a)*8.4,78,Math.sin(a)*8.4],.65,.01,8)}

   sign(group(g,0,3.7,11.2),'ORTHANC',6,1,0x39343a);
   for(let j=0;j<8;j++){const a=j*TAU/8;box(g,0x7a7771,22*Math.cos(a),1.65,22*Math.sin(a),8,3.3,3).rotation.y=-a;}
  },-.6,620);
  staticAt(.51,-26,g=>{ball(g,water,0,-.15,0,23,.16,17,.01,16);for(let j=0;j<9;j++)box(g,0xb8d4d3,(j-4)*4,.06,Math.sin(j)*8,2.8,.04,.4);for(let j=0;j<3;j++)boulder(g,-8+j*5,.5,5,2.8,2,3,rock);});
  creature(.25,-13,'ent',0);creature(.65,14,'ent',3);p(.47,11,{...wizard,coat:ivory,cloak:0xd8d8d1,label:'Gandalf the White'});
  break;
 case 'marsh':
  for(let i=0;i<6;i++)staticAt(.07+i*.16,i%2?19:-19,g=>{
   ball(g,0x6b8e78,0,-.35,0,15,.22,13,.01,13);
   for(let j=0;j<15;j++){const x=Math.sin(j*13)*12,z=Math.cos(j*9)*10;for(let k=0;k<3;k++)rod(g,0x827d45,[x,0,z],[x+.32*k,1.2+k*.2,z+.05],.06,.01,5);}
   for(let j=0;j<4;j++){const x=(j-1.5)*3.5;ball(g,0x97aca0,x,.04,2,.55,.16,.78,.01,8);ball(g,0xd0b87e,x,.17,1.65,.15,.12,.15,-1,7);}
  });
  p(.42,-10.8,{h:2.6,skin:0xb0b18d,coat:0x8d9175,hair:0x7c8071,walk:2.1,wave:false,label:'Gollum'});p(.60,10.6,short);p(.70,11.1,{...short,coat:0x886540});fly(.75,17,{phase:1});break;
 case 'blackgate':
  staticAt(.40,0,g=>{
   for(const k of [-1,1]){
    tower(g,k*14,0,23,4.6,0x524650);
    wall(g,k*30,0,0,25,13.8,3.4,0x61545a);battlements(g,k*30,13.7,1.7,25,0x574b53,2.8);
    for(let j=0;j<4;j++)rugged(g,k*(21+j*6),-8,28+j*7,6+j,0x443a45);
    banner(g,k*12.3,14,2.7,2.4,4,0x8d3b43,'star');
   }
   arch(g,16,12.5,3.2,0x524651,0);
   box(g,0x3c333e,0,12.8,0,20,1.4,4.3);battlements(g,0,13.8,2,20,0x4c414b);
   for(const k of [-1,1]){const v=group(g,k*17,0,.8);grate(v,10,11,0);}
  },0,620);
  for(let j=0;j<5;j++)p(.28+j*.125,j%2?10.9:-11.4,orc);fly(.61,12,{phase:3});break;
 case 'ithilien':
  staticAt(.29,-23,g=>{falls(g,15,21);boulder(g,0,6,-4,15,8,6,0x6b7b71);
   for(let j=0;j<5;j++)tree(g,(j-2)*5,-8,15+j%3*2,0x64854d);
   arch(g,5,7.2,1.1,0x8f9680,4.1);panel(g,0,3.0,4.02,0x384943,4.8,6.3);
  },.65);
  staticAt(.58,17,g=>{tent(g,0xa6a080,7,5,4);campfire(g,4,5);table(g,0,5);for(let j=0;j<3;j++)flowering(g,-6+j*3,5,12);},-.64);
  p(.33,-10.8,{...ranger,prop:'bow',coat:0x557b54,label:'Faramir'});p(.50,10.7,short);p(.62,11.6,{...short,coat:0xa98d52});break;
 case 'dead':
  staticAt(.25,0,g=>{
   for(const k of [-1,1]){rugged(g,k*18,-7,27,10,0x5b5862);statue(group(g,k*12,0,3),9,0x999797,'guard');}
   arch(g,16.0,11.5,3.6,0x76717a);
  });
  for(let j=0;j<5;j++)staticAt(.40+j*.107,j%2?13.7:-13.7,g=>{skeletal(g,4.6);boulder(g,2,1.4,-2,2.5,2.4,2.1,0x55535d);});
  p(.25,-10.7,ranger);p(.44,11.0,{...soldier,skin:0xc5d4c4,coat:0x9ca6a4,cloak:0x7f8f91,wave:false});break;
 case 'minas': case 'coronation':
  staticAt(.66,70,g=>{
   // Seven stepped walls, hillside citadel and the projecting rock spur.
   ball(g,0x97978a,0,-4,0,45,8.4,43,.01,20);
   for(let i=0;i<7;i++){
    const r=43-i*5.4,y=i*5.4,c=pick(i,[0xf0e8cf,0xe7dec4,0xf7eed9]);
    cyl(g,c,0,y+2.8,0,r,5.6,r,36,.015);
    for(let j=0;j<20;j++){
     const a=j*TAU/20;let q=box(g,0xb3afa4,r*Math.sin(a)*.985,y+3.0,r*Math.cos(a)*.985,.78,2.0,.17);q.rotation.y=a;
     q=box(g,c,r*Math.sin(a),y+6.0,r*Math.cos(a),1.5,1.3,.87);q.rotation.y=a;
    }
    for(let j=-2;j<=2;j++)tower(group(g,j*(r*.24),y,r*.71),0,0,7+(i%2),1.25,c);
    // Distinct dwellings and rooflines on each terrace, visible between
    // crenellated parapets. Gates stagger from one level to the next.
    for(let j=0;j<12;j++){
     const a=j*TAU/12+i*.11,rad=r-3.8;
     const h=2.8+(j%3)*.75,x=rad*Math.sin(a),z=rad*Math.cos(a);
     const q=group(g,x,y+5.9,z);q.rotation.y=a;
     box(q,pick(j+i,[0xe0d8c4,0xf5ead2,0xcfcabd]),0,h*.5,0,2.6,h,3.1);
     roof(q,0,h,0,2.9,3.4,.85,pick(j,[0x9e9c99,0xb3ae9e,0x929493]));
     for(const k of [-1,1])box(q,0x6b737b,k*.53,h*.63,1.58,.24,.7,.06);
    }
   }
   const q=group(g,0,37.7,0);cyl(q,ivory,0,.75,0,12,1.5,12,24);tower(q,0,-2,27,3.0,ivory,true);
   for(const k of [-1,1])for(let j=0;j<4;j++)tower(q,k*(4.8+j*.3),-4+j*2.3,8+j%2*2,1.25,ivory,true);
   for(let i=0;i<5;i++){box(g,0x8d9191,0,1.9+i*.4,42+i*.55,4+i*.4,.8,.25);}
   
   whiteTree(q,0,6.5);
   const spur=group(g,-2,0,27);rugged(spur,0,0,42,13,0xa9a79b);
   for(let i=0;i<4;i++)banner(g,-10+i*6,7.4,40.1,2.2,4.9,0x313945,'tree');
  },-.5,690);
  staticAt(.78,-20,g=>{whiteTree(g,0,1);for(let i=0;i<5;i++)flowering(g,(i-2)*2,4,12);});
  p(.43,-10.7,{...soldier,coat:0x3c4353});
  if(ch.key==='minas')p(.56,-9.3,{h:4.0,coat:0x4b5359,cloak:0x323944,hair:0xb9b9ad,prop:'staff',label:'Denethor'});
  if(ch.key==='coronation')p(.86,10.8,{h:3.8,coat:0xcbdac9,hair:0x583c30,label:'Arwen'});p(.65,11,{...wizard,coat:ivory,cloak:0xe2e2d5});if(ch.key==='coronation')p(.81,-9.2,{...ranger,hat:'crown',cloak:0x38495b,label:'Aragorn'});else p(.81,-9.2,{...short,coat:0xa99a6a,label:'Pippin'});break;
 case 'osgiliath':
  staticAt(.34,0,g=>{
   for(const k of [-1,1]){
    box(g,0x5d9eaf,k*34,-1.3,0,47,.2,44);
    for(let j=0;j<6;j++)box(g,0xc7dad5,k*(12+j*5),-1.15,Math.sin(j)*15,3.2,.03,.34);
    tower(g,k*13,0,11,2.7,0xc5bfae);
    wall(g,k*24,0,-3,18,8.4,2.6,0xb4ac9b);battlements(g,k*24,8.4,-1.7,18,0xb2ac9d);
    for(let j=0;j<6;j++)boulder(g,k*(11+j*3),.4,6+Math.sin(j*3)*3,1.0,1.2,1.4,0xa8a49a);
   }
   arch(g,16,11,2.4,0xc3bbaa);
  });
  staticAt(.65,-20,g=>{for(let j=0;j<3;j++)arch(g,4.3,6.1,1.1,0xbcb7a9,0,j*.12);wall(g,0,0,-5,15,8.0,1.6,0xaaa493);for(let j=0;j<4;j++)boulder(g,(j-1.5)*3,.6,3+j%2,1.4,1.4,1.4);});
  p(.45,10.7,{...soldier,coat:0x374758,prop:'sword',label:'Faramir'});p(.64,-11.2,orc);break;
 case 'pelennor':
  for(let j=0;j<4;j++){staticAt(.10+j*.22,j%2?20:-20,g=>{tent(g,0xc6a379,7,6,4);campfire(g,4,4);banner(g,-3,5.6,2.0,2.1,3.8,j%2?0x52734c:0x672e3b,j%2?'horse':'star');});rider(.13+j*.19,j%2?11.6:-12,{coat:0x5f7851,phase:j});}
  actors.push(mumak(root,ch.s+span*.42,17,1),mumak(root,ch.s+span*.72,-18,2));
  for(let j=0;j<4;j++)p(.34+j*.13,j%2?-11.8:11.8,orc);
  for(let j=0;j<4;j++)staticAt(.18+j*.16,j%2?30:-30,g=>{
   for(let i=0;i<6;i++){const x=(i%3-1)*3.2,z=Math.floor(i/3)*4.4;banner(g,x,4.8,z,1.4,2.6,j%2?0x4d7046:0x475365,j%2?'horse':'tree');}
   for(let i=0;i<9;i++){const x=(i%5-2)*1.1,z=5+Math.floor(i/5)*1.4;medallion(g,x,1.7,z,0x8f907b,.46);rod(g,bark,[x,0,z],[x,3,z],.06);cyl(g,0xd1cdaf,x,3.2,z,.09,.5,.015,5);}
  },0,380);
  fly(.61,0,{phase:2.3});p(.68,-10.8,{...soldier,coat:0xb6b18f,hair:0xe1bf73,prop:'sword',label:'Éowyn'});rider(.77,12.6,{...wraith,phase:4,crowned:true,label:'Witch-king'});break;
 case 'morgul':
  staticAt(.50,0,g=>{
   for(const k of [-1,1]){
    tower(g,k*14,0,19,3.5,0x708b79,true);
    wall(g,k*24,0,-3,14,11,2.8,0x596f67);
    for(let j=0;j<3;j++)rugged(g,k*(22+j*7),-10,31+j*5,7+j,0x464654);
    for(let j=0;j<5;j++)ball(g,0x8ef4c0,k*(10.6+j*2.3),1.0,-j*5,.31,.43,.31,-1,8);
   }
   arch(g,15.8,11.2,2.7,0x738e82);
   box(g,0x52665d,0,12.0,0,19.6,1.8,3.1);battlements(g,0,13.0,1.4,18,0x739a83);
   sign(group(g,0,12.0,1.72),'MINAS MORGUL',9.4,1.15,0x315849,0xb7ffe4);
  },0,570);
  for(let j=0;j<3;j++)rider(.26+j*.19,j%2?12.7:-12.5,{...wraith,phase:j});
  fly(.70,3,{phase:1.7});break;
 case 'shelob':
  staticAt(.22,0,g=>{
   for(const k of [-1,1]){
    rugged(g,k*18,-2,28,12,0x584752);rugged(g,k*26,-15,38,15,0x4e4250);
    for(let j=0;j<3;j++)web(g,k*12.0,5.0,j*6-6,3.8+j*.5);
   }
   arch(g,16,10,3.0,0x60525d);
  });
  for(let j=0;j<4;j++)staticAt(.38+j*.14,j%2?16:-16,g=>{web(g,0,5,0,5);boulder(g,0,2.0,-3,5.5,3,5,0x5e4f58);});
  actors.push(spider(root,ch.s+span*.53,12.8));p(.48,-10.5,{...short,wave:false});p(.62,-11.0,{...short,coat:0xa78b5f,prop:'sword',wave:false});break;
 case 'baraddur':
  staticAt(.66,34,g=>blackTower(g,58),-.4,690);
  for(let j=0;j<4;j++)staticAt(.13+j*.22,j%2?18:-18,g=>{
   for(let i=0;i<4;i++)rugged(g,(i-1.5)*3,-i*4,11+i*3,3,0x4b333e);
   for(let i=0;i<3;i++)flame(g,(i-1)*2,.01,3,1.6+i*.5);
  });
  fly(.5,-10,{phase:1.7});for(let j=0;j<3;j++)p(.25+j*.18,-11.4,orc);break;
 case 'doom':
  staticAt(.32,59,g=>volcano(g,72,47),-.36,690);
  staticAt(.37,-46,g=>volcano(g,33,21),.4,520);
  for(let j=0;j<4;j++)staticAt(.06+j*.22,j%2?15:-15,g=>{rugged(g,0,-2,16,7,0x593742);flame(g,0,0,3,4.2);flame(g,4,0,-2,2.5);});
  staticAt(.81,0,g=>{
   arch(g,15.9,11,3,0x67424a);
   for(const k of [-1,1]){rugged(g,k*12,0,19,5.4,0x3e2e37);flame(g,k*11.5,0,2,4.7);}
   sign(group(g,0,10.0,1.8),'MOUNT DOOM',11,1.4,0x57313d);
  },0,470);
  p(.66,-10.5,{...short,coat:0x677750,wave:false,prop:'sword',label:'Frodo'});p(.74,-10.8,{...short,coat:0xa58b58,wave:false,label:'Sam'});
  p(.72,11.5,{h:2.7,skin:0xacae8d,coat:0x8b8c75,hair:0x727865,walk:2,wave:false,label:'Gollum'});
  {
   const s=ch.s+span*.52,m=along(root,s,67),clouds=[];
   for(let j=0;j<9;j++){const q=group(m,0,76,0);ball(q,pick(j,[0x614755,0x745260,0x9a6666]),0,0,0,8+j*.5,6+j*.45,8+j*.5,.01,9);seal(q,640);clouds.push(q);}
   m.moving=true;actors.push({s,update(t){clouds.forEach((q,i)=>{const u=((t*.19+i/9)%1+1)%1;q.position.set(u*24,74+u*56,Math.sin(u*2.5)*13);q.scale.setScalar(.55+u*.68)})}});
  }
  break;
 case 'eagles':
  // The rescue happens amid the ruin of Mordor, not a second snowy pass.
  staticAt(.15,44,g=>{volcano(g,45,32);for(let i=0;i<5;i++)boulder(g,-16+i*6,1.2,15+i*2,4,3,5,0x4c4249);},-.25,640);
  for(let j=0;j<4;j++){
   fly(.08+j*.22,j%2?13:-13,{bird:true,phase:j*1.3});
   staticAt(.10+j*.21,j%2?26:-26,g=>{rugged(g,0,-3,30,10,0x71616a);rugged(g,9,-15,26,8,0x564751);},0,620);
  }
  p(.23,-10.6,{...short,label:'Frodo',wave:false});p(.32,-11.2,{...short,label:'Sam',coat:0xa58b58,wave:false});break;
 case 'scouring':
  for(let j=0;j<6;j++)staticAt(.10+j*.135,j%2?15:-15,g=>{hobbitHole(g,0x8a7442,0x99964f,.95);box(g,0x87705c,6,1.8,5,2.4,3.5,3);for(let i=0;i<3;i++)rod(g,bark,[-4+i*1.3,.3,6],[-4+i*1.3,1.7,6.9],.09);},j%2?-.6:.6);
  for(let j=0;j<4;j++)p(.21+j*.18,j%2?10.5:-10.5,{...short,prop:'sword',coat:pick(j,[0x557949,0xa08450,0x896d50])});break;
 case 'havens':
  staticAt(.42,-28,g=>{box(g,water,0,-1,0,42,.25,66);for(let i=0;i<3;i++)boat(group(g,-10+i*8,-.9,(-1+i)*14),true);
   box(g,0xbcb4a1,10,.1,0,6,1.3,54);for(let j=-24;j<=24;j+=4)box(g,0x929282,8,.9,j,.42,1.0,.42);
  });
  staticAt(.42,19,g=>{elvenHall(g,1.0);tower(g,12,-8,21,2.9,ivory,true);},-.68);
  p(.33,11.0,{...short,label:'Frodo'});p(.59,-10.8,{...wizard,coat:ivory,cloak:0xd9d8d0,label:'Gandalf'});
  p(.50,11.2,{...short,hair:0xc3b7a2,coat:0x94784f,label:'Bilbo'});
  p(.68,-10.7,{h:4.0,coat:0xe9dfc7,cloak:0xe7e2d1,hair:0xe3c16f,label:'Galadriel'});break;
 }
}
