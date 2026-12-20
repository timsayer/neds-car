import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {Tree} from './vendor/ez-tree/tree.js';
import {terrain,at,bank,roadDist,GATE,END,TURN,blend} from './route.js';
import {cottage} from './house.js';
import {nameboard} from './nameboard.js';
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
 nameboard(h);
 // Fieldstone retaining walls. Leave the whole performance side of the
 // clearing unobstructed from kerb to kerb.
 for(const [a,b,k] of [[19,TURN-5,1],[TURN+1,GATE-16,-1],[GATE+30,END+7,-1],[GATE+29,END+10,1]]){
  for(let s=a;s<b;s+=2.36){
   const p=at(s,4.43*k),d=at(s+1).sub(at(s)),g=group(root,p.x,terrain(p.x,p.z),p.z,Math.atan2(d.x,d.z));
   const levels=k>0?2:3;
   for(let j=0;j<levels;j++){
    const block=blob(g,0,j*.25+.06,.14*(j%2),rand(.38,.49),.25,rand(.69,.87),stone,pebble);block.rotation.y=rand(-.16,.16)
   }
   if(rnd()<.63)sprig(g,0,levels*.25+.05,0,.92)
  }
 }
 // A rose arbour opens directly onto the ford. Keep the underside well above the chase camera.
 const gate=at(GATE),d=at(GATE).sub(at(GATE+1)),gg=group(root,gate.x,gate.y,gate.z,Math.atan2(d.x,d.z));
 for(let k of [-1,1]){
  const x=k*4.46;
  for(let a of [-1,1]){
   box(gg,x,2.2,a*.92,.28,5.72,.28,oak);
   box(gg,x,.22,a*.92,.58,1.4,.62,stone);
   box(gg,x,5.07,a*.92,.42,.21,.43,wood);
   rod(gg,[x,3.38,a*.92],[x-k*1.46,5.31,a*.92],.14,oak);
   for(let j=0;j<15;j++)sprig(gg,x+.21*Math.cos(j*.63),j*.31+.97,a*.93+.18*Math.sin(j*.63),1.25)
  }
  for(let j=0;j<6;j++)for(let a of [-1,1])rod(gg,[x,j*.71+.97,a*.88],[x,j*.71+1.77,-a*.88],.049,wood);
  // Open wicket leaves follow the road instead of swinging across it.
  for(let j=0;j<10;j++){
   const z=-.97-j*.222;
   box(gg,x,1.09,z,.136,1.75+.46*Math.sin(j*pi/9),.18,wood);
   mesh(new T.ConeGeometry(.123,.3,4),wood,V(x,2.08+.23*Math.sin(j*pi/9),z),gg,true)
  }
  box(gg,x-.07*k,1.2,-1.97,.14,.15,2.15,oak)
 }
 for(let k of [-1,1]){
  box(gg,0,5.18,k*.92,10.32,.35,.28,oak);
  for(let i=0;i<54;i++)sprig(gg,rand(-5,5),rand(5.1,5.64),k*.92,1.4)
 }
 for(let i=-6;i<=6;i++)box(gg,i*.79,5.46,0,.185,.33,2.78,wood);
 // A pair of basket hives, a kitchen garden and three unequal rows of vegetables.
 for(let i=0;i<3;i++){
  const x=-11.12+i*1.58,z=-4.16-i*.16;
  const g=group(root,x,terrain(x,z)+.07,z);
  box(g,0,.34,0,1.16,.15,1.17,wood);
  for(let k of [-1,1])box(g,k*.39,.11,0,.18,.68,.7,oak);
  for(let j=0;j<10;j++){
   let r=.47*Math.sqrt(1-(j*.098)**2);
   mesh(new T.CylinderGeometry(r*.95,r,.11,14),j%2?brass:wood,V(0,.45+j*.102,0),g,true)
  }
  box(g,0,.57,-.466,.27,.116,.124,iron)
 }
 for(let i=0;i<3;i++){
  let x=-6.9+i*1.63,z=-5.36,g=group(root,x,terrain(x,z)+.06,z);
  for(let k of [-1,1]){box(g,k*.67,0,0,.13,.39,2.41,wood);box(g,0,0,k*1.21,1.46,.39,.13,wood)}
  box(g,0,.051,0,1.23,.12,2.39,oak);
  for(let n=0;n<10;n++)sprig(g,(n%2-.5)*.55,.26,-.91+Math.floor(n/2)*.465,1)
 }
 // The misty exit points between leaning menhirs on the next ridge.
 for(let j=0;j<14;j++){
  const s=END-19+Math.floor(j/2)*7.5,k=j%2?-1:1,p=at(s,k*rand(5.6,9.4));
  const g=group(root,p.x,terrain(p.x,p.z),p.z,rand(0,6));
  const H=rand(2.2,5.8);g.rotation.z=k*rand(.04,.35);
  mesh(new T.CylinderGeometry(.49,.99,H,5),stone,V(0,H*.5-.4,0),g,true);
  blob(g,0,H-.4,0,.54,.14,.54,leaf,pebble)
 }
 // Render the permanent geometry in groups, including all individual beams
 // and window frames. Dynamic sails, smoke and petals remain separate.
 const batches=new Map();root.updateMatrixWorld(true);
 root.traverse(o=>{
  if(!o.isMesh)return;
  const geom=o.geometry.clone();geom.applyMatrix4(o.matrixWorld);
  if(!geom.index)geom.setIndex(Array.from({length:geom.attributes.position.count},(_,i)=>i));
  geom.clearGroups();let batch=batches.get(o.material);
  if(!batch)batches.set(o.material,batch=[]);batch.push(geom)
 });
 for(let [mat,list] of batches){
  const g=mergeGeometries(list);if(!g)throw Error('Incompatible geometry on garden prop');
  mesh(g,mat,V(),scene,true).userData.scenic=true;list.forEach(x=>x.dispose())
 }
 scene.remove(root);
 const wind=meadow(h);
 return (t,q)=>{wind(t);smoke(t)}
}
function meadow(e){
 const {scene,solid,inst,mesh,geometry,rnd,rand}=e;
 const variants=[[],[],[]],planted=[];
 const tree=(x,z,s,kind,close=false)=>{
  if(bank(x,z)<.45||roadDist(x,z)<(close?4.58:6.45)||planted.some(([a,b])=>Math.hypot(a-x,b-z)<3.72))return;
  planted.push([x,z]);
  variants[kind].push([x,terrain(x,z)-.12,z,s*rand(.93,1.17),s,s*rand(.84,1.22),undefined,rand(-3,3)])
 };
 for(let i=0;i<23;i++)tree(rand(-46,-19),i%2===0?rand(-35,-21):rand(-7,-2),rand(.82,1.34),i%3,true);
 for(let [x,z] of [[-18,-8],[-21.1,-22.6],[-16,-25],[-6,26],[-19,20.9],[-27,25],[15,-24],[23,6],[14,22],[3,-30],[-21,7.3],[-32,11]]){
  tree(x,z,rand(.89,1.22),Math.floor(3*rnd()),true)
 }
 for(let i=0;i<150;i++){
  let a=rand(0,tau),r=rand(26,65),x=r*Math.cos(a)-4,z=r*Math.sin(a);
  if(x< -18&&z>7&&z<26||x>16&&z> -11&&z<15&&r<38)continue;
  tree(x,z,rand(.63,1.31),i%3)
 }
 variants.forEach((list,i)=>{
  const t=new Tree(),opt=t.options;opt.seed=837+i*108;
  const b=opt.branch;b.levels=2;b.length={0:10.6+1.23*i,1:6.73+i,2:3.2,3:1};b.radius={0:.69+.12*i,1:.54,2:.32,3:.30};
  b.children={0:7,1:4,2:3};b.sections={0:6,1:4,2:2,3:3};b.segments={0:7,1:4,2:3,3:3};b.start={1:.24,2:.21,3:.27};
  opt.leaves.count=4;opt.leaves.size=2.65+i*.24;opt.leaves.tint=[0xa9c576,0xe0cb81,0x91b56b][i];opt.leaves.sizeVariance=.6;t.generate();
  const m=t.leavesMesh.material.clone();m.alphaTest=.39;m.side=T.DoubleSide;
  const cells=new Map();
  for(let a of list){const id=Math.floor(a[0]/26)+','+Math.floor(a[2]/26);if(!cells.has(id))cells.set(id,[]);cells.get(id).push(a)}
  for(const group of cells.values()){
   inst(t.branchesMesh.geometry,t.branchesMesh.material,group,true);
   inst(t.leavesMesh.geometry,m,group,true)
  }
 });
 const blades=[],bushes=[],flowers=[],mantle=[],plants=[],seeds=[],pebbles=[];
 for(let i=0;i<9900;i++){
  let s=rand(0,END+10),k=i%2?1:-1,p=at(s,k*rand(3.72,13.5)),{x,z}=p;
  const d=roadDist(x,z),b=bank(x,z);
  if(d<3.71||b<-.37||x>-12&&x<7.43&&Math.abs(z)<7.44)continue;
  const y=terrain(x,z),h=rand(.12,.47)*(b<.31?2.63:1)*blend(3.71,4.48,d);
  blades.push([x,y,z,h,h*rand(1,1.56),h,[0x82a449,0x8caa42,0x7b8f38,0x567c37,0x567332][i%5],rand(0,tau)]);
  if(i%29===0&&d>5.4&&b>1.1&&x> -23&&!(x<8&&Math.abs(z)<8.5)){
   let s=rand(.43,1.22);
   bushes.push([x,y+.29*s,z,s,.78*s,.94*s,[0x789c39,0x5a7639,0x54632f][i%3],h])
  }
  if(i%7===0&&d<4.41)pebbles.push([x,y+.026,z,h*.41,h*.35,h*.49,0xb7a582,i])
 }
 const blade=geometry([-.32,0,0,-.12,.82,0,.02,1,0,.22,0,0,0,0,-.26,0,.6,.01,0,.94,.2,0,0,.21,0,0,-.48,.23,.79,.11,.23,0,.32],[0,1,2,0,2,3,4,5,6,4,6,7,8,9,10]);
 const wind={value:0};
 const field=solid(0xffffff,{side:T.DoubleSide});
 field.onBeforeCompile=shader=>{
  shader.uniforms.gardenWind=wind;
  shader.vertexShader='uniform float gardenWind;\n'+shader.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\ntransformed.x+=position.y*.21*sin(gardenWind*2.23+instanceMatrix[3].x*.64+instanceMatrix[3].z*.33);')
 };
 inst(blade,field,blades);
 const bush=solid(0xffffff,{flatShading:true});
 inst(new T.IcosahedronGeometry(1,1),bush,bushes,true);
 inst(new T.IcosahedronGeometry(1),bush,pebbles);
 const colours=[0xffdb4f,0xf4426e,0xfff0dc,0xff8a40,0x9970e3,0xfe5577,0xfff6d7];
 for(let i=0;i<334;i++){
  const s=rand(6,GATE+30),k=i%3?-1:1,base=at(s,k*rand(4.35,7.76)),colour=colours[i%7];
  for(let j=0;j<7;j++){
   const x=base.x+rand(-.9,.9),z=base.z+rand(-.8,.8),y=terrain(x,z);
   if(roadDist(x,z)<4.02||bank(x,z)<.26||x> -11&&x<7.6&&Math.abs(z)<7.24)continue;
   const h=rand(.37,.93),r=rand(.066,.124);
   plants.push([x,y+h*.5,z,.018,h,.018,0x508036]);seeds.push([x,y+h+.024,z,r*.61,r*.55,r*.61,0xffb733]);
   if(j>2)flowers.push([x,y+h,z,r,r*.88,r,colour,i]);
   else for(let f=0;f<5;f++){
    let a=tau*f/5+i;
    mantle.push([x+.77*r*Math.sin(a),y+h,z+.77*r*Math.cos(a),r*.66,r*.43,r,rnd()<.11?0xfff3d4:colour,a,-.37])
   }
  }
 }
 const flora=solid(0xffffff);
 inst(new T.CylinderGeometry(.55,1,1,4),flora,plants);
 inst(new T.OctahedronGeometry(1),flora,[...seeds,...flowers,...mantle]);
 // Dandelion seeds, butterflies with paired wingbeats and garden bees.
 const dust=new T.BufferGeometry(),p=[];
 for(let i=0;i<920;i++)p.push(rand(-29,19),rand(.36,6.3),rand(-19,17));
 dust.setAttribute('position',new T.Float32BufferAttribute(p,3));
 const motes=new T.Points(dust,new T.PointsMaterial({color:0xffe7a3,size:.034,transparent:true,opacity:.74,depthWrite:false}));scene.add(motes);
 const wings=new T.InstancedMesh(new T.SphereGeometry(1,6,4),solid(0xfff4d4),52),tmp=new T.Object3D();wings.frustumCulled=false;
 for(let j=0;j<52;j++)wings.setColorAt(j,new T.Color([0xffb437,0xe63d39,0xfff4ad,0x96dcf2][(j>>1)%4]));
 scene.add(wings);
 return t=>{
  wind.value=t;motes.position.set(.94*Math.sin(t*.44),.33*Math.cos(t*.78),.86*Math.cos(.55*t));
  for(let j=0;j<26;j++){
   const p=at(22+j*5.31,.3+3.7*Math.sin(j+t*1.81));
   p.y+=1.21+.61*Math.cos(t*1.83+j*.31);
   for(let k=0;k<2;k++){
    const v=k?1:-1,b=v*(.45+1.02*Math.sin(24*t+j));
    tmp.position.copy(p).add(V(v*.079*Math.cos(b),v*.079*Math.sin(b),.17*Math.sin(t)));
    tmp.rotation.set(0,0,b);tmp.scale.set(.095,.012,.059);tmp.updateMatrix();wings.setMatrixAt(2*j+k,tmp.matrix)
   }
  }
  wings.instanceMatrix.needsUpdate=true
 }
}
