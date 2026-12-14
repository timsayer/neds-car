// Render the driver picker straight from the same 3D heads as the race.
const {chromium}=require('playwright');
const {writeFileSync}=require('node:fs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 try{
  const page=await browser.newPage();
  await page.goto('http://127.0.0.1:8080/credits.html');
  const atlas=await page.evaluate(async()=>{
   const {group,renderer,T}=await import('/render.js');
   const {portrait}=await import('/drivers.js');
   const {standard}=await import('/courses.js');
   const c=document.createElement('canvas'),output=document.createElement('canvas'),w=108;
   output.width=w*5;output.height=w*4;
   const g=output.getContext('2d'),draw=renderer(c);draw.resize(216,216);
   const eye=new T.PerspectiveCamera(33,1,.05,20);
   for(let i=0;i<20;i++){
    const scene=group(),avatar=portrait(scene,[i,...standard.slice(1)],false);
    const focus=i===2?2.1:i===6?1.79:i>=14?1.637:1.56;
    eye.position.set(-.67,focus+.13,-(i===0?2.98:i===6?3.09:2.71));eye.lookAt(0,focus,0);
    avatar.update(0,0,1.28,true,true);
    draw.draw(scene,eye,{track:i%5});
    g.drawImage(c,w*(i%5),w*Math.floor(i/5),w,w)
   }
   return output.toDataURL('image/webp',.94).split(',')[1]
  });
  writeFileSync('docs/drivers.webp',Buffer.from(atlas,'base64'))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
