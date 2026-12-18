// Exercise the actual countdown from the bundled app. Step its animation
// frames deterministically so slow software rendering cannot skip a wave.
const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',
  args:['--no-sandbox','--disable-dev-shm-usage',process.env.GPU?'--enable-unsafe-swiftshader':'--disable-webgl']});
 try{
  const page=await browser.newPage({viewport:{width:844,height:390},hasTouch:true});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{
   let at=3500,next=0;
   const tick=new Map();
   performance.now=()=>at;
   window.requestAnimationFrame=fn=>{tick.set(++next,fn);return next};
   window.cancelAnimationFrame=id=>tick.delete(id);
   window.paint=ms=>{
    at=3500+ms;
    const frame=[...tick.values()];tick.clear();for(const fn of frame)fn(at);
    return document.body.dataset.state
   }
  });
  await page.route('**/grid.js*',async r=>{
   const body=await (await r.fetch()).text();
   await r.fulfill({contentType:'text/javascript',body:body+'\nwindow.raceTime=()=>[run.elapsed,q.s,camera.position.x,camera.position.z];'})
  });
  await page.goto('http://127.0.0.1:8080/?track=poznan');
  await page.evaluate(()=>{
   document.getElementById('solo').click();
   document.getElementById('drive').click();
  });
  await page.waitForFunction(()=>document.body.dataset.state==='ready',null,{polling:40,timeout:6500});
  const result=await page.evaluate(()=>{
   const canvas=document.createElement('canvas');canvas.width=844;canvas.height=390;
   const ctx=canvas.getContext('2d',{willReadFrequently:true});
   const sample=(x,y,w,h)=>ctx.getImageData(x,y,w,h).data;
   const shots=[],states=[],times=[];
   for(const t of [32,278,518,826,1118,1300,2180,2410]){
    states.push(paint(t));times.push(raceTime());
    ctx.drawImage(document.getElementById('game'),0,0,844,390);
    shots.push([sample(204,88,84,71),sample(527,105,69,74),sample(382,226,47,42)])
   }
   return {states,times,diffs:shots[0].map((part,i)=>Math.max(...shots.slice(1,6).map(shot=>{
    let n=0;
    for(let j=0;j<part.length;j+=4)if(Math.abs(shot[i][j]-part[j])>31)n++;
    return n
   })))}
  });
  assert.deepEqual(errors,[]);
  assert.deepEqual(result.states,[...Array(7).fill('ready'),'drive']);
  for(const [t,s] of result.times.slice(0,7))assert(t===0&&s===0);
  for(let i=0;i<3;i++)assert(result.diffs[i]>90,['Edd','Marta','Logan'][i]+' should move during the countdown');
  // The revised start points mostly east. Measure travel across the ground.
  const from=result.times[0],to=result.times[6];
  assert(Math.hypot(from[2]-to[2],from[3]-to[3])>20,'Move from spectators to grid');
  console.log('Poznań countdown, waving arms, Logan, camera and race start passed',result.diffs)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
