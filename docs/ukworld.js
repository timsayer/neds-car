import {T,V,group,box,ball,cyl,rod,batch,PI} from './render.js';
import {frame,bend,gantry,length,current} from './track.js';
import {SILVERSTONE,GOODWOOD} from './uktracks.js';
const red=0xd92735,white=0xf7f4e9,green=0x4a8b43,grass=0x6aa54a,metal=0x607080,navy=0x172746;
function stand(root,s,side,colour=red){
 const f=frame(s),g=group(root,...f.at(side*18,-.2).toArray());g.rotation.set(f.pitch,f.yaw,f.bank,'YXZ');
 box(g,metal,0,2,0,28,4,7);box(g,white,0,4.2,0,29,.35,7);
 for(let i=0;i<8;i++){box(g,i%2?colour:0x2d80b5,-12+i*3.4,2.7,0,2.7,1.8,6);box(g,0xffd08a,-12+i*3.4,4.8,0,.4,.4,.4)}
 batch(g)
}
function tree(root,s,side,i){const f=frame(s),g=group(root,...f.at(side*(18+i%4*7),-0.2).toArray());
 cyl(g,0x725039,0,2,0,.35,4,.28,7,0);ball(g,i%2?0x3f7e42:0x5b9d45,0,5,0,2.5,3,2.5,0,8);batch(g)}
function house(root,s,side){const f=frame(s),g=group(root,...f.at(side*32,-.2).toArray());g.rotation.y=f.yaw;box(g,0xf2dfb0,0,3,0,10,6,8);box(g,0x943f39,0,6.8,0,11,1,9);batch(g)}
function banner(root,s,textColour){const f=frame(s),g=group(root,...f.at(0,7).toArray());g.rotation.y=f.yaw;box(g,navy,0,0,0,18,.7,.35);box(g,textColour,0,.05,0,12,.15,.38,-1);batch(g)}
export function ukWorld(root){
 const isSilver=current===SILVERSTONE;
 const road=group(root),N=Math.round(length/3),step=length/N;
 for(let i=0;i<N;i++){
  const a=frame(i*step),q=group(road); 
  const quad=(x1,x2,c)=>{const g=group(q);g.position.copy(a.at(x1,0));g.rotation.set(a.pitch,a.yaw,a.bank,'YXZ');box(g,c,0,0,0,Math.abs(x2-x1),.05,step*1.03,0,-1)};
  // Short overlapping slabs keep the road smooth over every bend.
  quad(-6.2,6.2,0x4d515e);quad(-6.75,-6.2,white);quad(6.2,6.75,white);quad(-8.1,-6.75,i%2?red:white);quad(6.75,8.1,i%2?red:white);
  if(i%8===0)box(q,metal,-8.35,1,0,.12,2,step*1.02);if(i%8===0)box(q,metal,8.35,1,0,.12,2,step*1.02);
  if(i%12===0)batch(q)
 }
 gantry(root);banner(root,isSilver?38:0xffd21d);
 const stands=isSilver?[120,410,1820,3200,4700,5400]:[760,1790,2700];
 stands.forEach((s,i)=>stand(root,s,i%2?1:-1,isSilver?red:0x7c2424));
 for(let s=180;s<length;s+=95){tree(root,s,s%2?1:-1,s|0);if(s%380===0)house(root,s,-1)}
 if(isSilver){banner(root,970,red);banner(root,3130,0xffd21d)}else{banner(root,1450,0xffd21d);banner(root,2850,red)}
 return {};
}
