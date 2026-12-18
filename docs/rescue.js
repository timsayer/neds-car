// Two specialty bodies on the same axles and steering geometry as the other karts.
import {group,ball,box,cyl,ring,rod,batch,faces,PI,clamp} from './render.js';

const coal=0x141a31, navy=0x213562, metal=0x8ba7c6, silver=0xd8edff, white=0xfffcf1;
const lemon=0xffdc15, gold=0xff9d08, scarlet=0xff2037, blue=0x1079ff, aqua=0x00ead1, pink=0xff478e;
const sides=[-1,1],sin=Math.sin,cos=Math.cos;

function disc(p,c,x,y,z,r,w=.035,n=18,g=.19){
 const q=cyl(p,c,x,y,z,r,w,r,n,g);q.rotation.x=PI/2;return q
}
function underpin({body,axle},front,rear){
 for(const [isFront,[x,z,r,w]] of [[true,front],[false,rear]]){
  axle(isFront,x,z,r,w);
  rod(body,coal,[-x,r,z],[x,r,z],.077)
 }
 box(body,coal,0,.263,0,1.16,.167,2.52,.04)
}
function wing({body,style,cream,red},x,z,y){
 // The upper shelf is a second plane on Double. Low is a tail lip.
 const choice=style[7],h=choice===2?.025:choice===1?.16:.18;
 for(const s of sides)box(body,navy,x*.72*s,y+h/2,z,.056,h+.024,.115);
 for(let i=0;i<=(choice===1?1:0);i++){
  const q=group(body,0,y+h+i*.146,z);
  q.rotation.x=-.12;
  box(q,i===0?cream:red,0,0,0,2*x,.071,.206,.034,.35);
  for(const s of sides)box(q,silver,x*s*.86,0,0,.033,.076,.208)
 }
 if(choice!==2)for(const s of sides)
  box(body,red,s*x,y+h+(choice===1?.068:0),z,.072,choice===1?.298:.153,.26,.035,.32)
}

// A one-piece rolled mudguard. The exposed lip is a stripe of enamel.
function fender(p,c,edge,x,y,z,r,w,side){
 const path=(a,b,h,k,colour)=>{
  const v=[],ix=[];
  for(let i=0;i<=14;i++){
   const d=(i/14-.5)*2.7;
   for(const [u,m] of [[a,h],[b,k]])
    v.push([x+u*w*side,y+cos(d)*(r+m),z+sin(d)*(r+m)]);
   if(i<14){const j=i*2;ix.push(j,j+2,j+1,j+2,j+3,j+1)}
  }
  if(side<0)ix.reverse();
  faces(p,colour,v,ix,.26)
 };
 path(-.49,.36,.105,.105,c);
 path(.36,.49,.105,.072,c);
 path(.49,.49,.072,.026,edge);
 path(.49,-.49,.026,.026,navy)
}

// The bonnet is a little face. The grille follows a smiling arc under the nose.
function smile(p){
 for(let layer=0;layer<2;layer++){
  const v=[],idx=[],half=layer?.35:.39;
  for(let i=0;i<=20;i++){
   const x=i/10-1,y=.485+.074*x*x;
   v.push([half*x,y-(layer?.023:.067)+x*x*.02,-1.391-layer*.009+.06*x*x],
          [half*x,y+(layer?.028:.045)-x*x*.026,-1.391-layer*.009+.06*x*x]);
   if(i<20){const j=2*i;idx.push(j,j+1,j+2,j+2,j+1,j+3)}
  }
  faces(p,layer?white:coal,v,idx,.09)
 }
}
function circus(opts){
 const {body,lean,style,light,red,ruby,cream,lampColour,badge}=opts;
 const n=light?9:16;
 const front=[.814,-.814,.33,.363],rear=[.814,.755,.389,.39];
 underpin(opts,front,rear);
 box(body,ruby,0,.438,.005,1.267,.411,2.491,.191,.29);
 box(body,red,0,.605,.005,1.281,.571,2.718,.257,.33);
 box(body,cream,0,.73,-.024,1.302,.112,2.12,.054,.21);
 box(body,navy,0,.841,.108,1.145,.131,1.365,.055,.11);
 box(body,lemon,0,.815,.618,.952,.549,.278,.115,.23);
 // Rounded engine cover and pearlescent racing stripe.
 ball(body,red,0,.759,-.895,.638,.269,.45,.34,n+6);
 ball(body,cream,0,.759,-.895,.149,.276,.461,.34,n+6);
 const dots=[lemon,aqua,pink,white,blue];
 for(const s of sides){
  for(const [x,z,r,w] of [front,rear])fender(body,z<0?blue:lemon,cream,s*x,r,z,r,w+.191,s);
  // Painted dots wrap the side panels.
  const panel=group(body,s*.641,.558,.003);panel.rotation.y=s*PI/2;
  box(panel,red,0,0,0,.755,.45,.124,.058,.33);
  for(const [j,[x,y,r]] of [[-.302,.097,.053],[-.231,-.098,.082],[.221,.134,.053],[.269,-.026,.074],[.137,-.151,.041]].entries())
   disc(panel,dots[j],x,y,.062,r,.014,12);
  badge(panel,0,.01,.084,.155,1,style[11]);
  for(let j=0;j<3;j++){
   const x=.21+.114*j,z=[-.99,-.78,-.943][j],y=.759+.269*Math.sqrt(1-(x/.638)**2-((z+.895)/.45)**2);
   const dot=ball(body,dots[(j+(s>0?2:0))%dots.length],s*x,y,z,.056,.018,.063,.14,12);
   dot.rotation.z=-s*.53*x;dot.rotation.x=(z+.895)*1.65
  }
  // Chrome headlamp buckets, circular luminous lenses, eyelids and catchlights.
  const q=group(body,s*.461,.755,-1.232);q.rotation.y=-s*.17;
  ball(q,blue,0,0,0,.215,.213,.165,.36,n);
  ring(q,lemon,0,0,-.104,.153,.033,.31,n);
  ball(q,lampColour,0,0,-.116,.146,.146,.056,-1,n);
  ball(q,navy,-s*.022,-.009,-.163,.069,.094,.029,.23,n);
  ball(q,white,-s*.03,.031,-.186,.025,.028,.011,-1,7);
  box(q,navy,-.026*s,.203,0,.209,.043,.116,.02,.22).rotation.z=s*.22;
  disc(body,pink,s*.394,.562,-1.335,.071,.044,12);
  // Rear brake lights and brass pipes.
  for(const [x,y,r,c] of [[.267,.734,.047,aqua],[.268,.49,.054,lemon],[.178,.421,.031,white]])
   disc(body,c,s*x,y,1.363,r,.015,12);
  disc(body,navy,s*.431,.616,1.252,.157,.133);
  ring(body,lemon,s*.431,.616,1.321,.123,.021,.26,n);
  ball(body,scarlet,s*.431,.616,1.323,.108,.108,.05,-1,n);
  disc(body,white,s*.463,.658,1.37,.022,.008,7);
  disc(body,gold,s*.483,.195,1.27,.086,.318,12);
  disc(body,coal,s*.483,.195,1.431,.067,.007,12);
  for(const z of [-1.368,1.319]){
   box(body,blue,s*.631,.323,z,.124,.225,.178,.059,.29);
   ball(body,lemon,s*.772,.323,z,.103,.103,.103,.34,n)
  }
 }
 for(const z of [-1.368,1.319])box(body,lemon,0,.323,z,1.565,.107,.159,.053,.28);
 badge(body,0,.606,1.379,.191,1,style[11]);
 wing(opts,.725,1.095,.872);
 smile(body);
 const nose=group(lean,0,.742,-1.374);
 ball(nose,0xc50b43,0,0,.016,.201,.202,.203,.36,n+4);
 ball(nose,0xff142b,0,.018,-.031,.193,.193,.193,.52,n+4);
 ball(nose,0xffd8c9,.067,.106,-.185,.052,.019,.021,-1,9).rotation.z=-.47;
 batch(nose);
 // Brass squeeze horn mounted on the near side of the dashboard.
 const horn=group(body,-.735,.922,-.31);horn.rotation.x=.19;horn.rotation.y=.26;
 rod(horn,metal,[0,-.153,0],[0,.001,0],.044);
 disc(horn,gold,0,0,0,.048,.394,12);
 ball(horn,blue,0,0,.215,.093,.104,.145,.23,n);
 cyl(horn,gold,0,0,-.153,.154,.216,.045,n,.44).rotation.x=PI/2;
 disc(horn,0xa45122,0,0,-.255,.144,.016,n);
 disc(horn,coal,0,0,-.266,.072,.014,n);
 ring(horn,lemon,0,0,-.261,.153,.021,.27,n);
 // A cluster of tied balloons on a shared tether that tilts back with speed.
 cyl(body,gold,-.714,.88,.823,.068,.11,.055,12,.22);
 const cluster=group(lean,-.714,.912,.823);
 for(const [x,y,z,c,r] of [[-.252,.763,-.092,aqua,.169],[.039,1.13,.024,lemon,.214],[-.069,.812,.261,pink,.186]]){
  rod(cluster,white,[0,0,0],[x,y-.218,z],.012,.043,6);
  cyl(cluster,c,x,y-r*1.29,z,.045,.089,.012,8);
  ball(cluster,c,x,y,z,r,r*1.276,r,.39,n+2);
  for(const k of sides)ball(cluster,white,x-r*.39,y+r*.49,z+k*r*.835,.019,.043,.021,-1,7).rotation.z=-.49
 }
 batch(cluster);
 return {update(dt,speed,steer,t){
  const wind=clamp(speed/27);
  cluster.rotation.x=.07+wind*.61+.065*sin(t*(3.1+wind));
  cluster.rotation.z=.13+steer*.23+.085*sin(2.3*t);
  cluster.rotation.y=sin(t*2.05)*.16;
  nose.scale.setScalar(1+.064*Math.max(0,sin(t*4))**6)
 }}
}

export function rescue(opts){
 return opts.style[1]===3?circus(opts):fire(opts)
}

// Short-wheelbase fire tender with reflective rear chevrons and a side ladder.
function fire(opts){
 const {body,lean,style,red,ruby,cream,lampColour,badge,light}=opts;
 const amber=0xff9018,hiVis=0xfafa28,n=light?10:18;
 underpin(opts,[.787,-.932,.383,.346],[.803,.898,.401,.363]);
 box(body,ruby,0,.512,0,1.281,.52,2.906,.059,.23);
 box(body,red,0,.966,-1.041,1.927,.351,.956,.073,.28);
 box(body,red,0,.632,-1.436,1.915,.491,.164,.05,.2);
 box(body,red,0,1.001,.983,1.952,.376,1.038,.059,.22);
 box(body,navy,0,.826,.502,1.154,.562,.175,.083,.07);
 box(body,coal,0,.774,.018,1.147,.078,1.018,.037);
 for(const s of sides){
  // Flared wheel arches, cab steps and sections of roller shutter.
  const x=s*.807;
  for(const z of [-.932,.898]){
   box(body,navy,x,.802,z,.446,.117,.972,.032);
   box(body,red,x,.938,z,.408,.192,1.042,.043,.31);
   box(body,cream,x,.965,z,.427,.085,1.04)
  }
  box(body,red,x,.642,.006,.35,.732,.822,.054,.26);
  box(body,metal,x,.254,.006,.51,.092,.821,.019,.27);
  for(let j=0;j<7;j++)box(body,silver,s*1.012,.308,-.31+j*.106,.096,.015,.042);
  box(body,cream,x,.916,.006,.364,.078,.817);
  for(let j=0;j<4;j++)for(let k=0;k<2;k++)
   box(body,(j+k)%2?scarlet:hiVis,.987*s,.381+.12*k,j*.199-.296,.014,.119,.197);
  box(body,metal,s*.988,.823,-.204,.022,.044,.192,.011,.35);
  badge(body,s*.989,.73,.088,.128,1,style[11]).rotation.y=s*PI/2;
  box(body,navy,s*1.017,.994,.924,.026,.319,.884);
  box(body,silver,s*1.031,.994,.924,.021,.27,.842);
  for(let j=0;j<5;j++)box(body,metal,s*1.044,.896+.05*j,.924,.012,.016,.826);
  box(body,navy,s*1.057,.906,.924,.035,.045,.229);
  box(body,metal,s*1.015,.995,-1.154,.046,.294,.045);
  rod(body,coal,[s*.905,1.077,-.771],[s*1.08,1.171,-.771],.03);
  box(body,coal,s*1.094,1.218,-.771,.123,.205,.093,.042);
  box(body,0x9bcde9,s*1.094,1.218,-.716,.102,.177,.019);
 }
 // Cab face, bumpers and chromed grille.
 box(body,navy,0,.328,-1.433,1.935,.255,.301,.039,.23);
 box(body,silver,0,.358,-1.528,1.976,.123,.147,.027,.35);
 box(body,cream,0,1.015,-1.486,1.859,.118,.081,.025);
 box(body,coal,0,.657,-1.498,1.096,.476,.091,.044);
 for(let j=0;j<4;j++)box(body,metal,0,.502+.085*j,-1.551,1.012,.036,.022,.01,.4);
 badge(body,0,.641,-1.579,.15,-1,style[11]);
 box(body,ruby,0,.998,-1.537,.891,.245,.047,.019);
 // Solid block letters are legible in the picker and on the starting grid.
 for(const [j,segments] of [
  [[0,0,0,4],[0,0,3,0],[0,2,2,2]],
  [[0,0,2,0],[1,0,1,4],[0,4,2,4]],
  [[0,0,0,4],[0,0,3,0],[3,0,3,2],[0,2,3,2],[1,2,3,4]],
  [[0,0,0,4],[0,0,3,0],[0,2,2,2],[0,4,3,4]]
 ].entries()){
  const pen=group(body,[.366,.149,-.019,-.228][j],1.08,-1.57);
  for(const [x,y,u,v] of segments){
   const h=u-x,k=v-y;
   box(pen,white,-.022*(x+u),-.02*(y+v),0,Math.hypot(h*.044,k*.04)+.033,.036,.014).rotation.z=Math.atan2(k*.04,h*.044)
  }
 }
 const pane=group(lean,0,1.208,-.976);pane.rotation.x=.28;
 box(pane,navy,0,0,0,1.703,.222,.084,.033);
 box(pane,0x6ecbfd,0,0,-.038,1.613,.159,.024,0,.43);
 box(pane,silver,0,0,-.059,.045,.2,.025);
 for(const s of sides){
  box(pane,white,.43*s,.004,-.058,.118,.097,.005).rotation.z=-.45;
  box(body,coal,.742*s,.663,-1.518,.304,.362,.072,.025);
  box(body,amber,.742*s,.755,-1.557,.243,.082,.033,.015,-1);
  box(body,lampColour,.742*s,.598,-1.564,.243,.152,.041,.018,-1);
  box(body,metal,.742*s,.608,-1.587,.016,.156,.01);
  box(body,lemon,.694*s,.289,-1.585,.083,.208,.055,.023);
 }
 batch(pane);
 // Cab instruments live on the driver's side of the folding screen.
 const dash=group(lean,0,1.218,-.729),needles=[];
 for(const s of sides){
  const x=.475*s;
  disc(dash,navy,x,0,0,.091,.096,n);
  disc(dash,white,x,0,.051,.075,.014,n);
  for(let i=0;i<=8;i++){
   const a=(i-4)*.522;
   box(dash,i<7?navy:scarlet,x+.061*sin(a),.061*cos(a),.06,.006,.015,.005).rotation.z=-a
  }
  const pointer=group(lean,x,1.218,-.662);
  box(pointer,scarlet,0,.022,0,.009,.065,.008);
  disc(pointer,navy,0,0,0,.014,.013,8);
  needles.push(batch(pointer))
 }
 batch(dash);
 // Rear winch deck and warning pattern. Clip diagonals to the tailgate.
 box(body,red,0,.705,1.423,1.947,.839,.189,.059,.28);
 box(body,navy,0,.282,1.46,1.993,.173,.214,.038);
 box(body,metal,0,.253,1.513,1.981,.083,.157,.021,.25);
 box(body,hiVis,0,.712,1.526,1.439,.675,.021);
 for(const s of sides){
  for(let j=0;j<4;j++){
   const y=.556+.282*j;
   const points=[];
   for(const x of [0,.72,(y-.375)/.736,(y-.519)/.736,(y-1.049)/.736,(y-1.193)/.736].filter(x=>x>=0&&x<=.72).sort((a,b)=>a-b)){
    const h=y-.736*x;
    points.push([s*x,clamp(h,.375,1.049),1.54],[s*x,clamp(h-.144,.375,1.049),1.54])
   }
   const ix=[];
   for(let k=0;k<points.length-2;k+=2)ix.push(k,k+1,k+2,k+1,k+3,k+2);
   faces(body,scarlet,points,ix,-1)
  }
  box(body,coal,s*.821,.721,1.524,.189,.651,.055,.027);
  for(let j=0;j<3;j++)
   box(body,[lampColour,scarlet,amber][j],s*.821,.54+.18*j,1.56,.141,.15,.039,.016,-1)
 }
 // Hose reel, brass coupling and pump dials.
 const reel=group(body,-.288,.74,1.592);
 disc(reel,navy,0,0,0,.282,.102,n);
 for(let i=0;i<4;i++)ring(reel,i%2?gold:lemon,0,0,.063,.095+.046*i,.025,.23,n);
 disc(reel,metal,0,0,.069,.081,.059,n);
 disc(reel,coal,0,0,.112,.046,.036,8);
 rod(reel,lemon,[-.208,-.123,.066],[-.071,-.285,.066],.023);
 rod(reel,silver,[-.071,-.285,.066],[.042,-.322,.066],.042,.27);
 box(body,navy,.338,.733,1.559,.479,.454,.052,.022);
 for(const s of sides){
  disc(body,silver,.337+s*.108,.824,1.607,.087,.052,n);
  disc(body,white,.337+s*.108,.824,1.643,.066,.029,n);
  box(body,coal,.337+s*.108,.824,1.665,.017,.098,.009).rotation.z=s*.66;
  disc(body,metal,.337+s*.108,.644,1.603,.067,.066,n);
  disc(body,s<0?blue:scarlet,.337+s*.108,.644,1.648,.059,.044,8)
 }
 // Twin-section ladder on the offside, with a real sliding upper section.
 const ladder=group(body,-.955,1.34,.267);ladder.rotation.x=-.144;
 const slide=group(lean,-.955,1.34,.267);slide.rotation.x=ladder.rotation.x;
 for(const piece of [ladder,slide]){
  const top=piece===slide,far=top?2.041:2.226;
  for(const s of sides){
   box(piece,top?silver:metal,top?-.075:0,s*(top?.106:.168),0,.065,.053,far,0,.3);
   box(piece,top?lemon:coal,top?-.075:0,s*(top?.106:.168),far/2,.073,.058,.083)
  }
  for(let j=-4;j<=4;j++)box(piece,silver,top?-.075:0,0,.222*j,.041,top?.2:.321,.046)
 }
 batch(slide);
 for(const z of [1.007,-.314]){
  box(body,navy,-.914,1.12,z,.126,.33,.088);
  box(body,lemon,-.946,1.253+.117*z,z,.182,.088,.124)
 }
 wing(opts,.609,1.211,1.177);
 // Beacon lenses alternate with slow pulses confined to the blue lenses.
 const lights=[];
 for(const s of sides){
  const rotor=group(lean);
  for(const z of [-1.321,1.274]){
   const x=s*(z<0?.719:.776),y=z<0?1.135:1.17;
   cyl(body,navy,x,y+.035,z,.127,.084,.123,n);
   cyl(body,blue,x,y+.132,z,.11,.135,.095,n,.37);
   ball(body,blue,x,y+.2,z,.093,.024,.093,.43,n);
   cyl(rotor,0x65ecff,x,y+.136,z,.113,.077,.108,n,-1);
   box(rotor,white,x,y+.138,z,.041,.074,.231,0,-1)
  }
  lights.push(batch(rotor))
 }
 return {seatY:.054,update(dt,speed,steer,t,home,first){
  pane.visible=!first;
  dash.visible=needles[0].visible=needles[1].visible=first;
  needles[0].rotation.z=2.1-clamp(speed/41)*4.2;
  needles[1].rotation.z=-.561+.19*sin(t*3);
  const a=sin(6*t);
  lights[0].visible=a>-.04;lights[1].visible=a<.04;
  const travel=.118+.101*sin(t*1.74);
  slide.position.z=.267+travel*cos(.144);slide.position.y=1.34+travel*sin(.144)
 }}
}
