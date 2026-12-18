// Offline route explorer. Project the geographic controls, including the
// bends between named places. Only the progress bar uses racing metres.
import {northern,WILD} from './northern.js';
import {wildPassport,wildSources} from './wildroute.js';
import {northSources} from './northroute.js';

const kinds={town:'Town',sight:'Sight',bridge:'Bridge',pass:'Scenic stop',detour:'Detour',finish:'Finish',
 discovery:'Discovery',signature:'Signature',ferry:'Departure'};
const plain=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’'.-]/g,'');
const km=m=>(m/1000).toFixed(2);
function chart(svg,data){
 const irish=data.id===WILD;
 const labels=irish?['Muff','Sligo','Galway','Limerick','Kinsale']:['Inverness Castle','Applecross','Ullapool','Durness','Wick'];
 const points=data.route,lat=points.map(p=>p.lat),lon=points.map(p=>p.lon);
 const landmarks=labels.map(s=>points.find(p=>p.name===s)).filter(Boolean);
 const x0=Math.min(...lon),y0=Math.max(...lat);
 const k=Math.cos((y0+Math.min(...lat))*Math.PI/360);
 const width=(Math.max(...lon)-x0)*111.32*k,height=(y0-Math.min(...lat))*111.32;
 const xy=new Map(points.map(p=>[p,[(p.lon-x0)*111.32*k,(y0-p.lat)*111.32]]));
 let dots=[];
 return {
  nearest(x,y){
   const r=svg.getBoundingClientRect();
   return dots.reduce((a,b)=>Math.hypot(x-r.left-a.x,y-r.top-a.y)<=Math.hypot(x-r.left-b.x,y-r.top-b.y)?a:b).p
  },
  draw(selected,visible,zoom){
   const w=svg.clientWidth,h=svg.clientHeight;
   if(!w||!h)return;
   const scale=Math.min((w-36)/width,(h-32)/height)*(zoom?4:1);
   if(scale<=0)return;
   const [cx,cy]=zoom?xy.get(selected):[width/2,height/2];
   const coords=new Map(points.map(p=>{
    const [a,b]=xy.get(p);
    return [p,{x:w/2+(a-cx)*scale,y:h/2+(b-cy)*scale,p}]
   }));
   const line=r=>r.map(p=>{const {x,y}=coords.get(p);return x.toFixed(1)+','+y.toFixed(1)}).join(' ');
   const whole=line(points),past=line(points.slice(0,points.indexOf(selected)+1));
   const {x,y}=coords.get(selected);
   const dist=[100,50,25,10,5,2,1].find(t=>t*scale<.25*w)||1;
   dots=visible.map(i=>coords.get(data.stops[i]));
   // The chart grid stays fixed to the projected ground as the rider zooms.
   const cell=dist*scale*(dist*scale>85?.5:1);
   svg.style.backgroundSize=cell+'px '+cell+'px';
   svg.style.backgroundPosition=(w/2-cx*scale)+'px '+(h/2-cy*scale)+'px';
   // Keep text clear of the selected point, compass and controls. At high
   // magnification add local places to help identify adjacent headlands.
   const fs=Math.max(10,Math.min(15,w*.035,h*.062));
   const occupied=[[0,0,36,39],[0,h-34,dist*scale+20,h],[w-56,h-56,w,h],[x-12,y-12,x+12,y+12]];
   let text='';
   const places=zoom?[selected,...landmarks,...dots.map(a=>a.p)]:[selected,...landmarks];
   for(const p of new Set(places)){
    const dot=coords.get(p);
    if(dot.y<11||dot.y>h-11||dot.x<8||dot.x>w-8)continue;
    const title=p.name==='Inverness Castle'?'Inverness':p.name;
    const tw=title.length*fs*.65,side=dot.x<w/2?-1:1;
    for(const dir of [side,-side]){
     const tx=dot.x+dir*(p===selected?16:9),ty=dot.y;
     const left=dir<0?tx-tw:tx,right=left+tw,bottom=ty+.74*fs,top=ty-.74*fs;
     if(left<5||right>w-5||occupied.some(([a,b,c,d])=>a<right&&c>left&&b<bottom&&d>top))continue;
     occupied.push([left,top,right,bottom]);
     text+='<text x="'+tx+'" y="'+(ty+fs*.32)+'" fill="'+(p===selected?'#ffe367':'white')+'" text-anchor="'+(dir<0?'end':'start')+'">'+title+'</text>';
     break
    }
   }
   svg.innerHTML=`
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
     <polyline points="${whole}" stroke="#031939" stroke-width="6"/>
     <polyline points="${whole}" stroke="#89bce9" stroke-width="3"/>
     <polyline points="${past}" stroke="#57f7d2" stroke-width="3.8"/>
    </g>
    <g fill="#e4f8ff">${dots.map(a=>'<circle cx="'+a.x+'" cy="'+a.y+'" r="'+(zoom?2.6:1.35)+'"/>').join('')}</g>
    <g fill="#ffd849" stroke="#472a0a" stroke-width=".8">${dots.filter(a=>a.p.kind==='signature'||a.p.kind==='bridge').map(a=>'<path transform="translate('+a.x+' '+a.y+')" d="M0 -4L4 0 0 4 -4 0Z"/>').join('')}</g>
    <g style="font-size:${fs}px;paint-order:stroke" stroke="#0d2847" stroke-width="3">${text}</g>
    <circle cx="${x}" cy="${y}" r="11" fill="#fff3" stroke="#fff" stroke-width="1.5"/>
    <circle cx="${x}" cy="${y}" r="6" fill="#ffd132" stroke="#061c41" stroke-width="2"/>
    <g fill="white" font-size="11"><text x="20" y="18" text-anchor="middle">N</text>
     <path d="M20 21l6 15-6-4-6 4z" fill="#78ffe8"/>
     <path d="M12 ${h-14}v4h${dist*scale}v-4" fill="none" stroke="white" stroke-width="2"/>
     <text x="12" y="${h-18}">${dist} km</text>
    </g>`;
  }
 }
}

function sources(irish){
 const urls=irish?wildSources:northSources;
 const names=irish?['Ireland.com route overview','Wild Atlantic Way Passport (PDF)','Fáilte Ireland route study (PDF)','Signature points']:
  ['Official route map (PDF)','About the NC500','Route questions','Scenic detours','Smoo Cave','Dunrobin Castle','Corrieshalloch Gorge'];
 return names.map((name,i)=>`<a href="${urls[i]}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`).join('')
}

export function showAtlas(track){
 const data=northern[track];
 if(!data||document.getElementById('routeAtlas')?.open)return;
 const irish=data.id===WILD,{stops,length}=data,regions=[...new Set(stops.map(p=>p.county))];
 const stamp=p=>irish&&p.passport?wildPassport[p.passport-1]:'';
 const terms=stops.map(p=>plain([p.name,p.county,stamp(p)].join(' ')));
 const dialog=document.createElement('dialog');
 dialog.id='routeAtlas';dialog.setAttribute('aria-labelledby','atlasTitle');
 dialog.innerHTML=`
  <header>
   <svg viewBox="0 0 32 32" aria-hidden="true"><use href="#mapIcon"/></svg>
   <h2 id="atlasTitle">${data.name}</h2>
   <span>${irish?'Ireland · Southbound':'Scotland · Clockwise'}</span>
   <button id="atlasInfo" aria-expanded="false" aria-controls="atlasNotes">Guide</button>
   <button id="atlasClose" aria-label="Close route guide" autofocus>×</button>
  </header>
  <div id="atlasView">
   <div id="atlasMap">
    <svg role="img"></svg>
    <button id="atlasZoom" aria-label="Zoom to selected stop" aria-pressed="false">+</button>
   </div>
   <div id="atlasDetail">
    <button id="atlasPrev" aria-label="Previous result">‹</button>
    <div aria-live="polite" id="atlasSpot"></div>
    <button id="atlasNext" aria-label="Next result">›</button>
   </div>
  </div>
  <div id="atlasBrowser">
   <div id="atlasTools">
    <input id="atlasSearch" type="search" autocomplete="off" aria-label="Search by place, stop number${irish?' or #stamp':''}" placeholder="Place, stop no.${irish?' or #stamp':''}">
    <button id="atlasSort" aria-label="Alphabetical order" aria-pressed="false">A–Z</button>
    <div>
     <select id="atlasRegion" aria-label="Region"><option value="">All ${irish?'counties':'regions'}</option>${regions.map(c=>'<option>'+c+'</option>').join('')}</select>
     <select id="atlasKind" aria-label="Stop type"><option value="">All stops</option>
      ${(irish?['signature','passport','town','ferry','pass']:['sight','bridge','detour','pass','town']).map(k=>'<option value="'+k+'">'+({signature:'★ Signature',passport:'Passport',town:'Towns',sight:'Sights',pass:'Scenic stops',bridge:'Bridges',detour:'Detours',ferry:'Departures'})[k]+'</option>').join('')}
     </select>
    </div>
   </div>
   <div id="atlasStats"><span aria-live="polite"></span><button>Reset</button></div>
   <div id="atlasList" aria-label="Route stops" role="group"></div>
  </div>
  <div id="atlasNotes" hidden>
   <h3>${irish?'Muff to Kinsale':'Inverness Castle loop'}</h3>
   <p>${irish?'Head south along nine counties. The numbers after # match the order of the 188 entries in the printed passport. Gold diamonds mark its 15 signature stops.':'Drive clockwise from Inverness through Applecross, Durness and John o’ Groats. Gold diamonds mark the six bridge crossings.'}</p>
   <p>Tap the route to pick a nearby stop. Search by name or stop number${irish?', or try #5 for the fifth passport stop':''}.</p>
   <p>The map uses approximate geographic positions. The progress bar uses the shorter ${km(length)} km game route. Island visits and walking detours appear at mainland viewpoints or departure points.</p>
   <h3>Route sources</h3>${sources(irish)}
   <button id="atlasBack">Back to stops</button>
  </div>`;
 document.body.append(dialog);
 const get=id=>dialog.querySelector('#atlas'+id);
 const search=get('Search'),kind=get('Kind'),region=get('Region'),list=get('List'),sort=get('Sort'),zoom=get('Zoom');
 const svg=get('Map').querySelector('svg'),map=chart(svg,data);
 let selected=0,visible=[],alpha=false,focused=false;
 const paint=()=>map.draw(stops[selected],visible,focused);
 function select(i,reveal=true){
  if(i===undefined)return;
  const old=list.querySelector('[aria-current]'),row=list.querySelector('[data-i="'+i+'"]');
  old?.removeAttribute('aria-current');
  if(row){
   row.setAttribute('aria-current','location');
   if(reveal)row.scrollIntoView({block:'nearest',inline:'nearest'})
  }
  selected=i;
  const p=stops[i],rank=visible.indexOf(i),name=stamp(p);
  get('Prev').disabled=rank<1;get('Next').disabled=rank<0||rank===visible.length-1;
  get('Spot').innerHTML=`
   <small>${i+1} · ${p.county} · ${i===0?'Start':i===stops.length-1?'Finish':kinds[p.kind]}${name?' #'+p.passport:''}</small>
   <strong>${p.name}</strong>
   ${name&&name!==p.name?'<em>'+name+'</em>':''}
   <div><i style="width:${100*p.u}%"></i></div>
   <span>${km(p.u*length)} / ${km(length)} km in game · ${Math.round(p.u*100)}%</span>`;
  svg.setAttribute('aria-label',data.name+' route at '+p.name);
  paint()
 }
 function filter(){
  const q=plain(search.value.trim()),isStamp=/^#\d+$/.test(q),num=/^\d+$/.test(q);
  visible=stops.map((_,i)=>i).filter(i=>{
   const p=stops[i];
   return (!region.value||p.county===region.value)&&(!kind.value||(kind.value==='passport'?p.passport:p.kind===kind.value))&&
    (isStamp?p.passport>0&&p.passport===Number(q.slice(1)):num?i+1===Number(q):terms[i].includes(q))
  });
  if(alpha)visible.sort((a,b)=>stops[a].name.localeCompare(stops[b].name,'en'));
  get('Stats').querySelector('span').textContent=visible.length+' of '+stops.length+' stops';
  list.innerHTML=visible.map(i=>{
   const p=stops[i],icon=p.kind==='signature'?'★ ':p.kind==='bridge'?'◆ ':'';
   return `<button data-i="${i}"><span>${i+1}</span><div>${p.name}<small>${p.county}</small></div><b>${icon}${p.passport?'#'+p.passport:i===0?'Start':i===stops.length-1?'Finish':kinds[p.kind]}</b></button>`
  }).join('')||'<p>No matching stops. Try another name or reset.</p>';
  select(visible.includes(selected)?selected:visible[0]??selected)
 }
 list.onclick=e=>{
  const row=e.target.closest('[data-i]');
  if(row)select(+row.dataset.i,false)
 };
 svg.onclick=e=>{
  if(visible.length)select(stops.indexOf(map.nearest(e.clientX,e.clientY)))
 };
 zoom.onclick=()=>{
  focused=!focused;zoom.textContent=focused?'−':'+';
  zoom.setAttribute('aria-pressed',focused);
  zoom.setAttribute('aria-label',focused?'Show full route':'Zoom to selected stop');paint()
 };
 sort.onclick=()=>{alpha=!alpha;sort.setAttribute('aria-pressed',alpha);filter()};
 search.oninput=region.onchange=kind.onchange=filter;
 get('Stats').querySelector('button').onclick=()=>{
  search.value=region.value=kind.value='';alpha=false;sort.setAttribute('aria-pressed','false');selected=0;
  if(focused)zoom.click();
  filter()
 };
 get('Prev').onclick=()=>select(visible[visible.indexOf(selected)-1]);
 get('Next').onclick=()=>select(visible[visible.indexOf(selected)+1]);
 function notes(show){
  get('Browser').hidden=show;get('Notes').hidden=!show;get('Info').setAttribute('aria-expanded',show);
  get('Info').textContent=show?'Stops':'Guide';get('Info').focus({preventScroll:true});
  if(!show)select(selected)
 }
 get('Info').onclick=()=>notes(get('Notes').hidden);
 get('Back').onclick=()=>notes(false);
 dialog.onkeydown=e=>{
  e.stopPropagation();
  if(e.key==='Escape'){e.preventDefault();dialog.close()}
  if(list.contains(e.target)&&(e.key==='ArrowDown'||e.key==='ArrowUp')){
   e.preventDefault();
   const row=e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling;
   if(row){row.focus();select(+row.dataset.i)}
  }
 };
 get('Close').onclick=()=>dialog.close();
 const observer=new ResizeObserver(paint);
 dialog.onclose=()=>{observer.disconnect();dialog.remove()};
 dialog.showModal();filter();observer.observe(svg)
}
