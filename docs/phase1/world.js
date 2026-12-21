import * as T from '../three.js';
import {frame,gap,finish,clamp,ease} from './route.js';
import {group,box,ball,cone,rod,anchor,merge} from './kit.js';
const loader=new T.TextureLoader();
function surface(name,colour,normal=true){
 function tex(type){
  const t=loader.load('../withywindle-preview-04/tex/'+name+'-'+type+'.jpg');
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;
  if(type==='color')t.colorSpace=T.SRGBColorSpace;return t
 }
 const m=new T.MeshStandardMaterial({side:T.DoubleSide,color:colour,map:tex('color'),roughness:.88});
 if(normal){m.normalMap=tex('normal');m.normalScale.setScalar(.53)}return m
}
function strip(root,a,b,left,right,h,material,repeat=6){
 const p=[],uv=[],idx=[],n=Math.ceil((b-a)/1.6);
 for(let i=0;i<=n;i++){
  const s=a+(b-a)*i/n;
  for(const x of [left,right]){
   const f=frame(s,x,h);p.push(f.x,f.y,f.z);uv.push(x/repeat,s/repeat)
  }
  if(i){let j=2*i;idx.push(j-2,j-1,j,j,j-1,j+1)}
 }
 const g=new T.BufferGeometry();g.setIndex(idx);g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();root.add(new T.Mesh(g,material));
}
function tunnel(scene,a,b,roof){
 const g=group(scene);
 for(let s=a;s<b;s+=4){
  const arch=anchor(g,s);const end=s===a||s+4>=b;
  for(const side of [-1,1]){
   box(arch,0x57565c,side*10,4,0,3.3,10,4.1);
   box(arch,0x978572,side*8.56,4,0,.72,9,1.08);
   box(arch,0xc4aa86,side*8.47,6.27,0,.97,.48,1.32);
   box(arch,0x978572,side*7.51,7.53,0,1.1,3.4,1.05).rotation.z=side*.69;
   box(arch,0x664636,side*8.05,3.64,0,.45,1.5,.48);
   box(arch,0xffdf82,side*7.98,3.72,0,.55,.88,.54);
   if(end&&roof!=='hill'){
    box(arch,0x706151,side*11,6,0,5,13,4);
    for(let i=0;i<5;i++)box(arch,i%2?0x907969:0xa08b75,side*11,1.1+i*2.2,0,5.4,2.1,4.3)
    cone(arch,0x52434a,side*11,14,0,4,0,5,6);
   }
  }
  box(arch,0x51453e,0,9.05,0,20,1.2,4.18);
  box(arch,0x927761,0,8.64,0,15,.64,1.1);
  if(roof==='hill'&&Math.abs(s-1716)>14){
   for(const side of [-1,1])ball(arch,0x677e43,side*18,2,0,9,10,6)
  }
 }
 merge(g)
}
function portal(scene,s,finish){
 const g=anchor(scene,s);
 for(const k of [-1,1]){
  box(g,0x5b3927,k*8.3,4,0,.62,8.5,.7);
  cone(g,0xd6a04d,k*8.3,9,0,.83,0,2);
  rod(g,0x985d33,[k*8,5,0],[k*5,8,0],.23);
 }
 for(let i=0;i<24;i++)for(let j=0;j<2;j++)box(g,(i+j)%2?0xfff0c1:finish?0x24333c:0x007470,(i-11.5)*.68,7.5+j*.68,0,.68,.68,.18);
 merge(g)
}
export function world(scene){
 const grass=surface('grass',0xc2d891),road=surface('road',0xffedcf),stone=surface('stone',0xc5bab1),wood=surface('wood',0xf4c99a,false);
 const ground=new T.Mesh(new T.PlaneGeometry(4000,3000),grass);ground.geometry.attributes.uv.array.set([0,300,400,300,0,0,400,0]);
 ground.rotation.x=-Math.PI/2;ground.position.set(-530,-.19,-250);scene.add(ground);
 const edge=new T.MeshLambertMaterial({color:0xf5d6a4}),dark=new T.MeshLambertMaterial({color:0x725d51});
 const limits=[-34,105,270,330,440,560,704,756,900,1018,1030,1290,1302,1390,1490,1590,1680,1830,1950,2100,gap-9,gap+9,2330,2420,2550];
 for(let a=2600;a<3600;a+=65)limits.push(a);
 limits.push(finish+65);
 for(let i=1;i<limits.length;i++){
  const a=limits[i-1],b=limits[i],mid=(a+b)/2;
  if(mid>1030&&mid<1290||Math.abs(mid-gap)<9)continue;
  const deck=mid>330&&mid<440||mid>=1018&&mid<1302;
  const paved=mid>1380&&mid<1790||mid>2070&&mid<2330||mid>2480;
  strip(scene,a,b,-7.5,7.5,0,deck?wood:paved?stone:road,deck?4:7);
  for(const k of [-1,1]){
   strip(scene,a,b,k>0?7.12:-7.5,k>0?7.5:-7.12,.023,edge);
   strip(scene,a,b,k>0?6.99:-7.12,k>0?7.12:-6.99,.024,dark)
  }
  const g=group(scene);
  for(let s=a+1;s<b;s+=2){
   const f=frame(s),p=anchor(g,s);p.rotation.order="YXZ";p.rotation.x=Math.atan(f.slope);
   if(f.y>.07||s>2540&&s<3340){
    const timber=s<499,c=timber?0x69412b:0x5e5752;
    box(p,c,0,-.78,0,15,1.14,2.56);
    for(const k of [-1,1]){
     box(p,timber?0xb37840:0x938273,k*7.46,.55,0,.34,1.2,.41);
     box(p,timber?0xd49c57:0xcab69b,k*7.46,.97,0,.21,.22,2.5);
     // Leave a full opening for crossing traffic on each level.
     if(f.y>1.6&&Math.floor(s/2)%5===0&&![386,1474,gap,3344].some(x=>Math.abs(x-s)<14)){
      if(s>2580&&s<3290&&k===1)continue;
      if(s>3280&&s<3322)continue;
      const q=anchor(g,s,k*(s>2580&&s<3290?8.65:6.7));
      const foot=frame(s,k*(s>2580&&s<3290?8.65:6.7));
      if(Array.from({length:725},(_,i)=>i*5).some(v=>{
       if(Math.abs(v-s)<20)return false;
       const other=frame(v);
       return other.y<f.y-3&&Math.hypot(other.x-foot.x,other.z-foot.z)<9.2
      }))continue;
      box(q,c,0,-f.y/2-.44,0,1.32,f.y-.88,1.48);
      box(q,timber?0xaf7240:0xa89275,0,-1.16,0,2.7,.64,2.8)
      if(s>2580&&s<3290){
       rod(q,0x694f49,[0,-5,0],[11,-1.08,0],.55);
       box(q,0x816959,6,-1.2,0,15,.57,1.27)
      }
     }
    }
   }else if(s>766||s<692){
    for(const side of [-1,1]){
     box(p,side===1?0x9d865f:0xb49a72,side*7.57,.064,0,.32,.25,2.08);
     if(Math.floor(s/2)%7===0){box(p,0x765537,side*7.92,.41,0,.21,1,.21);box(p,0xffda87,side*7.92,.79,0,.24,.19,.24)}
    }
   }
  }
  merge(g)
 }
 tunnel(scene,1693,1740,'hill');tunnel(scene,2285,2325,'keep');portal(scene,25,false);portal(scene,finish,true);
 // Keep foliage outside both the racing envelope and the designated performance areas.
 let seed=389;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const line=Array.from({length:735},(_,i)=>frame(i*5-35));
 const occupied=(p,r)=>line.some(q=>(p.x-q.x)**2+(p.z-q.z)**2<r*r);
 for(let a=0;a<3650;a+=100){
  const g=group(scene);
  // Broken verges and meadow colour stay low in the driver's peripheral vision.
  for(let i=0;i<126;i++){
   const s=a+100*rnd(),side=i%2?1:-1;
   if(s>690&&s<770||s>1015&&s<1305||s>2490&&s<3370||frame(s).y>.25)continue;
   const p=frame(s,side*(8.2+8*rnd()**2));
   if(occupied(p,8))continue;
   const t=group(g,p.x,-.17,p.z),shade=rnd()<.5?0x607333:0x7c9839;
   for(let j=-1;j<=1;j++)cone(t,shade,j*.14,.24,0,.12,0,.41+rnd()*.56,4).rotation.z=-j*.38;
   if(i%4===0)ball(t,[0xffcd4c,0xffedd2,0xd58a96][i%3],0,.68,0,.13,.1,.13,5)
  }
  for(let i=0;i<46;i++){
   const s=a+100*rnd(),k=rnd()<.5?-1:1;
   let min=14;
   if(s<445||s>490&&s<940||s>960&&s<1320||s>1720&&s<1980||s>2370&&s<2520)min=36;
   if(s>2490&&s<3350&&k>0||s>1460&&s<1730&&k<0||s>1990&&s<2210&&k<0)continue;
   const x=k*(min+rnd()**2*104),p=frame(s,x);
   if(Math.hypot(p.x-36,p.z+180)<41||Math.hypot(p.x+1122,p.z+85)<42||Math.hypot(p.x+1122,p.z+416)<41)continue;
   if(occupied(p,14)||Math.hypot(p.x+702,p.z+317)<56)continue;
   const t=group(g,p.x,0,p.z),h=4+rnd()*10;
   if(Math.abs(x)>68&&i%3===1){
    if(occupied(p,58)||Math.hypot(p.x-36,p.z+180)<87)continue;
    const H=h*3+15;
    cone(t,0x788784,0,H/2-2,0,31,4,H,7);
    for(let j=0;j<5;j++){
     const h=H*(.36+.51*rnd());
     cone(t,[0x667e76,0x617575,0x637274,0x708484,0x738680][j],Math.cos(j*1.26)*16,h/2-1,Math.sin(j*1.26)*16,18,2.3,h,6).rotation.z=.14*Math.cos(j*1.26)
    }
    cone(t,0xdbe6db,0,H-1,0,10,1,H*.27,7).rotation.z=.13
   }else if(s<2520||s>3340){
    cone(t,0x60412f,0,h*.26,0,.61,.26,h*.52,6);
    if(i%2)for(let j=0;j<3;j++)cone(t,[0x224f42,0x347058,0x578450][j],0,h*(.48+j*.21),0,h*(.32-j*.041),0,h*.6,7);
    else for(let j=0;j<3;j++)ball(t,[0x5c8039,0x729439,0x93ab40][j],Math.sin(4*j)*h*.19,h*(.6+j*.13),Math.cos(4*j)*h*.17,h*.31,h*.33,h*.32,6);
    ball(t,0x546438,1,.012,.4,3,.033,2.8,6)
   }else cone(t,0x4e515b,0,h,0,5,2,h*2,6)
  }
  merge(g)
 }
 const shadow=new T.MeshBasicMaterial({color:0x251a39,opacity:.24,transparent:true,depthWrite:false,side:T.DoubleSide});
 for(const [s,d] of [[144,8],[1716,23],[2305,19],[2538,8]]){
  strip(scene,s-d,s+d,-7.4,7.4,.036,shadow);
 }
 const sky=new T.Mesh(new T.SphereGeometry(380,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
 uniforms:{mist:{value:scene.fog.color},blue:{value:new T.Color(0x4a99e1)}},
 vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 d;uniform vec3 mist,blue;void main(){vec3 n=normalize(d);float sun=pow(max(dot(n,normalize(vec3(.4,.38,-.8))),0.),100.);
 gl_FragColor=vec4(mix(mist,blue,smoothstep(0.,.75,n.y))+sun*vec3(1.,.78,.42),1.);
 #include <colorspace_fragment>
 }`}));
 scene.add(sky);
 const sun=new T.DirectionalLight(0xffe8c4,2.04),fill=new T.HemisphereLight(0xfff9ed,0xada1a2,1.84);
 sun.position.set(50,80,-38);scene.add(sun,fill);
 const day=new T.Color(0xd6e7e3),night=new T.Color(0x535063);
 return ({s},camera)=>{
  sky.position.copy(camera.position);
  const dusk=ease(2360,2640,s)*ease(3510,3290,s);
  scene.fog.color.copy(day).lerp(night,dusk);sky.material.uniforms.blue.value.set(0x4a99e1).lerp(night,dusk);
  sun.intensity=2.04-dusk*1.24;fill.intensity=1.84-dusk*.63
 }
}
