import {collection,owned,prizes,vehicles,guests} from './collection.js';
import {features,trimDesign,nick,JESSE} from './courses.js';
import {SANTA} from './santa.js';
const $=id=>document.getElementById(id);
const el=(type,text='',cls='')=>{const n=document.createElement(type);n.className=cls;n.textContent=text;return n};
const animals=['Lion','Fox','Giraffe','Panda','Koala','Tiger','Rabbit','Bluebird','Raccoon','Otter','Bear','Cat','Elephant','Meerkat'];
const teams=['Japan','Ghana','Norway','India','Brazil','Morocco','Kenya','Italy','North Pole','Jesse’s Web City'];
const bio=i=>animals[i]||teams[i-20]||'Racing driver';
const gates=['heads','motors'];
const tabs=[...gates,'paintShop','wallet'];
const target=(progress,p)=>p.key==='web'?'Win Jesse’s Web City · '+progress.web+'/3':
 p.key==='santa'?'Beat Santa in a solo race':progress.laps+' / '+p.goal+(p.goal===1?' lap':' laps');
const nextCar=g=>vehicles.find(p=>g.laps<p.goal);
const valid=s=>typeof s==='string'&&/^[a-f0-9]{32}$/.test(s);
const lock='<svg aria-hidden="true"><use href="#lockIcon"/></svg>';
export function workshop({driver,local,save,setName,league,api,race}){
 let profile,tab,preview,info,opened=false,storageOK=true,status='',revision=0;
 const message=s=>$('garageMessage').textContent=s;
 const remember=()=>{
  const list=local('profiles',[]);
  if(!Array.isArray(list))return [driver.secret];
  const keys=Array.from(new Set(list.filter(valid)));
  if(!keys.includes(driver.secret)){keys.push(driver.secret);save('profiles',keys)}
  return keys
 };
 function init(){
  const key=driver.secret;
  storageOK=true;
  profile=collection(local('progress.'+key,null),s=>{
   const result=save('progress.'+key,s);
   if(key===driver.secret)storageOK=result
  });
  const totals=profile.totals();
  for(const i of [0,1])if(!owned(totals,i,driver.design[i]))driver.design[i]=0;
  remember();save('alias.'+key,driver.name);info=null;status='';revision++
 }
 init();
 function edit(){
  preview=null;
  save('look.'+driver.secret,driver.design);
  api.remodel();
  if(opened)refresh()
 }
 // Locked previews never enter driver.design, storage, or an online join.
 function leavePreview(){
  if(preview){preview=null;api.remodel()}
 }
 function previewItem(slot,id){
  const progress=profile.totals();
  if(!owned(progress,slot,id)){
   preview=driver.design.slice();preview[slot]=id;
   api.remodel(preview);refresh()
  }else{
   driver.design[slot]=id;edit()
  }
 }
 function populate(slot){
  const list=$(slot?'vehicles':'roster');
  const ids=slot?Array.from({length:10},(_,i)=>i):[28,29,...Array.from({length:8},(_,i)=>20+i),...Array.from({length:20},(_,i)=>i)];
  const columns=slot?2:5,rows=ids.length/columns;
  for(const id of ids){
   const title=features[slot][id+1];
   const b=el('button'),img=el('i'),text=el('span',title),label=el('small'),tag=el('em');
   b.dataset.id=id;b.title=slot?title:title+' · '+bio(id);
   img.style.backgroundPosition=(id%columns*100/(columns-1))+'% '+(Math.floor(id/columns)*100/(rows-1))+'%';
   tag.innerHTML=lock;
   b.append(img,text,label,tag);
   b.onclick=()=>previewItem(slot,id);
   list.append(b)
  }
 }
 populate(0);populate(1);
 function refresh(){
  const progress=profile.totals(),look=preview||driver.design;
  const slot=gates.indexOf(tab),car=features[1][look[1]+1],who=features[0][look[0]+1];
  const list=slot===0?$('roster'):$('vehicles');
  const count=$('shelfCount'),next=nextCar(progress);
  if(slot>=0){
   let available=0;
   for(const b of list.children){
    const id=+b.dataset.id,p=prizes.find(p=>p.slot===slot&&p.id===id);
    const locked=!owned(progress,slot,id),selected=look[slot]===id;
    if(!locked)available++;
    b.setAttribute('aria-pressed',!locked&&selected);
    b.classList.toggle('peek',selected&&locked);b.classList.toggle('locked',locked);
    b.querySelector('em').hidden=!locked;
    const label=b.querySelector('small');
    label.textContent=locked?(slot?p.goal+(p.goal===1?' lap':' laps'):id===28?'Beat Santa':progress.web+'/3 wins'):
     slot?(selected?'Equipped':'Ready'):id>=20&&id<28?bio(id):'';
    b.setAttribute('aria-label',b.title+(locked?' · Locked · '+target(progress,p):''))
   }
   count.textContent=available+' / '+list.children.length+' owned'
  }else count.textContent=progress.laps+(progress.laps===50?'+':'')+(progress.laps===1?' lap':' laps');
  const prize=preview&&prizes.find(p=>p.slot===slot&&p.id===look[slot]);
  $('modelName').textContent=slot===0?who:car;
  $('modelDetail').textContent=prize?'Locked · '+target(progress,prize):
   slot===0?bio(look[0])+' · '+car:tab==='wallet'?(next?'Next up · '+next.name+' at '+next.goal+(next.goal===1?' lap':' laps'):'All vehicles unlocked!'):who+' · #'+look[11]+' · '+features[2][look[2]+1];
  $('spec').classList.toggle('locked',!!prize);
  $('tryRace').hidden=!prize;
  if(prize){
   $('tryRace').textContent=prize.track===JESSE?'Web City':prize.track===SANTA?'Race Santa':'Race';
   $('tryRace').onclick=()=>race(prize.track??api.track())
  }
  if(tab==='wallet')rewards(progress);
 }
 function kit(){
  $('kit').replaceChildren();
  features.forEach(([feature,...values],i)=>{
   if(!i)return;
   const label=el('label',feature),s=el('select');
   values.forEach((name,j)=>{
    if(i===1&&!owned(profile.totals(),1,j))return;
    if(i===2&&j>=8&&driver.design[2]!==j&&!(profile.paints&(j===8?1:2)))return;
    s.append(new Option(name,j))
   });
   s.value=driver.design[i];s.onchange=()=>{driver.design[i]=+s.value;edit()};
   label.append(s);$('kit').append(label)
  })
 }
 function rewards(g){
  $('activeProfile').textContent=driver.name||'My driver';
  $('syncState').textContent=status;
  const next=nextCar(g),goals=$('milestones');goals.replaceChildren();
  for(const p of [next||vehicles.at(-1),...guests]){
   const done=owned(g,p.slot,p.id);
   const row=el('button'),name=el('b',p.name),score=el('span',done?'✓ Unlocked':target(g,p)),bar=el('i');
   bar.style.width=100*Number(g[p.key])/p.goal+'%';
   row.append(name,score,bar);row.onclick=()=>select(gates[p.slot],p);
   goals.append(row)
  }
  $('profileList').replaceChildren(...remember().map((key,i)=>{
   const label=key===driver.secret?driver.name:local('alias.'+key,'');
   return new Option((i+1)+' · '+(label||'Driver'),i,false,key===driver.secret)
  }));
  $('balance').textContent=info?info.coins+' coins  ·  '+info.all.pts+' pts  ·  '+info.all.laps*10+' XP':'Connect to check your balance';
  for(const i of [8,9]){
   const own=profile.paints&(i===8?1:2),b=$('buy'+i);
   b.disabled=!own&&!info;
   b.textContent=features[2][i+1]+'  ·  '+(own?'Equip':'25 coins');
   b.onclick=async()=>{
    b.disabled=true;
    if(!own&&!await sync({action:'buy',colour:i})){b.disabled=false;return}
    if(!(profile.paints&(i===8?1:2)))return;
    driver.design[2]=i;edit();message('Paint equipped')
   }
  }
 }
 function select(id,p){
  leavePreview();tab=id;message('');
  tabs.forEach((x,i)=>{
   $(x).setAttribute('aria-pressed',x===id);
   $(['people','vehicles','kit','shop'][i]).hidden=x!==id
  });
  if(id==='paintShop')kit();
  if(id==='wallet')sync(undefined,null,true);
  if(p)previewItem(p.slot,p.id);else refresh();
  const list=$('shelf');list.scrollTop=0;
  if(p){
   const card=list.querySelector('#'+(p.slot?'vehicles':'roster')+' button[data-id="'+p.id+'"]');
   const box=card.getBoundingClientRect(),area=list.getBoundingClientRect();
   if(box.bottom>area.bottom)list.scrollTop=box.top-area.top-(area.height-box.height)/2
  }
 }
 // Use the captured profile throughout a request so a late reply on a shared
 // tablet can't attach another child's results to the active driver.
 async function sync(extra,run,register=false){
  const account=profile,issued=++revision;
  const sent=extra||((account.pending||register)?account.request():{});
  status='Syncing…';
  if(opened&&tab==='wallet')$('syncState').textContent=status;
  try{
   const data=await league(sent);
   if(account!==profile)return false;
   const items=account.accept(data,sent);
   if(run&&items.length)run.wonItems=[...(run.wonItems||[]),...items];
   if(issued===revision){
    info=data;status=account.pending?'Waiting to sync':!storageOK?'Copy your key now':data.garage?'Synced':'Saved here'
   }
   if(opened){
    const slot=gates.indexOf(tab);
    if(preview&&owned(profile.totals(),slot,preview[slot]))leavePreview();
    refresh();if(tab==='paintShop'&&document.activeElement?.tagName!=='SELECT')kit()}
   if(run)api.refreshResult(run);
   return true
  }catch(e){
   if(account!==profile)return false;
   if(issued===revision)status=storageOK?'Saved here · Sync pending':'Save unavailable';
   if(opened&&tab==='wallet'){
    $('syncState').textContent=status;
    if(extra)message(e.message)
   }
   return false
  }
 }
 function activate(secret,data){
  if(!save('id',secret))return message('Allow browser storage to switch profiles');
  driver.secret=secret;setName(data.name||local('alias.'+secret,''));
  driver.design=trimDesign(local('look.'+secret,null));
  // Apply the transferred totals before validating any existing local design.
  if(data.garage){
   const c=collection(local('progress.'+secret,null),s=>save('progress.'+secret,s));
   c.accept(data)
  }
  init();edit();$('pilotName').value=driver.name;
  $('restoreKey').value=$('newProfile').value='';
  for(const id of ['transfer','familyProfiles','specials'])$(id).open=false;
  select('wallet');message('Now driving as '+(driver.name||'Driver'))
 }
 $('pilotName').oninput=e=>{setName(e.target.value);e.target.value=driver.name};
 $('profileList').onchange=e=>{
  const key=remember()[+e.target.value];
  if(valid(key)&&key!==driver.secret)activate(key,{})
 };
 $('addProfile').onclick=()=>{
  const name=nick($('newProfile').value);
  if(!name)return message('Choose a nickname first');
  if(remember().some(k=>local('alias.'+k,'')===name))return message('That driver is already on this device');
  activate(crypto.randomUUID().replaceAll('-',''),{name})
 };
 $('backup').onclick=async()=>{
  const secret=driver.secret;
  try{await navigator.clipboard.writeText(secret);message('Private key copied · Keep it safe')}
  catch{if(secret===driver.secret)prompt('Save privately',secret)}
 };
 $('restore').onclick=async()=>{
  const secret=$('restoreKey').value.trim(),previous=driver.secret;
  if(!valid(secret))return message('Please check the key');
  try{
   const saved=await league({secret});
   if(previous!==driver.secret||!opened||tab!=='wallet')return;
   if(!saved.garage)throw Error('No saved driver for that key');
   if(!confirm('Load '+(saved.name||'this driver')+' and keep it available on this device?'))return;
   activate(secret,saved)
  }catch(e){message(e.message)}
 };
 for(const x of tabs)$(x).onclick=()=>select(x);
 $('turnKart').onclick=()=>api.turn();
 const drag=$('orbit');let x;
 drag.onpointerdown=e=>{drag.setPointerCapture(e.pointerId);x=e.clientX};
 drag.onpointermove=e=>{if(drag.hasPointerCapture(e.pointerId)){api.rotate((e.clientX-x)*6.28/drag.clientWidth);x=e.clientX}};
 window.addEventListener('online',()=>sync());
 if(profile.pending||local('progress.'+driver.secret,null)||driver.name)sync();
 return {
  open(p,section){
   opened=true;$('shelfCount').hidden=$('showroom').hidden=false;
   document.body.classList.add('inGarage');api.turn(false);$('restoreKey').value='';$('pilotName').value=driver.name;
   const active=p?gates[p.slot]:({drivers:'heads',style:'paintShop',rewards:'wallet'})[section]||'motors';
   select(active,p);if(active!=='wallet')sync()
  },
  close(){
   if(!opened)return;
   opened=false;leavePreview();$('restoreKey').value='';
   $('showroom').hidden=$('shelfCount').hidden=true;document.body.classList.remove('inGarage')
  },
  finish(run){
   if(run.online)return;
   run.wonItems=profile.finish(run);sync(undefined,run)
  },
  ranked(run){
   if(!run.key||run.garageChecked)return;
   run.garageChecked=true;sync(undefined,run)
  },
  finishLabel(run){
   if(run.wonItems?.length){
    const names=run.wonItems.map(p=>p.name);
    return 'Unlocked · '+names.join(' + ')+'   ·   Equip'+(names.length>1?' '+names[0]:'')+' ›'
   }
   const g=profile.totals(),p=guests.find(p=>p.track===run.track&&!owned(g,p.slot,p.id))||nextCar(g);
   run.prizeTarget=p;return p?p.name+'  ·  '+target(g,p)+'   ›':''
  }
 }
}
