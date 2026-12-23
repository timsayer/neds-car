// Half-timbered buildings, jettied shops, mill, and courtyard coaching inn.
// All dimensions are in scene units. Local +Z faces the street.
import * as T from 'three';
import {gateOpen,atS,groundHeight,station,INN,END,BREE,roadDist,WIDTH,SCALE} from './route.js';
const V=(...p)=>new T.Vector3(...p);
const PI=Math.PI;
import {signArt} from '../sign.js'
export function buildTown(env){
 const {scene,box,mesh,lineRod,solid,stoneWall,darkWood,glow,roofTiles,plasterTex,sn,wd,halo,lights,buildings,housePos,movingScenery,sceneMarks,edgeStone,matDark,matBrown}=env;
 const patina=solid(0x446762),iron=solid(0x302c2b),brass=solid(0xcc9142,.5,.33),white=solid(0xead8af),red=solid(0x9c3831),fir=solid(0x284b45),bark=solid(0x623827),slate=solid(0x554c4e);
 const plaster=[0xe8cea0,0xcfa675,0x9eac98,0xc8bdaf,0xb3836c,0xb6c5bc,0xd6b679,0xe3d9bc].map(color=>new T.MeshStandardMaterial({map:plasterTex,color,roughness:1,normalMap:sn,normalScale:new T.Vector2(.15,.15)}));
 const roofs=[0x94513f,0x5b6381,0x996b45,0x705251,0x566663].map(color=>new T.MeshStandardMaterial({map:roofTiles,color,roughness:.97,side:T.DoubleSide}));
 const glass=[0xffcd73,0xffe9b9,0xb57945,0x5a7277].map(color=>new T.MeshBasicMaterial({color}));
 function group(x,y,z,angle=0,parent=scene){const g=new T.Group();g.position.set(x,y,z);g.rotation.y=angle;parent.add(g);return g}
 function stick(g,a,b,r=.075,m=darkWood){return lineRod(V(...a),V(...b),r,m,g)}
 function post(g,x,y,z,ht,r=.15,m=darkWood){return box(r,ht,r,m,x,y+ht/2,z,g)}
 function face(g,pts,m){const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3));geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,.5,1],2));geo.computeVertexNormals();return mesh(geo,m,0,0,0,g)}
 function light(g,x,y,z,intensity=9){const p=g.localToWorld(V(x,y,z));const l=new T.PointLight(0xffb863,intensity,9,1.75);l.position.copy(p);lights.push(l);halo(p.x,p.y,p.z,1.8,.7)}
 function lantern(g,x,y,z){box(.39,.44,.39,glow,x,y,z,g);for(let d of [-1,1]){box(.5,.08,.5,iron,x,y+.24*d,z,g);for(let e of [-1,1])post(g,x+d*.175,y-.25,z+e*.175,.5,.035,iron)}mesh(new T.ConeGeometry(.37,.22,4),iron,x,y+.38,z,g).rotation.y=PI/4;light(g,x,y,z+.23,10)}
 function barrel(g,x,z,y=0){mesh(new T.CylinderGeometry(.36,.36,.88,12),matBrown,x,y+.44,z,g);for(let i of [.12,.72])mesh(new T.CylinderGeometry(.38,.38,.064,12),iron,x,y+i,z,g)}
 function board(g,x,y,z,name,w=3.4,pony=false){const h=w*(pony?.208:.229);box(w+.18,h+.18,.18,darkWood,x,y,z,g);mesh(new T.PlaneGeometry(w,h),signArt(name,pony),x,y,z+.102,g)}
 function window(g,x,y,z,w,h,i,shutters=false){
  box(w+.18,h+.2,.11,darkWood,x,y,z,g);box(w,h,.09,glass[i%4],x,y,z+.06,g);
  const n=w>1.32?3:2;for(let j=1;j<n;j++)box(.065,h,.09,darkWood,x+(j/n-.5)*w,y,z+.12,g);
  box(w,.065,.07,darkWood,x,y+.09*h,z+.12,g);box(w+.36,.13,.27,matBrown,x,y-h*.5-.09,z+.09,g);
  if(shutters)for(let side of [-1,1]){const u=x+side*(.5*w+.27);box(.37,h+.1,.09,i%2?fir:red,u,y,z+.03,g);for(let b of [-1,1])box(.39,.066,.11,darkWood,u,y+b*.34*h,z+.08,g)}
 }
 function door(g,x,z,wood,y=0){
  box(1.41,2.29,.18,darkWood,x,1.14+y,z,g);box(1.14,2.12,.13,wood,x,1.07+y,z+.1,g);
  for(let k=-2;k<=2;k++)box(.02,2.08,.04,iron,x+k*.19,1.07+y,z+.17,g);
  for(let k of [.39,1.64])box(.49,.07,.06,iron,x-.3,k+y,z+.2,g);
  mesh(new T.SphereGeometry(.075,7,5),brass,x+.36,y+1.03,z+.21,g);box(1.72,.26,.67,edgeStone,x,y,z+.26,g)
 }
 function roof(g,w,d,h,rise,m,wall,eave=.29){
  const a=w/2+eave,len=Math.hypot(a,rise),z=d/2;
  for(const e of [-1,1]){const roofPanel=box(len+.06,.22,d+eave*2,m,e*a/2,h+rise/2,0,g);roofPanel.rotation.z=-e*Math.atan2(rise,a);
   box(.18,.22,d+.52,darkWood,e*a,h-.095,0,g);
   for(let j of [-1,1])stick(g,[0,h+rise+.04,j*(z+eave)],[e*a,h,j*(z+eave)],.105,darkWood)
  }
  for(let j of [-1,1]){const z1=j*(z+.02);face(g,[[-w*.5*j,h,z1],[w*.5*j,h,z1],[0,h+rise,z1]],wall);post(g,0,h,z1+.035*j,rise,.145);box(w,.17,.17,darkWood,0,h,z1,g);
   for(let k of [-1,1])stick(g,[0,h+.04,z1+.03*j],[k*w*.26,h+rise*.45,z1+.03*j],.085)}
  box(.23,.18,d+eave*2+.12,matBrown,0,h+rise+.12,0,g)
 }
 function arch(g,w,z,top,rise){
  // Elliptical lining of individually tapered voussoirs. Clear span exceeds the whole road.
  const a=w/2;for(let i=0;i<23;i++){
   const arc=(j,r)=>[Math.cos(PI*j/23)*(a+r),top+Math.sin(PI*j/23)*(rise+r)];
   const pts=[arc(i,0),arc(i,.49),arc(i+1,.49),arc(i+1,0)],sh=new T.Shape(pts.map(t=>new T.Vector2(...t)));
   const brick=new T.ExtrudeGeometry(sh,{depth:.49,bevelEnabled:false});mesh(brick,i===11?white:i%2?edgeStone:stoneWall,0,0,z-.22,g)
  }
  for(const k of [-1,1]){for(let i=0;i<7;i++)box(.55,top/7-.02,.52,i%2?edgeStone:stoneWall,k*(a+.245),top*(i+.5)/7,z,g)}
 }
 function gallery(g,w,y,z){
  box(w,.24,1.62,darkWood,0,y,z+.7,g);const n=Math.ceil(w/2.5);
  for(let i=0;i<=n;i++){const x=w*(i/n-.5);post(g,x,0,z+1.36,y+2.34,.18);for(let k of [-1,1])if(i+k>=0&&i+k<=n)stick(g,[x,y-.82,z+1.36],[x+k*.74,y,z+1.36],.1)}
  for(let i=0;i<=n*6;i++)post(g,w*(i/n/6-.5),y+.09,z+1.37,.9,.072,white);
  box(w+.16,.13,.16,matBrown,0,y+1,z+1.37,g);box(w,.17,1.9,roofs[0],0,y+2.48,z+.86,g).rotation.x=.21
 }
 function awning(g,w,y,z,color,market){
  const n=9;for(let i=0;i<n;i++){let x=(i-4)*w/n;box(w/n+.012,.13,1.6,i%2?white:color,x,y,z+.73,g).rotation.x=.32;box(w/n,.24,.12,i%2?white:color,x,y-.32,z+1.44,g)}
  for(let k of [-1,1])post(g,k*(w/2-.1),-.38,z+1.34,y+.16,.09);
  if(market){box(w*.8,.84,1,matBrown,0,.41,z+.76,g);for(let j=0;j<21;j++)mesh(new T.IcosahedronGeometry(.155,0),[red,brass,fir][j%3],(Math.floor(j/3)-3)*w*.093,.93+(j%3===1?.13:0),z+.52+j%3*.21,g)}
 }
 const typeName=['BAKERY','THE SMITHY','CIDER PRESS','WEAVER','STABLES','BOOKS','APOTHECARY','COOPER'];
 const trades=new Set();
 function house(p,ang,w,d,floors,kind,colour,shape,id){
  if(trades.has(kind))kind=8;
  else trades.add(kind);
  const g=group(p.x,p.y,p.z,ang),h=floors*2.63+.33,front=d/2,wall=plaster[colour],top=shape==='jetty'||shape==='turret'?.42:0;
  const z=front+top; const m=roofs[(colour+kind)%5];
  box(w+.12,3.54,d+.08,stoneWall,0,-1.25,0,g);
  box(w,2.37,d,kind===1||kind===4?stoneWall:wall,0,1.66,0,g);
  if(floors>1)box(w+top,h-2.79,d+top,wall,0,(h+2.79)/2,top/2,g);
  for(let l=0;l<floors;l++){let y=l*2.63+.29,zz=l?z:front,W=w+(l?top:0);
   box(W+.34,.19,d+.16+(l?top:0),darkWood,0,y,l?top/2:0,g);
   for(let k of [-1,1]){
    post(g,k*(W/2-.025),y,zz+.01,2.62,.19);
    if(l>0||kind===4)stick(g,[k*(W/2-.12),y+.03,zz+.065],[k*(W/2-1.15),y+2.5,zz+.065],.083);
    let side=group(k*W*.5,0,0,k*PI/2,g);
    for(let j of [-1,1]){window(side,j*d*.24,y+1.32,.035,.8,1.05,(id+l+(j+1))%4);post(side,j*(front-.05),y,.015,2.62,.15)}
    box(d,.15,.15,darkWood,0,y+2.64,.02,side)
   }
   if(l>0){const n=w>=7.1?3:2;for(let j=0;j<n;j++)window(g,(j+.5-n*.5)*(W-.6)/n,y+1.36,zz+.06,Math.min(W/n*.53,1.46),1.17,(kind+j+l)%4,kind%3===2);
    for(let j=1;j<n;j++)post(g,(j/n-.5)*(W-.6),y,zz+.06,2.61,.16);
    if(top>0&&l===1)for(let j=-2;j<=2;j++)stick(g,[j*w*.19,y-.64,front],[j*w*.19,y,z+.14],.09)
   }
  }
  const reverse=shape==='long'||shape==='dormer'||shape==='gallery';
  const rise=shape==='low'?1.12:Math.min(3.85,(reverse?d:w)*(.32+.055*(id%4)));
  const rg=group(0,0,top/2,reverse?PI*.5:0,g);roof(rg,reverse?d+top:w+top,reverse?w+top:d+top,h,rise,m,wall);
  if(shape==='dormer'||shape==='long')for(const side of (w<6?[0]:[-1,1])){const dorm=group(side*w*.23,h-.04,front-.57,0,g);box(1.61,1.28,1.74,wall,0,.56,0,dorm);roof(dorm,1.66,1.88,1.18,.91,m,wall,.13);window(dorm,0,.6,.9,.81,.76,1)}
  if(shape==='gallery')gallery(g,w,2.96,front);
  if(shape==='turret'){const tx=w*.39;mesh(new T.CylinderGeometry(1.16,1.32,h+1,8),wall,tx,h/2+.25,front-.23,g);mesh(new T.ConeGeometry(1.59,3.4,8),patina,tx,h+2.42,front-.23,g);window(g,tx,h-.52,front+.98,.67,1.1,0);post(g,tx,h+3.8,front-.23,1,.078,brass)}
  let cx=(id%2?1:-1)*w*.29;box(.82,3.3,.82,stoneWall,cx,h+rise*.5+.56,-d*.2,g);box(.98,.18,.98,slate,cx,h+rise*.5+2.17,-d*.2,g);
  if(id%2)for(let k of [-1,1])mesh(new T.CylinderGeometry(.13,.16,.55,9),red,cx+k*.19,h+rise*.5+2.51,-d*.2,g);
  const xdoor=(kind%2?-1:1)*w*.23;door(g,xdoor,front+.08,[red,fir,matBrown,patina][kind%4]);window(g,-xdoor,1.52,front+.1,Math.min(w*.34,2.45),1.34,id%3,kind===5);
  if(kind===0||kind===3||kind===6)awning(g,w*.93,2.69,front,[red,fir,patina][kind/3],kind!==3);
  if(kind===1){
   const shoe=mesh(new T.TorusGeometry(.41,.078,7,18,PI*1.42),iron,0,2.21,front+.21,g);
   shoe.rotation.z=.79*PI;
   const forge=group(-xdoor,0,front+1.01,0,g);
   box(1.57,.8,1.21,stoneWall,0,.39,0,forge);
   const ember=new T.MeshBasicMaterial({color:0xff6415});
   for(let j=0;j<9;j++)mesh(new T.DodecahedronGeometry(.17,0),ember,(j%3-1)*.28,.85,(Math.floor(j/3)-1)*.28,forge);
   light(forge,0,1.22,.22,22);
   const anvil=group(xdoor,0,front+1.21,0,g);box(.6,.78,.53,bark,0,.36,0,anvil);box(.99,.27,.45,iron,0,.87,0,anvil);
   mesh(new T.ConeGeometry(.17,.52,6),iron,.68,.9,0,anvil).rotation.z=-PI/2;
   const hammer=group(.48,1.32,.2,0,anvil);box(.8,.06,.065,matBrown,-.34,0,0,hammer);box(.24,.34,.22,iron,-.72,0,0,hammer);
   movingScenery.push({root:hammer,move(t){hammer.rotation.z=.18-.92*Math.abs(Math.sin(3.5*t))}});
   lantern(g,xdoor+.86,2.1,front+.38)}
  if(kind===7||kind===2)for(let n=0;n<3;n++)barrel(g,-xdoor+(n-1)*.82,front+.59);
  if(kind<8){const a=group((id%2?1:-1)*(w/2-.72),0,front+1.6,id%2?PI*.47:-PI*.47,g);box(.14,.14,2.15,darkWood,a.position.x,3.75,front+.94,g);board(a,0,3.38,0,typeName[kind],2.55);board(group(0,0,0,PI,a),0,3.38,0,typeName[kind],2.55)}
  housePos.push([p.x,p.z,Math.max(w,d)*.64]);buildings.push({p,angle:ang});return g
 }
 if(env.town){
 // Each street plot has its own frontage, trade, roof shape and palette.
 // Hand-space the fronts in metres. Along the bend the outer buildings
 // are wider, and the inside row has smaller, tightly packed timber bays.
 const plots=[
 [1,1,6.6,5.4,2,1,0,'gallery'],[3,-1,7.8,5,2,6,2,'turret'],
 [19,1,7.4,5.8,2,3,1,'dormer'],[20,-1,6.2,5,1,7,6,'low'],
 [35,1,5.5,5,3,5,5,'jetty'],[37,-1,7.8,6.4,2,0,3,'long'],
 [51,1,7.6,5.4,2,2,4,'long'],[54,-1,6,5.5,2,8,7,'jetty'],
 [68,1,6.1,5,2,4,0,'low'],[70,-1,7.4,6.1,3,8,1,'gallery'],
 [84,1,7.1,6,3,8,2,'turret'],[87,-1,6.9,5.2,2,8,4,'dormer'],
 [101,1,7,6,2,8,5,'jetty'],[105,-1,7.9,6.2,1,8,3,'long']
 ]
 const built=[]
 for(const [id,[dist,k,w,d,n,kind,c,shape]] of plots.entries()){
  const s=BREE+dist,centre=atS(s).p
  let p=atS(s,k*(d*.5+6.42+.29*Math.sin(id*2.1))).p
  if(roadDist(p.x,p.z)<d/2+5.13||built.some(t=>p.distanceTo(t.p)<(w+t.w)*.43))continue
  const a=Math.atan2(centre.x-p.x,centre.z-p.z)+.073*Math.sin(7.7*id)
  p.y=centre.y-.12
  const facade=house(p,a,w,d,n,kind,c,shape,id)
  facade.rotation.order='YXZ'
  facade.rotation.z=.052*Math.cos(4.1*id)
  facade.rotation.x=[.076,-.036,.023,.063,-.026][id%5]
  built.push({p,w})
  const z=d/2+.18
  // The trades are recognisable from either approach, even at speed.
  if(kind===3||kind===5){
   for(let j=0;j<8;j++){
    const x=(j-3.5)*.62,height=.98+.34*Math.cos(j*2.6)
    const cloth=[red,fir,white,patina,plaster[1]][j%5]
    if(kind===3){
     stick(facade,[x-.3,4.05,z+.49],[x+.3,4.05,z+.49],.044)
     box(.58,height,.069,cloth,x,4.05-height/2,z+.48,facade)
     box(.58,.08,.074,brass,x,4.22-height,z+.49,facade)
    }else{
     box(.55,height*.66,.35,cloth,x,.57,z+.26,facade)
     for(let h of [.39,.51])box(.54,.052,.38,brass,x,h,z+.26,facade)
    }
   }
  }
  if(kind===6||kind===0||id===9){
   for(let j=0;j<3;j++){
    const x=(j-1)*w*.31,y=n>1?3.64:1.12
    box(1.68,.34,.53,bark,x,y,z+.19,facade)
    for(let l=0;l<11;l++){
     const a=x+.735*Math.sin(l*2.4),h=y+.21+.16*Math.cos(l)
     mesh(new T.IcosahedronGeometry(.23,0),fir,a,h,z+.37,facade)
     mesh(new T.IcosahedronGeometry(.127,0),[red,white,brass][l%3],a,h+.18,z+.49,facade)
    }
   }
  }
  if(kind===2||kind===0){
   const tray=group(0,.79,z+.51,0,facade)
   box(4,.17,1.08,darkWood,0,0,0,tray)
   for(let k of [-1,1])post(tray,k*1.77,-.94,0,.99,.17)
   for(let j=0;j<18;j++){
    const produce=mesh(new T.SphereGeometry(.18,8,5),kind===2?(j%3?red:fir):plaster[1],(j%6-2.5)*.61,.24,Math.floor(j/6)*.31-.33,tray)
    if(kind===0)produce.scale.set(1.58,.85,.8)
   }
  }
  if(id===10){
   const clock=group(0,7.66,z+.33,0,facade)
   mesh(new T.CircleGeometry(1.06,32),white,0,0,0,clock)
   mesh(new T.TorusGeometry(1.02,.125,6,32),brass,0,0,.04,clock)
   for(let j=0;j<12;j++)box(.066,.16,.07,iron,.84*Math.sin(j*PI/6),.84*Math.cos(j*PI/6),.09,clock).rotation.z=-j*PI/6
   stick(clock,[0,0,.11],[.54,.33,.11],.054,iron);stick(clock,[0,0,.11],[-.52,.5,.11],.041,iron)
  }
 }
 sceneMarks.shops=built.length;sceneMarks.trades=[...trades].map(i=>typeName[i]);
 // A carriage entrance with two projecting wings, an open passage and a
 // courtyard enclosed on three sides. The race line passes under the arch.
 const gate=atS(INN).p,end=atS(INN+55).p;
 const inn=group(gate.x,gate.y-.055,gate.z,-PI/2);
 const tawny=plaster[0],roofRed=roofs[0];
 const outer=4.15,base=3.33,rise=1.18;
 // The broad apron meets the road without a grass strip or a second deck
 // over the racing line. Older stones and flower boxes dress both galleries.
 const yardMat=stoneWall.clone();yardMat.color.setHex(0xaca693);
 for(let k of [-1,1]){
  const apron=box(4.62,.24,26.02,yardMat,k*6.06,-.002,-16.09,inn);
  const uv=apron.geometry.attributes.uv;for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)*1.4,uv.getY(j)*7);
 }
 
 const bloom=[solid(0xbd3f40),solid(0xe69251),solid(0xe1bc75)],ivy=solid(0x577336);
 function planter(g,x,y,z,r){
  box(r*2.28,.37,.54,bark,x,y,z,g);
  for(let j=0;j<12;j++){let xx=x+r*Math.sin(j*7.1),yy=y+.25+.08*Math.cos(j*2.1),zz=z+.14*Math.sin(j*2.35);mesh(new T.IcosahedronGeometry(.22,0),ivy,xx,yy,zz,g);mesh(new T.IcosahedronGeometry(.111,0),bloom[j%3],xx,yy+.14,zz+.13,g)}
 }
 for(const k of [-1,1]){
  // A single whitewashed pub and a low carriage shed share the yard.
  const x=k*7.97;
  if(k===1){
  box(7.6,7.05,6.5,tawny,x,3.49,0,inn);box(7.64,1.72,6.65,stoneWall,x,.72,0,inn);
  const side=group(x,0,.22,0,inn);roof(side,7.6,6.77,7.02,k===1?3.68:3.19,roofRed,tawny);
  for(let dx of [-3.62,0,3.62])post(side,dx,0,3.4,7,.22);
  for(let y of [1.24,3.53,6.92])box(7.62,.23,.24,darkWood,0,y,3.41,side);
  for(let j of [-1,1]){
   window(side,j*1.75,2.28,3.54,1.8,1.45,j===1?0:1);planter(side,j*1.75,1.25,3.79,1.04);
   window(side,j*1.75,5.24,3.54,1.52,1.85,j===1?1:0,true);
   stick(side,[j*.09,3.63,3.56],[j*3.55,6.88,3.56],.105)
  }
  window(side,0,8.06,3.47,1.08,1.17,0);
  box(1.14,4.45,1.12,stoneWall,k*2.6,8.2,-.66,side);box(1.34,.22,1.32,slate,k*2.6,10.4,-.66,side);
  }else{
   const shed=group(-6.94,0,.71,0,inn)
   box(5.4,3.18,5.6,stoneWall,0,1.51,0,shed)
   roof(shed,5.67,5.73,3.21,1.53,roofs[3],tawny)
   door(shed,-.82,2.84,fir)
   window(shed,1.01,1.69,2.82,1.38,1.16,0,true)
   planter(shed,1.01,.92,3.02,.85)
   box(.76,3.05,.72,stoneWall,-1.56,4.52,-1.47,shed)
  }
  lantern(inn,k*4.89,2.47,3.99);
  for(let j=0;j<3;j++)barrel(inn,k*(7.6+j*.83),4.21);
  // Paired inward-opening coach gates. Each hinge uses the same distance
  // function as the kart's approach, so even a slow driver sees it open.
  for(const [i,z] of [[0,3.37],[1,-30.58]]){
   const hinge=group(k*4.12,.02,z,0,inn),w=4.105,wood=i?matBrown:fir;
   for(let n=0;n<12;n++){
    let x=(n+.5)*w/12,h=3.43+(i?.2:1.55*Math.sqrt(1-(1-x/w)**2));
    box(w/12-.012,h,.18,wood,-k*x,h/2,0,hinge);
   }
   for(const h of [.45,1.77,3.19]){
    box(4.07,.14,.23,iron,-k*w/2,h,0,hinge);
    for(let j=0;j<6;j++)mesh(new T.SphereGeometry(.057,6,4),brass,-k*(.26+j*.69),h,.121,hinge)
   }
   stick(hinge,[-k*.08,.4,.15],[-k*3.95,3.15,.15],.118,darkWood);
   mesh(new T.TorusGeometry(.21,.047,7,20),brass,-k*3.65,1.73,.25,hinge);
   movingScenery.push({root:hinge,move(t,s){hinge.rotation.y=-k*gateOpen(s,i)*PI*.5}})
  }
  for(let j=0;j<3;j++)lantern(inn,k*3.98,3.16,2.4-j*2.4);
  // Enclosed gallery and stable wings along the courtyard.
  if(k===1){
  const wing=group(k*10.9,0,-16,-k*PI*.5,inn);
  box(25,5.65,5.3,tawny,0,2.78,0,wing);const wg=group(0,0,0,PI*.5,wing);roof(wg,5.48,25.01,5.63,2.12,roofs[3],tawny);
  for(let j=-2;j<=2;j++){door(wing,j*4.87,2.68,j%2?fir:matBrown);window(wing,j*4.87,4.14,2.74,1.35,1.25,j===0?1:0);barrel(wing,j*4.87+1.28,3.3)}
  gallery(wing,24.78,2.83,2.74);
  for(let x of [-9.5,-5,0,5,9.5])planter(wing,x,3.49,4.26,1.08);
  }else{
   for(let z=-5.3;z>=-28;z-=3.1){
    post(inn,-7.78,0,z,2.39,.16);barrel(inn,-7.39,z)
    for(let y of [.36,.92,1.46])box(.12,.17,3.2,bark,-7.78,y,z-1.57,inn)
    lantern(inn,-7.78,2.62,z)
   }
   const canopy=group(-9.72,0,-17,0,inn)
   box(4.64,.22,18.2,roofs[2],0,4.55,0,canopy).rotation.z=-.18
   for(let z of [-8.84,0,8.84])post(canopy,1.88,0,z,4.32,.23)
  }
  for(let j=0;j<9;j++){const z=-6.7-j*2.08,p=V(k*6.48,4.57,z);mesh(new T.SphereGeometry(.16,8,6),glow,...p.toArray(),inn)}
  // Short walls and tall foliage close the horizon on the approach.
  for(let j=0;j<4;j++){
   let x=k*(12.24+j*1.26);box(1.32,2.15,1.1,stoneWall,x,.81,1,inn);
   mesh(new T.DodecahedronGeometry(1.67,1),ivy,x,1.62+.47*Math.sin(j),-.53,inn)
  }
  for(let z of [-5.84,-13.3,-20.44])lantern(inn,k*6.65,2.21,z)
 }
 // Fill the area above a genuine elliptical aperture through the gatehouse.
 const spandrel=new T.Shape();spandrel.moveTo(-outer,base);for(let j=0;j<=32;j++){const a=PI*(1-j/32);spandrel.lineTo(outer*Math.cos(a),base+rise*Math.sin(a))}
 spandrel.lineTo(outer,6.34);spandrel.lineTo(-outer,6.34);spandrel.closePath();
 mesh(new T.ExtrudeGeometry(spandrel,{depth:6.55,bevelEnabled:false}),stoneWall,0,0,-3.275,inn);
 for(let z of [3.45,-3.45])arch(inn,outer*2,z,base,rise);
 const cross=group(0,0,0,PI/2,inn);roof(cross,6.9,8.7,6.25,1.26,roofs[0],tawny);
 board(inn,0,5.54,3.84,'THE PRANCING PONY',8.33,true);
 for(let k of [-1,1]){light(inn,3.4*k,5,4.55,17)}
 const rear=group(0,0,-31.56,0,inn);
 // Leave the back courtyard open beneath the trees. Two short stone
 // posts carry the last pair of doors and a lantern on each pier.
 for(const k of [-1,1]){
  box(1.17,4.21,1.17,stoneWall,k*4.75,1.97,1,rear)
  box(1.46,.2,1.46,slate,k*4.75,4.12,1,rear)
  lantern(rear,k*4.75,4.54,1)
  box(4.4,1.36,.57,stoneWall,k*7.34,.61,1,rear)
  planter(rear,k*7.34,1.39,1,1.82)
 }

 sceneMarks.innFront=INN-3.87*SCALE;
 sceneMarks.innClearance=outer*2-WIDTH;
 housePos.push([gate.x,gate.z,15],[end.x,end.z,16]);
 }else{
 // Mill is a separate working landmark facing the water, with an overshot
 // wheel, two shuttered storeys, a hoist and a lantern on a small jetty.
 const mill=group(-21.03,.28,1.8,PI*.5);
 box(8,7.6,5.8,stoneWall,0,.89,0,mill);box(8.45,2.65,6.15,plaster[0],0,5.66,0,mill);
 roof(mill,8.6,6.35,7,2.82,roofs[0],plaster[0]);
 for(let k of [-1,1]){window(mill,k*2.45,5.8,3.19,1.38,1.46,0,true);for(let z of [-2.4,0,2.4])post(mill,k*4.2,4.27,z,2.74,.19)}
 for(let y of [4.4,6.88])box(8.65,.2,6.48,darkWood,0,y,0,mill);
 post(mill,0,4.38,3.16,2.62,.24);
 box(1.03,4.6,1.06,stoneWall,-2.33,8.43,-1.37,mill);
 const wheel=group(0,2,4.16,0,mill);
 for(let z of [-.54,.54]){mesh(new T.TorusGeometry(2.56,.125,6,44),matBrown,0,0,z,wheel);mesh(new T.TorusGeometry(2.2,.08,5,44),darkWood,0,0,z,wheel)}
 for(let j=0;j<22;j++){const a=j*PI/11,x=Math.cos(a),y=Math.sin(a);box(.31,.14,1.28,matBrown,2.61*x,2.61*y,0,wheel).rotation.z=a;if(j%2===0)for(let z of [-.54,.54])stick(wheel,[0,0,z],[2.54*x,2.54*y,z],.088)}
 stick(mill,[0,2,2.82],[0,2,5.02],.27,iron);
 movingScenery.push({root:wheel,move(t){wheel.rotation.z=-t*.55}});
 housePos.push([-21,1.8,5.25]);
}
}
