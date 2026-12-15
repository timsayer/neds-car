import {V,group,box,ball,cyl,rod,quad,faces,batch,shade,clamp,TAU,PI} from './render.js';
import {length,frame,bend,along,gantry,d2,fordDistance,depthAt} from './track.js';
import {tours} from './courses.js';
const ink=0x1e3048,ivory=0xfff4d5,snow=0xf3fdff,red=0xde3437,gold=0xffba29,wood=0x864231;
const both=[-1,1],sin=Math.sin,cos=Math.cos;
const ground=[0x79b839,0xce7041,0x93c630,0x629949,0xd5ecff],rock=[0x5b7482,0xb7442b,0x267a62,0x654e72,0x619ace];
const lagoon=[0x088ec0,0x406771,0x08bfc6,0x4a699f,0x208fb7];
function plane(g,c,a,b,d,e,material=-1){quad(g,c,a,b,d,e).gloss=material}
function tree(g,id,h,r){
 const pine=id===4||id===0;
 cyl(g,wood,0,.3*h,0,.042*h,h*.72,.023*h,7);
 if(pine){
  for(let i=0;i<4;i++){
   const y=h*(.36+.155*i),w=h*(.237-i*.034);
   cyl(g,[0x125244,0x126c56,0x228252,0x51a442][i],0,y,0,w,h*.384,0,9);
   if(id===4)cyl(g,snow,0,y+.05*h,0,w*.94,h*.31,0,9)
  }
 }else if(id===1){
  cyl(g,0x17896e,0,h*.47,0,.084*h,.96*h,.08*h,9);
  ball(g,0x60ae57,0,h*.95,0,.092*h,.11*h,.09*h,0,7);
  for(let k of both){
   let y=(.3+r()*.24)*h;
   rod(g,0x399666,[0,y,0],[k*.247*h,y+.12*h,0],.064*h);
   cyl(g,0x47a556,k*.244*h,y+.205*h,0,.072*h,.25*h,.058*h,7);
   ball(g,red,k*.244*h,y+.34*h,0,h*.046,h*.064,h*.052,0,6)
  }
 }else if(id===2){
  rod(g,0xab6336,[0,0,0],[.15*h,h,0],.04*h);
  const crown=group(g,h*.15,h,0);
  for(let i=0;i<10;i++){
   const leaf=group(crown);leaf.rotation.y=TAU*i/10;
   const y=(.05+r()*.2)*h,z=-h*(.38+r()*.21);
   for(const k of both)faces(leaf,[0x4da533,0xa8d72b,0x148251,0x53bb45][(i+(k>0))%4],
    [[0,0,0],[0,y,z*.53],[k*h*.105,y-h*.073,z*.53],[0,y-h*.25,z]],[0,1,2,1,2,3]);
  }
  for(let i of both)ball(crown,0x925221,.06*i*h,-.034*h,0,.068*h,.082*h,.064*h,0,7)
 }else{
  for(let i=0;i<7;i++){
   const a=TAU*i/7,x=h*.24*cos(a),z=h*.24*sin(a),y=h*(.63+r()*.28);
   rod(g,0x512e40,[0,.28*h,0],[x,y,z],.025*h);
   ball(g,[0xf587ad,0xffbace,0xffcad4][i%3],x,y,z,h*.252,h*.175,h*.24,.025,8)
  }
  ball(g,0xffd6e1,0,h*.94,0,h*.29,h*.198,h*.28,0,9)
 }
}
function cliff(g,id,h,w,r){
 const rings=id===1?[[1,0],[.74,.28],[.7,.32],[.68,.59],[.57,.61],[.53,.93],[.55,.95],[.49,1],[0,1]]:
  [[1,0],[.69,.32],[.33,.7],[.24,.78],[0,1]];
 const colours=id===1?[0xbd5134,0xf58245,0xca4823,0xffb264,0xb24e38,0x793d3c,0xf17339,0xffba71]:
 [rock[id],rock[id],id===0||id===4?0xccedff:ground[id],id===0||id===4?snow:ground[id]];
 const sides=11,shift=r()*.38-.19,steps=[];
 for(let j=0;j<rings.length;j++){
  const [radius,t]=rings[j],row=[];
  for(let i=0;i<sides;i++){
   const a=TAU*i/sides,s=radius*w*(.89+.2*r());
   row.push([s*cos(a)+shift*t*w,(t+(id!==1&&j>0&&j<4?r()*.115:0))*h,s*sin(a)]);
  }
  if(j)for(let i=0;i<sides;i++){
   let k=(i+1)%sides;
   faces(g,colours[j-1],[steps[i],row[i],row[k],steps[k]],[0,1,2,0,2,3],0)
  }
  steps.splice(0,steps.length,...row)
 }
}
export function chalet(g,id){
 const shrine=id===3;
 for(let j=0;j<(shrine?4:1);j++){
  const s=1-j*.137,p=group(g,0,j*3.91,0);p.scale.set(s,1,s);
  box(p,shrine?red:wood,0,2.2,0,8,5.2,6);
  box(p,ivory,0,3.34,0,8.05,2.6,6.07);
  for(let k of both){
   for(let i=-3;i<=3;i+=2){
    box(p,ink,i,3.38,k*3.07,1.38,1.67,.16);
    for(let a of both)box(p,shrine?gold:0x81daef,i+a*.296,3.39,k*3.18,.47,1.34,.1)
   }
   box(p,wood,0,2.41,k*3.57,8.73,.17,.18);
   for(let i=-4;i<=4;i++)box(p,wood,i,1.91,k*3.57,.11,1,.11);
   box(p,shrine?0x253452:id===4?snow:red,k*2.48,5.03,0,5.61,.39,8.37).rotation.z=-k*.362;
   box(p,shrine?gold:ink,k*4.96,4.14,0,.36,.32,8.55);
   box(p,wood,k*3.94,2.3,0,.27,4.61,6.39);
  }
  if(!shrine)box(p,wood,2.57,5.2,1,.89,2.63,.98)
 }
}
function yacht(p,tone){
 ball(p,snow,0,.29,0,1.4,.94,3.8,.15,12);
 box(p,ink,0,.66,0,2.65,.26,5.33);
 rod(p,ink,[0,.82,0],[0,10,0],.061);
 for(let k of both){
  const z=k*3.1,y=k>0?8.9:7.25;
  for(let i=0;i<4;i++){
   const f=i/4,t=f+.25;
   plane(p,i===2?tone:ivory,[0,1.36+f*y,0],[.33*sin(PI*f),1.36+f*y,z*(1-f)],[.33*sin(PI*t),1.36+t*y,z*(1-t)],[0,1.36+t*y,0])
  }
 }
}
function beacon(p){
 for(let j=0;j<5;j++)cyl(p,j%2?red:snow,0,1.6+3.2*j,0,3.68-.35*j,3.24,3.33-.35*j,18);
 cyl(p,ink,0,16,0,3,.55,3,18);cyl(p,gold,0,17.65,0,1.86,3,1.86,12,-1);
 for(let i=0;i<8;i++)box(p,ink,1.87*cos(i*PI/4),17.5,1.87*sin(i*PI/4),.17,3,.17);
 cyl(p,red,0,20,0,2.75,2.5,0,16)
}
function festival(g){
 for(let k of both){
  cyl(g,red,k*7.2,4,0,.42,8,.32);
  cyl(g,ink,k*7.2,.46,0,.62,.96);
  for(let j=0;j<3;j++){
   let x=k*(3+j*1.28);rod(g,ink,[x,6,0],[x,5.4,0],.03);
   ball(g,j%2?red:gold,x,5.37,0,.33,.47,.33,-1,10);
  }
 }
 box(g,red,0,6.14,0,17.4,.45,.6);box(g,red,0,7.34,0,19.4,.86,.88);
 box(g,ink,0,7.92,0,19.7,.39,1.2);box(g,gold,0,6.81,0,1,.96,1.11);
}
function bridge(root,start,end,id){
 const c=id===1?0x703239:0xde3835;
 for(let k of both){
  let last;
  for(let i=0;i<=24;i++){
   const f=i/24,s=start+(end-start)*f,arch=2+10*(2*f-1)**2;
   let p=frame(s).at(k*7.92,arch).toArray();
   if(i%12===0||i===24){
    const tower=along(root,s,k*7.92);
    box(tower,c,0,-6,0,1.08,i===12?18:39,1.35);
    if(i!==12){
     box(tower,c,-k*7.92,10.32,0,16,.78,1.1);
     box(tower,ivory,0,12.54,0,1.13,.69,1.39);
     ball(tower,gold,0,13.71,0,.42,.42,.42,-1,9)
    }
   }
   if(last)rod(root,c,last,p,.17);
   rod(root,ink,p,frame(s).at(k*7.92,.29).toArray(),.062);
   last=p
  }
 }
}
export function landscape(root,id){
 let seed=7228+id*921;
 const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const accent=tours[id].accent,land=ground[id],sea=lagoon[id];
 const N=Math.round(length/1.52),size=length/N;
 const bridgeStart=[.68,.32,.78,.59,.27][id]*length,bridgeEnd=bridgeStart+71;
 const lake=u=>id===0?(u<.19||u>.88):id===2?(u<.21||u>.74):id===4&&u>.66;
 let road;
 function edge(s,k){
  const f=frame(s),u=s/length,wet=fordDistance(s)<13;
  const span=s>bridgeStart&&s<bridgeEnd;
  let shore=k===-1&&lake(u);
  let far=shore||span||wet?-2.1:1.4+1.6*sin(s*.099);
  return [f.at(k*8.3,-.06),f.at(k*10.6,span?-2:-.24),f.at(k*16,far).setY(span||wet||shore?-3:f.pos.y+far),f.at(k*25,-.5).setY(span||wet||shore?-3:f.pos.y-.8),f.at(k*27).setY(-7)]
 }
 for(let i=0;i<N;i++){
  if(i%18===0)road=group(root);
  let s=i*size,a=frame(s),b=frame(s+size),wet=fordDistance(s+size*.5)<12;
  function band(x,y,h,d,c,mat=-1){
   plane(road,c,a.at(x,h).toArray(),a.at(y,d).toArray(),b.at(y,d).toArray(),b.at(x,h).toArray(),mat)
  }
  band(-6.3,6.3,0,0,id===4?0x687797:id===1?0x66505a:0x525972,-1.25);
  if(wet){
   for(let j=-4;j<4;j++){
    let x=j*2,z=x+2;
    band(x,z,.03+depthAt(s,x)*.14,.03+depthAt(s,z)*.14,depthAt(s,x)>.56?0x208ab6:0x51d2df,-1.42)
   }
   for(let j=0;j<6;j++){const x=16*r()-8;box(road,snow,...a.at(x,.06+depthAt(s,x)*.14).toArray(),.34+r(),.019,.066,0,-1).rotation.y=a.yaw}
  }else if(i%6===0)band(-.069,.069,.021,.021,0xc6d4dd);
  for(const k of both){
   const row=edge(s,k),next=edge(s+size,k);
   for(let j=0;j<4;j++)plane(road,j===3?rock[id]:land,row[j].toArray(),row[j+1].toArray(),next[j+1].toArray(),next[j].toArray(),-1.25);
   band(k*5.91,k*6.09,.022,.022,ivory);
   band(k*6.22,k*6.89,.018,.106,i%4<2?ivory:accent);
   band(k*6.89,k*8.44,.106,0,id===4?snow:0xae8967);
   band(k*8.24,k*8.24,-.16,.252,ink);
   if(!wet){
    band(k*8.24,k*8.24,.245,.61,i%10<5?accent:ivory);
    band(k*8.24,k*8.51,.61,.62,0xe8f5fa);
    if(i%3===0)band(k*8.23,k*8.23,.317,.534,ink)
   }
  }
  if(i%18===17||i===N-1)batch(road).range=207;
 }
 gantry(root);
 const span=group(root);bridge(span,bridgeStart,bridgeEnd,id);batch(span);
 const water=group(root);
 for(let x=-360;x<=580;x+=36)for(let z=-390;z<=390;z+=36)
  plane(water,sea,[x,-1.76,z],[x+36,-1.76,z],[x+36,-1.76,z+36],[x,-1.76,z+36],-1.42);
 batch(water);
 // Mountain silhouettes beyond the water. Keep the nearest peaks off the racing line.
 for(let i=0;i<65;i++){
  const a=i*2.39996,x=115+(187+92*r())*cos(a),z=-30+(162+91*r())*sin(a);
  const distance=Math.sqrt(d2(x,z));if(distance<28)continue;
  const g=group(root,x,-6,z);
  cliff(g,id,22+r()*(id===2?34:91),Math.min(distance-8,31+r()*38),r);batch(g);
 }
 for(let i=0;i<24;i++){
  const g=group(root,110+180*cos(i*2.4),37+39*r(),-24+172*sin(i*2.4));
  for(let j=0;j<6;j++)ball(g,id===3?0xffdfdb:0xfffdf3,j*6,3*r(),6*r(),7+4*r(),2+5*r(),6,-1,8);
  batch(g)
 }
 for(let s=0;s<length;s+=5+r()*3.7){
  const u=s/length,ford=fordDistance(s)<16;
  if(s>bridgeStart-2&&s<bridgeEnd+2)continue;
  for(const k of both){
   let g=group(root),f=frame(s);
   if(!ford&&!(k===-1&&lake(u))){
    const x=12.5+r()*2.5,p=f.at(k*x);if(d2(p.x,p.z)<108)continue;
    const obj=group(g,p.x,Math.max(-1.85,Math.min(f.pos.y,p.y)-1.1),p.z);
    obj.rotation.y=f.yaw+r();
    const mountain=(id===0&&u>.24&&u<.66||id===1||id===4&&u<.59||id===2&&u>.265&&u<.48);
    if(mountain&&r()<.51){
     obj.position.y-=6;
     cliff(obj,id,11+16*r(),4.9+r()*2,r);
    }else{
     if(id!==1&&r()<.15){
      obj.rotation.y=f.yaw-k*PI/2;
      chalet(obj,id)
     }else tree(obj,id,id===1?3+r()*4:6+r()*8,r);
     const a=group(g,...f.at(k*9.8,-.42).toArray());
     for(let j=0;j<3;j++)ball(a,id===4?snow:id===1?0xf89850:id===3?0xf690b1:j%2?0x458c29:0x74b72a,r()-.5,r()*.54,r()*2,.53+r(),r()+.33,.88,.01,6)
    }
   }else if(ford){
    const p=along(g,s,k*9.4);
    box(p,red,0,1,0,.14,2,.14);box(p,snow,0,1.72,0,.16,.29,.16);
    ball(p,0xffd13a,0,2.1,0,.24,.24,.24,-1,8)
   }else if(r()<.53){
    const p=along(g,s,k*9.82,-.14);
    for(let j=-2;j<3;j++)cyl(p,0x356345,j*.36,.28,0,.07,.68+r(),0,5)
   }
   if(g.children.length)batch(g).range=128;
  }
 }
 // Individual set pieces along the route.
 if(id===0||id===2||id===4){
  for(let j=0;j<9;j++){
   const g=group(root,-31-r()*44,-1.76,j*17-76);
   if(id===4)cliff(g,4,5+r()*12,6,r);
   else if(j===2){cyl(g,rock[id],0,0,0,9,3,6,10);beacon(g)}
   else{g.rotation.y=r()*4;yacht(g,[accent,red,gold][j%3])}
   batch(g)
  }
  if(id===0||id===2)for(let s of [31,52]){
   const g=along(root,s,-17);
   for(let j=-9;j<10;j++)box(g,j%2?0xab7048:0xb77852,j*.9,-.62,0,.87,.26,3.5);
   for(let j=-2;j<=2;j++)for(let k of both)cyl(g,wood,j*4,-1.42,k*1.63,.18,3.24);
   batch(g)
  }
 }
 if(id===3)for(const s of [44,59,74,215,227,505,735,751,767,920])batchGate(s);
 function batchGate(s){const g=along(root,s);festival(g);batch(g)}
 if(id===1||id===4)for(let s of (id===1?[65,214,442,791]:[128,392,523,546])){
  const g=along(root,s),c=id===1?0xc4532d:0x9ce9ff;
  for(let k of both){
   cliff(group(g,k*12,-6,0),id,19,5.7,r);
   rod(g,c,[k*10,3,0],[k*6.52,10,0],2.35,.02,7);
  }
  for(let i=-3;i<=3;i++)ball(g,i%2?c:rock[id],i*2.54,11-i*i*.167,0,3.28,2.8+r(),4.46,0,7);
  batch(g)
 }
 // Sail past the pit wall before the first climb.
 const boats=[];
 if(id===0||id===2){
  for(let j=0;j<3;j++){
   const boat=group(root,-17-13*j,-1.74,-54-17*j);
   yacht(boat,[red,gold,accent][j]);boats.push(batch(boat))
  }
 }
 const flakes=[];
 if(id===3||id===4){
  for(let i=0;i<5;i++){
   const layer=group(root);
   for(let n=0;n<35;n++){
    const flake=ball(layer,id===3?(n%2?0xffc1dd:0xff8aae):0xf2fcff,r()*38-19,r()*10,r()*40-20,
     id===3?.102:.048,.028,.04,-1,5);
    flake.rotation.z=n*1.6
   }
   flakes.push(batch(layer))
  }
 }
 // Ribbon banners and tethered windsocks along the straight.
 for(const s of [19,27,35,length-12,length-25,length-38]){
  for(let k of both){
   if(id===0&&k===-1&&s<40)continue;
   const g=along(root,s,k*9.4);
   rod(g,ink,[0,-1,0],[0,4.8,0],.06);
   box(g,ivory,k*.54,4.68,0,1.29,.075,.075);
   for(let i=0;i<7;i++){
    const z=.082*sin(i*.9),c=i===1||i===5?ivory:i===4?ink:accent;
    box(g,c,k*.64,4.36-i*.421,z,1.09,.441,.055)
   }
   batch(g)
  }
 }
 const moving=[];
 for(let i=0;i<5;i++){
  const p=group(root,100+99*cos(i*2.4),34+i*5,-31+73*sin(i*2.4));
  if(id===4){
   for(let k of both)rod(p,snow,[0,0,0],[k*2,1,0],.12)
  }else{
   ball(p,[red,gold,accent,0xff7293,0x3a72ff][i],0,0,0,5,6.3,5,.09,14);
   ball(p,ivory,0,0,0,5.08,1.64,5.08,.036,14);
   for(let k of both)rod(p,ink,[k*2,-5,0],[k*.84,-8,0],.082);
   box(p,wood,0,-8.31,0,2.35,1.54,2.26)
  }
  moving.push(batch(p))
 }
 const spray=[];
 if(tours[id].ford)for(let k of both){
  const g=group(root);
  for(let i=0;i<32;i++)ball(g,i%3?snow:0x66e4ff,k*(1+r()*.6),.1+r()*.67,.32+r()*1.38,.043,.069,.13,-1,5);
  spray.push(batch(g))
 }
 return {update(t,q){
  boats.forEach((p,i)=>{p.position.y=-1.7+.134*sin(1.42*t+i);p.rotation.set(.021*sin(t+i),1.19+i*.77,.097*sin(i+t*.96))});
  if(flakes.length){
   const eye=frame(q.s+9).at(q.x);
   flakes.forEach((p,i)=>{
    const phase=t*.6+i*2;
    p.position.set(Math.round(eye.x/40)*40+sin(phase)*1.8,eye.y+4-((t*1.12+i*2)%10),Math.round(eye.z/40)*40+cos(phase)*2)
   })
  }
  moving.forEach((p,i)=>{p.position.y=34+i*5+sin(t*.57+i)*1.68;p.rotation.y=t*.15});
  spray.forEach((p,i)=>{
   p.visible=depthAt(q.s,q.x)>.03&&q.speed>1;
   if(p.visible){const f=frame(q.s);p.position.copy(f.at(q.x,.03));p.rotation.y=f.yaw;p.scale.y=.5+depthAt(q.s,q.x)*(.88+sin(t*21+i)*.51)}
  })
 }}
}
