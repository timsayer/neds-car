import {courses,nick} from '../docs/courses.js';
import {alphabet} from '../docs/net.js';
import {digest,validKey} from './board.js';
const token=()=>crypto.randomUUID().replaceAll('-','');
const code=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>alphabet[n%alphabet.length]).join('');
const now=()=>Date.now(), integer=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
const validRef=s=>typeof s==='string'&&/^[a-f0-9]{32}$/.test(s);
const month=t=>{const d=new Date(t);return -(d.getUTCFullYear()*12+d.getUTCMonth()+1)};
const week=t=>Math.floor((t+3*86400000)/604800000);
const periods={all:()=>0,week,month};
const kinds=['family','friends','team'];
export {month};
export class Social {
 constructor(store,env){
  this.env=env;this.store=store;this.sql=(q,...a)=>store.sql.exec(q,...a).toArray();this.one=(...a)=>this.sql(...a)[0];
  this.sql('CREATE TABLE IF NOT EXISTS social_profiles (driver TEXT PRIMARY KEY, ref TEXT UNIQUE, invite TEXT UNIQUE, name TEXT, seen INTEGER DEFAULT 0, playing INTEGER DEFAULT 0, visible INTEGER DEFAULT 1)');
  this.sql('CREATE TABLE IF NOT EXISTS social_friends (a TEXT, b TEXT, requested TEXT, accepted INTEGER DEFAULT 0, PRIMARY KEY(a,b))');
  this.sql('CREATE TABLE IF NOT EXISTS social_groups (id TEXT PRIMARY KEY, invite TEXT UNIQUE, title TEXT, kind TEXT, owner TEXT)');
  this.sql('CREATE TABLE IF NOT EXISTS social_members (club TEXT, driver TEXT, PRIMARY KEY(club,driver))');
  this.sql('CREATE TABLE IF NOT EXISTS social_progress (driver TEXT, device TEXT, races INTEGER, wins INTEGER, laps INTEGER, trials INTEGER, PRIMARY KEY(driver,device))');
  this.sql('CREATE TABLE IF NOT EXISTS social_stars (driver TEXT, chapter INTEGER, stars INTEGER, PRIMARY KEY(driver,chapter))');
  this.sql('CREATE TABLE IF NOT EXISTS social_bests (driver TEXT, track INTEGER, level INTEGER, layout INTEGER, ms INTEGER, PRIMARY KEY(driver,track,level,layout))');
  this.sql('CREATE TABLE IF NOT EXISTS social_queue (driver TEXT PRIMARY KEY, expires INTEGER, room TEXT, ticket TEXT, peer TEXT, alias TEXT)');
 }
 async serve(b){
  if(!validKey(b?.secret))return {error:'Driver key unavailable.'};
  const id=await digest(b.secret),name=nick(b.name);
  if(!name)return {error:'Choose a racing nickname first.'};
  const device=b.device&&validKey(b.device)?await digest(id+b.device):null;
  const reply=this.store.transactionSync(()=>this.apply(id,name,b,device));
  if(b.action==='match'&&reply.room){
   // The room is initialized idempotently for exactly the two assigned tickets.
   const pair=this.sql('SELECT ticket,alias FROM social_queue WHERE room=? ORDER BY alias',reply.room);
   if(pair.length!==2)return {error:'Opponent left. Search again.'};
   try{
    const obj=this.env.ROOMS.get(this.env.ROOMS.idFromName(reply.room));
    const r=await obj.fetch('https://room/public-init',{method:'POST',body:JSON.stringify({pair})});
    if(!r.ok)throw Error();
   }catch{return {error:'Match unavailable. Cancel and try again.'}}
  }
  return reply;
 }
 apply(id,name,b,device){
  const action=b.action||'view',t=now();
  this.sql('INSERT INTO social_profiles(driver,ref,invite,name) VALUES(?,?,?,?) ON CONFLICT(driver) DO UPDATE SET name=excluded.name',id,token(),token(),name);
  const me=()=>this.one('SELECT * FROM social_profiles WHERE driver=?',id);
  if(action==='visibility')this.sql('UPDATE social_profiles SET visible=? WHERE driver=?',Number(b.visible===true),id);
  if(action==='rotate_friend')this.sql('UPDATE social_profiles SET invite=? WHERE driver=?',token(),id);
  if(action==='heartbeat'){
   this.sql('UPDATE social_profiles SET seen=?,playing=? WHERE driver=?',t,Number(b.playing===true),id);
   return {ok:true};
  }
  if(action==='progress'){
   const p=b.progress;
   if(!device||!p||!['races','wins','laps','trials'].every(k=>integer(p[k],1000000))||p.wins>p.races||
    !Array.isArray(p.stars)||p.stars.length!==5||!p.stars.every(x=>integer(x,3))||
    !Array.isArray(p.bests)||p.bests.length>160||p.bests.some(x=>!Array.isArray(x)||x.length!==4||
     !integer(x[0],courses.length-1)||!integer(x[1],2)||!integer(x[2],x[0]===29?6:5)||x[2]<1||!integer(x[3],86400000)||x[3]===0))
    return {error:'Invalid solo progress.'};
   this.sql('INSERT INTO social_progress VALUES(?,?,?,?,?,?) ON CONFLICT(driver,device) DO UPDATE SET races=max(races,excluded.races),wins=max(wins,excluded.wins),laps=max(laps,excluded.laps),trials=max(trials,excluded.trials)',id,device,p.races,p.wins,p.laps,p.trials);
   p.stars.forEach((v,i)=>this.sql('INSERT INTO social_stars VALUES(?,?,?) ON CONFLICT(driver,chapter) DO UPDATE SET stars=max(stars,excluded.stars)',id,i,v));
   for(const [track,level,layout,ms] of p.bests)this.sql('INSERT INTO social_bests VALUES(?,?,?,?,?) ON CONFLICT(driver,track,level,layout) DO UPDATE SET ms=min(ms,excluded.ms)',id,track,level,layout,ms);
   return {ok:true};
  }
  if(action==='friend_request'){
   const other=validRef(b.invite)&&this.one('SELECT driver FROM social_profiles WHERE invite=?',b.invite);
   if(!other||other.driver===id)return {error:'Check the friend invitation.'};
   const count=this.one('SELECT count(*) AS n FROM social_friends WHERE a=? OR b=?',id,id).n;
   const otherCount=this.one('SELECT count(*) AS n FROM social_friends WHERE a=? OR b=?',other.driver,other.driver).n;
   if(count>=60||otherCount>=60)return {error:'Friend limit reached.'};
   const [a,c]=[id,other.driver].sort(),old=this.one('SELECT * FROM social_friends WHERE a=? AND b=?',a,c);
   if(!old)this.sql('INSERT INTO social_friends VALUES(?,?,?,0)',a,c,id);
   // Reciprocal requests are mutual consent.
   else if(old.requested!==id)this.sql('UPDATE social_friends SET accepted=1 WHERE a=? AND b=?',a,c);
  }
  if(['friend_accept','friend_remove'].includes(action)){
   const other=validRef(b.ref)&&this.one('SELECT driver FROM social_profiles WHERE ref=?',b.ref);
   if(!other||other.driver===id)return {error:'Friend unavailable.'};
   const [a,c]=[id,other.driver].sort();
   if(action==='friend_accept')this.sql('UPDATE social_friends SET accepted=1 WHERE a=? AND b=? AND requested<>?',a,c,id);
   else this.sql('DELETE FROM social_friends WHERE a=? AND b=?',a,c);
  }
  if(action==='group_create'){
   const title=String(b.title||'').trim();
   if(!kinds.includes(b.kind)||!/^[-a-zA-Z0-9 _]{2,24}$/.test(title))return {error:'Choose a group type and name (2–24 characters).'};
   if(this.one('SELECT count(*) AS n FROM social_members WHERE driver=?',id).n>=12)return {error:'Group limit reached.'};
   const group=token();
   this.sql('INSERT INTO social_groups VALUES(?,?,?,?,?)',group,token(),title,b.kind,id);
   this.sql('INSERT INTO social_members VALUES(?,?)',group,id);
  }
  if(action==='group_join'){
   const g=validRef(b.invite)&&this.one('SELECT id FROM social_groups WHERE invite=?',b.invite);
   if(!g)return {error:'Check the group invitation.'};
   if(this.one('SELECT count(*) AS n FROM social_members WHERE driver=?',id).n>=12||this.one('SELECT count(*) AS n FROM social_members WHERE club=?',g.id).n>=60)return {error:'Group limit reached.'};
   this.sql('INSERT OR IGNORE INTO social_members VALUES(?,?)',g.id,id);
  }
  if(action==='group_leave'){
   const g=this.one('SELECT * FROM social_groups WHERE id=?',String(b.group||''));
   if(g&&this.one('SELECT 1 FROM social_members WHERE club=? AND driver=?',g.id,id)){
    this.sql('DELETE FROM social_members WHERE club=? AND driver=?',g.id,id);
    if(g.owner===id){
     const next=this.one('SELECT driver FROM social_members WHERE club=? ORDER BY driver LIMIT 1',g.id);
     if(next)this.sql('UPDATE social_groups SET owner=?,invite=? WHERE id=?',next.driver,token(),g.id);
     else this.sql('DELETE FROM social_groups WHERE id=?',g.id);
    }
   }
  }
  if(action==='group_rotate')this.sql('UPDATE social_groups SET invite=? WHERE id=? AND owner=?',token(),String(b.group||''),id);
  if(action==='group_remove'&&validRef(b.ref)){
   const member=this.one('SELECT driver FROM social_profiles WHERE ref=?',b.ref);
   if(member&&member.driver!==id&&this.one('SELECT 1 FROM social_groups WHERE id=? AND owner=?',String(b.group||''),id)){
    this.sql('DELETE FROM social_members WHERE club=? AND driver=?',b.group,member.driver);
    this.sql('UPDATE social_groups SET invite=? WHERE id=?',token(),b.group);
   }
  }
  if(action==='match_cancel'){
   const m=this.one('SELECT room FROM social_queue WHERE driver=?',id);
   if(m?.room)this.sql('DELETE FROM social_queue WHERE room=?',m.room);
   else this.sql('DELETE FROM social_queue WHERE driver=?',id);
   return {ok:true}
  }
  if(action==='match'){
   this.sql('DELETE FROM social_queue WHERE expires<?',t);
   const mine=this.one('SELECT * FROM social_queue WHERE driver=?',id);
   if(mine?.room)return {ok:true,room:mine.room,ticket:mine.ticket,alias:mine.alias};
   const peer=this.one('SELECT driver FROM social_queue WHERE driver<>? AND room IS NULL ORDER BY expires LIMIT 1',id);
   if(peer){
    let room;do{room=code()}while(this.one('SELECT 1 FROM social_queue WHERE room=?',room));
    const ticket=token(),other=token();
    this.sql('INSERT OR REPLACE INTO social_queue VALUES(?,?,?,?,?,?)',id,t+90000,room,ticket,peer.driver,'RACER-2');
    this.sql('UPDATE social_queue SET expires=?,room=?,ticket=?,peer=?,alias=? WHERE driver=?',t+90000,room,other,id,'RACER-1',peer.driver);
    return {ok:true,room,ticket,alias:'RACER-2'}
   }
   this.sql('INSERT OR REPLACE INTO social_queue VALUES(?,?,NULL,NULL,NULL,NULL)',id,t+20000);
   return {ok:true,waiting:true};
  }
  return this.view(id,b,me(),t);
 }
 view(id,b,me,t){
  const edges=this.sql('SELECT * FROM social_friends WHERE a=? OR b=?',id,id);
  const groups=this.sql('SELECT g.* FROM social_groups g JOIN social_members m ON g.id=m.club WHERE m.driver=? ORDER BY g.kind,g.title',id)
   .map(g=>({id:g.id,title:g.title,kind:g.kind,owner:g.owner===id,invite:g.owner===id?g.invite:null}));
  const group=groups.find(g=>g.id===b.group);
  const other=e=>e.a===id?e.b:e.a;
  const pending=edges.filter(e=>!e.accepted).map(e=>{
   const p=this.one('SELECT ref,name FROM social_profiles WHERE driver=?',other(e));
   return {...p,incoming:e.requested!==id}
  });
  const ids=group?this.sql('SELECT driver FROM social_members WHERE club=?',group.id).map(x=>x.driver):[id,...edges.filter(e=>e.accepted).map(other)];
  const period=(Object.hasOwn(periods,b.period)?periods[b.period]:periods.all)(t);
  const rows=ids.map(driver=>{
   const p=this.one('SELECT name,ref,visible,seen,playing FROM social_profiles WHERE driver=?',driver);
   const s=this.one('SELECT pts,races,wins,laps,ms FROM stats WHERE driver=? AND period=?',driver,period)||{pts:0,races:0,wins:0,laps:0,ms:0};
   const solo=this.one('SELECT coalesce(sum(races),0) AS races,coalesce(sum(wins),0) AS wins,coalesce(sum(laps),0) AS laps,coalesce(sum(trials),0) AS trials FROM social_progress WHERE driver=?',driver);
   const stars=this.sql('SELECT chapter,stars FROM social_stars WHERE driver=? ORDER BY chapter',driver);
   const bests=this.sql('SELECT track,level,layout,ms FROM social_bests WHERE driver=? ORDER BY track,level,layout',driver);
   const garage=this.one('SELECT coalesce(sum(laps),0) AS laps,coalesce(sum(web),0) AS web,coalesce(max(santa),0) AS santa FROM garage WHERE driver=?',driver);
   const lifetime=this.one('SELECT laps FROM stats WHERE driver=? AND period=0',driver)?.laps||0;
   const unlocked=[1,5,10,15,20,30,50].filter(n=>garage.laps+lifetime>=n).length+Number(garage.web>=3)+Number(!!garage.santa);
   const age=t-p.seen,online=!p.visible?'hidden':age<120000?(p.playing?'playing':'online'):age<300000?'recent':'offline';
   return {ref:p.ref,name:p.name,me:driver===id,online,ranked:s,solo,stars:stars.map(x=>x.stars),bests,unlocked};
  }).sort((a,b)=>b.ranked.pts-a.ranked.pts||b.ranked.wins-a.ranked.wins||a.ranked.races-b.ranked.races||a.name.localeCompare(b.name));
  return {ok:true,invite:me.invite,visible:!!me.visible,pending,groups,rows,group:group?.id||null};
 }
}
