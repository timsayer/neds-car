import {T,V,PI,TAU,group,box,ball,cyl,rod,batch,quad,faces,shade,clamp,ring} from './render.js';
import {frame,length,bend,along,d2} from './track.js';
import {skull,wing,encounters} from './monsters.js';
let seed=93106;
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(rand()*a.length)];
const brick=0x39304a,stone=0x696079,dust=0x81788c,roof=0x17112a,black=0x0b0715,rust=0x773351,wood=0x281725,light=0xffa329,ember=0xff5821,both=[-1,1];
function tree(p,x,z,size){
 let q=group(p,x,0,z);q.rotation.y=rand()*TAU;q.scale.setScalar(size);
 function split(a,b,r,n){
  const dir=b.clone().sub(a),obj=cyl(q,n>1?wood:black,...a.clone().lerp(b,.5).toArray(),r,dir.length()+r*.23,n?r*.62:.004,6,0);
  obj.quaternion.setFromUnitVectors(V(0,1,0),dir.normalize());
  if(!n)return;
  for(let s of both){
   let c=dir.clone().multiplyScalar(.44+.35*rand());
   c.x+=s*dir.length()*(rand()*.58+.24);c.z+=dir.length()*(rand()-.5);
   c.y+=dir.length()*(rand()-.35)*.73;
   split(b,c.add(b),r*(s>0?.54:.68),n-1)
  }
 }
 split(V(0,-.14,0),V(.45-rand(),2.9,0),.53,4);
 for(let i=0;i<4;i++)split(V(0,1,0),V(Math.cos(i*1.61)*1.66,.03,Math.sin(i*1.61)*1.61),.206,0)
}
function grave(p,x,z,h){
 let q=group(p,x,0,z);q.scale.setScalar(h);q.rotation.y=rand()*2.6;q.rotation.z=(rand()-.5)*.47;
 box(q,brick,0,.135,0,1.13,.27,.723);
 if(rand()<.45){
  box(q,stone,0,1,0,.292,1.91,.327);box(q,stone,0,1.435,0,1.14,.294,.342);
 }else{
  box(q,stone,0,.783,0,.886,1.27,.357);
  cyl(q,stone,0,1.4,0,.447,.357,.447,12,0).rotation.x=PI/2;
  for(let s of both){
   box(q,brick,0,1.194,s*.185,.097,.716,.042);
   box(q,brick,0,1.292,s*.189,.434,.092,.043);
   for(let j=0;j<2;j++)box(q,brick,0,.68-j*.15,s*.18,.483-j*.115,.036,.014);
  }
 }
}
function pumpkin(g,x,z,h,yaw){
 let p=group(g,x,.44*h,z);p.rotation.y=yaw;p.scale.setScalar(h);
 for(let j=0;j<8;j++){
  let a=j*TAU/8;ball(p,j%2?0xec4d08:0xcc3309,.246*Math.cos(a),0,.246*Math.sin(a),.302,.46,.302,.037,8)
 }
 cyl(p,0x5c4035,0,.526,0,.087,.247,.048,6).rotation.z=-.24;
 for(let s of both){
  faces(p,0xffef43,[[s*.066,.061,.565],[s*.339,.217,.466],[s*.27,-.017,.512]],[0,1,2]);
  faces(p,0xffc42f,[[s*.415,-.054,.429],[s*.29,-.111,.532],[s*.206,-.26,.456],[s*.049,-.194,.536],[0,-.074,.563],[s*.157,-.137,.547]],[0,1,2,1,2,5,5,2,3,5,3,4]);
 }
}
function turret(p,x,z,h,r){
 let q=group(p,x,0,z);
 cyl(q,brick,0,h/2,0,r,h,r*.84,9,0);
 for(let u of [.28,.586,.95,1])cyl(q,stone,0,u*h,0,r*1.024,h*.041,r*1.024,9,0);
 cyl(q,roof,0,1.301*h,0,r*1.21,h*.639,.038,9,0);
 cyl(q,black,0,1.61*h,0,.089,2.4,.014,5,0);
 for(let j=0;j<8;j++){
  let a=group(q);a.rotation.y=j*TAU/8;
  for(let y of [.41,.76]){
   let win=rand()>.4?light:rust;
   box(a,win,0,h*y,r*.901,r*.217,h*.144,r*.128,0,-1);
   box(a,roof,0,h*y,r*.98,r*.278,.089,.09);
  }
 }
}
function castle(scene,x,z,yaw,scale){
 let q=group(scene,x,0,z);q.rotation.y=yaw;
 let p=group(q);p.scale.setScalar(scale);
 for(let i=-2;i<=2;i++){
  let h=[9,14,20,12,7][i+2];
  turret(p,i*4,Math.abs(i)*2,h,2.3);
 }
 box(p,roof,0,4.6,2.5,18,9.2,5.5);
 for(let i=0;i<9;i++)box(p,brick,i*1.9-7.65,9.6,4.81,1.14,1.83,1.18);
 for(let i=-3;i<=3;i++){
  box(p,i%2?light:ember,i*1.41,6.65,5.29,.495,2,.22,0,-1);
  box(p,roof,i*1.41,6.65,5.431,.572,.09,.12)
 }
 batch(q)
}
function gate(scene,s,hero){
 let q=along(scene,s);
 for(let side of both){
  let a=group(q,7.79*side,0,0);
  box(a,brick,0,3.42,0,1.32,6.84,1.57);
  for(let h of [.282,1.24,4.31,6.8])box(a,stone,0,h,0,1.599,.298,1.82);
  cyl(a,roof,0,8.37,0,1.24,2.99,.014,4).rotation.y=PI/4;
  box(a,light,0,5.4,.81,.37,1.26,.106,0,-1);
  rod(q,brick,[side*7.54,3.25,0],[side*4.83,6.02,0],.412);
  for(let i=0;i<6;i++){
   let x=side*(1.43+i*.886);
   cyl(q,black,x,6.896,0,.38,1.51-i*.069,0,4);
   cyl(q,ember,x,5.465,0,.001,.63,.219,5,-1)
  }
 }
 box(q,brick,0,6.139,0,15.68,1.015,1.38);
 box(q,rust,0,6.62,0,15,.145,1.493);
 box(q,ember,0,5.731,0,14.6,.058,1.493,0,-1);
 skull(q,0,6.326,.697,2.895,0xff1608);
 if(hero){
  const back=group(q);back.rotation.y=PI;
  skull(back,0,6.326,.697,2.895,0xff1608);
  for(let side of both){const m=wing(back,side,3.76);m.position.set(side*.84,6.352,.16)}
 }
 for(let s of both){let m=wing(q,s,3.76);m.position.set(s*.84,6.352,.16)}
 if(hero)for(let i=0;i<20;i++)for(let j=0;j<3;j++)box(q,(i+j)%2?0xdbbda1:0x151227,-5.51+i*.58,.018,(j-1)*.58,.582,.008,.582,0,-1);
 batch(q)
}
export function darkWorld(scene){
 const lights=[];
 function glow(p,x,y,z,radius,energy=.5,color='255,82,8'){
  lights.push({pos:p.localToWorld(V(x,y,z)),color,radius,energy})
 }
 let N=Math.round(length/4)*2,step=length/N;
 const g0=group(scene);
 for(let x=-130;x<380;x+=25)for(let z=-275;z<210;z+=25)quad(g0,0x181327,[x,-.15,z],[x+25,-.15,z],[x+25,-.15,z+25],[x,-.15,z+25]);
 batch(g0);
 let g;
 for(let j=0;j<N;j++){
  if(j%12===0){g=group(scene);g.range=163}
  let s=j*step,a=frame(s),b=frame(s+step);
  function strip(x1,x2,h1,h2,c){return quad(g,c,a.at(x1,h1).toArray(),a.at(x2,h2).toArray(),b.at(x2,h2).toArray(),b.at(x1,h1).toArray())}
  for(let side of both){
   for(let k=0;k<4;k++){
    let t=k*1.5*side;
    let brightness=Math.max(0,Math.cos((j+.5)*TAU/8))**2;
    let base=0x201f35+(k%2?0x030309:0x010106)+Math.floor(k*k*brightness*2)*0x020100;
    let road=strip(t,t+side*1.5,0,0,base);road.gloss=-1.25;
   }
   strip(side*5.61,side*5.776,.012,.012,0xf9ab61);
   strip(side*6,side*6.604,0,.094,j%2?0x9f3211:0x281832);
   strip(side*6.604,side*6.805,.094,.017,j%2?0xff7518:0x694283);
   strip(side*6.805,side*8.173,.017,0,0x28192f);
   strip(side*8.13,side*8.13,0,.62,j%3?brick:0x31273e);
   strip(side*8.13,side*8.48,.62,.62,stone);
   strip(side*8.105,side*8.105,.42,.465,j%4===0?light:rust);
   const edge=along(g,s,side*8.313);
   if(j%2===0){
    box(edge,brick,0,.644,0,.44,1.35,.471);box(edge,stone,0,1.36,0,.57,.14,.564);
    cyl(edge,black,0,1.62,0,.24,.479,0,4);
   }
   if(j%8===0){
    let lamp=along(g,s,side*8.41);
    cyl(lamp,black,0,2.05,0,.11,4.1,.065,7);
    rod(lamp,black,[0,4.01,0],[-side*1.15,3.974,0],.062,0,6);
    rod(lamp,black,[0,3.33,0],[-side*.83,4,0],.055,0,5);
    let x=-side*1.078;
    cyl(lamp,black,x,3.795,0,.406,.452,.035,4);
    cyl(lamp,0xffc755,x,3.288,0,.201,.611,.279,6,-1);
    cyl(lamp,rust,x,2.954,0,.238,.107,.278,6);
    for(let t of both)box(lamp,black,x+.173*t,3.283,.163,.027,.625,.038);
    glow(lamp,x,3.28,0,2.259,.69);
   }
   if(j%5===2){
    let h=.68+rand()*.79,x=side*7.34;
    let o=along(g,s,x);
    pumpkin(o,0,0,h,-side*.534);glow(o,0,h*.49,0,h*1.56,.386);
   }
   if(j%2===0&&j%8<5){
    for(let t=0;t<5;t++){
     let f=along(g,s+t*.787,side*8.591);
     box(f,black,0,1.173,0,.067,1.417,.067);
     cyl(f,black,0,1.928,0,.114,.32,.002,4,0);
    }
    box(along(g,s+step,side*8.591),black,0,1.347,0,.074,.068,4.15)
   }
   if(j%5===1&&bend(s)*side<-.016){
    let q=along(g,s,side*8.16,1.318);q.rotation.y-=side*.89;
    box(q,black,0,0,0,2.715,1.316,.159);
    for(let u of both)for(let v of both)box(q,0xff8621,u*.617,v*.227,.091,.698,.216,.041,0,-1).rotation.z=side*v*.715;
   }
  }
  if(j%12===11||j===N-1)batch(g)
 }
 for(let s=0;s<length;s+=17){
  let decor=group(scene);decor.range=124;
  for(let z of both){
   let {x,z:zz}=frame(s).at(z*(13.5+rand()*7));
   if(d2(x,zz)>144)tree(decor,x,zz,.837+rand()*.69);
   for(let i=0;i<9;i++){
    const pos=frame(s+rand()*17).at(z*(10.43+rand()*25));
    if(d2(pos.x,pos.z)>94)grave(decor,pos.x,pos.z,.76+rand()*.984)
   }
  }batch(decor);
 }
 for(let a of [[43,34,-2.4,.83],[-49,-78,.7,1.35],[65,-173,0,1.4],[116,-98,0,1.15],[201,-98,3,.96],[242,58,-1,1.2],[95,-5,2,1.1],[-49,61,2,1.3]])castle(scene,...a);
 for(let s of [14,229,510,738,951])gate(scene,s,s===14);
 let flock=[];
 for(let j=0;j<14;j++){
  let base=group(scene),w=[];
  for(let s of both){
   let q=group(base);
   faces(q,black,[[0,0,0],[s*.386,.27,.12],[s*.847,.31,.12],[s*.555,-.032,0],[s*.42,.045,0],[s*.22,-.157,0]],[0,1,4,1,2,4,2,3,4,0,4,5]);
   batch(q);w.push(q);
  }
  flock.push({base,w});
 }
 crypt(scene);let meet=encounters(scene);
 return {lights,update(t,q,home,first,play,fx){
  meet(t,q,home,first,play,fx);
  flock.forEach(({base,w},i)=>{
   let k=t*1.9+i*2.39;
   let f=frame(q.s+(home?-19-i:20+i*1.51));
   base.position.copy(f.at(home?11+i*.76+6*Math.sin(k*.19):Math.sin(k*.44)*8,home?4.6+Math.sin(k)*1.7:5+Math.sin(k)*1.824));
   base.rotation.y=f.yaw+(home?.64:0);
   for(let j=0;j<2;j++)w[j].rotation.z=(j?1:-1)*Math.sin(k*6.5)*.72;
  })
 }};
}
// Ribbed stone vault over the downhill run. Each course follows the bend.
function crypt(scene){
 let wall=group(scene);wall.range=148;
 const arch=(f,j,y=0)=>f.at(Math.sin(j*PI/12)*8.74,3.54+Math.cos(j*PI/12)*4.94+y).toArray();
 for(let i=0;i<18;i++){
  let s=426+i*4,a=frame(s),b=frame(s+4);
  for(let t of both){
   quad(wall,0x1d142e,a.at(8.69*t).toArray(),a.at(8.69*t,3.59).toArray(),b.at(8.69*t,3.59).toArray(),b.at(8.69*t).toArray());
   let q=along(wall,s,7.972*t);
   box(q,brick,0,2.132,0,.847,4.301,.709);
   box(q,stone,0,3.759,0,1.099,.235,1.028);
   if(i%2)skull(q,-t*.42,2.28,.29,1.052,ember).rotation.y=-t*.78
  }
  for(let j=-6;j<6;j++){
   quad(wall,i%2?0x191022:0x1c112d,arch(a,j),arch(a,j+1),arch(b,j+1),arch(b,j));
   rod(wall,0x51375b,arch(a,j,-.139),arch(a,j+1,-.139),.227,.044,6);
   if(i%3===0)rod(wall,0xfb5517,arch(a,j,-.372),arch(a,j+1,-.372),.047,-1,5)
  }
 }
 batch(wall)
}
