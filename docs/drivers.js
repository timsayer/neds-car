import {guestDriver} from './guestdrivers.js';
import {PI,TAU,group,ball,box,cyl,rod,batch,clamp} from './render.js';
const ink=0x151324,milk=0xffefd4,white=0xffffff,rose=0xff917c,brown=0x6f2e19,amber=0xffb320;
const colours=[0xffb329,0xff6923,0xfab34e,0xfaf2df,0x9faebe,0xf5832c,0xffe6e1,0x84acdd,0xa6a7b1,0x894930,0xc28445,0xffd4b5,0x93a4c0,0xe4a66e,0xb96139,0xf6bb88,0xe99b62,0x78422d,0xffcea6,0xbe805e];
const both=[-1,1],sin=Math.sin,cos=Math.cos;
export function portrait(lean,style,light){
 const id=style[0];
 if(id>=20){
  const head=group(lean,0,1.51,.16);
  return dressed(lean,head,style,guestDriver(head,id,light))
 }
 const fur=colours[id],human=id>=14;
 const hair=[0x26152a,0x9f4018,0x211321,0x221629,0xffbf57,0x6d2e1c][id-14];
 const lion=id===0,giraffe=id===2,cat=id===11,tiger=id===5,rabbit=id===6,bird=id===7,fox=id===1,elephant=id===12;
 const long=giraffe?.55:0;
 const head=group(lean,0,1.51,.16),skull=group(head,0,long,0),g=group(skull),eyes=group(skull);
 const n=light?10:22;
 const orb=(c,x,y,z,w,h,d,s=.035,count=n)=>ball(g,c,x,y,z,w,h,d,s,count);
 const tuft=(c,x,y,z,w,h,d,a)=>{let p=orb(c,x,y,z,w,h,d,.045,light?7:12);p.rotation.z=a;return p};
 if(giraffe){
  const neck=group(head);
  cyl(neck,fur,0,-.03,0,.218,1.04,.153,16);
  for(let j=0;j<7;j++)ball(neck,brown,.115*sin(j*2),j*.11-.36,.139,.082,.069,.064,.01,8);
  for(let j=0;j<5;j++)ball(neck,0x8a411d,0,-.31+j*.132,.181,.073,.098,.107,.04,8);
  batch(neck)
 }
 if(lion){
  for(let i=0;i<11;i++){
   const a=i*2.4;
   tuft(i%2?0xb9461e:0x953418,.174*sin(a),.18*cos(a),.625+.023*sin(i),.112,.212,.114,-a+.45)
  }
  tuft(0xcb521f,0,0,.692,.129,.168,.075,.58);
  // Layered locks have separate roots so their silhouettes lift in the wind.
  orb(0x883021,0,.025,.127,.738,.709,.58);
  for(let j=0;j<23;j++){
   const a=j*TAU/23,rad=.593+.042*sin(j*4.5);
   tuft([0xb93412,0xe55f18,0xc34a15][j%3],sin(a)*rad,cos(a)*rad,.04,.155,.252,.331,-a+.22);
   tuft([0xff9219,0xd75317,0xff761c][j%3],sin(a)*.509,cos(a)*.518,-.176,.115,.206,.179,-a-.13);
   tuft([0x994224,0xc04d1c,0xab381a][j%3],sin(a)*.403,cos(a)*.421,.427,.152,.271,.235,-a-.36)
  }
 }
 orb(fur,0,0,-.079,.541,.517,.521,.029,light?14:32);
 if(human){
  orb(hair,0,.191,.093,.567,.469,.576);
  for(let j=0;j<11;j++){
   const a=(j-5)*.314;
   tuft(hair,.451*sin(a),.413+.063*cos(3*a+id),-.48*cos(a),.124,.152+(id%3)*.042,.143,.42)
  }
  if(id===14||id===17)for(let i=0;i<22;i++)tuft(hair,.463*sin(i*2.4),.32+.21*cos(i*3.4),.42*cos(i*2.4),.211,.208,.22,i*.6);
  if(id===16||id===18)for(let i=-2;i<=2;i++)tuft(hair,i*.112,.555-.037*i*i,0,.137,.234,.234,-.41);
  const band=[0x0ddaca,0xff4b1d,0xffb61f,0xd453f3,0x1487cf,0xee2856][id-14];
  cyl(g,band,0,.305,0,.575,.124,.571,26);
  for(let k of both){
   orb(band,.517*k,.013,.036,.081,.207,.216,.2);
   orb(ink,k*.572,.022,.051,.064,.145,.141,.2);
   orb(white,k*.613,.032,.044,.032,.082,.081,.11);
   if(id===15||id===19)for(let j=0;j<4;j++)tuft(hair,k*(.452+.038*j),.153-.093*j,.404+.056*j,.162-j*.012,.168,.142,k*.4);
  }
  orb(fur,0,-.083,-.578,.072,.066,.064);
  for(let j=-4;j<=4;j++)orb(0x662d29,j*.036,-.233+.0039*j*j,-.544+.00141*j*j,.028,.021,.021,.012,7)
 }else{
  for(let k of both){
   const point=fox||tiger||cat||id===13;
   if(!bird){
    const x=giraffe?.485:elephant?.5:rabbit?.219:.367;
    const h=giraffe?.27:elephant?.403:rabbit?.456:point?.275:.193;
    const w=elephant?.321:id===4?.274:rabbit?.14:.173;
    const y=elephant?.035:rabbit?.647:.399;
    const ear=id===3||tiger?ink:lion?0xe08a20:fur;
    const a=-k*(giraffe?1.03:elephant?.11:rabbit?.185:.48);
    if(point){
     for(let j=0;j<5;j++){
      const f=j/5;
      tuft(j===4&&fox?ink:ear,k*(x+j*.038),y+j*.054,-.023,w*(1-f),.138-j*.015,.129-.017*j,a)
     }
    }else tuft(ear,x*k,y,-.016,w,h,.137,a);
    tuft(elephant?0xe198a4:giraffe?brown:rose,x*k,y+.019,-.119,w*.66,h*.689,.054,a);
   }
   if(giraffe){
    rod(g,brown,[k*.192,.39,0],[k*.222,.701,0],.058);
    orb(0x6e311d,k*.222,.701,0,.098,.104,.09)
   }
   if(id===3||id===8||bird||id===13)tuft(bird?milk:id===13?brown:ink,k*.225,.045,-.491,.174,.198,.086,k*.51);
   if(fox||id===8||id===13||tiger||cat)tuft(milk,k*.381,-.157,-.351,.147,.217,.147,-k*.92);
   if(tiger)for(let j=0;j<3;j++){
    tuft(brown,k*.413,.278-j*.137,-.305,.13,.037,.088,k*(.46-.13*j));
    tuft(brown,k*.241,.334-j*.214,.374,.068,.124,.091,k*.842)
   }
  }
  if(giraffe||id===10||id===13)for(let j=0;j<10;j++){
   const a=j*2.4;orb(brown,.387*sin(a),.336*cos(j*1.47),.186+.162*cos(a),.126,.099,.125,.03,10)
  }
  if(bird){
   orb(amber,0,-.126,-.594,.226,.108,.184);orb(0xf07519,0,-.193,-.572,.179,.075,.147)
  }else if(elephant){
   for(let j=0;j<8;j++)orb(fur,.109*sin(j*.34),-.087-.064*j,-.54-j*.028,.148-.007*j,.121,.117,.05,12)
  }else if(giraffe||id===9||id===12){
   orb(milk,0,-.238,-.453,.42,.232,.282);
   for(let k of both)orb(brown,k*.129,-.176,-.704,.038,.052,.022)
  }else{
   orb(milk,0,-.27,-.421,.291,.173,.18);
   orb(brown,0,-.259,-.592,.113,.073,.031);
   orb(rose,0,-.292,-.614,.073,.038,.017);
   for(let k of both){
    orb(milk,k*.117,-.171,-.515,.187,.136,.151);
    if(lion||fox||cat||tiger)for(let j=0;j<3;j++)orb(0xa96949,k*(.16+.037*j),-.196+.019*(j%2),-.653+.011*j,.011,.01,.008,0,6);
   }
   orb(id===4?ink:cat||rabbit?rose:0x321727,0,-.108,-.651,id===4?.131:.104,id===4?.16:.076,.076,.19);
   orb(white,-.021,-.079,-.718,.024,.012,.007,-1,8)
  }
  if(!rabbit&&!elephant)for(let j=-1;j<=1;j++)tuft(lion?0xff8717:giraffe?brown:fur,j*.109,.468,-.232,.075,.131-.019*j*j,.1,-.36+j*.23)
 }
 for(let k of both){
  let x=k*.204,z=-.566,y=.051;
  ball(eyes,ink,x,y,z,.083,.116,.059,.09,n);
  ball(eyes,id===7?0x225eab:0x733f25,x,y-.019,z-.025,.066,.084,.052,.06,n);
  ball(eyes,ink,x,y+.012,z-.052,.055,.077,.033,.07,n);
  ball(eyes,white,x-.021,y+.055,z-.079,.024,.029,.015,-1,9);
  ball(eyes,white,x+.032,y-.022,z-.079,.012,.011,.007,-1,7);
  tuft(human?hair:lion?brown:ink,x,.22,-.524,.083,.024,.024,k*.158);
  if(human||rabbit||cat)orb(0xf38979,k*.326,-.103,-.479,.073,.03,.016)
 }
 batch(g);batch(eyes);
 const locks=[];
 if(lion)for(let j=0;j<3;j++){
  const lock=group(skull);
  for(let i=0;i<9;i++){
   const a=(i*3+j)*TAU/27;
   ball(lock,[0xf27913,0xb23514,0xd65019][j],sin(a)*.572,cos(a)*.566,.262,.095,.246,.208,.039,9).rotation.z=-a-.34
  }
  locks.push(batch(lock))
 }
 return dressed(lean,head,style,(speed,turn,t,wind,still)=>{
  head.rotation.z+=turn*(giraffe?.19:.034)+sin(t*2.7)*.017;
  eyes.scale.y=still?1:1-.957*Math.pow(Math.max(0,cos(t*1.36+id+.84)),188);
  locks.forEach((lock,i)=>{lock.rotation.z=wind*.085*sin(12*t+i*2);lock.rotation.x=.08*wind*cos(9*t+i);lock.position.z=.064*wind});
 })
}
// Required pitch at the knot for each deck and Sport / Double / Low wing.
// The Formula car also ties the scarf to one side of its central air intake.
const clearance={3:[.14,.34,.04],4:[.5,.694,.28],5:[.07,.07,.07],6:[.315,.375,.31],
 7:[.676,.842,.35],8:[.096,.337,.037],9:[.411,.415,.409]};
function dressed(lean,head,style,move){
 const model=style[1],scarf=style[10],rise=(clearance[model]||[.20,.64,.04])[style[7]],knot=model===9?.354:.154;
 const fabric=group(lean,0,1.082,.453),links=[];
 if(scarf!==3){
  const c=[0xe92738,0x03dcf6,0xffc219][scarf];
  ball(fabric,c,0,.034,-.29,.449,.136,.452,.087,14);
  ball(fabric,c,knot,.057,.134,.14,.112,.086,.03,10);
  if(model===9)ball(fabric,c,.262,.047,.018,.151,.108,.184,.036,10);
  batch(fabric);
  let pivot=group(fabric,knot,.048,.102);
  for(let j=0;j<7;j++){
   const strip=group(pivot);
   box(strip,j===5?milk:c,0,0,.094,.216,.049,.212,.018);
   batch(strip);links.push(pivot);pivot=group(pivot,0,0,.18)
  }
 }
 return {head,update(speed,turn,t,hidden,still=false){
  fabric.visible=!hidden;
  const wind=clamp(speed/22);
  move(speed,turn,t,wind,still);
  // Keep the leading edge over the wing. The free end can flutter more
  // strongly without adding up each preceding strip's gust or steering.
  let previous=0;
  for(let i=0;i<links.length;i++){
   const phase=t*(4+wind*9)-i*1.29;
   const slope=i<4?-rise-(i===0?.138:0):i===4?-.54*rise:i===5?-.044:.15;
   const pitch=slope+(.045+wind*.036+i*i*.006)*sin(phase);
   links[i].rotation.set(pitch-previous,-.045*turn+.041*cos(7*t-i),.068*sin(6*t-i));
   previous=pitch
  }
 }}
}
