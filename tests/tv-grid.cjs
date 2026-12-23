// Capacity integration test with ten independent game clients and a TV.
// Use LITE=1 to force JPEG fallback on machines without video decoders.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const root='http://127.0.0.1:8080/';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox','--allow-loopback-in-peer-connection','--disable-features=WebRtcHideLocalIpsWithMdns','--disable-dev-shm-usage','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-webgl']});
 const errors=[];
 async function page(tv=false){
  const p=await browser.newPage({viewport:tv?{width:1440,height:810}:{width:568,height:320},hasTouch:!tv});
  p.setDefaultTimeout(55000);
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
  if(tv&&process.env.LITE)await p.addInitScript(()=>window.RTCPeerConnection=undefined);
  if(process.env.LOCAL_STUN)await p.route('**/tv/link.js*',async route=>{
   const response=await route.fetch();
   await route.fulfill({response,body:(await response.text()).replace("local?[]:", "local?[{urls:'stun:127.0.0.1:3478'}]:")});
  });
  await p.goto(root+(tv?'tv/':''),{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForSelector(tv?'#code':'#tvButton');
  return p;
 }
 try{
  const tv=await page(true);
  const players=[];
  for(let i=0;i<5;i++)players.push(...await Promise.all([page(),page()]));
  const code=(await tv.textContent('#code')).replace(' ','');
  const names=['TIM','NED','JET','STAR','BOLT','PIP','NOVA','AERO','SKY','COMET'];
  let race;
  for(const [i,p] of players.entries()){
   await p.click('#tvButton');await p.fill('#tvName',names[i]);await p.fill('#tvPin',code);await p.click('#tvConnect');
   await tv.waitForSelector('#yes');await tv.click('#yes');await p.waitForSelector('#tvButton.paired');
   await p.click('#friends');await p.fill('#tag',names[i]);
   if(!i){await p.click('#hostRace');await p.waitForSelector('#roomCode');race=await p.textContent('#roomCode')}
   else{await p.fill('#joinCode',race);await p.click('#joinRace');await p.click('#readyBtn')}
   console.log('On grid',i+1);
  }
  const host=players[0];await host.waitForSelector('#readyBtn:enabled');
  if(process.env.SHOTS)await host.screenshot({path:process.env.SHOTS+'/ten-lobby.jpg'});
  assert.equal(await host.locator('#players span').count(),10);
  await host.click('#readyBtn');
  const count=n=>tv.waitForFunction(n=>document.querySelectorAll('.tile').length===n,n);
  await count(10);
  await tv.waitForFunction(()=>[...document.querySelectorAll('.tile')].every(t=>{
   const v=t.querySelector('video'),img=t.querySelector('img');
   return parseInt(t.querySelector('.speed').textContent)>0&&(v.videoWidth||img.naturalWidth);
  }));
  await tv.waitForTimeout(3400);
  const data=await tv.locator('.tile').evaluateAll(els=>els.map(e=>[e.querySelector('strong').textContent,e.querySelector('b').textContent,e.querySelector('video').videoWidth,e.querySelector('img').naturalWidth]));
  console.log('Ten pictures',data);assert.equal(data.length,10);assert.equal(new Set(data.map(r=>r[1])).size,10);
  if(process.env.SHOTS)await tv.screenshot({path:process.env.SHOTS+'/ten.jpg'});
  await tv.mouse.move(13,15);await tv.click('#choose');await tv.click('#four');await tv.click('#done');await count(4);
  console.log('First four');
  await tv.click('#choose');await tv.click('#all');await tv.click('#done');await count(10);
  await Promise.all(players.slice(-2).map(p=>p.close()));
  await count(8);console.log('Two leave, eight remain');
  await tv.mouse.move(35,15);await tv.click('#choose');await tv.click('#clear');
  for(const name of names.slice(0,2))await tv.getByRole('button',{name,exact:true}).click();
  await tv.click('#done');await count(2);
  assert.deepEqual(await tv.locator('.tile strong').allTextContents(),['TIM','NED']);
  assert.deepEqual(errors,[]);console.log('Two chosen from eight passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
