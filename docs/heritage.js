// Coachbuilt/open cars. X is across the track, -Z is forward. Each shell has
// its own stations and running gear, on the same contact rules as the karts.
import {PI,TAU,box,ball,group,ring,cyl,faces,rod,batch} from './render.js';
const sides=[-1,1],ink=0x111528,carbon=0x272937,steel=0x616e86,metal=0xbdd1e2,
 white=0xf3fbff,gold=0xf9ad2e,brass=0xffcc60,leather=0x693222,brake=0xff263c;

// Cross sections [z, half width, floor, crown, optional lateral offset].
// Shared perimeter vertices give continuous highlights along curved panels.
function shell(p,c,rows,round=.43,gloss=.34){
 const points=[],indices=[],n=20;
 const curve=a=>Math.sign(a)*Math.pow(Math.abs(a)<1e-6?0:Math.abs(a),round);
 for(const [z,w,l,h,x=0] of rows){
  const b=points.length;
  for(let i=0;i<n;i++){
   const a=i*TAU/n,j=b+i,k=b+(i+1)%n;
   points.push([x+w*curve(Math.cos(a)),(h+l+(h-l)*curve(Math.sin(a)))/2,z]);
   if(b)indices.push(j-n,k-n,j,k-n,k,j)
  }
 }
 // Separate flat end plates so the sidewalls keep their own normals.
 for(const b of [0,(rows.length-1)*n]){
  const start=points.length;
  for(let i=0;i<n;i++){
   points.push(points[b+i]);
   if(i>1)indices.push(start,start+i-(b?1:0),start+i-(b?0:1))
  }
 }
 return faces(p,c,points,indices,gloss)
}
function bar(p,c,a,b,r=.018){return rod(p,c,a,b,r,.29,8)}
function disc(p,c,x,y,z,r,depth,gloss=.22){
 const o=cyl(p,c,x,y,z,r,depth,r,20,gloss);
 o.rotation.x=PI/2;return o
}
function tube(p,x,y,z,r){
 disc(p,steel,x,y,z-.068,r,.132);
 ring(p,metal,x,y,z,r,.014,.44,16);
 disc(p,ink,x,y,z-.003,r*.83,.013)
}
function tail(p,c,x,y,z,r){
 disc(p,ink,x,y,z,r,.073);
 disc(p,c,x,y,z+.037,r*.84,.026,-1);
 ring(p,metal,x,y,z+.045,r*.88,.008,.36,18);
 disc(p,0x5d1e2e,x,y,z+.05,r*.52,.017);
 disc(p,0xffdfc1,x+.06*r,y+.14*r,z+.059,.22*r,.01,-1)
}
function lantern(p,trim,c,x,y,z,r){
 ball(p,trim,x,y,z+.064,r*1.08,r*1.07,r*.63,.43,14);
 ring(p,metal,x,y,z-.012,r,.019,.5,20);
 disc(p,ink,x,y,z-.011,r*.96,.022);
 ball(p,c,x,y,z-.04,r*.86,r*.86,r*.32,-1,12);
 bar(p,white,[x-r*.44,y+r*.45,z-.071],[x+r*.07,y+r*.65,z-.071],.01)
}
// A single folded strip over the tyre, including both lips.
function arch(p,c,x,y,z,r,w,start,end){
 const v=[],idx=[],steps=22;
 for(let i=0;i<=steps;i++){
  const a=start+(end-start)*i/steps,b=v.length;
  for(let [u,vv] of [[-.5,-.04],[-.5,-.012],[-.46,0],[.46,0],[.5,-.012],[.5,-.04]]){
   v.push([x+u*w,y+(r+vv)*Math.cos(a),z+(r+vv)*Math.sin(a)]);
  }
  for(let j=b;j<b+5&&b;j++)idx.push(j-6,j,j-5,j,j+1,j-5)
 }
 faces(p,c,v,idx,.29)
}
function rearWing({body:p,style,red,cream},width,y,z){
 const low=style[7]===2,double=style[7]===1;
 const h=(low?.065:double?.322:.232)*(style[1]===7?.75:1);
 for(const s of sides) {
  box(p,carbon,s*width*.31,y+h*.44,z-.025,.05,h+.077,.114).rotation.x=.34;
  if(!low)box(p,red,s*width*.497,y+h+.015,z,.05,double?.238:.164,.309,.018,.33).rotation.x=-.16
 }
 box(p,low?red:carbon,0,y+h,z,width,.067,.262,.024,.25).rotation.x=-.12;
 box(p,cream,0,y+h+.019,z+.116,width-.018,.038,.043,.014,.32);
 if(double)box(p,red,0,y+h+.113,z+.048,width,.054,.18,.02,.39).rotation.x=-.18
}

function deuxChevaux(ctx){
 const {body:p,style,red,ruby,cream,lampColour,badge,axle}=ctx;
 axle(true,.773,-.954,.345,.245);axle(false,.769,.934,.35,.241);
 // Splayed bonnet, lifted sill, high haunches and short falling boot.
 shell(p,ruby,[[-1.418,.38,.29,.63],[-.94,.51,.24,.792],[-.38,.629,.225,.818],[.49,.66,.235,.872],[1.365,.541,.326,.58]]);
 shell(p,red,[[-1.443,.348,.418,.72],[-1.363,.431,.45,.801],[-1.161,.48,.48,.904],[-.836,.5,.51,1],[-.606,.535,.59,1.029]],.64);
 shell(p,red,[[-.67,.573,.356,.968],[-.52,.663,.348,1.021],[.19,.705,.311,1.005],[.748,.678,.34,1.03],[1.079,.612,.382,.966],[1.356,.559,.382,.803],[1.402,.507,.391,.688]]);
 box(p,ink,0,1.016,.085,1.208,.043,1.143,.019);
 box(p,carbon,0,1.097,.656,1.192,.228,.191,.079);
 // Open roof rolled and buckled over the tail.
 for(let i=0;i<3;i++)box(p,i===1?steel:carbon,0,1.018+i*.044,.915-i*.047,1.266,.074,.211,.036);
 box(p,cream,0,1.108,.839,1.298,.124,.178,.061);
 for(let s of sides){
  box(p,leather,.432*s,1.11,.84,.068,.136,.191,.026);
  box(p,metal,.432*s,1.157,.91,.074,.026,.063)
 }
 // Low screen surround, angled front pillars & long bonnet ribs.
 bar(p,metal,[-.647,1.052,-.633],[.647,1.052,-.633],.026);
 bar(p,metal,[-.617,1.253,-.561],[.617,1.253,-.561],.017);
 for(const s of sides){
  bar(p,metal,[.647*s,1.025,-.644],[.617*s,1.253,-.561],.022);
  bar(p,steel,[.65*s,1.005,-.484],[.798*s,1.163,-.441],.015);
  ball(p,metal,.809*s,1.188,-.444,.092,.086,.034,.4,12);
  for(let i=0;i<5;i++){
   const x=s*(.032+.054*i),d=i/405;
   bar(p,metal,[x,.903-d,-1.146],[x,1.008-d,-.816],.009)
  }
  // Bulbous front wings and partly enclosed rear arches.
  for(let z of [-.954,.934])bar(p,carbon,[0,.344,z],[.77*s,.344,z],.057);
  arch(p,red,.727*s,.345,-.954,.467,.473,-1.46,1.59);
  arch(p,red,.734*s,.35,.934,.462,.404,-1.78,1.471);
  shell(p,red,[[.454,.119,.394,.55,.723*s],[.612,.18,.43,.776,.736*s],[.897,.222,.44,.875,.723*s],[1.221,.182,.43,.82,.721*s],[1.373,.113,.393,.682,.66*s]],.59);
  bar(p,metal,[.912*s,.447,.683],[.928*s,.447,1.131],.015);
  box(p,ruby,.685*s,.53,.027,.195,.47,1.187,.085);
  box(p,red,.705*s,.68,.018,.172,.546,.985,.076,.29);
  box(p,cream,.791*s,.823,-.005,.021,.066,.971);
  box(p,metal,.79*s,.386,0,.037,.045,.987);
  box(p,metal,.792*s,.915,.297,.057,.042,.145,.018);
  box(p,cream,.797*s,.559,-.304,.016,.185,.029);
  box(p,cream,.797*s,.559,-.22,.016,.185,.029);
  box(p,cream,.797*s,.559,-.136,.016,.185,.029);
  bar(p,steel,[.34*s,.758,-1.281],[.67*s,.877,-1.228],.026);
  lantern(p,red,lampColour,.639*s,.894,-1.258,.136);
  ball(p,gold,.717*s,.604,-1.361,.067,.044,.027,-1,10);
  box(p,carbon,s*.43,.348,-1.513,.072,.202,.093,.025);
  const x=s*.566;
  box(p,ink,x,.558,1.398,.189,.216,.067,.023);
  box(p,style[8]?lampColour:brake,x,.53,1.437,.153,.123,.052,.022,-1);
  box(p,gold,x,.624,1.437,.153,.062,.052,.022,-1);
  box(p,ink,x,.319,1.437,.065,.177,.068,.022)
 }
 // Ribbed grille and raised double chevron.
 shell(p,metal,[[-1.47,.349,.401,.742],[-1.408,.352,.396,.746]]);
 box(p,ink,0,.569,-1.474,.594,.288,.035,.017);
 for(let i=-3;i<=3;i++)box(p,steel,0,.569+.038*i,-1.495,.577,.011,.016);
 for(const y of [.577,.65])for(const s of sides)bar(p,white,[0,y,-1.517],[s*.14,y-.071,-1.517],.018);
 box(p,metal,0,.349,-1.454,1.736,.119,.095,.047,.54);
 box(p,metal,0,.339,1.397,1.691,.104,.092,.038,.54);
 box(p,ruby,0,.596,1.399,.858,.36,.077,.036);
 badge(p,0,.581,1.449,.162,1,style[11]);
 tube(p,-.393,.238,1.458,.042);
 rearWing(ctx,1.07,.80,1.218)
}

function modelT(ctx){
 const {body:p,style,red,ruby,cream,lampColour,badge,axle}=ctx;
 axle(true,.795,-1.032,.407,.184);axle(false,.795,.937,.418,.19);
 // Perimeter chassis and coachbuilder's body.
 box(p,carbon,0,.349,.036,1.074,.151,2.63,.045);
 box(p,ruby,0,.553,.431,1.209,.372,1.579,.078);
 box(p,red,0,.861,.314,1.289,.411,1.594,.067,.34);
 box(p,leather,0,1.045,.048,1.143,.08,1.07,.04);
 box(p,leather,0,1.123,.659,1.188,.227,.208,.066);
 box(p,red,0,1.04,.862,1.286,.234,.283,.055);
 box(p,brass,0,1.15,.862,1.275,.026,.216,.012);
 // High carriage bonnet and polished brass radiator, crank under the axle.
 shell(p,red,[[-1.354,.374,.426,.987],[-1.18,.388,.42,1.017],[-.584,.423,.412,1.042],[-.419,.446,.426,1.084]],.31);
 box(p,gold,0,.721,-1.382,.798,.661,.12,.056,.51);
 box(p,ink,0,.711,-1.446,.676,.56,.026,.012);
 for(let i=-6;i<=6;i++)box(p,steel,i*.049,.714,-1.463,.013,.532,.012);
 box(p,brass,0,1.042,-1.392,.649,.03,.115,.013);
 cyl(p,brass,0,1.093,-1.391,.07,.067,.042,12,.42);
 ball(p,brass,0,1.134,-1.391,.08,.029,.067,.44,12);
 bar(p,gold,[0,.433,-1.405],[0,.433,-1.549],.027);
 bar(p,brass,[0,.433,-1.539],[0,.325,-1.539],.031);
 bar(p,gold,[0,.325,-1.539],[0,.325,-1.628],.03);
 for(const s of sides){
  for(let z of [-1.032,.937]){
   bar(p,carbon,[.341*s,.64,z],[.685*s,.87,z],.028);
   bar(p,ink,[0,.407,z],[.80*s,.407,z],.052);
   bar(p,steel,[.26*s,.336,.024],[.706*s,.417,z],.026);
  }
  // Curved mudguards and low running boards.
  arch(p,carbon,.786*s,.405,-1.032,.501,.361,-1.096,1.84);
  arch(p,carbon,.786*s,.417,.937,.521,.389,-1.79,1.175);
  box(p,ink,.743*s,.293,-.043,.458,.082,1.056,.031);
  box(p,brass,.968*s,.293,-.043,.024,.039,1.023);
  for(let i=0;i<4;i++)box(p,steel,(.724+.056*i)*s,.336,-.037,.022,.012,.937);
  box(p,red,.606*s,.782,.061,.114,.524,1.062,.043);
  box(p,cream,.662*s,.859,.068,.022,.059,1.038);
  box(p,gold,.664*s,.98,.384,.047,.044,.156,.015,.31);
  bar(p,brass,[.644*s,.63,-.45],[.644*s,1.019,-.45],.019);
  for(let i=0;i<7;i++){
   let x=.384+i*.006;
   box(p,ink,s*x,.764,-1.158+i*.066,.044,.303,.029).rotation.x=-.14;
   box(p,brass,s*(x+.018),.764,-1.137+i*.066,.034,.318,.013).rotation.x=-.14
  }
  bar(p,brass,[.359*s,.638,-1.371],[.588*s,.799,-1.371],.037);
  lantern(p,brass,lampColour,.603*s,.805,-1.394,.154);
  bar(p,gold,[.588*s,.899,-.531],[.588*s,1.23,-.51],.024);
  // Coach lights on the scuttle.
  cyl(p,brass,s*.603,1.04,-.568,.075,.166,.075,8);
  cyl(p,lampColour,s*.603,1.058,-.569,.08,.101,.08,8,-1);
  cyl(p,brass,s*.603,1.131,-.569,.106,.052,.022,8);
  box(p,brass,s*.454,.93,1.141,.081,.403,.067);
  tail(p,style[8]?lampColour:brake,s*.526,.62,1.314,.092)
 }
 bar(p,brass,[-.588,1.23,-.51],[.588,1.23,-.51],.021);
 bar(p,brass,[-.588,1.086,-.514],[.588,1.086,-.514],.018);
 // Wooden steamer trunk, banded spare tyre, numbered hub.
 box(p,leather,0,.825,1.122,1.201,.508,.328,.04);
 for(let i=0;i<2;i++){
  box(p,brass,0,.614+i*.403,1.122,1.218,.03,.347);
  box(p,brass,(i-.5)*.929,.824,1.122,.062,.512,.368)
 }
 ring(p,carbon,0,.851,1.331,.315,.096,.08,24);
 ring(p,cream,0,.851,1.413,.315,.016,.24,24);
 disc(p,brass,0,.851,1.378,.226,.061);
 badge(p,0,.851,1.41,.183,1,style[11]);
 rearWing(ctx,1.21,1.087,1.017)
}

export function sport(ctx) {
 switch (ctx.style[1]){
  case 6: return deuxChevaux(ctx);
  case 7: return modelT(ctx);
  case 8: return berlinetta(ctx);
  case 9: return grandPrix(ctx);
 }
}

// Spider. Lower undertray, separate curving wings over the tyres,
// tapering waist, flying buttresses and a horizontal louvred tail.
function berlinetta(ctx){
 const {body:p,style,red,ruby,cream,lampColour,badge,axle}=ctx;
 axle(true,.791,-.925,.329,.295);axle(false,.792,.934,.358,.335);
 for(const z of [-.925,.934])bar(p,steel,[-.8,.323,z],[.8,.323,z],.061);
 shell(p,ink,[[-1.644,.758,.128,.196],[-1.473,.961,.114,.191],[-1.296,.902,.118,.213],[-1.219,.575,.151,.203],[1.236,.596,.139,.226],[1.39,.898,.127,.282],[1.536,.852,.146,.226]],.25);
 shell(p,red,[[-1.593,.678,.225,.427],[-1.43,.679,.226,.489],[-1.293,.651,.22,.586],[-1.16,.634,.219,.603],[-.714,.61,.212,.728],[-.443,.673,.192,.832],[.215,.648,.188,.761],[.638,.618,.18,.842],[1.46,.635,.184,.788]],.27);
 shell(p,red,[[-1.607,.667,.332,.418],[-1.516,.881,.314,.476],[-1.405,.97,.197,.541],[-1.291,.939,.21,.585]],.47);
 shell(p,red,[[1.306,.917,.22,.818],[1.457,.965,.175,.804],[1.528,.869,.246,.761]],.34);
 box(p,carbon,0,.732,.119,1.307,.234,1.136,.081);
 box(p,ink,0,.866,.626,1.247,.422,.237,.068);
 // Bianco pinstripe running across the nose and tonneau.
 for(const s of sides){
  shell(p,cream,[[-1.605,.055,.387,.431,.091*s],[-1.516,.055,.452,.487,.091*s],[-1.405,.055,.52,.552,.091*s],[-1.291,.055,.566,.596,.091*s],[-1.16,.055,.576,.615,.091*s],[-.714,.055,.709,.742,.091*s],[-.451,.055,.805,.839,.091*s]],.24);
  // Full-width sculptured front and rear haunches with radiused lips.
  for(const [z,y] of [[-.925,.329],[.934,.358]])arch(p,red,s*.823,y,z,y+.079,.388,-1.49,1.498);
  const cheek=group(p);cheek.scale.x=s;
  shell(cheek,red,[[-1.526,.097,.402,.445,.786],[-1.39,.203,.442,.604,.789],[-1.222,.255,.559,.711,.771],[-1.044,.279,.594,.79,.769],[-.895,.28,.626,.827,.768],[-.601,.255,.594,.858,.752],[-.45,.197,.467,.831,.761]],.53);
  shell(cheek,ruby,[[-.562,.23,.161,.704,.704],[-.41,.223,.141,.661,.715],[.011,.196,.149,.577,.742],[.574,.208,.133,.754,.755]],.44);
  shell(cheek,red,[[-.572,.228,.517,.828,.743],[-.477,.216,.428,.893,.74],[-.215,.185,.52,.855,.749],[.218,.195,.531,.819,.741],[.508,.24,.322,.883,.734]],.35);
  shell(cheek,red,[[.403,.204,.316,.866,.763],[.558,.226,.556,.898,.767],[.797,.218,.749,.948,.803],[.985,.225,.748,.933,.811],[1.169,.228,.701,.885,.815],[1.36,.237,.422,.837,.775],[1.482,.178,.379,.784,.747]],.45);
  // Side scoop, strakes and underslung side skirts.
  box(cheek,carbon,.943,.438,.323,.083,.386,.402,.036).rotation.x=-.21;
  box(cheek,carbon,.84,.162,-.008,.277,.083,1.21,.029);
  for(let i=0;i<4;i++){
   const fin=box(cheek,red,.952,.32+i*.072,.102+i*.036,.078,.042,.806-i*.068,.016,.3);
   fin.rotation.x=-.094
  }
  box(cheek,cream,.971,.227,-.024,.028,.062,1.069);
  box(cheek,steel,.927,.731,.139,.044,.031,.139,.013,.35);
  // Glossy blade mirrors, roll humps, twin rear lamps and exhausts.
  bar(cheek,carbon,[.824,.846,-.465],[.958,.987,-.427],.026);
  box(cheek,red,.997,.992,-.424,.208,.106,.147,.044,.37);
  box(cheek,metal,.997,.992,-.352,.165,.075,.026,.012,.35);
  shell(cheek,red,[[.514,.144,.788,1.031,.588],[.691,.158,.806,1.067,.583],[1.331,.086,.779,.831,.545]],.74);
  box(cheek,ink,.68,.606,1.526,.458,.226,.06,.03);
  for(const x of [.554,.798]){
   tail(cheek,style[8]?lampColour:brake,x,.606,1.559,.102);
   tube(cheek,x*.77,.289,1.568,.065)
  }
  // Swept LED housings and triangular ducts low in the front fascia.
  const lights=group(cheek,.79,.536,-1.465);
  lights.rotation.order='YXZ';lights.rotation.y=-.468;lights.rotation.x=.652;
  box(lights,ink,0,0,0,.339,.154,.117,.057,.28);
  box(lights,lampColour,0,.026,-.061,.289,.042,.031,.013,-1);
  for(let i=0;i<3;i++)box(lights,lampColour,-.092+i*.077,-.035,-.058,.049,.031,.026,.011,-1).rotation.z=.26;
  const scoop=box(cheek,carbon,.742,.282,-1.523,.27,.166,.097,.037);
  scoop.rotation.y=-.356;
  box(cheek,cream,.744,.288,-1.573,.212,.024,.024).rotation.y=-.356;
  box(cheek,brass,.966,.731,-.477,.025,.078,.093,.012)
 }
 const mouth=box(p,ink,0,.298,-1.593,1.031,.219,.101,.044);
 mouth.rotation.x=-.21;
 for(let i=-5;i<=5;i++)box(p,steel,.086*i,.297,-1.647,.013,.16,.01).rotation.x=-.21;
 for(const y of [.265,.33])box(p,steel,0,y,-1.655,.962,.013,.011);
 box(p,gold,0,.489,-1.535,.069,.017,.08,.008).rotation.x=-.49;
 for(let i=0;i<6;i++)box(p,carbon,0,.854-i*.005,.814+i*.076,.794,.046,.046,.012).rotation.x=-.32;
 box(p,ink,0,.608,1.533,.894,.218,.043);
 for(let i=-2;i<=2;i++)box(p,carbon,.132*i,.246,1.465,.033,.181,.246).rotation.x=.47;
 badge(p,0,.603,1.566,.133,1,style[11]);
 rearWing(ctx,1.914,.794,1.392);
 return {seatY:-.044}
}

function grandPrix(ctx){
 const {body:p,style,red,ruby,cream,lampColour,badge,axle}=ctx;
 axle(true,.856,-1.074,.347,.356);axle(false,.848,1.097,.383,.423);
 // Flat floor, open wheels, needle nose and deep monocoque.
 shell(p,ink,[[-1.277,.168,.134,.206],[-.71,.347,.129,.211],[-.625,.886,.116,.209],[.553,.956,.109,.216],[.728,.547,.118,.261],[1.512,.538,.113,.318]],.21);
 shell(p,red,[[-1.877,.137,.262,.402],[-1.787,.178,.247,.453],[-1.425,.193,.308,.512],[-.892,.282,.332,.714],[-.612,.469,.207,.838],[-.436,.61,.152,.905],[.326,.605,.16,.825],[.67,.526,.179,.892],[1.146,.268,.19,.711],[1.531,.163,.204,.522]],.58);
 shell(p,cream,[[-1.868,.056,.37,.411],[-1.789,.066,.415,.463],[-1.425,.081,.474,.524],[-.892,.109,.675,.727],[-.624,.146,.804,.85]],.41);
 box(p,ink,0,.687,.064,1.159,.264,1.187,.118);
 box(p,carbon,0,.856,.618,1.073,.451,.317,.095);
 // Ram-air intake over driver's shoulder and narrow dorsal engine cover.
 shell(p,red,[[.64,.394,.612,1.071],[.782,.329,.639,1.361],[.914,.258,.584,1.212],[1.328,.126,.446,.731],[1.486,.088,.362,.657]],.74);
 box(p,ink,0,1.183,.755,.406,.192,.225,.066);
 bar(p,cream,[0,1.324,.846],[0,.715,1.361],.038);
 for(const s of sides){
  const half=group(p);half.scale.x=s;
  // Double wishbones, toe links and inboard pushrods.
  for(const [z,y] of [[-1.074,.347],[1.097,.383]]){
   for(const dz of [-.223,.223])for(const dy of [-.079,.084])
    bar(half,carbon,[.219,y+.052+dy,z+dz],[.792,y+dy,z],.026);
   bar(half,steel,[.203,y+.169,z+.024],[.774,y-.1,z],.022);
   bar(half,ink,[.253,y,z-.17],[.849,y,z-.113],.022)
  }
  // Overcut side pods taper to leave the rear tyres completely exposed.
  shell(half,ruby,[[-.465,.251,.137,.575,.681],[-.171,.235,.135,.534,.668],[.396,.139,.135,.484,.667],[.719,.099,.149,.388,.523]],.61);
  shell(half,red,[[-.491,.258,.354,.685,.722],[-.346,.301,.211,.748,.707],[.047,.29,.219,.677,.715],[.41,.221,.244,.577,.652],[.713,.163,.264,.432,.512]],.44);
  box(half,ink,.784,.503,-.492,.365,.219,.071,.035);
  box(half,cream,.787,.626,-.506,.394,.043,.046,.014);
  for(let j=0;j<3;j++){
   const fin=box(half,carbon,.803,.71-.018*j,-.196+j*.082,.233,.031,.029);
   fin.rotation.z=-.187
  }
  bar(half,ink,[.56,.724,-.368],[.736,.936,-.414],.022);
  box(half,red,.78,.946,-.421,.206,.082,.114,.038,.34);
  box(half,metal,.78,.946,-.364,.176,.064,.021,.01,.39);
  // Multi-element front wing, end fences and a thin light strip.
  box(half,red,.122,.254,-1.729,.062,.216,.157);
  box(half,ink,.592,.183,-1.685,.938,.061,.342,.021).rotation.x=-.173;
  for(let j=0;j<2;j++){
   const flap=box(half,j===0?red:cream,.613,.237+.06*j,-1.681+.117*j,.908,.056,.172,.019,.31);
   flap.rotation.x=-.27
  }
  box(half,red,1.036,.289,-1.646,.052,.314,.464,.025,.31).rotation.x=-.112;
  box(half,lampColour,.965,.266,-1.761,.086,.028,.037,.013,-1);
  // Swept sidepod flash and bargeboard on the floor.
  shell(half,cream,[[-.463,.039,.27,.362,.932],[-.322,.045,.273,.397,.971],[.025,.046,.351,.456,.968],[.329,.043,.466,.51,.879]],.33);
  box(half,red,.933,.201,.404,.034,.164,.354,.014).rotation.x=-.19;
  box(half,cream,.933,.249,.468,.041,.033,.203).rotation.x=-.19;
  tube(half,.147,.498,1.538,.072);
  bar(half,carbon,[.206,.231,1.324],[.356,.762,1.415],.036)
 }
 const number=badge(p,0,.588,-1.257,.154,1,style[11]);
 number.rotation.x=-PI/2-.364;
 number.rotation.z=PI;
 // Race light and deep adjustable DRS wing.
 box(p,carbon,0,.326,1.559,.151,.199,.045,.02);
 for(let j=0;j<3;j++)box(p,style[8]?lampColour:brake,0,.27+j*.057,1.587,.102,.036,.029,.011,-1);
 for(let i=-2;i<=2;i++)box(p,ink,i*.227,.234,1.446,.026,.236,.308).rotation.x=.332;
 box(p,ink,0,.776,1.439,1.834,.086,.381,.026).rotation.x=-.159;
 const low=style[7]===2,h=low?.93:style[7]===1?1.208:1.116;
 for(const s of sides)box(p,red,.887*s,(h+.696)*.5,1.444,.065,h-.632,.447,.027,.3).rotation.x=-.171;
 // Cosmetic DRS opens at speed and closes on turn-in. The number plate
 // and lower wing stay fixed on the two central stanchions.
 const blade=group(ctx.lean,0,h-.032,1.503);
 box(blade,red,0,0,-.061,1.786,.075,.294,.029,.34);
 box(blade,cream,0,0,.071,1.763,.064,.046,.021,.29);
 batch(blade);
 box(p,carbon,0,.804,1.608,.25,.225,.087,.028);
 badge(p,0,.805,1.662,.138,1,style[11]);
 if(style[7]===1)box(p,cream,0,.921,1.454,1.766,.068,.226,.024).rotation.x=-.168;
 return {seatY:-.06,update(dt,speed,steer,t,home){
  const angle=home?-.35:Math.abs(steer)<.24&&speed>27?-.04:-.53;
  blade.rotation.x+=(angle-blade.rotation.x)*(home?1:1-Math.exp(-8*dt))
 }}
}
