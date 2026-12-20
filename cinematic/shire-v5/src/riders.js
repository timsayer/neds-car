import * as T from 'three';
import {atS,SCALE} from './route.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=T.MathUtils.clamp;
const mats={
 horse:new T.MeshStandardMaterial({color:0x211e23,roughness:.82}),
 muzzle:new T.MeshStandardMaterial({color:0x4b3d3c,roughness:.88}),
 cloth:new T.MeshStandardMaterial({color:0x141922,roughness:.94,side:T.DoubleSide}),
 trim:new T.MeshStandardMaterial({color:0x333b48,roughness:.75}),
 dark:new T.MeshBasicMaterial({color:0x06080a}),
 leather:new T.MeshStandardMaterial({color:0x513b2c,roughness:.83}),
 metal:new T.MeshStandardMaterial({color:0x766f60,roughness:.4,metalness:.65})
};
const sphere=new T.SphereGeometry(1,15,10),capsule=new T.CapsuleGeometry(.12,.5,4,10);
function ball(parent,mat,x,y,z,rx,ry,rz){const o=new T.Mesh(sphere,mat);o.position.set(x,y,z);o.scale.set(rx,ry,rz);parent.add(o);return o}
function rod(parent,a,b,r,mat){a=V(...a);b=V(...b);const d=b.clone().sub(a);let o=new T.Mesh(new T.CylinderGeometry(r,r*.8,d.length(),9),mat);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());parent.add(o);return o}
function cloth(parent,rings,mat){let ps=[],ix=[];const N=22;rings.forEach(([y,rx,rz,cz],j)=>{for(let i=0;i<=N;i++){let a=i/N*Math.PI*2;ps.push(Math.sin(a)*rx*(1+.06*Math.cos(a*6)),y+Math.sin(a*5)*.025,Math.cos(a)*rz+cz);if(j<rings.length-1&&i<N){let k=j*(N+1)+i;ix.push(k,k+1,k+N+1,k+1,k+N+2,k+N+1)}}});let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setIndex(ix);g.computeVertexNormals();const o=new T.Mesh(g,mat);parent.add(o);return o}
export class RiderEncounter{
 constructor(scene,station,side=1,kind='cross',lead=50){this.lead=lead;
  this.station=station;this.side=side;this.kind=kind;this.active=false;this.hit=false;this.offset=side*7.8;this.s=station;this.scene=scene;this.clock=0;
  const p=this.root=new T.Group();scene.add(p);
  this.body=new T.Group();p.add(this.body);let b=this.body;
  ball(b,mats.horse,0,1.13,-.02,.48,.54,1.14);ball(b,mats.horse,0,1.18,.57,.43,.54,.58);ball(b,mats.horse,0,1.17,-.66,.49,.47,.61);
  const neck=ball(b,mats.horse,0,1.59,.78,.29,.72,.39);neck.rotation.x=.48;
  this.head=new T.Group();this.head.position.set(0,2.02,1.01);b.add(this.head);
  let h=ball(this.head,mats.horse,0,0,.13,.28,.32,.50);h.rotation.x=-.35;
  ball(this.head,mats.muzzle,0,-.15,.43,.24,.21,.29);
  for(const side of [-1,1]){
   const ear=ball(this.head,mats.horse,side*.16,.34,-.07,.095,.25,.084);ear.rotation.z=side*.21;
   ball(this.head,mats.dark,side*.238,.055,.17,.041,.06,.06);
   rod(this.head,[side*.21,-.12,.41],[side*.24,.09,-.15],.026,mats.leather);
   rod(b,[side*.21,1.9,1.07],[side*.29,1.85,-.04],.019,mats.leather);
  }
  for(let j=0;j<12;j++)ball(b,mats.cloth,0,2.0-j*.069,.69-j*.028,.16,.14,.18);
  this.tail=new T.Group();this.tail.position.set(0,1.43,-1.03);b.add(this.tail);for(let i=0;i<6;i++)ball(this.tail,mats.horse,0,-i*.13,-.08-i*.071,.12-i*.013,.17,.12);
  this.legs=[];
  for(let k of [-1,1])for(let z of [-.65,.63]){
   const hip=new T.Group();hip.position.set(k*.30,1.16,z);b.add(hip);ball(hip,mats.horse,0,-.22,0,.15,.28,.16);
   const knee=new T.Group();knee.position.y=-.45;hip.add(knee);ball(knee,mats.horse,0,-.24,.016,.093,.28,.10);ball(knee,mats.muzzle,0,-.49,.04,.13,.10,.16);this.legs.push({hip,knee,phase:(k>0?Math.PI:0)+(z>0?0:Math.PI*.75)})
  }
  // Saddle, layered cloak, concealed hood and tack. Original apparition design.
  ball(b,mats.leather,0,1.57,-.27,.43,.17,.45);
  this.rider=new T.Group();this.rider.position.set(0,1.56,-.22);b.add(this.rider);
  cloth(this.rider,[[0,.49,.45,-.10],[.28,.38,.32,-.08],[.66,.32,.24,-.02],[.94,.22,.18,0]],mats.cloth);
  this.cape=cloth(this.rider,[[-.18,.45,.50,-.35],[.15,.44,.43,-.25],[.63,.34,.30,-.14],[.84,.22,.18,0]],mats.cloth);
  ball(this.rider,mats.cloth,0,1.12,.06,.26,.35,.25);
  ball(this.rider,mats.dark,0,1.12,.274,.16,.225,.041);
  for(let k of [-1,1]){rod(this.rider,[k*.27,.73,.05],[k*.29,.43,.35],.10,mats.cloth);rod(this.rider,[k*.3,.43,.35],[k*.23,.38,.62],.075,mats.trim);ball(this.rider,mats.dark,k*.23,.38,.62,.10,.12,.10);rod(this.rider,[k*.30,.02,-.08],[k*.46,-.35,.10],.12,mats.cloth);ball(this.rider,mats.metal,k*.47,-.36,.13,.10,.09,.18)}
  this.shadow=new T.Mesh(new T.CircleGeometry(1,24),new T.MeshBasicMaterial({color:0x070811,transparent:true,opacity:.35,depthWrite:false}));this.shadow.rotation.x=-Math.PI/2;this.shadow.scale.set(.65,1.2,1);scene.add(this.shadow);
  this.update(0,0);
 }
 reset(){this.collided=null;this.active=false;this.hit=false;this.clock=0;this.s=this.station;this.offset=this.side*7.8;}
 update(dt,playerS,active=true){
  const distance=this.station-playerS;
  if(Math.abs(distance)>138){this.root.visible=this.shadow.visible=false;return}
  let a=0;if(active&&distance<this.lead&&distance>-35){this.active=true;this.clock+=dt;a=this.clock}
  // Mounted obstacles cross into the racing line as the kart approaches; one scans
  // the bank. Their collision test uses this exact position, not scenery bounds.
  const u=C((a-.5)/3.35,0,1),ease=u*u*(3-2*u);
  this.offset=this.kind==='scan'?this.side*(6.7+.7*Math.sin(a*.9)):this.side*(7.8-13.9*ease);
  this.s=this.station+(this.kind==='chase'?Math.min(17,a*2.4):Math.sin(a*.6)*1.8);
  const flank=this.kind==='flank';
  if(flank){
   const u=C((this.lead-distance)/(this.lead+10),0,1);
   this.s=this.station-this.lead+15+(this.lead-16)*u;
   this.offset=this.side*(3.03+.32*Math.sin(a*2.2)+2.6*Math.pow(u,7));
  }
  const {p,d}=atS(this.s,this.offset);this.root.position.copy(p);this.root.rotation.y=Math.atan2(d.x,d.z)+(flank?0:this.kind==='scan'?Math.PI*.30:-this.side*Math.PI*.47);
  const moving=this.active&&(flank||u<1)&&this.kind!=='scan';
  this.body.position.y=moving?.065*Math.sin(a*13):.018*Math.sin(a*3);
  this.body.rotation.x=moving?.04*Math.cos(a*11):0;
  this.head.rotation.x=.05*Math.sin(a*3.2);this.head.rotation.y=this.kind==='scan'?.25*Math.sin(a*1.9):0;
  this.tail.rotation.z=.20*Math.sin(a*4);this.cape.rotation.x=moving?.13*Math.sin(a*9)-.18:.03*Math.sin(a*3);
  for(const {hip,knee,phase} of this.legs){const gait=moving?a*10+phase:a*2+phase;hip.rotation.x=(moving?.46:.04)*Math.sin(gait);knee.rotation.x=(moving?.55:.04)*Math.max(0,Math.cos(gait));}
  this.shadow.position.set(p.x,p.y+.02,p.z);this.root.visible=Math.abs(distance)<135;this.shadow.visible=this.root.visible;
 }
 collision(q){return this.active&&!this.hit&&this.kind==='cross'&&Math.abs(q.s-this.s)<3.7&&Math.abs(q.x+this.offset*SCALE)<2.25}
}
