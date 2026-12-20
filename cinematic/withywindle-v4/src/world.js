import * as T from 'three';
import {road,river,terrain,bank,at,roadDist,END,TURN,GATE,WIDTH,SCALE,FORD,blend} from './route.js';
import {decorate} from './garden.js';
const V=(...p)=>new T.Vector3(...p),pi=Math.PI,tau=2*pi;
export function makeGlade(scene,maps){
 let seed=418;const rnd=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296),rand=(lo,hi)=>lo+rnd()*(hi-lo);
 const solid=(color,params={})=>new T.MeshStandardMaterial({color,roughness:.91,...params});
 function mesh(g,m,p,parent=scene,cast=false){
  const o=new T.Mesh(g,m);o.position.copy(p);o.castShadow=cast;o.receiveShadow=true;parent.add(o);return o
 }
 const obj=new T.Object3D();
 function inst(g,m,list,cast=false){
  let a=new T.InstancedMesh(g,m,list.length);
  for(let [i,[x,y,z,sx,sy,sz,c,yaw,rx,rz]] of list.entries()){
   obj.position.set(x,y,z);obj.rotation.set(rx||0,yaw||0,rz||0,'YXZ');obj.scale.set(sx,sy??sx,sz??sx);obj.updateMatrix();
   a.setMatrixAt(i,obj.matrix);if(c!==undefined)a.setColorAt(i,new T.Color(c))
  }
  a.castShadow=cast;a.receiveShadow=true;a.computeBoundingSphere();scene.add(a);return a
 }
 function geometry(pos,idx,uv,colors){
  const g=new T.BufferGeometry();
  for(const [attr,arr,n] of [['position',pos,3],['uv',uv,2],['color',colors,3]])if(arr)g.setAttribute(attr,new T.Float32BufferAttribute(arr,n));
  g.setIndex(idx);g.computeVertexNormals();return g
 }
 const {grass,gn,dirt,dn,wood,wn,stone,sn}=maps;
 const lawn=solid(0xbfec92,{map:grass,normalMap:gn,normalScale:new T.Vector2(.52,.52),vertexColors:true});
 const ground=new T.Group();scene.add(ground);
 for(let x0=-112;x0<=80;x0+=32)for(let z0=-96;z0<96;z0+=32){
  const n=x0>=-48&&x0<32&&z0>=-32&&z0<32?52:12,g=new T.PlaneGeometry(32,32,n,n).rotateX(-pi/2).translate(x0+16,0,z0+16);
  const p=g.attributes.position,uv=g.attributes.uv,c=[];
  for(let i=0;i<p.count;i++){
   let x=p.getX(i),z=p.getZ(i),b=bank(x,z),a=roadDist(x,z);
   p.setY(i,terrain(x,z));uv.setXY(i,x/4,z/4);
   const sun=.92+.15*Math.sin(x*.73+z*.14)+.11*Math.cos(z*.42-x*.15)-.36*blend(25,35,-x);
   const m=1-blend(-.5,1.3,b),edge=1-blend(3.6,5.2,a);
   c.push(sun+.25*edge+.3*m,sun-.39*m,sun*.88-.19*m)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();mesh(g,lawn,V(),ground)
 }
 // Road mesh and wheel contact share the native track frame. Narrower tyre
 // tracks show through the grass and gravel from the garden entrance.
 const path=[],tex=[],ind=[],col=[],N=490,S=18;
 for(let i=0;i<=N;i++){
  let s=-15+(END+31)*i/N,green=blend(TURN-29,TURN-9,s)*(1-blend(GATE-6,GATE+6,s));
  for(let j=0;j<=S;j++){
   const k=j/S*2-1,a=Math.abs(k),p=at(s,WIDTH*.5*k);
   path.push(...p.toArray());tex.push(j/S*2.2,s/8.25);
   const worn=Math.exp(-(((a-.47)*5.9)**2)),edge=blend(.71,1,a),soft=green*(1-worn*.71);
   const b=.89+worn*.28-edge*.21;
   col.push(b*(1-.56*soft),b*(.91+.17*soft),b*(.84-.53*soft));
   if(i<N&&j<S){const h=i*(S+1)+j;ind.push(h,h+1,h+1+S,h+1,h+S+2,h+1+S)}
  }
 }
 const rg=geometry(path,ind,tex,col);
 if(rg.attributes.normal.getY(50)<0){for(let i=0;i<ind.length;i+=3)[ind[i],ind[i+1]]=[ind[i+1],ind[i]];rg.setIndex(ind);rg.computeVertexNormals()}
 const lane=mesh(rg,solid(0xfff2d5,{map:dirt,normalMap:dn,normalScale:new T.Vector2(.44,.44),vertexColors:true,side:T.DoubleSide}),V());
 const positions=[],uv=[],indices=[];
 for(let [i,{p,d,w}] of river.entries()){
  for(let k of [-1,1]){
   positions.push(p.x-d.z*w*k,.015,p.z+d.x*w*k);uv.push(k,i*.39)
  }
  if(i<river.length-1){let a=i*2;indices.push(a,a+1,a+2,a+1,a+3,a+2)}
 }
 const clock={value:0};
 const water=new T.ShaderMaterial({uniforms:{clock},transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:`varying vec2 st;varying vec3 w;void main(){st=uv;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.);}`,
  fragmentShader:`varying vec2 st;varying vec3 w;uniform float clock;
   void main(){vec3 eye=normalize(cameraPosition-w);
    float u=st.x,v=st.y-clock*.89;
    float a=sin(v*6.2+sin(6.*u+v*1.4)+clock*2.2);
    float b=sin(u*18.+v*1.22+sin(v*4.4-u*6.4+clock));
    float c=sin(v*13.37+sin(u*13.+v*.44));
    float n=.5+.18*a+.16*b+.16*c;
    float rim=pow(1.-abs(eye.y),3.);
    float bank=smoothstep(.61,1.,abs(u));
    vec3 col=mix(vec3(.021,.213,.193),vec3(.166,.38,.32),n);
    col=mix(col,vec3(.73,.89,.92),rim*.72)+pow(n,12.)*vec3(.92,.91,.7);
    gl_FragColor=vec4(col,.73+rim*.24-bank*.25);
    #include <colorspace_fragment>
   }`});
 mesh(geometry(positions,indices,uv),water,V());
 const spray=new T.InstancedMesh(new T.SphereGeometry(1,5,4),new T.MeshBasicMaterial({color:0xe3f9ff,transparent:true,opacity:.76}),108);scene.add(spray);spray.frustumCulled=false;
 const rocks=[],pads=[];
 for(let i=0;i<1410;i++){
  const {p,d,w}=river[Math.floor(rnd()*river.length)],k=i%2===0?-1:1;
  const r=w*(i%4===0?rnd():rand(.83,1.21)),x=p.x-d.z*r*k,z=p.z+d.x*r*k,a=roadDist(x,z);
  if(a<3.92)continue;
  const h=rand(.06,.39),y=terrain(x,z);
  if(i%12===0&&r<w*.78)pads.push([x,.045,z,.21,.022,.156,0x52772c,i]);
  else rocks.push([x,y+h*.23,z,h*1.25,h*.63,h, [0xa29581,0x938a73,0x887764,0xb8a18a,0x677442][i%5],i,.21])
 }
 inst(new T.IcosahedronGeometry(1),solid(0xffffff,{normalMap:sn}),rocks);
 inst(new T.CylinderGeometry(1,.87,1,10,1,false,.3,5.8),solid(0xffffff),pads);
 const white=[],dark=[];
 for(let i=0;i<16;i++)for(let j=0;j<2;j++){
  let s=END-2+j*.956,p=at(s,(i-7.5)*.47),d=at(s+.1).sub(at(s)).normalize();
  ((i+j)%2?white:dark).push([p.x,p.y+.024,p.z,.467,.042,.47,undefined,Math.atan2(d.x,d.z),-Math.asin(d.y)])
 }
 for(const [a,c] of [[white,0xfff3d0],[dark,0x293335]])inst(new T.BoxGeometry(),solid(c),a);
 const decor=decorate({scene,maps,solid,mesh,inst,geometry,rand,rnd});
 return {ground,road:lane,nameCorners:decor.nameCorners,update(q,t,dt){
  clock.value=t;decor.update(t);
  spray.visible=Math.abs(q.s-FORD)<11.6&&q.speed>2;
  if(spray.visible){
   for(let i=0;i<108;i++){
    const k=i%2?1:-1,a=(i*.754+t*1.84)%1,p=at(q.s-a*7,q.x/SCALE+k*(.49+a*(1.05+.59*Math.sin(i))));
    obj.position.copy(p);obj.position.y=.055+Math.sin(pi*a)*(.47+.3*Math.cos(i));obj.rotation.set(.33,0,-k*.55);
    obj.scale.set(.026,.102*(1-a),.039);obj.updateMatrix();spray.setMatrixAt(i,obj.matrix)
   }spray.instanceMatrix.needsUpdate=true
  }
 }}
}
