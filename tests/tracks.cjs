// Render the map picker from the same scenes and chase cameras as the game.
// Values under one are fractions of a lap. Other values are game metres.
// Use the public default scene for every preview, irrespective of local saves.
const {chromium}=require('playwright');
const {readFileSync,writeFileSync}=require('node:fs');
const {resolve}=require('node:path');
const viewpoints=[
 .69,.31,.53,.39,.17,.31,.72,.95,24,.76,28,130,
 1272,.69,.58,52,2935,5525,.478,2755,.74,.1945,.963,
 5600,1910,547,null,null,null,2371,3680,162,
 3274,1005,1220,5470,86,145,2120,855,6390,745,3400,1220,12373,914,197,0,2180,6238
];
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
 try{
  const w=224,h=116;
  const page=await browser.newPage({viewport:{width:w*2,height:h*2}});
  page.on('pageerror',e=>console.error(e.message));
  await page.route('**/*',async route=>{
   const path=new URL(route.request().url()).pathname;
   if(path==='/grid.js'){
    const game=readFileSync('docs/game.js','utf8').replaceAll('requestAnimationFrame(tick)','void 0');
    return route.fulfill({contentType:'text/javascript',body:game+`
     import {length as metres} from './track.js';
     import {menuIds as mainTracks} from './courses.js';
     window.trackIds=[...mainTracks].sort((a,b)=>a-b);
     window.preview=(id,s)=>{
      selectTrack(id);state='drive';q=fresh();
      run=startRun(q,'practice',0,false,items,0,1);
      q.dist=q.s=s<1?s*metres:s;
      q.speed=36;nowTime=3.1;q.railTime=q.s/37;flash=night?.32:0;
      if(id===47){state="ready";startTime=performance.now()-990;count=2}
      render(0)
     };`})
   }
   if(!/^\/[a-z0-9.-]*$/i.test(path)||path==='/favicon.ico')return route.fulfill({status:404,body:''});
   return route.fulfill({path:resolve('docs',path.slice(1)||'index.html')})
  });
  await page.goto('http://localhost:8080/');
  await page.waitForFunction(()=>!!window.preview);
  const ids=await page.evaluate(()=>window.trackIds);
  await page.evaluate(([w,h,rows])=>{
   const c=document.createElement('canvas');c.width=w*5;c.height=h*rows;
   const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';
   window.atlas=c;
   window.tile=(id,s,index)=>{
    window.preview(id,s);
    for(const layer of id===6?['sky','game','mist']:['game']){
     ctx.drawImage(document.getElementById(layer),w*(index%5),h*Math.floor(index/5),w,h)
    }
   }
  },[w,h,Math.ceil(ids.length/5)]);
  for(const [index,id] of ids.entries()){
   if(viewpoints[id]==null)throw Error('Choose a preview for track '+id);
   await page.evaluate(args=>window.tile(...args),[id,viewpoints[id],index])
  }
  const data=await page.evaluate(()=>window.atlas.toDataURL('image/webp',.76).split(',')[1]);
  writeFileSync('docs/tracks.webp',Buffer.from(data,'base64'))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
