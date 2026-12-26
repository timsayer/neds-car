// Run alongside the local race Worker and static docs server. Use the actual
// sender with a moving synthetic test canvas so GPU speed doesn't skew results.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',
  args:['--disable-gpu','--allow-loopback-in-peer-connection','--disable-features=WebRtcHideLocalIpsWithMdns','--no-sandbox','--disable-dev-shm-usage','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
 const errors=[],root='http://127.0.0.1:8080/';
 try{
  const tv=await browser.newPage({viewport:{width:1920,height:1080}}),phone=await browser.newPage({viewport:{width:844,height:390},hasTouch:true});
  if(process.env.MODERN)await tv.addInitScript(()=>{window.RTCPeerConnection=undefined});
  for(const page of [tv,phone]){
   if(process.env.LOCAL_STUN)await page.route('**/tv/link.js*',async route=>{const res=await route.fetch();await route.fulfill({response:res,body:(await res.text()).replace('local?[]:',"local?[{urls:'stun:127.0.0.1:3478'}]:")})});
   page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(8000);
  }
  await tv.goto(root+(process.env.MODERN||process.env.DIRECT?'tv/':'tv/?legacy=1'));
  await tv.waitForFunction(()=>/^\d{3} \d{3}$/.test(document.getElementById('code').textContent));
  const code=(await tv.textContent('#code')).replace(' ','');
  await phone.route(root,async route=>{const res=await route.fetch();await route.fulfill({response:res,body:(await res.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')})});
  await phone.goto(root);
  await phone.evaluate(async()=>{
   const {setup}=await import('/tv/share.js');
   document.getElementById('loading').hidden=true;
   window.phase='drive';
   const view=setup(()=>({phase:window.phase,track:'Test circuit',mph:48}),()=>{},()=>'TIM');
   const c=document.createElement('canvas');c.width=1920;c.height=1080;
   const img=new Image();img.src='/tv/grid.webp';await img.decode();
   const ctx=c.getContext('2d');
   function draw(time){
    const x=Math.sin(time*.003)*75;
    ctx.drawImage(img,x-80,-45,2080,1170);
    ctx.fillStyle='white';ctx.font='bold 32px sans-serif';ctx.fillText('LAP 1  '+time.toFixed(0),70,70);
    view.frame(c,false);requestAnimationFrame(draw);
   }
   requestAnimationFrame(draw);
  });
  await phone.click('#tvButton');await phone.check('#tvHD');await phone.fill('#tvPin',code);await phone.click('#tvConnect');
  await tv.click('#yes');
  if(process.env.DIRECT){
   await tv.waitForFunction(()=>document.querySelector('.tile video')?.videoHeight===1080,null,{timeout:18000}).catch(async e=>{console.log(await tv.locator('.track').textContent(),errors);throw e});
   const v=tv.locator('.tile video');
   const first=await v.evaluate(el=>el.getVideoPlaybackQuality().totalVideoFrames);
   await tv.waitForFunction(n=>document.querySelector('.tile video').getVideoPlaybackQuality().totalVideoFrames>n+10,first);
   console.log('Direct HD',await v.evaluate(el=>[el.videoWidth,el.videoHeight]),await tv.locator('.track').textContent());assert.deepEqual(errors,[]);return;
  }
  await tv.waitForFunction(()=>document.querySelector('.tile img')?.naturalWidth===1920);
  await tv.waitForFunction(()=>document.querySelector('.track')?.textContent.includes('fps'));
  async function measure(){
   return tv.evaluate(()=>new Promise(resolve=>{
    const i=document.querySelector('.tile img'),start=performance.now();let frames=0,width=0,height=0;
    const load=()=>{if(i.naturalWidth){frames++;width=i.naturalWidth;height=i.naturalHeight}};i.addEventListener('load',load);
    setTimeout(()=>{i.removeEventListener('load',load);resolve({width,height,fps:frames*1000/(performance.now()-start),label:document.querySelector('.track').textContent})},3000);
   }));
  }
  const result=await measure();console.log('HD',result);
  // Full-size decoding was checked above. An overloaded host can step down.
  assert.match(result.label,/HD|Adaptive/);assert(result.fps>4);assert(result.width>=480&&result.width<=1920);
  if(process.env.REQUIRE_1080_30){assert.equal(result.height,1080);assert(result.fps>=29.5)}
  await phone.evaluate(()=>window.phase='coast');
  if(!process.env.MODERN)await tv.waitForFunction(()=>document.querySelector('.track')?.textContent.includes('fps avg'));
  await phone.evaluate(()=>window.phase='home');await tv.waitForSelector('#lobby');
  await phone.click('#tvButton');await phone.uncheck('#tvHD');await phone.click('#tvDone');
  await phone.evaluate(()=>window.phase='drive');
  await tv.waitForFunction(()=>document.querySelector('.tile img')?.naturalWidth===768);
  await phone.evaluate(()=>window.phase='pause');await tv.waitForSelector(".centre:visible");
  await phone.click('#tvButton');await phone.check('#tvHD');await phone.click('#tvDone');
  await tv.waitForFunction(()=>document.querySelector('.tile img')?.naturalWidth===1920);
  await tv.mouse.move(32,20);
  await tv.click('#end');await tv.click('#yes');await tv.waitForSelector('#retry');assert.deepEqual(errors,[]);
  console.log('1080p, next race and in-session quality change passed.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
