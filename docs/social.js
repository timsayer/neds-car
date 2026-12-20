import {courses,nick} from './courses.js';
import {difficulty} from './net.js';
import {timeString} from './race.js';
import {recordLayout} from './records.js';
import {service} from './online.js';
const $=id=>document.getElementById(id);
const make=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
const btn=(text,fn,cls='sub')=>{const e=make('button',text,cls);e.type='button';e.onclick=fn;return e};
const input=()=>document.createElement('input');
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('tour.'+key))??fallback}catch{return fallback}};
const write=(key,v)=>{try{localStorage.setItem('tour.'+key,JSON.stringify(v))}catch{}};
const token=()=>crypto.randomUUID().replaceAll('-','');
const ref=s=>/^[a-f0-9]{32}$/.test(s||'');
const copy=async text=>{try{await navigator.clipboard.writeText(text)}catch{prompt('Copy this invitation',text)}};
const labels={online:'Online',playing:'Playing now',recent:'Active recently',offline:'Offline',hidden:'Status hidden'};
const category={friends:'Friends',family:'Family',team:'Team'};
export async function socialRequest(driver,extra){
 const r=await fetch(service+'/social',{method:'POST',body:JSON.stringify({secret:driver.secret,name:driver.name,...extra}),signal:AbortSignal.timeout(9000)});
 const d=await r.json();if(!d.ok)throw Error(d.error||'Friends service unavailable.');return d
}
export function socialHub({driver,setName,state,race,rankings}){
 let group='',period='all',metric='ranked',data=null,opened=false,revision=0,loading=false,lastPulse=0,lastProgress='',lastDriver='',lastPlaying=null,pendingInvite=null;
 let bestTrack=0,bestLevel=0;
 const dialog=$('friendsHub'),content=$('hubContent'),status=$('hubStatus'),alias=$('hubNick');
 const progress=secret=>{
  const p=read('socialProgress.'+secret,null);
  return p&&ref(p.device)?p:{device:token(),races:0,wins:0,laps:0,trials:0,bests:[]}
 };
 function current(){
  const p=progress(driver.secret);write('socialProgress.'+driver.secret,p);
  return {device:p.device,progress:{races:p.races,wins:p.wins,laps:p.laps,trials:p.trials,bests:p.bests,stars:read('stars.'+driver.secret,[0,0,0,0,0])}}
 }
 async function sync(){
  if(!driver.name||document.hidden)return;
  const key=driver.secret,p=current(),serialized=key+JSON.stringify(p);
  if(serialized!==lastProgress){
   try{await socialRequest(driver,{action:'progress',...p});if(driver.secret===key)lastProgress=serialized}catch{}
  }
 }
 async function heartbeat(){
  if(!driver.name||document.hidden)return;
  const key=driver.secret;
  if(key!==lastDriver){lastDriver=key;lastPulse=0;lastPlaying=null;lastProgress='';if(opened){group='';data=null;load()}}
  const playing=['ready','drive','coast','pause'].includes(state());
  if(Date.now()-lastPulse>=40000||playing!==lastPlaying){
   lastPlaying=playing;
   lastPulse=Date.now();
   try{await socialRequest(driver,{action:'heartbeat',playing})}catch{lastPulse=0}
  }
  await sync();
 }
 function finish(run){
  if(run.online||!run.done||run.retired||!['trial','race'].includes(run.type)||run.laps?.length!==run.count||run.laps.some(v=>!Number.isFinite(v)||v<=0)||run.socialSaved)return;
  run.socialSaved=true;
  const p=progress(driver.secret),best=Math.round(Math.min(...run.laps)),layout=recordLayout(run.track);
  if(run.type==='race'){p.races++;if(run.place===1)p.wins++}else p.trials++;
  p.laps+=run.count;
  const i=p.bests.findIndex(b=>b[0]===run.track&&b[1]===run.level&&b[2]===layout);
  if(i>=0)p.bests[i][3]=Math.min(p.bests[i][3],best);
  else{p.bests.push([run.track,run.level,layout,best]);if(p.bests.length>160)p.bests.shift()}
  write('socialProgress.'+driver.secret,p);sync()
 }
 function close(){opened=false;revision++;dialog.hidden=true;document.body.classList.remove('friendsHubOpen');status.textContent=''}
 function open(){
  opened=true;$('ranking').hidden=true;dialog.hidden=false;document.body.classList.add('friendsHubOpen');alias.value=driver.name;status.textContent='';
  content.replaceChildren();data=null;group='';load();heartbeat()
 }
 async function load(action={}){
  const id=++revision,key=driver.secret;
  if(!driver.name){content.replaceChildren(make('p','Choose a made-up racing nickname above to use Friends & Family.'));return}
  loading=true;status.textContent='Loading…';
  try{
   const d=await socialRequest(driver,{action:'view',group,period,...action});
   if(!opened||id!==revision||key!==driver.secret)return;
   data=d;group=d.group||'';status.textContent='';render();
  }catch(e){if(opened&&id===revision)status.textContent=e.message}
  finally{if(id===revision)loading=false}
 }
 function action(extra){load(extra)}
 function invitation(type,value){
  return location.origin+location.pathname+'#'+type+'='+value
 }
 function render(){
  if(!data)return;
  content.replaceChildren();
  const privacy=make('label','Share my online status with friends and private groups','hubCheck');
  const toggle=input();toggle.type='checkbox';toggle.checked=data.visible;toggle.onchange=()=>action({action:'visibility',visible:toggle.checked});privacy.prepend(toggle);content.append(privacy);
  const invites=make('section','','hubSection');invites.append(make('h3','Friends'));
  const row=make('div','','hubActions');
  row.append(btn('Copy my friend invite',()=>copy(invitation('friend',data.invite))),btn('New invite link',()=>{if(confirm('Invalidate your previous friend invitation?'))action({action:'rotate_friend'})}));
  invites.append(row);
  const f=input();f.placeholder='Paste friend link or code';f.setAttribute('aria-label','Friend invitation');f.maxLength=250;
  const parse=(v,k)=>{const match=v.trim().match(new RegExp('(?:^|#'+k+'=)([a-f0-9]{32})$'));return match?.[1]||''};
  const join=make('div','','hubForm');join.append(f,btn('Add friend',()=>{const invite=parse(f.value,'friend');if(!invite){status.textContent='Paste a valid friend invitation.';return}action({action:'friend_request',invite})}));invites.append(join);
  for(const p of data.pending){
   const line=make('div','','hubMember');line.append(make('b',p.name),make('span',p.incoming?'Friend request':'Request sent'));
   if(p.incoming)line.append(btn('Accept',()=>action({action:'friend_accept',ref:p.ref})));
   line.append(btn(p.incoming?'Decline':'Cancel',()=>action({action:'friend_remove',ref:p.ref})));invites.append(line)
  }
  content.append(invites);
  const groups=make('section','','hubSection');groups.append(make('h3','Private groups'));
  const controls=make('div','','hubActions');
  const kind=make('select','');for(const k of ['family','friends','team'])kind.append(new Option(category[k],k));kind.setAttribute('aria-label','Group type');
  const title=input();title.placeholder='Group name';title.maxLength=24;title.setAttribute('aria-label','Group name');
  controls.append(kind,title,btn('Create',()=>action({action:'group_create',kind:kind.value,title:title.value})));groups.append(controls);
  const g=input();g.placeholder='Paste group invite';g.maxLength=250;g.setAttribute('aria-label','Group invitation');
  const gj=make('div','','hubForm');gj.append(g,btn('Join',()=>{const invite=parse(g.value,'group');if(!invite){status.textContent='Paste a valid group invitation.';return}action({action:'group_join',invite})}));groups.append(gj);
  const chooser=make('select','');chooser.setAttribute('aria-label','Leaderboard group');chooser.append(new Option('All my friends',''));
  for(const x of data.groups)chooser.append(new Option(category[x.kind]+' · '+x.title,x.id));chooser.value=group;chooser.onchange=()=>{group=chooser.value;load()};
  groups.append(chooser);
  const selected=data.groups.find(x=>x.id===group);
  if(selected){const manage=make('div','','hubActions');
   if(selected.owner){manage.append(btn('Copy group invite',()=>copy(invitation('group',selected.invite))),btn('New group invite',()=>{if(confirm('Invalidate the previous group invitation?'))action({action:'group_rotate',group})}))}
   manage.append(btn('Leave group',()=>{if(confirm('Leave '+selected.title+'?'))action({action:'group_leave',group})}));groups.append(manage)}
  content.append(groups);
  const board=make('section','','hubSection');board.append(make('h3',selected?selected.title:'My friends'));
  const metrics=make('div','','hubActions');
  for(const [value,label] of [['ranked','Racing'],['solo','Solo / story'],['bests','Best laps']]){const b=btn(label,()=>{metric=value;render()});b.setAttribute('aria-pressed',metric===value);metrics.append(b)}
  board.append(metrics);
  if(metric==='ranked'){
   const dates=make('div','','hubActions');
   for(const [value,label] of [['all','All time'],['week','This week'],['month','This month']]){const b=btn(label,()=>{period=value;load()});b.setAttribute('aria-pressed',period===value);dates.append(b)}board.append(dates);
   if(period==='month')board.append(make('small','Monthly points start with this update.','hubMuted'))
  }
  if(metric==='solo')board.append(make('small','All-time solo results since this update; existing story stars and garage unlocks are included. Solo times are self-reported.','hubMuted'));
  if(metric==='bests'){
   const picker=make('select','');courses.forEach((c,i)=>picker.append(new Option(c.name,i)));picker.value=bestTrack;picker.setAttribute('aria-label','Best lap circuit');picker.onchange=()=>{bestTrack=+picker.value;render()};
   const level=make('select','');difficulty.forEach((x,i)=>level.append(new Option(x,i)));level.value=bestLevel;level.setAttribute('aria-label','Best lap difficulty');level.onchange=()=>{bestLevel=+level.value;render()};
   const filters=make('div','','hubActions');filters.append(picker,level);board.append(filters,make('small','Current track layout · self-reported solo laps','hubMuted'))
  }
  const best=p=>p.bests.find(x=>x.track===bestTrack&&x.level===bestLevel&&x.layout===recordLayout(bestTrack))?.ms;
  const rows=[...data.rows];
  if(metric==='solo')rows.sort((a,b)=>b.stars.reduce((s,x)=>s+x,0)-a.stars.reduce((s,x)=>s+x,0)||b.solo.wins-a.solo.wins);
  if(metric==='bests')rows.sort((a,b)=>(best(a)||Infinity)-(best(b)||Infinity));
  for(const [i,p] of rows.entries()){
   const line=make('div','','hubMember'),identity=make('div','');
   identity.append(make('b',(i+1)+'. '+p.name+(p.me?' · You':'')),make('small',labels[p.online], 'presence '+p.online));line.append(identity);
   const detail=make('div','','hubStats');
   if(metric==='ranked')detail.append(make('b',p.ranked.pts+' pts'),make('small',p.ranked.wins+' wins · '+p.ranked.races+' races · '+p.ranked.laps+' laps'+(p.ranked.laps?' · avg '+timeString(p.ranked.ms/p.ranked.laps):'')));
   if(metric==='solo')detail.append(make('b',p.stars.reduce((s,x)=>s+x,0)+' / 15 ★ · '+p.stars.filter(Boolean).length+'/5 chapters'),make('small',p.solo.races+' races · '+p.solo.wins+' wins · '+p.solo.laps+' laps · '+p.solo.trials+' trials · '+new Set(p.bests.map(b=>b.track)).size+' tracks · '+p.unlocked+' rewards'));
   if(metric==='bests')detail.append(make('b',best(p)?timeString(best(p)):'No time yet'));
   line.append(detail);
   if(!p.me){
    if(!selected)line.append(btn('Remove',()=>{if(confirm('Remove '+p.name+' from your friends?'))action({action:'friend_remove',ref:p.ref})}));
    else if(selected.owner)line.append(btn('Remove',()=>{if(confirm('Remove '+p.name+' from '+selected.title+'?'))action({action:'group_remove',group,ref:p.ref})}))
   }
   board.append(line)
  }
  if(rows.length===1)board.append(make('p','Invite someone to start comparing progress.'));
  content.append(board)
 }
 $('hubClose').onclick=close;
 $('hubRace').onclick=()=>{close();race()};$('hubRankings').onclick=()=>{close();rankings()};
 $('openHub').onclick=open;$('openHubRace').onclick=()=>{race('close');open()};
 $('hubSaveNick').onclick=()=>{setName(nick(alias.value));alias.value=driver.name;load();heartbeat()};
 $('hubRefresh').onclick=()=>{load();heartbeat()};
 function invite(){
  const hash=location.hash.match(/^#(friend|group)=([a-f0-9]{32})$/);if(!hash)return;
  pendingInvite=hash;open();
  const apply=()=>{if(!driver.name){status.textContent='Save a nickname above, then accept the invitation.';return}
   const [_,type,invite]=pendingInvite;pendingInvite=null;history.replaceState(null,'',location.pathname+location.search);
   action({action:type==='friend'?'friend_request':'group_join',invite});$('hubAcceptInvite').hidden=true};
  $('hubAcceptInvite').hidden=false;$('hubAcceptInvite').onclick=apply;
 }
 setInterval(()=>{heartbeat();if(opened&&!loading&&document.activeElement?.tagName!=='INPUT'&&document.activeElement?.tagName!=='SELECT')load()},45000);
 setInterval(heartbeat,10000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){lastPulse=0;heartbeat()}});
 window.addEventListener('online',()=>{lastPulse=0;heartbeat()});
 heartbeat();
 return {open,close,finish,invite,heartbeat}
}
