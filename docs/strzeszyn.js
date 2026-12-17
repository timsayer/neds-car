// Short residential detour. Use a street grid for the paths and side roads,
// and model the staggered low-rise buildings as variations on paired homes.
// The sign is an optional local decoration supplied by the player. There
// is no address lookup, persistence, online packet or scoreboard field.
import {V,PI,group,box,ball,cyl,rod,batch,quad,shade} from './render.js';
import {frame,along} from './track.js';
import {stamp,seeded,ribbonBatch} from './ribbons.js';
import {sign} from './roadsigns.js';

const ink=0x21323b,steel=0x303c45,wood=0xc78447,azure=0x1263aa,ivory=0xfffde6;
const bark=0xece8d6,hedge=0x547d35,sides=[-1,1];
const cache=new Map();
function model(key,make){
 if(!cache.has(key)){const p=group(null);make(p);cache.set(key,batch(p))}
 return cache.get(key)
}
function flat(p,c,x,y,z,w,h){
 quad(p,c,[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z])
}
function pane(p,x,y,w,h,z,detail,reflect=0x506e81){
 flat(p,0x172930,x,y,z,w+.21,h+.21);
 flat(p,reflect,x,y,z+.03,w,h);
 if(!detail)return;
 const m=x-w/2+.31*w;
 flat(p,0x94afbd,x,y+h*.32,z+.05,w,h*.33);
 flat(p,steel,m,y,z+.07,.104,h);
 if(w>2.8)flat(p,steel,x+w*.22,y,z+.07,.11,h);
 box(p,ink,x,y-h*.5-.1,z+.12,w+.25,.12,.29)
}
function pair(p,k,near=true){
 const clr=[0x95472f,0xbb8151,0x9e5943,0xe6d5bf,0xa86142,0xc48240,0xf0ebd4,0xb7ac9c][k];
 const brick=[0x544646,0x414648,0x643d31,0xeee4cd,0x442e2e,0x604839,0xccd2c7,0x6e6571][k];
 const slats=k===1||k===5,gable=k>=6;
 const h=k===3||k===7?9.1:6.51;
 for(let j of sides){
  const body=group(p,3.56*j,0,j>0?-.87:0);
  box(body,brick,0,1.33,0,7.14,3.89,9.47);
  box(body,clr,0,(h+3.08)/2,.55,7.13,h-3.05,10.56);
  box(body,steel,0,h+.066,.56,7.23,.164,10.75);
  if(gable){
   for(let a of sides)box(body,0x695c58,a*1.83,h+.93,.56,4.28,.25,10.9).rotation.z=-a*.5;
   for(let a of sides)quad(body,clr,[-3.5,h,.52+5.27*a],[0,h+1.89,.52+5.27*a],[3.5,h,.52+5.27*a],[-3.5,h,.52+5.27*a])
  }
  if(near&&slats){
   for(let i=0;i<32;i++)flat(body,i%3===0?0x81502e:0x945d3b,i*.22-3.47,(3.16+h)/2,5.851,.047,h-3.15)
  }else if(near&&!gable){
   for(let i=0;i<14;i++){
    const y=3.18+i*.23;
    flat(body,0x955d48,0,y,5.845,7.1,.026);
    if(i%3===1)for(let a of [-2,0,2])flat(body,0x84523b,a+.25,y+.08,5.85,.04,.19)
   }
  }
  const entry=-j*2.36;
  // Recessed steel porch, oak door, full-height window and a shallow bay.
  box(body,ink,entry,1.39,5.23,2.02,2.96,1.25);
  flat(body,0xbd662a,entry,1.22,5.877,1.32,2.44);
  if(near){
   flat(body,0x6d331f,entry+j*.24,1.22,5.91,.06,2.43);
   flat(body,0xdfe0cd,entry+j*.48,1.31,5.94,.074,.8);
   box(body,0xb0aba0,entry,.095,6.08,2.01,.25,.62);
   box(body,0x304333,j*2.65,.33,5.4,.82,.69,.88);
   ball(body,hedge,j*2.65,1.04,5.4,.56,.63,.55,0,6)
  }
  pane(body,j*.88,1.45,3.69,2.39,4.785,near,0x426174);
  for(let l=0;l<(h>7?2:1);l++){
   pane(body,j*.81,4.78+2.77*l,k%2?3.75:3.32,2.04,5.93,near);
   pane(body,entry,4.78+2.77*l,.86,2.03,5.93,near,0x294152)
  }
  const side=group(body,3.582*j,0,.22);side.rotation.y=j*PI/2;
  const back=group(body,0,0,-4.78);back.rotation.y=PI;
  for(let l=0;l<Math.round(h/3);l++){
   for(let a of sides)pane(side,a*2.98,1.57+3*l,1.5,1.87,.01,near);
   pane(back,0,1.53+3*l,4.56,2.08,.04,false)
  }
  if(k%2===0)box(body,0x48545a,1.92*j,h+.58,-1.73,.66,1.32,.86)
 }
 box(p,0xc8beb0,0,.041,7.24,14.38,.13,5.27,0,-.88);
 for(let j of sides){
  box(p,hedge,6.32*j,.55,7.36,1.21,1.35,4.86);
  box(p,0x4d742f,j*4.19,.34,9.18,4.32,.82,.86);
  if(near){
   for(let t=0;t<8;t++)box(p,t%3?0xf8e2ec:0xc1759c,(2.21+.53*t)*j,.86,9.22,.39,.32,.44);
   for(let i=0;i<11;i++)box(p,steel,(1.99+i*.45)*j,.67,9.83,.052,1.44,.057);
   for(let y of [.28,1.35])box(p,steel,4.29*j,y,9.84,4.62,.073,.075);
   box(p,ink,1.86*j,.78,9.88,.29,1.65,.28)
  }
 }
 if(near)shade(p,0,.14,2,8.3,7.2,.32)
}
function birch(p,k,far=false){
 const rnd=seeded(49+13*k),tone=[0x739634,0x5f8b36,0x96a83b,0x60883a];
 const x=k%2?.46:-.22;
 rod(p,bark,[0,0,0],[x,8,0],.167,0,6);
 if(!far)for(let i=0;i<13;i++){
  const h=.3+i*.48;
  cyl(p,0x57504a,x*h/8,h,0,.174,.086+rnd()*.156,.169,6)
 }
 for(let i=0;i<(far?3:7);i++){
  const a=2.38*i,dx=Math.sin(a)*1.51,dz=Math.cos(a)*1.16,y=5.7+i*(far?1.4:.56)+rnd();
  if(!far)rod(p,bark,[x,y-2.5,0],[dx,y,dz],.075,0,5);
  ball(p,tone[(i+k)%4],dx,y,dz,1.41,2.04+rnd()*.78,1.32,0,far?5:6)
 }
 if(!far)shade(p,0,.035,0,1.85,1.55,.28)
}
function car(p,c){
 box(p,c,0,.69,0,2.01,.84,4.35,.165);
 box(p,0x203449,0,1.28,-.1,1.82,.76,2.68,.18);
 box(p,c,0,1.71,-.14,1.73,.18,2.53,.068);
 for(const k of sides){
  box(p,c,k*.9,1.3,0,.095,.77,.17);
  box(p,0xe83930,k*.672,.91,2.18,.56,.23,.07);
  box(p,ivory,k*.672,.91,-2.18,.56,.23,.07);
  for(let j of sides){
   cyl(p,0x272632,k*1.03,.46,1.39*j,.4,.18,.4,9).rotation.z=PI/2;
   cyl(p,0xadadae,k*1.13,.46,1.39*j,.23,.09,.23,8).rotation.z=PI/2
  }
 }
 shade(p,0,.025,0,1.45,2.9,.48)
}
function camus(city,tree){
 const {root,project}=city;
 const park=project(52.45398,16.86746);
 const p=group(root,park.x,-.227,park.z);p.name='Park Alberta Camusa';
 const random=seeded(275);
 // A path through the trees and the long communal timber table.
 for(let i=0;i<3;i++){
  const a=group(p);a.rotation.y=[.61,-.73,1.38][i];
  box(a,0xd9ba86,0,.038+i*.008,0,i?2.83:4,.097,i?73:94,0,-.88)
 }
 const table=group(p,22,0,.1);table.rotation.y=.9;
 for(let j=-3;j<=3;j++)box(table,wood,0,.96,j*.234,12,.17,.213);
 for(const k of sides)for(let j=-2;j<=2;j++){
  box(table,0x865d35,j*2.63,.43,k*.53,.27,.98,.24);
  box(table,wood,2.7*j,.54,k*1.52,2.45,.21,.52)
 }
 for(let j=0;j<7;j++){
  const g=group(p,33,0,2);g.rotation.y=PI*2*j/7;
  box(g,0xc39258,0,.55,-5,1.32,.38,4.3);
  box(g,0x926d48,0,.31,-5,1.16,.64,2.82)
 }
 for(let j=0;j<80;j++){
  const dx=random()*85-43,dz=random()*91-45;
  if(Math.abs(dx*.71-dz*.7)<5||Math.abs(dx*.71+dz*.7)<5||Math.abs(dz)<6||dx>23&&Math.abs(dz)<16)continue;
  const pos=V(park.x+dx,-.26,park.z+dz);
  if(city.free(pos,3))tree(pos,.87+random()*.59,j>20)
 }
 // Frame the near edge of the park and its walking path.
 for(let j=-5;j<=5;j++){
  const pos=V(park.x+46+random()*5,-.26,park.z+j*8);
  if(city.free(pos,3.7)&&Math.abs(j)!==1)tree(pos,.86+random()*.35);
  if(Math.abs(j)>1)box(p,0x547e2c,49,.38,j*8,2,.96,7.97)
 }
 for(let i=0;i<4;i++){
  const seat=group(p,46,0,18+6.49*i);
  seat.rotation.y=1.57;
  for(const k of sides)box(seat,steel,k*1.29,.39,0,.14,.78,.81);
  box(seat,wood,0,.76,0,3.19,.17,.93);
  box(seat,wood,0,1.27,-.42,3.19,.72,.15)
 }
 batch(p);p.range=290
}
function nameplate(parent,title,width,h,y,colour=azure){
 const board=sign(parent,title,width,h,colour);
 board.position.set(0,y,0);
 for(let k of sides){
  const post=group(parent);
  box(post,steel,k*.36*width,(y-h*.5)*.5,-.146,.119,y-h*.5+.34,.13);
  batch(post);post.range=140
 }
 board.range=140
}
// Only the supplied link includes a greeting. Read the fragment on this
// device, never write it to the race settings, and drop it from the address bar.
export function localGreeting(value){
 const label=new URLSearchParams(value).get('sign')||'';
 return label.trim().replace(/[^a-zA-Z0-9 .’'&!-]/g,'').replace(/\s+/g,' ').slice(0,24)
}
let greeting='';
if(typeof window!=='undefined'){
 const hash=location.hash.slice(1);
 if(hash.startsWith('sign=')){
  greeting=localGreeting(hash);
  history.replaceState(history.state,'',location.pathname+location.search)
 }
}
export function suburb(city){
 const {data,root,project}=city;
 const at=n=>data.stops.find(a=>a.name===n).s;
 const first=at('Nowy Strzeszyn'),corner=at('Plac Bystrzyckiego'),exit=at('Podolany')-44;
 const start=at('Strzeszyn')+53;
 const rand=seeded(303),placed=[],fronts=[];
 function tree(pos,k,far=false){
  const n=Math.floor(rand()*3),g=stamp(root,model('b'+n+far,p=>birch(p,n,far)),pos,rand()*PI,k,far?237:160);
  g.name='Brzoza'
 }
 camus(city,tree);
 // Paths branch off the race road into the adjacent blocks, terminating
 // clear of the driveable lanes. The raised kerbs mark the race limit.
 const streets=[];
 const square=project(52.45610,16.86661),central=group(root,square.x,-.23,square.z);
 central.rotation.y=PI*.25;box(central,0xccbfa8,0,0,0,27,.166,27,0,-.88);
 for(let j=-1;j<=1;j++){
  box(central,steel,9.5,.49,4.4*j,.19,1.17,.19);
  box(central,ivory,9.5,.81,4.4*j,.21,.13,.21)
 }
 batch(central);central.range=280;
 function branch(a,b,width=6.9){
  const d=a.distanceTo(b),n=a.clone().lerp(b,.5),p=group(root,n.x,-.186,n.z);
  p.rotation.y=Math.atan2(b.z-a.z,a.x-b.x)+PI/2;
  box(p,0x595e63,0,.04,0,width,.07,d,0,-1.23);
  for(let side of sides){
   box(p,0xcec6b2,side*(width+.99)*.5,.076,0,1.5,.12,d,0,-.88);
   box(p,0xeeeecc,side*(width-.31)*.5,.088,0,.106,.031,d)
  }
  batch(p);p.range=228;
  streets.push({a,d,v:b.clone().sub(a).normalize(),width})
 }
 const nw=V(-.707,0,-.707),ne=V(.707,0,-.707);
 const offset=(p,v,d)=>p.clone().addScaledVector(v,d);
 const firstStreet=project(52.45488,16.86461),second=project(52.45555,16.86573);
 branch(firstStreet,offset(firstStreet,nw,109));
 branch(second,offset(second,nw,136));
 branch(square,offset(square,nw,130));
 branch(square,offset(square,ne,141));
 const rim=offset(firstStreet,nw,109);
 branch(offset(rim,ne,-87),offset(rim,ne,160));
 branch(project(52.45410,16.86336),offset(rim,ne,-87),8);
 branch(offset(square,nw,72),offset(offset(square,nw,72),ne,138));
 branch(project(52.45512,16.86822),offset(project(52.45512,16.86822),ne,118));
 function street(p,t){
  return streets.some(({a,v,d,width})=>{
   const pos=p.clone().sub(a),k=Math.max(0,Math.min(pos.dot(v),d));
   return pos.addScaledVector(v,-k).lengthSq()<(width/2+t)**2
  })
 }
 const park=project(52.45398,16.86746);
 const blocked=(p,r)=>street(p,r)||p.distanceTo(park)<r+49||placed.some(a=>p.distanceToSquared(a)<(r+a.r)**2);
 function home(pos,yaw,k,scale,detail){
  const dist=8.35*scale;
  if(!city.free(pos,dist)||blocked(pos,dist))return;
  const proto=near=>model('pair'+k+near,p=>pair(p,k,near));
  const o=stamp(root,proto(false),pos,yaw,scale,detail?245:295);o.name='Strzeszyn';o.facade=true;
  if(detail)fronts.push({o,near:proto(true).data,far:o.data});
  placed.push({x:pos.x,y:pos.y,z:pos.z,r:dist})
 }
 for(const side of sides){
  for(let i=0,s=start+6;s<exit;s+=17.7,i++){
   const f=frame(s),lane=side*22.45,estate=s>first-87&&s<corner+122;
   if(side>0&&s>corner+91&&s<exit-136)continue;
   const k=estate?(side<0?i%6:(i+2)%6):i%3+5;
   home(f.at(lane,-.25),f.yaw-side*PI/2,k,1,true)
  }
 }
 // A second row faces the cross streets and small birch courts.
 for(let i=0;i<9;i++){
  for(let j=-5;j<13;j++){
   const pos=offset(offset(firstStreet,ne,j*17.4),nw,16+i*16.75);
   if(city.geo(pos)[0]<52.451)continue;
   home(pos,.25*PI+(i%2?PI:0),j<=1?(i+j+10)%6:(i+j)%6,.9,false)
  }
 }
 for(const side of sides)for(let s=start;s<exit;s+=27.6){
  const f=frame(s),p=f.at(side*57,-.25);
  if(city.geo(p)[0]<52.451)continue;
  home(p,f.yaw-side*PI/2,6+Math.floor(rand()*2),1.07,false)
 }
 // North-east beyond the square the old railway tree belt closes
 // the line of sight down the street. Small villas face the footpath.
 for(let j=-8;j<=8;j++){
  const p=offset(offset(square,ne,153+13*rand()),nw,j*14);
  p.y=-.224;
  home(p,-.75*PI,6+(j&1),.88,false);
  for(let i=0;i<4;i++){
   const v=offset(offset(p,ne,21+rand()*22),nw,i*3.5);tree(v,1+rand()*.68,true)
  }
 }
 for(let i=0;i<55;i++){
  const p=offset(offset(square,nw,26+rand()*169),ne,24+rand()*76);
  p.y=-.22;
  if(!blocked(p,1.2))tree(p,.98+rand()*.59,true)
 }
 // The separated bicycle route stays on Literacka.
 const track=ribbonBatch(root,382);
 for(let s=start;s<first-96;s+=3.2){
  const band=track.between(frame(s),frame(s+3.2));
  band(10.35,12.75,.243,.243,0xa54439,-1);
  band(10.33,10.48,.25,.25,ivory);band(12.61,12.76,.25,.25,ivory);
  if(Math.round(s/3.2)%3===1)band(11.51,11.62,.252,.252,ivory)
 }
 track.finish();
 const greetingS=first+32;
 for(const j of [-1,1])for(const s of [greetingS-12,greetingS+9,corner-46,corner+32]){
  const p=frame(s).at(j*14.44,-.21);
  if(city.free(p,1)&&!street(p,1.1))tree(p,.83+rand()*.19)
 }
 for(const side of sides)for(let s=start,i=0;s<exit;i++,s+=10+rand()*6){
  const f=frame(s),t=f.at(side*14.66,-.215);
  if(street(t,2)||Math.abs(s-greetingS)<12||Math.abs(s-corner)<11)continue;
  if(i%4===0){
   const m=along(root,s,side*9.45,.23);
   cyl(m,steel,0,2.79,0,.084,5.58,.07,6);box(m,steel,0,5.61,0,.61,.18,1.31);
   box(m,ivory,0,5.49,0,.53,.1,1.21,0,-1);batch(m);m.range=147
  }else if(i%5===2&&s>first-70&&Math.abs(s-corner)>25&&Math.abs(s-first)>13){
   const n=i%3;
   stamp(root,model('car'+n,p=>car(p,[0x617793,0xdfe3e5,0x88373c][n])),f.at(side*11.89,.241),f.yaw+(side>0?0:PI),.9,155)
  }else if(city.free(t,1.47))tree(t,.73+rand()*.43)
 }
 for(let i=0;i<160;i++){
  const p=offset(offset(firstStreet,ne,rand()*310-112),nw,rand()*188);
  p.y=-.224;
  if(city.free(p,2)&&!blocked(p,.3))tree(p,.68+rand()*.71,true)
 }
 const plaza=along(root,corner-9,-10.97,.231);
 nameplate(plaza,'PL. BYSTRZYCKIEGO',4.87,.82,2.56);
 const birches=along(root,greetingS,-11.28,.231);birches.rotation.y-=.27;
 data.greeting=greeting;data.greetingS=greetingS;
 nameplate(birches,greeting||'NOWY STRZESZYN',5.48,1.37,2.14,greeting?0x0a5344:azure);
 const parkSign=along(root,at('Park Alberta Camusa')-49,11.13,.23);parkSign.rotation.y+=.21;
 nameplate(parkSign,'PARK ALBERTA CAMUSA',5.51,.96,1.88,0x175237);
 city.events.push((t,q)=>{
  if(q.s<start-200||q.s>exit+200)return;
  const v=frame(q.s).pos;
  for(let {o,near,far} of fronts)o.data=o.position.distanceToSquared(v)<134**2?near:far
 })
}
