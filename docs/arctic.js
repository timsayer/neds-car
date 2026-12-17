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
 cyl(ship,ink,0,14,-5,1.03,7.46,1.06,12);
 cyl(ship,red,0,17.29,-5,1.15,1,1.14,12);
 cyl(ship,snow,0,16.36,-5,1.07,.73,1.07,12);
 box(ship,snow,0,12.42,-9,4.73,2.72,4.75);
 box(ship,spruce,0,13.03,-9,4.87,1.05,4.81);
 box(ship,red,0,13.91,-9,5.38,.31,5.36);
 for(const k of sides){
  rod(ship,ink,[k*3,10,9],[0,16,-5],.057);
  rod(ship,ink,[k*3,10,-11],[0,16,-5],.057);
  box(ship,red,k*4.47,2.17,16,.55,.84,9)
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
 // Keep the banked wing and the floats clear of the road, including
 // drivers further along the course than the player watching the flyby.
 p.position.set((u-.48)*252,24.5+10*cos(a*2)+.5*sin(t),61-91*sin(a));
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
// The Klondike-side crags are darker and steeper than the long folded
// shoulders of the Richardson Range. Snow lodges in the gulches and along
// the crest, with the dark marker-shaped granite face breaking through.
function spires(g,scale,colour,side=1,kind='ridge'){
 const r=seeded(colour),crag=kind==='granite',saddle=kind==='pass';
 const rows=[],n=24;
 for(let j=0;j<=n;j++){
  const span=j/n,z=(span-.5)*(crag?85:107);
  const middle=Math.abs(j-12),rock=r();
  const tall=crag&&middle<=1;
  const profile=crag?(tall?.98+.02*rock:.34+.39*rock):saddle?.37+.25*Math.abs(sin(7*span))+.22*rock:.39+.46*Math.abs(sin(5*span))+.1*rock;
  const h=scale*profile*(.4+.6*Math.sin(span*PI));
  const base=crag?12:10,back=crag?20:31;
  const x=side*(base+back+5*r());
  const tongue=tall?.92:.49+r()*.34;
  rows.push([[side*-6,-12,z],[side*(-4+3*r()),1.8+r()*3,z],
    [side*(3+9*r()),h*.29,z],[x*.75,h*tongue,z],
    [x,h,z],[x+side*6,h*.92,z],[side*89,-15,z]])
 }
 for(let i=0;i<n;i++){
  const v=rows[i],w=rows[i+1];
  for(let j=0;j<6;j++){
   const c=j<2?(i%4===1?0xc6dff4:0xe8f5ff):j===2?(i%6===2?0x9bb7d8:colour):j===3&&crag&&Math.abs(i-12)<3?0x354465:j===5?colour:j===3?ice:snow;
   quad(g,c,v[j],v[j+1],w[j+1],w[j]).gloss=.01
  }
 }
 batch(g).range=391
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
 circuit.moving=true;
 const aurora=curtains(circuit);
 return (time,q)=>{
  const f=frame(q.s),u=q.s/length;
  const windy=u>.356&&u<.417||u>.601&&u<.659||u>.79&&u<.84;
  aurora(time,q,f);
  for(let i=0;i<flakes.length;i++)for(let j=0;j<4;j++){
   const tile=flakes[i][j];tile.moving=true;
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
function stopArt(root,stations,movers){
 const s=stations.map(p=>p.s);
 const place=(i,x,d=42,turn=0)=>{
  const p=level(root,s[i]+d,x);p.rotation.y+=turn;return p
 };
 const towns=[red,teal,mustard,0x527faf,0x59a385];
 stations.forEach((p,i)=>{if(p.biome==='ice')floes(root,p.s,i)});
 // Yukon River. The sternwheeler is in dry dock, opposite the log homes.
 klondike(place(0,21,49));
 logHouse(place(0,-21,31,.83),2);
 logHouse(place(0,-21,58,.84),3);
 camp(place(1,-18,41),mustard);iceFishing(place(1,-12,25));iceFishing(place(1,12,60));
 tractor(place(1,16,-42),teal);
 street(root,s[2]+7,['TRAIL','LODGE','POST'],[red,teal,rust],1);
 fingers(root,s[2]+62);
 truss(root,s[3]);
 street(root,s[3]+19,['PELLY','STORE'],[teal,red],-1);
 camp(place(4,18,17),mustard);tractor(place(4,14,35),red);tractor(place(4,14,50),mustard);
 street(root,s[4]+17,['STEWART','INN','MARKET'],towns,-1);
 // A goldfields detour into the false-front streets of Dawson City.
 dredge(place(5,-23,-69,.2));
 street(root,s[5]-53,['DAWSON','HOTEL','BAKERY'],towns,1,true,22);
 theatre(place(5,25,7,-.9));
 street(root,s[5]+31,['GENERAL','STORE','YUKON'],towns,1,true,22);
 boardwalk(place(5,11.6,67),117);
 street(root,s[5]-16,['KLONDIKE','TRADING','RUSH','POST','BANK'],[teal,red,mustard,rust],-1,true,21);
 // Tombstone, the watershed and wind-scoured high passes.
 spires(place(6,-24,19),58,0x354263,-1,'granite');spires(place(6,32,5),36,0x4d557d,1,'granite');
 camp(place(6,15,31),red);camp(place(6,16,54),mustard);
 spires(place(7,26,18),41,0x4874aa,1,'pass');spires(place(7,-26,18),36,0x699aaa,-1,'pass');
 movers.push(windsock(place(7,-18,-35)),windsock(place(11,15,8)));
 truss(root,s[8]);tractor(place(8,-15,61),red);
 roadhouse(place(9,26,39,-1.14));
 tractor(place(9,-15,35),mustard);tractor(place(9,-15,53),red);
 circle(place(10,0,57));
 spires(place(11,24,16),50,0x4a6095);spires(place(11,-23,18),53,0x516ba3,-1);
 camp(place(12,-17,28),red);movers.push(windsock(place(12,16,47)));
 spires(place(12,-31,-18),27,0x354263,-1);
 // Ice bridges at the Peel and Mackenzie. Ferry laid up for the winter.
 iceFishing(place(13,-13,53));camp(place(13,-19,21),red);
 tractor(place(13,14,37),mustard);
 street(root,s[14]+15,['TENT & CANVAS','TRADING','POST'],towns,-1);
 wallTent(place(14,17,27,-.89));wallTent(place(14,18,42,-.67));
 ferry(place(15,22,52,-.21));
 const bluff=place(15,-33,26,.56);bluff.scale.setScalar(.8);churchHill(bluff);
 // Dishes outside Inuvik. Raised houses opposite the Igloo Church.
 movers.push(lab(place(16,-23,-91)),lab(place(16,-29,-63)),lab(place(16,-24,-36)));
 iglooChurch(place(16,-23,42,.52));
 deltaHouses(place(16,20,59),[mustard,teal,red,0x5475ad,0xeb7939,teal,red]);
 iceFishing(place(17,-14,8));camp(place(17,-18,36),red);
 // Coastal plain, the pingos west of town and a dock on the Beaufort Sea.
 coastalHill(place(18,-127,-188),3,39,95);
 coastalHill(place(18,-73,-92),2,20,51);
 boardwalk(place(18,-16,-112,-1.89),94);
 street(root,s[18]-38,['TUK','STORE','HALL','INN'],[teal,mustard,red],-1);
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
  plane.moving=true;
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
 moving.moving=true;moving.data=models.sled;moving.range=160;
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

// Lambert Street: the distinctive pair of two- and three-storey log homes.
// Alternating log ends, a walk-around gallery and steep exposed stairs.
function logHouse(p,floors){
 const timber=0x98603d;
 box(p,umber,0,1.8*floors-.4,0,8,3.6*floors+1,6.6);
 for(let j=0;j<floors*8;j++){
  const y=.22+.45*j,c=j%3?timber:0xb77445;
  box(p,c,0,y,0,9.1,.41,6.96);
  box(p,c,0,y+.2,0,8.56,.408,7.67)
 }
 for(let j=0;j<floors;j++){
  const q=group(p,0,3.6*j,0);
  doors(q,-1.92,3.9,red);
  windowpane(q,1.66,1.76,3.92,2.13,1.66);
  for(const k of sides){
   const end=group(q,k*4.59,1.74,0);end.rotation.y=k*PI/2;
   windowpane(end,0,0,0,2.16,1.61);
   box(q,umber,k*4.52,1.67,4.81,.22,4,.22)
  }
  box(q,umber,0,.15,4.45,9.46,.38,2.42);
  box(q,snow,0,.37,4.45,9.51,.11,2.52);
  bar(q,rust,[-3,1.62,5.59],[4.59,1.62,5.59],.107);
  for(let i=-3;i<=4;i++)box(q,rust,i,.94,5.59,.12,1.35,.12);
  if(j<floors-1){
   const stair=group(q,0,0,j?7.5:6.04);stair.scale.x=j?-1:1;
   for(let i=0;i<13;i++){
    const x=-3.84+i*.58;
    box(stair,i%2?timber:umber,x,.36+i*.29,0,.71,.22,1.42);
    if(!(i%3))box(stair,umber,x,.99+i*.29,.69,.118,1.44,.118)
   }
   bar(stair,rust,[-4,1.62,.69],[3.31,5.29,.69],.121);
   for(const k of sides)bar(stair,umber,[-4,0,k*.58],[3.39,3.74,k*.58],.143)
  }
 }
 const y=floors*3.6;
 box(p,ink,0,y+.22,.3,10.45,.53,10.58);
 box(p,snow,0,y+.67,.3,10.67,.49,10.82);
 cyl(p,steel,2.4,y+1.8,-1,.29,2.83,.29,7);
 cyl(p,snow,2.4,y+3.23,-1,.47,.3,.14,7);
 batch(p).range=285
}

function boardwalk(p,n){
 for(let i=0;i<n;i++)box(p,i%2?0xb0784f:0x9a603d,0,.18,i*.48,3.01,.5,.451);
 for(const k of sides){
  const x=k*1.41;
  for(let j=0;j<n;j+=7)box(p,umber,x,.48,j*.48,.19,2.3,.19);
  for(const y of [.92,1.51])box(p,umber,x,y,(n-1)*.24,.19,.13,n*.48);
  box(p,snow,x,1.65,(n-1)*.24,.22,.15,n*.48)
 }
 batch(p).range=206
}
// An open lead among ice floes and four rock islands dividing five channels,
// glimpsed over the boardwalk from Carmacks towards Pelly Crossing.
function fingers(root,s){
 const p=level(root,s,-11),r=seeded(4891);
 const yz=[[-11,-13],[1,-7],[13,-5],[25,2]];
 for(let k=0;k<4;k++){
  const [u,v]=yz[k],x=-21-u,z=-v,h=6+6*r();
  for(let j=0;j<4;j++){
   const height=h*(.5+.5*r());
   const stack=group(p,x+r()*5-2.5,-2,z+r()*9-4);
   cyl(stack,0x655143,0,height*.47,0,4,height,3.55,6);
   cyl(stack,0x977458,0,height,0,3.76,1.27,3.42,6);
   cyl(stack,0xf5fdff,0,height+.86,0,3.61,.8,3,6)
  }
 }
 for(let j=0;j<65;j++){
  const x=-4-r()*56,z=r()*57-28;
  cyl(p,j%3?ice:snow,x,.42,z,1.25,.53,.84,6).scale.z*=2.7
 }
 box(p,0x288aa1,-31,.17,0,59,.17,60,0,-1);
 for(const k of sides)box(p,snow,-31,.12,k*31,60,.24,4);
 batch(p).range=318;
 boardwalk(level(root,s+21,-11),83);
 const plaque=level(root,s-32,-19),stands=group(plaque);
 for(const k of sides)box(stands,umber,k*3.11,1,0,.33,4,.33);
 batch(stands);
 plaque.rotation.y+=.3;
 print(plaque,'FIVE FINGER\nRAPIDS',0,2.86,.18,8.05,3.01,teal,snow)
}

function dredge(p){
 // Dredge No. 4 in the Klondike goldfields. The front bucket ladder and
 // the rear tailings stacker share the same high cable support.
 const g=group(p);
 box(g,rust,0,0,0,14,4.28,30);
 box(g,ink,0,2.12,0,14.35,.75,30.56);
 for(let j=0;j<3;j++){
  const y=2.53+j*4,w=13.5-j*2,d=25-j*5;
  box(g,0xf2e5c5,0,y+2,0,w,4,d);
  box(g,0x7d4530,0,y+4,0,w+.69,.49,d+.4);
  box(g,snow,0,y+4.33,0,w+.71,.23,d+.5);
  for(const k of sides){
   for(let z=-d*.5+2;z<d*.5;z+=3){
    box(g,umber,k*w*.5,y+2,z,.2,2.36,1.9);
    box(g,spruce,k*(w*.5+.09),y+2,z,.21,2,1.55)
   }
   for(let x=-1;x<=1;x++)front(g,ink,x*2.8,y+2,k*d*.5,2,1.63,.2)
  }
 }
 for(const k of sides){
  const x=k*4;
  bar(g,steel,[x,4,-13],[x,22,5],.36);
  bar(g,steel,[x,4,13],[x,22,5],.36);
  bar(g,ink,[x,22,5],[k*1.62,1,29],.09);
  bar(g,ink,[x,22,5],[k*1.3,10,-28],.09);
  bar(g,ink,[x,22,5],[-x,14,5],.17);
  bar(g,umber,[k*1.5,4,-12],[k*1.5,10,-28],.46);
  bar(g,ink,[k*1.65,10,7],[k*1.65,0,29],.56)
 }
 for(const y of [20.62,22])bar(g,steel,[-4.4,y,5],[4.4,y,5],.31);
 for(let j=0;j<13;j++){
  const bucket=group(g,0,8.91-j*.7,11+j*1.53);bucket.rotation.x=.47;
  box(bucket,0x994e21,0,0,0,3.13,1.74,1.11);
  box(bucket,steel,0,.94,0,3.31,.24,1.25);
  box(bucket,ink,0,1.09,0,2.93,.19,.93)
 }
 for(let j=0;j<10;j++)box(g,rust,0,4+j*.63,-12-j*1.7,3.3,.55,2).rotation.x=.37;
 batch(g).range=364;
 print(p,'NO. 4',0,11.82,7.69,7.66,2.88,umber,snow)
}
function theatre(p){
 const g=group(p),cream=0xffdf97,trim=0x8d401b;
 box(g,trim,0,5,0,14.87,11.5,15.4);
 box(g,cream,0,5.12,7.75,14.69,11.3,.8);
 for(const k of [-6.8,-2.25,2.25,6.8]){
  box(g,trim,k,5.54,8.23,.65,11.1,.57);
  for(let y of [1,4.8,10.35])box(g,cream,k,y,8.32,.87,.44,.59)
 }
 for(const x of [-4.52,0,4.52]){
  windowpane(g,x,7.45,8.21,2.6,2.74);
  if(x)windowpane(g,x,2.59,8.2,2.72,2.7);
  else for(const k of sides)doors(g,k*.92,8.2,red)
 }
 for(let i=0;i<5;i++){
  const w=16-i*2.38;
  box(g,i%2?cream:trim,0,10.84+i*.51,7.73,w,.65,2);
  box(g,snow,0,11.13+i*.51,7.74,w+.11,.15,2.1)
 }
 box(g,trim,0,3.84,9.31,15,.6,3.31);
 box(g,snow,0,4.25,9.31,15.16,.23,3.41);
 for(let i=-8;i<=8;i++)dot(g,light,i*.84,3.8,11,.13);
 batch(g).range=296;
 print(p,'PALACE GRAND',0,5.12,8.8,14.06,1.75,trim,cream)
}

function windsock(p){
 const g=group(p);
 cyl(g,steel,0,3.71,0,.17,8.18,.14,7);
 for(const y of [1,3,5])cyl(g,red,0,y,0,.18,1,.19,7);
 dot(g,light,0,7.91,0,.26);
 batch(g).range=194;
 const cloth=group(p,0,7.65);
 for(let i=0;i<6;i++)cyl(cloth,i%2?snow:0xff451c,1.2+i*.95,0,0,.85-i*.085,.97,.85-(i+1)*.085,10).rotation.z=-PI/2;
 for(const k of sides)bar(cloth,ink,[0,0,0],[.72,.85*k,0],.037);
 batch(cloth).range=201;
 return t=>{cloth.rotation.z=-.2+.11*sin(t*1.92);cloth.rotation.y=.68+.17*cos(t)}
}

function roadhouse(p){
 const g=group(p);
 box(g,0x9a4535,0,2.48,0,25.1,6.04,9);
 box(g,snow,0,5.61,0,26,.59,9.82);
 for(let i=-4;i<=4;i++)if(i)windowpane(g,i*2.71,2.23,4.51,1.72,1.63);
 doors(g,0,4.54,teal);
 for(const x of [-8,6,9])cyl(g,steel,x,6.81,-2,.36,2.92,.36,7);
 for(const x of [-9,9]){
  const q=group(g,x,0,9);
  box(q,red,0,1.24,0,1.35,2.8,1.38);
  box(q,snow,0,2.21,0,1.44,1.22,1.48);
  front(q,ink,0,2.35,.79,1.08,.47);
  bar(q,ink,[.67,2,.33],[1.85,1.6,.44],.08);
  bar(q,ink,[1.85,1.6,.44],[1.37,.25,.44],.08);
  bar(q,ink,[1.37,.25,.44],[.69,1.11,.44],.08)
 }
 batch(g).range=311;
 print(p,'EAGLE PLAINS HOTEL',0,5.57,4.99,20.27,2.36,red,snow)
}

// Canvas wall tents with a warming stove, doorway and exposed fly poles.
function wallTent(p){
 const offwhite=0xffe8be;
 box(p,offwhite,0,1.05,0,6,2.62,7.45);
 for(const k of sides){
  const x=3*k;
  quad(p,offwhite,[-3,2.35,3.73*k],[3,2.35,3.73*k],[0,4.9,3.73*k],[0,4.9,3.73*k]);
  quad(p,snow,[x,2.32,4.1],[x,2.32,-4.1],[0,4.98,-4.1],[0,4.98,4.1]);
  for(const z of [-3.82,0,3.82]){
   bar(p,umber,[x,0,z],[x,2.54,z],.103);
   bar(p,umber,[x,2.54,z],[0,5.06,z],.09);
   bar(p,ink,[x,2.5,z],[k*4.46,0,z],.035)
  }
  quad(p,umber,[1.21*k,0,3.75],[0,3.2,3.75],[0,0,3.75],[1.21*k,0,3.75])
 }
 cyl(p,ink,-1.32,4.29,.89,.27,4.37,.27,8);
 cyl(p,rust,-1.32,6.51,.89,.4,.33,.13,8);
 batch(p).range=227
}
// The white church on the bluff above the Mackenzie and Arctic Red rivers.
function churchHill(p){
 const g=group(p,0,14.2,0),roof=0x934b40;
 cyl(p,0x637181,0,0,0,23,14,18,11);
 cyl(p,0x82919b,0,9,0,18.1,5,15,11);
 cyl(p,snow,0,12.72,0,15.44,3.18,14,11);
 box(g,snow,0,3,0,10.1,6.3,16.4);
 for(const k of sides){
  box(g,roof,k*2.74,8.31,0,7.46,.48,17.75).rotation.z=-k*.71;
  box(g,snow,k*2.67,8.67,0,7.46,.23,17.87).rotation.z=-k*.71;
  quad(g,snow,[-5,6,k*8.21],[0,10.58,k*8.21],[5,6,k*8.21],[0,6,k*8.21]);
  for(let j=-2;j<=2;j++){
   const side=group(g,k*5.08,3,j*2.9);
   side.rotation.y=k*PI/2;windowpane(side,0,0,0,1.18,3.25);
  }
  windowpane(g,k*3.51,3.44,8.29,1.22,3.01)
 }
 box(g,snow,0,6.27,8.29,3.76,12.56,3.8);
 doors(g,0,10.21,umber);
 windowpane(g,0,6.76,10.22,1.5,2.41);
 for(let j=0;j<4;j++){
  const louvre=group(g,0,10.62,8.29);louvre.rotation.y=j*PI/2;
  for(let i=0;i<5;i++)front(louvre,spruce,0,i*.31-.52,1.92,1.61,.18)
 }
 cyl(g,roof,0,15.24,8.31,3.47,6.12,.17,4).rotation.y=PI/4;
 box(g,ink,0,19.4,8.31,.29,3.2,.39);
 box(g,ink,0,19.97,8.31,2.02,.29,.39);
 batch(p).range=397
}

// The delta settlement's long coloured homes stand above the permafrost.
// Insulated water and sewer lines run on piers behind the front row.
function deltaHouses(p,colours){
 for(const [i,c] of colours.entries()){
  const h=group(p,0,0,15.94*i),g=group(h);
  for(const k of sides){
   for(let j=-1;j<=1;j++)box(g,ink,k*3.42,.43,j*5,.56,2.93,.56);
   box(g,snow,k*2.26,6.39,0,5.42,.47,14.28).rotation.z=-k*.32;
   box(g,spruce,k*4.1,5.75,0,.23,.39,13.5);
   for(let z of [-4.69,-2.36,3.69]){
    const side=group(g,k*4.24,3.84,z);side.rotation.y=k*PI/2;
    windowpane(side,0,0,0,1.61,1.57)
   }
  }
  box(g,ink,0,1.59,0,8.63,.48,13.87);
  box(g,c,0,3.74,0,8.4,3.97,13.64);
  quad(g,c,[-4.2,5.5,6.89],[4.2,5.5,6.89],[0,7.04,6.89],[0,7.04,6.89]);
  for(const k of sides)windowpane(g,k*1.99,3.84,6.88,2.05,1.86);
  const porch=group(g,-4.27,1.85,.61);porch.rotation.y=-PI/2;
  doors(porch,0,0,teal);
  for(let j=0;j<6;j++)box(porch,umber,0,-.12-j*.31,1.22+j*.39,2.64,.29,.91);
  for(const k of sides)bar(porch,ice,[k*1.26,.96,1],[k*1.26,-.78,3.67],.106);
  box(g,steel,3.2,6.56,4,.55,4,.55);
  box(g,steel,6.6,1.43,0,1.85,1.54,16);
  box(g,snow,6.6,2.25,0,1.96,.23,16);
  for(let k=-2;k<3;k++){
   box(g,ink,6.6,1.42,k*3.12,1.96,1.69,.13);
   box(g,umber,6.6,.42,k*3.12,.59,1.69,.49)
  }
  box(g,steel,5.24,1.53,0,2.42,1.18,1.38);
  batch(g).range=263
 }
}
// The coastal hills are broad rather than spires. Three eroded lobes at
// Ibyuk, then the two rounded crests of Split Pingo nearer the settlement.
function coastalHill(p,peaks,height,radius){
 const columns=[],rings=[0,.26,.52,.77,.96,1],r=seeded(8472);
 for(let i=0;i<36;i++){
  const angle=i*TAU/36;
  const fluting=Math.cos(angle*peaks+.75);
  const lump=(.94+.08*r())*radius;
  columns.push(rings.map(t=>{
   const d=lump*(1-.83*t)*(1+.125*fluting*t);
   const y=t*height*(.89+.14*fluting*t+.054*r());
   return [d*Math.cos(angle),y-2,d*Math.sin(angle)]
  }))
 }
 for(let j=0;j<columns.length;j++){
  const a=columns[j],b=columns[(j+1)%columns.length];
  for(let i=0;i<a.length-1;i++){
   const c=i<2&&j%7<2?0x8798af:i<1?steel:j%3?ice:0xc5ddec;
   quad(p,c,a[i],b[i],b[i+1],a[i+1]).gloss=.021
  }
  const centre=[0,height*.69,0];
  quad(p,0x8598af,a.at(-1),b.at(-1),centre,centre);
  quad(p,steel,a[0],b[0],[b[0][0],-47,b[0][2]],[a[0][0],-47,a[0][2]])
 }
 batch(p).range=490
}
// Flat sea ice, lateral pressure ridges and branching fissures. Keep all
// the fracture lines outside the driving surface and its warning markers.
function floes(root,s,index){
 const r=seeded(3901+index),shore=index===18;
 const p=level(root,s);
 for(const k of sides){
  const g=group(p);
  box(g,0xa6cbe3,k*124,-3.15,0,229,.18,shore?560:236,0,-1);
  for(let j=0;j<52;j++){
   const x=30+r()*178,z=(r()-.5)*(shore?521:215);
   const pan=cyl(g,j%4?0xd6e9f5:0xb7daef,k*x,-3.26,z,5+r()*18,1.3,4+r()*6,7);
   pan.scale.z*=.68
  }
  batch(g).range=437
 }
 // Quads follow the exact bank through the outer edges of a curve.
 const seams=group(root);
 for(let i=-10;i<=10;i++)for(const k of sides){
  const at=s+i*15.3+r()*8;
  if(at>length+68)continue;
  let a=at,x=9.1+r()*4;
  const stroke=(start,end,width)=>{
   const [a,x]=start,[b,y]=end;
   quad(seams,0x6198c4,frame(a).at(x*k,.021).toArray(),frame(b).at(y*k,.021).toArray(),
    frame(b+width).at(y*k,.021).toArray(),frame(a+width).at(x*k,.021).toArray())
  };
  for(let j=0;j<4;j++){
   const b=a+(r()-.43)*9,y=x+2+r()*3;
   stroke([a,x],[b,y],.27+r()*.47);
   if(j===2)stroke([a,x],[a+4,x-2],.21);
   a=b;x=y
  }
 }
 batch(seams).range=325
}
