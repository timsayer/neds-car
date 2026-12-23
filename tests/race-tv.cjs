// Serve docs on 8080 and the racing Worker on 8877. Use separate browser
// contexts so the two real game clients have distinct player identities.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const root='http://127.0.0.1:8080/';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox','--allow-loopback-in-peer-connection','--disable-features=WebRtcHideLocalIpsWithMdns','--disable-dev-shm-usage','--disable-background-timer-throttling','--disable-renderer-backgrounding',...(process.env.GPU?[]:['--disable-webgl'])]});
 const errors=[];
 const shot=async(p,n)=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+n+'.jpg'})};
 async function create(tv=false){
  const p=await browser.newPage({viewport:tv?{width:1280,height:720}:{width:844,height:390},hasTouch:!tv});
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
  p.setDefaultTimeout(process.env.GPU?95000:25000);
  if(process.env.LOCAL_STUN)await p.route('**/tv/link.js*',async route=>{
   const response=await route.fetch();
   await route.fulfill({response,body:(await response.text()).replace("local?[]:", "local?[{urls:'stun:127.0.0.1:3478'}]:")});
  });
  if(tv&&process.env.LITE)await p.addInitScript(()=>window.RTCPeerConnection=undefined);
  await p.goto(root+(tv?'tv/':''));
  await p.waitForSelector(tv?'#code':'#tvButton');
  return p;
 }
 try{
  const tv=await create(true);
  await tv.waitForFunction(()=>/^\d{3} \d{3}$/.test(document.querySelector('#code').textContent));
  const code=(await tv.textContent('#code')).replace(' ','');await shot(tv,'lobby');
  async function pair(p,name){
   await p.click('#tvButton');await p.fill('#tvName',name);await p.fill('#tvPin',code);
   await shot(p,'phone');await p.click('#tvConnect');
   await tv.waitForSelector('#yes');assert((await tv.textContent('#question')).includes(name));
   await tv.keyboard.press('Enter');await p.waitForSelector('#tvButton.paired');
  }
  const a=await create(),b=await create();
  await pair(a,'TIM');await pair(b,'NED');console.log('Two approved senders');
  await a.click('#friends');await a.selectOption('#lapChoice','1');await a.fill('#tag','TIM');await a.click('#hostRace');
  await a.waitForSelector('#roomCode');
  await b.click('#friends');await b.fill('#joinCode',await a.textContent('#roomCode'));await b.fill('#tag','NED');await b.click('#joinRace');
  await b.click('#readyBtn');await a.click('#readyBtn:enabled');
  await tv.waitForFunction(()=>document.querySelectorAll('.tile').length===2);
  await a.waitForSelector('[data-state=drive] #hud');
  await tv.waitForFunction(()=>Array.from(document.querySelectorAll('.speed')).every(e=>parseInt(e.textContent)>0));
  await tv.waitForTimeout(2500);await shot(tv,'race');
  const pictures=()=>tv.evaluate(()=>Array.from(document.querySelectorAll('.tile'),t=>{
   const v=t.querySelector('video'),img=t.querySelector('img');
   return [v.videoWidth,v.getVideoPlaybackQuality?.().totalVideoFrames,img.naturalWidth,t.innerText];
  }));
  const first=await pictures();assert.equal(first.length,2);console.log(first);
  await a.keyboard.press('c');await tv.waitForTimeout(1300);
  const second=await pictures();console.log(second);
  assert(second.length===2&&second.every(([w,n,img],i)=>process.env.LITE?img>0:w>0&&n>first[i][1]));
  await tv.mouse.move(5,5);await tv.click('#split');await tv.waitForTimeout(3300);await shot(tv,'stacked');
  const rows=await tv.locator('.tile').evaluateAll(els=>els.map(e=>e.getBoundingClientRect().top));
  assert(rows[1]>rows[0]);
  await tv.locator('.tile').first().click();await tv.waitForFunction(()=>document.querySelectorAll('.tile').length===1);
  await tv.locator('.tile').first().click();await tv.waitForFunction(()=>document.querySelectorAll('.tile').length===2);
  await tv.click('#choose');await tv.click('#clear');await tv.locator('.person button').first().click();await shot(tv,'choose');
  await tv.click('#done');assert.equal(await tv.locator('.tile').count(),1);
  await tv.reload();await tv.waitForSelector('.tile');
  assert.equal(await tv.locator('.tile').count(),1);assert.equal((await tv.textContent('#code')).replace(' ',''),code);
  await tv.click('#choose');await tv.click('#all');await tv.click('#done');
  await tv.waitForFunction(()=>document.querySelectorAll('.tile').length===2);
  console.log('Split, focus, select and TV reload passed');
  for(const p of [a,b]){await p.click('#pause');await p.click('#homeButton');await p.waitForSelector('#tvButton.paired')}
  await tv.waitForSelector('#lobby');
  await a.click('#solo');await a.click('#drive');await a.waitForSelector('[data-state=drive] #hud');
  await tv.waitForSelector('.tile');await tv.waitForTimeout(3700);await shot(tv,'solo');
  assert.equal(await tv.locator('.tile').count(),1);
  const solo=await pictures();console.log('Next race without re-pairing',solo);
  assert(process.env.LITE?solo[0][2]>0:solo[0][0]>0);
  await a.click('#pause');await a.click('#tvManage');await a.click('#tvLeave');await tv.waitForSelector('#lobby');
  await tv.click('#end');await tv.click('#yes');await tv.waitForSelector('#retry');
  await b.waitForSelector('#tvButton:not(.paired)');
  assert.deepEqual(errors,[]);console.log('Disconnect and end passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
