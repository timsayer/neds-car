import {link,newKey,peer,read,save} from './link.js?v=3';
const $=id=>document.getElementById(id);
const normal=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9_-]/g,'').slice(0,12);

export function setup(getState,redraw,getName){
 const dialog=$('tvPair'),form=$('tvForm'),status=$('tvStatus'),pin=$('tvPin'),tag=$('tvName');
 const openers=document.querySelectorAll('[data-tv-open]');
 let room,channel,video,stream,paired=false,generation,mode='off',last=0,busy=false,stats;
 let canvas,ctx,encoder,encodingAt,recoverEncoder,fast=null,sequence=0;
 // Stay within the relay's size ceiling and avoid a queue on slow links.
 const widths=[480,640,768,960,1280,1600,1920];
 const hd=$('tvHD');
 hd.checked=!!read('hd');
 hd.onchange=()=>{
  save('hd',hd.checked);
  if(paired&&!channel.send({t:'quality',hd:hd.checked})){hd.checked=!hd.checked;save('hd',hd.checked);info('TV busy. Try again.');}
 };
 function resize(){
  canvas.width=widths[fast.level];canvas.height=canvas.width*9/16;
 }
 function ease(){
  fast.good=0;
  if(fast.level>0){fast.level--;fast.quality=.60;resize()}
  else fast.quality=Math.max(.35,fast.quality-.08);
 }
 function shown(seq){
  const i=fast.pending.findIndex(x=>x.seq===seq);
  if(i===-1)return;
  const delay=performance.now()-fast.pending[i].at;
  fast.pending.splice(0,i+1);
  fast.rtt=fast.rtt===null?delay:fast.rtt*.8+delay*.2;
  // Includes capture, encoding, relay, JPEG load and the return trip.
  // Short queues matter more than achieving a nominal frame rate.
  if(delay>(fast.hd?135:195)){
   if(++fast.slow>=5){fast.slow=0;ease()}
   fast.good=0;
  }else{
   fast.slow=0;
   if(delay<(fast.hd?83:110)&&++fast.good>=65&&fast.level<fast.max&&fast.quality>=.51){
    fast.level++;fast.good=0;fast.quality=.56;resize();
   }
  }
 }
 function encoded(source,blob,time){
  if(source!==canvas)return;
  busy=false;
  if(!blob)return;
  if(!fast){if(blob.size<=49152)channel.send(blob);return}
  const size=blob.byteLength||blob.size;
  const ceiling=fast.hd?196608:49152,target=fast.hd?118000:39000;
  if(size>ceiling){
   if(fast.quality>.48)fast.quality-=.10;else ease();
   return;
  }
  if(size>target*1.08){
   if(fast.quality>.44)fast.quality-=.04;
   else ease();
  }else if(size<target*.78)fast.quality=Math.min(.77,fast.quality+.014);
  const seq=++sequence,header=new Uint8Array(5);
  header[0]=Number(fast.hd);
  new DataView(header.buffer).setUint32(1,seq);
  let packet;
  if(blob instanceof ArrayBuffer){
   const bytes=new Uint8Array(size+5);bytes.set(header);bytes.set(new Uint8Array(blob),5);
   packet=bytes.buffer;
  }else packet=new Blob([header,blob]);
  if(channel.send(packet))fast.pending.push({seq,at:time});
  else ease();
 }
 const info=text=>{status.textContent=text};
 const large=$('tvLarge');
 large.checked=!!read('large');
 function controls(){
  document.body.classList.toggle('tvLarge',!!(paired&&large.checked&&mode!=='off'));
 }
 large.onchange=()=>{save('large',large.checked);controls()};
 function update(){
  for(const el of openers){
   el.classList.toggle('paired',paired);
   el.title=paired?'TV connected · Manage display':'Play on TV';
   el.setAttribute('aria-label',el.title);
  }
  document.body.classList.toggle('onTV',paired);
  $('tvLeave').hidden=!room;form.hidden=!!room;
  $('tvLeave').textContent=paired?'Disconnect TV':'Cancel pairing';
  $('tvDone').hidden=!paired;
  $('tvAsScreen').hidden=!!room;
 }
 function show(){
  if(!room){
   tag.value=normal($('tag')?.value||getName())||'';
   pin.value='';info('');
  }
  dialog.showModal();
  if(!room)pin.focus();
 }
 openers.forEach(btn=>{btn.onclick=show;btn.hidden=false});
 dialog.addEventListener('keydown',e=>e.stopPropagation());
 $('tvClose').onclick=$('tvDone').onclick=()=>dialog.close();
 $('tvLeave').onclick=()=>{disconnect('TV disconnected');dialog.close()};
 pin.oninput=()=>pin.value=pin.value.replace(/[^0-9]/g,'').slice(0,6);
 tag.oninput=()=>tag.value=normal(tag.value);
 form.onsubmit=e=>{
  e.preventDefault();
  if(!/^[0-9]{6}$/.test(pin.value))return info('Enter the six digits on the TV.');
  if(!tag.value)tag.value=normal(getName())||'RACER';
  pair({code:pin.value,key:newKey(),name:normal(tag.value)});
 };
 function stopVideo(){
  generation=null;video?.close();video=null;
  stream?.getTracks().forEach(t=>t.stop());stream=null;
  encoder?.terminate();encoder=recoverEncoder=null;
  fast=null;canvas=ctx=null;mode='off';last=0;busy=false;controls();
 }
 function disconnect(reason){
  stopVideo();clearInterval(stats);channel?.stop({t:'leave'});
  paired=false;room=channel=null;save('driver',null);update();info(reason);
 }
 function announce(){
  if(!paired)return;
  const value=getState();
  if(dialog.open&&['drive','ready','coast'].includes(value.phase))dialog.close();
  if(fast?.rtt!=null)value.tvRoundTrip=Math.round(fast.rtt);
  channel.send({t:'state',value});
 }
 function pair(session){
  room=session;update();info('Connecting to TV '+room.code+'…');
  channel=link(room.code,()=>({t:'pair',fast:true,hd:hd.checked,name:room.name,key:room.key,resume:!!room.approved}),m=>{
   if(m.t==='pending')info('Choose Allow on the TV for '+room.name+'.');
   if(m.t==='paired'){
    paired=room.approved=true;save('driver',room);update();
    info(room.name+' is paired with TV '+room.code+'. Start any race on this device.');
    clearInterval(stats);stats=setInterval(announce,200);announce();
    if(dialog.open)dialog.close();
   }
   if(m.t==='watch')watch(m);
   if(m.t==='shown'&&fast&&m.g===generation)shown(m.seq);
   if(m.t==='signal'&&m.g===generation)video?.accept(m.value);
  },(fatal,e)=>{
   if(fatal)return disconnect(e.reason||'Could not connect. Check the TV and try again.');
   stopVideo();paired=false;update();info('TV reconnecting…');
  });
 }
 async function watch(m){
  stopVideo();
  if(!paired||m.mode==='off')return;
  const g=generation=m.g;
  mode=m.mode;controls();
  const lite=mode==='lite';
  const max=m.hd?6:2;
  if(lite&&m.fast)fast={pending:[],level:max,max,hd:!!m.hd,rtt:null,quality:.62,good:0,slow:0,next:0};
  const width=fast?widths[fast.level]:lite?480:m.small?640:m.solo&&hd.checked?1920:1280;
  const signal=value=>{if(generation===g)channel.send({t:'signal',g,value})};
  const fail=()=>{if(g===generation){signal({lite:true});stopVideo()}};
  try{
   if(fast?.hd&&typeof OffscreenCanvas==='function'&&OffscreenCanvas.prototype.transferToImageBitmap&&typeof Worker==='function'){
    try{
     canvas=new OffscreenCanvas(width,width*9/16);
     const source=canvas,worker=encoder=new Worker(new URL('./encoder.js?v=1',import.meta.url));
     function fallback(){
      if(worker!==encoder)return;
      worker.terminate();encoder=null;busy=false;
      canvas=document.createElement('canvas');resize();ctx=canvas.getContext('2d',{alpha:false});
     }
     recoverEncoder=fallback;worker.onerror=fallback;
     worker.onmessage=e=>{
      if(worker!==encoder)return;
      if(!e.data)return fallback();
      encoded(source,e.data,encodingAt);
     };
    }catch{encoder?.terminate();encoder=null}
   }
   if(!encoder)canvas=document.createElement('canvas');
   canvas.width=width;canvas.height=width*9/16;
   ctx=canvas.getContext('2d',{alpha:false});
   redraw();
   if(lite)return;
   stream=canvas.captureStream(m.small?20:30);
   video=peer(signal,fail);
   const track=stream.getVideoTracks()[0];
   if('contentHint' in track)track.contentHint='motion';
   const sender=video.pc.addTrack(track,stream);
   if(width===1920&&sender.getParameters){
    const params=sender.getParameters();
    if(params.encodings?.length){
     params.encodings[0].maxBitrate=10000000;
     params.encodings[0].maxFramerate=30;
     params.degradationPreference='maintain-resolution';
     try{await sender.setParameters(params)}catch{}
     if(generation!==g)return;
    }
   }
   await video.offer();
  }catch{fail()}
 }
 // Called synchronously after the game's draw. WebGL is free to discard
 // its drawing buffer as soon as the browser composites the page.
 function frame(scene,night){
  if(busy&&encoder&&performance.now()-encodingAt>1000)recoverEncoder();
  if(!ctx||!scene||!scene.width||!scene.height||busy||document.hidden)return;
  const time=performance.now(),lite=mode==='lite';
  if(fast){
   if(time+1.8<fast.next)return;
   // ACKs cover all older frames. Only send fresh draws, never replay
   // missed ones. One probe after a stall recovers lost acknowledgements.
   if(fast.pending.length>=(fast.hd&&fast.rtt!==null&&fast.rtt<50?2:3)){
    if(time-fast.pending[0].at<500)return;
    fast.pending.length=0;ease();
   }
   const period=fast.hd?1000/30:50;
   fast.next=Math.max(time+period*.60,fast.next+period);
  }else if(time-last<(lite?150:canvas.width<1000?46:30))return;
  last=time;
  try{
   const {width:w,height:h}=canvas;
   // Keep the whole road vertically on wide phones. A 4:3 tablet
   // keeps its full image with narrow bars at either side.
   const scale=h/scene.height,width=scene.width*scale,x=(w-width)/2;
   if(x>0||night){ctx.fillStyle='#09152b';ctx.fillRect(0,0,w,h)}
   if(night)ctx.drawImage($('sky'),x,0,width,h);
   ctx.drawImage(scene,x,0,width,h);
   if(night)ctx.drawImage($('mist'),x,0,width,h);
   if(lite){
    const source=canvas;busy=true;
    if(encoder){
     try{
      const bitmap=canvas.transferToImageBitmap();
      encodingAt=time;
      encoder.postMessage({bitmap,quality:fast.quality},[bitmap]);
     }catch{recoverEncoder()}
    }else canvas.toBlob(blob=>encoded(source,blob,time),'image/jpeg',fast?fast.quality:.58);
   }
  }catch{disconnect('This browser cannot share the game picture.')}
 }
 const previous=read('driver');
 if(previous?.approved)pair(previous);else update();
 return {frame,get fullHD(){return !!(ctx&&canvas.width===1920)}};
}
