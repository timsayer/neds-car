const {chromium}=require('playwright'),assert=require('node:assert/strict');
const root='http://127.0.0.1:8080/';
async function test(){
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox','--disable-webgl','--disable-dev-shm-usage','--disable-background-timer-throttling','--disable-renderer-backgrounding']});
 const errors=[];
 try{
  async function create(url,w,h){
   const p=await browser.newPage({viewport:{width:w,height:h},hasTouch:true});
   p.on('pageerror',e=>{console.error('Error',e.message);errors.push(e.message)});
   p.setDefaultTimeout(25000);
   await p.goto(url);await p.locator('#loading').waitFor({state:'hidden'});return p;
  }
  const shot=async(p,label)=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+label+'.png'})};
  const summit=!!process.env.SUMMIT;
  const a=await create(root+(summit?'?track=summit':''),844,390);
  await shot(a,'home');await a.click('#friends');
  if(summit)assert.equal(await a.inputValue('#circuit'),'7');
  await a.selectOption('#lapChoice','1');await a.fill('#tag','RED');await shot(a,'join');
  await a.click('#hostRace');await a.waitForSelector('#roomCode');const code=await a.textContent('#roomCode');
  assert.equal(code.length,6);
  const b=await create(root+'#race='+code,720,360);await b.waitForSelector('#connect');
  assert.equal(await b.inputValue('#joinCode'),code);
  await b.fill('#tag','JET');await b.click('#joinRace');await b.waitForSelector('#readyBtn');await b.click('#readyBtn');
  await a.waitForSelector('#readyBtn:enabled');await shot(a,'friends');
  await a.click('#readyBtn');
  for(const p of [a,b]){await p.waitForSelector('[data-state="drive"] #hud');assert.equal(await p.locator('#gaps>div').count(),1);assert.equal(await p.locator('.night').count(),0);assert.equal(await p.locator('#terrain').isVisible(),summit)}
  await a.keyboard.down('ArrowRight');await b.keyboard.down('ArrowLeft');
  await a.waitForTimeout(750);await a.keyboard.up('ArrowRight');await b.keyboard.up('ArrowLeft');
  await shot(a,'driving');await shot(b,'racing');console.log('Two mobile screens joined through a link and drove together on',summit?'Summit Rush':'Alpine Blue');
  if(process.env.LONG){
   for(const p of [a,b])await p.waitForSelector('[data-state="finish"] #finish',{timeout:300000});
   for(const p of [a,b]){assert.equal(await p.locator('#rankRows .line').count(),2);console.log(await p.textContent('#rankRows'));await shot(p,p===a?'finishA':'finishB')}
   assert.deepEqual(await a.locator('#rankRows .line b:last-child').allTextContents(),await b.locator('#rankRows .line b:last-child').allTextContents());
   await b.click('#mainMenu');await b.click('#solo');await b.click('#practice');await b.waitForSelector('[data-state="drive"] #hud');
   assert(!await b.locator('#raceMap').isVisible());console.log('Returned to solo practice.');
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
