// Run against docs on 8080 and the actual race Worker on 8877.
// Exercises the ES5 viewer with independently connected synthetic racers
// sending state and changing JPEGs using the existing approved protocol.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root='http://127.0.0.1:8080/',base='ws://127.0.0.1:8877';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn,ms=10000){const end=Date.now()+ms;while(Date.now()<end){if(await fn())return;await sleep(80)}throw Error('Timed out');}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
 const peers=[],errors=[];
 try{
  const tv=await browser.newPage({viewport:{width:1280,height:720}});
  // Model the missing modern APIs separately from the explicit fallback URL.
  await tv.addInitScript(()=>{
   delete Element.prototype.replaceChildren;delete window.TextDecoder;
   delete window.RTCPeerConnection;delete window.RTCPeerConnectionIceEvent;
   // Playwright itself needs Map and Set for its injected selectors.
   delete Uint8Array.prototype.slice;
  });
  tv.on('pageerror',e=>errors.push(e.message));
  await tv.goto(root+'tv/');
  await tv.waitForFunction(()=>/^\d{3} \d{3}$/.test(document.getElementById('code').textContent));
  assert.equal(await tv.getAttribute('body','data-tv-mode'),'legacy');
  assert.equal(await tv.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(7, 22, 48)');
  const code=(await tv.textContent('#code')).replace(' ','');
  const jpg=await tv.evaluate(()=>{
   const c=document.createElement('canvas');c.width=480;c.height=270;
   const ctx=c.getContext('2d');
   return ['#1b69a1','#ba5141'].map(color=>{ctx.fillStyle=color;ctx.fillRect(0,0,480,270);ctx.fillStyle='#fff';ctx.font='32px Arial';ctx.fillText('RACE TV TEST',120,130);return c.toDataURL('image/jpeg',.58).split(',')[1];});
  });
  async function driver(name,place){
   const p={name,phase:'drive',mode:'off',paired:false,tick:0};
   const s=new WebSocket(base+'/tv/'+code);p.s=s;peers.push(p);
   s.addEventListener('open',()=>s.send(JSON.stringify({t:'pair',name,key:crypto.randomBytes(16).toString('hex')})));
   s.addEventListener('message',e=>{if(typeof e.data!=='string')return;let m=JSON.parse(e.data);if(m.t==='paired')p.paired=true;if(m.t==='watch')p.mode=m.mode;});
   await tv.waitForSelector('#yes',{state:'visible'});assert((await tv.textContent('#question')).includes(name));
   await tv.click('#yes');await until(()=>p.paired&&p.mode==='lite');
   p.timer=setInterval(()=>{
    if(s.readyState!==1)return;
    s.send(JSON.stringify({t:'state',value:{phase:p.phase,unit:'LAP',lap:'1/3',mph:44,time:'0:09.2',track:'Test circuit',place,total:2,progress:.25}}));
    if(p.mode==='lite'&&p.phase!=='home')s.send(Buffer.from(jpg[(p.tick++)%2],'base64'));
   },200);
   return p;
  }
  const tim=await driver('TIM',1),ned=await driver('NED',2);
  const pictures=()=>tv.evaluate(()=>Array.from(document.querySelectorAll('.tile img')).map(i=>[i.naturalWidth,i.src]));
  await until(async()=>{let a=await pictures();return a.length===2&&a.every(x=>x[0]===480)});
  const first=await pictures();assert(first.every(x=>x[1].startsWith('blob:')||x[1].startsWith('data:image/jpeg')));
  // Check changing actual pixels, not only the app status.
  await until(async()=>{let a=await pictures();return a.some((x,i)=>x[1]!==first[i][1])});
  if(process.env.SHOTS)await tv.screenshot({path:process.env.SHOTS+'/legacy-race.png'});
  await tv.mouse.move(5,5);await tv.click('#split');
  const tops=await tv.locator('.tile').evaluateAll(els=>els.map(el=>el.getBoundingClientRect().top));
  assert(tops[1]>tops[0]);
  await tv.locator('.tile').first().click();assert.equal(await tv.locator('.tile').count(),1);
  await tv.locator('.tile').first().click();assert.equal(await tv.locator('.tile').count(),2);
  await tv.click('#choose');await tv.click('#clear');await tv.locator('.person button').first().click();await tv.click('#done');
  assert.equal(await tv.locator('.tile').count(),1);
  await tv.reload();await tv.waitForFunction(()=>document.querySelectorAll('.tile img').length===1&&document.querySelector('.tile img').naturalWidth===480);
  assert.equal((await tv.textContent('#code')).replace(' ',''),code);
  await tv.click('#choose');await tv.click('#all');await tv.click('#done');
  await tv.waitForFunction(()=>document.querySelectorAll('.tile img').length===2);
  tim.phase=ned.phase='home';await tv.waitForSelector('#lobby');tim.phase='drive';
  await tv.waitForFunction(()=>document.querySelectorAll('.tile img').length===1&&document.querySelector('.tile img').naturalWidth===480);
  // Existing participants can leave without affecting the other client.
  ned.s.send(JSON.stringify({t:'leave'}));await until(async()=>!(await tv.textContent('#choose')).includes('/2'));
  await tv.click('#end');await tv.click('#yes');await tv.waitForSelector('#retry');
  assert.deepEqual(errors,[]);console.log('Legacy auto-detection, pairing, changing images, split, focus, selection, reload, next race, leave and end passed');
  // Verify a current browser still gets the original modern viewer.
  const modern=await browser.newPage({viewport:{width:1280,height:720}});modern.on('pageerror',e=>errors.push(e.message));
  await modern.goto(root+'tv/');await modern.waitForFunction(()=>/^\d{3} \d{3}$/.test(document.getElementById('code').textContent));
  assert.equal(await modern.getAttribute('body','data-tv-mode'),null);
  assert((await modern.getAttribute('#tvstyle','href')).includes('screen.css'));
  await modern.click('#end');await modern.click('#yes');await modern.waitForSelector('#retry');
  assert.deepEqual(errors,[]);console.log('Modern pairing lobby and end session passed');
 }finally{for(const p of peers){clearInterval(p.timer);try{p.s.close()}catch(e){}}await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
