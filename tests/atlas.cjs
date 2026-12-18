// Run with the game served locally, as in tests/pages.cjs. Friends checks
// only navigate the picker. They do not create or join a room.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
async function test(){
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',
  args:['--no-sandbox','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 try{
  const p=await browser.newPage({viewport:{width:844,height:390},hasTouch:true});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:8080/?track=wild-atlantic-way');
  await p.waitForSelector('#loading',{state:'hidden'});
  const open=async id=>{
   await p.tap(id+' .browseRoute');
   await p.waitForSelector('#routeAtlas[open]')
  };
  const close=async(id,key)=>{
   if(key)await p.keyboard.press('Escape');else await p.tap('#atlasClose');
   await p.waitForSelector('#routeAtlas',{state:'detached'});
   assert(await p.isVisible(id+' .browseRoute'));
   assert.equal(await p.evaluate(()=>document.activeElement.className),'browseRoute')
  };
  const rows=p.locator('#atlasList button'),title=()=>p.textContent('#atlasSpot strong');
  await p.tap('#solo');await open('#description');
  assert.equal(await rows.count(),284);
  for(const [width,height] of [[320,568],[390,844],[568,320],[844,390],[1024,768]]){
   await p.setViewportSize({width,height});
   assert(await p.evaluate(()=>['routeAtlas','atlasBrowser','atlasView','atlasTools','atlasDetail'].every(id=>{
    const q=document.getElementById(id);
    return q.scrollWidth<=q.clientWidth+2&&q.scrollHeight<=q.clientHeight+2
   })),width+'x'+height)
  }
  // First gold diamond on the Irish chart marks Malin Head.
  const pin=await p.locator('#atlasMap svg path[transform]').first().boundingBox();
  await p.touchscreen.tap(pin.x+pin.width/2,pin.y+pin.height/2);
  assert.equal(await title(),'Malin Head');
  await p.selectOption('#atlasKind','passport');assert.equal(await rows.count(),188);
  await p.selectOption('#atlasKind','signature');assert.equal(await rows.count(),15);
  await p.selectOption('#atlasRegion','Donegal');assert.equal(await rows.count(),3);
  await p.fill('#atlasSearch','#5');assert.equal(await title(),'Malin Head');
  await p.tap('#atlasStats button');
  await p.fill('#atlasSearch','cnoc fola');assert.equal(await title(),'Bloody Foreland');
  await p.fill('#atlasSearch','284');assert.equal(await title(),'Kinsale');
  assert((await p.textContent('#atlasSpot span')).includes('100%'));
  await p.fill('#atlasSearch','No matches');assert.equal(await rows.count(),0);
  await p.tap('#atlasStats button');await p.tap('#atlasNext');assert.equal(await title(),'Moville');
  await p.tap('#atlasPrev');assert.equal(await title(),'Muff');
  await p.tap('#atlasSort');assert((await rows.first().innerText()).includes('Aasleagh Falls'));
  await p.tap('#atlasZoom');assert.equal(await p.getAttribute('#atlasZoom','aria-pressed'),'true');
  await p.fill('#atlasSearch','Sligo');await close('#description',true);
  assert.equal(await p.inputValue('#circuit'),'43');
  await p.keyboard.press('Escape');await p.tap('#friends');
  await p.selectOption('#circuit','44');await open('#trackInfo');
  assert.equal(await title(),'Inverness Castle');
  await p.selectOption('#atlasKind','bridge');assert.equal(await rows.count(),6);
  await p.tap('#atlasNext');assert.equal(await title(),'Laxford Bridge');
  await p.tap('#atlasInfo');assert(await p.locator('#atlasNotes a').first().isVisible());
  await p.tap('#atlasBack');assert.equal(await title(),'Laxford Bridge');
  await close('#trackInfo',false);
  assert.equal(await p.inputValue('#circuit'),'44');
  assert.deepEqual(errors,[]);
  console.log('Both route guides passed in Solo and Friends pickers.')
 }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1});
