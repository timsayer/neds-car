// Run the actual client bundle on the local static server. Advance only the
// solo simulation clock to reach the end of long events without real-time waits.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
async function test(){
 const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 const errors=[];
 try{
  const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true});
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
  p.setDefaultTimeout(30000);
  await p.route('**/grid.js*',async route=>{
   const js=await (await route.fetch()).text();
   await route.fulfill({contentType:'text/javascript',body:js+"\n window.fastSolo=()=>{if(run.online)throw Error('Solo only');stepRun(run,1100,0,true,false)}; window.gpu=r.hardware;"})
  });
  await p.goto('http://127.0.0.1:8080/');
  await p.waitForSelector('#loading',{state:'hidden'});
  console.log('WebGL',await p.evaluate(()=>window.gpu));
  const click=s=>p.click('#'+s),shot=async text=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+text+'.png'})};
  await click('custom');await click('heads');await click('roster button[data-id="2"]');
  await click('paintShop');await p.selectOption('#kit label:nth-child(2) select','4');
  await click('doneKart');await click('solo');await click('story');
  assert.equal(await p.locator('#storyPath button:disabled').count(),4);
  await click('drive');await p.waitForSelector('[data-state=drive] #hud');await shot('storyrace');
  await p.evaluate(()=>window.fastSolo());
  await p.waitForSelector('[data-state=finish] #finish');await p.waitForTimeout(1300);
  assert((await p.textContent('#saved')).includes('★'));await shot('reward');
  await click('mainMenu');await click('solo');await click('story');
  assert.equal(await p.locator('#storyPath button:disabled').count(),3);await click('storyPath button:nth-child(2)');
  await click('free');await p.selectOption('#lapChoice','10');await click('trial');
  await p.waitForSelector('[data-state=drive] #hud');await p.evaluate(()=>window.fastSolo());
  await p.waitForSelector('[data-state=finish] #finish');await p.waitForTimeout(1200);
  assert.equal(await p.locator('#splits .line').count(),10);
  await click('compare');await shot('tenlaps');await click('closeScores');await click('mainMenu');
  await click('solo');await click('mapsSolo');await click('mapGroups button[data-group=classic]');
  await click('mapList button[data-track="5"]');
  assert.equal(await p.inputValue('#circuit'),'5');
  for(let i of [5,6]){
   await p.selectOption('#circuit',String(i));await click('practice');
   await p.waitForSelector('[data-state=drive] #hud');await shot('classic'+i);
   await click('pause');await click('homeButton');await click('solo')
  }
  await click('pitClose');await click('next');
  assert((await p.innerText('#mapBadge')).includes('RACE CIRCUITS'));
  await click('prev');assert.equal(await p.innerText('#mapLabel'),'Halloween');
  await click('friends');await click('mapsFriends');
  assert.equal(await p.locator('#mapGroups button').count(),7);
  await click('mapGroups [data-group=australia]');
  assert.deepEqual(await p.locator('#mapList b').allTextContents(),['38','39','40','41','42']);
  await shot('australia');
  await click('mapList [data-track="25"]');
  await p.selectOption('#format','28');
  await click('mapsFriends');
  assert.equal(await p.locator('#mapGroups [aria-pressed=true]').getAttribute('data-group'),'australia');
  await click('mapList [data-track="25"]');
  assert.equal(await p.inputValue('#format'),'28');
  await click('mapsFriends');
  await click('mapGroups [data-group=city]');await click('mapList [data-track="31"]');
  assert.equal(await p.inputValue('#circuit'),'31');
  assert.equal(await p.locator('#circuit optgroup').count(),7);
  await click('backOnline');assert.equal(await p.innerText('#mapLabel'),'Poznań');
  await click('mapName');await p.keyboard.press('Escape');
  await p.waitForSelector('#mapLibrary',{state:'hidden'});
  assert.deepEqual(errors,[]);
  console.log('Story unlocks, ten lap record, custom kart, classics and the map picker passed');
 }finally{await b.close()}
}
test().catch(e=>{console.error(e);process.exit(1)})
