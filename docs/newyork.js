// A waterfront loop, with both East River spans built along the projected
// survey lines. The twin Gothic arches carry two carriageways. To clear the
// kart camera we widen both and make their towers taller in proportion.
// https://www.nyc.gov/html/dot/html/infrastructure/brooklyn-bridge.shtml
// https://www.nyc.gov/html/dot/html/infrastructure/manhattan-bridge.shtml
import {group,batch,box,cyl,ball,rod,quad,PI,V,T} from './render.js';
import {visitors} from './visitors.js';
import {polygon} from './quays.js';
import {ribbonBatch} from './ribbons.js';
import {monuments} from './nyart.js';
import {avenues} from './nystreets.js';
import {cityLife} from "./newyorklife.js";

const both=[-1,1],cream=0xfff2d8,iron=0x253c51,orange=0xf86d12,gold=0xffbe25;
const cityBank=[
 [40.785,-73.990],[40.763,-74.001],[40.757,-74.0044],[40.752,-74.0076],
 [40.746,-74.0102],[40.74,-74.0115],[40.733,-74.0122],[40.725,-74.014],
 [40.72,-74.0147],[40.717,-74.0172],[40.71,-74.0189],[40.706,-74.0185],
 [40.7025,-74.018],[40.7008,-74.0158],[40.7007,-74.012],[40.702,-74.0088],
 [40.705,-74.005],[40.70966,-74.0001],[40.71065,-73.9977],[40.7117,-73.994],
 [40.71167,-73.987],[40.7099,-73.98],[40.7175,-73.972],[40.733,-73.975],
 [40.74,-73.973],[40.756,-73.961],[40.782,-73.942]
];
const otherBank=[
 [40.674,-74.02],[40.69,-74.003],[40.698,-73.998],[40.701,-73.9972],
 [40.7038,-73.9955],[40.70405,-73.992],[40.7031,-73.9885],[40.7043,-73.9861],
 [40.704,-73.981],[40.708,-73.971],[40.713,-73.965],[40.729,-73.962],
 [40.74,-73.965],[40.749,-73.96],[40.774,-73.93],[40.69,-73.915]
];
export function nyWater(city){
 const {root,project,data}=city;
 const land=[cityBank,otherBank].map(l=>l.map(pair=>project(...pair)));
 const sea=city.sea=-10.5;
 function inside(x,z,line){
  let value=false;
  for(let i=0,j=line.length-1;i<line.length;j=i++){
   const a=line[i],b=line[j];
   if((a.z>z)!==(b.z>z)&&x<(b.x-a.x)*(z-a.z)/(b.z-a.z)+a.x)value=!value
  }
  return value
 }
 const wet=(x,z)=>!land.some(b=>inside(x,z,b));
 city.wet=({x,z},r=0)=>wet(x,z)||!!r&&(wet(x-r,z)||wet(x+r,z)||wet(x,z-r)||wet(x,z+r));
 data.mapWater=[[project(40.788,-74.048),...land[0],...land[1].slice(0,-1).reverse(),project(40.674,-74.048)].map(p=>({x:p.x,y:p.z}))];
 const edge=ribbonBatch(root,9000);
 edge.face(V(-3200,sea,2300),V(-3200,sea,-3800),V(3000,sea,-3800),V(3000,sea,2300),0x267591,-1.42);
 for(const bank of land){
  polygon(root,bank,[],-.29,0xb9afa0,-.88);
  for(let i=1;i<bank.length;i++){
   const a=bank[i-1],b=bank[i];
   const face=(l,h,c)=>edge.face(V(a.x,l,a.z),V(a.x,h,a.z),V(b.x,h,b.z),V(b.x,l,b.z),c);
   face(sea,sea+1.3,0x263947);face(sea+1.3,-.84,0x716462);face(-.84,-.29,0xcdb597)
  }
 }
 edge.finish()
}
function flag(p,x,y,z){
 cyl(p,0x383945,x,y+2.08,z,.073,4.2,.05,5);
 for(let i=0;i<13;i++)box(p,i%2?cream:0xcd2434,x+1.58,y+4-i*.13,z,3.13,.13,.064,0,-1);
 box(p,0x19366d,x+.65,y+3.61,z,1.3,.913,.092,0,-1);
 for(let i=0;i<5;i++)for(let j=0;j<3;j++)box(p,cream,x+i*.24+.17,y+3.38+j*.24,z,.082,.078,.11,0,-1)
}
function bridge(city,brooklyn){
 const title=brooklyn?'Brooklyn Bridge':'Manhattan Bridge';
 const blue=0x36719b,steel=brooklyn?0x624038:blue,light=brooklyn?0xbc8572:0x8fc2e1;
 const stone=0xd3b594,dark=0x987762,ivory=0xf6dbb1;
 city.bridge(title,(p,span)=>{
  const end=span/2,mid=city.data.scale*(brooklyn?243:224),high=brooklyn?23:30;
  const bar=(a,b,r,c=steel)=>rod(p,c,a,b,r,.05,5);
  if(brooklyn){
   box(p,0x635962,22,-.81,0,22,1.44,span);
   for(const x of [17,23,29])box(p,cream,x,-.066,0,.096,.02,span)
  }
  for(const k of both){
   const z=k*mid;
   if(brooklyn){
    box(p,dark,11,-6.15,z,49,10,8.5);
    for(const x of [-11,11,33]){
     box(p,stone,x,11,z,4.7,25,6);
     for(let i=0;i<22;i++)box(p,i%4?0xba9875:dark,x,i+.5,z,4.73,.08,6.08);
     box(p,dark,x,11,z,5.05,.43,6.4);
     box(p,ivory,x,11.31,z,5.15,.21,6.48);
     box(p,stone,x,23.97,z,5.5,1.1,6.5)
    }
    for(const x of [0,22])for(const d of both){
     // A pair of circular segments rising to a pointed crown.
     const edge=t=>[x+d*8.68*(1-t*t),11.22+9.4*t];
     for(let j=0;j<10;j++){
      const [a,b]=edge(j/10),[u,v]=edge((j+1)/10);
      for(const s of both){
       const f=z+s*3;
       quad(p,stone,[a,b,f],[u,v,f],[u,22,f],[a,22,f]);
       bar([a,b,f],[u,v,f],.28,j%2?ivory:0xe5c597)
      }
      quad(p,dark,[a,b,z-3],[u,v,z-3],[u,v,z+3],[a,b,z+3])
     }
    }
    for(const [h,w,c] of [[21.47,1.4,stone],[22.23,.27,dark],[22.68,.67,ivory],[23.17,.36,stone]])
     box(p,c,11,h,z,49,w,h===22.68?6.68:6.18);
    flag(p,11,24.52,z)
   }else{
    for(const x of [-11,11]){
     box(p,0x736e6d,x,-6.2,z,5.2,10.5,8.1);
     for(const a of both){
      box(p,blue,x,14.8,z+a*1.82,2.11,32.8,.77);
      box(p,light,x,15,z+a*2.23,.25,32,.1)
     }
     for(let j=0;j<9;j++)for(const b of both)bar([x,3.4*j,z+b*1.82],[x,3.4*j+3.4,z-b*1.82],.34);
     cyl(p,iron,x,31.55,z,2.04,1.7,1.93,9);cyl(p,blue,x,33.2,z,1.96,1.7,.43,9);
     cyl(p,light,x,34.9,z,.21,2,.01,6)
    }
    for(const h of [11,15,22,26,30]){
     box(p,steel,0,h,z,23.1,.88,4.32);box(p,light,0,h+.27,z,23.4,.13,4.41)
    }
    for(const h of [11,22,26])for(let j=-3;j<3;j++)for(const d of both)for(const a of both)
     bar([j*3.5,h+2+a*2,z+1.8*d],[j*3.5+3.5,h+2-a*2,z+1.8*d],.18)
   }
  }
  // Anchor both the main catenary and the side spans. The Manhattan
  // Bridge has vertical hangers, Brooklyn also has diagonal cable stays.
  const n=Math.ceil(end/3.5),dz=end/n;
  for(const x of brooklyn?[-10.23,10.23,32.23]:[-10.15,10.15]){
   const line=t=>[x,Math.abs(t)<mid?3+(high-3)*(t/mid)**2:2+(high-2)*((end-Math.abs(t))/(end-mid))**1.66,t];
   for(let j=-n;j<n;j++){
    const a=j*dz,b=a+dz;
    bar(line(a),line(b),.22);
    bar([x,.58,a],line(a),.064,iron);
    bar([x,.4,a],[x,1.55,b],.095,steel);bar([x,1.55,a],[x,.4,b],.095,steel);
    if(brooklyn&&j%2===0&&Math.abs(Math.abs(a)-mid)<46)bar([x,high,Math.sign(a)*mid],[x,1.42,a],.065,0x443d3c);
    if(!brooklyn&&j%3===0&&x<0){
     bar([x,1,a],[x,6.8,b],.43);bar([x,6.8,b],[x,1,b+dz],.43);
     box(p,blue,0,6.9,b,20.2,.42,.64)
    }
   }
   for(const h of [.26,1.52])box(p,steel,x,h,0,.54,.42,span);
   box(p,light,x,1.77,0,.55,.11,span);
   if(!brooklyn)box(p,steel,x,6.9,0,.5,.76,span)
  }
 })
}
function harbor(city){
 const {root,project,sea}=city;
 // Statue and New Jersey are pulled in along the harbour sightline
 // so they remain visible from the Battery within the game's fog.
 const statue=project(40.69765,-74.0214),p=group(root,statue.x,sea,statue.z),green=0x68b49e;
 p.rotation.y=2.36;p.scale.setScalar(1.12);
 cyl(p,0x638766,0,.4,0,35,1,34,12);cyl(p,0x937564,0,2,0,14,3,12,8);
 for(const [y,w,d] of [[4,14,1],[6,12,4],[11,9,7],[15,11,1],[16,9,.86]])box(p,0xceab86,0,y,0,w,d,w);
 cyl(p,green,0,21.55,0,4.2,11,2.08,10);cyl(p,green,0,28.2,0,2,4,3,9);
 ball(p,green,0,31.8,0,1.84,2.27,1.83,.08,8);
 for(let i=0;i<7;i++){
  const a=(i-3)*.48;
  rod(p,green,[0,32,0],[4*Math.sin(a),32+4*Math.cos(a),0],.28)
 }
 rod(p,green,[-2,28,0],[-4,35.2,.4],1.1);
 cyl(p,green,-4,36,.4,.77,2,1.6,7);cyl(p,gold,-4,38,.4,1.1,2.35,.17,9,-1);
 rod(p,green,[2,29,0],[2.6,26,2.56],1.1);box(p,0x418878,2,27,2,3,4,.6).rotation.z=-.34;
 batch(p);p.range=630;
 function ferry(coords,tint,phase){
  const curve=new T.CatmullRomCurve3(coords.map(c=>project(...c))),len=curve.getLength(),h=group(root);
  box(h,iron,0,.57,0,7.6,1.8,25);box(h,tint,0,2.13,0,7.63,1.46,23);
  for(const y of [3.3,4.7]){
   box(h,0x234363,0,y,0,7.22,1.29,21);
   box(h,tint,0,y+.6,0,7.89,.45,22);
   for(let j=-5;j<=5;j++)box(h,tint,0,y,j*2,7.28,1.24,.17)
  }
  for(const k of both){
   box(h,tint,0,6.3,k*8,5.5,1.44,3.6);box(h,iron,0,6.52,k*8,5.53,.54,3.64);
   cyl(h,iron,k*2,6.7,0,.69,3,.7,8);
   for(let i=0;i<3;i++)box(h,0xa1e5e8,k*(4+i*.5),.15,13+i*3,1,.1,3,0,-1)
  }
  batch(h);h.range=520;h.moving=true;
  city.events.push(t=>{
   const a=(phase+t*5.5/len)%1,d=curve.getTangentAt(a);
   h.position.copy(curve.getPointAt(a));h.position.y=sea+.13*Math.sin(t*2);
   h.rotation.y=Math.atan2(-d.x,-d.z)
  })
 }
 ferry([[40.690,-74.011],[40.698,-74.012],[40.702,-74.004],[40.7061,-73.997],[40.7077,-73.988],[40.707,-73.974]],cream,.51);
 for(let i=0;i<3;i++)ferry([[40.766,-74.006],[40.75,-74.0126],[40.73,-74.0185],[40.71,-74.0225],[40.699,-74.0196],[40.695,-74.01],[40.683,-74.006]],i===2?orange:cream,.14+.274*i)
}
export function nyCity(city){
 bridge(city,true);bridge(city,false);
 harbor(city);monuments(city);cityLife(city);avenues(city);visitors(city)
}
