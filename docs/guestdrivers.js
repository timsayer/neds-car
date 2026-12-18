// Each rigid part is baked once per detail level. Every kart gets independent
// eye and hair pivots, even when several drivers wear the same outfit.
import {PI,TAU,group,ball,rod,ring,cyl,batch} from './render.js';
import {relayMask} from './spidey.js';
const {sin,cos,pow}=Math;
const sides=[-1,1],ink=0x18142a,snow=0xfffafa,red=0xfb1239,gold=0xffb92a,sky=0x32dbff;
const palettes=[
 // complexion, blush, hair base, highlights, iris
 [0xffc098,0xff8976,0x21182f,0x493668,0x754534], // Aiko
 [0x91472e,0xc66848,0x221624,0x402435,0x9f4d20], // Kofi
 [0xffcdb3,0xff8a7a,0xe77918,0xffc442,0x3270c2], // Freya
 [0xb86437,0xe7795b,0x21131e,0x52212b,0x8c4b22], // Ravi
 [0xdf874f,0xff765e,0xa92713,0xf35617,0x018775], // Sofia
 [0xde9468,0xf97f69,0x281828,0x482431,0x875021], // Sami
 [0x693326,0xb44d43,0x1f1627,0x482c50,0xad5924], // Nia
 [0xf2a57b,0xff7b67,0x969ac6,0xf6f2ff,0x248998], // Luca
 [0xffb088,0xff7963,0xf9ecdf,0xfffdf6,0x39719e]  // Santa
];
const kits=new Map();
function build(id,light){
 const [skin,blush,hair,shine,iris]=palettes[id-20],santa=id===28;
 const face=group(),eyes=group(),flex=[];
 const big=light?12:24,med=light?8:15,small=light?6:10;
 const orb=(c,x,y,z,w,h=w,d=w,a=0,n=med,parent=face)=>{
  const s=ball(parent,c,x,y,z,w,h,d,.052,n);s.rotation.z=a;return s
 };
 const pin=(parent,c,x,y,z,r)=>orb(c,x,y,z,r,r,r,0,small,parent);
 const strand=(x,y,z,bend)=>{
  const q=group(null,x,y,z);flex.push({q,bend});return q
 };
 function flower(parent,x,y,z,r,c){
  const blossom=group(parent,x,y,z);blossom.rotation.y=x>0?-.76:.76;
  for(let j=0;j<5;j++){
   const a=j*TAU/5;
   orb(c,r*.57*sin(a),r*.57*cos(a),0,r*.344,r*.51,r*.274,-a,small,blossom)
  }
  pin(blossom,gold,0,0,-.022,r*.375)
 }
 function glasses(c,r,t){
  for(const s of sides){
   const frame=group(face,s*.2,.043,-.64);frame.rotation.y=-s*.25;
   ring(frame,c,0,0,0,r,t,.21,light?13:22);
   rod(frame,c,[s*r,0,0],[s*.432,0,.24],t*.83);
   rod(frame,c,[s*.432,0,.24],[s*.504,0,.49],t*.83);
   pin(frame,snow,-s*r*.64,r*.76,-t*.56,t*.87)
  }
  rod(face,c,[-.2+r,.053,-.64],[.2-r,.053,-.64],t*.89)
 }
 function headset(c,accent){
  for(const s of sides){
   const q=group(face,s*.544,.011,.046);q.rotation.z=s*PI/2;
   cyl(q,ink,0,0,0,.195,.162,.195,med);
   cyl(q,c,0,-.071,0,.175,.074,.16,med,.215);
   ring(q,accent,0,-.111,0,.116,.012,.22,14).rotation.x=PI/2;
   orb(ink,0,-.11,0,.068,.02,.068,0,small,q)
  }
 }
 orb(skin,0,-.023,-.066,.533,.507,.52,0,big);
 for(const s of sides){
  orb(skin,.505*s,-.048,-.041,.089,.115,.1);
  orb(blush,.529*s,-.045,-.089,.052,.077,.056,0,small);
  const eye=group(eyes,s*.202,0,-.542);
  eye.rotation.y=-s*.354;
  orb(0x421f2b,0,.01,0,.112,.137,.056,0,med,eye);
  orb(snow,0,0,-.005,.11,.124,.058,0,med,eye);
  orb(ink,-s*.008,.004,-.036,.087,.116,.049,0,med,eye);
  orb(iris,-s*.008,-.015,-.059,.075,.091,.033,0,med,eye);
  orb(ink,-s*.009,.016,-.072,.064,.079,.03,0,med,eye);
  ball(eye,snow,-.036,.061,-.098,.028,.03,.011,-1,small);
  ball(eye,snow,.03,-.031,-.098,.012,.013,.007,-1,6);
  if(id===20||id===22||id===24||id===26)orb(ink,s*.097,.07,-.029,.057,.013,.015,s*.484,small,eye);
  orb(santa?shine:hair,s*.202,santa?.208:.211,santa?-.566:-.504,.113,santa?.039:.024,.034,s*(id%2?.19:.092)).rotation.y=-s*.376;
  orb(blush,s*.315,-.099,-.475,.073,.035,.024).rotation.y=-s*.56;
  if(id===22||id===25)for(let i=0;i<3;i++)pin(face,0xa44929,s*(.275+i*.033),-.088+.016*(i%2),-.512+i*.022,.011)
 }
 orb(blush,0,-.085,-.578,santa?.126:.056,santa?.094:.045,santa?.106:.043);
 if(!santa)orb(skin,0,-.07,-.584,.039,.033,.034);
 if(!santa){
  // A crescent smile with dimples following the curved jaw.

  const smile=j=>[j*.035,-.221+.0032*j*j,-.547+.00061*j*j];
  for(let j=-4;j<=4;j++){
   const p=smile(j);
   pin(face,0x521426,...p,Math.abs(j)===4?.02:.014);
   if(j!==4)rod(face,0x521426,p,smile(j+1),.014,.03,6)
  }
  if(id%3!==0){
   orb(0x6e1728,0,-.218,-.543,.109,.052,.017);
   orb(0xff5b72,0,-.244,-.554,.065,.022,.014,0,small);
   orb(snow,0,-.198,-.556,.092,.016,.014,0,small)
  }
 }
 // Aiko's lacquered bob, cherry-blossom clips and tied double buns.
 if(id===20){
  orb(hair,0,.097,.113,.599,.555,.576,0,big);
  for(const s of sides){
   orb(hair,s*.477,.04,-.09,.128,.399,.298,s*.21);
   orb(shine,s*.522,.023,-.147,.063,.297,.191,s*.21);
   const bun=strand(s*.411,.464,.209,.076*s);
   orb(0xff3979,0,.036,0,.242,.092,.228,-s*.45,med,bun);
   orb(hair,s*.069,.153,.027,.227,.216,.226,0,med,bun);
   for(let j=0;j<3;j++)orb(shine,s*(.036+j*.057),.258-j*.022,-.074,.039,.059,.072,-s*.51,small,bun);
   flower(face,s*.452,.357,-.261,.142,0xff659b)
  }
  for(let j=-3;j<=3;j++){
   const x=j*.108;
   orb(hair,x,.422-.023*Math.abs(j),-.437+.013*j*j,.11,.201,.144,.145).rotation.y=-x*.99
  }
 }
 // Kofi's graduated curls, golden circular frames and green ear defenders.
 if(id===21){
  orb(hair,0,.172,.09,.544,.41,.522,0,big);
  for(let row=0;row<3;row++)for(let j=0;j<14;j++){
   const a=(j+row*.56)*TAU/14,r=[.445,.424,.266][row];
   orb((row+j)%4?hair:shine,r*sin(a),.322+row*.147-.073*cos(a)+.016*cos(4*a),.052+r*cos(a),.14,.142,.146,a,small)
  }
  orb(hair,0,.597,0,.282,.162,.254);
  headset(0x00bd84,gold);glasses(gold,.154,.017)
 }
 // Freya's centre part and two plaits with blue ribbon knots.
 if(id===22){
  orb(hair,0,.099,.081,.565,.517,.574,0,big);
  for(let s of sides){
   for(let j=0;j<4;j++){
    orb(j%2?hair:shine,s*(.227+.064*j),.455-.066*j,-.345+.056*j,.287,.126,.178,-s*(.63+j*.11));
    orb(shine,s*(.144+.088*j),.33-.046*j,.41-.03*j,.152,.274,.207,s*.48)
   }
   const braid=strand(s*.46,.155,.234,s*.13);
   for(let j=0;j<6;j++)orb(j%2?shine:hair,s*(.036+.03*(j%2)),-j*.086,j*.047,.116-j*.005,.127,.113,s*(j%2?.67:-.67),small,braid);
   const knot=group(braid,s*.059,-.392,.241);knot.rotation.y=-s*.67;
   orb(shine,0,-.103,.039,.079,.103,.072,0,small,knot);
   for(const k of sides)orb(0x278eff,k*.067,0,0,.091,.056,.088,k*.43,small,knot);
   pin(knot,sky,0,0,-.06,.051)
  }
 }
 // Ravi's upswept hair and two-tone aviator goggles worn on the forehead.
 if(id===23){
  orb(hair,0,.155,.097,.561,.471,.545,0,big);
  for(let j=-2;j<=2;j++)orb(j===1?shine:hair,j*.125,.568+.033*j,-.133,.159,.131,.378,.46).rotation.x=-.39;
  for(const s of sides)orb(hair,s*.471,.166,-.059,.085,.234,.219);
  const band=group(face,0,.309,.093);band.rotation.x=.105;
  cyl(band,0xff6508,0,0,0,.573,.112,.566,28);
  cyl(band,gold,0,0,0,.578,.029,.572,28);
  for(const s of sides){
   const lens=group(face,.195*s,.371,-.432);lens.rotation.set(-.38,-s*.364,0);
   for(const [c,r,z] of [[ink,.202,0],[0xff9914,.178,-.04],[0x08519e,.154,-.063],[0x0de0f7,.14,-.078]]){
    orb(c,0,0,z,r,r*.8,.083,0,med,lens)
   }
   orb(snow,-.047,.044,-.152,.055,.018,.012,-.5,small,lens)
  }
 }
 // Sofia's springy auburn curls and a pair of daisies.
 if(id===24){
  orb(hair,0,.077,.112,.55,.57,.527,0,big);
  for(const s of sides){
   for(let j=0;j<4;j++)orb(j%2?hair:shine,s*(.087+.109*j),.482-.037*j,-.314+.014*j*j,.192,.16,.223,s*.31);
   const curls=strand(s*.449,.201,.241,s*.143);
   for(let j=0;j<15;j++){
    const a=j*2.39;
    orb(j%3?hair:shine,s*.166*sin(a),.235-.051*j,.144+.259*cos(a),.181,.183,.181,a,small,curls)
   }
   orb(hair,s*.298,.13,.485,.321,.44,.255);
   ring(face,gold,s*.526,-.18,-.122,.061,.017,.2,11)
  }
  flower(face,-.5,.212,-.265,.157,snow);
  flower(face,-.565,.037,-.169,.102,0xffdfa9)
 }
 // Sami's backwards cap, curved peak, adjustable strap and comms mic.
 if(id===25){
  orb(hair,0,.173,.084,.554,.428,.517,0,big);
  const cap=group(face,0,.279,-.006);cap.rotation.set(-.067,.289,.041);
  orb(red,0,.087,0,.567,.354,.593,0,big,cap);
  cyl(cap,0xaf1731,0,.028,0,.6,.087,.598,32);
  orb(0xb5002a,0,.02,.463,.439,.052,.39,0,med,cap);
  orb(red,0,.045,.463,.444,.047,.39,0,med,cap);
  pin(cap,snow,0,.411,0,.058);
  orb(hair,0,.093,-.561,.186,.107,.046,0,med,cap);
  orb(red,0,.045,-.589,.218,.039,.033,0,small,cap);
  for(let i=-2;i<=2;i++)pin(cap,snow,.049*i,.046,-.623,.012);
  for(const s of sides)orb(snow,s*.159,.18,.527,.044,.103,.055,-s*.285,small,cap);
  headset(0x006b72,sky);
  rod(face,ink,[-.59,-.012,-.074],[-.544,-.224,-.279],.019);
  rod(face,ink,[-.544,-.224,-.279],[-.289,-.209,-.515],.019);
  orb(ink,-.277,-.209,-.516,.065,.037,.043)
 }
 // Nia's braided crown. Beaded ends hang separately behind the kart.
 if(id===26){
  orb(hair,0,.143,.088,.557,.472,.554,0,big);
  for(let j=0;j<18;j++){
   const a=j*TAU/18;
   const strand=group(face);strand.rotation.y=a;
   orb(j%3?hair:shine,0,.374,.349,.078,.344,.115,0,med,strand).rotation.x=-.82
  }
  const pony=strand(0,.512,.241,.148);
  orb(0xba44ef,0,.02,0,.286,.135,.244,0,med,pony);
  orb(gold,0,.019,0,.298,.043,.253,0,med,pony);
  for(let j=-3;j<=3;j++){
   const a=j*.477;
   let last;
   for(let i=0;i<7;i++){
    const r=i/6,d=.155+.461*sin(r*1.75),p=[sin(a)*d,.106+.167*sin(r*PI)-.324*r*r,cos(a)*d];
    orb(i%2?hair:shine,...p,.08,.107,.098,-a,small,pony);
    if(last)rod(pony,hair,last,p,.068,.03,7);
    last=p
   }
   for(let i=0;i<2;i++)pin(pony,i?gold:0xf783ef,last[0],-.302-i*.086,last[2],.067)
  }
  for(const s of sides)pin(face,gold,s*.552,-.13,-.105,.045)
 }
 // Luca's silver wave, plum frames and radio headset.
 if(id===27){
  orb(hair,0,.137,.082,.564,.473,.508,0,big);
  for(let i=-2;i<=2;i++){
   const x=i*.132;
   orb(i%2?hair:shine,x,.448+i*.023,-.309,.165,.283,.201,-.93);
   orb(shine,x,.129+.012*i,.519-.021*i*i,.111,.282,.16,-.26)
  }
  for(const s of sides)orb(shine,s*.465,.224,-.126,.089,.215,.204,-s*.08);
  headset(0x883dfa,snow);
  glasses(0x451678,.144,.021)
 }
 if(santa){
  const fur=0xfff8f1;
  orb(hair,0,.078,.139,.571,.477,.528,0,big);
  for(let i=-2;i<=2;i++)orb(fur,i*.181,-.093,.453-.046*i*i,.153,.279,.168,.098*i);
  orb(fur,0,-.289,-.261,.498,.282,.342);
  for(const s of sides){
   orb(fur,s*.469,-.018,.016,.139,.239,.268);
   orb(fur,s*.151,-.215,-.589,.214,.093,.084,-s*.27);
   orb(0xff7862,s*.318,-.108,-.438,.137,.08,.069)
  }
  for(let i=-2;i<=2;i++)orb(fur,i*.151,-.421+i*i*.041,-.358,.162,.198,.196);
  orb(0x9e1028,0,-.308,-.606,.126,.073,.029);
  orb(0xff7269,0,-.341,-.627,.068,.029,.017);
  glasses(gold,.143,.014);
  const cap=group(face,0,.492,.011);cap.rotation.z=.119;cap.position.y=.538;
  cyl(cap,red,0,0,0,.566,.548,.162,light?13:25);
  for(let j=0;j<20;j++)orb(fur,.519*sin(j*TAU/20),-.206,.52*cos(j*TAU/20),.132,.117,.131,0,small,cap);
  const tail=strand(-.052,.742,.029,.168);
  orb(red,-.166,-.004,.033,.299,.14,.162,.32,med,tail);
  orb(red,-.393,-.138,.09,.126,.247,.11,.663,med,tail);
  pin(tail,fur,-.49,-.278,.139,.178)
 }
 return {solid:batch(face).data,blink:batch(eyes).data,flex:flex.map(({q,bend})=>({origin:q.position,bend,data:batch(q).data}))}
}

export function guestDriver(head,id,light){
 if(id===29){
  // The same sculpted mask as on the swinging hero in Jesse's Web City.
  const mask=relayMask(head,0);
  mask.rotation.y=PI;mask.position.set(0,.048,-.041);mask.scale.setScalar(.58);
  return (speed,turn,t,wind,still)=>{
   head.rotation.z+=still?0:sin(t*2.53)*.022+turn*.068;
   mask.rotation.x=still?0:.045*cos(t*2.77)-wind*.093
  }
 }
 const key=id+(light?10:0);
 if(!kits.has(key))kits.set(key,build(id,light));
 const {solid,blink,flex}=kits.get(key);
 const eyes=group(head,0,.041,0);
 head.data=solid;eyes.data=blink;
 const moving=flex.map(({origin,data,bend})=>{
  const root=group(head);root.position.copy(origin);root.data=data;return {root,bend}
 });
 return (speed,turn,t,wind,still)=>{
  head.rotation.z+=still?0:turn*.035+sin(t*2.7+id)*.018;
  eyes.scale.y=still?1:1-.947*pow(Math.max(0,cos(t*1.36+id+.84)),188);
  for(const {root,bend} of moving){
   const wave=sin(t*(3+wind*6)+bend*7);
   root.rotation.x=still?0:wind*-.24+(.035+.065*wind)*wave;
   root.rotation.z=still?0:turn*.124+.39*bend*wave
  }
 }
}
