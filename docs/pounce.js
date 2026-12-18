// Black Cat and Lizard from the supplied character sheets. Each uses a
// moving pelvis, upper body, head, eyes and separate two-link limbs.
import {group,ball,cyl,rod,faces,batch,PI,TAU,clamp} from './render.js';

const {sin,cos,abs,max,sqrt}=Math, sides=[-1,1];
const ink=0x141229, midnight=0x272442, white=0xfffbff, pearl=0xe1ecff, gold=0xffd225,
 skin=0xffbb80, jade=0x22c45c, lime=0x82ee7a, leaf=0x108d53, magenta=0xff208b, aqua=0x6effff;
const ease=t=>clamp(t)**2*(3-2*clamp(t));
function oval(g,c,x,y,z,w,h,d,n=9,gloss=.066){
 return ball(g,c,x,y,z,w,h,d,gloss,n)
}
function line(g,c,pts,r,gloss=.03){
 for(let i=1;i<pts.length;i++)rod(g,c,pts[i-1],pts[i],r,gloss,6)
}
// Radii and centre offsets for successive elliptical sections along y.
// Compact indexed meshes let each lock of the bob sweep across the forehead.
function loft(g,c,sections,n=12,gloss=.05){
 const v=[],idx=[];
 for(const [y,w,d=w,x=0,z=0] of sections){
  const start=v.length;
  for(let i=0;i<n;i++){
   const a=TAU*i/n;
   v.push([x+w*sin(a),y,z+d*cos(a)]);
   if(start){
    const l=start+i,r=start+(i+1)%n;
    idx.push(l-n,r-n,r,l-n,r,l)
   }
  }
 }
 return faces(g,c,v,idx,gloss)
}
function piece(p,x,y,z,build){
 const g=group(p,x,y,z);build(g);return batch(g)
}
function eyes(head,reptile){
 const g=group(head,0,reptile?.052:-.061,0);
 for(const k of sides){
  const side=group(g,(reptile?.462:.365)*k,0,reptile?.719:.829);
  side.rotation.y=k*(reptile?.54:.36);
  side.rotation.z=.11*k;
  oval(side,ink,0,.019,0,.302,.297,.108,12);
  oval(side,white,0,0,.04,.296,.273,.127,11);
  oval(side,reptile?0x4e3410:0x954a2a,-.034*k,.004,.088,.203,.227,.103,11);
  oval(side,0x100b19,-.043*k,.025,.143,.151,.189,.09,11,.12);
  oval(side,white,.006*k-.049,.115,.221,.059,.059,.024,7,-1);
  oval(side,white,-.014*k+.09,-.045,.207,.021,.021,.013,6,-1)
 }
 batch(g);
 return t=>{
  const blink=max(0,cos(3.05*t+.5));
  g.scale.y=1-.94*blink**151;
  g.rotation.y=.035*sin(t*2.88)
 }
}
function catHead(g){
 // Long back, sweeping front locks and two upturned points on the eye mask.
 loft(g,pearl,[[-.79,.05,.06,0,-.26],[-.71,.93,.54,0,-.24],[-.57,1.087,.71,0,-.19],
  [-.13,1,.81,0,-.16],[.46,1.038,.95,0,-.109],[.83,.833,.73],[1.04,.464,.51],[1.12,0]],19);
 loft(g,skin,[[-.954,.012,.012,0,.16],[-.88,.391,.396,0,.18],[-.694,.683,.625,0,.104],
  [-.347,.889,.812,0,.03],[.073,.922,.863],[.415,.832,.734],[.74,.38,.341],[.86,0]],20);
 // Curved mask conforms to the cheeks across its full width.
 const v=[],tri=[];
 for(let j=0;j<=5;j++){
  for(let i=0;i<=36;i++){
   const u=i/18-1,x=sin(u*1.53),a=abs(x),r=j/5;
   const bottom=-.424+.133*cos(x*7.45)+.186*a;
   const top=.326-.13*cos(6.03*x)+.2*a**20;
   const y=bottom+(top-bottom)*r,scale=sqrt(1-.81*y*y);
   v.push([.958*x*scale,y,.91*cos(u*1.53)*scale+.026]);
   if(i&&j){const l=v.length-1;tri.push(l-38,l-37,l,l-38,l,l-1)}
  }
 }
 faces(g,ink,v,tri,.044);
 for(const k of sides){
  oval(g,white,k*.904,-.127,.185,.17,.553,.268,10).rotation.z=.14*k;
  oval(g,pearl,k*.927,-.558,.095,.218,.153,.211,9);
  line(g,midnight,[[k*.192,.206,.886],[k*.469,.331,.76],[k*.637,.289,.644]],.048)
 }
 loft(g,white,[[.13,.02,.05,-.824,.594],[.294,.195,.117,-.713,.65],
  [.608,.36,.221,-.573,.502],[.87,.385,.25,-.419,.365],[1.117,.065,.079,-.181,.131]],13);
 loft(g,white,[[.021,.025,.028,.686,.752],[.123,.259,.109,.579,.773],
  [.367,.453,.195,.36,.774],[.697,.514,.204,.112,.686],
  [.954,.468,.257,-.035,.453],[1.146,.156,.089,-.116,.196],[1.164,0,0,-.13,.153]],15);
 loft(g,pearl,[[.028,.019,.017,.327,.964],[.232,.124,.076,.236,.925],
  [.55,.165,.095,.073,.823],[.915,.078,.07,-.116,.58]],9);
 oval(g,0xf19a66,0,-.337,.854,.092,.059,.068);
 oval(g,0x811c32,.03,-.56,.746,.231,.099,.059,12).rotation.z=.12;
 oval(g,white,.024,-.529,.784,.199,.041,.03,10,-1).rotation.z=.12
}
function lizHead(g){
 oval(g,jade,0,.061,0,.976,.90,.864,17);
 oval(g,lime,0,-.528,.504,.819,.369,.679,14);
 oval(g,0x431737,0,-.462,.65,.837,.228,.58,15);
 oval(g,0xff6787,0,-.635,.938,.419,.081,.228,10);
 for(const k of sides){
  oval(g,leaf,.49*k,.135,.354,.438,.483,.492,11);
  oval(g,jade,.49*k,.191,.433,.442,.495,.417,11);
  for(let j=0;j<2;j++){
   const a=.275+j*.276;
   cyl(g,white,k*a,-.459,1.243-a*a*.4,.022,.254,.092,7)
  }
  oval(g,0x084c38,k*.258,-.173,1.365,.083,.066,.031,8).rotation.z=-k*.31;
  for(let j=0;j<3;j++)oval(g,leaf,k*(.717+j*.051),-.239+(j%2)*.073,.97-j*.094,.048,.037,.04,7)
 }
 oval(g,jade,0,-.233,.695,.879,.291,.701,16);
 for(let j=0;j<3;j++){
  const sp=cyl(g,j===0?lime:leaf,0,1.03-j*.124,-.104-.30*j,.165,.54-j*.052,.019,7);
  sp.rotation.x=-.31-.2*j
 }
}
function coat(g,liz){
 if(liz){
  loft(g,magenta,[[-.12,.41,.335],[.49,.495,.421],[.91,.548,.441],[1.23,.293,.281]]);
  for(const k of sides){
   loft(g,white,[[-.398,.23,.341,.46*k,-.08],[.168,.161,.354,.395*k,0],
    [.921,.171,.398,.448*k,0],[1.096,.152,.27,.348*k,0],[1.177,.072,.158,.245*k,0]]);
   line(g,pearl,[[k*.312,1.137,.368],[k*.466,.934,.34],[k*.312,.797,.367],
    [k*.39,.691,.336],[k*.271,.294,.342]],.067);
   oval(g,white,k*.191,.62,.387,.044,.039,.031,6,-1)
  }
  oval(g,white,0,.62,.412,.044,.039,.031,6,-1);
  cyl(g,ink,0,.037,0,.498,.147,.474,12).scale.z=.81
 }else{
  loft(g,ink,[[-.191,.152],[-.071,.417,.315],[.221,.322,.286],[.526,.361,.304],
   [.917,.515,.351],[1.055,.403,.246],[1.217,.152]]);
  for(const k of sides){
   line(g,gold,[[0,.526,.273],[k*.239,.734,.244],[k*.392,.804,.224],[k*.475,1.005,.007]],.111);
   line(g,gold,[[k*.118,.019,.318],[k*.316,.026,.163]],.063);
   for(let j=0;j<4;j++)oval(g,white,j*.127*k,1.029+.032*j,.341-j*j*.014,.131,.124,.126,8)
  }
  oval(g,gold,0,.014,.328,.149,.111,.051,8)
 }
}
function gem(parent){
 const jewel=piece(parent,0,0,0,g=>{
  for(let i=0;i<8;i++){
   const a=TAU*i/8,b=a+TAU/8;
   const p=(u,h,r)=>[sin(u)*r,h,cos(u)*r];
   faces(g,i%2?0x48faff:0x0699e0,[[0,-.393,0],p(a,0,.393),p(b,0,.393)], [0,1,2],-1);
   faces(g,i%2?0xd3ffff:0x14caff,[p(a,0,.393),p(b,0,.393),p(a,.184,.25),p(b,.184,.25)],[0,1,2,2,1,3],-1);
  }
  cyl(g,white,0,.177,0,.258,.016,.246,8,-1)
 });
 const flash=piece(parent,0,0,0,g=>{
  for(let j=0;j<4;j++){
   const a=PI*.5*j;
   faces(g,white,[[0,.097,0],[.25*cos(a),.25*sin(a),0],[0,-.097,0],[.093,0,0],[-.093,0,0]],
    j%2?[3,1,4]:[0,1,2],-1)
  }
 });
 return t=>{
  jewel.position.y=.554+.11*cos(t*4.7);jewel.rotation.y=t*3.76;
  flash.position.set(.128,jewel.position.y+.198,.229);
  flash.scale.setScalar(.78+.402*sin(t*7));flash.rotation.z=t*3
 }
}
function potion(p){
 piece(p,0,.12,0,g=>{
  loft(g,0xff2bb9,[[-.372,.091],[-.28,.312],[.032,.39],[.2,.353],[.367,.122]],12,-1);
  cyl(g,aqua,0,.439,0,.143,.247,.143,10,-1);
  cyl(g,white,0,.576,0,.19,.08,.19,12);
  cyl(g,0xba7438,0,.656,0,.114,.125,.134,9);
  oval(g,white,-.16,.138,.312,.069,.123,.03,7,-1);
  for(let i=0;i<4;i++)oval(g,0xffcded,-.2+.114*i,.065*sin(i*4.4),.345,.034,.034,.039,6,-1);
 });
 const smoke=Array.from({length:4},(_,j)=>piece(p,0,0,0,g=>oval(g,j%2?magenta:aqua,0,0,0,.121,.121,.121,8,-1)));
 return t=>smoke.forEach((b,j)=>{
  const u=(j/4+t*1.22)%1;
  b.position.set(.14*sin(t*7+j),.879+.913*u,-.15*cos(j+t));b.scale.setScalar(1.2-u)
 })
}

export function blackCat(parent){return performer(parent,false)}
export function lizard(parent){return performer(parent,true)}

// Each step transfers weight onto the supporting foot. Arms lead the
// movement and the prop follows the palm through the entire throw.
function limbs(hips,body,k,liz){
 const thigh=piece(hips,k*.224,0,0,g=>{
  loft(g,liz?0x473865:ink,[[-.89,.1],[-.79,.189],[-.503,.201],[-.246,.234],[0,.219],[.103,.074]],10)
 });
 const boot=piece(thigh,0,-.78,0,g=>{
  const c=liz?jade:midnight;
  loft(g,c,[[-.787,.126],[-.617,.178],[-.286,.218],[-.08,.197],[.051,.17],[.138,.045]],10);
  if(!liz){
   cyl(g,white,0,-.255,0,.244,.149,.28,10);
   cyl(g,gold,0,-.378,0,.208,.087,.224,10)
  }
  oval(g,c,0,-.715,.117,.232,.187,.392,9);
  if(liz){
   for(let i=-1;i<=1;i++)oval(g,lime,i*.144,-.749,.406,.089,.079,.172,7)
  }else oval(g,gold,0,-.831,.117,.213,.073,.356,8)
 });
 const shoulder=piece(body,k*.449,.873,0,g=>{
  loft(g,liz?white:ink,[[-.729,.062],[-.649,.152],[-.497,.161],[-.039,.207],[.071,.183],[.166,.049]],10);
  if(!liz)cyl(g,gold,0,-.186,0,.192,.135,.207,10)
 });
 const arm=piece(shoulder,0,-.633,0,g=>{
  loft(g,liz?pearl:midnight,[[-.601,.121],[-.361,.166],[-.14,.177],[.03,.16],[.097,.068]],10);
  if(!liz){
   cyl(g,gold,0,-.314,0,.185,.09,.184,10);
   cyl(g,white,0,-.477,0,.184,.185,.229,10)
  }
 });
 const hand=piece(arm,0,-.631,0,g=>{
  const colour=liz?jade:ink;
  oval(g,colour,0,0,0,.228,.204,.186,8);
  for(let j=-1;j<=1;j++)oval(g,colour,j*.127,.104,.132,.078,.183,.098,7).rotation.z=-j*.27;
  oval(g,colour,-k*.208,.057,.032,.105,.138,.089,7)
 });
 const act=k>0?(liz?potion(hand):gem(hand)):null;
 return (t,bob,fold,grab)=>{
  const swing=k*sin(bob),lift=max(0,cos(bob)*k);
  thigh.rotation.set(-.224-swing*.607-fold*(1.12+.43*k),0,k*(.189+.23*fold));
  boot.rotation.x=.491+lift*.861+fold*1.02;
  const wave=.52+.48*sin(t*4.7);
  if(act){
   // Keep the stolen diamond and potion on the outside of the gesture,
   // visible past the cheek even when the actor leans into the turn.
   shoulder.rotation.set(-.29+.12*swing,-.162,1.034+.511*wave+.173*grab);
   arm.rotation.set(-.713+.18*swing,0,1.019+.077*wave)
  }else{
   shoulder.rotation.set(-.23+.251*swing,-.158,-.616-.25*swing-.59*grab);
   arm.rotation.set(-.61+.14*swing-.412*grab,0,-.353-.361*wave)
  }
  if(act){
   hand.quaternion.copy(body.quaternion).multiply(shoulder.quaternion).multiply(arm.quaternion).invert();
   hand.rotateZ(.14*sin(t*5));act(t)
  }else hand.rotation.x=-.21+.65*grab
 }
}
// Separate tail bones make a travelling wave, narrowing to the tip.
function tail(hips){
 const links=[];
 let prev=hips;
 for(let i=0;i<8;i++){
  const r=.288-i*.034;
  const bone=piece(prev,0,i?0:.142,i?-.318:-.21,g=>{
   cyl(g,i%2?0x13ad50:jade,0,0,-.171,r,.366,r-.034,8).rotation.x=-PI/2;
   oval(g,jade,0,0,0,r,r,r,7);
   if(i<6)cyl(g,lime,0,r-.02,-.191,.067,.264-i*.024,.006,5).rotation.x=-.5
  });
  links.push(bone);prev=bone
 }
 return t=>links.forEach((b,i)=>{
  const a=t*4.2-.57*i;
  b.rotation.set((i===0?-.451:.216)+.1*cos(a),(i===0?.864:.066)+.12*sin(a),0,'YXZ')
 })
}
function performer(parent,liz){
 const hips=group(parent),body=group(hips);
 piece(body,0,0,0,g=>coat(g,liz));
 const head=piece(body,0,liz?1.983:2.031,0,liz?lizHead:catHead);
 const blink=eyes(head,liz);
 const left=limbs(hips,body,-1,liz),right=limbs(hips,body,1,liz),wag=liz?tail(hips):null;
 hips.name=liz?'Lizard':'Black Cat';
 return (t,d,hit)=>{
  const approach=ease((d-32)/57),flip=liz?ease((d-32)/43):ease((d-14)/34);
  const stage=sin(flip*PI),run=t*(liz?9:8);
  const jump=liz?0:sin(PI*clamp((14-d)/12));
  const fold=stage*.94+jump*.462;
  const grab=jump+.39*stage,shove=hit?1:0;
  hips.position.set((liz?1:-1)*approach*4-(liz?0:.249*stage),
   1.791-.024*cos(2*run)+stage*(liz?1.72:3.19)+approach*3.5+jump*.425,-approach*4);
  hips.rotation.set((liz?-.184*stage:TAU*flip)+.325*shove,
   .125*sin(run)*(1-stage)+approach*(liz?-1:1),.093*cos(run)+stage*.164,'ZXY');
  body.rotation.set(.116+.245*fold,-.202*sin(run),-.098*sin(run*.5));
  head.rotation.set(-.083-.07*cos(run)-.26*fold,.182*sin(run)-.104*cos(t*3.37),.112*sin(t*3.9));
  blink(t);left(t,run,fold,grab);right(t,run,fold,grab);wag?.(t);
 }
}
