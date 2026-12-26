// The game renderer and road model, without a second race simulation.
// One WebGL context per TV, shared by all the cameras.
import {T,renderer,group} from '../render.js';
import {frame,pose,chooseTrack} from '../track.js';
import {cityWorld} from '../cityworld.js';
import {pads} from '../drive.js';
import {makeKart} from '../kart.js';
let canvas,r,scene,world,camera,models,signature,previous;
export function draw(dest,packet,cars,index,w,h,now){
 if(!canvas){
  canvas=document.createElement('canvas');
  if(!canvas.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'high-performance'}))throw Error('WebGL 2 required');
  r=renderer(canvas);if(!r.hardware)throw Error('Software rendering');
  camera=new T.PerspectiveCamera(66,1,.1,640);
 }
 const sig=packet.id+':'+packet.b+':'+cars.map(c=>c.look.join(',')).join('/');
 if(signature!==sig){
  chooseTrack(packet.id);scene=group(null);
  const root=group(scene);root.terrain=true;world=cityWorld(root);pads(group(root),!!packet.b);
  models=cars.map((c,i)=>makeKart(scene,[...c.look,0,0,0,0,0,0,0,0,i],true));signature=sig;
 }
 const dt=Math.min(.1,(now-(previous||now))*.001);previous=now;
 const q=cars[index];
 for(let i=0;i<cars.length;i++){
  const car=cars[i],model=models[i];
  model.root.visible=car.finished!==2;
  pose(model.root,frame(car.s),car.x,.012,car.yaw);
  model.animate(dt,car.speed,car.side*.07,now*.001,false,false);
 }
 camera.position.copy(frame(q.s-7.85).at(q.x*.85,4.1));
 camera.lookAt(frame(q.s+5.6).at(q.x*.86,1.63));
 camera.aspect=w/h;camera.fov=w<h?78:66;camera.updateProjectionMatrix();
 world.update(now*.001,q);
 r.resize(w,h);
 r.draw(scene,camera,{track:packet.id,backdrop:world.citySky,time:now*.001});
 dest.drawImage(canvas,0,0,w,h);
}
