import {questMarks} from './ringsmarks.js';
import {theatreChallenges} from './ringscinema.js';
import {timeString as format,placeNo,finishOrder} from './race.js';
import {board,record,rename,initials,fastest} from './records.js';

const $=id=>document.getElementById(id);
const difficulty=['Beginner','Intermediate','Advanced'];
import {courses,trackId,tourIds} from './courses.js';
const course=run=>courses[trackId(run.track,run.night)].name;
const word=type=>type==='race'?'Race':'Time Trial';
function node(tag,text,cls=''){
 const el=document.createElement(tag);el.textContent=text;el.className=cls;return el
}
function row(parent,...cells){
 const r=node('div','','line');r.append(...cells);parent.append(r);return r
}
function renderTable(id,data,current,compact=false){
 const root=$(id);root.replaceChildren();
 if(!data.top.length){
  const box=node('div','','empty');
  box.append(node('b','No times yet'),node('span','Finish a race to set the first time.'));
  root.append(box);return;
 }
 const wide=data.top[0].laps.length!==3;
 if(!compact)row(root,...(wide?['#','Driver','Best','Total']:['#','Driver','Lap 1','Lap 2','Lap 3','Total']).map(x=>node('span',x))).classList.add('heading');
 data.top.forEach((e,i)=>{
  const rank=node('b',String(i+1),'rank');
  const name=node('span',e.name,'tag');
  const splits=compact?[]:wide?[node("span",format(fastest(e)),"quick")]:e.laps.map(ms=>node('span',format(ms),ms===fastest(e)?'quick':''));
  const r=row(root,rank,name,...splits,node('b',format(e.total)));
  if(e.id===current)r.classList.add('mine');
 });
}
export function results({prizeLabel,prizeOpen,getRun,config,retry,home,share}){
 let focus;
 function showScores(){
  const {night,level,type,track,count}=config();
  $("filterCount").value=count||3;
  focus=document.activeElement;
  $('filterType').value=type==='trial'?'trial':'race';
  $('filterTrack').value=tourIds.includes(track)?String(track):night?'night':'day';$('filterLevel').value=level;
  $('scores').hidden=false;
  document.body.classList.add('showBoard');$('finish').inert=true;$('home').inert=true;document.querySelector('nav').inert=true;
  fillScores();$('closeScores').focus({preventScroll:true});
 }
 function fillScores(){
  const stage=!!courses[+$('filterTrack').value]?.journey;
  $('filterCount').disabled=stage;if(stage)$('filterCount').value='1';
  $('scoreTable').classList.toggle('short',$('filterCount').value!=='3');
  const data=board({track:+$('filterTrack').value,count:+$('filterCount').value,type:$('filterType').value,night:$('filterTrack').value==='night',level:+$('filterLevel').value});
  const lap=data.quick;
  $('recordLap').replaceChildren();
  if(lap)$('recordLap').append(node('span',stage?'Fastest run':'Fastest lap'),node('b',format(fastest(lap))),node('span',lap.name));
  renderTable('scoreTable',data,getRun()?.record?.entry.id)
 }
 function hideScores(){
  $('scores').hidden=true;document.body.classList.remove('showBoard');
  $('finish').inert=false;$('home').inert=false;document.querySelector('nav').inert=false;
  focus?.focus({preventScroll:true});
 }
 function renderRanks(run){
  const prize=$('prize'),earned=run.wonItems?.[0];
  const label=run.online&&!run.key?'':prizeLabel(run);
  prize.hidden=!label;prize.textContent=label;
  prize.classList.toggle('unlocked',!!earned);
  prize.onclick=()=>prizeOpen(earned||run.prizeTarget);
  const {entry,rank,persistent,lapBest}=run.record;
  const grid=run.type==='race';
  $('rankTitle').textContent=grid?'Race results':'Top times';
  $('saved').textContent=!persistent?'Storage unavailable · times last for this session':
   rank<=5?'Saved in this browser · No. '+rank+' on the leaderboard':
   lapBest?'Fastest lap saved in this browser':'Outside the top five';
  if(run.online){
   $('saved').textContent=!run.final?'Waiting for the other drivers…':run.key?'Race saved · Share results with your friends':run.key===null?'Race complete · Copy the times to share':'Saving your race…';
   if(run.final&&run.key){
    const pts=run.final.rows.find(row=>row.name===entry.name)?.points||0;
    $('saved').textContent=pts||run.final.ranked?'Saved   ·   +'+pts+' points   ·   +'+(pts+run.count)+' coins   ·   +'+run.count*10+' XP':'Saved   ·   Two human finishers needed for points'
   }
   $('compare').disabled=!run.final;$('compare').textContent='Copy results';
  }
  if(run.story)$('saved').textContent='★'.repeat(run.stars)+'☆'.repeat(3-run.stars)+'   ·   '+(run.track===4?'Polar Cup complete!':'Next stop — '+courses[run.track+1].name);
  if(!grid){renderTable('rankRows',board(run),entry.id,true);return}
  const ranks=$('rankRows');ranks.replaceChildren();
  finishOrder(run).forEach(({bot,ms,remaining,dnf},index)=>{
   const dot=node('i','');
   dot.style.background=bot?'#'+bot.paint.toString(16).padStart(6,'0'):'#ffffff';
   const name=node('span',bot?.name||entry.name+' · You','racer');name.prepend(dot);
   const score=node('b',ms!=null?format(ms):dnf?'DNF':remaining+' m left');
   const r=row(ranks,node('b',index+1,'rank'),name,score);
   if(!bot)r.classList.add('mine')
  })
 }
 const compareContent=$('compare').innerHTML;
 function finish(run){
  $('compare').disabled=false;$('compare').innerHTML=compareContent;
  $('driver').readOnly=!!run.online;
  document.querySelector('.nameField label').textContent=run.online?'Driver':'Initials';
  const oneWay=courses[run.track]?.journey;
  document.querySelector('.total small').textContent=oneWay?'One way':run.count+(run.count===1?' lap':' laps');
  $('compare').onclick=run.online?()=>share(run):showScores;
  const {entry,lastBest,lapBest}=record(run);
  $('resultTrack').textContent=[course(run),word(run.type),difficulty[run.level]].join('   /   ');
  $('resultTitle').textContent=run.type==='race'&&run.santa&&!run.online?(run.place===1?'YOU BEAT SANTA!':'SANTA WINS!'):run.type==='race'?(run.place===1?'YOU WIN!':placeNo(run.place).toUpperCase()+' PLACE'):
   (lastBest==null?'TIME SET!':entry.total<lastBest?'NEW BEST!':'TRIAL COMPLETE');
  $('driver').value=entry.name;$('totalTime').textContent=format(entry.total);
  $('personal').textContent=lastBest==null?'First time':entry.total===lastBest?'Best matched':
   (entry.total<lastBest?'New best!  −':'+')+format(Math.abs(lastBest-entry.total))+(entry.total<lastBest?'':' vs best');
  $('splits').replaceChildren();
  entry.laps.forEach((ms,i)=>{
   const best=ms===fastest(entry);
   const r=row($('splits'),node('span',oneWay?'Finish':'Lap '+(i+1)),node('small',best?(lapBest?(oneWay?'RECORD':'LAP RECORD'):'FASTEST'):''),node('b',format(ms)));
   if(best)r.classList.add('quick')
  });
  if(run.online){
   $('personal').textContent='Friends';
   $('resultTrack').textContent=[course(run),'Friends',difficulty[run.level]].join('   /   ');
  }
  if(run.ringsQuest)$('personal').textContent+=' · Quest '+run.ringsQuest.count+'/'+questMarks(run.track).length;
  if(run.ringsTheatre)$('personal').textContent+=' · Clearances '+run.ringsTheatre.cleared.size+'/'+theatreChallenges(run.track).length;
  renderRanks(run);
  $('again').textContent=run.online?'New room':run.type==='race'?'Race again':'Try again';
  $('finish').hidden=false;$('again').focus({preventScroll:true});
 }
 function commitName(){
  let run=getRun();
  if(!run?.record||run.online)return;
  rename(run,$('driver').value);$('driver').value=run.record.entry.name;
  renderRanks(run)
 }
 $('driver').onfocus=e=>e.target.select();
 $('driver').oninput=e=>{e.target.value=initials(e.target.value);if(e.target.value)commitName()};
 $('driver').onblur=commitName;
 $('driver').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
 $('trophy').onclick=$('compare').onclick=showScores;
 $('closeScores').onclick=hideScores;
 $('scores').onclick=e=>{if(e.target===$('scores'))hideScores()};
 tourIds.forEach(i=>$('filterTrack').add(new Option(courses[i].name,i)));
 for(const id of ['filterCount','filterType','filterTrack','filterLevel'])$(id).onchange=fillScores;
 $('again').onclick=()=>{$('finish').hidden=true;retry()};
 $('mainMenu').onclick=()=>{$('finish').hidden=true;home()};
 return {finish,hideScores,refresh:renderRanks};
}
