const WebSocket=require('ws'),assert=require('node:assert/strict');
const base=process.env.RACE_URL||'http://127.0.0.1:8877',origin=base.startsWith('https:')?'https://timsayer.github.io':'http://localhost:8080';
const delay=ms=>new Promise(ok=>setTimeout(ok,ms));
const wait=async(f,max=6500)=>{let t=Date.now();while(!f()){if(Date.now()-t>max)throw Error('Timed out '+f);await delay(50)}};
async function go(){
 const res=await fetch(base+'/create',{method:'POST',headers:{Origin:origin}});
 assert.equal(res.status,200);
 const {code,ticket}=await res.json();
 assert.equal(code.length,6);
 const open=(name,key)=>{
  const s=new WebSocket(base.replace('http','ws')+'/'+code,{origin});
  const d={s,send:m=>s.send(JSON.stringify(m))};
  s.on('open',()=>d.send({t:'join',ticket:key,name,night:!!process.env.DARK,level:0}));
  s.on('message',m=>{let msg=JSON.parse(m);d[msg.t]=msg;if(msg.events?.bump)d.bump=true});
  s.on('close',(_,reason)=>d.closed=String(reason));
  s.on('error',e=>console.log(e.message));
  return d;
 };
 const a=open('AAA',ticket);await wait(()=>a.room);
 let b=open('BBB');await wait(()=>b.room&&a.room.seats.length===2);
 assert.equal(a.room.host,0);assert.equal(b.room.me,1);
 const dup=open('AAA');await wait(()=>dup.closed);assert(dup.closed.includes('Tag taken'));
 b.send({t:'start'});a.send({t:'start'});await delay(250);assert(!a.grid);
 b.send({t:'ready',value:true});await wait(()=>a.room.seats[1].ready);
 a.send({t:'start'});await wait(()=>a.grid&&b.grid);
 const late=open('CCC');await wait(()=>late.closed);assert(late.closed.includes('started'));
 await wait(()=>a.frame&&b.frame);
 a.send({t:'input',steer:1});b.send({t:'input',steer:-1});
 await wait(()=>a.bump&&b.bump);console.log('Private room, unique tags, host start, ready checks, late join and shared contact passed');
 const token=b.seat.ticket;b.s.close();await delay(350);b=open('BBB',token);
 await wait(()=>b.frame);assert.equal(b.grid.me,1);assert(b.frame.time>.2);
 console.log('Reconnect passed');
 const echo=setInterval(()=>console.log('Seconds',a.frame?.time,b.frame?.time),30000);
 await wait(()=>a.result&&b.result,320000);
 assert.deepEqual(a.result.game,b.result.game);
 assert(a.result.game.rows.every(r=>r.laps.length===3));console.log('Three laps each',a.result.game.rows);
 if(process.env.CHECK_STORE){
  const echo=setInterval(()=>console.log('Seconds',a.frame?.time,b.frame?.time),30000);
 await wait(()=>a.result.key||a.result.key===null,32000);
  assert(a.result.key);
  const out=await (await fetch(base+'/scores',{method:'POST',body:a.result.key,headers:{Origin:origin}})).json();
  assert(out.ok);assert.deepEqual(out.race.rows,a.result.game.rows);console.log('Google results match');
 }
 a.s.close();b.s.close()
}
go().then(()=>process.exit(0)).catch(e=>{console.error(e);process.exit(1)});
