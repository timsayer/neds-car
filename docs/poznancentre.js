// Poznań • the old town and the old eastbound tram corridor.
// East-facing market loggia, north-facing Fara and west-facing cathedral.
// Local landmark coordinates in metres, with exaggerated small details for
// legibility in the chase camera. All models and animation are procedural.
import {group,box,rod,quad,faces,cyl,ball,PI,TAU,batch} from './render.js';
import {lettering} from './londonstreet.js';
const sides=[-1,1], {sin,cos}=Math;
const clay=0xbd5038,red=0x9e3d32,brick=0xa94d39,ochre=0xe3ad63,stone=0xd5b795,cream=0xfff3cd,
 ivory=0xfff8dd,ink=0x1b2637,iron=0x304058,blue=0x325879,green=0x438076,patina=0x398777,
 dark=0x224c4b,gold=0xf5bd3c,glass=0x354b65;
function face(p,x,y,z,yaw=0){
 const g=group(p,x,y,z);g.rotation.y=yaw;return g
}
function panel(p,c,x,y,z,w,h){
 const a=x-w/2,b=x+w/2;
 quad(p,c,[a,y,z],[b,y,z],[b,y+h,z],[a,y+h,z])
}
function triangle(p,c,x,y,z,w,h){
 faces(p,c,[[x-w*.5,y,z],[x+w*.5,y,z],[x,y+h,z]],[0,1,2])
}
function arch(p,c,x,y,z,w,h,gothic=false){
 const a=w*.5,rise=Math.min(gothic?a*1.73:a,h*.5),cy=y+h-rise;
 const v=[[x-a,y,z],[x+a,y,z],[x+a,cy,z]];
 for(let i=1;i<=8;i++){
  const s=cos(PI*i/8);
  v.push([x+s*a,cy+(gothic?1-Math.abs(s)**1.42:sin(PI*i/8))*rise,z])
 }
 const idx=[];for(let i=2;i<v.length;i++)idx.push(0,i-1,i);
 faces(p,c,v,idx)
}
function disk(p,c,x,y,z,r,n=12){
 const v=[],idx=[];
 for(let i=0;i<n;i++){
  v.push([x+r*cos(TAU*i/n),y+r*sin(TAU*i/n),z]);
  if(i>1)idx.push(0,i-1,i)
 }
 faces(p,c,v,idx)
}
function window(p,x,y,z,w,h,c=cream,lit=false){
 panel(p,c,x,y,z,w+.38,h+.4);
 panel(p,lit?0xffc762:glass,x,y+.2,z+.05,w,h);
 panel(p,c,x,y+.2,z+.09,.11,h);
 panel(p,c,x,y+.65*h,z+.11,w,.13);
 panel(p,c,x,y-.12,z,w+.84,.22)
}
function pitch(p,c,x,y,z,w,d,h,top=0){
 for(const k of sides){
  const bottom=s=>[x+s*w*.5,y,z+k*d*.5];
  const ridge=s=>[x+s*top*.5,y+h,z];
  quad(p,c,bottom(-k),bottom(k),ridge(k),ridge(-k)).gloss=.02;
  faces(p,c,[bottom(k),[x+k*w*.5,y,z-k*d*.5],ridge(k)],[0,1,2],.02)
 }
}
function cross(p,x,y,z,h){
 box(p,gold,x,y+h*.5,z,h*.11,h,h*.11);
 box(p,gold,x,y+h*.63,z,h*.6,h*.11,h*.11)
}
function crown(p,x,y,z,r,h){
 const g=group(p,x,y,z);g.scale.set(r,h,r);
 cyl(g,dark,0,.056,0,1,.112,.83,8);
 cyl(g,patina,0,.198,0,.82,.174,.36,8);
 cyl(g,ink,0,.35,0,.38,.15,.38,8);
 for(let i=0;i<6;i++)cyl(g,green,.414*cos(i*PI/3),.35,.414*sin(i*PI/3),.072,.19,.072,5);
 cyl(g,dark,0,.446,0,.62,.05,.62,8);
 cyl(g,green,0,.529,0,.6,.13,.22,8);
 cyl(g,patina,0,.71,0,.23,.24,.04,8);
 ball(g,gold,0,.838,0,.163,.03,.163,.1,6);
 cross(p,x,y+h*.85,z,Math.max(1.42,h*.17))
}
function flag(p,x,y,z,h){
 cyl(p,iron,x,y+h/2,z,.115,h,.095,6);
 for(let i=0;i<4;i++){
  const a=j=>[x+j*1.19,y+h-.08-j*.15,z+.32*sin(j*2)];
  for(let k=0;k<2;k++){
   const v=(j,n)=>{const t=a(j);t[1]-=n*1.33;return t};
   quad(p,k?0xe12139:ivory,v(i,k),v(i,k+1),v(i+1,k+1),v(i+1,k))
  }
 }
}
// Amidst the portrait frieze the two white goats step from the little
// green doors. Their foreheads meet in pairs before they back away.
function billy(p,k){
 const g=group(p,0,24.02,16.51);g.scale.setScalar(1.29);
 g.rotation.y=k===1?PI:0;
 const fur=k===1?0xfffae9:0xeee4cc;
 ball(g,fur,0,1.06,0,1.18,.63,.49,0,8);
 for(const i of sides)for(const j of sides){
  rod(g,fur,[i*.69,1.13,j*.27],[i*.8,.13,j*.36],.166,0,5);
  box(g,ink,i*.81,.07,j*.36,.37,.17,.29)
 }
 rod(g,fur,[-1,.97,0],[-1.5,1.73,0],.17,0,6);
 rod(g,fur,[.64,1.12,0],[1.05,1.9,0],.448,0,7);
 ball(g,fur,1.31,1.88,0,.64,.45,.38,.01,7);
 ball(g,ink,1.92,1.75,0,.153,.129,.189,0,6);
 cyl(g,cream,1.62,1.39,0,.042,.71,.22,6);
 for(const i of sides){
  ball(g,ink,1.5,2.012,.34*i,.1,.1,.075,0,5);
  rod(g,fur,[1.03,2.02,.122*i],[.804,2.26,.67*i],.101,0,5);
  rod(g,iron,[1.21,2.16,.19*i],[1.19,2.65,.27*i],.12,0,5);
  rod(g,iron,[1.19,2.65,.27*i],[.68,2.91,.29*i],.085,0,5)
 }
 rod(g,0xc92027,[.934,1.43,-.44],[.934,1.43,.44],.115,0,6);
 cyl(g,gold,1.21,1.125,0,.19,.29,.08,6);
 batch(g);g.range=146;g.moving=true;
 return g
}
function ratusz(city,p){
 // Three tiers of stone arcades, smaller paired arches on the top floor.
 const g=group(p);
 box(g,0xd6bc98,0,10.68,-1.79,26.8,22.8,24.36);
 box(g,cream,0,9.94,11.47,27.21,20.2,5.1);
 for(const [level,h,n] of [[0,6.96,5],[6.96,6.34,5],[13.3,5.38,10]]){
  const dx=26.34/n;
  box(g,stone,0,level+.17,12.67,27.85,.72,3.95);
  for(let i=0;i<n;i++){
   const x=dx*(i-(n-1)*.5),w=dx*.81;
   arch(g,0xb27e5b,x,level+.46,14.06,w+.41,h-.63);
   arch(g,ink,x,level+.52,14.11,w,h-.98);
   arch(g,0x694e46,x+.21,level+.49,14.14,w-.56,h-1.42);
   if(n===5){
    const tint=i%2?0x869675:0x9d3939;
    disk(g,tint,x-dx*.5,level+h-1.18,14.23,.56);
    disk(g,cream,x-dx*.5,level+h-1.18,14.25,.32)
   }
   if(level>0){
    panel(g,ivory,x,level+1.45,14.49,dx,.27);
    for(let a=-2;a<=2;a++)panel(g,stone,x+a*.164*dx,level+.47,14.43,.137,.99)
   }
  }
  for(let j=0;j<=n;j++){
   const x=(j-n*.5)*dx;
   box(g,ivory,x,level+h*.4,14.32,.15*dx,h*.72,.71);
   box(g,ochre,x,level+h*.69,14.38,.25*dx,.38,.8)
  }
 }
 for(const i of sides){
  const wall=face(g,13.42*i,0,-1,i*PI/2);
  for(const y of [1.54,8.02,14.13])for(let j=-2;j<=2;j++)window(wall,j*4.44,y,.02,2.14,3.51);
  for(const y of [6.75,13.08,18.63])box(wall,ivory,0,y,0,25.7,.56,.8);
  for(let j=-6;j<=6;j++)panel(wall,cream,j*1.8,19.42,.21,.52,2.42);
  const rear=face(g,0,0,-13.98,PI);
  for(const y of [1.54,8.02,14.13])window(rear,i*8,y,.12,2.6,3.51)
 }
 // Red painted attic, cornice and the three copper-topped turrets.
 box(g,cream,0,20.48,0,27.8,4.3,28.6);
 for(let i=-6;i<=6;i++){
  const x=i*2.1;
  panel(g,i%2?0xb76a3b:0xb95339,x,19.05,14.36,1.76,3.1);
  disk(g,0xecc698,x,21.27,14.4,.45,7);
  triangle(g,0x354e4a,x,19.31,14.42,1.44,1.78)
 }
 for(const y of [18.63,22.61])box(g,ivory,0,y,0,28.39,.63,29.31);
 for(let i=-9;i<=9;i++){
  const x=i*1.46;
  for(const k of sides){
   triangle(g,cream,x,22.64,k*14.13,1.49,1.75);
   triangle(g,red,x,22.72,k*14.18,.81,.94);
   box(g,ivory,k*13.29,23,x,.73,1.51,.58)
  }
 }
 for(const i of [-1,0,1]){
  const x=i*12.75,h=i?25.02:29.37,w=i?2.84:4.44;
  box(g,ivory,x,(h+19.1)*.5,13.13,w,h-19.1,w);
  panel(g,clay,x,19.24,13.17+w*.5,w*.76,h-19.6);
  box(g,cream,x,h,13.11,w+.61,.42,w+.51);
  crown(g,x,h+.12,13.02,i?2.04:2.81,i?9.43:11.39)
 }
 // Painted dial, twelve gold hour marks and the goat hatch.
 disk(g,ochre,0,21.52,15.54,2.97,24);disk(g,ink,0,21.52,15.59,2.53,24);
 for(let j=0;j<12;j++)disk(g,gold,2.09*sin(j*PI/6),21.52+2.09*cos(j*PI/6),15.69,.23,6);
 rod(g,gold,[0,21.52,15.86],[-.95,22.87,15.88],.182,.22,5);
 rod(g,cream,[0,21.52,15.86],[.49,23.47,15.88],.157,.22,5);
 disk(g,gold,0,21.52,16.14,.27,7);
 box(g,ivory,0,23.82,15.55,12.07,.33,2.54);
 arch(g,dark,0,24,15.57,3.69,4.32);
 for(const k of sides)panel(g,green,k*2.87,24.01,15.61,1.81,3.78);
 // White observation tower and narrow lantern rising from the back wall.
 box(g,0xbf7955,1,19.14,-9.2,8.67,39.28,8.66);
 for(const side of [0,1,2,3]){
  const end=face(g,1,0,-9.2,side*PI/2);
  panel(end,cream,0,23,4.41,7.8,15.72);
  for(const y of [25,32])for(const k of sides)arch(end,0x483836,k*1.44,y,4.47,1.73,4.33)
 }
 for(const y of [30.62,38.31])box(g,ivory,1,y,-9.2,9.51,.76,9.46);
 cyl(g,ivory,1,41.15,-9.2,4.03,5.82,4.03,8);
 for(let i=0;i<8;i++)arch(face(g,1,0,-9.2,(i+.5)*PI/4),dark,0,39.61,3.77,1.34,3.14);
 cyl(g,stone,1,44.17,-9.2,4.43,.58,4.43,8);
 cyl(g,green,1,45.2,-9.2,4.83,1.86,2.08,8);
 cyl(g,patina,1,51.56,-9.2,2.11,10.97,.13,8);
 ball(g,gold,1,57.59,-9.2,.88,.86,.88,.23,7);
 cyl(g,gold,1,58.96,-9.2,.093,2.8,.075,5);
 for(const k of sides)triangle(g,ivory,1+k*.85,59.06,-9.2,1.79,2.01);
 batch(g);g.range=480;
 const pair=sides.map(i=>billy(p,i));
 city.animate(p,t=>{
  const phase=1-Math.max(0,Math.sin(t*5.8))**3;
  pair.forEach((goat,i)=>{
   goat.position.x=sides[i]*(2.48+phase*1.41);
   goat.rotation.z=.21*phase;goat.position.y=24.03+.175*phase
  })
 })
}
// Market stalls under the painted Renaissance merchant houses. Stagger
// the eaves and link the low, tiled roofs across narrow individual bays.
const pigments=[0x54a487,0xe3b451,0xb44945,0xffdf91,0x669eb5,0xf28b62,0x91ac69,0xa55455,0xe89868,0x94c9b6,0x9f657f,0xedcd73,0xc85636,0xd47d6c,0x418f94];
function merchants(p){
 for(let i=0;i<15;i++){
  const x=(i-7)*4.05,tint=pigments[i],y=12.75+(i%4<2?3.32:0);
  box(p,tint,x,y/2-.32,0,4.055,y+.93,9.82);
  box(p,cream,x,y-.16,0,4.19,.48,10.02);
  pitch(p,i%3?clay:red,x,y,0,4.15,10.52,3.38,4.15);
  if(i%2){
   box(p,cream,x,y+1.23,2.85,1.93,1.84,2.02);
   panel(p,glass,x,y+.71,3.92,1.13,1.21);
   triangle(p,red,x,y+2.15,3.87,2.5,1.23)
  }
  for(let j=0;j<2+(i%4<2);j++){
   const yy=5.14+j*3.38;
   for(const k of sides)window(p,x+k*.83,yy,4.98,1.03,1.71,ivory,(i+j+k)%7===0);
   for(let a=-2;a<=2;a++){
    const b=x+a*.76,bottom=yy+2.45,r=.24;
    quad(p,(i+1)%3?cream:red,[b-r,bottom,5.012],[b,bottom+r,5.012],[b+r,bottom,5.012],[b,bottom-r,5.012])
   }
  }
  for(const k of sides)panel(p,i%3?cream:gold,x+k*1.91,4.27,5.07,.125,y-4.42);
  const rear=face(p,x,0,-4.95,PI);
  for(const k of sides)for(let j=0;j<3+(i%4<2);j++){
   const yy=1.35+j*3.55;
   panel(rear,cream,k*.86,yy,.01,1.34,2.36);
   panel(rear,glass,k*.86,yy+.16,.06,1.05,2.05)
  }
  panel(rear,stone,0,4.23,.04,4.04,.25);
  if(i%3===0)box(p,brick,x,y+3,-1.3,.94,3.02,1.18);
  arch(p,cream,x,-.25,5.01,3.88,4.66);
  arch(p,ink,x,-.21,5.07,3.39,4.27);
  cyl(p,stone,x-2.02,1.31,5.2,.279,3.45,.22,7);
  box(p,ivory,x-2.02,2.83,5.19,.79,.54,.84);
  if(i%4!==0){
   box(p,0x845144,x,.44,5.33,3.22,1.05,1.1);
   for(let a=-1;a<=1;a++){
    const b=x+a*.95;
    panel(p,cream,b,1.03,5.8,.77,.82);
    panel(p,pigments[(i+7+a)%15],b,1.14,5.87,.59,.6)
   }
  }
 }
 flag(p,-29.22,15.06,4.37,6.31);
 const side=face(p,-30.4,0,0,-PI/2);
 for(let i=-1;i<=1;i++)for(const y of [1.1,5.6,9.13,12.67])window(side,i*2.66,y,0,1.39,2.04);
 panel(side,cream,0,4.2,.05,9.82,.39);
 triangle(side,clay,0,16,.07,10.4,3.52);
 disk(side,ivory,0,17.07,.12,.73);disk(side,iron,0,17.07,.17,.49)
}
function houses(p,n,seed){
 for(let i=0;i<n;i++){
  const x=(i-(n-1)*.5)*10.03,c=pigments[(i*7+seed)%15],h=15.8+((i+seed)%3)*1.31;
  box(p,c,x,h*.5-.45,0,10.09,h+1.16,12);
  const hip=face(p,x,h,0,PI*.5);
  pitch(hip,i%2?clay:0xaf4430,0,0,0,12.14,10.07,6.48,12.14);
  box(p,cream,x,h,0,10.4,.49,12.35);
  box(p,cream,x,4.71,0,10.32,.32,12.47);
  triangle(p,c,x,h+.06,6.27,10.15,6.66);
  if(i%3===0){
   for(let j=0;j<4;j++){
    panel(p,c,x,h+j*1.64,6.29,9.89-2.17*j,1.74);
    panel(p,cream,x,h+1.5+j*1.64,6.36,10.24-2.17*j,.34)
   }
  }else{
   for(let k of sides)rod(p,cream,[x+5*k,h,6.39],[x,h+6.71,6.39],.22,0,5);
   if(i%3===1)for(let k of sides){
    disk(p,c,x+2.94*k,h+2,6.3,1.44);
    disk(p,cream,x+2.94*k,h+2,6.36,1.16);
    disk(p,c,x+2.94*k,h+2,6.4,.74)
   }
  }
  disk(p,ivory,x,h+5.9,6.45,.53);window(p,x,h+1.29,6.41,1.4,2.17);
  const windowH=(h-5)/3;
  for(let j=0;j<3;j++)for(let k=-1;k<=1;k++){
   const xx=x+k*3.06,y=5.47+windowH*j;
   window(p,xx,y,6.06,j===2?1.46:1.75,windowH-.99,cream,(i+seed+2*k+j)%12===0);
   if(j===0)triangle(p,cream,xx,y+windowH-.63,6.17,2.66,.61)
  }
  const rear=face(p,x,0,-6.06,PI);
  for(let j=0;j<4;j++)for(let k=-1;k<=1;k++){
   const y=1.48+j*3.62;
   panel(rear,cream,k*2.98,y,.02,1.94,2.73);
   panel(rear,glass,k*2.98,y+.2,.06,1.52,2.34)
  }
  triangle(rear,c,0,h,.11,10.06,6.62);
  disk(rear,cream,0,h+2.41,.17,1.08);disk(rear,ink,0,h+2.41,.26,.73);
  if(i===0||i===n-1){
   const side=i===0?-1:1,wall=face(p,x+side*5.07,0,0,side*PI/2);
   for(let j=0;j<4;j++)for(let k=-1;k<=1;k++)window(wall,3.64*k,1.07+j*3.78,.03,1.63,2.51);
   panel(wall,cream,0,4.29,.09,11.95,.4)
  }
  box(p,brick,x+1.61,h+4.23,-2.36,1.22,5.1,1.37);
  for(const k of sides){
   arch(p,cream,x+2.2*k,-.35,6.09,3.93,4.51);arch(p,glass,x+2.2*k,-.24,6.15,3.29,4.03);
   if((i+seed)%3===1){
    const xx=x+k*2.2;
    quad(p,red,[xx-2.16,3.76,6.33],[xx-2.16,3,8.38],[xx+2.16,3,8.38],[xx+2.16,3.76,6.33]);
    panel(p,cream,xx,2.77,8.39,4.32,.27)
   }
  }
 }
}
function fountain(p,bronze){
 const material=bronze?0x417161:0xd8b789;
 for(const [y,h,r,c] of [[0,.55,5.44,0xb09b80],[.42,.51,4.96,stone],[.85,.46,4.61,cream],[1.08,.13,4.13,0x40bdcc],[1.49,.94,1.74,stone],[2.31,.99,1.34,cream],[2.96,.41,1.63,stone]])
  cyl(p,c,0,y,0,r,h,r,10);
 cyl(p,material,0,4.33,0,.92,2.53,.51,8);
 ball(p,material,0,6.02,0,.51,.64,.49,.06,7);
 for(const k of sides){
  rod(p,material,[0,5.29,0],[1.33*k,5.46-k*.82,0],.25,0,6);
  for(let j=0;j<6;j++){
   const v=t=>[k*(1.14+t*2.43),2.76-1.6*t*t+.43*sin(t*PI),0];
   rod(p,0xa2ebed,v(j/6),v((j+1)/6),.106,.2,5)
  }
 }
 if(bronze){
  rod(p,material,[-1.33,3,0],[-1.33,7.21,0],.094,0,5);
  for(const k of sides)rod(p,material,[-1.33,6.64,0],[-1.33+.68*k,7.22,0],.087,0,5)
 }else{
  rod(p,material,[.42,4.7,.2],[1.09,6.39,.15],.37,0,6);
  ball(p,material,1.21,6.67,.29,.41,.52,.41,0,6)
 }
}
function fara(p){
 const rose=0xd76c65;
 box(p,rose,0,12.83,0,35.44,26.87,55);
 pitch(p,0xa63f34,0,26.29,0,38,56,9.8,0);
 for(const k of sides){
  const x=k*14.5,g=face(p,x,0,26);
  box(g,rose,0,14,0,7.1,29.43,7.24);
  for(const y of [1,13.7,27.93])box(g,ivory,0,y,0,7.73,.91,7.93);
  for(const j of sides)box(g,cream,j*2.76,14,3.63,.88,27.3,.78);
  for(const y of [4.04,16.75]){arch(g,ivory,0,y,3.84,3.08,8.57);arch(g,ink,0,y+.51,3.88,2.31,7.5)}
  crown(g,0,28.23,0,4.76,12.9);
  const wall=face(p,k*17.76,0,0,k*PI/2);
  for(let j=-2;j<=2;j++){
   const a=j*10.24;
   arch(wall,cream,a,9,.02,5.14,11.8);
   arch(wall,glass,a,9.34,.07,4.37,10.68);
   panel(wall,ivory,a,9.37,.15,.23,9.93)
  }
  for(const x of [5.8,9.78]){
   for(const y of [1,14.4]){
    cyl(p,ivory,x*k,y+5.94,28.52,.88,11.91,.71,8);
    for(const h of [0,11.78])box(p,cream,x*k,y+h,28.52,2.26,.91,2.06)
   }
  }
 }
 for(const y of [1,13.51,26.33])box(p,cream,0,y,27.87,24.5,1.02,2.69);
 for(const y of [3.45,16.55])for(const k of sides){
  const x=7.76*k;
  arch(p,ivory,x,y,27.64,2.28,6.73);
  arch(p,red,x,y+.47,27.69,1.91,6.02);
  cyl(p,cream,x,y+2.55,28,.73,4.14,.4,6);
  ball(p,ivory,x,y+5,28,.55,.63,.51,0,6)
 }
 arch(p,ivory,0,0,27.98,8.97,11.73);
 arch(p,0x713b32,0,0,28.12,7.75,10.63);
 for(const k of sides)cyl(p,ink,3.64*k,5.32,28.62,.6,10.79,.5,8);
 triangle(p,ivory,0,10.11,29.06,10.35,2.36);
 arch(p,ivory,0,15.52,27.77,8,9.56);
 arch(p,glass,0,16.08,27.84,6.61,8.47);
 panel(p,cream,0,16.1,27.94,.41,7.92);
 triangle(p,cream,0,26.38,27.73,25.09,10.23);
 triangle(p,rose,0,26.63,27.91,21.62,8.37);
 disk(p,ivory,0,30.17,28.04,2.04);
 disk(p,gold,0,30.17,28.11,1.61);
 cross(p,0,36.03,27.01,4.57)
}
// Sand-coloured blind lancets set in red brick, high pitched tile roofs,
// twin western copper spires and the three smaller towers around the choir.
function cathedral(p){
 const clay2=0x973d2d;
 box(p,brick,0,12,0,16.6,25.7,73.1);
 pitch(face(p,0,24.65,0,PI/2),clay,0,0,0,74.6,17.5,10.65,73.95);
 for(const k of sides){
  // Low side aisles, chapels and the exposed buttresses.
  box(p,clay2,k*12.91,6.11,-2,9.3,13.5,57.55);
  const wall=face(p,k*17.69,0,-2,k*PI/2);
  const upper=face(p,k*8.39,0,-2,k*PI/2);
  for(let j=-3;j<=3;j++){
   const a=j*8.2;
   arch(wall,stone,a,2,0,4.73,9.41,true);
   arch(wall,glass,a,2.38,.09,4.05,8.51,true);
   for(const side of sides)panel(wall,cream,a+side*.75,2.55,.14,.16,7.13);
   box(wall,brick,a+4.1,5.8,.31,1.26,12.46,2.15);
   box(wall,red,a+4.1,12,.3,1.44,.4,2.35).rotation.x=.29;
   arch(upper,stone,a,16,.04,3.62,7.04,true);
   arch(upper,glass,a,16.42,.13,3.03,6.12,true);
   panel(upper,cream,a,16.52,.24,.19,5.32)
  }
  box(wall,clay,0,14.24,-4.38,58.59,1,11.18).rotation.x=.31;
  box(upper,stone,0,24.07,0,61,.46,.54);
  // The slender bell towers sit either side of the main gable.
  const t=face(p,11.3*k,0,31.13);
  box(t,brick,0,19.2,0,9.91,40.12,10.54);
  for(const y of [2,19.2,29,38.58]){
   box(t,clay2,0,y,0,10.55,.91,11.16);
   box(t,stone,0,y+.57,0,10.65,.28,11.26)
  }
  for(let side=0;side<4;side++){
   const w=face(t,0,0,0,side*PI/2),z=side%2?5.01:5.33;
   for(const k of sides){
    arch(w,0xe8be8e,k*1.83,30.08,z,2.37,6.68,true);
    arch(w,ink,k*1.83,30.39,z+.06,1.74,6,true);
    arch(w,0x723323,k*1.83,20.43,z,1.84,7.04,true);
    arch(w,stone,k*1.83,20.71,z+.07,1.29,6.29,true);
    panel(w,clay2,k*4.17,.1,z,.76,38.21)
   }
   for(const y of [4.5,12.11])arch(w,ink,0,y,z,1.29,4.01,true)
  }
  box(t,dark,0,39.54,0,11.42,1.12,11.63);
  crown(t,0,40.04,0,6.61,22.01)
 }
 const d=face(p,0,0,36.61);
 for(const [w,h,col,z] of [[12.43,13.03,stone,.04],[11.07,12.23,clay2,.12],[9.53,10.64,ink,.18],[8.24,9.52,0x5e342b,.21]])arch(d,col,0,-.11,z,w,h,true);
 panel(d,0x251e1d,0,-.04,.29,.18,9.2);
 arch(d,stone,0,13.58,.11,8.83,10.43,true);
 arch(d,glass,0,14.12,.19,7.81,9.46,true);
 for(let i=-2;i<=2;i++)panel(d,cream,1.23*i,14.31,.28,.14,7.82-Math.abs(i)*.81);
 disk(d,stone,0,20.73,.38,1.4);disk(d,blue,0,20.73,.44,1.06);
 triangle(d,brick,0,22.4,.17,17.81,14.42);
 for(let i=-3;i<=3;i++){
  const x=i*2,h=12-Math.abs(i)*2.06;
  arch(d,cream,x,24.24,.24,1.47,h-1.33,true);
  box(d,red,x+1,24.08+(h-.6)*.5,.36,.44,h-.58,.82);
  cyl(d,clay,x+1,24.13+h,.34,.46,1.7,.039,4)
 }
 cross(d,0,36.32,0,2.67);
 // Apsidal chapels and polygonal east end.
 cyl(p,brick,0,10.48,-32.9,13.42,22.34,13.42,10);
 cyl(p,clay,0,27.12,-32.9,14.48,11.27,1,10);
 for(const k of [-1,0,1]){
  const a=k*1.19,x=13.76*sin(a),z=-32.27-13.76*cos(a);
  cyl(p,brick,x,14.98,z,3.91,31.59,3.91,8);
  cyl(p,stone,x,29.33,z,4.24,.54,4.24,8);
  crown(p,x,30.78,z,4.21,13.54)
 }
}
function royalCastle(p){
 box(p,0x927058,0,3.07,0,70.6,7.44,32.4);
 box(p,0xb05b40,0,6.95,0,71.02,1.76,32.78);
 for(let j=-8;j<=8;j++)box(p,brick,j*4,8.14,16,1.86,1.19,1.26);
 const hall=face(p,4,7,-1);
 box(hall,brick,0,7.62,0,46.89,15.34,18.61);
 for(const k of sides){
  const wall=face(hall,0,0,k*9.36,k===1?0:PI);
  for(let j=-4;j<=4;j++){
   const x=j*5;
   arch(wall,red,x,1.16,.05,2.97,5.04,true);
   arch(wall,ink,x,1.47,.11,2.4,4.24,true);
   window(wall,x,8.38,.12,1.99,3.67,stone)
  }
  box(wall,stone,0,14.96,0,47.45,.68,.91)
 }
 for(let j=-1;j<=1;j++){
  const x=15.67*j;
  pitch(face(hall,x,15,0,PI/2),clay,0,0,0,19.61,15.91,7.32,19.52);
  for(const k of sides){
   const end=face(hall,x,15.1,k*9.82,k===1?0:PI);
   for(let i=0;i<4;i++){
    panel(end,brick,0,i*1.94,.01,15.26-i*3.68,2.05);
    panel(end,stone,0,1.74+i*1.94,.1,15.49-i*3.68,.42)
   }
   for(let i=-2;i<=2;i++)arch(end,0x723722,2.42*i,.16,.19,1.11,5.93-2*Math.abs(i),true)
  }
 }
 const t=face(p,-26,7.35,3);
 box(t,0xab5039,0,15.92,0,11.5,32,11.5);
 for(let j=0;j<4;j++){
  const g=face(t,0,0,0,PI*j*.5);
  for(let k=-2;k<=2;k++){
   box(g,clay,k*2.61,28.54,5.96,1.05,2.03,1.36);
   arch(g,ink,k*2.58,30.21,6.92,1.77,2.65)
  }
  for(const y of [5,12,21])panel(g,0x372e2a,0,y,5.82,.99,2.72)
 }
 box(t,red,0,31.1,0,13.65,4.38,13.65);
 box(t,stone,0,33.26,0,14.07,.45,14.07);
 pitch(t,clay,0,33.44,0,14.72,14.72,10.31);
 flag(t,0,43.34,0,6.02)
}
// Tram and cyclist deck beside the race lanes, based on the new crossing
// visualisations. Keep all overhead traction wires well above the cameras.
function yellowTram(p){
 const mpk=0x007740,lemon=0xf6d027;
 for(const k of [-1,0,1]){
  const q=group(p,0,0,k*7.86);
  box(q,ink,0,.56,0,2.6,.74,7.56);
  box(q,mpk,0,1.92,0,2.92,2.67,7.55);
  box(q,lemon,0,1.43,0,3.016,.26,7.63);
  box(q,iron,0,3.32,0,2.81,.21,7.28);
  box(q,lemon,0,3.17,0,3.06,.17,7.71);
  for(const side of sides){
   const wall=face(q,1.48*side,0,0,side*PI/2);
   for(let j=-2;j<=2;j++){
    const door=j===1;
    panel(wall,ink,j*1.43,door?.68:1.51,.039,1.36,door?2.39:1.56);
    panel(wall,glass,j*1.43,1.7,.06,1.19,1.14);
    if(door)panel(wall,lemon,j*1.43,.7,.1,.16,2.37)
   }
   for(const j of sides)cyl(wall,ink,j*2.38,.38,.02,.3,.18,.3,8).rotation.x=PI/2
  }
 }
 for(const side of sides){
  box(p,iron,0,1.88,side*3.93,2.64,2.73,.58);
  const cab=face(p,0,0,side*11.66,side<0?PI:0);
  box(cab,ink,0,2.25,.03,2.96,1.94,.3).rotation.x=-.15;
  box(cab,glass,0,2.04,.21,2.64,1.12,.15).rotation.x=-.15;
  for(const k of sides)box(cab,ivory,k*.96,1.18,.1,.56,.18,.36);
  lettering(cab,'8',0,2.94,.11,.64,.41,ink,gold)
 }
 for(const k of sides){
  rod(p,iron,[k*.5,3.27,0],[k*.5,4.62,-1.46],.071);
  rod(p,iron,[k*.5,4.62,-1.46],[k*.5,6.83,-.11],.079)
 }
 box(p,iron,0,6.87,-.12,1.92,.099,.19)
}
function tramBridge(city,p,span,style){
 const chrobry=style===0,jadwiga=style===2;
 const deck=group(p),col=[0x26777d,0x538682,0x6885a1][style];
 const n=Math.ceil(span/11),unit=span/n;
 for(const side of sides){
  const outer=chrobry&&side<0?15.42:10.31;
  if(chrobry&&side<0){
   box(deck,0x888b81,-12.8,-.48,0,5.51,1.41,span+10);
   for(const k of sides)box(deck,iron,-12.55+.81*k,.28,0,.165,.12,span+17)
  }
  box(deck,0xbcbabc,side*outer,-.71,0,.53,2.14,span);
  box(deck,col,side*outer,-1.37,0,.46,.82,span);
  for(const y of [.48,1.36])box(deck,col,side*outer,y,0,.23,.2,span);
  box(deck,ivory,side*outer,1.49,0,.164,.071,span);
  for(let j=0;j<=7*n;j++){
   const z=span*(j/(7*n)-.5);
   box(deck,col,side*outer,.86,z,.12,1.19,.106)
  }
  box(deck,0x973f37,side*9.27,.24,0,1.48,.023,span);
  for(let j=0;j<=n;j++){
   const z=unit*(j-n*.5),x=side*9.91;
   cyl(deck,iron,x,4.39,z,.118,8.42,.078,7);
   for(const y of [1.12,1.78])cyl(deck,ivory,x,y,z,.138,.51,.139,6);
   rod(deck,iron,[x,8.51,z],[x-side*2.51,9.13,z],.081,0,6);
   box(deck,cream,x-side*2.58,9.16,z,1.38,.17,.51);
   if(side<0&&chrobry)rod(deck,iron,[x,7.22,z],[x-3,7.22,z],.063);
   if(j%2===0){
    cyl(deck,iron,x,10.34,z,.076,4.16,.062,6);
    if(side<0)rod(deck,iron,[x,12.35,z],[-x,12.35,z],.039,0,5)
   }
  }
  for(const k of sides)box(deck,iron,side*2.48+k*.77,.036,0,.098,.018,span);
  box(deck,iron,side*2.48,12.32,0,.061,.066,span);
  box(deck,iron,side*outer,1.04,0,.087,.119,span);
  if(jadwiga)for(let i=-3;i<=3;i++)box(deck,cream,side*10.16,.9,i*span/7, .24,1.84,.47)
 }
 if(chrobry)box(deck,iron,-12.55,6.96,0,.08,.085,span+12);
 for(const k of sides){
  const z=k*span*.28;
  box(deck,0x99968f,chrobry?-2:0,city.sea/2-.77,z,chrobry?25.42:20.11,-city.sea,1.64);
  box(deck,stone,chrobry?-2:0,-1.51,z,chrobry?26.4:21.09,.68,2.45)
 }
 if(chrobry){
  batch(deck);deck.range=402;
  const train=group(p,-12.62,.32,0);
  yellowTram(train);batch(train);train.range=321;train.moving=true;
  const s=city.data.bridges.find(b=>b.name==='Most Bolesława Chrobrego').s;
  // Motion tied to race time near the bridge, shuttling on its separate line.
  // Choose the phase on approach to meet the driver in the middle.
  let start=-20,inSight=false;
  city.animate(p,(t,q)=>{
   const delta=s-q.s;
   if(delta>240||delta< -130){inSight=false;train.visible=false;return}
   if(!inSight){inSight=true;start=t+Math.max(0,delta)/Math.max(19,q.speed||38)}
   const z=(t-start)*7.44;
   train.position.z=Math.max(-span*.49,Math.min(span*.49,z));
   train.visible=true
  })
 }
}
function footbridge(city){
 const pos=city.project(52.411611,16.950856);
 const p=group(city.root,pos.x,0,pos.z);p.name='Most Biskupa Jordana';
 p.rotation.y=.07;const ox=pos.x,oz=pos.z;
 const end=k=>{
  for(let j=0;j<42;j++)if(!city.wet({x:ox+k*j,z:oz-k*j*.07}))return k*j;
  return k*16
 };
 const a=Math.min(-15.62,end(-1)),b=Math.max(15.62,end(1)),span=b-a;
 box(p,0xa22932,(a+b)/2,-.15,0,span,.64,6.68);
 for(const k of sides){
  const c=0xb13833,z=k*2.84;
  for(let j=0;j<14;j++){
   const pt=i=>[a+span*i/14,.48+5.3*sin(PI*i/14),z],u=pt(j),v=pt(j+1);
   rod(p,c,u,v,.32,.05,6);
   rod(p,c,[u[0],0,z],u,.16,0,5);
   rod(p,c,[u[0],0,z],v,.13,0,5);
   if(j>1&&j<13&&k===1)rod(p,c,[u[0],u[1],-z],u,.16,0,5)
  }
  box(p,c,(a+b)/2,1.04,z,span,.16,.16);
  box(p,stone,k>0?b:a,city.sea*.5,0,2.13,-city.sea,7.22)
 }
 batch(p);p.range=345
}
function storefront(p,kind){
 const tint=kind===0?0x196d55:kind===1?0x97354a:0xb47533;
 for(const k of sides)for(const j of sides)box(p,0x7c5330,2*k,1.3,.93*j,.13,2.6,.13);
 box(p,0x704422,0,.49,0,4.37,1.19,2.23);
 for(let j=0;j<9;j++){
  const x=(j-4)*.515,c=j%2?cream:tint;
  box(p,c,x,2.81,0,.52,.19,2.97).rotation.x=.21;
  panel(p,c,x,2.16,1.46,.52,.34);
  if(!kind){
   const board=face(p,x,1.12,.19);board.rotation.x=-.14;
   panel(board,0x594128,0,0,.04,.49,.86);
   panel(board,j%2?0x84a8bc:0xecd291,0,.04,.09,.39,.74);
   triangle(board,red,0,.17,.12,.36,.36)
  }else for(let k=-1;k<=1;k++)ball(p,kind===1?(k?0xf9b93f:0xec4641):0xeec180,x,1.13,.52*k,.234,.231,.21,0,5)
 }
 lettering(p,['SZTUKA','OWOCE','ROGALE'][kind],0,.69,1.17,3.46,.91,tint,ivory)
}
function bistro(p,tone){
 cyl(p,iron,0,1.81,0,.064,3.53,.071,5);
 cyl(p,ivory,0,1.17,0,1.42,.12,1.41,10);
 for(let j=0;j<10;j++){
  const v=n=>[2.45*cos(PI*n/5),2.77,2.45*sin(PI*n/5)];
  faces(p,j%2?tone:ivory,[[0,3.71,0],v(j),v(j+1)],[0,1,2])
 }
 for(const k of sides){
  box(p,0x914a2f,1.64*k,.76,0,.86,.19,.91);
  box(p,0x914a2f,2.03*k,1.24,0,.13,.87,.93);
  for(const j of sides)box(p,iron,1.64*k,.38,.36*j,.54,.77,.096)
 }
}
function flowerBox(p){
 box(p,0x8f5d41,0,.47,0,3.91,1.04,1.42);
 box(p,0x4a7c39,0,1.05,0,4.08,.61,1.48);
 for(let i=0;i<7;i++)ball(p,i%2?0xea4744:0xffc949,(i-3)*.56,1.32,.36*sin(i*2.9),.38,.41,.35,0,5)
}
function marketLife(city){
 const centre=city.project(52.40861,16.93417);
 const p=group(city.root,centre.x,-.2,centre.z);p.name='Stary Rynek • kawiarnie';
 // A laid stone apron runs right up to the façades on all sides.
 for(let row=0;row<5;row++){
  const a=-20+18.65*row,b=a+18.65;
  quad(p,row%2?0xcabca6:0xc9b8a2,[-56,-.025,a],[-56,-.025,b],[43,-.025,b],[43,-.025,a]).gloss=-.88
 }
 const add=(x,z,yaw,r,build)=>{
  const v=centre.clone();v.x+=x;v.z+=z;
  const distance=city.nearest(v,20)?.d??20;
  if(distance<9.01+r)return;
  const g=face(p,x,distance<=13.6?.424:0,z,yaw);g.scale.setScalar(.87);build(g)
 };
 // Café terraces face north and west. Leave the corner opposite the
 // Town Hall open so the clock and the goats remain visible.
 for(let i=0;i<5;i++)add(-36+5.51*i,69,.08,2.4,g=>bistro(g,red));
 for(let i=0;i<4;i++)add(33,40-i*6.4,-PI/2,2.4,g=>bistro(g,0x1d704f));
 for(let i=0;i<3;i++)add(33,12-i*7,-PI/2,2.2,g=>storefront(g,i));
 for(let i=0;i<4;i++)add(-20+5.5*i,43,0,2.3,g=>storefront(g,[1,2,0,2][i]));
 for(const [x,z,yaw] of [[-37,43,0],[-26,44,0],[-5,69,0],[7,69,0],[11,34,PI/2],[12,21,PI/2],[31,-6,0],[-20,6,0],[-10,-16,0],[0,-16,0],[7,-15,0]])
  add(x,z,yaw,2.04,flowerBox);
 for(const [x,z] of [[-42,41],[-22,43],[11,38],[11,15],[32,32],[33,6],[-9,69],[20,67],[46,-28],[8,-16]]){
  add(x,z,0,.9,q=>{
   cyl(q,iron,0,2.38,0,.112,4.92,.088,7);
   cyl(q,iron,0,.51,0,.27,1.17,.172,7);
   for(const k of sides){
    rod(q,iron,[0,3.69,0],[k*.76,4.55,0],.087,0,5);
    cyl(q,0xffe59d,k*.76,5.07,0,.23,1.07,.43,5);
    cyl(q,iron,k*.76,5.82,0,.54,.43,.042,5)
   }
  })
 }
 batch(p);p.range=186
}
export function poznanCentre(city){
 city.bridge('Most Bolesława Chrobrego',(p,span)=>tramBridge(city,p,span,0));
 city.bridge('Most Mieszka I',(p,span)=>tramBridge(city,p,span,1));
 city.bridge('Most Królowej Jadwigi',(p,span)=>tramBridge(city,p,span,2));
 footbridge(city);
 const put=city.landmark;
 put('Ratusz',52.40861,16.93417,112,19,p=>ratusz(city,p));
 put('Domki budnicze',52.40810,16.93408,90,29,merchants);
 put('Fara Poznańska',52.40611,16.93417,0,28,fara);
 put('Zamek Królewski',52.40917,16.93111,105,35,royalCastle);
 put('Katedra Poznańska',52.41139,16.94778,274,44,cathedral);
 put('Fontanna Prozerpiny',52.40886,16.93426,260,6,p=>fountain(p,false));
 put('Fontanna Neptuna',52.40769,16.93314,110,6,p=>fountain(p,true));
 // The outer frontages preserve the view along Świętosławska to Fara.
 put('Rynek Zachodni',52.40828,16.93246,90,49,p=>houses(p,10,8));
 put('Rynek Północny',52.40903,16.93382,180,61,p=>houses(p,12,3));
 put('Rynek Wschodni',52.40808,16.93522,270,46,p=>houses(p,13,7));
 put('Rynek Południowy',52.40718,16.93332,0,36,p=>houses(p,7,2));
 put('Wylot Świętosławskiej',52.40718,16.93498,0,34,p=>houses(p,7,4));
 put('Wielka',52.40943,16.93538,180,54,p=>houses(p,11,5));
 put('Wielka południowa',52.40855,16.93624,0,43,p=>houses(p,8,12));
 put('Wodna',52.40739,16.93641,270,46,p=>houses(p,10,1));
 put('Świętosławska',52.40689,16.93470,270,21,p=>houses(p,4,7));
 put('Stare Jatki',52.40802,16.93334,180,24,p=>houses(p,5,4));
 marketLife(city)
}
