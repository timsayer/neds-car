// Compact independent renderer. No imports or new language features on webOS 3.
(function(){
 'use strict';
 // Keep logical projection coordinates independent of the physical canvas size.
 var heights=[360,540,720,1080];
 var forced=/(?:[?&])render=(360|540|720|1080)(?:&|$)/.exec(location.search);
 function resize(r,level){
  r.level=level;r.height=heights[level];
  r.canvas.width=Math.round(r.height*16/9);r.canvas.height=r.height;
  r.ctx.setTransform(r.height/1080,0,0,r.height/1080,0,0);
 }
 function pacing(r,now){
  if(!r.windowAt)r.windowAt=now;
  r.callbacks++;
  if(now-r.windowAt<2000)return;
  var elapsed=now-r.windowAt;
  r.callbackRate=Math.round(r.callbacks*1000/elapsed);
  var fps=r.windowDraws*1000/elapsed;
  if(!forced){
   if(fps<25){r.good=0;if(++r.bad>=2&&r.level>0){r.ceiling=r.level-1;resize(r,r.level-1);r.bad=0;}}
   else{r.bad=0;if(fps>=28&&r.callbackRate>=29){if(++r.good>=4&&r.level<r.ceiling){resize(r,r.level+1);r.good=0;}}else r.good=0;}
  }
  r.callbacks=0;r.windowDraws=0;r.windowAt=now;
 }
 var karts=new Image();karts.src='./karts.webp';
 // Bake the scenery once rather than building windows and roofs every frame.
 var facades=[];
 function facade(i){
  if(facades[i])return facades[i];
  var b=document.createElement('canvas');b.width=200;b.height=320;
  var c=b.getContext('2d'),base=['#e8b580','#f1d7ab','#dc9772','#f5c8a0','#e6ba95','#f1d6b7'][i];
  function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
  box(0,14,200,306,base);box(0,14,31,306,'rgba(81,35,17,.23)');
  box(0,0,200,11,'#b95a3f');box(0,11,200,4,'#763e34');box(0,15,200,5,'#ffeed4');
  for(var y=35;y<300;y+=59){
   box(30,y+39,170,5,'#ffecd1');box(30,y+44,170,3,'#8e5e48');
   for(var x=43;x<192;x+=40){
    box(x-3,y-4,26,34,'#ffecd1');box(x,y,20,29,'#314556');box(x+2,y+3,16,24,'#718ba0');
    box(x+9,y,2,28,'#ffe9d0');box(x,y+14,19,2,'#ffe9d0');
    if(i%2){box(x-6,y,5,29,'#436457');box(x+21,y,5,29,'#436457');}
   }
  }
  box(30,268,170,52,'#b28169');
  for(var j=0;j<4;j++){box(38+j*41,274,35,46,'#384253');box(38+j*41,270,36,9,i%2?'#bc4537':'#248078');}
  facades[i]=b;return b;
 }
 var colours=['#ff382c','#3583ff','#05c79b','#ffab06','#925dfc','#ff4893','#f6fcff','#556482','#ffbf28','#41ffee'];
 function valid(a){
  if(!a||(a.b!==0&&a.b!==1)||(a.w!==0&&a.w!==1)||[29,30,36].indexOf(a.id)<0||!window.TVroads||!TVroads[a.id]||!Array.isArray(a.c)||!a.c.length||a.c.length>10||
    !Array.isArray(a.v)||!a.v.length||a.v.length>4||typeof a.q!=='number'||!isFinite(a.q))return false;
  return a.v.every(function(i){return i===(i|0)&&i>=0&&i<a.c.length;})&&a.c.every(function(c){
   return Array.isArray(c)&&c.length===11&&c.every(function(x){return x===(x|0)&&Math.abs(x)<1000000;});
  });
 }
 function atlas(id){
  var d=TVroads[id],i,x=0,z=0;
  if(!d.x){
   d.x=[];d.z=[];
   for(i=0;i<d.points.length;i+=2){
    x+=d.points.charCodeAt(i)-72;z+=d.points.charCodeAt(i+1)-72;
    d.x.push(x/10);d.z.push(z/10);
   }
  }
  return d;
 }
 function wrap(x,m){return ((x%m)+m)%m;}
 function road(ctx,d,cars,id,w,h,on){
  var q=cars[id],L=d.length,N=d.x.length,step=L/N,eye=q.s-8.2,zoom=h*.83,horizon=h*.323;
  function at(s){
   var u=wrap(s,L)/step,i=Math.floor(u)%N,j=(i+1)%N,f=u-Math.floor(u);
   return [d.x[i]+(d.x[j]-d.x[i])*f,d.z[i]+(d.z[j]-d.z[i])*f];
  }
  var a=at(eye),b=at(q.s+6),dx=b[0]-a[0],dz=b[1]-a[1],len=Math.sqrt(dx*dx+dz*dz)||1;
  dx/=len;dz/=len;
  var shift=q.x*.83;
  function project(s){
   var pos=at(s),x=pos[0]-a[0],z=pos[1]-a[1],depth=x*dx+z*dz;
   if(depth<1)return null;
   var k=zoom/depth;
   return {x:w/2+(-x*dz+z*dx-shift)*k,y:horizon+4.62*k,k:k};
  }
  function rect(x,y,r,t,col){ctx.fillStyle=col;ctx.fillRect(x,y,r,t);}
  function stripe(A,B,l,r,col){
   ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(A.x+A.k*l,A.y+1);ctx.lineTo(A.x+A.k*r,A.y+1);
   ctx.lineTo(B.x+B.k*r,B.y);ctx.lineTo(B.x+B.k*l,B.y);ctx.closePath();ctx.fill();
  }
  function disk(x,y,r,col){ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
  var sky=ctx.createLinearGradient(0,0,0,horizon);sky.addColorStop(0,'#2987dc');sky.addColorStop(1,'#dfedff');
  rect(0,0,w,horizon+2,sky);rect(0,horizon,w,h,'#c2b598');
  var k,i,j,t,s,pts=[],offset=Math.floor(eye/step),prev=0;
  for(i=1;i<82;i++){
   s=(offset+i)*step;t=project(s);
   if(!t)continue;
   if(prev&&t.y>prev)break;
   pts.push({p:t,s:s,i:wrap(offset+i,N)});prev=t.y;
  }
  for(i=pts.length-2;i>=0;i--){
   var A=pts[i].p,B=pts[i+1].p,m=pts[i].i;
   stripe(A,B,-16,16,'#d6d3c5');stripe(A,B,-8.5,8.5,m%2?'#485368':'#495468');
   stripe(A,B,-8.5,-8,m%4<2?'#f84b50':'#fff');stripe(A,B,8,8.5,m%4<2?'#f84b50':'#fff');
   if(m%5<3)stripe(A,B,-.12,.12,'#f8f8ee');
   if(m===7)stripe(A,B,-8,8,'#fff');
   if(m%4===0){
    for(j=-1;j<=1;j+=2){
     k=A.k;var x=A.x+11*j*k,y=A.y,H=(10+(m*13+j*7+30)%7)*k;
     if(x < -12*k||x>w+12*k)continue;
     if(m%12===0){
      rect(x-.18*k,y-4*k,.36*k,4*k,'#734b3b');disk(x,y-4*k,1.8*k,'#216747');disk(x-.5*k,y-4.75*k,1.4*k,'#439b55');
     }else{
      var left=x+(j<0?-9*k:0);
      ctx.drawImage(facade((Math.floor(m/4)+j+6)%6),left,y-H,9*k,H);
     }
    }
   }
  }
  d.pads.forEach(function(p){
   if(wrap(p[0]-eye,L)>125||(!on&&p[2]==='boost'))return;
   var a=project(p[0]-2),b=project(p[0]+2),r=p[3]*1.35;
   if(a&&b){stripe(a,b,p[1]-r,p[1]+r,p[2]==='boost'?'#04dfea':p[2]==='oil'?'#191a29':'#a16c39');}
  });
  cars.map(function(c,i){return {c:c,i:i,s:wrap(c.s-eye,L)};}).sort(function(a,b){return b.s-a.s;}).forEach(function(v){
   if(v.s>120||v.s<6||v.c.finished===2)return;
   var p=project(v.c.s);if(!p||p.y>h*1.2||v.s>pts.length*step+3&&v.i!==id)return;
   var c=v.c,col=colours[c.look[2]]||colours[v.i],ink='#0a1730';
   ctx.save();ctx.translate(p.x+p.k*c.x,p.y);ctx.scale(p.k,p.k);
   if(karts.naturalWidth===1600){
    var badge=colours[c.look[2]]?c.look[2]:v.i;
    if(c.boost){rect(-.65,-.28,.32,.65,'#5dfbff');rect(.33,-.28,.32,.65,'#5dfbff');}
    ctx.rotate(Math.max(-.11,Math.min(.11,c.side*.012)));
    ctx.drawImage(karts,(badge%5)*320,Math.floor(badge/5)*320,320,320,-1.88,-3.22,3.76,3.76);
    ctx.restore();return;
   }
   rect(-1.24,-.16,2.48,.22,'rgba(8,14,30,.43)');
   rect(-1.17,-.76,.45,.76,ink);rect(.72,-.76,.45,.76,ink);
   rect(-.96,-.96,1.92,.79,col);rect(-.92,-.48,1.84,.24,ink);
   rect(-.84,-.81,.43,.16,'#ffe5b5');rect(.41,-.81,.43,.16,'#ffe5b5');
   disk(c.side*.012,-1.54,.64,ink);disk(c.side*.012,-1.56,.57,col);
   rect(-.55,-1.57,1.1,.12,'#fff');rect(-1.13,-1.16,2.26,.24,ink);rect(-1.11,-1.15,2.22,.12,col);
   if(c.boost){rect(-.65,-.28,.32,.61,'#5dfbff');rect(.33,-.28,.32,.61,'#5dfbff');}
   disk(0,-.75,.297,'#fff');disk(0,-.75,.26,ink);
   ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='bold 30px Arial';ctx.scale(.012,.012);ctx.fillText(String(v.i+1),0,-52);ctx.restore();
  });
 }
 function ingest(p,a,direct){
  var r=p.local,now=performance.now();
  if(!r||!valid(a)||a.q<=r.seq)return;
  r.seq=a.q;r.packet=a;r.time=now;r.fresh++;if(direct)r.direct=now;
 }
 function stop(p){
  var r=p.local;
  if(r){cancelAnimationFrame(r.raf);r.canvas.parentNode.removeChild(r.canvas);p.local=null;p.el.classList.remove('local');}
 }
 function state(p,a){
  if(!valid(a)){stop(p);return false;}
  if(!p.local){
   var canvas=document.createElement('canvas');canvas.className='road';
   var ctx=canvas.getContext('2d',{alpha:false});if(!ctx)return false;
   p.el.insertBefore(canvas,p.el.firstChild);p.el.classList.add('local');
   var r=p.local={canvas:canvas,ctx:ctx,seq:-1,time:0,fresh:0,draws:0,start:performance.now(),last:0,rate:0,callbacks:0,windowDraws:0,windowAt:0,callbackRate:0,good:0,bad:0,ceiling:3};
   var initial=forced?heights.indexOf(+forced[1]):(window.TVmeters&&TVmeters.webgl2?3:1);
   resize(r,initial);
   function tick(now){
    if(p.local!==r)return;
    r.raf=requestAnimationFrame(tick);
    if(!p.el.offsetWidth||!r.packet)return;
    if(p.state.phase==='drive'){pacing(r,now);}else{r.windowAt=0;r.callbacks=r.windowDraws=r.bad=r.good=0;}
    if(now+1<r.next)return;
    r.next=Math.max(now+17,(r.next||now)+1000/30);
    var s=p.state,a=r.packet,age=Math.max(0,now-r.time);
    if(age>550){p.status.textContent='Waiting for positions…';return;}
    if(s.phase!=='drive'&&r.last>=r.time){r.start=now;r.draws=0;return;}
    var start=performance.now(),d=atlas(a.id),v=a.v,count=v.length;
    var elapsed=s.phase==='drive'?Math.min(age,135)/1000:0;
    var cars=a.c.map(function(c,i){
     var dt=c[7]?0:elapsed;
     return {s:wrap(c[0]/100+c[2]/10*dt,d.length),x:Math.max(-8,Math.min(8,c[1]/100+c[3]/10*dt)),speed:c[2]/10,side:c[3]/10,yaw:c[4]/100,look:[c[9],c[10],c[5]],boost:c[6],finished:c[7]};
    });
    var cols=count===1||(count===2&&a.h)?1:2,rows=Math.ceil(count/cols),w=1920/cols,h=1080/rows;
    var deep=a.w&&window.cityView&&!r.failed&&document.querySelectorAll('.tile.local').length===1;
    if(a.w&&window.prepareCity&&!deep&&!r.failed)window.prepareCity();
    if(count===3){ctx.fillStyle='#0a1d39';ctx.fillRect(w,h,w,h);}
    for(var i=0;i<count;i++){
     ctx.save();ctx.translate(i%cols*w,Math.floor(i/cols)*h);
     ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip();
     if(deep){
      try{window.cityView(ctx,a,cars,v[i],w,h,now);}
      catch(e){console.warn('Light view selected',e);deep=false;r.failed=true;}
     }
     if(!deep)road(ctx,d,cars,v[i],w,h,a.b);
     if(count>1){
      ctx.lineWidth=6;ctx.strokeStyle='#051331';ctx.strokeRect(0,0,w,h);
      var x=w*.5,y=h*.15;
      ctx.fillStyle='rgba(4,20,52,.88)';ctx.fillRect(x-105,y-28,210,44);
      ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='bold 25px Arial';
      ctx.fillText((v[i]?'Rival '+v[i]:p.name)+' · '+Math.round(Math.abs(cars[v[i]].speed)*2.237),x,y+2);
     }
     ctx.restore();
    }
    p.drawMs=Math.max(.01,performance.now()-start);
    if(deep){
     r.slow=(r.last&&now-r.last>125)?(r.slow||0)+1:0;
     if(r.slow>=4)r.failed=true;
    }
    r.last=now;r.draws++;r.windowDraws++;
    if(now-r.start>=1000){r.rate=Math.round(1000*r.draws/(now-r.start));r.draws=0;r.start=now;}
    r.title=(deep?'3D':'Light')+(r.direct&&now-r.direct<700?' direct':' relay');
    r.test=TVmeters.sample(p,r.title,r.height,1,r.fresh);r.fresh=0;
   }
   r.raf=requestAnimationFrame(tick);
  }
  ingest(p,a,false);return true;
 }
 function label(p){
  var r=p.local;
  return (r.title||'Local')+' · '+r.height+'p'+(forced?'':' auto')+' · '+r.rate+' fps'+(r.test||'')+' · '+p.state.track;
 }
 window.roadView={state:state,ingest:ingest,stop:stop,label:label};
}());
