// The southern Yukon has tall spruce. The high Dempster passes and the
// coastal plain above Inuvik have low, wind-scoured tundra instead.
// Rigid silhouettes are shared by all the moving scenery chunks.
import {group,batch,box,cyl,rod,quad,PI} from './render.js';
import {stamp,seeded} from './ribbons.js';
import {length} from './track.js';
const variants=new Map();
function form(name,i){
 const key=name+i;
 if(variants.has(key))return variants.get(key);
 const g=group(null),r=seeded(337+i*1073);
 if(name==='ridge'){
  // Irregular strata with broad shoulders under the snow cap.
  const levels=[-80,-2,9,13,16];
  const corners=Array.from({length:10},(_,j)=>{
   const a=j*PI/5,w=37+14*r(),h=5*r();
   return levels.map((y,k)=>{
    const t=[1,1,.79,.65,.49][k];
    return [Math.sin(a)*w*t,y+(k>1?h:0),Math.cos(a)*w*t]
   })
  });
  corners.forEach((a,j)=>{
   const b=corners[(j+1)%10];
   for(let k=0;k<4;k++){
    const colour=[0x58719a,0x637eaa,0x8faacd,0xe7f6ff][k];
    quad(g,colour,a[k],b[k],b[k+1],a[k+1]).gloss=.01
   }
   quad(g,0xdbe6fa,a[4],b[4],[0,19,0],[0,19,0]).gloss=.01
  })
 }else if(name==='drift'){
  for(let k=0;k<3;k++){
   const bank=cyl(g,k===0?0xc2d7eb:0xf3fbff,r()*1.7-1,.02,r()*4.5-2,1.98,.6+r()*.85,.78,6);
   bank.scale.z*=1.45;
   bank.rotation.z=r()*.23
  }
 }else if(name==='pack'){
  for(let k=0;k<6;k++){
   const shard=box(g,[0xcaedff,0x91cde3,0xecfaff][k%3],r()*2-1,.1,r()*5-2,1.38,1.1+2*r(),.95);
   shard.rotation.set(r()-.5,r(),r()-.5)
  }
 }else if(name==='willow'){
  for(let j=0;j<6;j++){
   const x=r()*2-1,z=r()*2-1,d=r()*1.1+.4;
   rod(g,0x976650,[0,-.55,0],[x,d,z],.056,0,4);
   rod(g,0xb47d5e,[x*.61,d*.61-.18,z*.61],[x+.44,d-.28,z+.27],.043,0,4)
  }
  cyl(g,0xd4edfe,0,.04,0,1.11,.45,.75,6)
 }
 const model=batch(g);
 variants.set(key,model);return model
}
export function arcticLandscape(root,stop,s,r,free,clear,f,n,scatterOne){
 const u=(s-14)/length,offset=s-stop.s;
 const high=u>.324&&u<.425||u>.55&&u<.704;
 const plain=u>.712,coast=u>.905;
 const water=stop.biome==='ice'&&Math.abs(offset)<236;
 const shore=u>.110&&u<.125;
 const snag=u>.263&&u<.29||u>.869&&u<.897;
 
 for(const k of [-1,1]){
  const place=(name,x,size,span,yaw=f.yaw)=>{
   const p=f.at(x*k,-.24);
   if(x>=24&&!clear(p,name==='ridge'?size*57+12:17))return;
   if(name==='ridge')p.y=f.pos.y-4;
   stamp(root,form(name,Math.floor(r()*4)),p,yaw,size,span)
  };
  if(!plain&&n%5===0){
   if(high&&stop.biome==='alpine'||u<.315&&!shore&&n%3===0)
    scatterOne('pinnacle',k*(143+r()*70),(.6+r()*.86)*(high?1:.56),566,-2,undefined,true);
   else place('ridge',104+r()*70,.79+r()*.82,466,r()*6)
  }
  if(!free||snag||shore&&k<0)continue;
  if(water||coast){
   if(n%3===0||r()<.31)place('pack',17+r()*10,.65+r(),254);
   if(r()<.4)place('drift',13,.7,162)
  }else if(high){
   place('drift',16+r()*7,1.4+r()*.84,195);
   if(r()<.54)place('willow',11.7,.82+r()*.43,138)
  }else{
   const wood=plain?.52:u>.48?.76:1;
   if(r()<wood)scatterOne('snow',k*(15+r()*4),(.72+r()*.85)*wood,244,-.37);
   if(r()<.89)scatterOne('snow',k*(23+7*r()),(1.2+r()*.75)*wood,300,-1);
   if(n%2===0)place(r()<.48?'willow':'drift',12.9,.68+r()*.35,149)
  }
 }
}
