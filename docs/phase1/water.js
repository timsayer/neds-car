// Water follows course coordinates. Only the simulation in route.js owns progress,
// currents and contacts. Each camera's flood clock is independent of the field.
import * as T from '../three.js'
import {group,box,ball,cone,rod,anchor,merge,clamp,ease} from './kit.js'
import {frame,rocks,raft} from './route.js'

function stream(parent, nu,nv, point, mode, shared) {
  const xyz=[],uv=[],indices=[]
  for(let i=0;i<=nu;i++) for(let j=0;j<=nv;j++){
    const [p,u,v]=point(i/nu,j/nv)
    xyz.push(p.x,p.y,p.z); uv.push(u,v)
    if(i&&j){
      const k=i*(nv+1)+j,a=k-nv-2
      indices.push(a,a+1,k,k,k-1,a)
    }
  }
  const g=new T.BufferGeometry()
  g.setIndex(indices)
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const material = new T.ShaderMaterial({
    uniforms: shared,side:T.DoubleSide,defines:{ [mode]:1 },
    vertexShader:`
    uniform float tick, crest, surge;
    varying vec2 st;
    varying float froth, depth;
    void main(){
      st=uv;
      vec3 p=position;
      froth=0.;
      #ifdef FORD
        float z=uv.y-5.;
        float a=uv.x-crest+.026*z*z+sin(z*.35+tick*2.)*1.25;
        float t=1.-smoothstep(7.,20.,abs(z));
        float wave=exp(-abs(a)*(.18+.13*sign(a)));
        froth=t*surge*wave;
        p.y+=froth*(7.3+1.2*sin(z*1.1+tick*4.)+.5*sin(uv.x*2.+z*3.-tick*7.));
        p.z-=froth*froth*2.;
      #endif
      #ifdef FALL
        p.x+=.3*sin(uv.x*2.+uv.y-tick*4.);
      #else
        p.y+=.032*sin(uv.x*2.8-tick*4.+uv.y*1.7)+.015*cos(uv.x+uv.y*4.-tick*3.);
      #endif
      vec4 eye=modelViewMatrix*vec4(p,1.);
      depth=-eye.z;
      gl_Position=projectionMatrix*eye;
    }`,
    fragmentShader:`
    uniform float tick;
    uniform sampler2D grain;
    uniform vec3 fogTint, stoneA, stoneB;
    varying vec2 st;
    varying float froth, depth;
    float pat(vec2 p){return texture2D(grain,p/128.).r;}
    float obstacle(vec3 b, vec2 p){
      vec2 d=p-b.xy;
      float r=length(d)-b.z;
      float train=(1.-smoothstep(0.,18.,d.x))*step(0.,d.x);
      float split=abs(abs(d.y)-b.z-.12*d.x);
      return .95*(1.-smoothstep(0.,1.5,abs(r)))+.72*train*(1.-smoothstep(.2,2.,split));
    }
    void main(){
      vec2 flow=st;
      float foam=0.;
      float shadow=0.;
      vec3 deep=vec3(.013,.128,.155), glint=vec3(.21,.52,.51);
      #ifdef RIVER
        float mid=1.-smoothstep(3.,10.,abs(st.y));
        float rapids=obstacle(stoneA,st)+obstacle(stoneB,st);
        foam+=rapids+smoothstep(7.,10.,abs(st.y))*.58;
        flow.y+=.32*sin(.8*st.x-.7*tick)*rapids;
        flow.x-=tick*6.;
        shadow=.36*(1.-mid);
        // Broken reflections extending upstream from the two tower plinths.
        float dist=mix(1152.,1170.,step(0.,st.y))-st.x;
        float edge=abs(st.y)+dist*.27+pat(flow*vec2(3.,.6))*1.5;
        float image=smoothstep(8.,11.,edge)*(1.-smoothstep(15.,18.,edge))*step(0.,dist);
        deep=mix(deep,vec3(.34,.34,.26),image*.57);
      #elif defined(FORD)
        flow.x-=tick*4.;
        float bank=smoothstep(20.,26.,abs(st.y));
        float shelf=1.-smoothstep(5.,9.,abs(st.x));
        foam+=bank*.6+smoothstep(.19,.78,froth)+.45*(1.-smoothstep(.0,.45,abs(abs(st.x)-7.)));
        deep=mix(deep,vec3(.17,.37,.28),shelf*.8);
        deep=mix(deep,vec3(.01,.28,.37),froth);
      #elif defined(FALL)
        flow.x-=tick*10.;
        deep=vec3(.28,.61,.69);
        glint=vec3(.65,.91,.94);
        foam=.4+pat(vec2(0.,st.y*4.))*.46;
      #else
        float r=length(st);
        flow=vec2(r-tick*2.,st.y);
        foam=1.-smoothstep(1.,7.,r);
      #endif
      float swell=pat(flow*vec2(.38,1.5));
      float fleck=pat(flow*vec2(1.7,5.)+swell*1.2);
      float ripple=pat(flow*vec2(4.,11.)-tick*1.1);
      float light=.55*swell+.3*fleck+.15*ripple;
      float clear=1.-smoothstep(25.,135.,depth);
      vec3 col=mix(deep,glint,smoothstep(.28,.85,light)*.78)*(1.-shadow);
      col+=vec3(.55,.65,.69)*smoothstep(.74,.88,light)*clear;
      col=mix(col,vec3(.84,.98,1.),smoothstep(.86,1.25,foam+.56*fleck+.4*ripple+.24*swell)*.94);
      gl_FragColor=vec4(mix(col,fogTint,smoothstep(65.,240.,depth)),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
  })
  const mesh=new T.Mesh(g,material)
  mesh.frustumCulled=false
  parent.add(mesh)
}

function launch(parent){
  const obj=group(parent)
  for(let j=-3;j<=3;j++){
    box(obj,[0x995c35,0xb87a42,0xd79a53][(j+3)%3],j*.39,-.094,0,.374,.19,4.44)
    for(const z of [-1.55,1.55]) cone(obj,0x523e31,j*.39,.005,z,.038,.038,.022,6)
  }
  for(const i of [-1,1]){
    rod(obj,0x75402a,[1.28*i,-.23,-2.24],[1.28*i,-.23,2.24],.246)
    box(obj,0x643620,0,-.24,i*1.52,2.86,.19,.28)
    for(const side of [-1,1]){
      for(const knot of [-.08,0,.08]){
        rod(obj,0xe6c68c,[1.28*i,-.23,1.52*side+knot],[1.28*i,-.23,1.52*side+knot+.072],.28,9)
      }
      box(obj,0xe1b77b,i*1.26,.025,1.52*side,.2,.06,.18)
    }
  }
  return merge(obj)
}

// The river surveyors: an orrery and a faceted beacon identify opposite banks.
function surveyor(parent,side){
  const g=anchor(parent,side<0?1152:1170,15.2*side)
  g.rotation.y-=side*.46
  const trim=0x975a27, bronze=0x4b857f, gilt=0xe6ad45, pale=0xe0cc9e, dark=0x696557
  for(let k=0;k<4;k++) box(g,k%2?dark:0xb9ac8b,0,k*1.4,0,12-k,1.45,12-k)
  cone(g,pale,0,12.5,0,4.75,2.47,15,10)
  for(let j=0;j<15;j++){
    const a=j*Math.PI*2/15
    rod(g,j%2?0xbca784:0x998a71,[Math.cos(a)*4.5,5,Math.sin(a)*4.5],
      [Math.cos(a)*2.15,20,Math.sin(a)*2.15],.37)
  }
  for(let k=0;k<3;k++) cone(g,k===1?bronze:trim,0,18+k*.48,0,3.12,3.09,.5)
  cone(g,0xcabb99,0,22.45,0,2.85,4.4,6.4,8)
  cone(g,bronze,0,25.8,0,5.1,2.11,2.25,10)
  cone(g,gilt,0,25,0,5.15,5,.26,10)
  ball(g,pale,0,29,.36,2.15,3,2.24)
  box(g,dark,0,29,2.19,2.75,.47,.41)
  cone(g,pale,0,28.66,2.59,.46,.18,1.54,5)
  cone(g,bronze,0,31.35,.1,2.89,2.1,2,10)
  cone(g,gilt,0,30.49,.1,2.94,2.88,.29,10)
  for(let i=-2;i<=2;i++)cone(g,bronze,i*.95,32.69,1.4,.57,.01,6-Math.abs(i)*1.6,5)
  for(const d of [-1,1]){
    let raised=d===-side
    const elbow=[d*4.5,raised?21:20,1.3],wrist=[d*(raised?6.5:1),raised?25:19,3.9]
    rod(g,pale,[d*3.1,25,0],elbow,1.64)
    rod(g,0xb29e80,elbow,wrist,1.19)
    ball(g,pale,...wrist,1.18,1.56,1.18)
    if(!raised) continue
    rod(g,bronze,[wrist[0],7,3.9],[wrist[0],29,3.9],.38)
    const light=group(g,wrist[0],30.3,3.9)
    if(side===1){
      cone(light,gilt,0,0,0,1.49,.01,4.8,5)
      cone(light,gilt,0,-1,0,.21,1.49,2,5)
    } else {
      ball(light,gilt,0,0,0,1,1,1)
      for(const ang of [0,1.2]){
        const rim=group(light);rim.rotation.y=ang
        let prev=[2.8,0,0]
        for(let j=1;j<=16;j++){
          const a=j*Math.PI/8,next=[2.8*Math.cos(a),2.8*Math.sin(a),0]
          rod(rim,gilt,prev,next,.22,5);prev=next
        }
      }
    }
  }
}

export function water(scene){
  let state=1942
  const rand=()=> (state=Math.imul(state,1664525)+1013904223>>>0)/4294967296
  const grain=new T.DataTexture(Uint8Array.from({length:128*128},()=>rand()*256),128,128,T.RedFormat)
  grain.wrapS=grain.wrapT=T.RepeatWrapping
  grain.magFilter=grain.minFilter=T.LinearFilter
  grain.needsUpdate=true
  const stone=i=>({value:new T.Vector3(rocks[i].s, rocks[i].x, rocks[i].r)})
  const fx={tick:{value:0},surge:{value:0},crest:{value:0},grain:{value:grain},
    stoneA:stone(0),stoneB:stone(1),fogTint:{value:scene.fog?.color||new T.Color(0xbad7da)}}
  const ford=group(scene), river=group(scene), falls=group(scene)
  stream(ford,116,50,(a,b)=>{
    const x=a*108-54,z=b*52-26
    return [frame(730+z,x,.10),x,z]
  },'FORD',fx)
  stream(river,98,16,(a,b)=>{
    const s=1029.8+a*260.4,x=b*28-14
    return [frame(s,x,.008),s,x]
  },'RIVER',fx)
  stream(falls,18,18,(a,b)=>{
    const s=870+26*a,x=8+16*b
    return [frame(s,x,.035),x-14,s-883]
  },'POOL',fx)
  const canyon=group(river), valley=group(ford), crags=group(falls)
  function bank(g,a,b,w,d,y=-.18) {
    for(let s=a;s<b;s+=8)for(const sign of [-1,1])
      box(anchor(g,s+4,sign*(w+d*.5)),0x748155,0,y-.8,0,d,1.6,9.75)
  }
  bank(canyon,1010,1306,7.55,45,-.19)
  bank(valley,684,772,7.55,50,-.18)
  function cliff(g,h,width) {
    const dark=[0x635753,0x6a655f,0x605859,0x6d7069][rand()*4|0]
    cone(g,dark,0,.45*h,0,width,width*.72,h,7)
    cone(g,0x7e8360,0,h*.93,0,width*.76,width*.69,h*.08,7)
    for(let j=0;j<4;j++){
      const a=j*Math.PI*.5,q=group(g,width*.62*Math.sin(a),0,width*.62*Math.cos(a))
      cone(q,j%2?0x968779:0x847567,0,h*.27,0,width*.44,width*.28,h*(.57+rand()*.3),6)
      if(rand()<.65) {
        const tree=group(q,0,h*.95,0)
        rod(tree,0x463737,[0,-.6,0],[0,2.8,0],.17)
        cone(tree,0x315746,0,3,0,1.5,.04,4+3*rand(),6)
      }
    }
  }
  for(const side of [-1,1]) {
    surveyor(canyon,side)
    for(let s=1018;s<=1302;s+=11){
      const sky=s>1115&&s<1190
      cliff(anchor(canyon,s,side*(23+rand()*3)),(sky?8:12)+rand()*(sky?8:21),10)
    }
    for(let s=1032;s<1291;s+=3+rand()*3.5) {
      const r=1.2+rand()*1.6,bank=anchor(canyon,s,side*(9+r*.7))
      ball(bank,rand()>.48?0x7c7766:0x5c5648,0,.26,0,r,r*.88,3.8,7)
      if(rand()>.6)ball(bank,0x556d36,0,r*.9,0,r*.8,.52,2)
    }
    for(const s of [1030,1290]){
      const pier=anchor(canyon,s,side*7.94)
      box(pier,0x794528,0,0,0,.9,.6,11)
      for(const z of [-5,0,5]){
        cone(pier,0x623d24,0,.58,z,.29,.25,2.2)
        cone(pier,0xeab961,0,1.31,z,.29,.29,.43)
      }
    }
    for(let i=0;i<13;i++) {
      let u=705+i*4.1
      const x=side*7.5
      ball(anchor(valley,u,x),0x685c4f,0,.18,0,.6,.53,.87)
      if(i%3===0) {
        const stake=anchor(valley,u,x)
        cone(stake,0x775132,0,.62,0,.17,.13,1.65)
        cone(stake,0xffde8a,0,1.4,0,.175,.165,.38)
      }
    }
    for(const s of [703,757]) for(let d=9;d<50;d+=2.6){
      const p=anchor(valley,s,side*(d+rand()))
      ball(p,0x68594a,0,0,0,1.88,rand()+.68,1.91,7)
      for(let j=0;j<5;j++)cone(p,0x879752,j*.33,1,0,.18,0,rand()*3,4)
    }
    for(const u of [691,769])for(let d=22;d<65;d+=13)
      cliff(anchor(valley,u,side*d),9+rand()*15,10)
  }
  for(const {s,x,r} of rocks) {
    const g=anchor(canyon,s,x)
    ball(g,0x474947,0,.34,0,r,1.53,r,9)
    ball(g,0x747369,-.1,.98,.12,.83*r,1.18,.79*r,8)
    ball(g,0x90935a,-.19,1.76,.19,.6*r,.52,.56*r,8)
  }
  for(let j=-2;j<=2;j++)cliff(anchor(crags,883+12*j,27),j===0?32:23+rand()*19,10)
  for(let j=-2;j<=2;j++) {
    stream(falls,28,4,(a,b)=>{
      const drop=34*a*a,z=2.65*j+3.1*(b-.5)+.32*Math.sin(j+a*4)
      return [frame(883+z,24-10*a,33-drop),drop,z]
    },'FALL',fx)
  }
  for(let j=-12;j<=12;j++) {
    const g=anchor(crags,883+j,8.9+rand()*.7)
    ball(g,j%2?0x96846d:0x6d684e,0,0,0,1,.8*rand()+.2,1,7)
  }
  ;[canyon,crags,valley].forEach(g=>merge(g))
  const boats=new WeakMap(), trails=new WeakMap()
  function wakeLine(car) {
    let trail=trails.get(car.root)
    if(!trail) trails.set(car.root,trail=[])
    const last=trail[trail.length-1]
    if(last&&(car.s<last.s||car.s-last.s>5))trail.length=0
    if(!trail.length||car.s-last.s>.55)trail.push({s:car.s,x:car.x})
    while(trail.length>1&&trail[1].s<car.s-19)trail.shift()
    return dist=>{
      let i=trail.length-1
      while(i>0&&trail[i].s>dist)i--
      const p=trail[i],q=trail[i+1]||car
      return p.x+(q.x-p.x)*clamp((dist-p.s)/Math.max(.01,q.s-p.s))
    }
  }
  const spray=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),
    new T.MeshBasicMaterial({color:0xe3ffff,transparent:true,opacity:.74,depthWrite:false}),768)
  spray.frustumCulled=false
  spray.instanceMatrix.setUsage(T.DynamicDrawUsage)
  scene.add(spray)
  const drop=new T.Object3D()
  function splash(s,x,y,w,h,d){
    if(spray.count>=768)return
    const p=frame(s,x)
    drop.position.set(p.x,p.y+y,p.z)
    drop.rotation.y=p.yaw
    drop.scale.set(w,h,d)
    drop.updateMatrix()
    spray.setMatrixAt(spray.count++,drop.matrix)
  }
  return ({s,time,low,cars})=>{
    fx.tick.value=time
    fx.crest.value=-32+77*ease(561,707,s)
    fx.surge.value=ease(526,586,s)*(1-ease(704,724,s))
    ford.visible=s>450&&s<810
    river.visible=s>783&&s<1375
    falls.visible=s>628&&s<940
    spray.count=0
    if(falls.visible) for(let j=0;j<(low?20:60);j++){
      const t=(time*.57+j*.618)%1,r=.33+1.18*t
      splash(883+6*Math.sin(j*13+t),14-4*t,1.2*t+.41*Math.cos(8*j),r,r,r*1.6)
    }
    for(const car of cars){
      const a=raft(car.s)
      let boat=boats.get(car.root)
      if(a>0&&!boat){
        boat=launch(car.root)
        boats.set(car.root,boat)
      }
      if(boat){
        boat.visible=a>0
        boat.position.y=-.33*(1-a)
        boat.position.z=car.s<1160?-2.3*(1-a):2.3*(1-a)
        boat.rotation.z=.012*a*Math.sin(time*3.1+car.s*.19)
      }
      if(Math.abs(car.s-s)>140 || car.speed<1)continue
      const wet=ease(702,707,car.s)*ease(762,756,car.s)
      if(!wet&&a<.55)continue
      const travel=wakeLine(car)
      const intensity=clamp(car.speed/31)*Math.max(a,wet)
      for(const side of [-1,1])for(let j=0;j<(low?12:33);j++){
        const t=(j*.618+time*(wet?2.1:1.45))%1
        const w=(.08+.145*(1-t))*intensity
        if(j%2){
          const y=(1-t)*t*intensity*(wet?7:2.9)*(.77+.33*Math.sin(13*j))
          splash(car.s+1-t*4,car.x+side*((wet?.88:1.4)+t*1.6),y+.16,w,w*1.17,w*1.6)
        }else{
          // Use the actual prior path when steering, keeping the wake in the water.
          const tail=car.s-1.9-t*15*intensity
          if(tail<(wet?704:1030))continue
          const x=travel(tail)+side*(1.1+t*2.15+.34*Math.sin(j*17))
          splash(tail,x,.117,w*1.35,.073,w*4.3)
        }
      }
    }
    spray.visible=spray.count>0
    if(spray.visible)spray.instanceMatrix.needsUpdate=true
  }
}
