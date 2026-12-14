import {V,TAU,clamp,T} from './render.js';
// A repeatable fractal cloud field with a separate moon, storm and mist layer.
const surface=(w,h)=>{let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')};
function clouds(){
 const c=surface(1536,512),noise=surface(1536,512);
 let seed=23671;
 let random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 for(let n=0;n<8;n++){
  let w=12<<n,h=7<<n,cell=surface(w,h),d=cell.createImageData(w,h);
  for(let j=0;j<d.data.length;j+=4){
   d.data[j]=d.data[j+1]=d.data[j+2]=random()*255;d.data[j+3]=255;
  }
  cell.putImageData(d,0,0);noise.globalAlpha=n?(.42*Math.pow(.81,n)):1;
  noise.drawImage(cell.canvas,0,0,1536,512);
 }
 const pix=noise.getImageData(0,0,1536,512),a=pix.data;
 for(let y=0;y<512;y++)for(let x=0;x<1536;x++){
  let k=(y*1536+x)*4,n=(a[k]/255-.5)*2,alt=y/512;
  let gap=clamp(1.07-Math.abs(n+.06)*3.9);
  let bright=Math.pow(gap,3)*.32+alt**1.4*.44+n*.49;
  a[k]=12+bright*65+alt**3*48;a[k+1]=7+bright*99+alt**2*19;a[k+2]=35+bright*144+alt*41;
 }
 c.putImageData(pix,0,0);
 for(let i=0;i<680;i++){
  c.fillStyle='rgba(204,228,255,'+random()*.75+')';c.beginPath();c.arc(random()*1536,random()*399,random()*1.24,0,TAU);c.fill()
 }
 const moon=surface(512,512);
 glow(moon,256,256,256,'145,188,255',.9);
 glow(moon,256,256,136,'197,230,255',.86);
 moon.beginPath();moon.arc(256,256,90,0,TAU);moon.clip();moon.fillStyle='#e6faff';moon.fillRect(0,0,512,512);
 for(let j=0;j<350;j++){
  let x=random()*180+166,y=random()*180+166;
  moon.fillStyle='rgba(38,88,162,'+random()*.095+')';moon.beginPath();moon.arc(x,y,random()**3*16,0,TAU);moon.fill();
 }
 moon.globalAlpha=.22;moon.drawImage(noise.canvas,0,0,450,450);
 return [c.canvas,moon.canvas,noise.canvas]
}
function glow(c,x,y,r,rgb,a){
 if(r<.35||a<.01)return;
 let grad=c.createRadialGradient(x,y,0,x,y,r);
 for(let [u,v] of [[0,1],[.09,.8],[.28,.38],[.6,.12],[1,0]])grad.addColorStop(u,'rgba('+rgb+','+v*a+')');
 c.fillStyle=grad;c.fillRect(x-r,y-r,2*r,2*r)
}
function fork(w,h){
 const c=surface(w,h);
 function branch(x,y,size,l,depth){
  c.lineWidth=size;c.shadowBlur=size*4;c.shadowColor='#c4eaff';c.strokeStyle=depth?'#b2dcff':'#fff';
  let pts=[[x,y]];
  for(let i=0;i<l;i++){
   x+=h*(Math.random()-.53)*.032;y+=h*(Math.random()*.017);
   if(Math.random()<.09)x+=h*(Math.random()-.55)*.14;
   if(!depth&&Math.random()<.22)branch(x,y,size*.42,Math.random()*23,1);
   pts.push([x,y])
  }
  c.lineWidth=size;c.beginPath();for(let p of pts)c.lineTo(...p);c.stroke();
 }
 branch(w*(.22+Math.random()*.56),0,Math.max(1,h*.003),70,0);return c.canvas;
}
export function weather(back,front){
 const [cloud,moon,noise]=clouds(),bg=back.getContext('2d'),fx=front.getContext('2d');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let bolt,previous=0,seed=11,homeBolt;
 let dust=Array.from({length:205},()=>[Math.random(),Math.random(),Math.random()]);
 const P=V(),proj=new T.Matrix4();
 function paint(camera,lights,t,flash,home,boost,hit,inside){
  let w=back.width,h=back.height;
  if(w!==innerWidth||h!==innerHeight){
   w=back.width=front.width=innerWidth;h=back.height=front.height=innerHeight;bolt=null;homeBolt=null;
  }
  let dir=camera.getWorldDirection(V()),yaw=Math.atan2(dir.x,-dir.z),pan=(yaw/TAU+1)%1;
  let horizon=home?h*.416:h*(camera.fov>65?.38:.289);
  const scroll=(pan*w*2+t*1.7)%(w*2);
  bg.drawImage(cloud,-scroll,-h*.235,w*2,h*.74);bg.drawImage(cloud,2*w-scroll,-h*.235,w*2,h*.74);
  bg.fillStyle='#3e497d';bg.fillRect(0,h*.504,w,h*.5);
  let m=home?h*.56:h*.43, mx=home?w*.574:w*(.5+Math.sin(yaw*2+.66)*.82);
  let my=home?h*.119:horizon-h*.146;
  bg.drawImage(moon,mx-m/2,my-m/2,m,m);
  bg.globalAlpha=.1;bg.drawImage(noise,-(t*.004%1)*w,0,w*2,h*.43);bg.globalAlpha=1;
  if(home&&!reduced){
   homeBolt??=fork(w,h);
   bg.globalAlpha=.73;bg.drawImage(homeBolt,w*.25,0);bg.globalAlpha=1
  }
  if(flash>0&&!reduced){
   if(!bolt||previous===0)bolt=fork(w,h);
   bg.fillStyle='rgba(157,189,255,'+flash*.68+')';bg.fillRect(0,0,w,h*.57);
   bg.globalAlpha=Math.min(1,flash*2.7);bg.drawImage(bolt,0,0);bg.globalAlpha=1
  }
  previous=flash;
  fx.clearRect(0,0,w,h);fx.globalCompositeOperation='lighter';
  proj.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  for(let {pos,color,radius,energy} of lights){
   let d=pos.distanceTo(camera.position);if(d>80||d<1.2)continue;
   P.copy(pos).applyMatrix4(proj);if(P.z<0||P.z>1||Math.abs(P.x)>1.23||Math.abs(P.y)>1.32)continue;
   let x=(P.x+1)*w*.5,y=(1-P.y)*h*.5,r=Math.min(.3*h,radius*h/d);
   glow(fx,x,y,r,color,energy*clamp(1-d/82)*(.92+.07*Math.sin(t*6.1+d)));
  }
  if(!home){
   let grad=fx.createLinearGradient(0,horizon-h*.064,0,horizon+h*.103);
   grad.addColorStop(0,'rgba(128,156,255,0)');grad.addColorStop(.48,'rgba(128,161,255,.15)');grad.addColorStop(1,'rgba(87,150,228,0)');
   fx.fillStyle=grad;fx.fillRect(0,horizon-h*.064,w,h*.167)
  }
  if(!reduced&&!inside){
   fx.lineWidth=.93;fx.strokeStyle='rgba(157,203,255,.23)';fx.beginPath();
   for(let [a,b,z] of dust){
    let x=((a+t*(.16+z*.22))%1)*w,y=((b+t*(.8+z*.7))%1)*h;
    fx.moveTo(x,y);fx.lineTo(x+h*.009*z,y+h*.037*z);
   }fx.stroke();
   for(let [a,b,z] of dust.slice(0,36)){
    let x=((a+t*.016)%1)*w,y=((b+1-(t*.057%1))%1)*h;
    glow(fx,x,y,z*5,'255,86,16',.84);
   }
  }
  fx.globalCompositeOperation='source-over';
  let edge=fx.createRadialGradient(w/2,h*.52,h*.25,w/2,h*.52,Math.hypot(w,h)*.52);
  edge.addColorStop(0,'#08031600');edge.addColorStop(1,hit?'#fa364973':boost?'#22e1ff62':'#0601199c');
  fx.fillStyle=edge;fx.fillRect(0,0,w,h)
 }
 return paint;
}
