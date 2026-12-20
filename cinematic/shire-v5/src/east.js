// All scenery along the eastern stage uses the same station system as the wheels.
// Local +Z faces back towards the oncoming kart.
import * as T from 'three';
import {atS,roadDist,groundHeight,blend,EXIT,MARSH,CLIMB,TOP,BRIDGE,TROLLS,FORD,VALLEY,FALLS,END,RIVER1,BREE} from './route.js';
const P=Math.PI,V=(...p)=>new T.Vector3(...p);
const sides=[-1,1];
export function buildEast(env){
 const {scene,box,mesh,lineRod,solid,stoneWall,darkWood,glow,sn,halo,lights,edgeStone,
   matBrown,instanced,rnd,range,movingScenery,worldSign,sceneMarks}=env;
 const group=(parent=scene,x=0,y=0,z=0)=>{
  const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g
 };
 function along(s,off=0,road=false){
  const {p,d}=atS(s,off,road),g=group(scene,p.x,p.y,p.z);
  g.rotation.y=Math.atan2(-d.x,-d.z);return g
 }
 const rock=stoneWall.clone(),slate=edgeStone.clone(),pale=stoneWall.clone();
 rock.color.setHex(0x9fa29a);slate.color.setHex(0x828688);pale.color.setHex(0xffefd2);
 const gold=solid(0xeab050,.4,.35),bronze=solid(0x8c5421,.55,.3),green=solid(0x287472,.5,.2);
 const marble=solid(0xf7dfb2),moss=solid(0x656738),ink=solid(0x34383b);
 const rod=(g,a,b,r,m,n=8)=>lineRod(V(...a),V(...b),r,m,g,n);
 const ball=(g,x,y,z,a,b,c,m,detail=1)=>{
  const o=mesh(new T.IcosahedronGeometry(1,detail),m,x,y,z,g);o.scale.set(a,b,c);return o
 };
 const light=(p,c,power,d=11)=>{const l=new T.PointLight(c,power,d,1.7);l.position.copy(p);lights.push(l);return l};
 const lathe=(g,x,y,z,profile,mat,n=12)=>mesh(new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),n),mat,x,y,z,g);
 function arch(g,width,spring,rise,depth,m,thick=.65,steps=21,broken=false){
  const r=width/2;
  for(const k of sides){
   const x=k*(r+thick*.5);
   box(thick,spring+1,depth,m,x,(spring-1)/2,0,g);
   for(let y of [.17,spring-.12])box(thick*1.46,.34,depth*1.19,m,x,y,0,g)
  }
  // Taper each voussoir to the gap left by its two neighbours.
  for(let j=0;j<steps;j++){
   if(broken&&j>steps*.25&&j<steps*.66)continue;
   const key=j===Math.floor(steps/2),a=P*(j+.009)/steps,b=P*(j+.991)/steps;
   const t=key?thick*1.4:thick,shape=new T.Shape();
   for(const [i,[q,h]] of [[a,0],[a,t],[b,t],[b,0]].entries())shape[i?'lineTo':'moveTo'](Math.cos(q)*(r+h),Math.sin(q)*(rise+h));
   shape.closePath();
   const d=depth*(key?1.18:1);
   mesh(new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false}),m,0,spring,-d*.5,g)
  }
 }
 // A cut through the old barrows gives the forest road a distinct middle beat.
 for(let j=0;j<7;j++)for(let k of sides){
  const s=RIVER1+55+j*28+k*4,g=along(s,k*range(5.9,9));
  let h=range(2.6,6.1);g.rotation.z=k*range(.03,.31);
  mesh(new T.CylinderGeometry(.48,.94,h,5),rock,0,h/2-.36,0,g);
  ball(g,.03,h-.37,0,.53,.15,.53,moss);
  if(j%3===0)for(let l=0;l<3;l++)box(.52-l*.09,.07,.13,slate,0,h-.9-l*.27,.46,g)
 }
 // Shallow flowing water. A second layer of short ripples moves against the swell.
 const clock={value:0};
 function water(x,y,z,w,d,tint,alpha=1){
  const m=new T.ShaderMaterial({uniforms:{clock,tint:{value:new T.Color(tint)},alpha:{value:alpha}},
   side:T.DoubleSide,transparent:true,depthWrite:alpha===1,
   vertexShader:`varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
   fragmentShader:`varying vec3 w;uniform float clock,alpha;uniform vec3 tint;
   void main(){float a=sin(w.z*3.5+w.x+sin(w.x*2.3)+clock*2.);
    float b=sin(w.x*6.7+sin(w.z*4.1+clock*2.)-clock*2.6);
    float c1=sin(w.z*16.+.48*sin(w.x*9.3+w.z*5.4)+w.x*1.9+clock*3.2);
    float n=.5+.15*(a+b)+.18*c1,f=pow(n,7.);
    vec3 c=tint*(.69+.46*n)+vec3(.29,.46,.58)*f;
    c=mix(c,vec3(.25,.31,.41),smoothstep(24.,121.,distance(w,cameraPosition)));
    gl_FragColor=vec4(c,alpha);
    #include <colorspace_fragment>
   }`});
  let o=mesh(new T.PlaneGeometry(w,d).rotateX(-P/2),m,x,y,z);o.castShadow=false
 }
 water(353,.05,60,51,96,0x415f66);water(531,1.4,39,25.8,161,0x378096);
 water(642,.24,37,20,177,0x539eac,.76);
 const reeds=[],heads=[],tufts=[];
 for(let i=0;i<196;i++){
  const x=range(330,376),z=range(24,99);if(roadDist(x,z)<4.35)continue;
  for(let j=0;j<10;j++){
   const a=x+range(-1.45,1.45),b=z+range(-.86,.86),h=range(.42,1.86);
   reeds.push({x:a,y:h*.47,z:b,sy:h,sx:.04,sz:.042,rz:range(-.14,.14),color:j%3?0x9a914f:0x697143});
   if(j<3)heads.push({x:a,y:h,z:b,sx:.071,sy:.23,sz:.075});
  }
  tufts.push({x,y:0,z,r:range(0,6),sx:1.5,sy:.21,sz:.75});
 }
 instanced(new T.CylinderGeometry(.2,1,1,4),solid(0xffffff),reeds,false);
 instanced(new T.IcosahedronGeometry(1),matBrown,heads,false);
 instanced(new T.DodecahedronGeometry(1),moss,tufts,false);
 // The old pontoon rests on separate piles with rope handrails between them.
 for(let s=EXIT+25;s<CLIMB-6;s+=2.4){
  let g=along(s);box(7.57,.21,1.23,darkWood,0,-.112,0,g);
  box(7.5,.011,.033,ink,0,.002,0,g)
 }
 for(const k of sides){
  let last;
  for(let s=EXIT+25;s<CLIMB-7;s+=9.6){
   const p=atS(s,k*3.81,true).p;
   lineRod(p.clone().sub(V(0,1.8,0)),p.clone().add(V(0,1.12,0)),.155,darkWood);
   p.y+=.95;
   if(last){const mid=p.clone().lerp(last,.5).sub(V(0,.23,0));lineRod(p,mid,.045,matBrown);lineRod(mid,last,.045,matBrown)}
   if(Math.floor((s-EXIT)/9.6)%4===0){
    box(.26,.34,.26,glow,p.x,p.y+.34,p.z);halo(p.x,p.y+.34,p.z,1.5,.81)
   }last=p
  }
 }
 const swarmGeo=new T.BufferGeometry(),midges=[];
 for(let i=0;i<1250;i++){const p=atS(MARSH+range(-46,76),(i%2?-1:1)*range(4.3,15),true).p;midges.push(p.x,range(.3,3.4),p.z)}
 swarmGeo.setAttribute('position',new T.Float32BufferAttribute(midges,3));
 const swarm=new T.Points(swarmGeo,new T.PointsMaterial({size:.052,color:0xffdf98,transparent:true,opacity:.83,depthWrite:false}));scene.add(swarm);
 movingScenery.push({root:swarm,move(t){clock.value=t;swarm.position.set(Math.sin(t*.71),.21*Math.cos(3*t),.73*Math.cos(t*.63))}});
 // Eroded peaks on the horizon, exposed slate on the mountain and riverbanks.
 const scree=[];
 // Layer the ridge lines, with gullies running from the crest down to the valley.
 const peaks=solid(0xffffff);peaks.vertexColors=true;peaks.flatShading=true;peaks.side=T.DoubleSide;
 for(const k of sides)for(let row=0;row<2;row++){
  const g=new T.PlaneGeometry(1,1,205,19),p=g.attributes.position,c=[];
  for(let i=0;i<p.count;i++){
   const u=i%206/205,v=Math.floor(i/206)/19;
   let x=319+u*542,seed=1.24*k+row*11;
   const spurs=Math.cos(x*.19+seed)+.54*Math.cos(x*.54)+.29*Math.cos(x*1.25+seed);
   const h=25+row*19+12*Math.sin(x*.123+seed)+9*Math.cos(x*.054)+4.6*spurs+blend(630,690,x)*23;
   const z=(k>0?101:-20)+k*(28*row+v*26+spurs*5-9+Math.sin(x*.08+seed)*6);
   const y=-4+(h+5)*Math.pow(v,1.26)+1.18*Math.cos(v*24+x*.48);
   p.setXYZ(i,x+1.17*Math.sin(v*5+seed),y,z);
   const tint=new T.Color(0x4a5953).lerp(new T.Color(0x8a8982),v).lerp(new T.Color(0xe8e7da),blend(39,59,y+spurs*4));
   tint.multiplyScalar(.82+.18*Math.cos(x*1.61+v*.55));c.push(tint.r,tint.g,tint.b)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();
  const o=mesh(g,peaks,0,0,0);o.castShadow=false
 }
 // Broken dry-stone edging describes the bends as the road drops out of sight.
 const walls=[],firTrunks=[],firCrowns=[];
 for(let s=CLIMB+23;s<BRIDGE-41;s+=2.47){
  if(Math.abs(s-TOP)<58||Math.sin(s*.061)>.69)continue;
  const k=s<TOP?-1:1,{p,d}=atS(s,k*4.05,true);
  for(let j=0;j<2;j++)walls.push({x:p.x,y:p.y+.35*j-.09,z:p.z,sx:.69,sy:.43,sz:1.28,
   r:Math.atan2(d.x,d.z)+range(-.045,.045),rx:-Math.asin(d.y),color:j?0xb4a58d:0x898574})
 }
 instanced(new T.BoxGeometry(1,1,1),edgeStone,walls,true);
 for(let i=0;i<620;i++){
  const x=range(383,642),z=range(-17,103);
  if(Math.abs(x-531)<14||roadDist(x,z)<14.3||Math.hypot(x-447,z-24)<25)continue;
  const y=groundHeight(x,z),h=range(4.7,13.6);
  firTrunks.push({x,y:y+h*.22,z,sx:.165,sy:h*.56,sz:.165});
  for(let j=0;j<4;j++){
   const r=h*(.19-j*.029);
   firCrowns.push({x,y:y+h*(.41+j*.153),z,r:i*2,sx:r,sz:r,sy:h*.45,color:[0x233f39,0x365440,0x35534a,0x42654b][j]})
  }
 }
 instanced(new T.CylinderGeometry(.84,1,1,5),matBrown,firTrunks,false);
 instanced(new T.ConeGeometry(1,1,8),solid(0xf1ffff),firCrowns,false);
 for(let s=CLIMB-6;s<END;s+=3.3){
  if(Math.abs(s-BRIDGE)<30||Math.abs(s-TROLLS-18)<34)continue;
  for(let k of sides){
   const p=atS(s,k*range(6.6,16.8)).p;
   if(roadDist(p.x,p.z)<6.45)continue;
   const h=range(1.1,4.1)*(s<BRIDGE?1.15:.65);
   scree.push({x:p.x,y:p.y-.3,z:p.z,sx:range(.77,2.35),sy:h,sz:range(.86,2.35),r:range(0,6),rz:range(-.42,.42),color:rnd()<.3?0x9a9d7e:0x88847c})
  }
 }
 const crag=solid(0xced1cf);crag.flatShading=true;

 instanced(new T.DodecahedronGeometry(1,0),crag,scree,true);
 // Summit ring. Broken arcades surround an open approach beneath the last intact arch.
 const keep=group(scene,447,30.45,24.7);
 for(let j=0;j<19;j++){
  const a=2*P*j/19,g=group(keep,Math.sin(a)*7.2,0,Math.cos(a)*7.2);g.rotation.y=a;
  const h=7+Math.floor(3*Math.sin(a*2)+range(-1.5,2.7));
  for(let i=0;i<h;i++){
   if(j%5===1&&(i===5||i===6))continue;
   box(2.45,1.09,1.58,(i+j)%3?rock:slate,i%2?.15:-.12,i*1.1,0,g).rotation.y=range(-.11,.11)
  }
  if(j%3===0)box(.78,1.1*h+1,2.12,slate,0,.55*h-.13,.12,g);
  if(j%5===1&&h>6)box(1.44,1.74,.5,glow,0,6.03,-.46,g)
 }
 for(let [s,k] of [[TOP-47,1],[TOP-25,0],[TOP+2,-1],[TOP+24,1],[TOP+56,-1]]){
  const g=along(s,k*7.6,true);if(k)g.rotation.y+=P/2;
  arch(g,k?5.3:8.83,k?3:3.95,k?2.59:3.65,1.42,rock,.86,19,!!k);
 }
 const coals=new T.MeshBasicMaterial({color:new T.Color(3,.21,.012)});
 for(let [s,k] of [[CLIMB+17,1],[CLIMB+86,-1],[TOP-91,1],[TOP-42,-1],[TOP-15,1],[TOP+5,-1],[TOP+38,1],[TOP+89,-1]]){
  const g=along(s,k*4.71,true);
  lathe(g,0,-1,0,[[.58,0],[.5,1.27],[.35,1.45],[.3,2.34],[.74,2.89],[.74,3]],slate);
  const fire=group(g,0,1.98,0);
  for(let j=0;j<9;j++){
   const a=2.4*j;const o=mesh(new T.ConeGeometry(.23,range(.79,1.75),6),j%3?coals:glow,.36*Math.sin(a),.38,.36*Math.cos(a),fire);o.rotation.z=.24*Math.cos(a)
  }
  const p=fire.localToWorld(V(0,.49,0));halo(p.x,p.y,p.z,3.16,.75);const l=light(p,0xff7024,32);
  movingScenery.push({root:fire,move(t,station){
   fire.visible=Math.abs(s-station)<163;
   if(fire.visible){let n=.85+.21*Math.cos(t*7+s)+.2*Math.sin(t*11-s);fire.scale.y=n;fire.rotation.y=.66*t;l.intensity=37*n}
  }})
 }
 // Switchback markers lead down to the Hoarwell. The bridge has an
 // undercroft, raised parapets and two pairs of carved, stepped pylons.
 for(const k of sides){
  for(let s=BRIDGE-34;s<BRIDGE+35;s+=2.45){
   const g=along(s,k*3.78,true);
   box(.54,1.55,1.26,rock,0,.01,0,g);box(.71,.19,1.22,edgeStone,0,.81,0,g);
   if(Math.floor((s-BRIDGE+34)/2.45)%4===0)box(.69,1.22,.58,slate,0,.55,0,g);
  }
  for(const u of [-31,31]){
   const g=along(BRIDGE+u,k*4.25,true);
   lathe(g,0,-2,0,[[1.16,0],[1,2.65],[.7,2.82],[.55,5.31],[.87,5.48],[.66,5.75],[.16,6.96],[0,7.08]],rock,8);
   for(const y of [1.3,2.93])mesh(new T.CylinderGeometry(.73,.75,.16,8),bronze,0,y,0,g);
   for(const side of sides)rod(g,[0,2.12,.69],[.36*side,2.63,.61],.055,gold)
  }
 }
 for(const u of [-19,0,19]){
  const g=along(BRIDGE+u);g.rotation.y+=P/2;g.position.y-=5.65;
  arch(g,8.23,.9,3.87,7.71,rock,.79,15)
 }
 // Original stone giants are deliberately posed differently: peering, raising a
 // cudgel and slumping against a boulder. Their silhouettes bracket the road.
 function giant(s,k,pose,scale){
  const g=along(s,k*6.55);g.rotation.y+=k*.54;g.scale.setScalar(scale);
  const limb=(a,b,r)=>{rod(g,a,b,r,slate,9);ball(g,...b,r*1.12,r*1.08,r*1.03,slate)};
  const h=pose===2?-.67:0;
  for(const j of sides){
   const foot=[j*.69,.25,j*.38];
   ball(g,...foot,.54,.32,.85,slate);
   const knee=[j*(.67-h),1.4+h*.65,.37+j*.23];
   limb(foot,knee,.4);limb(knee,[j*.51,2.28+h,0],.58);
  }
  ball(g,0,2.54+h,.21,1.34,1.48,1.04,slate,2);ball(g,0,3.39+h,-.16,1.65,.98,.91,slate);
  const skull=group(g,0,4.19+h,.37);skull.rotation.z=pose===0?.23:-.22;skull.rotation.y=.36*k;
  ball(skull,0,.15,0,.79,.99,.81,slate,2);
  ball(skull,0,-.24,.55,.68,.55,.52,slate);
  ball(skull,0,-.31,1.03,.45,.106,.068,ink);
  for(let j of sides){
   ball(skull,j*.74,.21,-.04,.36,.26,.138,slate).rotation.z=.4*j;
   ball(skull,j*.32,.31,.71,.178,.11,.106,ink);
   ball(skull,j*.32,.45,.65,.395,.18,.18,rock).rotation.z=.32*j;
   mesh(new T.ConeGeometry(.094,.39,6),edgeStone,j*.4,-.22,.99,skull);
  }
  ball(skull,0,.22,.84,.25,.38,.31,rock);
  ball(skull,-.11,1.02,.01,.49,.14,.55,moss);
  for(let j of sides){
   const shoulder=[j*1.31,3.56+h,-.09],elbow=[j*1.84,2.38+h,.31],hand=[j*1.5,1.44+h,1.17];
   if(j===-k&&pose===0){elbow[1]=3.63;hand[0]=j*.54;hand[1]=4.89;hand[2]=1.1}
   if(j===k&&pose===1){elbow[1]=4.39;hand[1]=5.28;hand[2]=.72;rod(g,hand,[j*2.37,7,.09],.19,rock);ball(g,j*2.33,6.85,.1,.54,.96,.55,rock)}
   if(pose===2){hand[0]=.69*j;hand[1]=1.64;hand[2]=1.18}
   limb(shoulder,elbow,.47);limb(elbow,hand,.39);
   for(let l=0;l<3;l++)ball(g,hand[0]+.17*(l-1),hand[1]-.14,hand[2]+.3,.116,.244,.18,rock,0)
  }
 }
 giant(TROLLS+1,-1,0,1.1);giant(TROLLS+20,1,1,1.08);giant(TROLLS+40,-1,2,1.35);
 // The Bruinen: shoals in the shallows and a crest of white water sweeping
 // in from upriver. The wave passes behind the kart once it reaches the ford.
 const foam=new T.MeshBasicMaterial({color:0xcdffff,transparent:true,opacity:.66,depthWrite:false});
 const wake=group(),surf=[],ripples=[];
 for(let j=0;j<134;j++){
  const x=range(633,650),z=range(-9,84);
  if(Math.abs(z-37)<4)continue;
  const s=range(.09,.83);
  surf.push({x,y:.12,z,sx:s*1.32,sy:s*.81,sz:s,r:range(-2,2)});
  ripples.push({x,y:.256,z:z-.42*s,sx:s*1.7,sy:.039,sz:s*.88})
 }
 instanced(new T.DodecahedronGeometry(1),slate,surf);
 instanced(new T.IcosahedronGeometry(1),foam,ripples,false);
 const spray=solid(0x9ce1ed);spray.transparent=true;spray.opacity=.48;spray.depthWrite=false;
 const foamBalls=new T.InstancedMesh(new T.IcosahedronGeometry(1),spray,208),tmp=new T.Object3D();
 wake.add(foamBalls);foamBalls.frustumCulled=false;
 const drops=new T.InstancedMesh(new T.OctahedronGeometry(1),foam,96);drops.frustumCulled=false;wake.add(drops);
 const emit=(o,i,x,y,z,w,h,d)=>{
  tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.updateMatrix();o.setMatrixAt(i,tmp.matrix)
 };
 movingScenery.push({root:wake,move(t,s){
  const dist=s-FORD,atFall=Math.abs(s-FALLS)<10;
  wake.visible=atFall||Math.abs(dist)<90;if(!wake.visible)return;
  const u=blend(-50,20,dist);
  foamBalls.visible=!atFall;
  if(!atFall)for(let i=0;i<208;i++){
   const f=(i%52)/52,ang=i*6.53+t*4.81;
   const h=(.82+f*2.59)*(.86+.21*Math.sin(ang))*(1-blend(.6,1,u));
   const size=.27+.15*Math.cos(ang);
   emit(foamBalls,i,633+f*14,.26+(i%4)*h*.29,19+u*22+Math.cos(ang)*1.32-f*5,size,.14+h*.17,size*1.33)
  }
  foamBalls.instanceMatrix.needsUpdate=true;
  drops.visible=(atFall||dist>-26&&dist<12)&&Math.abs(sceneMarks.wheelSpeed)>1;
  if(!drops.visible)return;
  for(let i=0;i<96;i++){
   const a=(i*.618+t*1.85)%1,k=i%2?1:-1;
   const p=atS(s-a*6,k*(.47+a*(1.08+.65*Math.sin(i)))-sceneMarks.tyreOffset,true).p;
   emit(drops,i,p.x,p.y+.18+Math.sin(a*P)*(.59+.35*Math.cos(i)),p.z,.034,.12*(1-a),.047)
  }drops.instanceMatrix.needsUpdate=true
 }});
 // Terraced pavilions and open arcades. The final arch frames the courtyard beyond.
 const roofMats=[green,bronze,solid(0x398e84)];
 function pavilion(g,r,h,layers,style){
  const n=8;
  lathe(g,0,-12,0,[[r*1.12,0],[r,12],[r*1.11,12.3],[r*1.1,12.55],[r,12.8]],pale,n);
  const level=h/layers;
  for(let j=0;j<layers;j++){
   const b=j*level+.72;
   if(!j)mesh(new T.CylinderGeometry(r*.8,r*.81,level,n),pale,0,b+level/2,0,g);
   for(let i=0;i<n;i++){
    const a=i*2*P/n,x=Math.sin(a)*r*.93,z=Math.cos(a)*r*.93;
    lathe(g,x,b,z,[[.29,0],[.23,.45],[.136,.65],[.137,level-.73],[.32,level-.19],[.33,level]],marble,7);
    const w=group(g,Math.sin(a+P/n)*r*.72,b,Math.cos(a+P/n)*r*.72);w.rotation.y=a+P/n;
    if(!j){box(.84,level*.53,.19,green,0,level*.48,.12,w);for(let k of sides)box(.26,level*.41,.11,glow,k*.17,level*.48,.22,w)}
    for(let k of sides)rod(w,[k*r*.35,level-1.17,.33],[0,level,.33],.078,gold);
    if(j)box(r*.69,.12,.18,gold,0,.81,.36,w)
   }
   mesh(new T.CylinderGeometry(r*1.13,r*1.08,.49,n),marble,0,b+level,0,g);
   mesh(new T.CylinderGeometry(r*1.15,r*1.14,.12,n),gold,0,b+level+.16,0,g)
  }
  const H=h+.95;
  lathe(g,0,H,0,[[r*1.48,0],[r*1.1,r*.32],[r*.56,r*.94],[r*.23,r*1.47],[0,2*r]],roofMats[style%3],n);
  for(let i=0;i<n;i++){
   const a=i*2*P/n,x=Math.sin(a)*r,z=Math.cos(a)*r;
   rod(g,[1.47*x,H,1.47*z],[x*.56,H+.94*r,z*.56],.071,gold);
   rod(g,[x*.56,H+.94*r,z*.56],[0,H+2*r,0],.053,gold)
  }
  rod(g,[0,H+r,0],[0,H+2*r+1.85,0],.074,gold);ball(g,0,H+2*r+.76,0,.22,.47,.22,glow)
 }
 for(let [s,k,d,r,h,n,style] of [[VALLEY-19,1,17,3.6,10,2,0],[VALLEY+22,-1,14,4.4,11,2,1],
  [VALLEY+48,-1,23,3.5,17,3,2],[FALLS-34,1,15,4,13,2,2],[FALLS+58,-1,15,4,15,3,0],
  [END-45,1,13,3.35,9,2,1],[END-1,-1,14,5,12,2,2],[END-4,1,19,4.3,16,3,0]]){
  const g=along(s,d*k,true);g.position.y+=2.7;pavilion(g,r,h,n,style)
 }
 for(const [x,y,z,r,h,style] of [[783,22,48,6.9,16,1],[789,24,36,4,20,0],[780,24,61,4,20,0],[731,29,77,5,16,2],[758,28,5,6,15,1]]){
  pavilion(group(scene,x,y,z),r,h,3,style)
 }
 for(const [s,w,h] of [[VALLEY+3,8.9,3.8],[FALLS+45,8.86,4],[END-12,9.2,4.4]]){
  const g=along(s);arch(g,w,h,3.82,1.45,marble,.62);
  for(const k of sides){
   const x=k*(w/2+.32);
   lathe(g,x,-.4,.92,[[.44,0],[.44,.88],[.22,1.08],[.207,h+.14],[.48,h+.44],[.23,h+.76],[0,h+2.7]],gold);
   rod(g,[0,h+3.96,.99],[k*1.13,h+3.16,.99],.11,gold);
   rod(g,[0,h+2.31,.99],[k*1.13,h+3.16,.99],.11,gold);
   ball(g,x,h+.48,1,.42,.42,.42,glow)
  }
  ball(g,0,h+3.14,.98,.43,.68,.33,green);
 }
 // Striated, moving sheets of water. The racing arch carries a narrow lip
 // which breaks into a transparent veil as it meets the wheels.
 function falls(g,w,h,opacity){
  const m=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,
   uniforms:{clock,amount:{value:opacity}},vertexShader:`varying vec2 q;void main(){
    q=uv;vec3 p=position;p.z+=.86*(1.-q.y)*(1.-q.y);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,fragmentShader:`varying vec2 q;uniform float amount,clock;
    void main(){float u=q.x+sin(13.*q.y+clock*2.3)*.004;
    float flow=clock*4.+q.y*11.+sin(u*22.);
    float a=sin(u*97.+sin(flow))+sin(u*227.-cos(flow*1.2))+.46*sin(flow*3.5+u*181.);
    float n=clamp(.51+.19*a,0.,1.);float edge=smoothstep(0.,.1,q.x)*smoothstep(0.,.1,1.-q.x);
    gl_FragColor=vec4(mix(vec3(.15,.48,.58),vec3(.92,1.,1.),n),amount*edge*(n+.23));
    #include <colorspace_fragment>
   }`});
  const o=mesh(new T.PlaneGeometry(w,h,2,19),m,0,h/2-.37,0,g);o.castShadow=false;
  for(let i=0;i<29;i++){
   const x=range(-.49,.49)*w;
   if(opacity<.7&&Math.abs(x)<3.75)continue;
   const s=range(.17,.86);ball(g,x,.14,.93,s,s*.65,s*.87,foam,0)
  }
 }
 for(let [s,k,d,h,w] of [[VALLEY-12,-1,24,29,13],[VALLEY+28,1,24,36,12],[FALLS-10,-1,14,26,11],[FALLS+46,1,18,27,14],[END-22,-1,31,40,18]]){
  const g=along(s,k*d,true);g.rotation.y-=k*1.15;
  for(let i=-2;i<=2;i++)ball(g,i*w*.27,h*.28,-4.65,w*.35,h*(.75+.07*Math.abs(i)),4.9,slate);
  falls(g,w,h,.92)
 }
 const spill=along(FALLS);arch(spill,8.8,3.08,3.92,2.2,pale,.87);
 box(18,1.12,2.46,pale,0,7.82,0,spill);box(18,.13,2.6,gold,0,7.15,0,spill);
 for(const k of sides){
  box(4.5,13,2.46,rock,k*7.42,1.28,0,spill);
  falls(group(spill,k*6.27,0,1.5),4.76,8.47,.97)
 }
 falls(group(spill,0,0,1.48),10,8.46,.38);
 // Copper and yellow autumn canopies, each on a bent, forked trunk.
 const leaves=[],foliage=solid(0xffffff);
 for(let s=VALLEY-28,i=0;s<END;s+=10.6,i++)for(const k of sides){
  const p=atS(s,k*range(7.4,15.5)).p;
  if(roadDist(p.x,p.z)<8.25||Math.abs(s-FALLS)<19||rnd()<.13)continue;
  const g=group(scene,p.x,p.y,p.z);const h=range(3.6,8.1);
  rod(g,[0,-.55,0],[.54,h*.6,0],.31,darkWood);
  for(let j=0;j<6;j++){
   const a=j*2.39,x=Math.sin(a)*2.15,z=Math.cos(a)*2.1,y=h+range(-1.2,1.5);
   rod(g,[.54,h*.56,0],[x,y,z],.138,darkWood,6);
   for(let l=0;l<8;l++)leaves.push({x:p.x+x+range(-1,1),y:p.y+y+range(-.79,.83),z:p.z+z+range(-1.24,1.13),r:a,sx:range(.72,1.69),sy:range(.42,1.1),sz:1.12,color:[0xe69933,0xf6c640,0xc57723,0xd7b638,0xb54919][(i+j+l)%5]})
  }
 }
 instanced(new T.IcosahedronGeometry(1,1),foliage,leaves,false);
 const litter=[];
 for(let i=0;i<730;i++){
  const s=range(VALLEY+12,END-5),p=atS(s,(i%2?1:-1)*range(2.57,3.76),true).p;
  litter.push({x:p.x,y:p.y+.032,z:p.z,sx:.097,sy:.019,sz:.19,r:range(0,6),color:[0xe6ad2e,0xeca150,0xbd5b20][i%3]})
 }
 instanced(new T.OctahedronGeometry(1),foliage,litter,false);
 for(let s=VALLEY;s<END;s+=4.8)for(const k of sides){
  let g=along(s,k*3.88,true);
  box(.39,1.7,2.43,pale,0,-.59,0,g);
  box(.19,.13,2.45,gold,0,.95,0,g);
  lathe(g,0,0,0,[[.23,.23],[.098,.44],[.11,.79],[.25,1],[.09,1.18],[0,1.29]],marble,7)
 }
 for(let i=0;i<16;i++)for(let j=0;j<3;j++){
  const g=along(END-4+j*.96,(i-7.5)*.47,true);
  box(.471,.028,.48,(i+j)%2?ink:marble,0,.016,0,g)
 }
 const crest=atS(END-12);
 worldSign('RIVENDELL',crest.p.x-crest.d.x*1.32,crest.p.y+6.11,crest.p.z-crest.d.z*1.32,Math.atan2(-crest.d.x,-crest.d.z),6.4,1.06);
}
