// Both routes run towards -Z. Extend the ground towards world east/west
// beyond the shoulder, so cliffs and the sea cannot fold over the highway
// when the camera swings through short S bends.
import {group,box,ball,rod,cyl,faces,batch,TAU,clamp} from './render.js';
import {seeded,stamp} from './ribbons.js';
const {sin,cos,abs}=Math,both=[-1,1],library=new Map();
const grass=0x89a540,flax=0xc2a951,ice=0xd8ecf4;
const colours={
 snow:[0x5b7086,0x455e71,0x798290,0x576b79,0x384f63],
 range:[0x547265,0x385965,0x597169,0x3c6058,0x47665e],
 hill:[0x96a044,0xa5aa4e,0x95a343,0xa4a952,0x7f993d],
 gold:[0xc69d4d,0xe0b958,0xd2a852,0xc4a357,0xd3b964],
 rock:[0x766455,0x928275,0x796a5e,0x655d52,0x887667]
};
// Broken ridges with different snowlines on sunlit and shaded faces.
function ridge(g,name,r){
 const n=14,base=colours[name],tint=name==='snow',rock=name==='rock';
 const ox=r()*.43-.2,oz=r()*.45-.25;
 function layer(h){
  return Array.from({length:n},(_,i)=>{
   const u=i*TAU/n,w=(.77+.26*r())*(1-h)**(rock?.39:.79);
   return [w*cos(u)+ox*h,(h-.18)+(r()-.5)*(h===0?.27:.235),w*sin(u)+oz*h]
  })
 }
 let low=layer(0);
 for(let j=0;j<3;j++){
  const high=j===2?Array(n).fill([ox,.82,oz]):layer(j?.79:.47);
  for(let i=0;i<n;i++){
   const k=(i+1)%n,a=low[i],b=low[k],c=high[k],d=high[i];
   const colour=()=>tint&&(j===2||j===1&&r()<.19)?[ice,0xaecada,0xf7fbff][(3*r())|0]:base[(r()*5)|0];
   faces(g,colour(),[a,d,b],[0,1,2]);
   if(j!==2)faces(g,colour(),[b,d,c],[0,1,2])
  }
  low=high
 }
}
export function model(name,index=0){
 const key=name+index;
 if(library.has(key))return library.get(key);
 const g=group(),r=seeded(index*8181+7236);
 if(colours[name])ridge(g,name,r);
 else if(name==='palm'){
  const h=9+r()*4;
  rod(g,0x9d6536,[0,-1,0],[.8,h,0],.28,.04,7);
  for(let i=0;i<13;i++){
   const t=i*2.4,h1=h+1+r()*1.6,w=2+r(),pt=(a,y,b=0)=>[.8+a*cos(t)-b*sin(t),y,a*sin(t)+b*cos(t)];
   const v=[pt(0,h),pt(w,h1,.59),pt(w*1.73,h1-1.2-r()*2),pt(w,h1,-.59),pt(w,h1+.3)];
   faces(g,[0x53872c,0x437830,0x91b235][i%3],v,[0,1,4,4,1,2,0,4,3,3,4,2],.04)
  }
  for(let j=0;j<3;j++)ball(g,0x875422,.45+j*.41,h-.37,.27,.32,.49,.31,.1,6)
 }else if(name==='tree'||name==='cypress'){
  const c=name==='cypress',base=c?0x455e36:0x2f683c;
  rod(g,0x564033,[0,-1,0],[c?-1:0,4,0],.48,.02,6);
  for(let j=0;j<5;j++){
   const x=3.1*cos(j*2.4),z=2.35*sin(j*2.4),h=4.8+r()*(c?1.7:3.7);
   rod(g,0x523d2b,[c?-.8:0,2.7,0],[x,h,z],.21,.02,6);
   ball(g,[base,c?0x61772f:0x507f37,0x326336][j%3],x,h,z,2.76,c?.9:2.59,2.3,.05,7)
  }
 }else if(name==='redwood'||name==='pine'){
  const tall=name==='redwood',y=tall?6:1;
  cyl(g,tall?0x8c4625:0x443932,0,y/2+1,0,tall?.83:.33,y+5,.25,7);
  for(let j=0;j<4;j++)cyl(g,[0x1c5034,0x22593e,0x24704b,0x40874b][j],0,y+2+j*2,0,3.2-j*.45,6,.02,8)
 }else if(name==='tuft'){
  for(let j=0;j<14;j++){
   const x=cos(j*2.4),z=sin(j*2.4),h=r()*.8+.49;
   faces(g,[0xaca332,0x858334,0xe4c162,0x737728][j%4],[[x*.23,-.28,z*.23],[x,h,z],[x*.22+.31,-.22,z*.22]],[0,1,2])
  }
 }else if(name==='sheep'){
  ball(g,0xfff1ca,0,.69,0,.85,.53,.55,.04,8);
  ball(g,0x372b25,.77,.78,0,.31,.32,.31,.04,7);
  for(const k of both){
   box(g,0x45322d,.7,1,k*.33,.18,.12,.26);
   for(const t of both)box(g,0x40342a,t*.47,.24,k*.31,.132,.64,.131)
  }
 }else if(name==='sail'){
  box(g,0xe9eee1,0,.5,0,2,1,6);box(g,0x133751,0,1,0,2.1,.26,6.1);
  box(g,0x3d4854,0,5,0,.14,9,.14);
  faces(g,index?0xff893f:0xfffcdb,[[0,9.5,0],[0,1.6,0],[0,1.6,3]],[0,1,2]);
  faces(g,0xfffff3,[[0,7.6,-.24],[0,1.6,-.24],[0,1.6,-2.8]],[0,1,2])
 }else{
  // Painted shops, bungalows and timber lakeside lodges.
  const nz=name==='lodge',farm=name==='shed',h=farm?4:3.8+3*(index%3),w=11,d=10;
  const wall=farm?0x983c29:[0xffe2ae,0x8bb4b4,0xffdca3,0xf9f6db,0xc88067][index%5];
  const roof=farm?0xf5ddd2:nz?0x394a54:0xbc5134;
  box(g,wall,0,h/2-1.6,0,w,h+3.2,d);
  for(const k of both){
   box(g,roof,k*2.92,h+1.01,0,6.57,.35,d+1).rotation.z=-k*.39;
   for(let j=0;j<3;j++)for(let row=0;row<h/3-.48;row++)
    box(g,0x345463,k*5.54,1.76+row*3,j*3.1-3.1,.13,1.75,1.95,0,.92);
   box(g,0x2f4a5a,2.7*k,1.8,5.02,1.98,1.64,.18);
   box(g,roof,k*5.87,2.94,0,1.62,.22,10.2).rotation.z=-k*.19;
   faces(g,wall,[[-5.5,h,5*k],[0,h+2.32,5*k],[5.5,h,5*k]],[0,1,2]);
  }
  box(g,0x6b3830,0,1.41,5.12,1.91,2.82,.24)
 }
 library.set(key,batch(g));return g
}
export function prop(g,name,index,p,scale,yaw=0,height=scale,depth=scale,range=280){
 const q=stamp(g,model(name,index),p,yaw,scale,range);q.scale.set(scale,height,depth);return q
}
// Horizontal distance to the land/water boundary. The two drives have
// equally spaced stops, so the neighbouring section can be sampled even
// across a 120 m cartridge seam.
function shoreWidth(ca,right,s){
 const gap=ca?450:460,j=clamp(Math.round((s-14)/gap),0,16);
 const dist=s-14-j*gap,d=abs(dist);
 if(ca){
  if(s<116||j===5&&d<85)return 0;
  if(!right||j===12||j===6&&d<137)return 26;
  return [2,8,9,10,11,13,14,15,16].includes(j)?25:13
 }
 if(j===15&&d<48||j===4&&abs(dist-44)<18)return 0;
 if(right)return s<988?13:26;
 return j===8||s>2570&&s<3500||j===9&&d<127||j===11&&d<188||s>7110?13:26
}
export function pacificSide({g,id,s,stop,a,b,m,band,k,i,street,r,clear}){
 const ca=id===39,j=Math.round(stop.u*16),dist=s-stop.s,d=abs(dist),right=k===1;
 const town=stop.biome==='city'||ca&&(j===15||j===14||j===4)||!ca&&j===2;
 const valley=!ca&&j===8;
 const farm=stop.biome==='farm',gold=ca&&j>=8||!ca&&farm;
 const lip=shoreWidth(ca,right,s),br=lip===0,sea=lip<26,sand=lip===25;
 const tunnel=!ca&&j===13&&d<77;
 const crag=ca?j>3&&j<8:j===1||j>=12;
 const reserved=d<96||abs(dist-202)<14||!ca&&j===13&&d<125;
 const where=(f,x,y)=>{const p=f.pos.clone();p.x+=k*x;p.y=y;return p};
 const stripe=(x,y,u,v,col,spec=-.95)=>m.face(where(a,x,a.pos.y+y),where(a,u,a.pos.y+v),where(b,u,b.pos.y+v),where(b,x,b.pos.y+y),col,spec);
 const edge=town&&!sea?0xbab09a:sand?0xeac58b:gold?flax:crag?0x7a8547:grass;
 // Ground under the road edges, with water held level as the road climbs.
 const level=ca?-16.8:j<3?-3.18:j===16?-7.9:j===6||j===7?-2.4:j===9?16.35:j===11?26.6:j===4?.5:-4.4;
 // Close each end of an inlet. The neighbouring shoreline profile can
 // change width, especially where a lake comes right up to the deck.
 function cap(f,adjacent){
  if(adjacent>=lip)return;
  const pt=(x,y)=>where(f,x,f.pos.y+y);
  const line=sea?[[8.3,0],[lip,-.18]]:[[8.3,0],[26,-.18],[58,-.8],[235,-12]];
  for(let i=1;i<line.length;i++){
   const [x,h]=line[i-1],[u,v]=line[i];
   m.face(pt(x,h),pt(u,v),pt(u,-42),pt(x,-42),sea?0x856c59:0x697758)
  }
 }
 if(!br){cap(a,shoreWidth(ca,right,s-4));cap(b,shoreWidth(ca,right,s+4))}
 if(br){
  band(k*7.99,k*8.67,-.05,-.05,0x4f5660);
  band(k*8.67,k*8.67,-.05,-1.06,0x363a49);
 }else{
  const gravel=town&&!sea?-.88:-.95;
  m.face(a.at(8.27*k,-.026),where(a,lip,a.pos.y-.18),where(b,lip,b.pos.y-.18),b.at(8.27*k,-.026),edge,gravel);
  if(!sea){
   stripe(26,-.18,58,-.8,edge);
   stripe(58,-.8,235,-12,gold?0xb4a354:0x5b8548)
  }
 }
 if(sea){
  const x=br?0:lip+4,y=br?0:lip+10;
  if(!br)m.face(where(a,lip,a.pos.y-.18),where(a,x,valley?a.pos.y-1.42:level-.06),where(b,x,valley?b.pos.y-1.42:level-.06),where(b,lip,b.pos.y-.18),sand?0xe5bc79:crag?0x655c50:0x917452);
  const ripple=(u,v,h,col)=>m.face(where(a,u,h),where(a,v,h),where(b,v,h),where(b,u,h),col,-1.42);
  if(valley){
   // Eglinton River. A shingle bed, a narrow glacial channel and a
   // grassy bank on the far side, beneath the U-shaped valley walls.
   const at=(f,u,h)=>where(f,u,f.pos.y+h);
   const edge=(f,t)=>at(f,39+7*sin(t*.044),-1.42);
   m.face(at(a,x,-1.42),edge(a,s-2),edge(b,s+2),at(b,x,-1.42),0x288e9f,-1.42);
   m.face(edge(a,s-2),at(a,53,-1.02),at(b,53,-1.02),edge(b,s+2),0xaaa495,-.95);
   stripe(53,-1.02,68,.14,0xb8a250);
   stripe(68,.14,174,-9,0x939d43)
  }else ripple(x,395,level,ca?0x16779a:0x107982);
  if(!br&&!valley){
   ripple(x,y+r()*6,level+.02,ca?0x25b5bb:0x199e9f);
   if(i%5!==0)ripple(x+.48,y-4+r(),level+.06,ca?0xd3f9e7:0x75cdaf)
  }
 }
 if((sea&&!sand||crag&&!town)&&!tunnel){
  const paint=br?ca&&j===0?0xb23216:0xbbb09a:0x9dabb0;
  band(k*8.36,k*8.36,.67,.94,paint);
  if(i%2===0)box(street,paint,...a.at(k*8.36,.47).toArray(),.15,1.16,.17)
 }else if(farm&&!valley){
  for(let y of [.5,1])band(k*10,k*10,y,y+.1,0x79542e);
  if(i%2===0)box(street,0x825e42,...a.at(k*10,.55).toArray(),.19,1.52,.19)
 }else if(!town&&!tunnel&&i%3===0){
  box(street,0xfffce0,...a.at(k*8.87,.48).toArray(),.13,1.32,.17);
  box(street,right?0xf87f28:0xe14434,...a.at(k*8.87,.95).toArray(),.14,.27,.19)
 }
 function put(name,x,h,w,H=w,D=w,yaw=r()*TAU,radius=w,range=310){
  const p=where(a,x,h);
  if(clear(p,radius+10))return prop(g,name,(r()*4)|0,p,w,yaw,H,D,range)
 }
 const ground=a.pos.y;
 if(!ca&&i%10===0&&!(j===16&&s>7340&&k<0)){
  const y=ground-15,tall=j>11?175:j>6?125:j<3?114:65;
  put('snow',135+r()*48,y,105,tall+r()*74,100,0,106,505);
  if(!sea||j===16)put('range',74+r()*46,y,60,tall*.63+r()*34,76,0,72,443)
 }
 if(ca&&i%8===0&&!sea&&!(j===9&&d<106||j===0&&s<216||j===5&&d<146)){
  const hill=crag?74:town?25:43;
  put(gold?'gold':'hill',78+r()*29,ground-5,64,hill+r()*27,69,0,66,425)
 }
 if(sea&&!br&&i%10===0&&d>74&&ca&&r()>.56)put('sail',48+r()*55,level,.91,1,1,r(),6);
 if(!reserved&&!br){
  if(!sea&&town&&i%4===0){
   // Rotate timber lodges towards the road so the short gables show
   // and keep the row well behind the sightline of the signs.
   const angle=ca?k*.12:-k*(.24+r()*.8);
   put(ca?'shop':'lodge',19+r()*4,ground-.12,1,.83+r()*.31,1,angle,8.5)
  }
  if(!sea&&crag&&i%3===0)put('rock',25+r()*9,ground-3,12,15+r()*25,16,r(),14);
  if(!sea&&farm&&!valley&&i%8===0){
   if(!ca)for(let n=0;n<4;n++){
    const q=put('sheep',17+r()*9,ground,.97);
    if(q)q.position.z+=r()*5
   }
   if(r()<.21)put('shed',39,ground,1.58,1.58,1.58,r()*.34,13)
  }
  if(!sea&&i%3===0&&(!farm||r()<.22)&&(!town||ca)&&!tunnel){
   const name=town&&j>1&&ca&&j!==4?'palm':ca?j===6?'redwood':j===4?'cypress':'tree':crag||j>=9?'pine':'tree';
   const size=name==='redwood'?1.6:name==='palm'?.85:1;
   if(name==='palm'||!town)put(name,15+r()*(town?1:6),ground-.17,size*(.86+r()*.45),size*(.91+r()*.5),size,r()*TAU,name==='palm'?3:4.6)
  }
  if(!sea&&!town&&!farm&&i%2===0){
   if(!ca&&j>7&&j!==13||ca&&j===6){
    const name=ca?'redwood':j>=13?'pine':r()<.58?'pine':'tree';
    put(name,30+r()*21,ground-.44,1.6,1.4+r(),1.5,r()*TAU,7)
   }
  }
  if(sea&&crag&&i%5===0&&!sand)put('rock',29+r()*41,level-2,9,9+r()*13,10);
  if(sand&&town&&i%5===0)put('palm',17+r()*3,ground,1,1,1,r()*TAU,4);
 }
 if(!br&&!sea&&!town&&i%3===1&&d>17&&!tunnel&&j!==13){
  if(ca&&j!==6&&j!==12||!ca&&(j===8||j===9||j===11)){
   const dense=ca?2:4;
   for(let n=0;n<dense;n++){
    const x=10.5+r()*5,sz=.42+r()*.85,p=a.at(k*x,-.15);
    p.z+=r()*3;
    if(clear(p,8.7))stamp(g,model('tuft'),p,r()*TAU,sz,123)
   }
  }
 }
 if(!br&&!tunnel&&!town&&i%2===1&&(!sea||sand)&&!reserved){
  const size=.48+r()*.88;
  stamp(g,model('tuft'),a.at(k*(9.26+r()*1.4),-.11),r()*TAU,size,104)
 }
}
