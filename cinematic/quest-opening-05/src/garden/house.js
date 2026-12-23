import * as T from 'three';
import {namedPlanter} from './nameboard.js';
const V=(...p)=>new T.Vector3(...p),pi=Math.PI,tau=2*pi;
// Arching eaves and a layered cut edge break up the roof from every direction.
export function cottage(e){
 const {maps,root,scene,group,solid,mesh,box,blob,rod,stone,oak,wood,warm,iron,brass,ivory,pink,peach,leaf,pebble,sprig,rand,rnd}=e;
 const lime=solid(0xffe7bb,{normalMap:maps.sn,normalScale:new T.Vector2(.16,.16)}),sill=solid(0x886344),
  lintel=solid(0x6a3926),glass=solid(0xffd077,{emissive:0xff9425,emissiveIntensity:.63}),teal=solid(0x246555,{normalMap:maps.wn}),
  tile=solid(0xb26543),bark=solid(0x553626);
 const c=document.createElement('canvas');c.width=c.height=512;const cx=c.getContext('2d');
 cx.fillStyle='#a76c31';cx.fillRect(0,0,512,512);
 for(let i=0;i<14800;i++){
  const x=rand(-2,514),y=rand(-85,522);
  cx.strokeStyle=['#794621','#f6cb77','#df933b','#ffeda2','#693916','#d69338'][i%6];
  cx.globalAlpha=rand(.2,.77);cx.lineWidth=rand(.54,2.6);cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+rand(-5,5),y+rand(13,88));cx.stroke()
 }
 const rushes=new T.CanvasTexture(c);rushes.wrapS=rushes.wrapT=T.RepeatWrapping;rushes.colorSpace=T.SRGBColorSpace;
 const thatch=solid(0xffedc9,{map:rushes,side:T.DoubleSide,roughness:1});
 const timber=group(root,-3.88,1.27,-.3,-.06);timber.scale.set(.79,1,.88);
 function roof(g,w,d,base,h){
  for(const k of [-1,1]){
   const geo=new T.PlaneGeometry(1,1,54,24),p=geo.attributes.position,uv=geo.attributes.uv;
   for(let i=0;i<p.count;i++){
    const u=i%55/54,t=Math.floor(i/55)/24,a=u*2-1,v=Math.min(t/.865,1);
    const x=(w+.22*Math.sin(pi*v))*a;
    const wave=.14*Math.sin(2*pi*a+.34)+.076*Math.cos(3*pi*a)+.16*a*a;
    const y=base+h*(1-v)**1.19+.14*Math.sin(pi*v)+wave-.53*Math.max(0,(t-.865)/.135);
    const z=k*(d*v+.15*Math.sin(1.5*x)*v-.52*Math.max(0,(t-.94)/.06));
    p.setXYZ(i,x,y,z);uv.setXY(i,u*w*.77,1-t*h*.6)
   }
   geo.computeVertexNormals();mesh(geo,thatch,V(),g,true);
   for(let i=0;i<Math.ceil(w*23);i++){
    const a=i/(Math.ceil(w*23)-1)*2-1,x=a*w,y=base+.14*Math.sin(2*pi*a+.34)+.076*Math.cos(3*pi*a)+.16*a*a,z=k*(d+.15*Math.sin(1.5*x));
    rod(g,[x,y-.12,z],[x+rand(-.12,.12),y-rand(.39,.65),z-.26*k],.033,wood,4)
   }
   for(let j=-12;j<=12;j++){
    let x=w*j/12;
    rod(g,[x,base+h+.1,.06*k],[x+.17,base+h-.67,.76*k],.033,oak,5)
   }
  }
  for(let j=-12;j<12;j++){
   let x=w*j/12,dy=.11*Math.sin(x+.16);
   rod(g,[x,base+h+dy,0],[x+w/12,base+h+.11*Math.sin(x+w/12+.16),0],.21,thatch)
  }
 }
 function windows(g,x,y,z,wide=1.34,h=1.47,named=false){
  const o=group(g,x,y,z);
  box(o,0,0,.034,wide+.29,h+.26,.19,lintel);box(o,0,0,.15,wide,h,.105,glass);
  for(let j=-1;j<=1;j++)box(o,j*wide/3.4,0,.23,.044,h,.069,bark);
  for(let j of [-1,1]){
   box(o,0,j*h*.17,.23,wide,.05,.07,bark);
   const x=j*(wide/2+.35);box(o,x,0,.02,.37,h+.03,.135,teal);
   for(let k of [-1,1])box(o,x,k*.47,.11,.39,.076,.077,oak);
   rod(o,[x-.135,-.47,.12],[x+.135,.47,.12],.049,oak)
  }
  box(o,0,-h/2-.14,.18,wide+.56,.17,.44,stone);
  if(named)namedPlanter(e,o,-h/2);
  else box(o,0,-h/2-.23,.44,wide+.27,.31,.39,sill);
  for(let j=0;j<8;j++)sprig(o,(j/7-.5)*wide,-h/2+.018,.51,.96)
 }
 function porch(g,x,z){
  const o=group(g,x,0,z);
  box(o,0,1.23,0,1.68,2.52,.15,lintel);box(o,0,1.22,.076,1.39,2.34,.115,teal);
  for(let j=-3;j<=3;j++)box(o,j*.195,1.13,.14,.017,2.22,.036,oak);
  for(let k of [-1,1]){
   box(o,.97*k,1.4,.81,.14,2.83,.15,oak);
   rod(o,[k*.97,2.09,.8],[k*.41,2.78,.8],.062,wood);
   for(let j=0;j<9;j++)sprig(o,.97*k+.08*Math.sin(j),j*.27+.3,.93,.77);
   box(o,.94*k,2.06,.16,.24,.36,.22,warm);box(o,.94*k,2.28,.16,.33,.13,.3,iron)
  }
  box(o,0,2.82,.49,2.54,.21,1.42,teal).rotation.x=.21;
  for(let j=-6;j<=6;j++)sprig(o,j*.193,2.82,1.23,1.12);
  mesh(new T.TorusGeometry(.29,.067,8,24),brass,V(0,1.79,.18),o,true);
  const glassO=mesh(new T.CircleGeometry(.24,18),glass,V(0,1.79,.20),o,true);
  blob(o,.42,1.11,.22,.092,.094,.1,brass);box(o,0,.08,.54,1.92,.19,1.24,stone)
 }
 box(timber,0,1.23,0,10.26,4.54,6.26,lime);
 box(timber,0,.02,0,10.64,1.12,6.46,stone);
 for(let k of [-1,1]){
  const face=group(timber,0,0,k*3.15,k===1?0:pi);
  porch(face,-.21,0);windows(face,3.21,1.81,0,1.67);windows(face,-3.29,1.79,0,1.4);
  for(let x of [-5.13,-1.72,1.65,5.12])box(face,x,1.84,.01,.19,3.36,.21,oak);
  box(face,0,3.13,.04,10.54,.25,.29,oak);
  const end=group(timber,k*5.12,0,0,k*pi/2);
  const shape=new T.Shape();shape.moveTo(-3.19,2.92);shape.lineTo(0,6.95);shape.lineTo(3.19,2.92);shape.closePath();
  mesh(new T.ExtrudeGeometry(shape,{depth:.15,bevelEnabled:false}),lime,V(),end,true);
  box(end,0,3.18,.13,6.49,.22,.23,oak);
  for(let side of [-1,1]){
   const gardenWindow=k===1&&side===-1;
   if(gardenWindow)windows(end,-1.67,1.90,.06,1.62,1.47,true);
   else windows(end,side*1.56,1.82,.06,1.37);
   rod(end,[side*3.31,3.09,.22],[0,6.97,.22],.156,oak);
   rod(end,[0,3.19,.22],[side*1.63,4.85,.22],.113,oak);
   box(end,side*2.94,1.72,.16,.23,3.14,.19,oak)
  }
  mesh(new T.TorusGeometry(.82,.135,9,35),teal,V(0,4.61,.42),end,true);
  mesh(new T.CircleGeometry(.79,28),glass,V(0,4.61,.39),end,true);
  for(let j=0;j<4;j++)box(end,0,4.61,.5,.073,1.46,.1,wood).rotation.z=j*pi/4;
  for(let j=0;j<62;j++){
   const y=rand(.63,3.52),x=rand(2.56,3.24);
   sprig(end,x,y,.26+rand(0,.14),.86)
  }
 }
 roof(timber,5.86,3.91,3.52,3.7);
 // Stacked handmade chimney bricks and honey-coloured clay pots.
 const chimney=group(timber,-2.54,0,.66);
 box(chimney,0,6.39,0,1.15,3.71,1.06,stone);
 for(let j=0;j<11;j++)for(let k of [-1,1]){
  box(chimney,k*.3,6.22+.19*j,.545,.58,.16,.06,j%3?tile:lintel);box(chimney,.57,6.22+.19*j,k*.26,.09,.16,.497,j%2?tile:lintel)
 }
 box(chimney,0,8.29,0,1.43,.31,1.31,wood);
 for(let k of [-1,1]){
  mesh(new T.CylinderGeometry(.19,.235,.76,12),tile,V(k*.33,8.8,0),chimney,true);
  mesh(new T.CylinderGeometry(.244,.22,.16,12),lintel,V(k*.33,9.15,0),chimney,true)
 }
 const origin=scene.worldToLocal(chimney.localToWorld(V(.33,9.22,0))),clouds=[];
 const fade=document.createElement('canvas');fade.width=fade.height=64;
 const f=fade.getContext('2d'),grad=f.createRadialGradient(32,32,0,32,32,32);grad.addColorStop(0,'#fff');grad.addColorStop(1,'#fff0');f.fillStyle=grad;f.fillRect(0,0,64,64);
 const cloud=new T.CanvasTexture(fade);
 for(let i=0;i<17;i++){let p=new T.Sprite(new T.SpriteMaterial({map:cloud,color:0xffeddb,transparent:true,depthWrite:false}));scene.add(p);clouds.push(p)}
 return t=>clouds.forEach((p,i)=>{
  const u=(t*.21+i/17)%1;p.position.copy(origin).add(V(-5*u*u+.13*Math.sin(i+u*7),u*5,.4*Math.sin(3*u+i)));p.scale.setScalar(.68+3.11*u);p.material.opacity=.3*(1-u)
 })
}
