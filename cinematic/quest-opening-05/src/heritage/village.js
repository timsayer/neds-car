import * as T from 'three';
import {hillocks,blend,atS,groundHeight,station,roadDist,pondDistance,P0,SCALE} from './route.js';
import {gandalf} from '../gandalf.js'
import {RiderEncounter} from '../riders.js';
const V=(...p)=>new T.Vector3(...p),PI=Math.PI;
export function buildVillage(env){
 const {scene,box,mesh,lineRod,solid,stoneWall,darkWood,glow,halo,lights,buildings,housePos,movingScenery,sceneMarks,edgeStone,matDark,matBrown,house,characterModels,wood,turf,instanced,rnd,range,worldSign,partyCentre}=env;
 const metals=solid(0xb98b44,.44,.35),red=solid(0xad3c2a),cream=solid(0xf5e1b0),green=solid(0x376954),ochre=solid(0xd69d32),blue=solid(0x436b7c),brown=solid(0x855033),tOak=solid(0xba8147);
 const sod=turf.clone();sod.vertexColors=false;sod.color.setHex(0x86ae63);
 const flowerMats=[0xefd185,0xf08842,0xda4964,0xfff3cc,0x9588df].map(c=>solid(c)), leaf=solid(0x557e35);
 const sphere=new T.SphereGeometry(1,16,10);
 function bulb(g,m,x,y,z,a,b=a,c=a){const o=mesh(sphere,m,x,y,z,g);o.scale.set(a,b,c);return o}
 function group(p,angle=0,parent=scene){const g=new T.Group();g.position.copy(p);g.rotation.y=angle;parent.add(g);return g}
 function stick(g,a,b,r=.06,m=darkWood){return lineRod(V(...a),V(...b),r,m,g)}
 const garden=[],posy=[],leafy=[],stones=[];
 const lane=(s,off)=>{const p=atS(s,off).p,c=atS(s).p;return {p,a:Math.atan2(c.x-p.x,c.z-p.z)}};
 function plant(x,z,r,m=0){if(roadDist(x,z)<3.9||pondDistance(x,z)<1.13)return;let y=groundHeight(x,z);garden.push({x,y:y+r*.42,z,sx:r,sy:r*.79,sz:r,color:[0x648841,0x44672e,0x5f7528][m%3]});for(let j=0;j<3;j++)posy.push({x:x+range(-r*.8,r*.8),z:z+range(-r*.75,r*.75),y:y+r*range(.93,1.28),s:range(.05,.097),color:[0xffb95f,0xff756c,0xefe9cd,0xbb92d7][m%4]})}
 function fence(g,x0,z0,x1,z1,n,white=false){
  let last;for(let i=0;i<=n;i++){let p=g.localToWorld(V(x0+(x1-x0)*i/n,0,z0+(z1-z0)*i/n));p.y=groundHeight(p.x,p.z);if(roadDist(p.x,p.z)<4.05){last=null;continue}const m=white?cream:matBrown;box(.14,1.03,.14,m,p.x,p.y+.49,p.z).rotation.y=g.rotation.y;mesh(new T.ConeGeometry(.12,.14,4),m,p.x,p.y+1.07,p.z).rotation.y=g.rotation.y+PI/4;
  if(last)for(let y of [.35,.77])lineRod(p.clone().add(V(0,y,0)),last.clone().add(V(0,y,0)),.051,m);last=p}
 }
 function round(g,x,y,z,r,m,door=false){
  const disk=mesh(new T.CylinderGeometry(r,r,.18,44),m,x,y,z,g);disk.rotation.x=PI/2;
  for(let k of [0,1])mesh(new T.TorusGeometry(r+.085*k,k?.087:.046,7,40),k?darkWood:metals,x,y,z+.145,g);
  if(door){for(let j=-4;j<=4;j++){let dx=j*r*.197;box(.018,2*Math.sqrt(r*r-dx*dx),.015,darkWood,x+dx,y,z+.105,g)}
   for(let k of [-1,1])box(.63,.087,.058,matDark,x-.52*r,y+k*.48*r,z+.148,g);
   bulb(g,metals,x,y,z+.21,.12);box(2.8,.17,1,edgeStone,x,.08,z+.45,g)
  }else{for(let i of [0,1])box(.073,2*r,.09,darkWood,x,y,z+.185,g).rotation.z=PI*.5*i;
   box(2*r+.47,.2,.5,brown,x,y-r-.21,z+.22,g);for(let j=-4;j<=4;j++){bulb(g,leaf,x+j*r*.226,y-r+.01,z+.37,.145);bulb(g,flowerMats[(j+6)%5],x+j*r*.226,y-r+.15,z+.41,.09)}}
 }
 // Hand-placed, non-interchangeable plots. Each garden has a different use.
 function plot(id,s,off,yaw,w,h,colour,wall,doorX,windows){
  const {p,a}=lane(s,off),angle=a+yaw;
  const floor=atS(s).p.y; p.y=Math.max(floor-.32,Math.min(p.y,floor+.54))-.09;
  const g=group(p,angle);
  hillocks.push({p:p.clone(),s:Math.sin(angle),c:Math.cos(angle),w:w/2,h,lip:id===0?.02:2.21});
  // Wide turf shoulders follow local terrain and conceal the ends of the facade.
  for(let side of [-1,1]){
   const bank=bulb(g,sod,side*w*.455,-.3,id===0?-2.28:-.61,w*.295,h*.73,3.33);
   bank.rotation.z=side*-.17;
   const bankGeo=bank.geometry=sphere.clone(),a=bankGeo.attributes.uv;
   for(let j=0;j<a.count;j++)a.setXY(j,a.getX(j)*4,a.getY(j)*2);
  }
  box(w*.89,2.14,4.16,stoneWall,0,-1.07,id?.16:-2.07,g);
  if(id===0){
   let base=house.clone(true);base.scale.set(1.05,.99,.97);g.add(base);
   for(let k of [-1,1]){const l=g.localToWorld(V(k*2,2.53,1.16));halo(l.x,l.y,l.z,1.8,.6)}
   let sign=g.localToWorld(V(-3.44,1.42,2.13));worldSign('BAG END',sign.x,sign.y,sign.z,angle,2.25,.54);box(.13,1.56,.13,matBrown,sign.x,sign.y-.78,sign.z);
   for(let k of [-1,1]){box(.17,2.77,.17,green,1.68*k,1.31,1.06,g);for(let i=0;i<6;i++)bulb(g,leaf,k*1.76,i*.45,1.15,.23)}
  }else{
   // Ellipsoidal turf banks with unequal widths, offset doors, chimney pots and individual masonry.
   const bank=bulb(g,sod,0,-.26,-2.9,w*.64,h*1.24,5.07);bank.geometry=sphere.clone();const uv=bank.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*6,uv.getY(i)*3);
   // Fold turf over the timber lintel and back over the cut face. The
   // leading edge follows this particular house, including its uneven eaves.
   const roof=new T.PlaneGeometry(1,1,36,12),rp=roof.attributes.position,rt=roof.attributes.uv;
   for(let j=0;j<rp.count;j++){
    const a=(j%37)/36*PI,t=Math.floor(j/37)/12,sw=Math.sin(a);
    const lip=.16+.16*Math.sin(2.7*a+id)+.12*Math.cos(6*a);
    const rise=blend(0,.19,t)*(.73+lip)+.76*Math.sin(PI*t);
    const x=(w*.5+t*2.44+.28)*Math.cos(a);
    const y=.37+(h+rise)*sw-.48*t*t+.085*Math.sin(a*7+t*3)*sw;
    const z=2.64+.12*Math.cos(5*a+id)-6.15*t*t;
    rp.setXYZ(j,x,y,z);rt.setXY(j,x/3.74,t*2.15)
   }
   roof.computeVertexNormals();
   const roofMat=sod.clone();roofMat.side=T.DoubleSide;mesh(roof,roofMat,0,0,0,g);
   for(let n=0;n<18;n++){
    const a=PI*(.07+.86*n/17),x=(w*.5+.2)*Math.cos(a),y=.45+h*Math.sin(a);
    bulb(g,leaf,x,y,2.6,.26,.15+.11*Math.sin(n*1.5+id),.18);
    if((n+id)%4===1)bulb(g,flowerMats[(n+id)%5],x,y+.09,2.76,.075);
   }
   const shape=new T.Shape();shape.moveTo(-w/2,-1.7);shape.lineTo(w/2,-1.7);shape.lineTo(w/2,.3);for(let i=0;i<=32;i++){const a=i*PI/32;shape.lineTo(w*.5*Math.cos(a),.3+h*Math.sin(a))}shape.closePath();
   mesh(new T.ExtrudeGeometry(shape,{depth:.5,bevelEnabled:false}),wall,0,0,1.81,g);
   for(let j=0;j<24;j++){let a=PI*j/24,b=PI*(j+1)/24;stick(g,[w*.5*Math.cos(a),.3+h*Math.sin(a),2.36],[w*.5*Math.cos(b),.3+h*Math.sin(b),2.36],.155,id===2?edgeStone:matBrown)}
   round(g,doorX,1.18,2.41,1.14,colour,true);
   for(let [x,r,y] of windows)round(g,x,y,2.42,r,glow);
   const chim=-Math.sign(doorX||1)*w*.27;
   box(.81,2.34,.79,stoneWall,chim,h+.36,-1.21,g);box(1.03,.18,1.01,edgeStone,chim,h+1.51,-1.21,g);
   for(let j of [-1,1])mesh(new T.CylinderGeometry(.152,.21,.55,9),red,chim+j*.22,h+1.86,-1.21,g);
   if(id===1){ // Bee skeps and honey-coloured trellis
    for(let j=0;j<3;j++){const x=1.67+j*.79;for(let k=0;k<7;k++)mesh(new T.CylinderGeometry(.34-k*k*.006,.35-k*k*.006,.12,12),ochre,x,.22+.113*k,3.31,g);box(.18,.14,.045,matDark,x,.31,3.66,g)}
   }else if(id===2){ // Low covered porch and woodshed
    for(let k of [-1,1])box(.14,2.59,.14,darkWood,doorX+k*1.37,1.24,3.23,g);
    box(3.15,.19,1.26,green,doorX,2.66,2.92,g).rotation.x=.17;
    for(let j=0;j<9;j++)stick(g,[-3.2+(j%3)*.34,.22+Math.floor(j/3)*.31,2.5],[-3.2+(j%3)*.34,.22+Math.floor(j/3)*.31,3.39],.154,tOak)
   }else if(id===3){ // Laundry from the cottage to a forked post
    for(let dx of [-2.8,2.8])stick(g,[dx,0,3.68],[dx,2.65,3.68],.049);
    for(let j=0;j<8;j++){let x=-2.8+j*.7,y=2.58-.31*Math.sin(j*PI/8);stick(g,[x,y,3.68],[x+.7,2.58-.31*Math.sin((j+1)*PI/8),3.68],.02);if(j<3||j===7)box(.6,.86,.065,[red,cream,blue][j%3],x+.3,y-.42,3.72,g).rotation.z=.05*Math.sin(j)}
   }else{for(let j=0;j<3;j++)for(let k=0;k<5;k++)bulb(g,j%2?ochre:flowerMats[1],.83+k*.52,.24,2.97+j*.5,.26,.22,.26)}
  }
  for(let k of [-1,1]){let px=doorX+1.42*k;fence(g,px,id?4.28:2.44,k*w*.53,id?4.28:2.44,Math.ceil(w/3),id===0||id===3);
   for(let j=0;j<56;j++){const t=range(-w*.54,w*.54);if(Math.abs(t-doorX)<1.55)continue;const v=g.localToWorld(V(t,0,(id?2.65:1.24)+range(.04,1.07)));plant(v.x,v.z,range(.16,.37),id+j%2)}
  }
  for(let i=0;i<8;i++){const pt=g.localToWorld(V(doorX,0,(id?3.05:1.44)+i*.58));if(roadDist(pt.x,pt.z)<4)break;stones.push({x:pt.x,y:groundHeight(pt.x,pt.z)+.065,z:pt.z,r:angle+range(-.12,.12),sx:1.4,sy:.15,sz:.5})}
  housePos.push([p.x,p.z,6.3]);buildings.push({p,angle});sceneMarks['home'+id]=s;
 }
 // The fifth home is the actual drive-through hall in bagend.js.
 plot(1,station(1)-5,-9.17,-.22,9,3.4,ochre,cream,-1.1,[[1.32,.66,1.77],[2.99,.46,1.38]]);
 plot(2,station(6)+5,9.1,.23,9.87,3.73,red,stoneWall,1.33,[[-1.44,.85,1.62]]);
 plot(3,station(9)-9,9.51,-.18,10.4,3.1,blue,cream,1.63,[[-2.7,.48,1.47],[-1.18,.51,1.58]]);
 plot(4,station(13)-7,9.7,.19,11.1,3.64,green,stoneWall,-1.79,[[.6,.51,1.65],[2.4,.81,1.72]]);
 // Reflections on a recessed millpond, jetty, rushes and a pair of ducks.
 const water=new T.ShaderMaterial({uniforms:{clock:{value:0}},side:T.DoubleSide,vertexShader:`varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`varying vec3 wp; uniform float clock;
 void main(){vec2 p=wp.xz;float r=sin(p.x*2.1+p.y*8.+clock*.8+sin(p.x*1.14-clock*.4)*2.4+sin(p.y*5.0+p.x*4.0+clock))*.5+.5;
 float glint=pow(r,14.)*pow(.5+.5*cos(p.y*4.3-p.x*.7+clock*1.1),3.);
 float n=pow(1.-max(0.,normalize(cameraPosition-wp).y),3.);
 vec3 col=mix(vec3(.018,.105,.122),vec3(.43,.59,.64),n)+glint*vec3(.41,.32,.23)+r*.035;
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`});
 const pond=mesh(new T.CircleGeometry(1,64).rotateX(-PI*.5),water,-6.8,-.48,1.7);pond.scale.set(17.15,1,14.42);pond.castShadow=false;
 movingScenery.push({root:pond,move(t){water.uniforms.clock.value=t}});sceneMarks.pond=station(7);
 const jetty=group(V(-6.1,-.12,9.87),.14);for(let i=0;i<16;i++)box(2.25,.14,.42,brown,0,.17*Math.max(0,5-i),3.38-i*.44,jetty);for(let k of [-1,1])for(let j of [-1,1])stick(jetty,[k,-1.44,j*2-.7],[k,.47,j*2-.7],.09);
 const slate=solid(0x9b998c),duckBreast=solid(0x7a3921),emerald=solid(0x0e503e),wingBlue=solid(0x374a95)
 for(let i=0;i<6;i++){
  const duck=group(V(-5,-.445,5)),drake=i===0||i===3,down=i>3
  duck.scale.setScalar(down?1.08:1.91)
  const back=drake?slate:down?ochre:tOak
  bulb(duck,back,0,.081,0,.244,.178,.472)
  bulb(duck,drake?duckBreast:back,0,.157,.233,.19,.186,.208)
  bulb(duck,drake?cream:brown,0,.284,.272,.124,.065,.118)
  bulb(duck,drake?emerald:back,0,.363,.278,.136,.163,.132)
  bulb(duck,drake?emerald:back,0,.451,.326,.166,.157,.183)
  bulb(duck,drake?ochre:red,0,.422,.536,.098,.033,.134)
  bulb(duck,matDark,0,.424,.662,.034,.022,.021)
  for(let k of [-1,1]){
   bulb(duck,matDark,k*.145,.488,.388,.028)
   bulb(duck,cream,k*.162,.501,.396,.009)
   bulb(duck,drake?matDark:brown,k*.084,.195,-.398,.082,.041,.21).rotation.x=.32
   for(let j=0;j<5;j++)bulb(duck,j===2&&!down?wingBlue:j%2?back:drake?matDark:brown,k*(.158+j*.017),.209-j*.019,-.148,.033,.046,.239-.011*j).rotation.x=.105
  }
  const wake=new T.MeshBasicMaterial({color:0xffedbd,transparent:true,opacity:.48,depthWrite:false})
  for(let j=0;j<3;j++){
   const arc=mesh(new T.RingGeometry(.49,.517,30,1,.28,2.61).rotateX(-PI/2),wake,0,.022,-.32-j*.39,duck)
   arc.scale.set(1+j*.48,1,1+j*.24);arc.castShadow=false
  }
  movingScenery.push({root:duck,move(t){
   const a=.296*t-.36*i+(i>=3?3.02:0),rx=6.77-.44*(i%3),rz=4.31+.48*(i%3)
   duck.position.set(-5.1+rx*Math.sin(a),-.447+.012*Math.sin(3*t+i),1.48+rz*Math.cos(a))
   duck.rotation.y=Math.atan2(rx*Math.cos(a),-rz*Math.sin(a));duck.rotation.z=.038*Math.sin(2.5*t+i)
  }})
 }
 for(let i=0;i<270;i++){let a=range(0,2*PI),k=range(.88,1.04),x=-6.8+11.8*k*Math.cos(a),z=1.7+9.2*k*Math.sin(a);if(Math.sin(6*a)<.13||Math.hypot(x+6.1,z-10)<2)continue;const y=groundHeight(x,z);leafy.push({x,y:Math.max(-.57,y)+.15,z,sx:.056,sy:range(.68,1.46),sz:.057,rz:range(-.31,.31)})}
 instanced(new T.ConeGeometry(1,1,5),leaf,leafy,false);
 // Planted cottage borders and hedgerows follow the road edges, with deliberate
 // openings at the pond and on the first bend to keep the cart in view.
 for(let s=6;s<P0-6;s+=1.05){for(let k of [-1,1]){if(s<108&&k===1||s>station(6)&&s<station(14)+8&&k<0||s>station(4)-27&&s<station(4)+17&&k>0)continue;
 if(s>393||s>81&&s<155||k>0&&s>188&&s<226)continue; const p=atS(s,k*range(4.06,4.66)).p;if(rnd()<.72)plant(p.x,p.z,range(.17,.43),Math.floor(s/31))}}
 instanced(new T.IcosahedronGeometry(1,1),solid(0xffffff),garden,false);instanced(new T.IcosahedronGeometry(1,0),solid(0xffffff),posy,false);instanced(new T.BoxGeometry(1,1,1),edgeStone,stones);
 // An approaching chestnut pony pulls a loaded wagon down the verge.
 // Driver, reins, wagon wheels, hoof cycle and chestnut coat all move in 3D.
 const wagon=group(V(0,0,0));
 wagon.scale.setScalar(1.33);
 const shade=new T.MeshBasicMaterial({color:0x201306,transparent:true,opacity:.35,depthWrite:false});
 for(let i=0;i<2;i++){const patch=mesh(new T.CircleGeometry(1,20).rotateX(-PI/2),shade,0,.038,i?2.62:-.18,wagon);patch.scale.set(i?.59:1.08,1,1.39);patch.castShadow=false}
 const horse=new RiderEncounter(wagon,0,1,'scan');horse.rider.visible=false;horse.shadow.visible=false;
 horse.body.children[horse.body.children.indexOf(horse.rider)-1].visible=false;
 horse.root.position.set(0,0,2.57);horse.root.rotation.set(0,0,0);horse.root.scale.setScalar(.91);
 const chestnut=solid(0x915737),mane=solid(0x4a3529);
 horse.body.traverse(o=>{if(o.material?.color?.getHex()===0x211e23)o.material=chestnut;if(o.material?.color?.getHex()===0x141922)o.material=mane});
 // Narrow sloping bridge of the nose, white blaze, forelock and brass harness.
 const head=horse.head;
 head.position.y=2.12;
 head.children[0].scale.set(.244,.278,.415);head.children[0].rotation.x=.58;
 head.children[1].scale.set(.181,.148,.205);head.children[1].position.set(0,-.295,.54);head.children[1].material=mane;
 const bridge=bulb(head,chestnut,0,-.083,.37,.194,.19,.353);bridge.rotation.x=.69;
 bulb(head,cream,0,.034,.448,.066,.228,.04).rotation.x=-.78;
 for(let k of [-1,1]){
  bulb(head,matDark,.12*k,-.281,.681,.038,.043,.031);
  bulb(head,matDark,.213*k,.054,.184,.052,.057,.06);
  bulb(head,cream,.245*k,.076,.207,.015);
  stick(head,[k*.192,-.27,.53],[k*.22,.19,-.115],.025,matDark);
  bulb(head,metals,k*.2,-.245,.525,.053);
  stick(horse.body,[k*.39,1.36,.24],[k*.28,1.72,.89],.053,darkWood);
  stick(horse.body,[k*.39,1.36,.24],[k*.39,.92,.5],.051,darkWood);
  bulb(horse.body,metals,k*.41,1.36,.26,.077)
 }
 for(let j=0;j<6;j++){
  const strand=bulb(head,mane,(j-2.5)*.05,.233,.167,.045,.164,.058);
  strand.rotation.x=-.64;strand.rotation.z=-.11*j
 }
 const noseBand=mesh(new T.TorusGeometry(.189,.025,5,23),matDark,0,-.232,.472,head);noseBand.rotation.x=.61;
 for(let j=0;j<8;j++){
  const lock=bulb(horse.body,mane,.142,1.97-j*.055,.81-j*.057,.112,.277,.111);
  lock.rotation.z=.42;lock.rotation.x=.58
 }
 for(const {hip,knee} of horse.legs){
  hip.position.y=1.13;hip.children[0].scale.set(.128,.277,.14);
  knee.children[0].scale.set(.078,.287,.089);
  knee.children[1].scale.set(.099,.088,.128);knee.children[1].material=matDark;knee.children[1].position.y=-.585;
  bulb(knee,chestnut,0,-.04,0,.11,.115,.118)
 }
 horse.body.children[3].rotation.x=.42;
 const chest=bulb(horse.body,chestnut,0,1.12,.51,.433,.54,.55);
 const strap=mesh(new T.TorusGeometry(.515,.043,6,30),darkWood,0,1.17,.03,horse.body);strap.scale.x=.97;

 const wheels=[];for(let side of [-1,1]){
  stick(wagon,[side*.72,.83,.51],[side*.55,1.12,3.04],.065,brown);
  stick(wagon,[side*.34,1.93,.49],[side*.19,1.71,3.95],.019,matDark);
  for(let j=0;j<3;j++)box(.115,.19,2.5,j%2?tOak:brown,side*.91,1.05+j*.205,-.19,wagon);
  for(let zz of [-.98,.57]){const wh=group(V(side*1.02,.65,zz),0,wagon);wh.rotation.y=PI*.5;
   mesh(new T.TorusGeometry(.58,.079,6,30),brown,0,0,0,wh);mesh(new T.TorusGeometry(.645,.034,6,30),matDark,0,0,0,wh);
   for(let i=0;i<6;i++){let a=i*PI/6;stick(wh,[-.58*Math.cos(a),-.58*Math.sin(a),0],[.58*Math.cos(a),.58*Math.sin(a),0],.033,tOak)}
   bulb(wh,metals,0,0,0,.14,.14,.19);wheels.push(wh)}
 }
 box(1.93,.19,2.67,brown,0,.91,-.16,wagon);box(1.88,.6,.13,brown,0,1.24,-1.43,wagon);box(1.74,.29,.65,green,0,1.35,.5,wagon);
 const {body:wizard,sample}=gandalf(characterModels['grey-wanderer'])
 wizard.scale.setScalar(1.78);wizard.position.set(0,.575,.59);wagon.add(wizard)
 const nod=wizard.getObjectByName('Head')
 for(let j=0;j<11;j++){let x=(j%2?-1:1)*(.43+.09*(j%5)),y=1.25+.17*(j%5),z=-.43-.15*(j%6);
 const tube=group(V(x,y,z),0,wagon);tube.rotation.z=-x*.55;
 mesh(new T.CylinderGeometry(.097,.102,1.17,10),[red,blue,ochre][j%3],0,.5,0,tube);
 mesh(new T.ConeGeometry(.18,.39,12),[ochre,red,cream][j%3],0,1.26,0,tube);
 for(let h of [.43,.87])mesh(new T.CylinderGeometry(.104,.104,.08,10),cream,0,h,0,tube)}
 for(let k of [-1,1]){box(.24,.35,.24,glow,k*.91,1.73,.76,wagon);box(.33,.085,.33,matDark,k*.91,1.91,.76,wagon)}
 // A little Catherine wheel spins out of the load as the pony comes down the lane.
 const spinner=group(V(1.18,2.84,-.87),0,wagon)
 const flame=new T.MeshBasicMaterial({color:0xffed88}),ruby=new T.MeshBasicMaterial({color:0xf76728})
 mesh(new T.TorusGeometry(.409,.048,6,24),ochre,0,0,0,spinner)
 const tiny=[]
 for(let i=0;i<48;i++){
  let a=2*PI*i/8
  if(i<8)stick(spinner,[0,0,0],[.43*Math.cos(a),.43*Math.sin(a),0],.029,metals)
  tiny.push(bulb(spinner,i%3?flame:ruby,0,0,0,.035))
 }
 // A tiny comet traces an arc above the wagon as the wheel spins up.
 const stars=new T.InstancedMesh(new T.OctahedronGeometry(1),flame,84)
 stars.frustumCulled=false
 wagon.add(stars)
 const mote=new T.Object3D()
 const cartLight=new T.PointLight(0xffd79c,14,7,1.75);lights.push(cartLight);
 movingScenery.push({root:wagon,move(time,s){
  wagon.visible=time>=.8&&s<141;sceneMarks.cartVisible=wagon.visible; if(!wagon.visible){cartLight.position.y=-50;return}
  const t=Math.min(14,time-.8),station=102-t*3.55,off=5.55+.15*Math.cos(t*.52),{p,d}=atS(station,off);
  wagon.position.copy(p);wagon.rotation.x=0;wagon.rotation.order='YXZ';wagon.rotation.y=Math.atan2(-d.x,-d.z);
  wagon.updateMatrix();const ahead=V(0,0,2.57).applyMatrix4(wagon.matrix),next=groundHeight(ahead.x,ahead.z);
  wagon.rotation.x=-Math.atan2(next-p.y,2.57*1.33);
  wagon.updateMatrix();const forward=V(0,0,2.57).applyMatrix4(wagon.matrix);
  horse.root.position.y=(next-forward.y)/1.33;
  cartLight.position.copy(wagon.localToWorld(V(-1,3.15,2.47)));
  const kindle=blend(18,38,s)*(1-blend(75,91,s))
  spinner.rotation.z=t*9
  tiny.forEach((spark,i)=>{
   const v=(t*1.56+i*.618)%1,a=i*1.571-v*2.26,r=.41+v*1.67
   spark.position.set(r*Math.cos(a),r*Math.sin(a),.14+v*.36)
   spark.scale.setScalar(kindle*(1-v)*.116)
  })
  const arc=blend(35,82,s)
  stars.visible=arc>0&&arc<1
  if(stars.visible){
   for(let i=0;i<stars.count;i++){
    const trail=i/84,v=Math.max(0,arc-trail*.22),spread=trail*.27
    mote.position.set(1.16+1.37*v+spread*Math.sin(i*2.4),2.91+v*(8-6.26*v)+spread*Math.cos(i*2.4),-.81+3.37*v)
    mote.scale.setScalar((.105-.073*trail)*(1-blend(.78,1,arc))*(.69+.29*Math.sin(t*16+i)))
    mote.updateMatrix();stars.setMatrixAt(i,mote.matrix)
   }
   stars.instanceMatrix.needsUpdate=true
  }
  cartLight.intensity=14+12*kindle
  sample('Cart',blend(14,96,s),true)
  nod.rotation.y-=.12+.37*blend(56,91,s)+.055*Math.sin(t*1.8)
  nod.rotation.x+=.035*Math.sin(t*5.2)
  for(const w of wheels)w.rotation.z=-t*3.5;horse.body.position.y=.024*Math.sin(t*11.3);
  for(const {hip,knee,phase} of horse.legs){const a=t*5.7+phase;hip.rotation.x=.39*Math.sin(a);knee.rotation.x=.5*Math.max(0,Math.cos(a))}
  horse.head.rotation.x=.086*Math.sin(t*5.7);horse.tail.rotation.z=.17*Math.sin(t*2.7)
 }});
 sceneMarks.cart=55;
}
