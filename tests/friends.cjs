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
  const name=process.env.CIRCUIT||(process.env.SUMMIT?'summit':'');
  const id={summit:7,moon:8,ring:9,silverstone:10,goodwood:11,'great-ocean-road':12,'route-66':13,arctic:14,venice:15,'lands-end':16,nullarbor:17,'silk-road':18,ned:19,polly:20,jesse:21,'cape-to-cairo':22,'western-australia':23,'east-coast':24,'red-centre':25,'western-australia-one-way':26,'east-coast-one-way':27,'red-centre-one-way':28,london:29,paris:30,poznan:31,lava:32,spa:33,monza:34,suzuka:35,rome:36,budapest:37,'new-york':38,'pacific-coast':39,'south-island':40,'atlantic-road':41,andes:42,'wild-atlantic-way':43,'north-coast-500':44,'crash-eight':45,pamplona:46,santa:47,monaco:48}[name]||0;
  const a=await create(root+(name?'?track='+name:''),844,390);
  await shot(a,'home');await a.click('#friends');
  assert.equal(await a.inputValue('#circuit'),String(id>=26&&id<=28?id-3:id));
  if(id>=23&&id<=28)assert.equal(await a.inputValue('#format'),String(id));
  if(id>=39&&id<=43||id>=13&&id<=18||id===22||id>=26&&id<=28){
   assert(await a.isDisabled('#lapChoice'));assert.equal(await a.inputValue('#lapChoice'),'1')
  }else{
   if(id===29||id===30||id===31||id>=36&&id<=38||id===46||id===48)assert.equal(await a.inputValue('#lapChoice'),'3');
   if(id===45||id===47)assert.equal(await a.inputValue('#lapChoice'),id===45?'10':'1');
   await a.selectOption('#lapChoice','1')
  }
  await a.fill('#tag','RED');await shot(a,'join');
  await a.click('#hostRace');await a.waitForSelector('#roomCode');const code=await a.textContent('#roomCode');
  assert.equal(code.length,6);
  const b=await create(root+'#race='+code,720,360);await b.waitForSelector('#connect');
  assert.equal(await b.inputValue('#joinCode'),code);
  if(process.env.DROP_FIRST)await b.evaluate(()=>{
   const Native=window.WebSocket;
   window.WebSocket=class extends Native{
    constructor(url){
     if(!window.dropped){
      window.dropped=true;
      const socket={readyState:3};
      setTimeout(()=>socket.onclose(new CloseEvent('close',{code:1006})),30);
      return socket
     }
     super(url)
    }
   }
  });
  await b.fill('#tag','JET');await b.click('#joinRace');await b.waitForSelector('#readyBtn');await b.click('#readyBtn');
  if(process.env.DROP_FIRST)assert(await b.evaluate(()=>window.dropped));
  await a.waitForSelector('#readyBtn:enabled');await shot(a,'friends');
  await a.click('#readyBtn');
  for(const p of [a,b]){await p.waitForSelector('[data-state="drive"] #hud');assert.equal(await p.locator('#gaps>div').count(),1);assert.equal(await p.locator('.night').count(),0);assert.equal(await p.locator('#terrain').isVisible(),[7,8,9,19,32,33,34,35,48].includes(id))}
  await a.keyboard.down('ArrowRight');await b.keyboard.down('ArrowLeft');
  await a.waitForTimeout(750);await a.keyboard.up('ArrowRight');await b.keyboard.up('ArrowLeft');
  await shot(a,'driving');await shot(b,'racing');console.log('Two mobile screens joined through a link and drove together on',name||'Alpine Blue');
  if(process.env.LONG){
   for(const p of [a,b])await p.waitForSelector('[data-state="finish"] #finish',{timeout:id===9||id>=12?1250000:300000});
   for(const p of [a,b]){assert.equal(await p.locator('#rankRows .line').count(),2);console.log(await p.textContent('#rankRows'));await shot(p,p===a?'finishA':'finishB')}
   assert.deepEqual(await a.locator('#rankRows .line b:last-child').allTextContents(),await b.locator('#rankRows .line b:last-child').allTextContents());
   await b.click('#mainMenu');await b.click('#solo');await b.click('#practice');await b.waitForSelector('[data-state="drive"] #hud');
   assert(!await b.locator('#raceMap').isVisible());console.log('Returned to solo practice.');
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
