// Air-rescue team circling above the escape route, and the old lava tubes
// that are still standing beneath the ridges.
import {V,group,box,ball,cyl,rod,batch,PI,TAU} from './render.js';
import {frame,along} from './track.js';
import {escapes} from './volcano.js';
import {seeded,stamp} from './ribbons.js';
import {basalt,stone} from './lavarock.js';
const {cos,sin}=Math;
const black=0x202037,white=0xffefd3,flame=0xff522d,turquoise=0x1de8dc,glass=0x19445e;
const sides=[-1,1];
function chopper(){
 const g=group(),main=group(),tail=group();
 ball(g,flame,0,0,.15,1.03,.99,1.94,.15,11);
 ball(g,glass,0,.23,.68,.984,.812,1.49,.3,11);
 ball(g,white,0,-.38,.24,1.03,.577,1.89,.08,11);
 ball(g,flame,0,.07,-.62,1.093,1.02,1.19,.12,10);
 ball(g,black,0,1,-.3,.65,.42,1.21,.07,8);
 cyl(g,white,0,1.42,-.17,.128,.46,.132,7);
 cyl(g,black,0,1.66,-.17,.286,.14,.232,7);
 for(const i of sides){
  for(const z of [-.79,.92])rod(g,black,[i*.57,-.54,z],[i*.97,-1.21,z],.079);
  rod(g,white,[i*.97,-1.21,-1.41],[i*.97,-1.21,1.62],.084);
  rod(g,white,[i*.97,-1.21,1.62],[i*.97,-1.07,1.82],.084);
  box(g,white,i*1.075,.114,-.55,.07,.67,.21);
  box(g,white,i*1.075,.114,-.55,.07,.21,.67);
  ball(g,turquoise,i*1.047,.39,-.27,.12,.13,.17,-1,6);

  rod(g,black,[i*.997,.09,.52],[i*.58,.93,.36],.039)
 }
 rod(g,white,[0,.11,2.14],[0,.95,1.25],.047);
 ball(g,black,0,-.838,1.25,.21,.19,.24,.0,7);
 ball(g,white,0,-.846,1.37,.2,.13,.24,-1,7);
 rod(g,flame,[0,.1,-.65],[0,.91,-5],.22);
 box(g,white,0,.94,-5,.18,2.13,.45).rotation.x=-.38;
 box(g,flame,0,1.83,-5.38,.18,.44,.51);
 box(g,white,0,.56,-3.84,1.68,.076,.41);
 for(let i=0;i<4;i++){
  const p=group(main);p.rotation.y=i*PI*.5;
  box(p,black,0,0,2.54,.27,.046,5.09);
  box(p,white,0,.006,4.83,.28,.054,.32)
 }
 for(const i of sides){
  box(tail,black,0,.38*i,0,.075,.85,.106);
  box(tail,flame,0,.791*i,0,.092,.172,.124)
 }
 return [g,main,tail].map(o=>batch(o))
}
function rescueFlight(root){
 const [body,rotor,tail]=chopper();
 const g=group(root);g.moving=true;
 stamp(g,body,V(),0,1,322);
 const blades=stamp(g,rotor,V(0,1.7,-.17),0,1,322);
 const disc=stamp(g,tail,V(.17,1.16,-5.03),0,1,322);
 return (t,q)=>{
  const zone=escapes.find(([a,b])=>q.s>a-220&&q.s<b+84);
  if(!(g.visible=!!zone))return;
  const [a,b,k]=zone;
  const s=a+21+.44*(b-a)+9*cos(t*.51),f=frame(s);
  g.position.copy(f.at(-k*(6+sin(t*.58)*9),14.6));
  g.position.y=f.pos.y+15.6+2.2*sin(t*.88);
  g.rotation.set(.064*cos(t*.65),f.yaw+1.22*k+.37*sin(t*.46),.103*sin(t*.58),'YXZ');
  blades.rotation.y=t*18;
  disc.rotation.x=t*26
 }
}
function tubes(root){
 const rnd=seeded(5818);
 for(const [a,n] of [[636,8],[1326,5],[2138,3],[2785,17],[3917,6]]){
  const g=group(root),geo=stone(g);
  for(let j=0;j<n;j++){
   const s=a+j*6,f=frame(s),u=sin(PI*(j+.2)/n);
   for(const k of sides){
    const x=k*(14.06+rnd()*.8);
    const p=f.at(x);
    basalt(geo,p.x,p.y-5,p.z,4.7,21+rnd()*7+3*u,rnd()*.3,rnd);
    const upper=f.at(k*11,12);
    basalt(geo,upper.x,upper.y,upper.z,3.61,9+u*4,rnd(),rnd);
    // Glowing cracks across the insides of the cave and small basalt teeth
    // hanging from the roof. All clear the high chase camera.
    const r=along(g,s);
    box(r,black,k*8.89,12.02,0,4.38,3.72,5.7).rotation.z=-.83*k;
    const points=[f.at(x,1.1),f.at(k*10.03,4.6),f.at(k*9.92,7.16),f.at(k*8.67,10.2),f.at(k*5.47,13.67)];
    for(let i=0;i<points.length-1;i++){
     const p=points[i],q=points[i+1],dir=f.dir.clone().multiplyScalar(.25+rnd()*.55);
     geo.face(p.toArray(),p.clone().add(dir).toArray(),q.clone().add(dir).toArray(),q.toArray(),0xc32416,0xff8b10)
    }
    if(j%2===1){
     box(r,0xffb039,8.59*k,1.2,0,.28,1.71,.51,0,-1);
     box(r,0xff8721,8.53*k,6.34,0,.37,.16,5.62,0,-1)
    }
   }
   const p=f.pos;
   basalt(geo,p.x,p.y+15+rnd(),p.z,9.7,5+rnd()*6,TAU*rnd(),rnd);
   const c=along(g,s);
   box(c,0x3e2434,0,17.4,0,18.49,4.46,7);
   for(let i=0;i<6;i++){
    const h=1+rnd()*2;
    cyl(c,i%3?0x4a2636:0x752c25,(i-2.5)*2.85,16.5+(i===2||i===3?.7:-.98),0,.09,h,1.5,5)
   }
  }
  geo.bake();batch(g).range=404
 }
}
function trees(root){
 const rnd=seeded(8792);
 for(const [a,b,k] of [[42,115,-1],[717,756,-1],[865,904,1],[1525,1558,-1],[2333,2390,-1],[3102,3177,1],[3541,3577,1],[4070,4150,1]]){
  const g=group(root);
  for(let s=a;s<b;s+=6+rnd()*6){
   const f=frame(s),p=f.at(k*(10.22+rnd()*1.76));
   const t=group(g,p.x,p.y,p.z);
   t.rotation.y=rnd()*TAU;
   t.scale.setScalar(.69+rnd()*.85);
   cyl(t,0x2c1825,0,2.12,0,.47,7,.124,6);
   for(let i=0;i<6;i++){
    const j=group(t,0,1.92+.53*i,0);
    j.rotation.y=i*2.47;
    const l=.62+1.51*rnd();
    rod(j,0x321829,[0,0,0],[l,.53,0],.122,.03,5);
    rod(j,0x321829,[l,.53,0],[l+.32,1.36,0],.076,.04,5);
    if(i%3===0)ball(j,0xff4912,l+.32,1.36,0,.069,.105,.069,-1,5)
   }
  }
  batch(g).range=247
 }
}
export function mountainPass(root){tubes(root);trees(root);return rescueFlight(root)}
