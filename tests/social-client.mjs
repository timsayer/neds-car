import assert from 'node:assert/strict';
const storage=new Map();globalThis.localStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)};
globalThis.location={hostname:'127.0.0.1',origin:'http://127.0.0.1:8080',pathname:'/',search:'',hash:''};
globalThis.history={replaceState(){}};
class El{
 constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this.value='';this.hidden=false;this.textContent='';this.classList={add(){},remove(){}};this.attributes={}}
 append(...children){this.children.push(...children)}
 prepend(...children){this.children.unshift(...children)}
 replaceChildren(...children){this.children=children}
 setAttribute(k,v){this.attributes[k]=v}
}
const ids=new Map();const $=id=>{if(!ids.has(id))ids.set(id,new El());return ids.get(id)};
globalThis.document={hidden:false,body:new El('body'),getElementById:$,createElement:tag=>new El(tag),addEventListener(){}};
globalThis.window={addEventListener(){}};
globalThis.Option=class extends El{constructor(text,value){super('option');this.textContent=text;this.value=String(value)}};
globalThis.confirm=()=>true;
const {DatabaseSync}=await import('node:sqlite');
const {default:worker,RaceRoom}=await import('../multiplayer/worker.js');
const db=new DatabaseSync(':memory:');
const store={sql:{exec:(q,...a)=>({toArray:()=>db.prepare(q).all(...a)})},transactionSync:f=>f()};
const rooms=new Map();
const env={ROOMS:{idFromName:x=>x,get:n=>({fetch:(url,o)=>{if(!rooms.has(n))rooms.set(n,new RaceRoom({storage:store},env));return rooms.get(n).fetch(new Request(url,o))}})}};
globalThis.fetch=(url,opts={})=>worker.fetch(new Request(url,{...opts,headers:{...opts.headers,Origin:location.origin,'Content-Length':String(Buffer.byteLength(opts.body||''))}}),env);
const originalInterval=setInterval;globalThis.setInterval=(...args)=>originalInterval(...args).unref();
const {socialHub}=await import('../docs/social.js');
const driver={secret:'e'.repeat(32),name:''};
let raced=false,ranked=false;
const hub=socialHub({driver,setName:s=>driver.name=s,state:()=>'home',race:()=>raced=true,rankings:()=>ranked=true});
function flatten(e){return [e,...e.children.filter(x=>typeof x==='object').flatMap(flatten)]}
const find=(text)=>flatten($('hubContent')).find(e=>e.textContent===text);
const byLabel=text=>flatten($('hubContent')).find(e=>e.attributes['aria-label']===text);
const wait=async f=>{for(let i=0;i<100;i++){const val=f();if(val)return val;await new Promise(r=>setTimeout(r,50))}throw Error('UI state did not arrive: '+$('hubStatus').textContent)};
hub.open();
assert($('hubContent').children[0].textContent.includes('Choose a made-up'));
$('hubNick').value='CLIENTTEST';$('hubSaveNick').onclick();
await wait(()=>find('Copy my friend invite'));
byLabel('Group type').value='team';byLabel('Group name').value='Australian Crew';
find('Create').onclick();await wait(()=>find('Team · Australian Crew'));
const group=byLabel('Leaderboard group');
group.value=find('Team · Australian Crew').value;group.onchange();
await wait(()=>find('Copy group invite'));
find('Solo / story').onclick();assert(find('0 / 15 ★ · 0/5 chapters'));
find('Best laps').onclick();assert(find('No time yet'));
hub.finish({type:'race',done:true,count:1,laps:[42300],track:0,level:0,place:1});
await new Promise(r=>setTimeout(r,150));$('hubRefresh').onclick();
await wait(()=>find('0:42.30')||flatten($('hubContent')).find(e=>e.textContent.includes('42.3')));
$('hubRace').onclick();assert(raced);hub.open();$('hubRankings').onclick();assert(ranked);
console.log('Client hub controls, nickname, team create/select, solo/story, best lap sync and navigation passed');
