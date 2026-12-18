import {EIGHT} from './eight.js';
import {SANTA} from './santa.js';
import {PAMPLONA} from './pamplona.js';
import {showAtlas} from './atlas.js';
import {northern,NORTH} from './northern.js';
import {courses,tours,SUMMIT,MOON,RING,isClassic,nick,features,trimDesign} from './courses.js';
import {expeditions} from './expeditions.js';
import {journeys} from './journeys.js';
import {categories,listing,trackOrder,description,adjacentTrack,trackBrowser} from './catalogue.js';
import {timeString} from './race.js';
import {service} from './online.js';
const $=id=>document.getElementById(id);
const local=(k,d)=>{try{return JSON.parse(localStorage.getItem('tour.'+k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem('tour.'+k,JSON.stringify(v))}catch{}};
const make=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n};
const tabs=(list,active)=>list.forEach(x=>$(x).setAttribute('aria-pressed',x===active));
const option=(select,text,value)=>select.append(new Option(text,value));
const legends=['Beat the harbour crew to the mountain pass.','Chase the red convoy over the canyon.','Take the shallow line to the island ferry.','Catch the lantern parade before sunset.','Outrun the glacier patrol for the Polar Cup.'];
const key=local('id',null)||crypto.randomUUID().replaceAll('-','');
save('id',key);
export const driver={secret:key,name:local('name',''),design:trimDesign(local('look.'+key,null)),pitch:local('pitch',false)};
export function setName(s){driver.name=nick(s);save('name',driver.name)}
const stars=()=>local('stars.'+driver.secret,[0,0,0,0,0]);
export function reward(run){
 if(!run.story)return;
 const s=stars();run.stars=run.place===1?3:run.place<=3?2:1;
 s[run.track]=Math.max(s[run.track],run.stars);save('stars.'+driver.secret,s)
}
export function season(api){
 let page='free',info,weekly=false,offset=0,request=0;
 const league=async(extra={})=>{
  const reply=await fetch(service+'/profile',{method:'POST',signal:AbortSignal.timeout(10000),body:JSON.stringify({secret:driver.secret,name:driver.name,weekly,scope:$('scope').value,offset,...extra})});
  const data=await reply.json();if(!data.ok)throw Error(data.error||'Rankings offline');
  return data
 };
 const update=()=>{save('look.'+driver.secret,driver.design);api.remodel()};
 let savedLaps='3';
 const sprint=i=>i===PAMPLONA||courses[i]?.city;
 const extended=i=>i===NORTH||i>=32&&i<=35;
 const opponents=$('opponents');
 for(let n=1;n<=9;n++)option(opponents,n+(n===1?' opponent':' opponents'),n);
 const query=new URLSearchParams(location.search);
 const saved=local('opponents',Number(query.get('opponents'))||4);
 opponents.value=Number.isInteger(saved)&&saved>=1&&saved<=9?saved:4;
 let regularCount=opponents.value,eightCount=local('eightRivals',query.has('opponents')?regularCount:'9');
 opponents.onchange=()=>{
  if(api.track()===EIGHT)save('eightRivals',eightCount=opponents.value);
  else save('opponents',+(regularCount=opponents.value))
 };
 function choose(i){
  const laps=$('lapChoice'),journey=journeys[i],trip=expeditions[i],before=expeditions[api.track()];
  if(!laps.disabled&&!before&&!extended(api.track())&&!sprint(api.track())&&![EIGHT,SANTA].includes(api.track()))savedLaps=laps.value;
  const format=$('format');
  $('formatChoice').hidden=!trip;
  if(trip){
   format.replaceChildren();
   option(format,'Loop · 5 min · Back to '+trip.from,trip.base);
   option(format,'One way · 3½ min · To '+trip.to,trip.base+3);
   format.value=i
  }
  laps.value=journey?'1':page==='story'?'3':trip?local('aussieLaps','1'):i===EIGHT?local('eightLaps','10'):i===SANTA?local('santaLaps','1'):sprint(i)?local('cityLaps','3'):extended(i)?local('longLaps','1'):savedLaps;
  laps.disabled=!!journey||page==='story';
  laps.options[0].textContent=journey?'One way':'1 lap';
  $('practice').textContent=journey?'Practice':'Practice ∞';
  opponents.value=i===EIGHT?eightCount:regularCount;
  opponents.hidden=i===SANTA;
  $('drive').textContent=i===SANTA?'Race Santa':page==='story'?'Race for stars':'Race computer';
  api.choose(i);
  const map=listing(i);
  $('circuit').value=map.id;
  $('trackInfo').textContent=description(i);
  $('mapBadge').textContent='MAPS · '+map.category.label.toUpperCase()+' · '+map.number+' / '+trackOrder.length;
  $('mapLabel').textContent=courses[i].name;
  $('description').textContent=page==='story'?legends[i]+'  Finish ★   Top 3 ★★   Win ★★★':description(i);
  if(northern[i])for(const id of ['trackInfo','description']){
   const btn=make('button','Route guide ›');
   btn.type='button';btn.className='browseRoute';btn.setAttribute('aria-haspopup','dialog');
   btn.onclick=()=>showAtlas(i);
   $(id).append(' ',btn)
  }
  if(i===RING)$('description').textContent='Nordschleife • 20.832 km • 82° banking';
  if(i===RING)for(const id of ['trackInfo','description']){
   const link=make('a','© OpenStreetMap contributors');
   link.href='credits.html#track';link.target='_blank';link.rel='noopener';
   $(id).append(document.createElement('br'),link)
  }
  for(const [j,el] of Array.from($('storyPath').children).entries())el.setAttribute('aria-pressed',j===i)
 }
 function fill(which,current=api.track()){
  page=which;
  const story=page==='story',social=page==='friends';
  tabs(['free','story'],which);
  document.body.classList.toggle('story',story);
  $('storyPath').hidden=!story;$('storyPath').replaceChildren();
  $('single').insertBefore($('raceOptions'),$('raceGrid'));
  if(social)$('hostOptions').append($('raceOptions'));
  const picker=$('circuit');
  picker.replaceChildren();
  picker.setAttribute('aria-label',story?'Choose chapter':'Choose map');
  if(story){
   const results=stars();
   tours.forEach((chapter,i)=>{
    const locked=i>0&&!results[i-1];
    option(picker,'Chapter '+(i+1)+' · '+chapter.name+(locked?' · Locked':''),i);
    picker.lastChild.disabled=locked;
    const btn=make('button',locked?'–':String(i+1));
    btn.disabled=locked;btn.append(make('small','★'.repeat(results[i])+'☆'.repeat(3-results[i])));
    btn.setAttribute('aria-label','Chapter '+(i+1)+' · '+chapter.name+' · '+results[i]+' stars');
    btn.onclick=()=>choose(i);$('storyPath').append(btn)
   });
   if(!tours[current]||picker.options[current].disabled)current=Math.min(tours.length-1,results.filter(Boolean).length)
  }else for(const category of categories){
   const group=make('optgroup');group.label=category.label;
   for(const id of category.ids){
    const {name,number}=listing(id);
    option(group,number+'  ·  '+name,id)
   }
   picker.append(group)
  }
  choose(current);
  if(story)$('drive').textContent='Race for stars';
  api.mode()
 }
 const browse=trackBrowser(api.track,id=>{
  if(page==='story')fill('free',id);else choose(id)
 });
 for(const id of ['mapName','mapsSolo','mapsFriends'])$(id).onclick=browse;
 $('format').onchange=e=>choose(+e.target.value);
 $('lapChoice').onchange=e=>{if(expeditions[api.track()])save('aussieLaps',e.target.value);else if(api.track()===EIGHT)save('eightLaps',e.target.value);else if(api.track()===SANTA)save('santaLaps',e.target.value);else if(sprint(api.track()))save('cityLaps',e.target.value);else if(extended(api.track()))save('longLaps',e.target.value)};
 $('circuit').onchange=e=>choose(+e.target.value);
 for(const [id,delta] of [['prev',-1],['next',1]])$(id).onclick=()=>choose(adjacentTrack(api.track(),delta));
 $('padsToggle').onclick=e=>{
  const on=e.target.getAttribute('aria-pressed')!=='true';
  e.target.setAttribute('aria-pressed',on);e.target.textContent=on?'Boosts on':'Boosts off';api.boosts(on)
 };
 function pitch(){
  $('pitch').setAttribute('aria-pressed',driver.pitch);
  $('pitch').textContent=driver.pitch?'Tilt pedals on':'Tilt pedals off';api.mode()
 }
 $('pitch').onclick=()=>{driver.pitch=!driver.pitch;save('pitch',driver.pitch);pitch()};
 function close(){
  $('pit').hidden=true;document.body.classList.remove('editing','story');api.turn(false);
  page='free'
 }
 function open(garage){
  document.body.classList.add('editing');$('pit').hidden=false;$('pit').scrollTop=0;
  $('single').hidden=garage;$('workshop').hidden=!garage;
  $('pitTitle').textContent=garage?'GARAGE':'SOLO';
  if(garage){
   if(isClassic(api.track()))choose(0);
   $('pilotName').value=driver.name;selectTab('heads');
   $('garageMessage').textContent='';$('restoreKey').value='';
  }else fill('free')
 }
 $('custom').onclick=()=>open(true);$('solo').onclick=()=>open(false);
 for(const id of ['free','story'])$(id).onclick=()=>fill(id);
 $('doneKart').onclick=$('pitClose').onclick=close;
 $('turnKart').onclick=()=>api.turn();
 $('pilotName').oninput=e=>{setName(e.target.value);e.target.value=driver.name};
 function selectTab(tab){
  tabs(['heads','paintShop','wallet'],tab);
  $('roster').hidden=tab!=='heads';$('kit').hidden=tab!=='paintShop';$('shop').hidden=tab!=='wallet';
  if(tab==='wallet')shop();
  if(tab==='paintShop')kit()
 }
 for(const id of ['heads','paintShop','wallet'])$(id).onclick=()=>selectTab(id);
 const animals=['Lion','Fox','Giraffe','Panda','Koala','Tiger','Rabbit','Bluebird','Raccoon','Otter','Bear','Cat','Elephant','Meerkat'];
 function faces(){
  $('roster').replaceChildren();
  features[0].slice(1).forEach((name,i)=>{
   const b=make('button',name),face=make('i','');face.style.backgroundPosition=(i%5*25)+'% '+(Math.floor(i/5)*100/3)+'%';
   b.prepend(face);b.title=name+' · '+(animals[i]||'Driver');b.setAttribute('aria-label',b.title)
   b.setAttribute('aria-pressed',driver.design[0]===i);
   b.onclick=()=>{driver.design[0]=i;faces();update()};$('roster').append(b)
  })
 }
 faces();
 function kit(){
  $('kit').replaceChildren();
  features.forEach(([feature,...values],i)=>{
   if(!i)return;
   const label=make('label',feature),s=make('select','');
   values.forEach((name,j)=>{
    if(i===2&&j>=8&&driver.design[2]!==j&&!(info?.paints&(j===8?1:2)))return;
    option(s,name,j)
   });
   s.value=driver.design[i];s.onchange=()=>{driver.design[i]=+s.value;update()};
   label.append(s);$('kit').append(label)
  })
 }
 async function shop(extra){
  const message=$('garageMessage');
  message.textContent='Checking driver…';
  try{
   info=await league(extra);
   $('balance').textContent=info.coins+' coins  ·  '+info.all.pts+' pts  ·  '+(info.all.laps*10)+' XP';
   for(let i of [8,9]){
    const own=info.paints&(i===8?1:2),b=$('buy'+i);
    b.textContent=features[2][i+1]+'  ·  '+(own?'Equip':'25 coins');
    b.onclick=async()=>{if(!own&&!await shop({action:'buy',colour:i}))return;driver.design[2]=i;update();message.textContent='Paint equipped'}
   }
   message.textContent='';return true
  }catch(e){message.textContent=e.message;return false}
 }
 $('backup').onclick=async()=>{
  try{await navigator.clipboard.writeText(driver.secret);$('garageMessage').textContent='Private key copied'}catch{prompt('Save privately',driver.secret)}
 };
 $('restore').onclick=async()=>{
  const secret=$('restoreKey').value.trim();
  if(!/^[a-f0-9]{32}$/.test(secret))return $('garageMessage').textContent='Please check the key.';
  try{
   const saved=await league({secret});if(!saved.name)throw Error('No saved online career yet.');
   if(!confirm('Load '+saved.name+' here? Save your current key first.'))return;
   driver.secret=secret;save('id',secret);setName(saved.name);$('pilotName').value=driver.name;
   driver.design=trimDesign(local('look.'+secret,null));update();faces();$('restoreKey').value='';shop()
  }catch(e){$('garageMessage').textContent=e.message}
 };
 async function scoreboard(extra={}){
  const id=++request,msg=$('rankNotice');
  msg.textContent='Loading…';
  try{
   const data=await league(extra);if(id!==request)return;
   info=data;msg.textContent='';
   const {all,clubs,rows,more}=data;
   $('clubIdentity').hidden=!!driver.name;
   $('summary').textContent=(driver.name||'You')+'   •   '+all.pts+' pts   •   '+all.laps*10+' XP   •   '+data.coins+' coins';
   $('memberships').replaceChildren();
   for(const kind of ['crew','team']){
    const club=clubs[kind],row=make('div',kind==='crew'?'Group':'Team');
    if(club){
     const quit=make('button','Leave');quit.onclick=()=>scoreboard({action:'leave',kind});
     row.append(make('b',club.title+'   ·   '+club.code),quit)
    }else row.append(make('span','None yet'));
    $('memberships').append(row)
   }
   const table=make('table',''),line=(cells,me=false)=>{
    let tr=make('tr','');cells.forEach(v=>tr.append(make('td',v)));if(me)tr.className='mine';table.append(tr)
   };
   line(['#','Driver','Pts','Races','Wins','Laps','Avg lap','XP']);
   rows.forEach((v,i)=>line([i+1+offset,v.name,v.pts,v.races,v.wins,v.laps,timeString(v.ms/v.laps),v.laps*10],v.me));
   $('leaders').replaceChildren(table);
   $('earlier').hidden=offset===0;$('later').hidden=!more;
   if(!rows.length)$('leaders').append(make('p',$('scope').value!=='world'&&!clubs[$('scope').value]?'Join a group or team above.':'No times yet. Finish a race with a friend to score.'));
  }catch(e){if(id===request)msg.textContent=e.message}
 }
 function pageRank(page){
  $('ranking').hidden=false;tabs(['career','weekly','clubs'],page);
  $('tables').hidden=page==='clubs';$('clubForm').hidden=page!=='clubs';
  offset=0;weekly=page==='weekly';scoreboard()
 }
 $('clubNick').oninput=e=>{setName(e.target.value);e.target.value=driver.name};
 $('league').onclick=()=>pageRank('career');
 for(const x of ['career','weekly','clubs'])$(x).onclick=()=>pageRank(x);
 $('closeRank').onclick=()=>{$('ranking').hidden=true;request++};
 $('scope').onchange=()=>{offset=0;scoreboard()};
 $('earlier').onclick=()=>{offset=Math.max(0,offset-25);scoreboard()};
 $('later').onclick=()=>{offset+=25;scoreboard()};
 for(const action of ['make','join'])$(action+'Club').onclick=()=>scoreboard({action:action==='make'?'create':'join',kind:$('kind').value,title:$('clubTitle').value,code:$('clubCode').value.trim()});
 const link=query.get('track');
 const routes=new Map([['sunny',5],['halloween',6],['summit',SUMMIT],['moon',MOON],['ring',RING],['silverstone',10],['goodwood',11],['great-ocean-road',12],['ned',19],['polly',20],['jesse',21],['jessie',21]]);
 courses.forEach((course,id)=>{if(course.slug)routes.set(course.slug,id)});
 for(const slug of ['eight','figure-eight','figure-of-eight'])routes.set(slug,EIGHT);
 routes.set('christmas',SANTA);routes.set('running-of-the-bulls',PAMPLONA);
 routes.set('nc500',NORTH);routes.set('waw',routes.get('wild-atlantic-way'));
 routes.set('poznań',routes.get('poznan'));
 routes.set('route66',13);routes.set('cape',22);routes.set('arctic-ice-road',14);
 choose(routes.get(link)??0);pitch();
 return {close,sync:()=>choose(api.track()),host:()=>{close();fill('friends')},get rivals(){return +opponents.value},get story(){return page==='story'},get count(){return +$('lapChoice').value}}
}
