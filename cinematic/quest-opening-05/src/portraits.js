// The supplied jointed figures share a skeleton, including individual cape,
// head and hand pivots. Compile each costume once through the actor cache.
import {ball,rod,ring,group} from './kit.js'
import {form,lock} from './sculpt.js'
const {sin,cos,PI}=Math
const wool=0x344943,gilt=0xe2b65c,ivory=0xfff2d8
const looks=[
 [0x342326,0x654030,0x427185,0x72452d,0x304d54],
 [0x955d36,0xc89054,0x58613c,0xb09a64,0x5a5439],
 [0x674632,0xa87547,0x517060,0xe4ac41,0x4c6441],
 [0x8b442a,0xc26e3a,0x435268,0x427e90,0x483d56],
 [0xaba093,0xefe4d1,0x655042,0xbb903d,0x83282b],
 [0xae8038,0xf7d282,0x386d78,ivory,ivory],
 [0x51433a,0x90795b,0x2f7887,0x705b47,0x51443b],
 [0x322021,0x51332c,0x3a534e,0x51332c,0x51332c],null,[0x221619,0x492728,0x487286,ivory,ivory]
]
export const keys=['young-traveller','gardener','lantern-keeper','fiddler','birthday-host']
const presets=new WeakMap()
function face(head,i){
 const [hair,light,eye]=looks[i],old=i===4,elf=i===5||i===9,guide=i===6
 const skin=guide?0xb2a18c:elf?0xf0b694:old?0xedb189:0xf0b289
 const lip=guide?0x53382c:0x934f42
 head.clear()
 form(head,skin,[[-.019,.049,.056,.06],[.01,.091,.104,.043],[.054,.128,.137,.021],[.106,.154,.15,.011],[.162,.15,.155,.003],[.209,.149,.153],[.276,.131,.126],[.313,.082,.087],[.327,.03,.03]],22)
 for(const k of [-1,1]){
  lock(head,skin,[[.123*k,.08,.008,.034],[.16*k,.105,.006,.04],[(elf?.244:.201)*k,elf?.198:.158,-.037,.003]],9)
  ball(head,0xc98468,.158*k,.1,.038,.019,.026,.009,7)
  const x=k*.061,y=.131
  const socket=group(head,x,y,.141)
  socket.rotation.y=k*.32
  const size=guide?1.46:elf||i===7?.8:1
  socket.scale.set(size,size,size)
  // Named sockets move with the head when the figure turns to listen.
  socket.name='Eye'+(k>0?'R':'L')
  ball(socket,0x69382e,0,.003,0,.037,.023,.014,10)
  ball(socket,ivory,0,0,.003,.035,.021,.013,10)
  ball(socket,eye,0,.001,.013,.018,.019,.007,9)
  ball(socket,0x211c1a,0,.002,.019,.011,.015,.005,8)
  ball(socket,0xffffff,-.004,.009,.022,.005,.005,.003,6)
  lock(head,old?0xd9caba:elf?0xb57e4f:hair,[[.019*k,.162,.16,.004],[.046*k,.17+.007*sin(i),.154,.011],[.079*k,.175,.142,.009],[.104*k,.161,.121,.002]])
  if(old||guide)for(let j=0;j<2;j++)lock(head,guide?0x877463:0xce896c,[[x,.103-j*.011,.152,.001],[.087*k,.105-j*.011,.138,.003],[.112*k,.115-j*.011,.117,.001]])
  if(!elf&&!guide)for(let j=0;j<4;j++)ball(head,0xc7815e,k*(.061+.01*j),.092+.006*sin(j*8),.153-.005*j,.003,.003,.002,5)
 }
 lock(head,skin,[[0,.153,.151,.013],[0,.11,.167,.017],[0,.093,.174,.022],[0,.087,.161,.013]],10)
 const smile=guide?-.018:elf||i===7?.001:.012
 lock(head,lip,[[-.052,.046+smile,.147,.002],[-.031,.048,.156,.005],[0,.045,.161,.005],[.031,.049,.156,.005],[.051,.048+smile,.147,.002]])
 if(guide){
  for(let k of [-1,1])for(let j=0;j<7;j++)lock(head,j%2?hair:light,[[k*.046,.324,-.022,.004],[k*.117,.27,.023-.016*j,.004],[k*.152,.162,.01-.017*j,.003],[k*.168,.022+.04*sin(j),-.036-.014*j,.001]])
  return
 }
 ball(head,hair,0,.229,-.031,.171,.126,.156,16)
 if(i===7)return
 if(elf){
  // Two swept bands part in the centre. Longer locks hang down the back.
  for(let k of [-1,1])for(let j=0;j<12;j++){
   const v=j/12
   lock(head,j%3?hair:light,[[k*.01,.262+.06*v,.105-.079*v,.022],[k*.089,.249+.066*v,.116-.09*v,.035],[k*.147,.192+.081*v,.054-.17*v,.036],[k*(.161+.03*v),.065,.035-.19*v,.034],[k*(.17+.04*v),-.085,-.018-.182*v,.028],[k*(.219+.05*v),-.242-.17*v,-.041-.131*v,.023],[k*(.197+.036*cos(j)),-.36-.24*v,-.082-.135*v,.003]],8)
  }
  for(let j=-7;j<=7;j++)lock(head,j%3?hair:light,[[.016*j,.293,-.064,.026],[.022*j,.158,-.138,.043],[.021*j,-.09,-.199,.04],[.027*j,-.35,-.18,.027],[.021*j,-.61+.04*sin(j),-.25,.003]])
  for(let k of [-1,1])for(let j of [-1,1])lock(head,0xffecbb,[[0,.174,.162,.006],[k*.046,.212+.012*j,.161,.006],[k*.108,.22,.132,.006],[k*.156,.209+.02*j,.077,.005],[k*.187,.23,0,.003]])
  ball(head,0x8eddda,0,.187,.17,.012,.024,.009,9)
  return
 }
 for(let j=0;j<24;j++){
  const a=2*PI*j/24,front=Math.max(cos(a),0),v=.018*sin(j*7.4+i*3)
  const y=.063+.168*front+.021*sin(j*8+i)+(old?.044:0)
  const pt=(angle,r,h,w)=>[r*sin(angle),h,r*cos(angle)-.016,w]
  lock(head,j%4?hair:light,[pt(a,.052,.326,.035),pt(a+.2,.113,.314+v,.043),pt(a+.22,.169,.235+v+.03*front,.041),pt(a-.012,.174,y+.036,.034),pt(a-.13,.17,y,.022),pt(a-.18,.149,y+.009,.004)],6)
 }
}
function traveller(m,i,party){
 const h=m.getObjectByName('Head'),torso=m.getObjectByName('Torso'),cape=m.getObjectByName('Cape')
 face(h,i);h.scale.multiplyScalar([1.02,1.05,.98,.97,1][i])
 const [hair,,eye,vest,coat]=looks[i]
 m.traverse(o=>{
  if(!o.isMesh||!/woven coat|waistcoat|wool cloak/.test(o.material.name))return
  o.material=o.material.clone()
  o.material.color.setHex(/waistcoat/.test(o.material.name)?vest:/wool cloak/.test(o.material.name)?wool:coat)
 })
 if(cape&&party)cape.clear()
 for(const k of [-1,1]){
  lock(torso,coat,[[.148*k,.211,.086,.048],[.115*k,.147,.149,.034],[.086*k,.054,.157,.023],[.092*k,-.164,.148,.017]])
  lock(torso,ivory,[[.107*k,.241,.094,.021],[.059*k,.184,.156,.021],[.038*k,.142,.164,.003]])
  const leg=m.getObjectByName(k>0?'ShinR':'ShinL')
  for(let j=-2;j<=2;j++)ball(leg,0xe9a878,.029*j,-.266,.183-.01*Math.abs(j),.018,.024,.031,6)
  for(let j=-2;j<=2;j++)ball(leg,hair,.027*j,-.168,.105,.021,.017,.027,6)
 }
 for(let j=0;j<5;j++)ball(torso,gilt,0,.102-j*.048,.17,.011,.011,.008,7)
 if(i===4){
  for(let k of [-1,1])ball(torso,0x446142,k*.033,.161,.18,.041,.029,.018)
  for(let j=0;j<=12;j++)ball(torso,gilt,.014*j,-.046-.065*sin(PI*j/12),.168-.034*j/12,.008,.008,.008,5)
 }else if(!party){
  lock(torso,0x543621,[[-.197,.222,.085,.026],[-.132,.134,.153,.022],[.052,-.051,.179,.02],[.18,-.165,.121,.022]])
  ball(torso,0x93be7e,.05,.14,.191,.019,.041,.012).rotation.z=-.57
  if(i===1){
   rod(torso,0x975639,[-.218,.131,-.209],[.218,.131,-.209],.092,10)
   for(const k of [-1,1])rod(torso,0x533021,[.13*k,.131,-.209],[.157*k,.131,-.209],.097)
  }
 }
}
function queen(m,i){
 const arwen=i===9
 const torso=m.getObjectByName('Torso'),h=m.getObjectByName('Head')
 const drop=[]
 m.traverse(o=>{if(o.isMesh&&!/skin|Head/.test(o.material.name))drop.push(o)})
 for(const o of drop)o.removeFromParent()
 face(h,arwen?9:5);h.scale.set(.71,.824,.71);h.position.y=.338
 if(arwen||i===13){
  h.scale.set(.553,.642,.55)
  h.position.y=.328
  torso.scale.set(.83,1,.87)
  for(const k of [-1,1]){
   const side=k>0?'R':'L'
   const wrist=m.getObjectByName('Forearm'+side)
   wrist.scale.set(.77,1,.79)
   const hand=m.getObjectByName('Hand'+side)
   hand.scale.multiplyScalar(.79)
   for(let j=0;j<3;j++)lock(h,arwen?0x39201d:0xc08b48,
    [[k*(.112+.014*j),.24,-.086,.043],[k*(.145+.011*j),.057,-.114,.047],
     [k*(.168+.016*j),-.227,-.121,.046],[k*(.177+.021*j),-.458,-.155,.032],
     [k*(.15+.018*j),-.6+.036*j,-.164,.003]],8)
  }
 }
 if(arwen){
  for(let k of [-1,1]){
   for(let j=0;j<5;j++){
    const w=j*.008
    lock(h,j%2?0x402120:0x24171b,[[k*.039,.316,.074,.039],[k*.146,.24,.079,.041],[k*(.156+w),.069,.094-w,.038],[k*(.159+w),-.093,.11-w,.036],[k*(.138+w),-.279,.161-w,.031],[k*(.153+w),-.424,.218-w,.006]],8)
   }
   for(let j=0;j<4;j++)lock(h,0xf7e9d3,[[k*.111,.213,.156,.009],[k*(.159+j*.021),.247+j*.024,.093,.013],[k*(.176+j*.018),.243+j*.039,.014,.002]],6)
  }
  ball(h,0x53bbbc,0,.194,.184,.016,.031,.012)
 }
 const skirt=m.getObjectByName('Skirt')
 if(arwen||i===13)skirt.scale.set(.64,1,.7)
 if(arwen){
  // Narrow pleated overskirt, embroidered split panels and a fitted belt.
  form(torso,0xc0a46c,[[-.018,.147,.129],[.008,.143,.125],[.027,.148,.128]],32)
  for(const k of [-1,1]){
   lock(skirt,0xe5cd9c,[[k*.043,.026,.14,.006],[k*.095,-.18,.172,.007],[k*.196,-.366,.19,.008],[k*.283,-.62,.198,.009]])
   lock(skirt,0x4c837e,[[k*.081,.026,.105,.012],[k*.139,-.18,.133,.013],[k*.236,-.366,.151,.014],[k*.32,-.62,.155,.016]])
  }
 }
 form(skirt,arwen?0x659b97:i===13?0xb1baa0:0xe3d3bb,[[-.642,.412,.32,-.081],[-.59,.399,.314,-.077],[-.387,.318,.246,-.052],[-.12,.207,.178],[.048,.149,.132],[.111,.13,.108]],48,.072,12)
 form(skirt,0xd6b775,[[-.636,.419,.325,-.08],[-.619,.414,.325,-.08]],48,.072,12)
 form(torso,arwen?0x94cfc3:0xe3d7c0,[[-.105,.164,.142],[0,.132,.115],[.148,.175,.14],[.213,.213,.119],[.26,.128,.104],[.306,.058,.065]],24,.024)
 for(let k of [-1,1]){
  const arm=m.getObjectByName('UpperArm'+(k>0?'R':'L')),wrist=arm.getObjectByName('Forearm'+(k>0?'R':'L'))
  form(arm,ivory,[[-.24,.048,.048],[-.129,.054,.054],[.018,.085,.081],[.05,.04,.041]],16,.033)
  form(wrist,arwen?0x77aaa6:0xdcc8aa,[[-.254,.109,.115,-.044],[-.151,.075,.079,-.02],[.018,.051,.05]],24,.092)
  form(wrist,0xe9c476,[[-.251,.112,.118,-.044],[-.24,.11,.116,-.044]],24,.09)
  lock(torso,0xdfba72,[[k*.146,.22,.081,.007],[k*.073,.148,.127,.009],[0,.108,.15,.004]])
  for(let j=1;j<6;j++)ball(torso,0xffecad,k*.021*j,.116+.015*j,.145-.007*j,.009,.015,.007)
 }
 ball(torso,0x77b7b6,0,.103,.154,.023,.034,.012)
}
export function portrait(source,i,party=false,scan=false){
 let variants=presets.get(source)
 if(!variants)presets.set(source,variants=new Map())
 const key=i+'-'+party+'-'+(i===6&&scan)
 if(!variants.has(key)){
  const m=source.clone(true)
  if(i===7||i===8)elder(m,i===8)
  else if([5,9,13].includes(i))queen(m,i)
  else if(i>=10&&i<=12)elder(m,false,i)
  else if(i===6){
   const torso=m.getObjectByName('Torso')
   const remove=[],skin=0xa18e7c
   m.traverse(o=>{if(o.isMesh){
    remove.push(o)
   }})
   remove.forEach(o=>o.removeFromParent())
   if(scan)m.getObjectByName('Head').clear()
   else face(m.getObjectByName('Head'),6)
   form(torso,skin,[[-.14,.154,.124],[-.042,.122,.086],[.063,.138,.11],[.16,.193,.147],[.215,.226,.116],[.264,.123,.093],[.349,.069,.06]])
   form(torso,0x5d483a,[[-.202,.208,.153],[-.103,.181,.134],[-.034,.148,.111]],30,.112,8)
   for(let j=-3;j<=3;j++)lock(torso,j%2?0x715c47:0x514339,[[j*.036,-.065,.101,.036],[j*.044,-.18,.122,.04],[j*.05,-.29+.042*sin(j*4),.143,.002]])
   for(const k of [-1,1]){
    const s=k>0?'R':'L'
    const thigh=m.getObjectByName('Thigh'+s),shin=m.getObjectByName('Shin'+s),hand=m.getObjectByName('Hand'+s)
    thigh.position.x=k*.09
    form(thigh,skin,[[-.23,.039,.043],[-.178,.051,.052],[-.114,.061,.069,.008],[-.071,.066,.077,.012],[.014,.074,.066],[.077,.049,.043]])
    ball(shin,0x9b826f,0,0,.012,.052,.058,.057,12)
    ball(shin,skin,0,-.008,.049,.034,.036,.027,10)
    ball(shin,skin,.009*k,-.245,0,.038,.042,.038)
    form(shin,skin,[[-.272,.029,.026],[-.181,.038,.044],[-.108,.051,.068,-.021],[.003,.046,.056]])
    ball(shin,skin,0,-.26,.048,.055,.043,.111)
    ball(hand,skin,0,-.045,.01,.042,.073,.038)
    for(let n=-2;n<=2;n++){
     const x=n*.017
     ball(shin,skin,x,-.276,.162-.011*n*k,.014,.016,.044)
     lock(hand,skin,[[x,-.064,.024,.013],[x*1.28,-.135+.007*n*n,.046,.011],[x*1.17,-.16+.008*n*n,.067,.005]],5)
    }
    ball(m.getObjectByName('Forearm'+s),skin,0,0,0,.042,.041,.045,12)
    ball(m.getObjectByName('UpperArm'+s),skin,-.029*k,0,-.011,.083,.068,.072,12)
    ball(torso,0x998875,.119*k,.206,-.051,.108,.092,.088)
    lock(torso,0xb09b85,[[k*.006,.187,.129,.009],[k*.126,.221,.113,.011],[k*.193,.223,.065,.004]],7)
    lock(hand,skin,[[k*.029,-.019,.012,.023],[k*.057,-.058,.021,.016],[k*.066,-.087,.061,.006]])
    form(m.getObjectByName('UpperArm'+s),skin,[[-.242,.038,.041],[-.178,.045,.044],[-.079,.058,.057],[.022,.069,.073],[.063,.039,.039]])
    form(m.getObjectByName('Forearm'+s),skin,[[-.239,.034,.035],[-.094,.046,.052],[.008,.039,.041]])
    for(let j=0;j<3;j++)lock(torso,0x9e8e77,[[.026*k,.137-.029*j,.147,.005],[.124*k,.155-.032*j,.111,.007],[.15*k,.171-.036*j,.086,.002]])
   }
   torso.scale.set(.82,1.02,.83)
   m.getObjectByName('Cape')?.clear()
   for(const k of ['L','R'])m.getObjectByName('UpperArm'+k).scale.y=1.32
  }else traveller(m,i,party)
  variants.set(key,m)
 }
 return variants.get(key)
}

// The council elder keeps the game's speaking and hand joints. Long panels
// hang from the waist. Finer hair follows a separate, delayed pivot.
function elder(m,watch=false,i=7){
 const chest=m.getObjectByName('Torso'),head=m.getObjectByName('Head'),drop=[]
 m.traverse(o=>{if(o.isMesh&&!(o.parent.name.startsWith('Hand')||o.parent.name.startsWith('Shin')))drop.push(o)})
 drop.forEach(o=>o.removeFromParent())
 const coat=i===10?0x733624:i===11?0x315238:i===12?0x1b1920:watch?0xded8ca:0x65303b,trim=i===12?0x494453:watch?0xa08d65:0xc8a062,silk=i===12?0x28222e:watch?0xaaa396:0x283947,silver=0xcfd7d2,skin=0xdd9e7d
 const hem=group(m,0,.662,0);hem.name='Panels'
 form(hem,coat,[[-.597,.267,.252,-.024],[-.556,.266,.244,-.023],[-.32,.216,.194,-.034],[-.19,.199,.17],[-.06,.179,.146],[.112,.157,.119]],48,.061,11)
 for(let y of [-.566,-.534])form(hem,trim,[[y,.271,.256,-.023],[y+.011,.27,.255,-.023]],48,.06,11)
 form(chest,coat,[[-.167,.194,.142],[-.069,.167,.125],[.031,.163,.124],[.163,.208,.139],[.227,.223,.107],[.269,.153,.101],[.291,.083,.073]],28,.021)
 form(chest,skin,[[.24,.071,.068],[.347,.064,.061]])
 form(chest,silk,[[-.089,.179,.14],[-.023,.174,.139]])
 for(let y of [-.092,-.027])form(chest,trim,[[y,.18,.142],[y+.008,.18,.142]])
 for(const k of [-1,1]){
  const side=k>0?'R':'L',arm=m.getObjectByName('UpperArm'+side),cuff=m.getObjectByName('Forearm'+side)
  form(arm,coat,[[-.242,.062,.069],[-.114,.077,.078],[.015,.089,.094],[.063,.053,.056]],20,.044)
  form(cuff,silk,[[-.254,.081,.096,-.024],[-.198,.074,.089,-.015],[-.058,.072,.076],[.028,.063,.064]],20,.062)
  for(let y of [-.22,-.19])form(cuff,trim,[[y,.081,.094,-.015],[y+.009,.081,.093,-.015]],20,.062)
  lock(chest,silk,[[k*.114,.247,-.03,.084],[k*.159,.24,.084,.066],[k*.08,.147,.136,.054],[k*.028,.073,.137,.037],[0,-.024,.133,.02]],10)
  lock(chest,trim,[[k*.17,.25,.139,.01],[k*.093,.148,.191,.008],[k*.047,.071,.173,.007],[k*.016,-.024,.14,.003]])
  lock(hem,silk,[[k*.021,.066,.137,.02],[k*.042,-.106,.156,.043],[k*.048,-.324,.157,.052],[k*.074,-.565,.215,.065]])
  lock(hem,trim,[[k*.031,.064,.156,.006],[k*.062,-.104,.196,.007],[k*.072,-.324,.206,.007],[k*.103,-.556,.274,.009]])
  for(let j=0;j<6;j++){
   const y=.226-.021*j
   ball(chest,j%2?trim:silver,k*(.138-.015*j),y,.161+.024*sin(j*.55),.009,.021,.005,8).rotation.z=k*.78
  }
 }
 ball(chest,trim,0,.061,.174,.033,.044,.013)
 ball(chest,0x326364,0,.062,.185,.022,.033,.011)
 face(head,7);head.scale.set(.65,.78,.72);head.position.y=.343
 if(watch){
  for(let j=-8;j<=8;j++){
   const x=j*.014
   lock(head,j%3?0xd7d1c2:0xada79e,[[x,.048,.117-.46*Math.abs(x),.021],[x*.91,-.04,.162,.026],[x*.72,-.183,.225,.022],[x*.31,-.403+Math.abs(x),.255,.003]])
  }
  for(let k of [-1,1])lock(head,0xcac9c5,[[.022*k,.173,.161,.012],[.095*k,.191,.146,.014],[.142*k,.177,.118,.002]])
  ball(head,0xb9bbb7,0,.229,-.039,.177,.13,.154,16)
 }
 const hair=group(head,0,.215,-.071);hair.name='Tresses'
 for(let j=-11;j<=11;j++){
  const x=j*.014
  lock(hair,i===10?0xac9671:i===11?0xac7131:watch?(j%4?0xc9c4bb:0x918e86):j%4?0x312123:0x614136,[[.5*x,.062,-.023,.019],[x,0,-.055,.032],[1.06*x,-.169,-.117,.035],[1.14*x,-.34,-.129,.031],[1.44*x,-.505,-.142,.022],[1.39*x,-.62+.051*sin(3*j),-.163,.002]],8)
 }
 for(const k of [-1,1]){
  for(let j=0;j<10;j++){
   const t=j/10
   lock(head,i===10?0xd5c59d:i===11?0xaa7539:watch?(j%4?0xc9c4bb:0x918e86):j%4?0x322021:0x694035,[[k*.023,.307,.076-.1*t,.024],[k*.119,.291,.106-.17*t,.032],[k*.157,.221,.054-.136*t,.036],[k*.161,.118,.018-.122*t,.023],[k*.144,.025,-.06-.097*t,.007]],8)
  }
  if(watch||i>=10)continue
  lock(head,skin,[[k*.151,.098,.012,.03],[k*.186,.148,-.017,.036],[k*.234,.206,-.037,.001]],9)
  for(const d of [-1,1])lock(head,silver,[[0,.193,.154,.006],[k*.046,.222+.014*d,.154,.006],[k*.119,.205+.009*d,.123,.005],[k*.17,.18,.054,.006],[k*.184,.192,-.026,.003]],8)
 }
 if(!watch&&i===7)ball(head,0x658f98,0,.2,.159,.011,.015,.008,9)
}
