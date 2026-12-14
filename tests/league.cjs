// Local-only integration. No test results are sent to the live leaderboard.
const WebSocket=require('ws'),assert=require('node:assert/strict');
const base='http://127.0.0.1:8877',origin='http://localhost:8080';
const wait=async(f,max=14000)=>{const t=Date.now();while(!f()){if(Date.now()-t>max)throw Error('Timeout '+f);await new Promise(r=>setTimeout(r,75))}};
const post=async(path,data)=>await (await fetch(base+'/'+path,{method:'POST',headers:{Origin:origin},body:typeof data==='string'?data:JSON.stringify(data)})).json();
async function test(){
 const {code,ticket}=await post('create',{});
 const open=async (i,key)=>{
  const s=new WebSocket(base.replace('http','ws')+'/'+code,{origin});
  const d={s,send:m=>s.send(JSON.stringify(m)),secret:crypto.randomUUID().replaceAll('-',''),name:'TEST'+i};
  s.on('open',()=>d.send({t:'join',ticket:key,name:d.name,secret:d.secret,night:false,level:0,track:2,count:1,boosts:false,design:[i]}));
  s.on('message',m=>{let msg=JSON.parse(m);d[msg.t]=msg});
  s.on('close',(_,reason)=>d.closed=String(reason));
  await wait(()=>d.room||d.closed);return d
 };
 const team=[await open(0,ticket)];
 for(let i=1;i<8;i++)team.push(await open(i));
 const a=team[0],b=team[1];
 assert.match((await open(8)).closed,/full/i);
 for(const x of team.slice(1))x.send({t:'ready',value:true});
 await wait(()=>a.room.seats.slice(1).every(x=>x.ready));
 a.send({t:'start'});await wait(()=>team.every(x=>x.grid));
 assert.equal(a.grid.designs[5][0],5);
 const tick=setInterval(()=>team.forEach(x=>{if(x.s.readyState===1)x.send({t:'input',steer:0})}),400);
 await wait(()=>a.frame);
 team[7].send({t:'leave'});
 const driver=(x,props)=>post('profile',{name:x.name,secret:x.secret,...props});
 const c=await driver(a,{action:'create',kind:'team',title:'Turbo Test'});
 await driver(b,{action:'join',kind:'team',code:c.clubs.team.code});
 console.log('Eight-driver start, custom designs, ninth refused, team created & joined');
 await wait(()=>a.result?.key,135000);
 clearInterval(tick);
 const out=await post('scores',a.result.key);
 assert.deepEqual(out.race,a.result.game);assert.equal(out.race.rows[7].points,0);
 const d=await driver(a,{scope:'team',weekly:true});
 assert.equal(d.rows.length,2);assert.equal(d.all.races,1);
 assert.equal((await driver(team[7],{})).all.races,0);
 console.log('Confirmed archive, DNF, weekly team table and race awards',out.race.rows);
 team.forEach(x=>x.s.close())
}
test().then(()=>process.exit(0)).catch(e=>{console.error(e);process.exit(1)})
