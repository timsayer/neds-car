import {month} from './social.js';
import {JESSE,nick,points} from '../docs/courses.js';
const week=t=>Math.floor((t+3*86400000)/604800000);
export const newCode=()=>String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);
export const digest=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),x=>x.toString(16).padStart(2,'0')).join('');
export const validKey=s=>typeof s==='string'&&/^[a-f0-9]{32}$/.test(s);
export function internal(env,route,data){
 return env.ROOMS.get(env.ROOMS.idFromName('league-v1')).fetch('https://league/'+route,{method:'POST',body:JSON.stringify(data)}).then(async r=>{
  if(!r.ok)throw Error('Storage unavailable');
  return r.json()
 })
}
// Only the outer Worker can forward a profile request. Race results arrive
// separately from the simulation, never from a client-provided score.
export class League {
 constructor(store){
  this.store=store;
  this.sql=(q,...args)=>store.sql.exec(q,...args).toArray();
  this.one=(...args)=>this.sql(...args)[0];
  this.sql('CREATE TABLE IF NOT EXISTS drivers (id TEXT PRIMARY KEY, name TEXT, crew TEXT, team TEXT, spent INTEGER DEFAULT 0, paints INTEGER DEFAULT 0)');
  this.sql('CREATE TABLE IF NOT EXISTS clubs (code TEXT PRIMARY KEY, kind TEXT, title TEXT)');
  this.sql('CREATE TABLE IF NOT EXISTS archive (id TEXT PRIMARY KEY, game TEXT)');
  this.sql('CREATE TABLE IF NOT EXISTS stats (period INTEGER, driver TEXT, races INTEGER, wins INTEGER, laps INTEGER, ms INTEGER, pts INTEGER, PRIMARY KEY(period,driver))');
  this.sql('CREATE INDEX IF NOT EXISTS ordering ON stats(period,pts DESC,wins DESC,races ASC,driver)');
  // Solo progress is cosmetic only. Keep it out of ranked stats and the coin wallet.
  this.sql('CREATE TABLE IF NOT EXISTS garage (driver TEXT, device TEXT, laps INTEGER, web INTEGER, santa INTEGER, PRIMARY KEY(driver,device))');
 }
 async serve(path,body){
  if(path==='lookup'){
   const row=this.one('SELECT game FROM archive WHERE id=?',body.id);
   return row?{ok:true,race:JSON.parse(row.game)}:{ok:false}
  }
  if(path==='flag')return this.store.transactionSync(()=>this.finish(body));
  if(path!=='profile'||!validKey(body?.secret))return {error:'Driver ID unavailable'};
  const id=await digest(body.secret);
  if(body.action==='garage'){
   if(!validKey(body.device))return {error:'Invalid garage device.'};
   // An installation identifier should not associate different careers on one tablet.
   body={...body,device:(await digest(id+body.device)).slice(0,32)}
  }
  return this.store.transactionSync(()=>this.profile(id,body));
 }
 finish({id,game,drivers}){
  if(this.one('SELECT 1 FROM archive WHERE id=?',id))return {ok:true};
  this.sql('INSERT INTO archive VALUES(?,?)',id,JSON.stringify(game));
  const ranked=game.rows.filter((row,i)=>row.laps.length===game.count&&drivers[i]);
  if(ranked.length<2||new Set(drivers.filter(Boolean)).size!==drivers.filter(Boolean).length)return {ok:true};
  game.rows.forEach(({name,laps},i)=>{
   const driver=drivers[i];
   if(!driver||laps.length!==game.count)return;
   const place=ranked.indexOf(game.rows[i]),total=laps.reduce((s,v)=>s+v,0);
   this.sql('INSERT INTO drivers(id,name) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name',driver,name);
   // Archived match IDs deduplicate wins. Ranked laps come from stats below.
   if(game.track===JESSE&&place===0)this.sql("INSERT INTO garage VALUES(?,'ranked',0,1,0) ON CONFLICT(driver,device) DO UPDATE SET web=min(3,web+1)",driver);
   for(const period of [0,week(game.at),month(game.at)]){
    this.sql('INSERT INTO stats VALUES(?,?,1,?,?,?,?) ON CONFLICT(period,driver) DO UPDATE SET races=races+1,wins=wins+excluded.wins,laps=laps+excluded.laps,ms=ms+excluded.ms,pts=pts+excluded.pts',period,driver,Number(place===0),laps.length,total,points[place])
   }
  });
  return {ok:true}
 }
 profile(id,b){
  const name=nick(b.name),kind=b.kind==='team'?'team':'crew',action=b.action;
  const mine=()=>this.one('SELECT * FROM drivers WHERE id=?',id)||{};
  const all=this.one('SELECT pts,laps,wins,races,ms FROM stats WHERE period=0 AND driver=?',id)||{pts:0,laps:0,wins:0,races:0,ms:0};
  const earned=all.laps+all.pts;
  if(action==='garage'){
   const {device,laps,web,santa}=b;
   if(!validKey(device)||!Number.isSafeInteger(laps)||laps<0||!Number.isSafeInteger(web)||web<0||typeof santa!=='boolean')
    return {error:'Invalid garage progress.'};
   this.sql("INSERT INTO drivers(id,name) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name WHERE drivers.name='' AND excluded.name<>''",id,name);
   // Each device sends its own cumulative counts, never a restored total.
   // Retries and out-of-order offline updates can only increase each counter.
   if(laps||web||santa)this.sql('INSERT INTO garage VALUES(?,?,?,?,?) ON CONFLICT(driver,device) DO UPDATE SET laps=max(laps,excluded.laps),web=max(web,excluded.web),santa=max(santa,excluded.santa)',
    id,device,Math.min(50,laps),Math.min(3,web),Number(santa));
  }
  if(['join','create','leave'].includes(action)){
   if(!name)return {error:'Pick a driver nickname first.'};
   let code=String(b.code||'');
   if(action==='create'){
    const title=String(b.title||'').trim().replace(/\s+/g,' ');
    if(!/^[a-zA-Z0-9 _-]{2,20}$/.test(title))return {error:'Use a name of 2–20 letters or numbers.'};
    do{code=newCode()}while(this.one('SELECT code FROM clubs WHERE code=?',code));
    this.sql('INSERT INTO clubs VALUES(?,?,?)',code,kind,title);
   }else if(action==='join'&&!this.one('SELECT code FROM clubs WHERE code=? AND kind=?',code,kind)){
    return {error:'Check the six digits and the group or team selection.'}
   }
   this.sql('INSERT INTO drivers(id,name,'+kind+') VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET '+kind+'=excluded.'+kind+',name=excluded.name',id,name,action==='leave'?null:code)
  }
  if(action==='buy'){
   const bit=b.colour===8?1:b.colour===9?2:0;
   const d=mine();
   if(!bit||!d.id||earned-d.spent<25)return {error:'Earn 25 coins in races with friends first.'};
   if(!(d.paints&bit))this.sql('UPDATE drivers SET spent=spent+25,paints=paints|? WHERE id=?',bit,id);
  }
  const driver=mine(),clubs={};
  let garage=null;
  if(driver.id){
   const g=this.one('SELECT sum(laps) AS laps,sum(web) AS web,max(santa) AS santa FROM garage WHERE driver=?',id);
   garage={laps:Math.min(50,all.laps+(g.laps||0)),web:Math.min(3,g.web||0),santa:!!g.santa};
  }
  for(const k of ['crew','team'])if(driver[k])clubs[k]=this.one('SELECT title,code FROM clubs WHERE code=?',driver[k]);
  const period=b.weekly?week(Date.now()):0;
  const scope=['crew','team'].includes(b.scope)?b.scope:null;
  const offset=Math.min(100000,Math.max(0,b.offset|0));
  const args=scope?[period,driver[scope]||'']: [period];
  const rows=this.sql('SELECT d.name,s.pts,s.races,s.wins,s.laps,s.ms,d.id=? AS me FROM stats s JOIN drivers d ON s.driver=d.id WHERE s.period=?'+(scope?' AND d.'+scope+'=?':'')+' ORDER BY s.pts DESC,s.wins DESC,s.races ASC,s.driver LIMIT 26 OFFSET ?',id,...args,offset);
  return {ok:true,rows:rows.slice(0,25),more:rows.length>25,all,clubs,coins:earned-(driver.spent||0),paints:driver.paints||0,name:driver.name,garage}
 }
}
