import * as T from 'three';
import {terrain} from './route.js';

// Painted with the cottage shutter colours, on two pegged oak posts.
// The garden uses a seeded plant layout, so this prop consumes no scene RNG.
export function nameboard({root,group,box,blob,mesh,oak,wood,brass,iron}){
 const x=-9.35,z=-6.62,y=terrain(x,z);
 const g=group(root,x,y,z,-2.39);
 for(const k of [-1,1]){
  box(g,1.37*k,.83,0,.2,2.8,.23,oak);
  box(g,1.37*k,2.25,0,.29,.09,.31,wood);
  blob(g,1.37*k,2.38,0,.104,.144,.104,brass);
  box(g,1.37*k,.88,0,.22,.086,.25,iron);
  for(let j=0;j<2;j++)blob(g,1.55*k,1.32+j*.61,.32,.043,.043,.034,brass)
 }
 box(g,0,1.63,.17,3.44,1.18,.19,oak);
 box(g,0,2.23,.165,3.58,.095,.28,wood);
 box(g,0,1.035,.17,3.5,.085,.26,wood);
 const c=document.createElement('canvas');c.width=1024;c.height=340;
 const a=c.getContext('2d');
 const green=a.createLinearGradient(0,0,0,340);
 green.addColorStop(0,'#19453a');green.addColorStop(.47,'#245c4a');green.addColorStop(1,'#10332f');
 a.fillStyle=green;a.fillRect(0,0,1024,340);
 for(let j=0;j<48;j++){
  a.strokeStyle=j%2?'#07251b35':'#87b2681c';a.lineWidth=1+j%4;
  a.beginPath();a.moveTo(0,j*7);a.bezierCurveTo(360,j*7+12*Math.cos(j),550,j*7-14*Math.sin(j),1024,j*7);a.stroke()
 }
 a.strokeStyle='#ebc56b';a.lineWidth=7;
 a.beginPath();a.roundRect(17,17,990,306,37);a.stroke();
 a.textAlign='center';a.fillStyle='#fff3ce';a.shadowColor='#051d18';a.shadowOffsetY=6;
 a.font='bold 125px Georgia, serif';a.fillText('Tom Bombadil',512,204,867);
 a.shadowOffsetY=0;
 for(const side of [-1,1]){
  a.save();a.translate(512,265);a.scale(side,1);
  a.strokeStyle='#e0b861';a.lineWidth=4;
  a.beginPath();a.moveTo(14,10);a.quadraticCurveTo(113,27,243,-6);a.stroke();
  for(let i=0;i<5;i++){
   a.save();a.translate(50+i*37,7-i*i*.56);a.rotate(-.47);
   a.fillStyle='#b2c36c';a.beginPath();a.ellipse(0,0,20,7,0,0,Math.PI*2);a.fill();a.restore()
  }
  a.restore();
 }
 a.save();a.translate(512,266);
 for(let i=-2;i<=2;i++){
  a.save();a.rotate(i*.57);a.fillStyle='#fff4d7';a.beginPath();a.ellipse(0,-17,10,27,0,0,Math.PI*2);a.fill();a.restore()
 }
 a.fillStyle='#ffc050';a.beginPath();a.arc(0,0,13,0,Math.PI*2);a.fill();a.restore();
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const m=new T.MeshBasicMaterial({map,toneMapped:false});
 mesh(new T.PlaneGeometry(3.39,1.13),m,new T.Vector3(0,1.63,.273),g)
}
