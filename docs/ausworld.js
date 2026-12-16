import {T,group,box,ball,cyl,rod,batch,PI} from './render.js';
import {frame,length,current} from './track.js';
import {GREAT_OCEAN} from './australia.js';
const road=0x555963,white=0xf4f0dc,red=0xd73632,green=0x3f8a4c,rock=0x9d634d,blue=0x267ca5;
function sign(root,s,textColour,side=1){const f=frame(s),g=group(root,...f.at(side*11,2.2).toArray());g.rotation.set(f.pitch,f.yaw,f.bank,'YXZ');box(g,0x4a352b,0,1.15,0,.16,2.3,.16);box(g,textColour,0,2.35,0,2.3,1.3,.12);batch(g)}
function tree(root,s,side,i){const f=frame(s),g=group(root,...f.at(side*(16+i%4*8),-.2).toArray());cyl(g,0x69503b,0,2,0,.35,4,.28,7,0);ball(g,i%3?green:0x5aa25a,0,5,0,2.6,3,2.6,0,8);batch(g)}
function rockFace(root,s,side,i){const f=frame(s),g=group(root,...f.at(side*(18+i%3*4),-.1).toArray());g.rotation.y=f.yaw;box(g,i%2?rock:0xb87955,0,2,0,6+i%3*3,4+i%2*2,5);batch(g)}
function checkpoint(root,s){const f=frame(s),g=group(root,...f.at(0,0).toArray());g.rotation.set(f.pitch,f.yaw,f.bank,'YXZ');box(g,0x17385b,0,5.8,0,16,1.2,1.1,.18);box(g,0xffd21d,0,6.45,0,15.6,.12,1.15,.05);for(let x of [-7.2,7.2])box(g,0x17385b,x,3,0,.8,6,1,.18);batch(g)}
export function greatOceanWorld(root){
 const N=Math.round(length/3),step=length/N,roadGroup=group(root);
 for(let i=0;i<N;i++){
  const a=frame(i*step),g=group(roadGroup,...a.pos.toArray());g.rotation.set(a.pitch,a.yaw,a.bank,'YXZ');
  const glass=i*step>=3900&&i*step<3970;
  box(g,glass?0x83d9e8:road,0,0,step/2,12,.08,step*1.04);
  box(g,white,-6.35,.04,step/2,.18,.05,step*1.04);box(g,white,6.35,.04,step/2,.18,.05,step*1.04);
  if(!glass){box(g,red,-6.8,.02,step/2,.65,.05,step*1.04);box(g,red,6.8,.02,step/2,.65,.05,step*1.04)}
  if(i%12===0)batch(g)
 }
 checkpoint(root,2350);sign(root,530,0xffd21d,1);sign(root,1180,0xe7f0e8,-1);sign(root,3050,0xffd21d,1);sign(root,4300,0xe7f0e8,-1);
 for(let s=90;s<length;s+=125){tree(root,s,s%2?1:-1,s|0);if(s%500===0)rockFace(root,s,s%2?1:-1,s|0)}
 return {glass:[3900,3970]};
}
