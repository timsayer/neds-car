import {libraryPerson} from './cast-library.js'
import {clone as cloneRig} from 'three/addons/utils/SkeletonUtils.js'
import {boromir,captainKey} from './boromir.js'
import {captain} from './captains.js'
import {winged} from './flights.js'
import {guideFace,ancient,ranger} from './workshop.js'
import {portrait,keys} from './portraits.js'
import {whiteRider} from './white-rider.js'
import {gandalf} from './gandalf.js'
import {runnerModel} from './travellers.js'
import {raceHorse,mantle,iron,cavalry} from './mount.js'
import * as T from 'three'
import {actor} from './actors.js'
import {group,ball,box,cone,halo,glow,rod,ring,bake,V,merge,anchor,mat,model} from './kit.js'
import {at,frame,ease,clamp,PI,TAU,windowed,mix} from './route.js'
import {RiderEncounter} from './riders.js'
import {labourer} from './wild.js'
const {sin,cos}=Math
const mounts=new Map()
export const friends=['young-traveller','gardener','lantern-keeper','fiddler']
const roster={theoden:'birthday-host',eomer:'birthday-host',eowyn:'iris',grima:'birthday-host',aragorn:'lantern-keeper',watcher:'birthday-host',elder:'birthday-host',wizard:'grey-wanderer',host:'birthday-host',tom:'rowan',goldberry:'iris',bearer:friends[0],friend:friends[1],
 keeper:friends[2],music:friends[3],warden:'lantern-keeper',lady:'iris',king:'birthday-host',guide:'fiddler',scout:'gardener',guard:'young-traveller',captain:'fiddler',herald:'rowan'}
export const sides=[-1,1]
export function cast(ctx){
 const {root,g,site,models,anim,rand,stat}=ctx
 const person=(who,u,x,act='wave',scale=3.2,h=.12,face,base,extra=false)=>{
  const reviewed=!extra&&libraryPerson(ctx,who,u,x,act,scale,h,face,base)
  if(reviewed)return reviewed
  if(who==='wizard'&&ctx.id===10)scale=3.43
  if(who==='captain'&&(ctx.id===10||ctx.id===17)&&models[captainKey])return boromir(ctx,u,x,act,scale,h,face,base)
  if(who==='captain'&&models.strider)return captain(ctx,u,x,act,scale,h,face,base)
  if(who==='aragorn'&&models.strider)return ranger(ctx,u,x,act,scale,h,face,base)
  const suit=({legolas:'bow-v1',gimli:'axe-v2',eowyn:'shield-v1'})[who]
  const tailored=suit&&models[suit]
  const key=({legolas:'lantern-keeper',gimli:'fiddler'})[who]||roster[who]||who
  const local=(ctx.id===1||ctx.id===6)&&who!=='bearer'&&who!=='wizard'
  const departing=ctx.id===10&&act==='run'&&!base
  const white=who==='wizard'&&ctx.id>=19?whiteRider(models.white):null
  const wizard=white?{body:white.body,sample:(clip,t,normalised=false)=>{
   const length=models.white.animations.find(a=>a.name===clip).duration
   white.seek(clip,normalised?Math.min(.99999,t):t%length/length)
  }}:who==='wizard'?gandalf(models[key]):null
  const queen=who==='eowyn'||who==='lady'&&[15,35,36,38].includes(ctx.id)
  const traveller=({theoden:10,eomer:11,grima:12,eowyn:13})[who]??(who==='watcher'?8:who==='elder'?7:queen?(ctx.id===35?9:5):who==='guide'?6:keys.includes(who)||['bearer','friend','music','keeper','host'].includes(who)?keys.indexOf(key):-1)
  const source=wizard?null:departing?runnerModel(models,key):local&&models['festive-'+key]||models[key]
  const p=base??site(u,x,h),body=tailored?cloneRig(tailored):wizard?.body??actor(traveller<0?source:portrait(source,traveller,local,!!models.scout))
  // The new bind poses use metres. Preserve the height and hand reach of
  // the shot, including the strike points animated in arena coordinates.
  if(tailored){
   body.userData.workshop=suit
   scale*=who==='gimli'?1.15:who==='eowyn'?.83:.882
   for(const m of body.children)if(m.isSkinnedMesh)m.frustumCulled=false
  }
  p.add(body);body.scale.setScalar(scale)
  body.rotation.y=face??(-Math.sign(x)*.57)
  const bones={}
  body.traverse(j=>{
   if(j.name)bones[j.name]=[j,j.rotation.clone()]
   if(j.isMesh&&!wizard&&!tailored){j.castShadow=true;j.frustumCulled=true}
  })
  const pose=(name,x,y=0,z=0)=>{
   const b=bones[name];if(b)b[0].rotation.set(b[1].x+x,b[1].y+y,b[1].z+z,'YXZ')
  }
  const phase=rand(0,TAU),accent={warden:0x254437,captain:0x2d4b73,king:0x86422a,lady:0xf2e8d1,guard:0x414363,scout:0x33503e,herald:0x8c632e}[who]
  const joint=name=>bones[name]?.[0]||body
  const grip=group(joint('HandR'))
  if(traveller===6&&models.scout)guideFace(ctx,joint('Head'))
  if(accent&&!departing&&!queen){
   const cape=group(body,0,.28,-.15)
   cone(cape,accent,0,.39,-.06,.38,.213,.79,11).scale.z=.58
   ball(cape,accent,0,.76,.08,.356,.122,.226)
   ball(cape,0xe4ad47,.07,.73,.285,.056,.058,.034)
   if(who==='king'||who==='lady'){
    ring(body,0xe9b740,0,1.335,0,.214,.029).rotation.x=PI/2
    for(let i=0;i<7;i++)cone(body,0xffcf65,.204*sin(i*.897),1.399,.204*cos(i*.897),.063,0,i%2?.14:.22,5)
   }
   if(['guard','warden','captain'].includes(who)){
    const shield=group(joint('HandL'),0,-.011,.13)
    cone(shield,accent,0,0,0,.29,.27,.075,14).rotation.x=PI/2
    ring(shield,0xcfa460,0,0,.047,.273,.019)
    ball(shield,0xd9a347,0,0,.056,.085,.085,.064)
    box(grip,0xf1c486,0,.068,0,.33,.048,.043);cone(grip,0xe3f3fa,0,.5,0,.068,.01,.82,5)
   }
  }
  const role={p,body,tailored:!!tailored,pose,joint,grip,act,sample:wizard?.sample}
  if(traveller>=0)body.userData.portrait=traveller
  anim.push((progress,t,dt,cam,s)=>{
   const dist=g.start+u*g.len-s
   if(!base)p.visible=Math.abs(dist)<102
   if(!p.visible)return
   if(wizard){
    if(white){
     if(role.act==='wave')wizard.sample('Greeting',ease(u-.24,u+.038,progress),true)
     else if(role.act==='raise')wizard.sample('StaffRaise',ease(u-.204,u+.024,progress),true)
     return
    }
    const clip={wave:'Greeting',raise:'StaffRaise',bow:'Read',sit:'Cart',run:'Run'}[role.act]||'Idle'
    if(![10,11,12,13,14].includes(ctx.id)&&!(ctx.id===1&&role.act==='idle'))wizard.sample(clip,t+phase)
    return
   }
   if(traveller>=0){
    const blink=Math.min(1,Math.abs((t+phase)%3.62-.11)*14)
    for(const name of ['EyeL','EyeR'])if(bones[name])joint(name).scale.y=(.08+.92*blink)*(queen||traveller>=7?.8:traveller===6?1.46:1)
    pose('Cape',.055+.048*sin(t*4+phase),.04*sin(t*3+phase))
   }
   const b=t*4+phase,d=sin(b),bounce=role.act==='dance',running=role.act==='run',wave=role.act==='wave'
   body.position.y=(bounce?.091*Math.abs(sin(b*1.55)):running?.075*Math.abs(sin(t*9+phase)):0)*scale
   pose('Torso',.027*cos(b),.11*sin(b*.52),bounce?.17*d:.037*d)
   pose('Head',.08*cos(b*.75),.21*sin(b*.53),-.04*d)
   for(const a of sides){
    const lr=a>0?'L':'R',v=sin((running?9:5.8)*t+phase)*a
    pose('UpperArm'+lr,running?v*.74:bounce?-.75:-.12,0,a*(wave&&a<0?-1.91-.28*sin(b*1.46):bounce?1+.59*v:.14+.06*v))
    pose('Forearm'+lr,wave&&a<0?-.68:running?-.93:-.34,0,a*(wave&&a<0?-.85:.08))
    pose('Thigh'+lr,running?-.67*v:bounce?-.36*v:0)
    pose('Shin'+lr,running?.68*Math.max(0,v):bounce?.31*Math.max(0,v):0)
   }
   if(role.act==='raise'){pose('UpperArmR',-2.45+.09*d,0,-.37);pose('ForearmR',-.17)}
   if(role.act==='kneel'){pose('Torso',.62);pose('ThighR',-1.3);pose('ShinR',1.4);body.position.y=-.37*scale}
   if(role.act==='bow')pose('Torso',.48+.24*cos(b*.5))
   if(role.act==='crouch'){pose('Torso',.79);pose('ThighR',-1.05);pose('ThighL',-1.05);body.position.y=-.41*scale}
   if(role.act==='sit')for(let k of ['L','R']){pose('Thigh'+k,-1.35);pose('Shin'+k,1.27);pose('UpperArm'+k,-.47)}
  })
  return role
 }
 const party=(u,k,count=4,act='wave',scale=2.65,h=.04,crowd=false)=>{
  const list=[]
  for(let i=0;i<count;i++)list.push(person(friends[i%4],u+(i-(count-1)/2)*2.91/g.len,k*(9.42+1.56*(i%2)),act,scale,h,undefined,undefined,crowd||i>=4))
  return list
 }
 function horse(u,x,scale=2,kind='shadow',yaw=0){
  // One skinned draw per mount, shared topology. Keep independent hip,
  // knee, tail and cloak joints for every rider on the river and battlefield.
  const a=site(u,x),key=kind+(kind==='rider'?Math.sign(x):'')
  a.rotation.y+=yaw
  if(!mounts.has(key)){
   const r=new RiderEncounter(new T.Group(),0)
   raceHorse(r,kind)
   if(kind==='rider'){
    r.cape.material=new T.MeshStandardMaterial({color:x<0?0x3e613b:0x624531})
    cavalry(r.rider,Math.sign(x))
    rod(r.rider,0x613c24,[.49,.15,.24],[.49,2.79,.24],.037)
    cone(r.rider,0xfde8ab,.49,2.82,.24,.097,0,.46)
    box(r.rider,x<0?0x28704b:0xba3b24,.49,2.28,-.13,.057,.34,.72)
   }
   if(kind!=='shadow'){
    const coat=new T.MeshStandardMaterial({color:kind==='bare'?0x7d4124:x<0?0x5e3726:0x986040})
    r.body.traverse(o=>{if(o.material?.color?.getHex()===0x211e23)o.material=coat})
   }
   for(const name of ['body','rider','head','tail','cape'])r[name].name=name
   for(let [j,leg] of r.legs.entries()){leg.hip.name='hip'+j;leg.knee.name='knee'+j}
   mounts.set(key,r)
  }
  const template=mounts.get(key),root=actor(template.root)
  const joint=name=>root.getObjectByName(name)
  const r={root,body:joint('body'),rider:joint('rider'),head:joint('head'),tail:joint('tail'),cape:joint('cape')||new T.Group(),shadow:{},
   legs:template.legs.map(({phase},j)=>({phase,hip:joint('hip'+j),knee:joint('knee'+j)})),gait:template.gait}
  a.add(root);root.scale.setScalar(scale)
  const phase=rand(0,6)
  const wind=kind==='bare'||kind==='white'?null:mantle(r.rider,kind==='shadow'?0x232234:x<0?0x28563a:0x654738)
  anim.push((progress,t)=>{
   r.gait(t+phase,kind==='bare'?.73:1)
   if(wind)wind(t+phase)
  })
  return {p:a,r}
 }
 const march=(u,k,amount=5,colour=0x403445)=>{
  const unit=site(u,k*13),parts=group(unit)
  for(let i=0;i<amount;i++){
   const a=group(parts,k*(i%3)*2.45,-.17,Math.floor(i/3)*3.3)
   cone(a,colour,0,1.15,0,1,.58,2.55,7)
   ball(a,0x655854,0,2.95,0,.6,.68,.62)
   cone(a,0x31323a,0,3.41,0,.76,.12,.61,7)
   rod(a,0x342118,[.77,.12,.34],[1.04,5.6,.24],.073)
   cone(a,0xd3dad6,1.04,5.55,.24,.176,.01,.81)
   cone(a,0x926b49,-.58,1.88,.64,.84,.85,.24,9).rotation.x=PI/2
   ball(a,0xb2ad91,-.58,1.88,.81,.18,.18,.125)
  }
  bake(parts);anim.push((v,t)=>{parts.position.y=.09*sin(t*9);parts.position.z=6*sin((v-u)*6)})
  return unit
 }
 function ent(u,x,scale=1,tree=true){
  if(tree&&models.elderwood&&[19,22].includes(ctx.id))return ancient(ctx,u,x,scale)
  const station=g.start+g.len*u
  const subtree=group(root),perform=labourer(subtree,tree,station,x,ctx.id===19)
  const p=subtree.children[0];p.scale.setScalar(scale);p.rotation.y+=-Math.sign(x)*.44
  anim.push((v,t)=>perform({s:station+(v-u)*(ctx.id===22?1020:646),time:t}))
  return p
 }
 const bird=(u,k,light)=>winged(ctx,u,k,light)
 Object.assign(ctx,{person,party,horse,march,ent,bird})
}
