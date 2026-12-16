// The Klondike, Dempster and the Mackenzie delta in deep winter.
import {group,box,rod,cyl,ball,ring,faces,quad,batch,PI,TAU,clamp} from './render.js';
import {frame,length,along} from './track.js';
import {seeded} from './ribbons.js';
import {sign} from './roadsigns.js';

const {sin,cos,abs}=Math;
const ice=0xbfe8fa,snow=0xf5fcff,steel=0x658098,spruce=0x21465a,ink=0x18233d,umber=0x5c3526,
 red=0xcf342a,rust=0xb46237,teal=0x0d8394,mustard=0xffa626,light=0xffe49a,cyan=0x69ffde;
const sides=[-1,1];
const bar=(g,c,a,b,r=.073)=>rod(g,c,a,b,r,.01,5);
const dot=(g,c,x,y,z,r)=>ball(g,c,x,y,z,r,r,r,-1,6);
const level=(root,s,x=0)=>{
 const g=along(root,s,x);
 g.rotation.x=g.rotation.z=0;
 return g
};
function print(g,name,x,y,z,w,h,bg=ink,fg=light){
 const board=sign(g,name,w,h,bg,fg);
 board.position.set(x,y,z);
 return board
}
function front(g,c,x,y,z,w,h,d=.1){
 return box(g,c,x,y,z,w,h,d,0,-1)
}
function windowpane(p,x,y,z,w,h){
 box(p,spruce,x,y,z,w+.28,h+.26,.14);
 front(p,light,x,y,z+.09,w,h);
 front(p,spruce,x,y,z+.16,.102,h+.08);
 front(p,spruce,x,y+h*.16,z+.16,w,.09);
 box(p,snow,x,y-h*.51,z+.09,w+.48,.14,.28)
}
function doors(p,x,z,c){
 box(p,snow,x,1.38,z,1.78,3.1,.19);
 box(p,c,x,1.37,z+.15,1.48,2.93,.13);
 front(p,light,x,2.04,z+.23,.95,1.01);
 dot(p,light,x+.53,1.22,z+.25,.089)
}
const lodges=new Map();
function building(c,facade){
 const house=group(null);
 box(house,ink,0,-1.15,0,10,2.75,7.9);
 box(house,c,0,2.19,0,10,4.12,7.92);
 for(const x of sides){
  const angle=-x*.45;
  box(house,spruce,x*2.74,5.39,0,6.23,.33,8.9).rotation.z=angle;
  box(house,snow,x*2.83,5.7,0,6.23,.46,9.2).rotation.z=angle;
  box(house,ice,x*4.89,2.12,4,.24,4.24,.28);
  windowpane(house,x*2.86,2.37,4,2.18,1.85);
  windowpaneUnderEaves(house,x)
 }
 quad(house,c,[-5,4,3.98],[0,6.7,3.98],[5,4,3.98],[0,4,3.98]);
 box(house,umber,2.8,6,1.5,.94,3.82,.83);
 box(house,snow,2.8,8,1.5,1.15,.28,1.16);
 doors(house,0,4,spruce);
 if(facade){
  box(house,c,0,5.97,4.28,10.2,3.76,.42);
  box(house,ink,0,7.77,4.28,10.63,.36,.86);
  box(house,snow,0,8.07,4.28,10.91,.28,1.04);
  box(house,red,0,4.1,5.08,10.19,.35,2.42);
  box(house,snow,0,4.4,5.08,10.31,.29,2.46);
  for(let i=-3;i<=3;i++)dot(house,i%2?cyan:light,i*1.49,3.89,6.24,.14);
  for(const k of sides)box(house,umber,k*4.65,1.76,6,.23,4.87,.26)
 }else{
  box(house,spruce,0,4.98,4.38,7.26,1.48,.31);
  box(house,snow,0,5.8,4.38,7.42,.16,.55)
 }
 return batch(house).data
}
// Cache the rigid facades, then add their individual lettering.
function lodge(p,name,c,facade=false){
 const key=facade?-c:c;
 if(!lodges.has(key))lodges.set(key,building(c,facade));
 const house=group(p);house.data=lodges.get(key);house.range=258;
 if(name)print(p,name,0,facade?6.14:4.98,4.63,facade?9.06:6.87,facade?2.02:1.29,facade?ink:spruce);
 return p
}
function windowpaneUnderEaves(p,x){
 for(let j=-1;j<=1;j++){
  const side=group(p,x*5,2.28,j*2.36);side.rotation.y=x*PI/2;
  windowpane(side,0,0,0,1.24,1.6)
 }
}
function street(root,s,names,colours,side,facade=false,offset=17.3){
 for(let i=0;i<names.length;i++){
  const p=level(root,s+15*i,side*offset);
  p.rotation.y-=side*(facade?1.26:1.05);
  lodge(p,names[i],colours[i%colours.length],facade)
 }
}
// Whitehorse's sternwheeler with a slatted red wheel, three deck levels,
// steam pipes and stays. Stern faces the approaching pack.
function klondike(p){
 const ship=group(p);
 box(ship,red,0,.17,0,10,2.89,32);
 box(ship,ink,0,1.54,0,10.3,.54,32.5);
 for(let i=0;i<3;i++){
  const w=10-i*1.46,d=30-i*3,y=i*2.89+1.91;
  box(ship,snow,0,y+1.46,0,w-1.02,2.91,d);
  box(ship,red,0,y,0,w+.44,.39,d+.6);
  box(ship,ice,0,y+.25,0,w+.44,.16,d+.6);
  for(const k of sides){
   for(let z=-d/2;z<=d/2;z+=2.49){
    box(ship,ink,k*(w*.5-.48),y+1.55,z+.24,.1,1.25,1.34);
    box(ship,light,k*(w*.5-.43),y+1.55,z+.24,.1,1.1,.96,0,-1);
    box(ship,red,k*w*.5,y+1.49,z,.12,2.88,.15)
   }
   for(const x of [-.3,0,.3])box(ship,spruce,w*x,y+1.58,k*(d/2),w*.22,1.3,.18);
   box(ship,snow,k*w*.5,y+1.03,0,.16,.14,d)
  }
 }
 box(ship,snow,0,10.88,0,7.51,.49,25.33);
 for(const k of sides){
  cyl(ship,ink,k*1.8,13,-5,.8,5.15,.88,10);
  cyl(ship,red,k*1.8,15.34,-5,1,.84,1,10);
  cyl(ship,snow,k*1.8,14.37,-5,.83,.73,.83,10);
  rod(ship,ink,[k*3,10,9],[k*1.8,15,-5],.057);
  rod(ship,ink,[k*3,10,-11],[k*1.8,15,-5],.057);
  box(ship,red,k*4.47,2.17,16,.55,.84,9);
 }
 const wheel=group(ship,0,2.26,19);
 for(const k of [-3.4,0,3.4]){
  const hoop=ring(wheel,red,k,0,0,2.56,.22,.03,18);
  hoop.rotation.y=PI/2;
  for(let j=0;j<8;j++)bar(wheel,red,[k,0,0],[k,2.63*sin(j*PI/4),2.63*cos(j*PI/4)],.16)
 }
 for(let i=0;i<12;i++){
  const t=i*TAU/12;
  box(wheel,red,0,2.71*cos(t),2.71*sin(t),7.94,.3,.77).rotation.x=t;
  box(wheel,snow,0,2.71*cos(t)+.18,2.71*sin(t),7.96,.13,.49).rotation.x=t
 }
 batch(ship).range=370;
 print(p,'KLONDIKE',0,9.13,12.25,6.64,1.45,red,snow);
 print(p,'SS KLONDIKE',-4.69,6.12,1,13,1.83,red,snow).rotation.y=-PI/2
}
// Caribou herds use a shared pair of legs pivoted at the hip, a nodding head
// and forked antlers. Bears have a lower neck and heavier forequarters.
function herdModels(bear){
 const body=group(null),head=group(null),legs=group(null);
 const fur=bear?0xfff9e2:0x996744,bib=bear?0xf0f7fc:0xead9b4;
 ball(body,fur,0,1.59,0,bear?.79:.55,bear?.86:.61,1.27,.025,9);
 ball(body,bib,0,1.45,.78,.5,.52,.58,.021,7);
 ball(body,bib,0,1.62,-1.17,.25,.28,.23,.02,6);
 ball(body,fur,0,1.97,.71,bear?.69:.43,.85,.51,.01,7).rotation.x=bear?.96:.4;
 for(const k of sides){
  const x=k*(bear?.41:.32);
  ball(legs,fur,x,-.36,0,bear?.31:.193,.64,bear?.45:.28,.02,7);
  cyl(legs,bear?bib:umber,x,-.98,0,bear?.24:.093,.8,bear?.31:.12,6);
  ball(legs,bear?bib:ink,x,-1.37,.08,bear?.29:.135,.16,bear?.41:.24,.02,6);
  ball(head,fur,k*.29,.31,-.09,.11,bear?.12:.23,.12,.04,6).rotation.z=-k*.73;
  dot(head,ink,k*.27,.04,.23,.065);
  if(!bear){
   const a=[k*.19,.29,0],b=[k*.62,.72,-.41],c=[k*.77,1.33,-.55];
   bar(head,umber,a,b,.083);bar(head,umber,b,c,.072);
   bar(head,umber,b,[k*.82,1.05,.14],.05);
   bar(head,umber,c,[k*.72,1.73,-.21],.052);
   bar(head,umber,c,[k*1.05,1.68,-.65],.045);
   bar(head,umber,[k*.36,.49,-.14],[k*.22,.84,.29],.048)
  }
 }
 ball(head,fur,0,0,0,.39,.37,.45,.02,8);
 ball(head,bib,0,-.095,.39,.272,.214,.36,.02,7);
 ball(head,ink,0,-.063,.68,.218,.137,.143,.02,7);
 return [body,head,legs].map(g=>batch(g).data)
}
function animal(p,models,k,phase,bear){
 const pieces=[0,1,2,2].map(i=>{
  const mesh=group(p);mesh.data=models[i];mesh.range=132;return mesh
 });
 const [body,head,f,b]=pieces;
 head.position.set(0,bear?2.05:2.57,bear?1.41:1.18);
 f.position.set(0,1.47,.76);b.position.set(0,1.47,-.77);
 p.rotation.y-=k*1.25;
 p.scale.setScalar((bear?1.33:1.16)*(.84+.14*cos(phase)));
 return time=>{
  const t=time*(bear?1.6:2.98)+phase;
  head.rotation.x=.26+.49*sin(t*.65);
  head.rotation.y=.23*cos(t*.77);
  f.rotation.x=.145*sin(t);b.rotation.x=-f.rotation.x;
  body.position.y=.035*cos(t*2)
 }
}
function aircraft(){
 const body=group(null),prop=group(null);
 const shell=group(body);shell.rotation.x=PI/2;
 cyl(shell,mustard,0,-1.4,0,.47,7.08,1.05,10);
 cyl(shell,red,0,2.85,0,1.06,1.43,1.03,10);
 cyl(shell,ink,0,3.76,0,1.04,.44,1.01,10);
 box(body,mustard,0,1.22,.29,13.7,.38,2.49);
 box(body,ink,0,.55,1.41,1.85,.96,1.53);
 box(body,mustard,0,1,-4.12,5.41,.26,1.31);
 box(body,red,0,1.25,-4.23,.27,2.39,1.17).rotation.x=-.35;
 for(const k of sides){
  box(body,red,k*5.54,1.24,.26,1.12,.39,2.55);
  dot(body,k===1?red:cyan,k*6.85,1.25,.26,.22);
  bar(body,ink,[k*.58,-.48,.7],[k*5.5,1.16,.45],.083);
  for(const z of [-.92,1.37])bar(body,ink,[k*.53,-.45,z],[k*1.46,-1.96,z],.1);
  box(body,ice,k*1.46,-1.96,0,.76,.46,5.96);
  box(body,red,k*1.46,-1.87,3.22,.74,.4,.88).rotation.x=-.28;
  box(prop,ink,k*.79,0,0,1.64,.25,.14);
  box(prop,light,k*1.61,0,0,.33,.25,.145)
 }
 dot(prop,red,0,0,0,.35);
 return [batch(body).data,batch(prop).data]
}
function flyby(p,s,q,t,phase){
 const u=clamp((q.s-s+310)/430);
 const a=u*PI;
 p.position.set((u-.48)*252,18+14*cos(a*2)+sin(t),61-91*sin(a));
 p.rotation.set(.084*sin(t*.45),PI/2+.64*cos(a),.53*cos(a+phase),'YXZ');
 p.children[1].rotation.z=t*44
}
// A-frame camps and warm spill from the cabin doors.
function camp(g,c){
 for(const k of sides){
  const z=4*k;
  quad(g,c,[-4,0,z],[4,0,z],[0,5,z],[0,5,z]);
  quad(g,ink,[-1.5,0,z+k*.02],[1.5,0,z+k*.02],[0,3.94,z+k*.02],[0,3.94,z+k*.02]);
  quad(g,light,[-1.1,0,z+k*.05],[1.1,0,z+k*.05],[0,3.2,z+k*.05],[0,3.2,z+k*.05]);
  quad(g,k>0?c:0xb5372d,[4*k,0,-4],[4*k,0,4],[0,5,4],[0,5,-4]);
  rod(g,ice,[0,5,z],[k*5.3,0,z+k*1.5],.059);
  rod(g,snow,[0,5,z],[-k*5.3,0,z+k*1.5],.05);
  box(g,ice,k*4,.07,0,.73,.39,8.9)
 }
 box(g,snow,0,4.99,0,.69,.33,9);
 box(g,red,3,.51,5,2,1.03,1.52);box(g,snow,3,1.05,5,2.2,.21,1.56);
 batch(g).range=190
}
function tractor(g,c){
 const truck=group(g);
 box(truck,ink,0,1.12,0,3.21,1.33,7.28);
 box(truck,c,0,2.34,1.24,3.3,2.91,3.57);
 box(truck,spruce,0,2.91,1.24,3.41,1.23,3.61);
 box(truck,c,0,2.95,3.06,.12,1.3,.1);
 box(truck,snow,0,3.94,1.24,3.63,.34,3.69);
 box(truck,red,0,4.34,1.24,2.26,.34,.89);
 box(truck,c,0,1.46,-1.84,3.14,1.46,3.33);
 for(const k of sides){
  front(truck,light,k*1.23,1.79,3.02,.66,.45);
  dot(truck,light,k*.84,4.45,1.29,.26);
  for(let z of [-2.25,1.33]){
   cyl(truck,ink,k*1.51,.85,z,.89,.91,.89,10).rotation.z=PI/2;
   cyl(truck,steel,k*1.98,.85,z,.45,.24,.45,8).rotation.z=PI/2
  }
  box(truck,red,k*1.36,.85,4.3,2.78,1.33,.32).rotation.y=-k*.25;
  box(truck,mustard,k*1.36,1.45,4.3,2.8,.24,.41).rotation.y=-k*.25
 }
 batch(g).range=205
}
function truss(root,s){
 for(let i=0;i<9;i++){
  const a=s+i*8+9,b=a+8;
  const g=group(root),fa=frame(a),fb=frame(b);
  for(const k of sides){
   const x=k*9.3;
   const a0=fa.at(x,-1).toArray(),a1=fa.at(x,10.38).toArray(),b0=fb.at(x,-1).toArray(),b1=fb.at(x,10.38).toArray();
   bar(g,ink,a0,a1,.31);bar(g,red,a1,b1,.3);
   bar(g,red,a0,b0,.46);bar(g,i%2?red:ink,i%2?b0:a0,i%2?a1:b1,.26);
   bar(g,steel,a1,fb.at(-x,10.38).toArray(),.15);
   dot(g,light,...fa.at(x,9.76).toArray(),.29)
  }
  bar(g,red,fa.at(-9.3,10.38).toArray(),fa.at(9.3,10.38).toArray(),.29);
  batch(g).range=309
 }
}

function circle(p){
 const g=group(p);
 for(const k of sides){
  const pillar=group(g,k*10.74);
  cyl(pillar,ink,0,4,0,1.83,11,1.13,9);
  for(let j=0;j<8;j++)cyl(pillar,j%2?teal:cyan,0,1.89+j,0,1.71-j*.062,.33,1.7-j*.062,10,-1);
  for(let i=0;i<8;i++)dot(g,light,k*(i+2.55),9.74,.11,.185)
 }
 box(g,spruce,0,11,0,24,3.8,1.65);
 box(g,snow,0,13.03,0,24.6,.55,1.99);
 box(g,cyan,0,9.21,0,24,.2,1.82,0,-1);
 const globe=group(g,0,16.9,0);
 globe.rotation.z=-.39;
 ball(globe,teal,0,0,0,4.68,4.68,4.68,.27,20);
 for(let i=0;i<6;i++)ring(globe,cyan,0,0,0,4.79,.069,-1,24).rotation.y=i*PI/6;
 for(const y of [-4,-2,0,2,4])ring(globe,y===4?light:cyan,0,y,0,Math.sqrt(22.96-y*y),y===4?.25:.067,-1,24).rotation.x=PI/2;
 bar(globe,light,[0,-5,0],[0,6,0],.16);
 batch(g).range=370;
 print(p,'66.56 N',0,11,1.41,14.4,3.64,ink,cyan)
}
function lab(p){
 const g=group(p);
 for(const k of sides){
  const x=k*3.85;
  bar(g,steel,[x,-2,0],[0,10,0],.36);
  bar(g,ink,[0,6,0],[x,0,3],.28)
 }
 cyl(g,red,0,9,0,1.59,2.75,1.87,9);
 box(g,ice,0,.26,0,13,.84,9);
 box(g,ink,0,4.84,0,5.3,4.16,4.27);
 for(let i=0;i<3;i++)front(g,cyan,i*1.46-1.46,5.25,2.18,.88,1.42);
 batch(g).range=276;
 const dish=group(p,0,10,0),bowl=group(dish);
 bowl.rotation.x=.94;
 for(let i=0;i<4;i++){
  cyl(bowl,i%2?snow:ice,0,.39+i*.7,0,.92+i*1.46,.73,2.44+i*1.46,16);
  const a=i*PI/2;
  bar(bowl,ink,[cos(a)*6.55,2.8,sin(a)*6.55],[0,6,0],.105)
 }
 cyl(bowl,red,0,6,0,.68,1.37,.54,10);
 dot(bowl,light,0,6.76,0,.23);
 batch(dish).range=276;
 return t=>dish.rotation.y=1.45+.89*cos(t*1.17)
}
function iglooChurch(p){
 const g=group(p);
 cyl(g,steel,0,-.28,0,8.42,5.86,8.42,20);
 ball(g,snow,0,2.12,0,8.63,8.82,8.63,.06,24);
 for(let i=0;i<5;i++){
  const y=1.32+i*1.5;
  ring(g,0x94afce,0,2.12+y,0,8.57*Math.sqrt(1-y*y/77.8),.112,.03,28).rotation.x=PI/2
 }
 for(let i=0;i<16;i++){
  const gable=group(g);gable.rotation.y=TAU*i/16;
  windowpane(gable,0,3.68,8.39,1.46,1.82)
 }
 box(g,spruce,0,1.54,9.1,4.46,5.3,4.37);
 box(g,snow,0,4.35,9.1,5,.44,4.52);doors(g,0,11.3,red);
 cyl(g,spruce,0,11.82,0,2.19,3.84,2.19,8);
 cyl(g,snow,0,14.4,0,2.66,1.8,.15,8);
 box(g,light,0,16.38,0,.37,3.53,.38,0,-1);
 box(g,light,0,16.94,0,2.38,.37,.38,0,-1);
 batch(g).range=300
}
// Ice pinnacles with embedded bands and individual lit facets.
function spires(g,scale,colour){
 for(let i=0;i<8;i++){
  const h=(i===3?1:.23+.47*sin(i*4)**2)*scale;
  const x=3.3*(i%3)-4,z=(i-3.5)*4.42;
  const crag=group(g,x,-3,z);crag.rotation.z=sin(i*1.52)*.119;
  const r=2.39+.13*h;
  cyl(crag,colour,0,h*.37,0,r,h*.74,r*.74,6,.11);
  cyl(crag,i%2?snow:ice,0,h*.87,0,r*.74,h*.26,.13,6,.17);
  cyl(crag,snow,0,h*.61,0,r*.82,1.16,r*.79,6,.15)
 }
 batch(g).range=365
}
function iceFishing(g){
 const p=group(g);
 cyl(p,ink,0,.13,0,1.36,.16,1.36,14);
 ring(p,ice,0,.24,0,1.39,.135,.04,14).rotation.x=PI/2;
 box(p,red,2,.64,1.42,1.34,1.26,1.12);
 cyl(p,ink,1.7,1.8,1.19,.7,1.39,.59,8);
 ball(p,mustard,1.54,2.55,1.21,.57,.59,.56,.01,9);
 ball(p,spruce,1.28,2.51,1.43,.47,.32,.45,.13,8);
 for(const k of sides){
  bar(p,mustard,[1.65,2.13,1.18+k*.57],[1.14,1.73,.8],.216);
  bar(p,ink,[1.63,1.28,1.18+k*.39],[1.15,.32,.68+k*.49],.194)
 }
 bar(p,red,[1.19,1.74,.89],[.05,2.61,0],.065);
 bar(p,snow,[.05,2.61,0],[.05,.26,0],.023);
 dot(p,red,.05,.29,0,.17);
 batch(p).range=123
}
function finish(p){
 const g=group(p);
 for(const k of sides){
  box(g,umber,k*6.27,2.75,0,.54,8.1,.56);
  box(g,light,k*6.27,5.93,.16,.81,.51,.86,0,-1);
  const stake=group(g,k*7.69,0,-1);
  cyl(stake,steel,0,5,0,.104,12,.104,6);
  // Wind-blown red and white pennants.
  for(let i=0;i<3;i++){
   const a=i*1.15,b=a+1.15;
   quad(stake,i===1?snow:red,[a,10.9,.39*sin(a)],[b,10.9,.39*sin(b)],[b,8.65,.39*sin(b)],[a,8.65,.39*sin(a)])
  }
 }
 for(let i=0;i<13;i++){
  const angle=.48+(PI-.96)*i/12;
  box(g,i%2?teal:spruce,6.32*cos(angle),4.48+6.32*sin(angle),0,1.22,.56,.61).rotation.z=angle-PI/2;
  dot(g,cyan,6.32*cos(angle),4.48+6.32*sin(angle),.39,.151)
 }
 batch(g).range=266;
 print(p,'ARCTIC OCEAN',0,5.14,.38,14.33,3.37,teal,snow);
 print(p,'END OF THE ROAD',0,2.43,.38,12.12,1.9,ink,light)
}

// Several independently drifting veils. Coloured vertices interpolate along
// each ray, from a brilliant green lower rim to a soft violet upper edge.
function curtains(root){
 const bands=[],rand=seeded(790);
 for(let k=0;k<3;k++){
  const g=group(root);
  const verts=[],cols=[],alpha=[],tri=[];
  const n=323,r=148+k*23;
  for(let i=0;i<=n;i++){
   const a=i*TAU/n,ray=sin(13*a+k);
   const radius=r+7*cos(5*a)+5*ray;
   const x=radius*sin(a),z=-radius*cos(a);
   const wave=sin(a*3+1.8*k)*8+sin(a*6+k*3)*4+sin(a*18)*.73;
   const y=14+k*6+wave;
   const h=20+15*rand()+7*sin(a*9);
   const intensity=(.54+.24*ray+.22*rand())*(k===1?.81:.95);
   const b=verts.length;
   const layers=[[0,0x18feba,0],[.085,k?0x37ffc9:0xa1ffca,.98],[.147,0x00ffb9,.92],[.42,0x0fcadb,.52],[.73,0x9a73fb,.31],[1,0xe432ef,0]];
   for(let j=0;j<layers.length;j++){
    const [u,c,opacity]=layers[j];
    verts.push([x+u*4,y+u*h,z-u*2.7]);cols.push(c);alpha.push(intensity*opacity);
    const v=b+j,l=layers.length;
    if(i&&j)tri.push(v-l-1,v-1,v,v-l-1,v,v-l)
   }
  }
  faces(g,cols,verts,tri).alpha=alpha;
  bands.push(batch(g))
 }
 return (t,q,f)=>{
  const night=clamp((q.s/length-.365)*6.5);
  for(let i=0;i<bands.length;i++){
   const g=bands[i];
   g.visible=night>.01;
   if(!g.visible)continue;
   g.position.copy(f.pos);g.position.y+=sin(t*.36+i)*2.35;
   g.scale.y=night;
   g.rotation.y=t*(i%2?-.029:.043)+sin(t*.21+i)*.061
  }
 }
}
function flurries(root){
 const flakes=[],rand=seeded(190);
 // Three staggered, tiled sheets move through the view in world metres.
 for(let i=0;i<3;i++){
  const cloud=group(root),v=[],idx=[];
  for(let j=0;j<(i?310:146);j++){
   const x=(rand()-.5)*38,y=(rand()-.5)*19,z=(rand()-.5)*32;
   const w=rand()*.035+.01,b=v.length;
   v.push([x-w,y,z],[x+w,y,z],[x-w*2.1,y+w*3,z+w*.56]);
   idx.push(b,b+1,b+2)
  }
  faces(cloud,snow,v,idx);
  const proto=batch(cloud);
  const tiles=[];
  for(let j=0;j<4;j++){
   const tile=group(root);tile.data=proto.data;
   tiles.push(tile)
  }
  root.remove(proto);flakes.push(tiles)
 }
 const circuit=group(root);
 const aurora=curtains(circuit);
 return (time,q)=>{
  const f=frame(q.s),u=q.s/length;
  const windy=u>.356&&u<.417||u>.601&&u<.659||u>.79&&u<.84;
  aurora(time,q,f);
  for(let i=0;i<flakes.length;i++)for(let j=0;j<4;j++){
   const tile=flakes[i][j];
   tile.visible=i===0||windy;
   if(!tile.visible)continue;
   const z=(q.s+time*(i+1)*.18+i*5)%32-(j%2)*32-12;
   const y=-(time*(3+i*.43)+i*4.63)%19+Math.floor(j/2)*19+2;
   const x=sin(time*.83+i)*(windy?5:1.7);
   tile.position.copy(f.at(x,y)).addScaledVector(f.dir,-z);
   tile.rotation.y=f.yaw
  }
 }
}
function ferry(p){
 const g=group(p);
 box(g,red,0,.47,0,9,3,28);
 box(g,ink,0,1.41,0,9.42,.69,28.91);
 box(g,snow,0,1.98,0,9.73,.59,29.27);
 box(g,ice,0,4.1,-5,7.1,4.14,7);
 box(g,spruce,0,6.69,-5,7.51,2.28,7.42);
 box(g,snow,0,7.89,-5,8.23,.49,8.15);
 cyl(g,steel,0,10.11,-5,.18,5.57,.14,6);
 bar(g,steel,[-1.84,10.35,-5],[1.84,10.35,-5],.11);
 dot(g,red,0,12.94,-5,.29);
 for(const k of sides){
  for(let j=-1;j<=1;j++){
   front(g,light,j*2.28,6.8,-1.24,1.82,1.47);
   box(g,light,k*3.78,6.8,j*2.29-5,.13,1.47,1.83,0,-1)
  }
  bar(g,steel,[k*4.07,3.47,-13],[k*4.07,3.47,13]);
  for(let j=-4;j<=4;j++){
   bar(g,steel,[k*4.07,2.21,j*3],[k*4.07,3.47,j*3]);
   if(j%2===0)ring(g,ink,k*4.67,1.69,j*3,.81,.19,.02,8).rotation.y=PI/2
  }
  ring(g,red,k*4.23,3.31,5,.71,.14,.03,10).rotation.y=PI/2
 }
 batch(g).range=262;
 print(p,'MACKENZIE',0,4.14,-1.29,6.66,1.72,spruce,snow)
}
function pingo(g){
 for(let k=0;k<7;k++){
  const r0=16*Math.sqrt(1-(k/7)**2),r1=16*Math.sqrt(1-((k+1)/7)**2);
  cyl(g,k>5?snow:k>2?ice:0x7899ca,0,k*3-2,0,r0,3,r1,13)
 }
 batch(g).range=357
}
function stopArt(root,stations,movers){
 const s=stations.map(p=>p.s);
 const place=(i,x,d=42)=>level(root,s[i]+d,x);
 const towns=[red,teal,mustard,0x527faf,0x59a385];
 // Klondike Highway.
 klondike(place(0,21));
 street(root,s[0]+7,['YUKON','CAFE','SKIS','NORTH','BAKERY'],towns,-1);
 camp(place(1,-18,41),mustard);iceFishing(place(1,-12,25));iceFishing(place(1,12,60));
 tractor(place(1,16,-42),teal);
 street(root,s[2]+7,['TRAIL','LODGE','POST'],[red,teal,rust],1);
 camp(place(2,-17,41),red);
 truss(root,s[3]);
 street(root,s[3]+19,['PELLY','STORE'],[teal,red],-1);
 camp(place(4,18,17),mustard);tractor(place(4,14,35),red);tractor(place(4,14,50),mustard);
 street(root,s[4]+17,['STEWART','INN','MARKET'],towns,-1);
 street(root,s[5]-45,['BOARDWALK','PALACE','HOTEL','1898','GENERAL','STORE','YUKON','BREAD'],towns,1,true,26);
 street(root,s[5]-39,['KLONDIKE','TRADING','RUSH','THEATRE','GOLD','POST','DAWSON','BANK'],[teal,red,mustard,rust],-1,true);
 // Dempster Highway.
 spires(place(6,-24),58,0x354263);spires(place(6,27,5),36,0x4d557d);
 camp(place(6,15,31),red);camp(place(6,16,54),mustard);
 spires(place(7,26,36),41,0x4874aa);spires(place(7,-21),36,0x699aaa);
 movers.push(lab(place(7,-24,-33)));
 truss(root,s[8]);tractor(place(8,-15,61),red);
 street(root,s[9]+12,['EAGLE','PLAINS','HOTEL','DINER','FUEL'],[rust,red,rust,red],1,true);
 tractor(place(9,-15,35),mustard);
 circle(place(10,0,57));
 spires(place(11,23),50,0x4a6095);spires(place(11,-23),53,0x516ba3);
 movers.push(lab(place(12,21)));camp(place(12,-17,28),red);
 spires(place(12,-25,-42),27,0x354263);
 // Two winter crossings and northern settlements.
 iceFishing(place(13,-13,53));camp(place(13,-19,21),red);
 tractor(place(13,14,37),mustard);
 street(root,s[14]+15,['FORT','MCPHERSON','CANVAS','TRADING','POST'],towns,-1);
 street(root,s[14]+18,['NORTH','FUEL'],[teal,red],1);
 ferry(place(15,20));
 street(root,s[15]-17,['RIVER','HOUSE','DELTA'],[red,teal],-1);
 iglooChurch(place(16,-23));
 street(root,s[16]-35,['ICE','HALL','MARKET','INUVIK','LODGE','CAFE','DELTA'],towns,1);
 iceFishing(place(17,-14,8));camp(place(17,-18,36),red);
 pingo(place(17,29,-46));pingo(place(17,30,61));
 pingo(place(18,-28,-58));pingo(place(18,30,-74));
 street(root,s[18]-39,['TUK','STORE','HALL','INN'],[teal,mustard,red],-1);
 finish(place(18,18,-24))
}
export function arctic(root,id,stops){
 const movers=[],weather=flurries(root),models=herdModels(false),bears=herdModels(true);
 stopArt(root,stops,movers);
 iceMarkers(root,stops,movers);
 const dogs=sledModel();
 for(const [index,side] of [[2,1],[3,1],[13,-1],[15,1]]){
  movers.push(musher(root,stops[index].s-44,side,dogs))
 }
 for(const [index,k,n,bear] of [[0,1,2],[1,1,4],[2,-1,4],[4,-1,3],[6,-1,3],[7,1,4],[8,1,3],
   [9,-1,4],[10,1,5],[11,-1,3],[12,1,3],[13,1,4],[14,1,3],[16,-1,3],[17,-1,2,true],[18,1,2,true]]){
  for(let j=0;j<n;j++){
   const pos=stops[index].s+(index===0?69:index===18?-50:-30)-j*8;
   const p=level(root,pos,k*(11.67+sin(j*7)**2*3.2));
   const go=animal(p,bear?bears:models,k,index+j*47.3,bear);
   movers.push((t,q)=>{if(abs(q.s-pos)<143)go(t)})
  }
 }
 const aircraftModels=aircraft();
 for(const [i,phase] of [[1,0],[4,1],[8,2],[13,3],[17,4]]){
  const s=stops[i].s,p=level(root,s),plane=group(p);
  for(const data of aircraftModels){const mesh=group(plane);mesh.data=data;mesh.range=334}
  plane.children[1].position.z=4.15;
  plane.scale.setScalar(1.69);
  movers.push((t,q)=>{
   plane.visible=abs(s-q.s)<330;
   if(plane.visible)flyby(plane,s,q,t,phase)
  })
 }
 return (t,q)=>{
  weather(t,q);
  for(const update of movers)update(t,q)
 }
}

// The sled follows the outside verge while the six dogs bound in pairs.
// The vignette is tied to the kart approach to keep even a slow pass in view.
function sledModel(){
 const rig=group(null);
 for(const k of sides){
  const x=k*.64;
  bar(rig,umber,[x,.14,1.57],[x,.14,-1.41],.092);
  bar(rig,umber,[x,.14,-1.41],[x,.69,-1.94],.079);
  bar(rig,umber,[x,.14,.88],[x,1.68,1.49],.09);
  bar(rig,ink,[x,.32,-1.44],[0,.33,-2.64],.052);
  bar(rig,ink,[x*.67,.43,1.33],[x*.54,1.21,1.63],.161);
  bar(rig,mustard,[x*.51,1.74,1.78],[x,1.53,1.4],.143)
 }
 box(rig,rust,0,.33,.06,1.54,.26,2.83);
 box(rig,red,0,.79,-.44,1.35,.71,1.61);
 box(rig,mustard,0,1.12,-.38,1.39,.184,1.53);
 ball(rig,mustard,0,1.53,1.72,.52,.66,.43,.02,8);
 ball(rig,snow,0,2.19,1.67,.42,.46,.43,.03,8);
 ball(rig,ink,0,2.2,1.42,.37,.26,.32,.02,7);
 ball(rig,red,0,2.52,1.67,.36,.22,.37,.02,7);
 dot(rig,light,0,2.76,1.67,.12);
 bar(rig,red,[0,.33,-2.62],[0,.51,-10.49],.045);
 for(const z of [-4.25,-7.41,-10.49])for(const k of sides)
  bar(rig,red,[0,.49,z+1.1],[k*.73,.71,z],.04);
 const dogs=[];
 for(let c of [steel,ink]){
  const dog=group(null);
  ball(dog,snow,0,.58,0,.29,.33,.69,.028,7);
  ball(dog,c,0,.76,0,.33,.29,.75,.028,7);
  ball(dog,c,0,.99,-.62,.3,.29,.32,.07,7);
  ball(dog,snow,0,.9,-.87,.24,.17,.29,.02,7);
  dot(dog,ink,0,.92,-1.11,.093);
  for(const k of sides){
   cyl(dog,c,k*.19,1.28,-.61,.136,.31,.021,5);
   dot(dog,cyan,k*.17,1.04,-.85,.045);
   bar(dog,red,[k*.29,.62,-.11],[k*.18,.96,-.44],.064)
  }
  bar(dog,snow,[0,.72,.52],[0,1.19,1.04],.13);
  dogs.push(batch(dog).data)
 }
 const pair=group(null);
 for(const k of sides){
  bar(pair,snow,[k*.14,0,0],[k*.18,-.55,0],.069);
  ball(pair,ink,k*.18,-.49,-.08,.098,.094,.145,.02,5)
 }
 return {sled:batch(rig).data,dogs,pair:batch(pair).data}
}
function musher(root,s,k,models){
 const track=level(root,s,k*12.3),moving=group(track);
 moving.data=models.sled;moving.range=160;
 const team=[];
 for(let i=0;i<6;i++){
  const dog=group(moving,i%2?.77:-.77,0,-4.25-Math.floor(i/2)*3.13);
  dog.data=models.dogs[(i+Math.floor(i/2))%2];dog.range=160;
  const legs=sides.map(j=>{
   const part=group(dog,0,.57,j*.41);part.data=models.pair;part.range=154;
   return part
  });
  team.push({dog,legs})
 }
 moving.scale.setScalar(1.23);
 return (t,q)=>{
  moving.visible=abs(q.s-s)<168;
  if(!moving.visible)return;
  moving.position.z=-clamp((q.s-s)*.27,-11,11);
  team.forEach(({dog,legs},i)=>{
   const a=t*12+i*1.47;
   dog.position.y=.14*abs(cos(a));
   dog.rotation.x=.13*sin(a);
   legs[0].rotation.x=.72*cos(a);
   legs[1].rotation.x=-legs[0].rotation.x
  })
 }
}
// Flag lines and flashing survey beacons mark the approaches to blue ice.
function iceMarkers(root,stops,movers){
 const pole=group(null);
 cyl(pole,ink,0,1,0,.104,4.6,.091,5);
 cyl(pole,mustard,0,1.42,0,.113,1.63,.113,5,-1);
 cyl(pole,snow,0,2.4,0,.11,.51,.11,5);
 dot(pole,red,0,3.39,0,.158);
 quad(pole,red,[0,3.24,0],[1.83,2.75,.69],[0,2.34,0],[0,2.34,0]);
 const stake=batch(pole).data,blink=group(null);
 dot(blink,light,0,0,0,.227);const beacon=batch(blink).data;
 for(const stop of stops){
  if(stop.biome!=='ice')continue;
  for(const k of sides)for(const a of sides)for(let i=0;i<6;i++){
   const s=stop.s+a*(236-i*21);
   if(s>length)continue;
   const marker=level(root,s,k*9.46);
   marker.data=stake;marker.range=166;marker.scale.x=k;
   if(!i){
    const beaconLight=group(marker,0,3.39,0);beaconLight.data=beacon;beaconLight.range=161;
    movers.push(t=>beaconLight.visible=sin(t*5)>.09)
   }
  }
 }
}
