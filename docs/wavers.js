// The pavement spectators share their geometry between the start and the
// neighbourhood. Every moving joint has a rigid local mesh, including the
// wrists, so the same wave works with either renderer.
import {group,faces,ball,ring,rod,shade,batch,TAU,PI} from './render.js';
const {sin,cos}=Math, sides=[-1,1];
const ink=0x201c24, white=0xfff9ea, gold=0xffcd64, trim=0x29364a;
function mix(a,b,t){
 let value=0;
 for(const shift of [0,8,16])value+=Math.round((1-t)*((a>>shift)&255)+t*((b>>shift)&255))<<shift;
 return value
}
const styles=[
 {skin:0xffc097,warm:0xe89168,lip:0xb76149,brow:0x955935,eye:0x5381a0,hair:0xbc7638,shade:0x914e27,shine:0xe6a354,
  coat:0x287bc3,seam:0x19568e,lapel:0x5096d2,shirt:0xfff1d9,jeans:0xc9a576,fold:0x967147},
 {skin:0xffbb91,warm:0xe88266,lip:0xcc485a,brow:0x522824,eye:0x78452c,hair:0x462320,shade:0x2c191b,shine:0x713828,
  coat:0x272d3b,seam:0x191a25,lapel:0x444c60,shirt:0xff5961,jeans:0x487ca9,fold:0x34577d}
];
// Elliptical cross sections [height, half width, half depth, x, z, colour].
// Their varying centres shape the jaw, the swept hair and folds of clothing.
function loft(p,c,rows,n=10,gloss=.012,tone){
 const v=[],ix=[],paint=[];
 for(let j=0;j<rows.length;j++){
  const [y,w,d=w,x=0,z=0,tint=c]=rows[j];
  for(let i=0;i<n;i++){
   const a=i*TAU/n;
   v.push([x+sin(a)*w,y,z+cos(a)*d]);paint.push(tone?tone(tint,j,a):tint);
   if(j){
    const k=(j-1)*n+i,l=(j-1)*n+(i+1)%n;
    ix.push(k,l,k+n,k+n,l,l+n)
   }
  }
 }
 const last=(rows.length-1)*n;
 // Separate cap vertices keep the normals along the sides smooth.
 for(const [k,up] of [[0,false],[last,true]]){
  const start=v.length;
  for(let i=0;i<n;i++){v.push(v[k+i]);paint.push(paint[k+i])}
  for(let i=1;i<n-1;i++)if(up)ix.push(start,start+i,start+i+1);else ix.push(start,start+i+1,start+i)
 }
 faces(p,paint,v,ix,gloss)
}
function oval(p,c,x,y,z,w,h,d,n=8,g=.01){
 return ball(p,c,x,y,z,w,h,d,g,n)
}
function line(p,c,points,r){
 for(let i=1;i<points.length;i++)rod(p,c,points[i-1],points[i],r,.008,6)
}
function hair(p,a,m){
 const {hair:h,shine:l,shade:b}=a;
 if(m){
  loft(p,b,[[-.29,.095,.016,-.02,-.081],[-.245,.178,.068,-.015,-.065],[-.15,.191,.097,.003,-.061],[-.04,.181,.126,0,-.052],[.066,.168,.121,0,-.056],[.144,.132,.099,0,-.039],[.181,.071,.053,0,-.025]],16);
  loft(p,h,[[.09,.159,.14,0,-.021],[.128,.153,.128,0,-.012],[.174,.118,.107,0,-.018],[.201,.082,.074,0,-.022],[.213,.029,.029,.004,-.017]],16);
  for(const s of sides){
   const dx=s===1?-.012:.007;
   loft(p,h,[[-.274+dx,.006,.01,.094*s,.126],[-.255,.028,.023,.132*s,.122],[-.201,.042,.045,.164*s,.103],
    [-.142,.045,.051,.167*s,.055],[-.076,.039,.067,.156*s,.039],[.01,.035,.078,.148*s,.046],
    [.078,.043,.072,.132*s,.066],[.13,.062,.057,.089*s-.005,.085],[.172,.058,.047,.054*s-.006,.068],
    [.202,.035,.032,.029*s-.007,.028],[.212,.016,.014,.019*s-.007,-.005]],10,.085);
   loft(p,l,[[-.247,.001,.001,.131*s,.149],[-.211,.007,.006,.164*s,.146],[-.171,.004,.006,.162*s,.127],[-.142,.001,.002,.155*s,.105]],6,.1);
   loft(p,l,[[.079,.001,.001,.119*s,.143],[.107,.004,.004,.102*s,.148],[.144,.006,.006,.065*s,.137],[.174,.002,.002,.036*s,.113]],6,.08);
   // A separate curl behind the ear frames each side of the jacket.
   loft(p,b,[[-.259,.01,.016,.199*s,-.04],[-.193,.04,.044,.17*s,-.048],[-.096,.033,.042,.155*s,-.061],[.047,.024,.037,.145*s,-.053]],8)
  }
 }else{
  loft(p,b,[[-.079,.09,.057,0,-.08],[-.031,.14,.091,0,-.064],[.054,.169,.133,0,-.04],[.112,.156,.123,0,-.04],[.149,.13,.087,0,-.037],[.192,.068,.054,0,-.019]],14);
  loft(p,h,[[.104,.145,.122,0,-.009],[.131,.148,.134,0,-.007],[.181,.121,.115,0,-.021],[.209,.074,.069,.01,-.017],[.217,.026,.034,.013,-.01]],14);
  for(const s of sides){
   loft(p,b,[[-.035,.009,.013,s*.152,.034],[.047,.023,.064,s*.144,.017],[.104,.04,.08,s*.12,.016],[.158,.028,.058,s*.101,.013]],8)
  }
  // Raised, sandy forelock brushed to one side.
  for(let i=0;i<6;i++){
   const x=(i-2.55)*.044,dy=.011*Math.abs(i-2),dx=.008*Math.sin(2*i);
   loft(p,[h,l,h,l,h,b][i],[[.103-dy,.014,.018,x,.103-dy,b],[.135-dy,.04,.04,x,.109-dy,h],
    [.175-dy,.047,.046,x+.001,.099-dy],[.202-dy+dx,.033,.036,x-.017,.09-dy],
    [.221-dy+dx,.021,.027,x-.035,.064-dy,l],[.228-dy+dx,.009,.012,x-.041,.052-dy,l]],8,.045)
  }
 }
}
function portrait(p,a,m){
 const {skin:c,warm:w}=a;
 if(m)p.scale.setScalar(1.04);
 loft(p,c,[[-.167,.041,.051,0,.032,m?w:0xc48360],[-.151,m?.073:.079,.082,0,.021,m?c:0xd08b63],
  [-.125,m?.101:.119,.112,0,.013,m?c:0xeb9e73],[-.085,m?.131:.141,.135,0,.007,m?c:0xfcb891],
  [-.04,.154,.148,0,.003],[.008,.158,.153],[.056,.159,.154],[.1,.15,.146],
  [.139,.129,.125],[.171,.104,.101],[.194,.054,.064]],24,.022,(base,j,t)=>{
  const cheek=cos(t),side=Math.abs(sin(t));
  const pink=Math.exp(-((cheek-.74)**2)/.042)*(j===4?.65:j===3||j===5?.18:0);
  const stubble=!m&&j<6?Math.min(.68,side**3*(6-j)*.26):0;
  return mix(mix(base,0xba7755,stubble),m?0xfc735d:0xef7d62,pink)
 });
 hair(p,a,m);
 for(const s of sides){
  if(!m){
   oval(p,c,s*.159,-.027,.002,.033,.044,.024);
   oval(p,w,s*.166,-.025,.021,.016,.028,.006)
  }else{
   oval(p,gold,s*.146,-.074,.103,.009,.009,.008,8,.2);
   ring(p,gold,s*.147,-.095,.109,.019,.0038,.26,10)
  }
  const x=s*.062,y=-.0005,z=.143;
  const eye=group(p,x,y,z);eye.rotation.y=s*.345;
  oval(eye,0xfff9ec,0,0,0,.037,.024,.012,12,.025);
  oval(eye,0x332628,-s*.007,.001,.011,.0185,.021,.006,10);
  oval(eye,a.eye,-s*.007,-.0005,.013,.016,.018,.006,10);
  oval(eye,0x1c1924,-s*.007,0,.018,.0108,.0135,.005);
  oval(eye,0xffffff,-s*.007-.005,.008,.023,.0046,.0045,.0017,7,-1);
  line(eye,a.brow,[[-.035*s,.004,.004],[-.022*s,.020,.009],[0,.024,.009],[.021*s,.021,.008],[.038*s,.007,.004]],m?.0038:.0029);
  if(m)rod(eye,ink,[s*.029,.015,.006],[s*.044,.021,.004],.0035,.008,5);
  line(eye,a.brow,[[-.033*s,.046,.006],[-.007*s,.055,.008],[.017*s,.055,.007],[.034*s,.043,.002]],m?.0056:.0077);
 }
 loft(p,c,[[-.065,.011,.006,0,.148,w],[-.056,.027,.02,0,.15,w],[-.042,.022,.028,0,.156],[-.021,.014,.017,0,.15],[.021,.011,.009,0,.146]],10);
 const lips=a.lip;
 // Curved smile formed from three nested ribbons around the muzzle.
 const cols=[lips,white,0x793e3b,lips];
 for(let i=0;i<4;i++){
  let pts=[],idx=[];
  for(let j=0;j<=10;j++){
   const u=(j-5)/5,e=1-u*u,x=.063*u;
   const y=-.085-.006*e+.003*u;
   const ofs=[.006*e,0,-.014*e,-.021*e,-.028*e];
   const z=.13+.016*e;
   for(let k=i;k<i+2;k++)pts.push([x,y+ofs[k],z+.002*sin(k*PI/4)+ofs[k]*.35]);
   const n=j*2;
   if(j)idx.push(n-2,n-1,n,n,n-1,n+1)
  }
  faces(p,cols[i],pts,idx,.012)
 }
}
function trousers(p,a,m){
 loft(p,a.jeans,[[.762,.136,.091],[.816,.183,.124],[.91,.177,.122],[.97,.164,.103]],12);
 for(const s of sides){
  // Offset one foot so the two spectators lean on different legs.
  const forward=m?s===-1:s===1;
  const x=(m?(forward?.116:.144):(forward?.148:.169))*s;
  const z=forward?(m?.071:.042):-.014;
  const foot=group(p,x,0,z);
  foot.rotation.y=s*(forward?.093:.278);
  // Trainers. Broad pale soles stay readable in the moving camera.
  loft(foot,white,[[.008,.079,.131,0,.044],[.023,.086,.142,0,.044],[.046,.084,.14,0,.044]],12);
  loft(foot,m?0xfff6e6:0x304d77,[[.046,.084,.14,0,.044],[.074,.081,.133,0,.044],[.102,.074,.086,0,.007],[.126,.066,.074,0,-.005]],12);
  for(let j=0;j<3;j++)rod(foot,m?0xf17473:white,[-.036,.085+j*.008,.132-j*.021],[.036,.085+j*.008,.132-j*.021],.006,.01,5);
  shade(p,x,.006,z+.031,.198,.26,.38,.428);
  const k=m?.86:1,dx=s*.093;
  loft(p,a.jeans,[[.105,.065*k,.072,x,z],[.157,.07*k,.079,x,z],
   [.186,.067*k,.073,x,z-.005],[.296,.076*k,.085,x*.893,z-.009],[.39,.079*k,.087,x*.82,z+.005],
   [.449,.076*k,.084,x*.795,z+.02,a.fold],[.49,.081*k,.085,x*.78,z+.02],
   [.54,.084*k,.086,x*.72,z+.019],[.702,.093*k,.103,dx,z*.35],
   [.809,.101,.111,dx-.016*s,.001],[.863,.093,.103,dx-.018*s,0]],10);
  loft(p,a.fold,[[.097,.071*k,.08,x,z],[.142,.073*k,.081,x,z]],10)
 }
}
function torso(p,a,m){
 const {coat:c,seam:d,lapel:l}=a;
 const rows=[[.804,.187,.141,0,0,d],[.841,.19,.144],[.862,.199,.148],[.903,.196,.144],
  [1.009,m?.17:.194,.135],[1.133,m?.184:.201,.142],[1.267,m?.19:.219,.157],[1.36,m?.201:.23,.15],
  [1.412,.198,.13],[1.445,.12,.101],[1.46,.078,.082]];
 loft(p,c,rows,16,.04);
 loft(p,a.skin,[[1.383,.093,.096,0,0,a.warm],[1.501,.078,.078],[1.575,.091,.084]],12);
 // The open jacket follows each successive contour of the torso. Each side
 // of the zip has its own edge and turns into a folded collar at the top.
 const half=[.05,.05,.049,.047,.052,.061,.07,.088,.086,.082];
 const v=[],ix=[];
 for(let j=0;j<half.length;j++){
  const [y,w,r]=rows[j],x=half[j],z=r*Math.sqrt(1-(x/w)**2);
  const edge=z+(j===9?.042:j===8?.016:.008);
  v.push([-x,y,edge],[0,y-(j===9?.026:0),r+(j===9?.044:.011)],[x,y,edge]);
  if(!j)continue;
  const k=j*3;
  ix.push(k-3,k-2,k,k,k-2,k+1,k-2,k-1,k+1,k+1,k-1,k+2)
 }
 faces(p,a.shirt,v,ix,.005);
 for(const s of sides){
  const seam=v.filter((_,i)=>i%3===(s===1?2:0));
  line(p,m?0xcbc5ad:l,seam,m?.0038:.006);
  faces(p,l,[[s*.103,1.423,.116],[s*.146,1.37,.13],[s*.111,1.332,.152],[s*.073,1.245,.167],[s*.069,1.391,.171]],[0,1,4,1,2,4,2,3,4],-1);
  if(!m){
   line(p,d,[[s*.102,1.21,.143],[s*.134,1.181,.124],[s*.166,1.21,.107]],.007);
   oval(p,white,s*.133,1.207,.131,.009,.009,.008)
  }else{
   oval(p,gold,s*.111,1.368,.151,.009,.009,.008);
   line(p,0x8995a4,[[s*.092,.937,.134],[s*.144,.99,.086]],.005)
  }
 }
 const collar=[v.at(-3),[0,1.419,.146],v.at(-1)];
 loft(p,a.skin,[[1.416,.024,.015,0,.131,a.warm],[1.44,.065,.024,0,.105,a.warm],[1.465,.074,.068,0,.025,a.warm],[1.472,.078,.076]],12);
 line(p,m?0xc44153:trim,collar,.008);
 if(!m){
  for(let i=0;i<2;i++)line(p,i?trim:0xf0563b,[[-.064,1.178+i*.024,.146],[0,1.178+i*.024,.159],[.064,1.178+i*.024,.146]],.011)
 }
}
function upper(p,a){
 loft(p,a.coat,[[-.074,.018],[-.051,.058],[-.016,.079],[.051,.083],[.155,.075],[.235,.064],
  [.263,.073,.072,0,0,a.lapel],[.283,.062],[.302,.068],[.322,.061],[.349,.045],[.364,.022]],10)
}
function lower(p,a){
 loft(p,a.coat,[[-.06,.032],[-.038,.059],[-.012,.07],[.022,.07],[.061,.071],[.162,.058],[.185,.062],[.198,.057],[.226,.052],[.243,.049]],10);
 loft(p,a.seam,[[.231,.053],[.255,.052],[.263,.047,.047,0,0,a.lapel]],10);
 loft(p,a.skin,[[.258,.041],[.286,.038,.027]],9)
}
function fingers(p,a,s,raised){
 // Thumb lies towards the body on the waving palm.
 const c=a.skin;
 loft(p,c,[[-.018,.034,.028],[.022,.049,.029],[.063,.053,.026],[.069,.05,.017],[.073,.045,.009]],10);
 for(let i=0;i<4;i++){
  const y=[.146,.159,.15,.129][i],x=(i-1.5)*.025*s,dx=raised?x*.48:x*.05;
  const end=raised?-.006:.031;
  loft(p,c,[[.058,.015,.016,x,0],[.091,.013,.013,x+dx*.25,0],[y-.009,.011,.011,x+dx,end],[y,.005,.006,x+dx,end]],6)
 }
 loft(p,c,[[.009,.016,.018,-.025*s,.004],[.036,.021,.02,-.044*s,.007],
  [.073,.014,.015,-.075*s,.012],[.083,.007,.008,-.079*s,.008]],7)
}
const cache=[];
function parts(m){
 const a=styles[+m],s=m?1:-1;
 const part=fn=>{const q=group(null);fn(q,a,m);return batch(q).data};
 return cache[+m]={
  legs:part(trousers),
  head:part(p=>{
   const bust=group(p,0,.151,.019);
   portrait(bust,a,m)
  }),
  jacket:part(p=>{
   const body=group(p,0,-.866);torso(body,a,m);
   // Relaxed arm. The wrist drapes forwards just over the pocket.
   const arm=group(body,(m?.19:.21)*-s,1.367,0);arm.rotation.z=PI-s*.203;
   upper(arm,a);
   const elbow=group(arm,0,.3);elbow.rotation.z=s*(m?.47:.38);elbow.rotation.x=m?.4:.337;
   lower(elbow,a);
   const palm=group(elbow,0,.284);
   palm.rotation.y=-s*1.15;
   palm.rotation.z=-s*.17;
   fingers(palm,a,s,false)
  }),
  upper:part(upper),lower:part(lower),hand:part(p=>fingers(p,a,s,true))
 }
}
function spectator(parent,m){
 const s=m?1:-1,p=group(parent,s,0,0),data=cache[+m]||parts(m);
 p.scale.setScalar(m?.88:1);p.rotation.y=-s*.072;
 function limb(base,key,x,y,z=0){
  const joint=group(base,x,y,z);joint.data=data[key];
  joint.moving=key!=='legs';joint.range=92;return joint
 }
 limb(p,'legs',0,0);
 const body=limb(p,'jacket',0,.866),head=limb(body,'head',0,.64,.012);
 const arm=limb(body,'upper',s*(m?.19:.21),.501),elbow=limb(arm,'lower',0,.297),wrist=limb(elbow,'hand',0,.282);
 return t=>{
  const beat=t*(m?6.52:7.44)+(m?.42:2.09),turn=sin(beat),sway=sin(.49*beat);
  body.rotation.z=s*(.03+.073*sway);
  body.rotation.y=.062*cos(beat*.32);
  head.rotation.z=s*(.073-.04*sway);
  head.rotation.y=.17*sin(beat*.37);
  head.rotation.x=.066*sin(.94*beat)-.061;
  arm.rotation.z=-s*(1.06+.115*sway-.085*turn);
  arm.rotation.x=.21;
  elbow.rotation.z=s*(1.02+.59*turn);
  elbow.rotation.x=.14;
  wrist.rotation.z=s*(.47*sin(beat-.65));
  wrist.rotation.y=s*.17*cos(beat)
 }
}
export function couple(parent){
 const left=spectator(parent,false),right=spectator(parent,true);
 const animate=t=>{left(t);right(t)};
 animate(0);return animate
}
