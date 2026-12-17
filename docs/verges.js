// Near-ground detail for the Australian touring roads. Reuse the outbound
// geometry on the way back, especially in the blind bends at the two capes.
import {group,box,rod,cyl,quad,ball,batch,PI} from './render.js';
import {frame} from './track.js';
import {ribbonBatch,seeded,stamp} from './ribbons.js';
import {railSections,railX} from './ghan.js';
const {sin,cos,abs}=Math,both=[-1,1],ivory=0xffefd6,timber=0x965735,iron=0x294352,teal=0x13777a;
const paving={
 // [start,end,side,colour]. East coast promenades already have town-side
 // kerbs in pacific.js. The west coast route has its own Geraldton strip.
 red:[[0,174,0,0xe7c492],[934,1018,1,0xcd9266],[3428,3570,-1,0xe4b681],[7748,7996,0,0xcd9470]],
 east:[[0,234,1,0xb6896c],[1770,1964,1,0xb98762],[2202,2298,1,0xb98762],[2410,2570,-1,0xdda569],
  [2684,2804,0,0xc6ae92],[4120,4486,1,0xeed394],[5622,5790,1,0xd8ae83],
  [6096,6212,-1,0xdebd78],[6640,6802,0,0xd48058],[7256,7398,1,0xe3c88f],[7800,7996,0,0xc48b5e]],
 west:[[0,250,0,0xac735b],[284,458,0,0xd38c5b],[812,950,1,0xe9c68c],[1290,1394,1,0xe89c65],
  [1504,1590,-1,0xad7c60],[5012,5168,1,0xce8542],[7800,7996,0,0xca7849]]
};
export function precinct(root,s,x,y=0,tilt=0){
 const f=frame(s),p=f.at(x);
 const g=group(root,p.x,f.at(Math.sign(x)*8).y+y,p.z);g.rotation.y=f.yaw+tilt;
 return g
}
function lamp(col){
 const p=group(null);
 cyl(p,iron,0,3.9,0,.119,8.7,.078,7);
 cyl(p,iron,0,.37,0,.232,1.81,.186,8);
 rod(p,iron,[0,7.49,0],[1.53,8.6,0],.09,0,6);
 rod(p,ivory,[0,8.2,0],[1.65,8.55,0],.094,0,5);
 box(p,iron,1.78,8.58,0,1.34,.22,.52);
 box(p,0xffed97,1.84,8.44,0,.98,.126,.45,0,-1);
 // Two-sided street pennant with an abstract rising sun.
 box(p,iron,-.78,7.95,0,1.77,.104,.12);
 box(p,col,-.858,6.3,0,1.38,3.16,.076);
 for(const k of both){
  const face=group(p,-.85,6.31,k*.043);face.rotation.y=k<0?PI:0;
  cyl(face,0xffc847,0,.47,.007,.476,.041,.476,14,-1).rotation.x=PI/2;
  for(let i=0;i<3;i++)box(face,ivory,0,.02-.34*i,.049,1.36,.108,.04,0,-1).rotation.z=.221
 }
 return batch(p)
}
function bench(){
 const g=group(null);
 for(const k of both){
  box(g,iron,.14,.29,k*1.34,.21,.83,.19);
  box(g,iron,-.52,.834,k*1.34,.146,1.886,.12);
  box(g,iron,0,.71,k*1.34,1.11,.186,.163)
 }
 for(let i=0;i<4;i++){
  box(g,timber,-.43+i*.278,.825,0,.246,.131,3.5);
  box(g,timber,-.431,1.076+i*.21,0,.095,.192,3.51)
 }
 return batch(g)
}
function planter(){
 const p=group(null);
 box(p,0x927461,0,.32,0,1.78,.95,3.83);
 box(p,ivory,0,.84,0,1.892,.176,3.94);
 box(p,0x413332,0,.938,0,1.65,.077,3.67);
 for(let i=0;i<7;i++){
  const g=group(p,.267*sin(6*i),1.07,.45*i-1.33);
  ball(g,i%2?0x54772d:0x719336,0,.19,0,.68,.57,.65,0,5);
  for(let j=0;j<4;j++)ball(g,i%3?0xe55030:0xffbd17,.53*cos(j*1.57),.59,.5*sin(j*1.57),.18,.181,.177,0,4)
 }
 return batch(p)
}
function streets(root,data){
 const region=data.region,light=lamp(region==='red'?0xaf3719:region==='west'?0x078b91:0x1b719f);
 const plant=planter(),seat=bench();
 for(const [a,b,side,colour] of paving[region])for(const k of side?[side]:both){
  const g=ribbonBatch(root,290);
  let u=frame(a);
  for(let s=a;s<b;s+=2){
   const v=frame(s+2),band=g.between(u,v);
   band(8*k,8*k,-.21,.168,0x847b6d);
   band(8*k,8.32*k,.168,.168,ivory);
   band(8.32*k,8.67*k,.168,.168,colour);
   band(8.67*k,11.87*k,.168,.168,s%4?0xd8c2a5:0xe2ccb3);
   band(11.87*k,12.41*k,.168,.168,colour);
   band(12.41*k,12.41*k,.168,-.89,0x765652);
   if(s===a||s+2===b){
    const f=s===a?u:v;
    g.face(f.at(8*k,.168),f.at(12.41*k,.168),f.at(12.41*k,-.86),f.at(8*k,-.86),colour)
   }
   u=v
  }
  g.finish();
  for(let s=a+8+(k>0?7:0),i=0;s<b-3;s+=14,i++){
   if(data.towns.some(([d])=>abs(s-(d-41))<6)||s<35)continue;
   const f=frame(s),post=i%3===0;
   const thing=stamp(root,post?light:i%2?plant:seat,f.at(k*(post?9.21:10.86),.154),f.yaw+(k>0?PI:0),1,post?235:138);
   if(!post){
    thing.rotation.set(f.pitch,f.yaw,f.bank,'YXZ');
    thing.rotateY(k>0?PI:0)
   }
  }
 }
}
// Tufts grow in clumps. Every blade is a folded triangle with a paler
// outer edge, attached to the banked ground in a small reusable tile.
function tuft(dry,pink,r){
 const g=group(null);
 for(let t=0;t<6;t++){
  const z=t*1.07-2.6,x=.57*sin(2*t),scale=.48+r()*.69;
  for(let j=0;j<15;j++){
   const a=2.4*j,w=.117*scale,h=scale*(.34+.61*r()),d=scale*(.49+.43*r());
   const point=(f,y,s)=>[x+f*d*cos(a)+s*w*sin(a),y*h,z+f*d*sin(a)-s*w*cos(a)];
   const c=dry?[0x7f703a,0xc6a34a,0xf2c975,0xa29351,0x747337]:[0x3f6a39,0x8aab4b,0xa5bb54,0x517d45,0x76953a];
   quad(g,c[j%5],point(0,-.21,-1),point(.4,.65,1),point(1,1,0),point(.29,.52,-1));
   if(pink&&j%4===0)quad(g,j%3?0xf09fb3:0xffde6c,point(.68,.89,0),point(.92,1.36,1.3),point(1.04,1.27,-.2),point(1,.94,-.78))
  }
 }
 return batch(g)
}
function gravel(red,r){
 const g=group(null),c=red?[0x653527,0xa04b29,0xe98f51,0xc05b3b]:[0x74624b,0x87644e,0xcb9870,0xa69365];
 for(let j=0;j<25;j++){
  const x=r()*.82-.41,z=r()*6-3,w=.033+r()*.152;
  const p=(a,h)=>[x+cos(a)*w,h*w,z+sin(a)*w];
  for(let i=0;i<3;i++)quad(g,c[(j+i)%4],p(i*2.094,-.18),p((i+1)*2.094,-.18),[x,.94*w,z],[x,.94*w,z])
 }
 return batch(g)
}
function openVerge(root,data,open){
 const r=seeded(8001+data.base),region=data.region;
 const tufts=[tuft(false,false,r),tuft(true,false,r),tuft(true,true,r),tuft(false,true,r)];
 const pebbles=[gravel(false,r),gravel(true,r)];
 const towns=paving[region];
 for(let s=42;s<7980;s+=6.5+r()*5){
  if(!open(s))continue;
  const f=frame(s),red=region==='red'&&s>1690&&s<7420;
  const dry=red||region==='west'&&(s>2470&&s<3020||s>4000);
  const flowers=dry&&((s>3560&&s<4735)||(s>2500&&s<2950))||region==='east'&&s>6800;
  for(const k of both){
   if(towns.some(([a,b,i])=>(!i||k===i)&&s>a-4&&s<b+4))continue;
   const onRail=region==='red'&&railSections.some(t=>s>t.start-8&&s<t.end+8&&k*railX(t,s)>5);
   if(r()<(dry?.56:.34)){
    const g=stamp(root,pebbles[+dry],f.at(k*8.58,-.013),0,.93,74);
    g.rotation.set(f.pitch,f.yaw,f.bank,'YXZ')
   }
   if(r()<(dry?.66:.56)){
    const x=k*(onRail?9.44:9.74+r()*2.53);
    const tuft=tufts[flowers&&r()<.51?(dry?2:3):+dry],scale=.52+r()*(onRail?.31:.82);
    const g=stamp(root,tuft,f.at(x,-.062),0,scale,128);
    g.rotation.set(f.pitch,f.yaw,f.bank,'YXZ')
   }
  }
 }
}
export function verges(root,data,open){
 streets(root,data);
 openVerge(root,data,open)
}
