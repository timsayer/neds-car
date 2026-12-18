// Run against local static and Worker servers only. Use a real finish, including
// collisions and lap timing. Skip waiting for the countdown and parade in CI.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const home='http://127.0.0.1:8080/';
async function run(){
 const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox','--disable-webgl','--disable-dev-shm-usage']});
 const errors=[];
 async function device(){
  const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true,reducedMotion:'reduce'});
  p.on('pageerror',e=>{console.error(e);errors.push(e.message)});
  p.on('dialog',d=>d.accept());
  p.setDefaultTimeout(25000);
  await p.route('**/grid.js*',async route=>{
   const js=await (await route.fetch()).text();
   await route.fulfill({contentType:'text/javascript',body:js+`
   window.driveTest=()=>{
    if(run.online)throw Error('Solo test only');
    change('drive');
    while(!run.done&&run.elapsed<700){
     const pad=run.items.find(a=>a.s>q.s-1&&a.s-q.s<64&&a.type==='boost');
     let aim=Math.sign(bend(q.s+15))*(run.santa?3:0);
     if(pad&&Math.abs(pad.x-aim)>1.88)aim=pad.x*.81;
     stepRun(run,.05,Math.max(-1,Math.min(1,(aim-q.x)*.58)),true,false);
    }
    return run.place
   };
   window.skipParade=()=>{stepFinish(run,120);run.fadeAt=0;run.sceneTime=9};
   window.getLook=()=>driver.design;
   `})
  });
  await p.goto(home);await p.waitForSelector('#loading',{state:'hidden'});
  return p
 }
 try{
  const p=await device(),c=s=>p.click('#'+s),name=()=>p.innerText('#modelName');
  const look=()=>p.evaluate(()=>window.getLook());
  const shot=async s=>{if(process.env.SHOTS)await p.waitForTimeout(1000);if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+s+'.png'})};
  const synced=page=>page.waitForFunction(()=>document.getElementById('syncState').textContent==='Synced');
  const progress=()=>p.evaluate(()=>JSON.parse(localStorage['tour.progress.'+JSON.parse(localStorage['tour.id'])]));
  await c('custom');
  assert.equal(await p.locator('#vehicles button').count(),10);
  assert.equal(await p.locator('#vehicles button.locked').count(),7);
  await c('vehicles [data-id="4"]');assert.equal(await name(),'Fire Engine');
  assert.equal((await look())[1],0);await c('turnKart');await c('paintShop');
  assert.equal(await p.locator('#kit select').count(),11);
  assert.equal(await p.locator('#kit select').first().locator('option').count(),3);
  await p.selectOption('#kit label:nth-child(2) select','4');
  await c('heads');await p.fill('#pilotName','TEST1');
  assert.equal(await p.locator('#roster button').count(),30);
  await c('roster [data-id="22"]');await c('roster [data-id="29"]');
  assert.equal((await look())[0],22);
  await c('tryRace');assert.equal(await p.inputValue('#circuit'),'21');
  await p.selectOption('#lapChoice','1');await p.selectOption('#opponents','1');
  async function finish(button){
   await c(button);await p.waitForSelector('[data-state=ready], [data-state=drive]',{state:'attached'});
   assert.equal(await p.evaluate(()=>driveTest()),1);
   await p.waitForSelector('[data-state=coast]',{state:'attached'});await p.evaluate(()=>skipParade());
   await p.waitForSelector('#finish');console.log(await p.innerText('#prize'))
  }
  await finish('drive');assert.equal(await p.inputValue('#driver'),'TES');await shot('web-first');
  assert.match(await p.innerText('#prize'),/Clown Car/);await c('prize');
  assert.equal((await look())[1],3);await c('doneKart');
  await c('solo');await finish('drive');await finish('again');
  assert.match(await p.innerText('#prize'),/Spidey/);await c('prize');
  assert.equal((await look())[0],29);
  assert.equal((await progress()).mine.web,3);
  await c('roster [data-id="28"]');await c('tryRace');
  assert.equal(await p.inputValue('#circuit'),'47');
  await finish('drive');assert.match(await p.innerText('#prize'),/Santa/);
  await c('prize');assert.equal((await look())[0],28);
  await c('wallet');await synced(p);
  const a=await progress();assert.equal(a.cloud.laps,4);assert.equal(a.cloud.santa,true);
  const key=await p.evaluate(()=>JSON.parse(localStorage['tour.id']));
  await c('familyProfiles summary');await p.fill('#newProfile','TEST2');await c('addProfile');
  await synced(p);assert.deepEqual((await look()).slice(0,3),[0,0,0]);
  await c('heads');assert.equal(await p.locator('#roster button.locked').count(),2);
  await c('wallet');await c('familyProfiles summary');
  await p.selectOption('#profileList','0');await synced(p);
  assert.deepEqual((await look()).slice(0,3),[28,3,4]);
  await c('doneKart');
  // Drop the server reply AFTER the write to test replay of confirmed laps.
  await p.route('**/profile',async route=>{await route.fetch();await route.abort()});
  await c('solo');await p.selectOption('#circuit','45');await p.selectOption('#lapChoice','1');await finish('trial');
  await c('prize');assert.equal((await look())[1],4);
  await p.unroute('**/profile');await p.reload();await c('custom');await c('wallet');await synced(p);
  assert.equal((await progress()).cloud.laps,5);
  const tablet=await device();
  await tablet.click('#custom');await tablet.click('#wallet');await synced(tablet);
  await tablet.click('#transfer summary');await tablet.fill('#restoreKey',key);await tablet.click('#restore');
  await tablet.waitForFunction(()=>document.getElementById('activeProfile').textContent==='TEST1');
  await synced(tablet);await tablet.click('#heads');
  assert.equal(await tablet.locator('#roster button.locked').count(),0);
  await tablet.click('#motors');assert.equal(await tablet.locator('#vehicles button.locked').count(),5);
  await tablet.click('#vehicles [data-id="4"]');assert.equal(await tablet.innerText('#modelName'),'Fire Engine');
  assert.deepEqual(errors,[]);console.log('Garage, two profiles, key transfer and retry after lost reply passed')
 }finally{await b.close()}
}
run().catch(e=>{console.error(e);process.exit(1)})
