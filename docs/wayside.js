import {highwayTown,dryPlain} from './highwayland.js';
import {arcticLandscape} from './arcticterrain.js';
// A small set of instanced meshes for the scenery between landmarks.
import {group,ball,box,cyl,quad,rod,batch,shade,TAU,PI,V} from './render.js';
import {stamp,seeded} from './ribbons.js';
import {frame,bend} from './track.js';
const all=[-1,1],clay=0x874632,sand=0xd7975d,white=0xfff9de;
const atlas={};
function prop(key,build){
 if(!atlas[key]){
  const g=group(null);
  build(g);atlas[key]=batch(g)
 }
 return atlas[key]
}
function model(name,k){
 return prop(name+k,p=>{
  const r=seeded(497*name.charCodeAt(0)+k);
  const bark=0x644135;
  function leaves(x,y,z,s,c,d=1){ball(p,c,x,y,z,s,s*d,s*.91,0,7)}
  function branch(a,b,w){rod(p,bark,a,b,w,0,6)}
  if(name==='yucca'){
   // Branched Mojave yuccas. Each crown is a rosette of narrow, pointed leaves.
   const h=2.4+r()*1.7;
   cyl(p,0x795139,0,h/2-.54,0,.38,h+1.1,.23,7);
   for(let j=0;j<4;j++){
    const a=j*2.4,x=j?Math.cos(a)*(1.2+r()):0,z=j?Math.sin(a)*(1+r()):0,y=h+.7+(j?r():1.9);
    branch([0,h*.7,0],[x,y-1.21,z],.24);
    branch([x,y-1.21,z],[x,y,z],.18);
    for(let w=0;w<17;w++){
     const t=w*2.4+1,u=Math.sin(t),v=Math.cos(t),rise=1.1-w*.091;
     const tip=[x+u*(1.1-.58*rise),y+rise,z+v*(1.1-.58*rise)];
     quad(p,[0x768433,0x566e3e,0x9d9f37][w%3],[x-.17*v,y-.12,z+.17*u],[x+.17*v,y-.12,z-.17*u],tip,tip)
    }
   }
   shade(p,0,.16,.3,2,1.6,.26)
  }else if(name==='fir'||name==='snow'){
   const wintry=name==='snow';
   cyl(p,bark,0,2,0,.45,6,.24,7);
   for(let j=0;j<4;j++){
    const y=j*1.9+3,w=3-.47*j;
    cyl(p,[0x124e51,0x216354,0x19665e,0x428854][j],0,y,0,w,4,.13,8);
    if(wintry)cyl(p,0xe6fbff,0,y+.46,0,w*.91,3.61,.07,8)
   }
  }else if(name==='tree'||name==='acacia'||name==='gum'||name==='autumn'){
   const flat=name==='acacia',gum=name==='gum';
   const pal=flat?[0x7d8c31,0x5a762d,0x989f37]:gum?[0x4e7360,0x688454,0x8a9d74]:
     name==='autumn'?[0xd16522,0xffb723,0xe48c27]:[0x307b45,0x5fa53b,0x86b740];
   cyl(p,gum?0xaaa18c:bark,0,2,0,.52,6,.33,7);
   for(let i=0;i<5;i++){
    const angle=i*2.4,j=i===4?0:flat?3.4:1.9;
    const x=Math.sin(angle)*j,y=(flat?6:gum?8:6)+r()*1.5+(i===4?flat?1:2:0),z=Math.cos(angle)*j;
    branch([0,2+r()*2,0],[x,y,z],.24);
    leaves(x,y,z,2.5+r(),pal[(i+k)%3],flat?.34:gum?.65:1)
   }
  }else if(name==='palm'){
   for(let i=0;i<8;i++)cyl(p,bark,i*i*.025,i+.4,0,.44-i*.018,1.4,.31-i*.017,7);
   for(let i=0;i<12;i++){
    const a=i*2.4,l=3+r()*2,h=8.6+r()*2;
    const v=(s,y,x)=>[1.45+l*s*Math.cos(a)+Math.sin(a)*x,y,l*s*Math.sin(a)-Math.cos(a)*x];
    for(let j of all)quad(p,j===1?0x278357:0x61ac37,v(0,8,0),v(.4,h,0),v(1,h-2.5,0),v(.55,h-.7,j*.76))
   }
  }else if(name==='scrub'||name==='bush'||name==='rock'){
   const pal=name==='bush'?[0x448744,0x85aa4a,0x789738]:name==='rock'?[0x807877,0x726864,0xab9b92]:[0x9d963d,0xbfb34f,0x84943f];
   for(let a=0;a<4;a++){
    const j=cyl(p,pal[(k+a)%3],r()*2-1,.23,r()*2-1,.7+r(),.65+r(),.53,6);
    j.rotation.z=r()-.5
   }
  }else if(name==='grass'){
   for(let i=0;i<14;i++){
    const x=r()*3-1.5,z=r()*3-1.5;
    quad(p,k?0xffd344:0x9ab738,[x,0,z],[x+.2,0,z],[x+.38,r()+.48,z-.2],[x+.22,.52,z-.24])
   }
  }else if(name==='cliff'){
   for(let i=0;i<5;i++){
    const x=r()*12-6,z=r()*12-6,h=11+r()*24;
    for(let j=0;j<5;j++){
     const w=7-j*.62;
     const q=cyl(p,[0x993f2e,0xc55e38,0xa74d32,0xe9884f,0xf8a963][j],x,h*(j+.5)*.2-1,z,w,h*.21,w-.53,7);
     q.rotation.y=i
    }
   }
  }else if(name==='pinnacle'||name==='mesa'||name==='hill'||name==='dune'){
   const mesa=name==='mesa',hill=name==='hill',rock=name==='pinnacle',dune=name==='dune';
   const c=mesa?[0x8d453b,0xaf5438,0xdd7e50,0xf39c5c]:hill?[0x477559,0x548355,0x699452,0x80a749]:
     rock?[0x536083,0x536988,0x73869c,0xa1b7c4]:[0xdd9345,0xe5a957,0xf8c669,0xffdb86];
   const n=11,points=[];
   for(let i=0;i<n;i++){
    const a=i*TAU/n,w=45+r()*26,h=r()*8;
    points.push([0,.38,.68,.82,1].map((t,j)=>{
     const scale=(mesa?1-t*.64:dune?1-t*.93:1-t)*(1+r()*.1);
     return [Math.cos(a)*w*scale+12*t*t,t*(rock?124:mesa?87:dune?31:49)+(j==4?0:h)-14,Math.sin(a)*w*scale]
    }))
   }
   for(let i=0;i<n;i++){
    const a=points[i],b=points[(i+1)%n];
    for(let j=0;j<4;j++){
     const col=rock&&j>1?(j===2?0xbdcfe0:0xf4fbff):c[j];
     quad(p,col,a[j],b[j],b[j+1],a[j+1]).gloss=.01
    }
    quad(p,c[0],a[0],b[0],[b[0][0],-165,b[0][2]],[a[0][0],-165,a[0][2]]).gloss=.01;
    if(mesa||dune)quad(p,c[3],a[4],b[4],[12,a[4][1],0],[12,a[4][1],0])
   }
  }else if(name==='tower'||name==='block'){
   const high=name==='tower',h=(high?36:8)+r()*(high?58:15),w=high?21:11;
   const walls=high?[0x273b5a,0x2a5372,0x574d65,0x536987]:[0xffd4a7,0xb46341,0xe9a67c,0xeedbbf];
   box(p,walls[k],0,h/2-64,0,w,h+128,w);
   box(p,0x344054,0,h,0,w+.6,.78,w+.6);box(p,0x596073,0,h+.7,0,w/2,2,w*.6);
   for(let y=3;y<h-1;y+=high?4.8:3.65)for(let i of all){
    const glass=r()>.75?0xffcf77:high?0x81c8df:0x406477;
    box(p,glass,i*(w*.5+.02),y,0,.16,high?2.4:1.8,w-1);
    box(p,glass,0,y,i*(w*.5+.02),w-1,high?2.4:1.8,.16)
   }
   for(let i of all)for(let j=-1;j<=1;j++){
    box(p,walls[k],i*(w*.5+.11),h*.5,j*w*.25,.19,h,.5);
    box(p,walls[k],j*w*.25,h*.5,i*(w*.5+.11),.5,h,.19)
   }
  }else if(name==='pole'){
   cyl(p,bark,0,4.4,0,.18,9.4,.11,6);box(p,bark,0,8.3,0,2.6,.2,.2);
   for(let i of [-1,0,1])cyl(p,white,i,8.54,0,.13,.4,.1,6)
  }else if(name==='lamp'){
   cyl(p,0x41495b,0,4.5,0,.19,10,.11,8);rod(p,0x41495b,[0,9.4,0],[1.8,10,0],.11);
   box(p,0x313c4b,2.25,10,0,1.76,.36,.6);
   box(p,0xffea96,2.25,9.76,0,1.3,.15,.46,0,-1)
  }else if(name==='farm'){
   box(p,k%2?0x903c2e:0xffebbd,0,2.2,0,8,6,13);
   for(let j of all){
    box(p,0x404959,j*2.22,6.5,0,5.7,.45,14).rotation.z=-j*.54;
    box(p,white,j*2.6,2.5,6.54,1.41,1.8,.19);
    for(let i=-1;i<=1;i++)box(p,0x3e5969,j*4.06,2.65,i*3,.2,1.47,1.6)
   }
   box(p,0x593232,0,1.7,6.58,2.66,3.44,.24);cyl(p,0xc6b8aa,-7,4,-3,2,10,2,10);cyl(p,0x614952,-7,9.5,-3,2.26,1.34,.1,12);
  }
  if(['tree','acacia','snow','fir','gum','palm','autumn'].includes(name))shade(p,-.7,.1,.3,3.15,2.42,.36)
 })
}
export const scenery={
 city:[0x969da7,0x879797,'block','tower'],farm:[0x9fbd47,0xcdda6c,'tree','hill'],
 forest:[0x55883b,0x76a84e,'fir','hill'],coast:[0x7ca945,0xebc97f,'tree','hill'],
 desert:[0xe7b16c,0xf8ca89,'scrub','dune'],outback:[0xc87946,0xe2a058,'gum','mesa'],
 canyon:[0xc5683e,0xe89153,'cliff','mesa'],alpine:[0x51805b,0x8aaa70,'fir','pinnacle'],
 snow:[0xd5e3f4,0xf5fdff,'snow','pinnacle'],ice:[0x8ec7de,0xb2e2f7,'rock','pinnacle'],
 savanna:[0xd5a244,0xecc366,'acacia','hill'],highland:[0x8c9b4b,0xaabb69,'rock','hill'],
 lagoon:[0x73ae5c,0xdddd7b,'fir','hill'],oasis:[0xeabd71,0x86b550,'palm','dune']
};
export function seaward(id,stop,side,s){
 if(stop.fuel&&Math.abs(s-stop.s)<170)return false;
 if(stop.biome==='lagoon')return side===1||stop.name==='Venezia';
 if(stop.biome!=='coast')return false;
 return side===(id===17||stop.name==='Land’s End'||stop.name==="Land's End"?-1:1)
}
export function scatter(root,id,stop,s,r,free,clear){
 const biome=stop.biome,[,,near,far]=scenery[biome],f=frame(s),n=Math.round(s/12);
 function scatterOne(name,x,k,range,y=0,yaw,level=false){
  const p=f.at(x,y);
  if(level)p.y=f.pos.y+y;
  if(Math.abs(x)>20&&!clear(p,['pinnacle','mesa','hill','dune'].includes(name)?k*78+13:
   name==='tower'?k*15+11:name==='cliff'?k*15+10:Math.max(13,Math.abs(x)*.49)))return;
  stamp(root,model(name,Math.floor(r()*4)),p,yaw??TAU*r(),k,range)
 }
 if(id===13&&highwayTown(root,stop,s,r,free,clear,f,n,scatterOne))return;
 if(id===17)return dryPlain(root,stop,s,r,free,clear,f,n,scatterOne,seaward);
 if(id===14)return arcticLandscape(root,stop,s,r,free,clear,f,n,scatterOne);
 for(let side of all){
  const water=seaward(id,stop,side,s);
  if(n%5===0&&(!water||biome==='lagoon'&&id!==15)){
   const x=side*(166+r()*62);
   const distant=biome==='city'?'hill':far;
   const size=biome==='city'?.57:.93+r()*.82;
   scatterOne(distant,x,size,570,-1,undefined,true)
  }
  if(water)continue;
  if(id===13&&free&&(stop.name==='Barstow'||stop.name==='Needles')&&n%3!==0){
   scatterOne('yucca',side*(15+r()*11),.68+r()*.52,241,-.22);
   scatterOne('scrub',side*(10+r()*3),.57,120);
   continue
  }
  const city=biome==='city';
  if(!free)continue;
  const x=side*(14+r()*6);
  if(city){
   if(n%2===0)scatterOne('block',side*22,1+r()*.22,310,-1,f.yaw);
   if(n%3===0)scatterOne('lamp',side*9.65,1,180,0,f.yaw+(side===1?PI:0));
   else scatterOne('tree',side*11,.57,140)
  }else{
   if(n%3===0&&id===13&&side>0)scatterOne('pole',12,1,212,0,f.yaw);
   const dense=biome==='forest'||biome==='snow'||biome==='alpine';
   if(near==='cliff'){
    if(n%2===0)scatterOne('cliff',side*(28+r()*14),.68+r()*.57,355,-4);
   }else if(dense||r()<.51){
    const name=near==='rock'&&biome==='ice'?'snow':near==='tree'&&id===16?'autumn':near;
    if(biome!=='ice')scatterOne(name,x,.67+r()*.88,244,-.24)
   }
   if(dense)for(let j=0;j<2;j++)scatterOne(near,side*(21+j*7+r()*5),1.07+r()*.93,303,-1.58);
   if(biome==='farm'&&n%10===1)scatterOne('farm',side*31,1,290,-1.3,f.yaw+.18);
   if(biome!=='ice'&&r()<.7)scatterOne(dense?'rock':biome==='outback'||biome==='desert'?'scrub':'grass',side*(9.5+r()*2),.42+r()*.71,128,-.07)
  }
 }
}
