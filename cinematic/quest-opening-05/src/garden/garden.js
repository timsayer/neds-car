import * as T from 'three';
import {terrain,blend} from './route.js';
import {cottage} from './house.js';
const pi=Math.PI,tau=pi*2,V=(...p)=>new T.Vector3(...p);
export function decorate(e){
 const {scene,maps,solid,inst,mesh,geometry,rand,rnd}=e;
 const root=new T.Group();scene.add(root);
 const group=(g,x,y,z,yaw=0)=>{const o=new T.Group();o.position.set(x,y,z);o.rotation.y=yaw;g.add(o);return o};
 const cube=new T.BoxGeometry(),pebble=new T.DodecahedronGeometry(1,0),round=new T.SphereGeometry(1,7,5);
 function box(g,x,y,z,w,h,d,m){const a=mesh(cube,m,V(x,y,z),g,true);a.scale.set(w,h,d);return a}
 function blob(g,x,y,z,w,h,d,m,geo=round){const a=mesh(geo,m,V(x,y,z),g,true);a.scale.set(w,h,d);return a}
 const rod=(g,a,b,r,m,n=8)=>{
  const v=V(...a),end=V(...b),d=end.clone().sub(v);
  const o=mesh(new T.CylinderGeometry(r,r,d.length(),n),m,end.lerp(v,.5),g,true);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o
 };
 const oak=solid(0x865b3c,{map:maps.wood,normalMap:maps.wn}),wood=solid(0xc6975f,{map:maps.wood}),stone=solid(0xd2be96,{map:maps.stone,normalMap:maps.sn}),
   iron=solid(0x393635),brass=solid(0xe0a443,{metalness:.42,roughness:.39}),leaf=solid(0x4b782c),
   ivory=solid(0xffe9bd),pink=solid(0xd93654),peach=solid(0xff8d64),warm=new T.MeshBasicMaterial({color:new T.Color(2.58,1.32,.37)});
 function sprig(g,x,y,z,s=1){
  for(let j=0;j<4;j++)blob(g,x+rand(-.2,.2)*s,y+rand(-.1,.1)*s,z+rand(-.13,.13)*s,.17*s,.126*s,.162*s,leaf,pebble);
  for(let j=0;j<3;j++)blob(g,x+rand(-.16,.16)*s,y+.1*s,z+rand(-.14,.14)*s,.095*s,.09*s,.088*s,[pink,peach,ivory][j],pebble)
 }
 const h={...e,root,group,box,blob,rod,oak,wood,stone,iron,brass,leaf,ivory,pink,peach,warm,pebble,sprig};
 const smoke=cottage(h);
 return smoke
}
