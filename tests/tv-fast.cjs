// Run alongside the local race Worker and static docs server. Use the actual
// sender with a moving synthetic test canvas so GPU speed doesn't skew results.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',
  args:['--no-sandbox','--disable-dev-shm-usage','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
 const errors=[],root='http://127.0.0.1:8080/';
 try{
  const tv=await browser.newPage(),phone=await browser.newPage();
  for(const page of [tv,phone]){
   page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(8000);
  }
  await tv.goto(root+'tv/?legacy=1');
  await tv.waitForFunction(()=>/^\d{3} \d{3}$/.test(document.getElementById('code').textContent));
  const code=(await tv.textContent('#code')).replace(' ','');
  await phone.route(root,async route=>{const res=await route.fetch();await route.fulfill({response:res,body:(await res.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')})});
  await phone.goto(root);
  await phone.evaluate(async()=>{
   const {setup}=await import('/tv/share.js');
   window.phase='drive';
   const view=setup(()=>({phase:window.phase,track:'Test circuit',mph:48}),()=>{},()=>'TIM');
   const c=document.createElement('canvas');c.width=1280;c.height=720;
   const ctx=c.getContext('2d');
   function draw(time){
    ctx.fillStyle='#38a';ctx.fillRect(0,0,1280,720);
    for(let i=0;i<160;i++){
     ctx.fillStyle=['#ab4','#fb2','#743','#232'][i%4];
     ctx.fillRect((time/4+i*83)%1280,(i*91)%720,35,80);
    }
    view.frame(c,false);requestAnimationFrame(draw);
   }
   requestAnimationFrame(draw);
  });
  await phone.click('#tvButton');await phone.fill('#tvPin',code);await phone.click('#tvConnect');
  await tv.click('#yes');await tv.waitForFunction(()=>document.querySelector('.tile img')?.naturalWidth===768);
  async function measure(){
   return tv.evaluate(()=>new Promise(resolve=>{
    const i=document.querySelector('.tile img'),start=performance.now();let frames=0;
    const load=()=>frames++;i.addEventListener('load',load);
    setTimeout(()=>{i.removeEventListener('load',load);resolve({width:i.naturalWidth,height:i.naturalHeight,fps:frames*1000/(performance.now()-start),label:document.querySelector('.track').textContent})},3000);
   }));
  }
  const fast=await measure();console.log('Fast',fast);assert.match(fast.label,/Fast/);assert(fast.fps>12);
  await tv.mouse.move(20,20);await tv.click('#fast');
  await tv.waitForFunction(()=>document.querySelector('.tile img')?.naturalWidth===480);
  const lite=await measure();console.log('Lite',lite);assert.match(lite.label,/Lite/);assert(lite.fps>1&&lite.fps<9);
  await tv.mouse.move(21,21);await tv.click('#fast');
  await tv.waitForFunction(()=>document.querySelector('.tile img')?.naturalWidth===768);
  await phone.evaluate(()=>window.phase='home');await tv.waitForSelector('#lobby');
  await phone.evaluate(()=>window.phase='drive');
  await tv.waitForFunction(()=>document.querySelector('.tile img')?.naturalWidth===768);
  await tv.click('#end');await tv.click('#yes');await tv.waitForSelector('#retry');assert.deepEqual(errors,[]);
  console.log('Fast mode, Lite rollback and next race passed.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
