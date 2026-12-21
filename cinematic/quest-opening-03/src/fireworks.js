// Original fantasy pyrotechnics: visual-only, time-based GPU point and ribbon effects.
import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), TAU=Math.PI*2;
const rnd=(a,b)=>a+(b-a)*Math.random(), col=(h)=>new T.Color(h);
const PALETTES=[[0xffbc55,0xffe8af,0xff9250],[0x7ec8ff,0xe0f9ff,0x54b9f2],[0xff737b,0xffd2b2,0xffae4f],[0x9de8a8,0xe9ffcf,0xffc65e]];
export class FireworkShow {
 constructor(scene,course,party,program={}) {
  this.program=program;
  this.scene=scene;this.course=course;this.party=party;this.time=0;this.lastProgress=-1;this.recent=-1;this.firstLit=false;this.lastLit=false;this.nextLaunch=0;this.particles=[];this.shells=[];this.dragon=null;this.dragonDone=false;this.flashes=[];
  const max=12000;this.max=max;
  this.pos=new Float32Array(max*3);this.rgb=new Float32Array(max*3);this.size=new Float32Array(max);
  this.pointGeo=new T.BufferGeometry();this.pointGeo.setAttribute('position',new T.BufferAttribute(this.pos,3).setUsage(T.DynamicDrawUsage));this.pointGeo.setAttribute('aColor',new T.BufferAttribute(this.rgb,3).setUsage(T.DynamicDrawUsage));this.pointGeo.setAttribute('aSize',new T.BufferAttribute(this.size,1).setUsage(T.DynamicDrawUsage));this.pointGeo.setDrawRange(0,0);
  this.sparkMat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,uniforms:{sizeScale:{value:1}},vertexShader:`attribute vec3 aColor;attribute float aSize;varying vec3 glow;void main(){glow=aColor;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(aSize*450.0/max(1.,-mv.z),1.3,32.0);}`,fragmentShader:`varying vec3 glow;void main(){vec2 q=gl_PointCoord-.5;float d=length(q)*2.;float core=exp(-d*d*23.);float halo=exp(-d*d*6.)*.43;float a=(core+halo)*smoothstep(1.,.45,d);gl_FragColor=vec4(glow*(core*1.4+halo),a);}`});
  this.points=new T.Points(this.pointGeo,this.sparkMat);this.points.frustumCulled=false;scene.add(this.points);
  this.linePos=new Float32Array(max*6);this.lineRGB=new Float32Array(max*6);this.lineGeo=new T.BufferGeometry();this.lineGeo.setAttribute('position',new T.BufferAttribute(this.linePos,3).setUsage(T.DynamicDrawUsage));this.lineGeo.setAttribute('color',new T.BufferAttribute(this.lineRGB,3).setUsage(T.DynamicDrawUsage));this.lineGeo.setDrawRange(0,0);
  this.lines=new T.LineSegments(this.lineGeo,new T.LineBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,opacity:.96,depthWrite:false,toneMapped:false}));this.lines.frustumCulled=false;scene.add(this.lines);
  this.light=new T.PointLight(0xffb46a,0,20,1.7);this.light.position.copy(party).add(V(0,5,0));scene.add(this.light);
  // Soft, deliberately non-photorealistic emissive smoke and flash sprites.
  const c=document.createElement('canvas');c.width=c.height=64;const ctx=c.getContext('2d'),gradient=ctx.createRadialGradient(32,32,0,32,32,32);
  gradient.addColorStop(0,'rgba(255,255,255,0.85)');gradient.addColorStop(.23,'rgba(255,255,255,.28)');gradient.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=gradient;ctx.fillRect(0,0,64,64);
  this.soft=new T.CanvasTexture(c);
  for(let i=0;i<16;i++){let m=new T.SpriteMaterial({map:this.soft,color:0xbd8b65,transparent:true,opacity:0,depthWrite:false,blending:T.NormalBlending});const s=new T.Sprite(m);s.visible=false;scene.add(s);this.flashes.push({s,life:-1,p:V(),age:0})}
 }
 reset(){this.time=0;this.lastProgress=-1;this.recent=-1;this.firstLit=false;this.lastLit=false;this.nextLaunch=0;this.particles.length=0;this.shells.length=0;this.dragon=null;this.dragonDone=false;this.flashes.forEach(f=>{f.life=-1;f.s.visible=false})}
 spark(p,velocity,c,life=2.4,size=.17,drag=.35,trail=.13,gravity=2.3,twinkle=false){if(this.particles.length>=this.max-100)return;this.particles.push({p:p.clone(),v:velocity.clone(),birth:this.time,life,c:c.clone(),size,drag,trail,gravity,twinkle,phase:rnd(0,TAU)})}
 smoke(p,size=2,life=2.5,c=0x8d8177){let f=this.flashes.find(f=>f.life<0)||this.flashes[0];f.p.copy(p);f.life=life;f.age=0;f.size=size;f.s.material.color.setHex(c);f.s.visible=true;f.s.position.copy(p)}
 launch(pos,goal,style=0,delay=0){this.shells.push({start:pos.clone(),end:goal.clone(),born:this.time+delay,duration:rnd(.75,1.22),style,last:pos.clone(),emit:0});}
 shellBurst(p,style){
  const colors=PALETTES[style%4].map(col),gold=style%4===0;
  this.smoke(p,4.8,2.8,gold?0xa89984:0x889ba3);this.light.position.copy(p);this.light.intensity=Math.max(this.light.intensity,19);
  const num=gold?265:178;
  // A silver inner ring, a falling gold willow and a fan of blue comets.
  if(style%4===1||style%4===2)for(let j=0;j<70;j++){
   const th=j*TAU/70;
   this.spark(p,V(5.9*Math.sin(th),5.9*Math.cos(th),Math.sin(3*th)*1.6),col(0xffdf93).multiplyScalar(2.2),1.75,.31,.31,.17,1.11,true)
  }
  for(let i=0;i<num;i++){
   const u=rnd(-1,1),a=rnd(0,TAU),r=Math.sqrt(1-u*u),speed=rnd(2.8,6.1);
   const velocity=V(Math.cos(a)*r*speed,u*speed,Math.sin(a)*r*speed);
   this.spark(p,velocity,colors[i%colors.length].multiplyScalar(1).clone().multiplyScalar(rnd(1.1,2.05)),rnd(gold?2.1:1.35,gold?3.65:2.7),rnd(.19,.36),gold?.26:.55,gold?.28:.17,gold?2.7:2.1,i%3===0);
   if(i%6===0)this.spark(p,velocity.clone().multiplyScalar(.55),col(0xffd89a).multiplyScalar(2.4),rnd(.5,1.6),.16,.76,.12,2.5,true)
  }
 }
 volley(progress,style=0,launchFrom=null){
  // Aim the display into the upcoming view rather than over the driver's head.
  const len=this.program.routeLength,now=this.course(progress),d=now.d.clone().setY(0).normalize(),right=V(-d.z,0,d.x);
  const ahead=this.course(Math.min(1,progress+12/len));
  const front=ahead.p.clone().addScaledVector(ahead.d.clone().setY(0).normalize(),10.8);
  for(let n=0;n<3;n++){
   const target=front.clone().addScaledVector(right,(n-1)*6.3+rnd(-1.5,1.5));
   target.y=Math.max(now.p.y,ahead.p.y)+[7.7,9.6,7.3][n]+rnd(-.6,.8);
   this.launch(launchFrom??this.party.clone().add(V(rnd(-3,3),.65,rnd(-3,3))),target,(style+n)%4,n*.23);
  }
 }
 ignite(at,off=4.91){
  const actor=this.course(at,off);const p=actor.p.clone().addScaledVector(actor.d,1.02).add(V(0,2.38,0));
  for(let j=0;j<64;j++)this.spark(p,V(rnd(-1.5,1.5),rnd(1.5,5.8),rnd(-1.6,1.6)),col(0xffc552).multiplyScalar(2.6),rnd(.7,1.62),.19,.29,.18,3.7,true);
  this.light.position.copy(p);this.light.intensity=28;
  this.volley(at-10/this.program.routeLength,0,p)
 }
 beginDragon(progress){
  // A single cue. A spectator who brakes still sees the whole performance.
  this.dragon={birth:this.time,progress,previous:null};
  this.dragonDone=true;
 }
 dragonShape(t,d){
  const c=this.camera,age=Math.max(t-d.birth,(d.currentProgress-this.program.dragonAt)*54);
  const sat=x=>Math.min(1,Math.max(0,x)),smooth=x=>sat(x)**2*(3-2*sat(x));
  const u=sat((age-1.01)/6.08),dive=smooth((u-.69)/.31);
  const phase=age*6.24;
  // The launcher is fixed beside the lane. The flight is a 3D curve with
  // its last waypoint held on the chase camera's sight line through bends.
  const eye=c.position.clone().multiplyScalar(.5),front=c.getWorldDirection(V());
  const east=V(1,0,0).applyQuaternion(c.quaternion),sky=V(0,1,0).applyQuaternion(c.quaternion);
  const high=Math.tan(c.fov*Math.PI/360);
  const depth=16.81+4.87*Math.sin(u*Math.PI)-7.95*dive;
  const sweep=Math.cos(8.61*u+.14),turn=1-dive;
  const bias=Math.min(c.aspect,1.73)*.314*high*sweep*turn;
  const rise=high*(.406+.105*Math.sin(9*u)-.34*dive);
  let base=eye.addScaledVector(front,depth).addScaledVector(sky,depth*rise).addScaledVector(east,depth*bias);
  if(age<1.01){
   let v=age/1.01,start=this.course(.653,4.8).p;
   start.y+=.95;
   const tip=start.lerp(base,v**.83);
   for(let i=0;i<14;i++){
    const ember=tip.clone().lerp(d.previous||tip,i/14);
    this.spark(ember,V(rnd(-.49,.49),-rnd(1,3),rnd(-.55,.55)),col(i%2?0xffca44:0xff4007).multiplyScalar(2.4),rnd(.19,.68),.3,.72,.075,3.7,true);
   }
   d.previous=tip;
   return {rocket:tip};
  }
  if(age>7.09)return null;
  const dir=front.negate().applyAxisAngle(sky,1.29*Math.sin(u*8.61+.14)*turn);
  const right=sky.clone().cross(dir).normalize().applyAxisAngle(dir,.46*sweep*turn),up=dir.clone().cross(right);
  const k=(.075+.925*smooth(u/.14))*(1+.135*dive);
  const paths=[];
  const put=p=>base.clone().addScaledVector(right,p[0]*k).addScaledVector(up,p[1]*k).addScaledVector(dir,p[2]*k);
  d.previous=put([0,.58,2.97]);
  // Swept wings, long curled tail, arched neck and two small horns. Their original shape is not a copied film effect.
  for(let s of [-1,1]){
   let flap=1.47*Math.sin(phase)-.76;
   paths.push([[0,0,0],[s*1.8,.9,0],[s*4.5,2.5+flap,-.9],[s*6.4,3.1+flap,-1.8],[s*5.5,.3+flap,-2.4],[s*3.6,-.05+flap*.5,-2.5],[s*2.0,.4,-1.7],[0,-.16,-.5]].map(put));
   paths.push([[s*.55,.25,.3],[s*2.25,1.0+flap*.35,-.6],[s*4.5,2.5+flap,-.9]].map(put));
   paths.push([[0,-.12,-.3],[s*2.1,.50+flap*.3,-1.5],[s*5.7,.9+flap*.72,-2.15]].map(put));
   paths.push([[s*1.9,.65,-.3],[s*3.3,.65+flap*.4,-1.2],[s*4.9,1.9+flap*.8,-1.56]].map(put))
  }
  paths.push([[0,-.18,-2],[0,0,0],[0,.38,1.4],[0,1.3,2.4],[0,1.22,3.0],[0,.8,3.7],[0,.60,4.0],[0,.34,3.4],[0,.74,2.5]].map(put));
  paths.push([[0,-.18,-1.6],[.23,-.85,-3.4],[.8,-1.18,-5.1],[1.45,-.5,-6.6],[.72,.15,-7.4],[-.40,-.12,-8.0]].map(put));
  paths.push([[0,1.3,2.6],[-.38,1.76,2.6]].map(put));paths.push([[0,1.3,2.6],[.38,1.76,2.6]].map(put));
  for(let k of [-1,1]){
   paths.push([[0,-.22,-2.3],[.53*k,-.09,.19],[.4*k,1,2.5],[.54*k,1.24,2.63],[.3*k,.84,3.68],[0,.56,4.04]].map(put));
   paths.push([[.04*k,.61,3.96],[.21*k,.23,3.51],[.29*k,.63,2.79],[.63*k,.91,1.94],[.73*k,.36,1.24],[.63*k,-.06,.47],[.05*k,-.34,-1.39]].map(put));
   paths.push([[.31*k,1.03,2.86],[.8*k,1.74,2.39],[1.06*k,2.15,1.96]].map(put));
   paths.push([[.18*k,.18,.15],[.76*k,-.46,.71],[.68*k,-1.02,.97],[.97*k,-1.24,1.42]].map(put));
  }
  return {paths,base,age,put,eyes:[put([-.34,.99,3.33]),put([.34,.99,3.33])]};

 }
 update(dt,progress) {
  this.time+=dt;const t=this.time;
  if(progress<this.lastProgress-.5){this.recent=-1;this.dragonDone=false;this.nextLaunch=t+.25}
  this.lastProgress=progress;
  const {wizardAt,secondWizard,routeLength,partyStart,partyEnd}=this.program;
  if(!this.firstLit&&progress>=wizardAt-13/routeLength&&progress<wizardAt+.018){this.firstLit=true;this.ignite(wizardAt)}
  
  if(t>=this.nextLaunch&&progress>=partyStart-19/routeLength&&progress<partyEnd-5/routeLength){
   if(!this.dragon&&!(progress>.726&&progress<.827)&&!(progress>partyStart+5/routeLength&&progress<partyStart+36/routeLength))this.volley(progress,(Math.floor(t/2))%4);
   this.nextLaunch=t+rnd(1.42,1.95)
  }
  if(progress>=(this.program.dragonAt??.245)&&progress<.736&&!this.dragonDone)this.beginDragon(progress);
  const remaining=[];
  for(const s of this.shells){if(t<s.born){remaining.push(s);continue}let a=(t-s.born)/s.duration;
   if(a>=1){this.shellBurst(s.end,s.style);continue}
   const p=s.start.clone().lerp(s.end,a);p.y+=Math.sin(a*Math.PI)*1.2;const vel=p.clone().sub(s.last).multiplyScalar(1/Math.max(dt,.018));s.last.copy(p);
   for(let i=0;i<3;i++)this.spark(p,V(rnd(-.7,.7),rnd(-1.9,-.3),rnd(-.7,.7)),col(0xffb860).multiplyScalar(2.7),.4+rnd(0,.5),.15,.8,.21,1.3,true);
   remaining.push(s)
  }
  this.shells=remaining;
  for(const f of this.flashes){if(f.life<0)continue;f.age+=dt;f.life-=dt;if(f.life<0){f.s.visible=false;continue}f.s.position.copy(f.p).add(V(f.age*.22,f.age*.24,0));f.s.scale.setScalar(f.size*(1+f.age*.4));f.s.material.opacity=Math.min(.13,f.life*.09)}
  this.light.intensity*=Math.exp(-dt*4);if(document.body.classList.contains('reduced'))this.light.intensity=Math.min(4,this.light.intensity);
  let n=0,ln=0;const put=(p,c,size)=>{if(n>=this.max)return;let k=n*3;this.pos[k]=p.x;this.pos[k+1]=p.y;this.pos[k+2]=p.z;this.rgb[k]=c.r;this.rgb[k+1]=c.g;this.rgb[k+2]=c.b;this.size[n]=size;n++};
  const line=(a,b,c1,c2)=>{if(ln>=this.max)return;let k=ln*6;this.linePos.set([a.x,a.y,a.z,b.x,b.y,b.z],k);this.lineRGB.set([c1.r,c1.g,c1.b,c2.r,c2.g,c2.b],k);ln++};
  const alive=[];
  for(const p of this.particles){let age=t-p.birth,fade=Math.max(0,1-age/p.life);if(fade<=0)continue;p.v.multiplyScalar(Math.exp(-dt*p.drag));p.v.y-=p.gravity*dt;p.p.addScaledVector(p.v,dt);
   const brightness=Math.pow(fade,.62)*(p.twinkle?.50+.50*Math.sin(t*18+p.phase)**2:1);const c=p.c.clone().multiplyScalar(brightness);put(p.p,c,p.size*(.75+.25*fade));line(p.p,p.p.clone().addScaledVector(p.v,-p.trail),c,c.clone().multiplyScalar(.055));alive.push(p)
  }this.particles=alive;
  if(this.dragon){this.dragon.currentProgress=progress;const shape=this.dragonShape(t,this.dragon);if(shape?.rocket){
    put(shape.rocket,col(0xfffbc9).multiplyScalar(4.1),1.22);
    put(shape.rocket,col(0xff4811).multiplyScalar(2),2.7);
    this.light.position.copy(shape.rocket);this.light.intensity=89;
   }else if(shape){
    // A core of hot coals, each embedded in the same frame as the neck.
    for(let i=0;i<244;i++){
     const j=i/244,a=j*11*TAU,thickness=.12+.55*Math.sin(j*Math.PI);
     const b=shape.put([Math.cos(a)*thickness,.87*Math.sin(j*2.6)-.14+Math.sin(a)*thickness*.66,5.63*j-2.46]);
     put(b,col(i%5?0xf53004:0xff9a31).multiplyScalar(.86),.77+.18*Math.sin(t*11+i));
     if(i%14===1)this.spark(b,V(rnd(-.26,.26),rnd(-.42,.63),rnd(-.31,.32)),col(0xff5215),.56,.28,.34,.08,1.18)
    }
    for(const eye of shape.eyes)put(eye,col(0xfffee1).multiplyScalar(4),.52);
    const end=.92+.08*Math.cos(14*t);for(const path of shape.paths){const curve=new T.CatmullRomCurve3(path);const points=curve.getPoints(36);for(let i=1;i<points.length;i++){let a=points[i-1],b=points[i],warm=col(0xff2505).multiplyScalar(1.24*end),white=col(0xff7614).multiplyScalar(1.52*end);
     line(a,b,warm,white);put(b,white,.64);if(i%2===0)put(b,warm,1.41);if(i%7===0&&dt>0)this.spark(b,V(rnd(-.55,.55),rnd(-.85,.25),rnd(-.7,.7)),warm,.35+rnd(0,.46),.18,.4,.21,1.4,true)}}
    // Ember membranes follow the deforming wing bones. Thin red edges and an
    // incandescent spine read clearly even without the desktop bloom pass.
    for(let k of [0,4]){
     const wing=shape.paths[k],hot=col(0xff2704).multiplyScalar(1.16*end);
     for(let j=0;j<31;j++){
      const u=j/31,top=wing[1].clone().lerp(wing[3],u),low=wing[6].clone().lerp(wing[4],u);
      line(top,low,hot,hot.clone().multiplyScalar(.06));
      for(let n=0;n<7;n++){
       const b=top.clone().lerp(low,rnd(.1,.99));
       put(b,col(n%2?0xed2106:0xff7813).multiplyScalar(.57),rnd(.18,.87))
      }
      if(j%2===0)this.spark(top,V(rnd(-.2,.2),-.73,-.06),hot,.45,.27,.4,.09,1.4)
     }
    }
    this.light.color.setHex(0xff470d);this.light.position.copy(shape.base);this.light.intensity=Math.max(this.light.intensity,64*end);
   }else if(!this.dragon.ended){this.light.color.setHex(0xffb46a);const p=this.dragon.previous||this.party;
    this.shellBurst(p,0);this.shellBurst(p,2);
    for(let n=0;n<11;n++){
     const bank=TAU*n/11;
     this.launch(p,p.clone().add(V(7.36*Math.cos(bank),4.76*Math.sin(bank)+1.24,-13.12).applyQuaternion(this.camera.quaternion)),n%2?0:2,.027*n)
    }
    for(let i=0;i<182;i++){
     const a=TAU*i/182;
     if(i%3===1)this.spark(p,V(Math.cos(a)*14,Math.sin(a)*12+2,-6).applyQuaternion(this.camera.quaternion),
      col(0xffb954).multiplyScalar(2.69),1.54,.51,.48,.33,3.66,true);
     this.spark(p,V(Math.cos(a)*10,Math.sin(a)*10,rnd(-2,1)).applyQuaternion(this.camera.quaternion),
      col(i%3?0xff521a:0xffef83).multiplyScalar(2.1),1.25,.46,.68,.24,2.16,true);
    }
    this.light.intensity=195;this.dragon=null}
  }
  this.pointGeo.setDrawRange(0,n);this.lineGeo.setDrawRange(0,ln*2);for(const a of Object.values(this.pointGeo.attributes))a.needsUpdate=true;for(const a of Object.values(this.lineGeo.attributes))a.needsUpdate=true;
 }
}
