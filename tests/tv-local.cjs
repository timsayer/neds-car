// Run with the race relay on 8877 and docs on 8080.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',
 args:['--no-sandbox','--disable-dev-shm-usage','--disable-background-timer-throttling','--disable-renderer-backgrounding','--allow-loopback-in-peer-connection','--disable-features=WebRtcHideLocalIpsWithMdns','--enable-unsafe-swiftshader']});
 const root='http://127.0.0.1:8080/',err=[];
 const tv=await browser.newPage({viewport:{width:1280,height:720}}),phone=await browser.newPage({viewport:{width:844,height:390},hasTouch:true});
 for(const p of [tv,phone]){
  if(process.env.LOCAL_STUN)await p.route('**/tv/link.js*',async route=>{const res=await route.fetch();await route.fulfill({response:res,body:(await res.text()).replace('local?[]:',"local?[{urls:'stun:127.0.0.1:3478'}]:")})});
  p.on('pageerror' ,e=>{err.push(e.message);console.log(e.stack?.slice(0,500))});
  p.on('console',m=>{if(m.type()==='warning'&&/Light view/.test(m.text()))console.log(m.text())});
  p.setDefaultTimeout(process.env.REAL?60000:20000);
 }
 try{
  if(process.env.SLOW)await tv.addInitScript(()=>{
   // Simulate 5 Hz callbacks, without claiming to emulate Fire OS hardware.
   window.requestAnimationFrame=fn=>setTimeout(()=>fn(performance.now()),200);
   window.cancelAnimationFrame=clearTimeout;
  });
  await tv.goto(root+'tv/'+(process.env.MODERN?'':'?legacy=1'));
  await tv.waitForFunction(()=>/^\d{3} \d{3}$/.test(document.getElementById('code').textContent));
  const code=(await tv.textContent('#code')).replace(' ','');
  if(process.env.REAL){await phone.emulateMedia({reducedMotion:'reduce'});await phone.addInitScript(()=>{const orig=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return t==='webgl2'?null:orig.call(this,t,...a)}})}
  if(!process.env.REAL)await phone.route(root,async route=>{const res=await route.fetch();await route.fulfill({response:res,body:(await res.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')})});
  await phone.goto(root);
  if(!process.env.REAL)await phone.evaluate(async()=>{
   const {setup}=await import('/tv/share.js');
   document.getElementById('loading').hidden=true;
   window.phase='drive';window.roadId=36;
   const view=setup(()=>({phase:window.phase,track:'Rome',mph:48,place:1,total:4,unit:'Lap',lap:1,time:'0:05'}),
    ()=>{},()=>'TIM',()=>window.phase==='home'?null:{id:window.roadId,b:1,c:[0,1,2,3].map(i=>[Math.round(3000+performance.now()*2)+i*650,Math.round(Math.cos(i)*220),200,0,0,i,0,0,i,1,0])});
   const c=document.createElement('canvas');c.width=1280;c.height=720;
   const ctx=c.getContext('2d');function draw(){ctx.fillStyle='#399';ctx.fillRect(0,0,1280,720);view.frame(c,false);requestAnimationFrame(draw)}draw();
  });
  await phone.click('#tvButton');await phone.selectOption('#tvEngine',process.env.DEEP?'world':'road');
  await phone.selectOption('#tvLayout',process.env.LAYOUT||'1');await phone.check('#tvTest');
  if(process.env.REAL)await phone.check('#tvRest');
  await phone.fill('#tvPin',code);await phone.fill('#tvName','HDTEST');await phone.click('#tvConnect');
  await tv.click('#yes');await phone.waitForSelector('#tvPair',{state:'hidden'});
  if(process.env.REAL){
   await phone.click('#solo');await phone.selectOption('#circuit',{label:'22 · Rome'});if(process.env.GRID){
    await phone.selectOption('#opponents','9');await phone.click('#drive');
   }else await phone.click('#practice');
   await phone.waitForSelector('#tvRestore',{timeout:40000});
  }
  await tv.waitForSelector('canvas.road');
  if(!process.env.DEEP)await tv.waitForFunction(()=>/\b[1-9]\d* fps/.test(document.querySelector('.track').textContent));
  if(process.env.DEEP)await tv.waitForFunction(()=>/3D/.test(document.querySelector('.track').textContent),null,{timeout:40000});
  if(process.env.LOCAL_STUN)await tv.waitForFunction(()=>/direct/.test(document.querySelector('.track').textContent));
  console.log('First',await tv.textContent('.track'));
  if(process.env.SLOW){
   await tv.waitForFunction(()=>document.querySelector('canvas.road')?.height===360,null,{timeout:25000});
   assert.match(await tv.textContent('.track'),/360p auto/);
   console.log('Auto reduced backing store to 360p under simulated slow callbacks');
  }
  if(process.env.REAL){
   assert.equal(await phone.locator('#tvController').evaluate(el=>getComputedStyle(el).display),'flex');
   await phone.screenshot({path:'qa/tv-controller.png'});
  }
  if(process.env.GRID)await tv.waitForFunction(()=>/10/.test(document.querySelector('.name b').textContent));
  require('node:fs').mkdirSync('qa',{recursive:true});
  await tv.screenshot({path:'qa/'+(process.env.CASE||'road')+'.png'});
  if(process.env.LONG){
   await tv.waitForFunction(()=>/Test [1-9]/.test(document.querySelector('.track').textContent));
   await tv.waitForFunction(()=>/Test saved/.test(document.querySelector('.track').textContent),null,{timeout:75000});
   await tv.mouse.move(75,55);await tv.click('#details');console.log(await tv.textContent('#results'));await tv.click('#closeReport');
  }
  if(process.env.REAL){await phone.click('#tvRestore');await phone.waitForSelector('#tvRestore',{state:'hidden'});}
  else{
   await phone.evaluate(()=>window.phase='home');await tv.waitForSelector('#lobby');
   await phone.click('#tvButton');await phone.selectOption('#tvEngine','video');await phone.click('#tvDone');
   await phone.evaluate(()=>window.phase='drive');
   await tv.waitForFunction(()=>!document.querySelector('.road')&&document.querySelector('.tile')&&(document.querySelector('.tile img').naturalWidth>0||document.querySelector('.tile video')?.videoWidth>0));
   console.log('Video restored',await tv.textContent('.track'));
  }
  assert.deepEqual(err,[]);
 }catch(e){console.log((await tv.locator('body').innerText()).slice(0,320),(await phone.locator('body').innerText()).slice(0,260));throw e}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
