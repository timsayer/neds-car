// A fictional fan stop in the neighbourhood. No residential pin, number,
// photograph or uploaded texture. Both appearances share the same models.
import {box,group,cyl,rod,ball,batch,clamp} from './render.js';
import {frame,along,separation} from './track.js';
import {sign} from './roadsigns.js';
import {couple} from './wavers.js';
import {bulldog,poster} from './logan.js';

const gridStop=20.2;
const navy=0x142c50,coral=0xe43a60,ivory=0xfff9df,lemon=0xffcc33;
function fans(city,s,scale,start){
 const p=along(city.root,s,-10.91,.245);
 p.name=start?'Start and finish crowd':'Friends on the pavement';
 const stage=group(p);
 stage.scale.setScalar(scale);stage.moving=true;
 const wave=couple(stage),dog=group(stage,0,.015,.24);
 dog.scale.setScalar(1.38);
 const wag=bulldog(dog);
 city.events.push((t,q)=>{
  const d=separation(q.s,s);
  // The start group is just beyond the finish arch, clear from both sides.
  stage.visible=Math.abs(d)<164;
  if(!stage.visible)return;
  // Face the arriving player, then turn to cheer the parked karts as
  // the finish camera rotates to look back through the gantry.
  const angle=clamp((9-d)/21);
  stage.rotation.y=.65+1.94*angle*angle*(3-2*angle);
  wave(t);wag(t)
 })
}
function ribbons(p){
 for(const side of [-1,1]){
  const root=group(p,side*2.89,1.55,.05);
  for(let j=0;j<3;j++){
   const x=(j-1)*.67,y=2.29+(j===1?.75:0),z=(j-1)*.14;
   const paint=[coral,lemon,0x1dd4b3][j];
   rod(root,ivory,[0,0,0],[x,y-.38,z],.019,0,5);
   ball(root,paint,x,y,z,.42,.54,.42,.23,11);
   cyl(root,paint,x,y-.51,z,.077,.115,.032,6);
   ball(root,ivory,x-.138,y+.24,z+.33,.068,.108,.034,0,7)
  }
 }
 batch(p);p.range=136
}
function invitation(city,s){
 const p=along(city.root,s,-12.28,.241);
 p.name='House sign';p.rotation.y+=.46;
 const trim=group(p);
 for(const side of [-1,1]){
  box(trim,navy,side*2.42,1.87,-.1,.21,3.74,.24);
  box(trim,lemon,side*2.42,.4,-.1,.28,.34,.32)
 }
 box(trim,ivory,0,3.24,-.19,7.41,3.42,.24);
 box(trim,navy,0,3.24,-.07,7.29,3.33,.19);
 batch(trim);trim.range=218;
 const label=city.data.greeting;
 const board=sign(p,label==="Edd & Marta’s House"?"EDD & MARTA'S\nHOUSE":label,7.18,3.23,0x07524d,ivory);
 board.position.set(0,3.24,.04);board.range=214
}
function billboard(city,s,side,variant){
 const p=along(city.root,s,side*16.88,.2);
 p.name='Logan '+(variant+1);
 p.rotation.y-=side*.41;
 const panel=group(p,0,6.75,0);
 panel.scale.setScalar(1.53);
 const frame=group(panel);
 for(const k of [-1,1]){
  box(frame,navy,k*2.98,-3.6,-.41,.28,2.85,.3);
  box(frame,ivory,k*2.98,-3.43,-.39,.31,.42,.33);
  box(frame,lemon,0,k*2.52,-.16,9.35,.12,.22)
 }
 box(frame,navy,0,0,-.32,9.44,5.38,.36);
 box(frame,ivory,0,0,-.14,9.13,5.12,.064);
 batch(frame);frame.range=220;poster(panel,variant)
}
export function posterSites(data){
 const stop=name=>data.stops.find(a=>a.name===name).s;
 return [{s:stop('Jezioro Maltańskie')+25,side:-1},{s:stop('Las Golęciński')-125,side:1}]
}
function flags(city){
 const barrier=along(city.root,gridStop,-13.51,.23);
 for(const k of [-1,1]){
  const mast=group(barrier,0,0,k*4);
  cyl(mast,navy,0,2.42,0,.048,4.84,.048,7);
  ball(mast,lemon,0,4.89,0,.115,.115,.115);
  // Tall red and white race pennants with a swallow-tail hem.
  for(let j=0;j<10;j++){
   const z=k*(j+.5)*.104,drop=Math.abs(j-4.5)*.083;
   const x=Math.sin(j*.55)*.096;
   for(const i of [0,1])box(mast,i?0xd92248:0xfffbee,x,4.07-i*1.315-drop*(i?.5:0),z,.047,1.33+i*drop,.117)
  }
 }
 for(let i=-6;i<=6;i++){
  box(barrier,i%2?0x1068ab:ivory,0,.48,i*.92,.17,.85,.94)
 }
 box(barrier,navy,0,.945,0,.2,.09,12.1);
 batch(barrier);barrier.range=176
}
export function supporters(city){
 const {data}=city;
 flags(city);
 const home=data.greetingS;
 fans(city,gridStop,1.53,true);
 fans(city,home,1.64,false);
 invitation(city,home+7.46);
 const party=along(city.root,home+1.85,-13.15,.234);party.rotation.y=1.34;
 ribbons(group(party));
 posterSites(data).forEach(({s,side},i)=>billboard(city,s,side,i))
}
// A short close-up during the existing countdown. The normal driving
// camera is back before the lights change. This never adds race time.
export function welcomeShot(camera,time,practice,look){
 const n=clamp((time-(practice?.49:1.45))/(practice?.57:.86));
 if(n>=1)return;
 const blend=n*n*(3-2*n);
 const f=frame(gridStop),stage=f.at(-10.91,1.79);
 const from=f.at(-7.21,2.08).addScaledVector(f.dir,-4.65);
 const target=stage.addScaledVector(f.right,.22);
 camera.position.lerp(from,1-blend);
 camera.position.y+=10*blend*(1-blend);
 camera.lookAt(target.lerp(look,blend));
 camera.fov+=(52-camera.fov)*(1-blend)
}
