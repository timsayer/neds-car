// Playwright. Serve docs on localhost:8219. Optional CHROME executable and BASE URL.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']});
try{
 const p=await b.newPage({viewport:{width:844,height:390},hasTouch:true});
 const errors=[];
 p.on('pageerror',e=>{console.error(e.stack);errors.push(e.stack)});p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto((process.env.BASE||'http://127.0.0.1:8219/phase1/')+'?test');
 const state=()=>p.evaluate(()=>lab.state);
 const run=async (stage,mode,controls,vehicle=0)=>{
  await p.evaluate(([s,m,c,v])=>{
   for(const [id,n] of [['pace',m],['control',c],['vehicle',v]])document.getElementById(id).selectedIndex=n;
   document.querySelector('#stage').value=s;
  },[stage,mode,controls,vehicle]);
  await p.click('#start',{timeout:5000});await p.waitForFunction(()=>lab.state.running);await p.evaluate(()=>lab.advance(3.01))
 };
 const advance=dt=>p.evaluate(d=>{lab.advance(d);return lab.state},dt);
 const stop=()=>p.click('#pause',{timeout:5000});
 await run(0,2,0);
 assert.equal((await advance(.4)).cars[0].s,0);
 await p.keyboard.down('ArrowUp');await p.keyboard.down('ArrowLeft');
 let a=await advance(1);assert.ok(a.cars[0].s>5&&a.cars[0].x<-3);
 await p.keyboard.up('ArrowLeft');await p.keyboard.up('ArrowUp');
 await p.click('#recover');assert.equal((await state()).cars[0].x,0);
 await stop();assert.ok(!(await state()).running);await p.click('#resume');assert.ok((await state()).running);await stop();
 console.log('Manual acceleration, steering, recovery, pause and resume passed');
 // Simulate a successful permission grant before synthetic events.
 await p.evaluate(()=>Object.defineProperty(DeviceOrientationEvent,'requestPermission',{value:async()=>'granted'}));
 await run(942,1,1);await p.evaluate(()=>{for(let beta of [0,16]){let e=new Event('deviceorientation');Object.assign(e,{beta,gamma:beta});window.dispatchEvent(e)}});
 a=await advance(.85);assert.ok(a.cars[0].steer>.4&&a.cars[0].x>-1);await stop();
 await run(455,1,0);
 const pt=await p.locator('[data-key=ArrowLeft]').boundingBox(),cdp=await p.context().newCDPSession(p);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:pt.x+16,y:pt.y+16}]});
 a=await advance(.9);assert.ok(a.cars[0].x<-3);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await stop();
 console.log('Synthetic tilt and touch events passed');
 await p.setViewportSize({width:1024,height:640});await p.check('#low');
 for(let i=0;i<10;i++){
  await run(942,i%4,3,i);a=await advance(6.4);
  assert.ok(a.cars[0].s>1030&&a.cars[0].s<1290);a=await advance(9);
  assert.ok(a.cars[0].s>1302);await stop()
 }
 console.log('Ten vehicle bodies entered and exited the raft corridor in reduced mode');
 await p.uncheck('#low');
 for(const j of [2,3,4,5]){
  await run(j,1,2);a=await advance(2.31);
  assert.ok(Math.abs(a.cars[0].s-a.cars[1].s)>200);
  assert.equal(a.cars[0].touches+a.cars[1].touches,0);
  await p.screenshot({path:'pair'+j+'.jpg'});await stop()
 }
 await run(3290,1,2);await p.keyboard.down('KeyS');a=await advance(12);
 assert.ok(a.cars[0].done&&a.running&&!a.cars[1].done);await p.keyboard.up('KeyS');a=await advance(12);assert.ok(!a.running&&a.cars[1].done);
 console.log('Two local players, four stacked starts and staggered finish passed');
 await p.setViewportSize({width:844,height:390});await run(0,3,3);
 for(let i=0;i<97;i++){
  a=await advance(1);if(!a.running)break;
 }
 assert.ok(!a.running&&a.cars[0].done&&a.cars[0].gate===42);console.log('AI driver complete',a.cars[0]);
 assert.deepEqual(errors,[]);console.log('No console errors or asset failures')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
