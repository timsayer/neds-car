// Western Poznań, the brewery and Strzeszyn. Dimensions in metres before
// the city's projection. Larger sites use a shortened precinct, retaining
// their silhouettes and the streetside elevations seen from the kart.
import {PI,TAU,group,batch,faces,quad,box,cyl,ball,rod} from './render.js';
import {lettering} from './londonstreet.js';
import {frame,separation} from './track.js';
import {poznanLife} from "./poznanlife.js";

const {cos,sin,abs,sign}=Math;
const sides=[-1,1],ink=0x17283d,blue=0x164aab,red=0xd32d38,steel=0x718596,
 porcelain=0xf8fcf7,cream=0xf7e8c9,stone=0xd3c4aa,shadow=0x998b79,
 windowBlue=0x355875,glaze=0x6696a8,slate=0x46485b,
 brick=0x994632,rust=0xc06943,claret=0x702d25,grit=0xc8bcb0;
function face(p,x,z,ry=0){
 const a=group(p,x,0,z);a.rotation.y=ry;return a
}
function rect(p,c,x,y,z,w,h){
 const l=x-w/2,r=x+w/2;
 quad(p,c,[l,y,z],[r,y,z],[r,y+h,z],[l,y+h,z])
}
function arch(g,c,x,y,z,w,h){
 const r=w/2,b=y+h-r,v=[[x-r,y,z],[x+r,y,z]],idx=[];
 for(let j=0;j<=8;j++){
  v.push([x+r*cos(j*PI/8),b+r*sin(j*PI/8),z]);
  idx.push(0,j+1,j+2)
 }
 faces(g,c,v,idx)
}
function hip(g,c,x,y,z,w,d,h,ridge){
 const pt=(i,j,k)=>[x+i*(k?ridge:w)/2,y+h*k,z+j*(k?.32:d)/2];
 for(const a of sides){
  quad(g,c,pt(-a,a,0),pt(a,a,0),pt(a,a,1),pt(-a,a,1)).gloss=.02;
  quad(g,c,pt(a,a,0),pt(a,-a,0),pt(a,-a,1),pt(a,a,1)).gloss=.02
 }
}
function peak(g,c,x,y,z,w,h){
 faces(g,c,[[x-w/2,y,z],[x+w/2,y,z],[x,y+h,z]],[0,1,2])
}
function flag(p,x,z,h,a=0){
 const g=face(p,x,z,a);
 cyl(g,steel,0,h/2,0,.14,h,.09,5);
 for(let i=0;i<5;i++){
  const at=(k,s)=>[k*1.02,h+s-.095*k,.33*sin(k*1.32)];
  for(const j of [-1,0])quad(g,j?red:porcelain,at(i,j*1.51-1.74),at(i+1,j*1.51-1.74),at(i+1,j*1.51-.23),at(i,j*1.51-.23))
 }
}
// Five driving axles and a two-bogie coal tender on the Ty51 outside the ground.
function locomotive(parent){
 const g=face(parent,-24,119,PI);g.scale.setScalar(1.72);
 const black=0x171f27;
 box(g,stone,-.5,.4,0,29,1.03,6.4);
 for(const k of sides)box(g,black,-.5,1,k*.74,28,.22,.14);
 box(g,black,0,2.95,0,24,.62,2.47);
 box(g,red,0,2.69,0,24.08,.24,2.56);
 cyl(g,black,3.65,4.42,0,1.24,10.46,1.24,15).rotation.z=PI/2;
 for(let j=0;j<5;j++)cyl(g,slate,j*1.96,4.42,0,1.278,.106,1.278,15).rotation.z=PI/2;
 for(const x of [2.25,4.56,7.58])cyl(g,black,x,5.82,0,.53,x===7.58?1.36:.91,.61,8);
 box(g,black,-3.11,4.46,0,3.36,2.81,3.01);
 box(g,black,-3.11,5.93,0,3.78,.23,3.38);
 box(g,black,-8.67,4.11,0,6.18,2.21,3);
 box(g,slate,-9.4,5.3,0,4.62,.28,2.64);
 for(const k of sides){
  rect(g,glaze,-3.13,4.34,k*1.525,2.29,1.12);
  box(g,black,-3.14,4.89,k*1.54,.19,1.26,.1);
  for(const x of [-10.8,-9.6,-7.65,-6.45,-1.8,.12,2.04,3.96,5.88,8.49,9.7]){
   const rad=x>=-1.8&&x<7?1:.61;
   cyl(g,black,x,1.08+rad,k*1,rad,.26,rad,10).rotation.x=PI/2;
   cyl(g,red,x,1.08+rad,k*1.15,rad*.77,.1,rad*.77,10).rotation.x=PI/2;
   cyl(g,porcelain,x,1.08+rad,k*1.22,rad*.2,.14,rad*.2,6).rotation.x=PI/2
  }
  box(g,stone,2,1.75,k*1.33,8,.165,.13);
  box(g,black,7.85,3.52,k*1.56,1.4,2.77,.26).rotation.z=.19;
  box(g,cream,2.8,4.31,k*1.3,7.2,.12,.11);
  ball(g,cream,10.17,3.76,k, .23,.23,.23,0,5)
 }
}
function terrace(g,x,z,w,d,c=grit){
 box(g,c,x,c===0x8ca948?-.38:-.34,z,w,.76,d,0,c===0x8ca948?-.95:-.88)
}
function hedge(g,x,z,len,height=1.2){
 box(g,0x4f7637,x,height*.49,z,len,height,1.47);
 box(g,0x789944,x,height,z,len-.26,.22,1.25)
}
function planting(g,x,z,k=1){
 const a=face(g,x,z);a.scale.setScalar(k);
 cyl(a,0x855937,0,2.51,0,.27,5.47,.18,6);
 for(let i=0;i<3;i++)ball(a,[0x5a873a,0x8bab43,0x5d8039][i],cos(i*2.09),5.78+i*.43,sin(i*2.09),2.13,2.75,2.11,0,6)
}
function bikeGates(g,x,z,len){
 const f=face(g,x,z);
 for(const y of [.22,1.3])box(f,slate,0,y,0,len,.1,.13);
 for(let i=0;i<=Math.round(len/2);i++)box(f,slate,len*(i/Math.round(len/2)-.5),.67,0,.14,1.41,.14)
}
function stadium(parent){
 const p=group(parent);p.scale.setScalar(.77);
 const ring=(a,b)=>sign(a)*Math.pow(abs(a),b);
 const num=80;
 // The tensioned fabric folds towards the corners of the stands. Each
 // meridian spans an open concourse, a bowed skirt and an inward roof.
 function at(i,r,h,wave=0){
  const t=TAU*i/num;
  return [ring(cos(t),.52)*106.65*r,h+wave*cos(4*t),ring(sin(t),.52)*110.1*r]
 }
 const bands=[
  [.82,0,0],[.82,7,0],[.84,11,0],[.92,11,2],[.973,16,3],
  [1,25,4],[.968,33,4],[.904,39,4],[.804,42,3],[.65,43,2],[.54,42,2]
 ];
 const shades=[ink,blue,steel,0xb5c5d3,0xd3e1e8,0xe9eff2,0xf9faf6,0xeef3f4,0xe0e7ed,0xcdd9e0];
 for(let i=0;i<num;i++){
  for(let j=0;j<bands.length-1;j++){
   const pt=(u,v,d=0)=>{const [r,h,w]=bands[v];return at(u,r+d,h+d*24,w)};
   quad(p,shades[j],pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j)).gloss=.035;
   if(j>=3)quad(p,i%4?0xa6b7c6:0x748ba3,pt(i,j,.001),pt(i,j+1,.001),pt(i+.054,j+1,.001),pt(i+.054,j,.001))
  }
  const [x,,z]=at(i,.886,0);
  cyl(p,0xbfcdd9,x,6,z,.85,13.3,1.51,6);
  const [a,,b]=at(i,.896,0);
  box(p,i%3?blue:porcelain,a,4.5,b,2.4,6.7,2.4);
  if(i%5===0){
   const [u,,v]=at(i,.96,0);
   rod(p,steel,[u,0,v],at(i,.9,14),.56,0,5)
  }
 }
 for(const k of sides)for(const angle of [0,PI/2]){
  const side=face(p,0,0,angle);
  for(const y of [47,56])box(side,steel,0,y,k*60,175,.96,1.05);
  for(let i=-9;i<9;i++)rod(side,0x94a5b0,[i*9.45,i%2?47:56,k*60],[(i+1)*9.45,i%2?56:47,k*60],.54,0,5);
  for(const i of sides)rod(side,steel,[i*99,1,k*60],[i*84,56,k*60],1.38,.1,6)
 }
 for(const k of sides){
  const g=face(p,0,108*k,k===1?0:PI);
  lettering(g,'ENEA STADION',0,25.4,3.47,65,8.7,porcelain,0x12579e);
  box(g,blue,0,8.1,-6,62,1.7,18.8);
  for(let i=-4;i<=4;i++){
   box(g,steel,6.8*i,4,-.71,.61,8.5,.66);
   box(g,i%2?ink:windowBlue,6.8*i,3,-3.1,6.76,6.65,.17)
  }
  for(let i=0;i<6;i++){
   const a=(i<3?-1:1)*(45+(i%3)*8);
   flag(g,a,5,15+1.5*(i%3),.14)
  }
 }
 terrace(p,0,106,146,42);
 for(let i=-4;i<=4;i++){
  const x=i*15.7;
  box(p,cream,x,.07,109,.54,.05,35.3);
  if(i<2)continue;
  bikeGates(p,x,121,12);
  for(let j=0;j<4;j++)box(p,j%2?blue:porcelain,x+j*1.69,1.21,114,1.2,2.45,1.07)
 }
 for(const k of sides)for(let j=0;j<4;j++){
  const g=face(p,k*102,51+12*j,k*PI*.38);
  hedge(g,0,0,11.36,2.06);
  planting(g,0,0,1.24+.34*(j%2))
 }
 locomotive(p)
}
// Stary Browar. Restore the round turret, pilastered brick bays and the
// curved glazed wing around the open courtyard on Ratajczaka.
function oldBrewery(parent){
 const p=group(parent);p.scale.set(1.11,1.33,1.02);
 terrace(p,0,23,134,42);
 for(let i=0;i<6;i++){
  const g=face(p,18+i*8,36,-.16);
  hedge(g,0,0,6.6);
  planting(g,0,0,.85)
 }
 for(const k of sides)bikeGates(p,-24+k*13.8,35.6,17.1);
 function block(x,z,w,d,n,h){
  const b=face(p,x,z);
  box(b,brick,0,h/2,0,w,h,d);
  box(b,claret,0,h-.7,0,w+1.21,1.4,d+1.21);
  hip(b,slate,0,h,0,w+.12,d,4,w-6);
  for(let j=0;j<4;j++){
   const len=j%2?d:w,bays=j%2?Math.max(3,Math.round(d*n/w)):n,step=len/bays;
   const f=face(b,[0,w/2,0,-w/2][j],[d/2,0,-d/2,0][j],j*PI/2);
   for(let i=0;i<bays;i++){
    const x=(i-(bays-1)/2)*step;
    box(f,rust,x-step*.49,h/2,0,.84,h+1.85,.76);
    rect(f,claret,x,0,.03,step*.77,h-2);
    for(const y of [1,h*.56]){
     arch(f,ink,x,y,.11,step*.66,h*.375);
     arch(f,glaze,x,y+.25,.19,step*.56,h*.344);
     rect(f,ink,x,y,.24,.235,h*.346);
     rect(f,ink,x,y+h*.196,.25,step*.65,.24)
    }
   }
   for(const y of [.6,h*.48,h*.528,h-2])box(f,rust,0,y,.29,len,.45,.78)
  }
 }
 block(-28,-1,65,50,8,23);block(24,-17,50,26,6,21);
 const a=face(p,-53,22);
 for(const [y,height,r,c] of [[15,30,12,brick],[2,4,12.31,claret],[11,1,12.66,rust],[23,1.12,12.5,rust],[29,1.55,12.91,claret],[30,.79,13.11,rust]])
  cyl(a,c,0,y,0,r,height,r,18);
 for(let j=0;j<18;j++){
  const t=j*TAU/18;const g=face(a,11.88*sin(t),11.88*cos(t),t);
  box(g,rust,-1.88,15,.14,.47,30.33,.64);
  box(g,brick,0,30.54,.1,2.25,1.6,1.4);
  for(const y of [3,13,24])arch(g,ink,0,y,.14,2.35,y===13?8:4.7)
 }
 for(let i=0;i<20;i++){
  const pt=(j,y,d=1)=>[23+d*40*cos(j*PI/20),y,-7+d*39*sin(j*PI/20)];
  quad(p,[0x6298aa,0x78bfd0,0x518599,0x72a8b7][i%4],pt(i,0),pt(i,19),pt(i+1,19),pt(i+1,0));
  quad(p,slate,[23,21,-7],pt(i,19),pt(i+1,19),[23,21,-7]);
  for(let y=5;y<20;y+=4.5)quad(p,steel,pt(i,y,1.008),pt(i+1,y,1.008),pt(i+1,y+.42,1.008),pt(i,y+.42,1.008));
  rod(p,claret,pt(i,0),pt(i,20.6),.32,.05,5)
 }
 for(let j=0;j<2;j++){
  const chimney=face(p,-32+j*23,-19);
  cyl(chimney,brick,0,24,0,3.28,48,1.98,12);
  for(const y of [25,38,44,47.6])cyl(chimney,claret,0,y,0,3.83-y*.032,.92,3.83-y*.032,12)
 }

 const corner=face(p,39.2,29.7,.44);
 lettering(corner,'STARY BROWAR',0,12.24,2.54,28.9,4.86,claret,cream);
 for(let k of sides){
  box(corner,claret,k*9.71,4.91,2.18,.54,10.57,.54);
  arch(corner,ink,k*4.7,0,2.46,7.34,9.37);
  rect(corner,glaze,k*4.7,0,2.53,5.56,6.8)
 }
 quad(corner,claret,[-11,8.74,2],[11,8.74,2],[11,8.24,5.52],[-11,8.24,5.52])
}
function lechBrewery(parent){
 const p=group(parent);p.scale.set(.98,1,.95);
 const emerald=0x126849;
 box(p,0xe0e5e6,0,6.7,0,131,13.58,59);
 box(p,emerald,0,11,0,132,2.36,60);
 for(let i=-9;i<=9;i++){
  rect(p,windowBlue,i*6.76,2.7,29.61,5.84,5.97);
  box(p,steel,i*6.76,4.2,30.41,.16,9,.2)
 }
 for(let i=-4;i<5;i++)for(let j=0;j<=2;j++){
  const x=12.37*i,z=12-13*j,h=19+j*4;
  cyl(p,0xc0d0db,x,13+h*.5,z,5.72,h,5.72,12,.36);
  cyl(p,0xf1f5f3,x,14+h,z,5.72,2.1,.91,12);
  cyl(p,steel,x,15.3+h,z,.82,1.23,.82,8);
  for(const k of [0,1])cyl(p,emerald,x,9.04+h+2.16*k,z,5.754,.76,5.754,12);
  box(p,steel,x-3,23,z+4.94,.23,17,.23);
  box(p,steel,x-4,23,z+4.13,.23,17,.23)
 }
 box(p,0x526c69,0,19.61,22,116,1.2,2);
 for(const x of [-52,0,52])box(p,steel,x,16.41,22,1.26,7.92,1.3);
 for(const k of [0,1]){
  cyl(p,porcelain,58,28,11-k*27,1.76,53,1.11,10);
  for(let i=0;i<3;i++)cyl(p,red,58,52-4.25*i,11-k*27,1.25+i*.054,2.03,1.24+i*.054,10);
 }
 terrace(p,0,37,136,23);
 for(const k of sides){
  hedge(p,k*40,47,46,1.8);
  bikeGates(p,k*38,45.34,47.5);
  for(let i=0;i<7;i++)box(p,porcelain,k*(16+6.8*i),.056,38,.28,.036,10);
  box(p,emerald,k*8,4.14,42,1.26,8.5,1.42);
  box(p,steel,k*7.3,1.2,45,.48,2.56,.54);
  for(let i=0;i<4;i++)box(p,i%2?red:porcelain,k*(1.81+i*1.46),2.22,45,1.48,.35,.35)
 }
 box(p,emerald,0,9.29,42,24,5.4,5.06);
 lettering(p,'BROWAR',0,9.34,44.64,23.53,5.78,emerald,porcelain)
}
function clock(p,x,y,z){
 const g=group(p,x,y,z);
 for(const [r,col,a] of [[3.85,shadow,0],[3.5,ink,.22],[3.06,cream,.36]])
  cyl(g,col,0,0,a,r,.24,r,24).rotation.x=PI/2;
 for(let j=0;j<12;j++)rect(g,ink,2.67*sin(j*PI/6),2.67*cos(j*PI/6)-.19,.51,.22,.38);
 for(const [dx,dy] of [[1.89,1.53],[-1.46,.45]])rod(g,ink,[0,0,.54],[dx,dy,.54],.16,.05,5)
}
// The castle has a flat post-war tower. Highlights on the two gables
// and the round-headed windows pick up the sandstone against its roof.
function zamek(p){
 const pale=0xe7dbc5;
 terrace(p,0,0,115,56);
 box(p,stone,0,10,0,113,20.2,45);
 hip(p,slate,0,20,0,114,46,13,79);
 for(const k of sides){
  const f=face(p,0,k*22.6,k<0?PI:0);
  for(let i=-11;i<=11;i++){
   for(const y of [1.42,7.35,14.84]){
    arch(f,shadow,i*4.85,y,0,2.93,4.69);
    arch(f,windowBlue,i*4.85,y+.34,.06,2.16,4.11);
    rect(f,pale,i*4.85,y+.34,.1,.23,3.78)
   }
   if(i%2===0){
    box(f,pale,i*4.85,10.9,.03,1.08,20.25,.93);
    box(f,shadow,i*4.85,4.76,-5.29,1.65,1.03,1.4);
    box(f,stone,i*4.85,22.48,-4.55,3.52,3.84,4);
    hip(f,slate,i*4.85,24.41,-4.55,4.15,5,3.76,.1);
    arch(f,ink,i*4.85,21.43,-2.47,1.75,2.44)
   }
  }
  for(const y of [.65,6.66,13.43,19.67])box(f,pale,0,y,.32,113.75,.61,.87);
  const end=face(p,k*56.52,0,k*PI/2);
  for(let j=-3;j<=3;j++){
   arch(end,shadow,j*5.6,2,.05,4.63,14.58);
   arch(end,windowBlue,j*5.6,3,.15,3.31,12.82);
   rect(end,pale,j*5.6,3,.23,.37,11.64);
   rect(end,pale,j*5.6,8.8,.24,3.58,.5)
  }
 }
 for(const x of [0,41]){
  const f=face(p,x,25);
  box(f,stone,0,11,0,22.4,22.4,6);
  peak(f,pale,0,22,3.1,23,11.5);
  for(const k of sides){
   rod(f,slate,[0,33.5,3.43],[k*11.54,22,3.43],.42,0,5);
   box(f,pale,k*10.57,10.96,3,1.32,22.8,1.05);
   arch(f,ink,k*5,16,3.19,3.11,5.6);
   arch(f,shadow,k*5,23.2,3.19,1.73,3.6)
  }
  arch(f,ink,0,16,3.19,3.11,5.6);
  for(let i=-1;i<=1;i++){
   arch(f,pale,i*1.6,23,3.14,1.6,5.23);
   arch(f,windowBlue,i*1.6,23.5,3.25,1.12,4.52)
  }
  arch(f,pale,0,0,3.18,17.84,14.65);
  arch(f,shadow,0,0,3.24,15.8,13.3);
  for(let i=-1;i<=1;i++){
   arch(f,ink,i*4.05,0,3.31,3.44,9.65-abs(i));
   rect(f,0x604037,i*4.05,0,3.44,3.23,5.07)
  }
 }
 const t=face(p,-34,15);
 box(t,stone,0,26.94,0,21.54,54.3,21.54);
 for(let j=0;j<4;j++){
  const g=face(t,0,0,j*PI/2),f=face(g,0,10.82);
  for(const y of [6,18,26.6,38,49,53.19])box(f,pale,0,y,0,22.79,.73,1.22);
  for(const k of sides){
   box(f,pale,k*9.84,27,0,1.72,54.26,.68);
   arch(f,ink,k*3.22,27.86,.05,4.18,9.01);
   for(let i=0;i<4;i++)arch(f,windowBlue,k*(.98+i*2.12),50,.06,1.27,2.31)
  }
  clock(f,0,43.36,.11)
 }
 cyl(t,stone,-10.4,22.31,8.08,5,45.29,5,12);
 cyl(t,slate,-10.4,48.88,8.08,5.23,8,.5,12);
 box(t,shadow,0,53.93,0,22.15,.61,22.15);
 flag(t,7,0,65)
}
// Pegasus, six columns, two statues and a deep portico.
function theatre(parent){
 const p=group(parent);p.scale.set(1.19,1.23,1.07);
 terrace(p,0,20,84,80,0x8ca948);
 terrace(p,0,41,38,32);
 for(const k of sides)for(let j=0;j<3;j++){
  hedge(p,k*29,25+14*j,17.18,1.39);
  planting(p,k*30,25+14*j,1.37)
 }
 const basin=face(p,0,46);
 cyl(basin,stone,0,.41,0,9,1.18,9,20);
 cyl(basin,0x2da8cb,0,1.05,0,8.14,.08,8.14,20,-1);
 cyl(basin,0xe0ffff,0,4.51,0,.31,7.66,.07,5,-1);
 for(let j=0;j<6;j++){
  const pt=i=>[i*.87*cos(j*PI/3),1+4.57*sin(i*PI/8),i*.87*sin(j*PI/3)];
  for(let i=0;i<8;i++)rod(basin,0xa2f0f6,pt(i),pt(i+1),.091,-1,4)
 }
 const patina=0x287065;
 box(p,stone,0,10.7,-4,50,21.75,42);
 box(p,slate,0,21.56,-4,51,.84,43);
 box(p,stone,0,25.4,-10,32,9.4,27);
 hip(p,slate,0,30,-10,34,29,3.44,18);
 for(const k of sides){
  const f=face(p,k*25.1,-4,k*PI/2);
  for(let i=-3;i<=3;i++){
   box(f,cream,i*5.87-2.77,10,0,.85,20.56,.99);
   arch(f,ink,i*5.87,4,.17,3.25,12.06);
   rect(f,cream,i*5.87,9,.26,3.45,.51)
  }
  for(const y of [3,17,19.6])box(p,cream,0,y,-4,51.5,.8,43.57)
 }
 for(let i=-2;i<3;i++){
  rect(p,windowBlue,i*5.6,4,17.2,3.94,11.79);
  rect(p,0x664a34,i*5.6,4,17.38,3.55,5.59);
  rect(p,cream,i*5.6,9.4,17.5,4.32,1.01)
 }
 for(let i=0;i<9;i++)box(p,i%2?stone:cream,0,.22*i+.07,34.72-i*.74,34,.58,.81);
 box(p,cream,0,2,23.11,35,4.07,11.75);
 for(let i=0;i<6;i++){
  const x=(i-2.5)*5.85;
  cyl(p,cream,x,11.43,26,1.04,14.81,.89,10);
  for(let y of [4,18.54]){
   box(p,porcelain,x,y,26,2.72,.92,2.72);
   cyl(p,stone,x,y+(y>10?-.66:.68),26,1.21,.55,1.21,8)
  }
 }
 box(p,cream,0,20.12,22.19,35.7,2.63,11.97);
 box(p,porcelain,0,21.38,22.12,36.6,.68,12.3);
 peak(p,stone,0,21.68,28.27,35.7,6.41);
 for(const k of sides){
  rod(p,cream,[0,28.31,28.4],[18.21*k,21.54,28.4],.49,.03,6);
  box(p,slate,9*k,24.79,22.18,19.28,.72,12.41).rotation.z=-.35*k;
  box(p,stone,18*k,1.51,32,4.55,3.21,5.4);
  ball(p,shadow,18*k,4.4,32,1.8,1.47,2.04,0,8);
  ball(p,shadow,18*k,6.12,33.21,.91,1.18,.86,0,6)
 }
 const g=face(p,0,25);
 ball(g,patina,0,31.75,0,2.4,1,1,.03,8);
 ball(g,patina,-1.88,33,0,.85,1.66,.79,.05,7).rotation.z=.48;
 ball(g,patina,-2.8,34,0,1,.59,.73,.1,7);
 for(const k of sides){
  for(const x of [-1.46,1.56])rod(g,patina,[x,31.54,.55*k],[x+(x<0?.72:1),28.24,k*.88],.28,.05,5);
  for(let i=0;i<4;i++)quad(g,patina,[-.84,31.92,k*.65],[i*.94-.48,36.48-.43*i,k*4.51],[i*.93+.12,36.43-.52*i,k*4.46],[1.44,32.3,k*.53])
 }
}
// The International Fair's circular pavilion 11 and the 64 m openwork needle.
function iglica(p){
 cyl(p,grit,0,-.33,0,32,.89,32,24);
 for(const [c,y,r,h] of [[stone,2.4,30,5.1],[windowBlue,9,29.6,9.35],[porcelain,14.74,30.5,2.65],[glaze,16.11,23.75,2.15]])
  cyl(p,c,0,y,0,r,h,r,32);
 cyl(p,0xd9e5e1,0,18.9,0,24.74,3.54,1.51,32);
 for(let i=0;i<32;i++){
  const a=i*TAU/32;
  cyl(p,porcelain,29.58*sin(a),8.7,29.58*cos(a),.51,9.8,.51,6)
 }
 for(let i=0;i<8;i++){
  const pt=(a,j)=>{
   const r=16.52*(1-j/9);
   return [r*sin(a*PI/4),18.23+4.88*j,r*cos(a*PI/4)]
  };
  rod(p,porcelain,pt(i,0),pt(i,9),.43,.06,5);
  for(let j=0;j<9;j++){
   rod(p,steel,pt(i,j),pt(i+1,j+1),.18,.05,4);
   rod(p,steel,pt(i,j),pt(i+1,j),.21,.05,4)
  }
 }
 cyl(p,steel,0,44,0,1.78,40,.18,8);
 ball(p,red,0,64,0,.57,.57,.57,-1,6);
 const entrance=face(p,0,30);
 box(entrance,ink,0,4.5,0,19.1,9.2,3.57);
 lettering(entrance,'MTP',0,7.7,1.86,13,4.4,0x0251a4,porcelain);
 for(let j=-2;j<=2;j++)rect(entrance,glaze,j*3.24,0,1.91,2.86,5.25);
 for(let k of sides)for(let i=0;i<3;i++)flag(p,k*(14+5*i),27,14+i,-.44)
}
// The office façade's rhythm of vertical concrete fins changes width with
// each setback. Seen from Rondo Kaponiera, the south elevation is a staircase.
function baltyk(p){
 terrace(p,0,0,48,35);
 for(let j=0;j<16;j++){
  const w=18+Math.min(6,j)*4.2-Math.max(0,j-9)*2.93;
  const x=-2+j*.67;
  const d=31-Math.max(0,j-3)*1.4;
  box(p,j%3?0x6790ac:0x497291,x,j*4.13+2.04,0,w,4.15,d);
  box(p,ink,x,j*4.13+3.94,0,w+.5,.39,d+.42);
  for(let i=-8;i<=8;i++)box(p,i%5?0x4b5764:0x93b2bf,x+i*w/16,j*4.13+2,0,.54,4.22,d+.56);
  for(let i=-5;i<=5;i++)box(p,i%3?0x485a61:0x7b9198,x,j*4.13+2,i*d/10,w+.52,4.22,.52)
 }
}
function crosses(p){
 box(p,shadow,0,.34,0,18,.94,6);
 for(const k of sides){
  const h=20.19+k*1.46;
  box(p,steel,k*3.58,h/2,0,1.31,h,.87);
  box(p,steel,k*3.58,h-4.35,0,8.65,1.36,.92);
  for(const z of sides)box(p,0x94a3a4,k*3.58,h/2,z*.51,.52,h,.14);
  if(k>0)lettering(p,'1956',k*3.58,h-4.33,.67,5.3,1.35,steel,ink)
 }
 for(let j=0;j<4;j++)box(p,j%2?0x879797:0x68797e,0,7.2+.53*j,0,8.8,.56,1.72)
}
// Strzeszyn. The pale, tall chancel wall, dark projecting roof and separate
// open belfry are modelled after the parish on Wańkowicza.
function pio(p){
 const wall=0xffefcd,roof=0x454448,shadeWall=0xd7bf9b;
 box(p,wall,-1,4.17,-.82,20,8.5,25);
 const at=(x,z,dy=0)=>[x,13.5-x*.41+dy,z];
 for(const k of sides){
  const z=k*12.5-.82;
  quad(p,wall,[-11,6,z],[9,6,z],at(9,z),at(-11,z));
 }
 {
  const end=face(p,-11.1,-.82,-PI/2);
  box(end,wall,0,9,0,25,18,.41);
  for(let i=-3;i<=3;i++){
   rect(end,glaze,i*3,3,.34,1.09,11.73);
   rect(end,ink,i*3,3,.36,.17,11.73)
  }
  const e=face(p,9.1,-.82,PI/2);
  for(let i=-3;i<=3;i++)rect(e,windowBlue,i*3.11,1,.04,1.64,6.93);
  quad(p,roof,at(-13.3,-15),at(-13.3,14),at(12,14),at(12,-15));
  quad(p,roof,at(-13.3,14),at(-13.3,14,-.49),at(12,14,-.49),at(12,14))
 }
 for(let i=0;i<7;i++){
  const x=8.64-2.72*i;
  rect(p,i%2?glaze:windowBlue,x,5.74,11.74,1.18,3.33+i*.85)
 }
 box(p,wall,-1,3.9,12.02,16,8.11,3.4);
 box(p,shadeWall,-1,4.9,13.74,13.3,1.36,.24);
 for(const k of sides){
  rect(p,0x755238,-1+k*2,0,13.8,3.67,4.22);
  box(p,stone,-1+5*k,2.4,14.86,.81,4.87,.8)
 }
 box(p,roof,-1,4.92,14.81,12.4,.43,2.92);
 function cross(g,x,y,z,h,c){
  box(g,c,x,y,z,.074*h,h,.07*h);
  box(g,c,x,y+.18*h,z,.55*h,.078*h,.07*h)
 }
 cross(p,-1,6.48,13.95,3.13,slate);
 cross(p,-11.18,20.58,10.86,5.75,0xbd8631);
 box(p,wall,-10.3,8.52,12.03,2.86,17.36,5.75);
 const b=face(p,13.5,8.5,-.23);
 for(const k of sides){
  box(b,wall,k*2.1,7.52,0,1.32,15.21,3.88);
  box(b,shadeWall,0,7+.38*k,0,5.48,.67,3.92)
 }
 for(const y of [8.9,12.13]){
  box(b,roof,0,y+1.74,0,5,.41,.87);
  cyl(b,0xb87827,0,y+.41,0,1.12,1.87,.45,8);
  ball(b,ink,0,y-.6,0,.26,.34,.26,0,5)
 }
 box(b,roof,0,15.32,0,6.42,.6,4.65);
 cross(b,0,17.23,0,4.1,roof);
 const fence=face(p,1,16.52);
 terrace(p,0,0,40,37,0x8ca948);
 terrace(p,0,5,21,28);
 hedge(p,-13,14,5.8,.9);
 planting(p,-15,11,1.18);
 planting(p,15,-8,1.44);
 const side=face(p,9.22,0,PI/2);
 cross(side,1,6.36,.05,5.6,0x795237);
 for(const k of sides){
  box(fence,slate,9.21*k,1.22,0,12.03,.09,.21);
  box(fence,slate,9.21*k,.37,0,12.03,.09,.21);
  for(let i=0;i<16;i++)box(fence,slate,(3.25+.78*i)*k,.74,0,.086,1.54,.098)
 }
}
function approach(city){
 const stop=city.data.stops.find(s=>s.name==='Polska');
 if(!stop)return;
 // An original twin-engine airliner on short final to runway 28. Its
 // approach is cued by the kart. It keeps flying even if the kart stops.
 const p=group(city.root),f=frame(stop.s-16),angle=-103*PI/180;
 const white=0xf6f8fc,navy=0x123961;
 cyl(p,white,0,0,0,2,25,2,14).rotation.x=PI/2;
 for(const side of sides){
  cyl(p,white,0,0,15*side,2,5,side<0?.65:1.13,14).rotation.x=side*PI/2;
  for(let i=-11;i<=11;i++){
   if(i===-9||i===9)continue;
   box(p,navy,1.99*side,.33,i,.082,.5,.57)
  }
  box(p,blue,side*1.82,-.84,0,.18,.37,25.6);
  const w=(x,y,z)=>[x*side,y,z];
  quad(p,0xdce5f1,w(1,-.2,4),w(17.87,.78,-5.1),w(17.8,.76,-6.7),w(1,-.27,-3.52));
  quad(p,blue,w(17.8,.76,-6.7),w(17.87,.78,-5.1),w(18.88,2.43,-5.47),w(18.99,2.45,-6.85));
  rod(p,steel,w(1,-.3,3.83),w(17.86,.77,-5.1),.18,.2,5);
  ball(p,side===1?red:0x28d184,side*18.8,2.45,-5.4,.25,.22,.25,-1,5);
  quad(p,navy,w(.3,.67,-11.93),w(6.97,1.24,-15.95),w(6.94,1.23,-17.45),w(.3,.67,-15.25));
  box(p,steel,side*5.17,-.78,1,.55,1.77,1.77);
  cyl(p,navy,side*5.17,-1.87,2,.94,4.65,1.33,10).rotation.x=PI/2;
  cyl(p,steel,side*5.17,-1.87,4.29,1.35,.27,1.35,10).rotation.x=PI/2;
  cyl(p,ink,side*5.17,-1.87,4.44,1.13,.09,1.13,10).rotation.x=PI/2;
  ball(p,white,side*5.17,-1.87,4.49,.21,.21,.21,0,5);
  box(p,steel,side*3.2,-2.22,-1.41,.29,3.93,.29);
  cyl(p,ink,side*3.2,-4.04,-1.41,.65,1.18,.65,8).rotation.z=PI/2;
  box(p,white,side*3.85,-.26,1.97,.91,.42,1.11,0,-1)
 }
 ball(p,white,0,0,17.43,1.19,1.19,1.74,.15,10);
 ball(p,navy,0,.91,16.27,1.4,.43,1.13,.23,9);
 box(p,steel,0,-2.44,13,.25,3.61,.25);
 cyl(p,ink,0,-4.14,13,.54,.73,.54,8).rotation.z=PI/2;
 quad(p,red,[0,1.32,-10],[0,7.52,-16],[0,7.54,-18.47],[0,.38,-16]);
 quad(p,white,[0,6,-14.73],[0,7.52,-16.1],[0,7.54,-18.47],[0,6,-17.96]);
 batch(p);p.moving=true;p.range=390;p.name='Ławica';
 p.rotation.order='YXZ';p.rotation.y=angle;p.rotation.x=-.036;
 let previous=-100,along=0;
 city.events.push((t,q)=>{
  const d=separation(q.s,stop.s-16),dt=t-previous;
  if(d>355||d< -140){p.visible=false;previous=-100;return}
  // Each flight starts on the same final and may ease to meet an arriving
  // kart, but it never hovers or reverses when steering or braking.
  const target=(d-95)*1.31;
  if(dt<0||dt>1)along=target;
  else along-=dt*Math.max(35,Math.min(77,(q.speed||0)*1.31+(along-target)*1.27));
  previous=t;
  p.visible=along<352&&along> -222;
  p.position.set(f.pos.x-along*sin(angle),23+.037*along,f.pos.z-along*cos(angle))
 })
}

export function poznanOuter(city){
 const add=city.landmark;
 // Use the entrance courts facing Szwajcarska, Królowej Jadwigi and
 // Fredry. The rear of each site is compressed to keep the streets legible.
 add('Browar Lech',52.38518,16.99512,274,63,lechBrewery);
 add('Stary Browar',52.40085,16.92773,165,62,oldBrewery);
 add('Zamek Cesarski',52.40799,16.91875,173,56,zamek);
 add('Poznański Czerwiec 1956',52.40826,16.91733,192,11,crosses);
 add('Teatr Wielki',52.40973,16.91762,187,36,theatre);
 add('Bałtyk',52.407108,16.91165,199,26,baltyk);
 add('Iglica MTP',52.40374,16.90916,91,37,iglica);
 add('Stadion Poznań',52.3975,16.85778,103,107,stadium);
 add('Św. Ojca Pio',52.44571,16.87223,135,17,g=>{const p=group(g);p.scale.setScalar(1.32);pio(p)});
 approach(city);poznanLife(city)
}
