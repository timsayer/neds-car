import {LAVA,lavaAhead,vents,escapes} from './volcano.js';
import {gpCourses} from './gptracks.js';
// Summit Rush. All of the ribbons, kerbs and scenery use the exact same
// centreline and banked frame as the tyres and server-side simulation.
import {V,group,quad,box,ball,cyl,rod,faces,batch,PI,TAU} from './render.js';
import {length,lip,frame,bend,altitude,d2,along,gantry} from './track.js';
import {chalet} from './landscape.js';
import {sections} from './nordschleife.js';
import {wrap,ramps,nearestRamp,slime,peak,onLoop} from './track.js';
import {SUMMIT,MOON,RING,NED} from './courses.js';
const {cos,sin,abs}=Math,sides=[-1,1];
const ink=0x152239,blue=0x244566,ivory=0xfff1d5,steel=0x8098ad,red=0xf14325,gold=0xffc02c,cyan=0x56fff1;
const water=-29;
function ribbon(g,c,a,b,d,e,m=-1){
 quad(g,c,a.toArray(),b.toArray(),d.toArray(),e.toArray()).gloss=m
}
const bridge=s=>s>574&&s<932;
const snow=s=>s>378&&s<617;
const bowl=s=>s>159&&s<264||s>287&&s<410;
const horizon=s=>s>437&&s<582;
function foot(s,k){
 const f=frame(s),edge=f.at(8.58*k,-.24);
 const outward=V(-f.dir.z,0,f.dir.x).normalize().multiplyScalar(k);
 const high=sin(s*.071)*.65+sin(s*.24)*.42;
 const bare=bridge(s)||horizon(s)&&k===1;
 return [edge,edge.clone().addScaledVector(outward,3).add(V(0,bare?-1.65:.08+high*.4,0)),
  edge.clone().addScaledVector(outward,8+high).add(V(0,bare?-5:high*1.81,0)),
  edge.clone().addScaledVector(outward,13+high).setY(bare?water-8:edge.y-8+high*3),
  edge.clone().addScaledVector(outward,16+high*2).setY(water-9)]
}
function roads(root){
 const n=Math.round(length/1.18),step=length/n;
 let g;
 for(let i=0;i<n;i++){
  if(i%24===0)g=group(root);
  const s=step*i,d=s-lip,a=frame(s),b=frame(s+step),lane=bowl(s),fly=bridge(s);
  function band(x,y,h,z,c,m=-1){
   ribbon(g,c,a.at(x,h),a.at(y,z),b.at(y,z),b.at(x,h),m)
  }
  const road=lane?0x8a8490:fly?0x46576d:0x54586b;
  band(-6.14,6.14,0,0,road,-1.25);
  for(const k of sides){
   // The two tilted bowls have a segmented concrete racing surface.
   if(lane){
    band(k*5.9,k*6.16,.012,.012,0x635e6a);
    band(k*3.21,k*3.25,.013,.013,0x656679);
    if(i%3===0)band(k*.026,k*6.12,.015,.015,0x6d6c7b);
   }else{
    band(k*3.05,k*4.47,.009,.009,fly?0x405166:0x505466,-1.25);
    if(i%8<3&&abs(d)>23)band(k*1.96,k*2.06,.022,.022,0xe3ddd0)
   }
   band(5.77*k,5.96*k,.023,.023,ivory);
   band(6.12*k,6.81*k,.003,.122,i%4<2?red:ivory);
   band(6.81*k,8.41*k,.11,-.012,fly?0x29374e:0xb98254,-1.25);
   if(fly||lane)band(k*7.1,k*7.19,.12,.12,gold);
   band(8.2*k,8.2*k,-.43,.33,ink);
   band(8.2*k,8.2*k,.326,.594,fly?steel:lane?i%8<4?gold:ink:i%8<4?ivory:red);
   band(8.2*k,8.54*k,.594,.594,ivory);
   band(8.54*k,8.54*k,.594,-.32,blue);
   if(i%4===0){
    const post=along(g,s,k*8.32);
    box(post,ink,0,.41,0,.29,1.09,.22);
    box(post,abs(d)<25?cyan:gold,0,.86,0,.312,.162,.241,0,-1);
   }
   if(fly){
    band(8.51*k,8.51*k,-.28,-1.75,blue);band(8.57*k,8.57*k,-1.78,-1.5,red);
    band(8.34*k,8.34*k,.87,.95,ink);
   }else{
    const a=foot(s,k),b=foot(s+step,k);
    const turf=snow(s)?0xe0f3ff:s>960?0x99bd44:0x67a753;
    for(let j=0;j<4;j++)ribbon(g,j<2?turf:j===2?0x64607a:0x504d6c,a[j],a[j+1],b[j+1],b[j],j<2?-1.25:-1);
   }
   if(d>=-15&&d<.15){
    band(k*.045,k*6.03,.058,.058,0x163353,-1.25);
    band(k*5.59,k*5.89,.095,.095,cyan);
    band(k*5.09,k*5.36,.095,.095,red);
    // Chevron ribbons bend over the actual take-off surface.
    if(i%3===0){
     const t=frame(s+2.23),e=frame(s+1.04),h=frame(s+3.28);
     ribbon(g,d>-6?gold:cyan,a.at(k*4.91,.117),t.at(0,.117),h.at(0,.117),e.at(k*4.91,.117))
    }
   }
   if(d>14&&d<84&&i%5<2)band(k*4.91,k*5.41,.034,.034,0x8ae1e5);
  }
  if(fly)band(-8.55,8.55,-1.51,-1.51,ink);
  if(i%24===23||i===n-1)batch(g).range=306
 }
 gantry(root)
}
function mountains(root,r){
 // Faceted granite ridges with a broken snow line and a second, warmer skyline.
 function massif(x,z,w,top,near=false){
  const g=group(root,x,water-4,z),h=top-water+4,lean=r()*.48-.24;
  const N=13,phase=r()*TAU,weights=Array.from({length:N},()=>.74+r()*.29);
  let lower;
  for(let j=0;j<=6;j++){
   const pts=weights.map((weight,i)=>{
    const a=phase+i/N*TAU+j*.021,t=[0,.19,.37,.55,.69,.82,1][j];
    const y=t+(j&&j<6?(r()-.45)*(j===4?.22:.12):0);
    const radius=weight*w*(1-t)*(1+r()*.24);
    return V(cos(a)*radius+lean*t*w,y*h,sin(a)*radius)
   });
   if(j)for(let i=0;i<N;i++){
    const k=(i+1)%N;
    let palette=near?[0x344361,0x4b5270,0x56607c,0x65718b,0xb3d4e4,0xe6f6ff]:[0x493854,0x5a4b69,0x725978,0x655a7c,0xb5bed6,0xffe0cf];
    const lit=sin(phase+(i+.5)/N*TAU)>.23;
    const c=j>4&&top<67?0x596079:lit?palette[j-1]:[0x34344f,0x433e60,0x4d5177,0x5d5b86,0x89a3c8,0xb9d5ee][j-1];
    faces(g,c,[lower[i],pts[i],pts[k],lower[k]].map(p=>p.toArray()),[0,1,2,0,2,3],.003)
   }
   lower=pts
  }
  batch(g);
 }
 for(let i=0;i<66;i++){
  const a=i*2.39996,x=118+(232+114*r())*cos(a),z=-13+(249+94*r())*sin(a);
  const w=Math.min(Math.sqrt(d2(x,z))*.73,67+r()*69);
  if(w>20)massif(x,z,w,55+r()*134)
 }
 for(const m of [[40,-133,24,77],[107,-117,19,101],[59,-36,33,48],[145,-26,44,73],[184,-119,24,109],[-55,-70,40,86],[-60,95,31,27],[182,66,33,28],[79,65,30,24],[135,235,82,86],[359,87,68,105],[314,-161,44,125]])massif(...m,true);
 const lake=group(root);
 for(let x=-330;x<590;x+=35)for(let z=-445;z<445;z+=35)
  ribbon(lake,0x157fa0,V(x,water,z),V(x+35,water,z),V(x+35,water,z+35),V(x,water,z+35),-1.42);
 batch(lake)
}
function conifer(g,h,r,frost,autumn){
 cyl(g,0x5b3330,0,.32*h,0,.041*h,h*.65,.029*h,6);
 const tint=frost?[0x264568,0x3c6173,0x557684,0x719698]:autumn?[0x963627,0xce4526,0xf28c23,0xffc333]:r()<.5?[0x11484c,0x126055,0x22814b,0x6cae49]:[0x113a49,0x14554c,0x19704f,0x499957];
 for(let i=0;i<4;i++){
  const y=(.373+i*.154)*h,w=(.24-i*.034)*h;
  cyl(g,tint[i],0,y,0,w,h*.39,.006*h,8);
  if(frost)cyl(g,0xe9faff,0,y+.057*h,0,w*.92,h*.325,.002*h,8)
 }
}
function hillside(root,r){
 for(let s=1;s<length;s+=4.2+r()*3.2){
  if(bridge(s))continue;
  const g=group(root),a=frame(s);
  for(let k of sides){
   const x=11.5+3*r(),p=foot(s,k)[1];
   if(d2(p.x,p.z)<9.9**2)continue;
   if(horizon(s)&&k===1)continue;
   const obj=group(g,p.x,p.y-1.34,p.z);
   if(s>997&&s<1240&&r()<.25||s>20&&s<75&&k===1&&r()<.3){
    obj.rotation.y=a.yaw-k*PI/2;
    obj.scale.setScalar(.76);chalet(obj,0)
   }else if(s<149||s>400&&s<474||s>945||bowl(s)&&k===Math.sign(bend(s))){
    conifer(obj,6.5+r()*8.1,r,snow(s),!snow(s)&&r()<.47)
   }else{
    obj.rotation.y=r()*6;
    cyl(obj,snow(s)?0xd2eafa:0x53536c,0,.77,0,2.42,2.4+r()*3.2,.64+r(),6)
   }
   if(!snow(s)&&r()<.8){
    const verge=foot(s,k)[0];
    const garden=group(g,verge.x+k*(a.right.x*.97),verge.y+.07,verge.z+k*(a.right.z*.97));
    for(let j=0;j<5;j++){
     cyl(garden,j%2?0x408750:0x77a941,r()-.5,.16,r()*2,.16,.72+r()*.5,.01,4);
     if(j%2===0)ball(garden,j%3?gold:ivory,r()-.5,.63,r()*1.43,.115,.114,.113,-1,5)
    }
   }
  }
  if(g.children.length)batch(g).range=150
 }
}
function bridges(root){
 // Riveted trestles run down to the lake, leaving both sides of the leap open.
 let last;
 for(let s=582;s<935;s+=24){
  const f=frame(s),g=group(root),feet=[];
  for(const k of sides){
   const start=f.at(k*6.36,-1.24),base=start.clone().setY(water);
   feet.push(start);
   const tower=group(g,start.x,water,start.z);tower.rotation.y=f.yaw;
   const h=start.y-water;
   box(tower,0xb34d35,0,h/2,0,2.15,h,2.8);
   box(tower,steel,0,3,0,3.67,6,3.64);
   box(tower,red,0,h-3.3,0,2.76,4.66,3.42);
   for(let j=0;j<h-6;j+=11)box(tower,ink,0,h-5-j,0,2.27,.55,2.91);
  }
  for(let j=4;j<feet[0].y-water-6;j+=12){
   const a=feet[0].clone(),b=feet[1].clone();
   a.y-=j;b.y-=j;
   rod(g,blue,a.toArray(),b.toArray(),.38,0,6);
   for(let [u,v] of [[a,b],[b,a]])rod(g,steel,u.toArray(),v.clone().add(V(0,-11,0)).toArray(),.26,0,5)
  }
  if(last)for(let j of [0,1]){
   const a=feet[j],b=last[j],mid=a.clone().lerp(b,.5);
   mid.y-=6;
   rod(g,red,a.toArray(),mid.toArray(),.54,0,6);
   rod(g,red,b.toArray(),mid.toArray(),.54,0,6)
  }
  last=feet;batch(g).range=245
 }
 // Suspension cables and portals across the downhill run.
 for(let [s,e] of [[578,672],[849,921]]){
  const g=group(root);
  for(let k of sides){
   let last;
   for(let i=0;i<=24;i++){
    const u=i/24,t=s+(e-s)*u,a=frame(t),v=a.at(8.42*k,2.1+12*(2*u-1)**2);
    if(i===0||i===24){
     const p=along(g,t,k*8.66);
     box(p,red,0,5.36,0,1.53,20.39,1.62);
     box(p,ivory,0,14.15,0,1.64,1.29,1.71);
     box(p,ink,0,15.7,0,1.87,.48,2.02);
     if(k===1){
      box(p,red,-8.66,11.6,0,17.36,1.4,1.49);
      box(p,ivory,-8.66,11.16,.76,15.95,.15,.05);
      for(let side of sides)rod(p,red,[-8.66+side*8.25,7,0],[-8.66+side*4.5,11.42,0],.42)
     }
    }
    if(last)rod(g,0x5e2330,last.toArray(),v.toArray(),.185,.04,7);
    rod(g,steel,a.at(k*8.43,.54).toArray(),v.toArray(),.069,.01,5);
    last=v
   }
  }
  batch(g)
 }
}
function flags(root){
 // Gate arrows mark take-off. The entire landing zone is free of overhead beams.
 for(let s of [32,44,56,125,147,279,427,459,488,503,522,545,lip-43,lip-33,lip-17,lip-8,lip,lip+21,lip+42,lip+63,1007,1123,1210,length-38]){
  const gate=abs(s-lip)<18;
  for(let k of sides){
   const g=along(root,s,8.47*k),flag=gate?cyan:snow(s)?red:gold;
   g.rotation.x=0;g.rotation.z=0;
   box(g,ink,0,2.78,0,.13,6.11,.13);
   if(gate){
    box(g,ink,0,3.35,0,.92,6.75,1.18);
    box(g,cyan,0,3.34,.61,.52,6.61,.09,0,-1);
    box(g,gold,-k*.47,3.34,0,.08,6.43,.81,0,-1);
    box(g,ink,-k*1.31,6.38,0,3.42,.86,1.19).rotation.z=-k*.39;
    box(g,cyan,-k*1.31,6.39,.62,3.38,.55,.086,0,-1).rotation.z=-k*.39
   }else{
    box(g,ink,k*.91,5.74,0,2.06,.09,.1);
    box(g,flag,k*.97,3.95,0,1.73,3.5,.09,0,-1);
    for(let side of sides)for(let j=0;j<3;j++)
     box(g,j===2?ivory:ink,k*.97+side*.34,3.04+j*.79,.07,.97,.25,.073,0,-1).rotation.z=-side*.71;
   }
   batch(g).range=178
  }
 }
}
function lift(root){
 const fixed=group(root),cars=[],a=V(-18,24,-55),mid=V(49,91,-120),b=V(181,122,-204);
 // The middle pylon is on the rock inside the hairpin. Both spans
 // clear even the high camera and the top of the tallest driver.
 const span=(u,k)=>(u<.5?a.clone().lerp(mid,2*u):mid.clone().lerp(b,2*u-1))
  .add(V(1.15*k,-4*sin(PI*u*2)**2,-1.62*k));
 for(const u of [0,.5,1]){
  const p=span(u,0),g=group(fixed,p.x,p.y,p.z);
  const h=p.y-water+1;
  cyl(g,blue,0,-h/2,0,2.06,h,.76,8);
  box(g,ink,0,0,0,4,1.06,6.94);
  if(u!==.5){
   box(g,ivory,0,-4.88,0,9,5.76,7);
   box(g,red,0,-1.91,0,10,.76,8);
   for(let i=-2;i<=2;i++)box(g,blue,i*1.69,-4.29,0,1.41,2.17,7.18)
  }
 }
 for(let k of sides){
  for(let j=0;j<40;j++)rod(fixed,ink,span(j/40,k).toArray(),span((j+1)/40,k).toArray(),.066,.02,6);
  for(let j=0;j<4;j++){
   const g=group(root);
   g.rotation.y=.637;
   rod(g,ink,[0,0,0],[0,-1.83,0],.083);
   box(g,k>0?red:gold,0,-3.23,0,3.46,3.23,2.89,.39,.21);
   box(g,ink,0,-2.97,0,3.55,1.77,2.99,.35,.09);
   for(let side of sides){
    box(g,0x90d5f6,0,-2.97,1.499*side,2.86,1.37,.06);
    box(g,ivory,0,-2.97,1.54*side,.122,1.54,.072);
    box(g,0x669dc8,1.788*side,-2.97,0,.063,1.36,2.21)
   }
   cars.push({g:batch(g),k,j})
  }
 }
 batch(fixed);
 return t=>cars.forEach(({g,k,j})=>{
  const u=((t*.023+j*.25)%1);
  g.position.copy(span(k>0?u:1-u,k));g.rotation.z=.048*sin(t*1.7+j)
 })
}
function energy(root,r){
 const blades=[];
 for(let [x,z,h] of [[211,-214,95],[170,-213,82],[132,-194,69],[310,57,20],[310,103,9],[300,162,1]]){
  const g=group(root,x,water,z),l=h-water;
  cyl(g,0xdbedf2,0,l/2,0,2.32,l,1.41,11);
  box(g,red,0,l,0,4.15,3.14,5.11,.54);
  batch(g);
  const blade=group(root,x,h,z+2.68);
  for(let i=0;i<3;i++){
   const b=group(blade);b.rotation.z=TAU*i/3;
   box(b,ivory,0,10,0,1.57,20,.82);
   box(b,red,0,18.9,0,1.64,2.61,.89)
  }
  ball(blade,ink,0,0,0,2.31,2.31,1.4,.07,10);blades.push(batch(blade))
 }
 const clouds=[];
 for(let j=0;j<27;j++){
  const a=TAU*j/27;
  const p=group(root,120+287*cos(a),49+r()*85,-26+269*sin(a));
  for(let n=0;n<7;n++)ball(p,j%2?0xfff3e4:0xffdbc5,7*n,4*r(),9*r(),10+5*r(),3+6*r(),8,-1,8);
  clouds.push(batch(p))
 }
 return t=>blades.forEach((v,i)=>v.rotation.z=t*.615+i*1.4)
}
export function landingDust(root,r){
 const puffs=sides.map(k=>{
  const g=group(root);
  for(let i=0;i<11;i++)ball(g,i%3?0xe7dacf:0xfff1c2,k*(.84+r()*.25),.12+r()*.17,.66+r()*.87,.065+r()*.109,.095,.19,-1,6);
  return batch(g)
 });
 return q=>puffs.forEach((g,i)=>{
  g.visible=q.landing>.01;
  if(!g.visible)return;
  const u=1-q.landing/.48,f=frame(q.s-u*4.7);
  g.position.copy(f.at(q.x+(i?1:-1)*u*.9,.12+u*.44));g.rotation.set(f.pitch,f.yaw,f.bank,'YXZ');
  g.scale.setScalar(1-u*.83)
 })
}
export function summitWorld(root){
 let seed=18742;
 const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 roads(root);mountains(root,r);hillside(root,r);bridges(root);flags(root);
 const cars=lift(root),spin=energy(root,r),dust=landingDust(root,r);
 return {update(t,q){cars(t);spin(t);dust(q)}}
}
export function terrainDisplay(){
 const hud=document.getElementById('terrain'),canvas=document.getElementById('profile'),ctx=canvas.getContext('2d');
 const text=document.getElementById('sector'),value=document.getElementById('reading');
 const chart=document.createElement('canvas');chart.width=canvas.width;chart.height=canvas.height;
 let course,lo,span;
 const x=s=>9+344*s/length,y=h=>course===LAVA||gpCourses[course]?60-50*(h-lo)/span:course===NED?59-h*.33:course===RING?10-h*.175:course===MOON?45-h*1.63:53-h*.44;
 function setup(id){
  hud.classList.remove('danger');
  course=id;hud.hidden=!gpCourses[id]&&![SUMMIT,MOON,RING,NED,LAVA].includes(id);
  hud.classList.toggle('long',id===RING||!!gpCourses[id]);
  if(hud.hidden)return;
  if(id===LAVA||gpCourses[id]){
   const heights=Array.from({length:345},(_,j)=>altitude(length*j/344));
   lo=Math.min(...heights);span=Math.max(16,Math.max(...heights)-lo)
  }
  const c=chart.getContext('2d');c.clearRect(0,0,362,70);
  const fill=c.createLinearGradient(0,9,0,62);fill.addColorStop(0,'#36fcdaac');fill.addColorStop(1,'#45a8ff22');
  c.beginPath();for(let j=0;j<=344;j++){const s=length*j/344;c.lineTo(x(s),y(altitude(s)))}
  c.strokeStyle='#86edff';c.lineWidth=3;c.stroke();
  c.lineTo(353,68);c.lineTo(9,68);c.closePath();c.fillStyle=fill;c.fill();
  if(id===LAVA)for(const [s] of [...vents,...escapes]){c.fillStyle='#ff8867';c.fillRect(x(s)-1,58,3,9)}
  for(const ramp of ramps){
  const a=x(ramp),b=y(altitude(ramp));
  c.fillStyle='#ffc736';c.beginPath();c.moveTo(a-7,b-6);c.lineTo(a,b-17);c.lineTo(a+7,b-6);c.fill()
  }
 }
 function update(q,f){
  ctx.clearRect(0,0,362,70);ctx.drawImage(chart,0,0);
  ctx.beginPath();ctx.arc(x(q.s),y(f.pos.y+q.air),7.5,0,TAU);ctx.lineWidth=3;ctx.strokeStyle='#151431';ctx.stroke();ctx.fillStyle='#ffe947';ctx.fill();
  const bank=Math.round(abs(f.bank)*180/PI),s=q.s;
  const height=Math.round(f.pos.y),lip=nearestRamp(s);
  if(course===LAVA){
   const a=lavaAhead(q,Math.max(102,q.speed*3.1));
   hud.classList.toggle('danger',!!a);
   text.textContent=a?a.type:f.pitch>.06?'Climb':f.pitch<-.06?'Descent':'Height';
   value.textContent=a?(a.side===1?'← Left':'Right →'):height+' m';
   return
  }
  if(gpCourses[course]){
   const next=gpCourses[course].corners.find(([at])=>at>=s-23);
   text.textContent=next?next[1]:'Finish';
   value.textContent=Math.max(0,Math.ceil((next?.[0]??length)-s))+' m';
   return
  }
  if(course===NED){
   const hand=peak.hands.find(h=>h.s>s&&h.s-s<78);
   const jump=lip>s&&lip-s<120;
   const xRoad=peak.cross.find(x=>x>s&&x-s<90);
   const loop=onLoop(s);
   text.textContent=hand?'Yeti!':xRoad?'Crossing':loop?'Loop':q.air>0?'Flying':jump?'Jump':f.pitch>.1?'Climb':f.pitch<-.1?'Drop':'Height';
   value.textContent=hand?(hand.side>0?'Go left':'Go right'):xRoad?Math.ceil(xRoad-s)+' m':loop?Math.round((s-peak.loopIn)*360/(peak.loopOut-peak.loopIn))+'°':Math.round(jump?lip-s:q.air>0?s-lip:height)+' m';
   return
  }
  if(course===RING){
   const name=sections.findLast(([start])=>wrap(s)>=start)[1];
   text.textContent=name;
   value.textContent=bank>=24?bank+'°':(s/1000).toFixed(1)+' km';
   return
  }
  if(course===MOON){
   const d=lip-s;
   text.textContent=q.air?'Flight':d>=0&&d<155?'Boost ×'+q.charge:slime(s,q.x)?'Goo':s>676&&s<824?'Lava tube':s>1680&&s<1845?'Station':'Lunar';
   value.textContent=q.air?Math.round(s-lip)+' m':d>=0&&d<155?Math.ceil(d)+' m':(s/1000).toFixed(2)+' km';
   return
  }
  const label=q.air?'Airborne':s>lip-62&&s<=lip?'Take-off':bank>17?'Bank':s>484&&s<538?'Summit':f.pitch>.06?'Climb':f.pitch<-.06?'Descent':'Elevation';
  const number=q.air?q.air.toFixed(1)+' m':label==='Take-off'?Math.ceil(lip-s)+' m':label==='Bank'?bank+'°':(height>0?'+':'')+height+' m';
  if(text.textContent!==label)text.textContent=label;
  if(value.textContent!==number)value.textContent=number
 }
 return {setup,update}
}
