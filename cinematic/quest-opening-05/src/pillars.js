// The river gate. Draw in each carving's local coordinates so the grain
// follows the same plane across the cheek, collar and folds of the cloak.
import * as T from 'three'
import {group,solid,ball,rod,box,cone,ring,bake} from './kit.js'
import {form,lock} from './sculpt.js'
const {sin,cos,PI}=Math
const both=[-1,1]
function limestone(maps,colour){
 const stone=solid(colour,{normalMap:maps.sn,normalScale:new T.Vector2(.94,.94),map:maps.stone})
 stone.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace('#include <uv_vertex>',`
   #include <uv_vertex>
   vMapUv=vec2(position.x*.91+position.z*.57,position.y+position.z*.37+position.x*.09)*.084;
   vNormalMapUv=vMapUv*1.65;
  `)
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
   vec3 vein=texture2D(map,vMapUv).rgb;
   float stain=texture2D(map,vMapUv*vec2(2.97,.61)).g;
   float weather=texture2D(map,vMapUv*vec2(6.3,.45)).r;
   diffuseColor.rgb*=.29+1.38*vein+.25*stain+.29*weather;
   diffuseColor.rgb*=mix(vec3(.59,.72,.57),vec3(1.),smoothstep(.12,.45,weather+stain*.16));
   diffuseColor.rgb*=mix(vec3(.51,.61,.55),vec3(1.),smoothstep(-.15,1.14,vMapUv.y+stain*.42));
  `)
 }
 stone.customProgramCacheKey=()=>'river-stone'
 return stone
}
function portrait(parent,k,stone,light,shade){
 const p=group(parent,0,54.3,.31)
 p.rotation.y=-k*.114;p.rotation.x=.115
 // Broad temples taper into the jaw. Recess the eyes below the brow.
 form(p,stone,[[-3.4,2.84,2.93],[-.41,3.14,3.1],[.96,3.08,3.26,1.12],
  [2.26,3.86,4.06,.77],[4.21,4.29,4.47,.43],[6.75,4.58,4.45,.22],
  [8.84,4.62,4.27],[11.62,4.01,3.92],[12.74,2.88,3.04]],22)
 for(const d of both){
  const x=d*1.72
  ball(p,shade,x,6.78,4.36,1.63,.55,.48,8)
  lock(p,light,[[.15*d,7.12,4.76,.48],[1.85*d,7.59,4.52,.64],[3.86*d,7.47,2.69,.21]],7)
  lock(p,stone,[[d*.38,6.46,4.65,.21],[x,6.22,4.55,.24],[d*3.23,6.41,3.4,.18]])
  ball(p,stone,x,6.65,4.72,.73,.211,.153,8)
  lock(p,light,[[d*3.18,6,3.54,.71],[d*2.34,5.32,4.03,.46],[d*1.61,4.21,4.6,.07]])
  for(let i=0;i<5;i++){
   const a=i*.67
   lock(p,i%2?shade:stone,[[d*(3.22+a*.25),9.83,2.31-a,1.24],
    [d*(4.34+.18*i),5.67,2.62-a,1.15],[d*(4.78+.39*i),.37,3.02-a,1.17],
    [d*(5.12+.55*i),-3.12-i*.53,4.2-a,.87],[d*(6.43+.25*i),-6.71-i*.34,4.8-a,.06]],8)
  }
 }
 form(p,light,[[4.38,.93,.67,5.01],[4.97,1.01,1.12,5.17],[6.92,.48,.68,4.64],[7.96,.37,.27,4.56]],7)
 rod(p,shade,[-1.47,3.45,5.08],[1.47,3.45,5.08],.18)
 rod(p,light,[-.92,3.09,4.99],[.92,3.09,4.99],.23)
 // A long forked beard on the west bank, clean jaw and swept hair opposite.
 if(k<0){
  for(let i=-5;i<=5;i++){
   const a=i/5,h=Math.abs(a)
   lock(p,i%2?stone:light,[[3.67*a,3.65+h,4.48-1.68*h,1.04],[a*3.52,.49,6.36-h,.89],
    [a*2.77,-3.46+h,7.61-h,.68],[a*2.22,-7.4+3.6*h,7.2,.086]],7)
  }
  for(const d of both)lock(p,stone,[[d*.13,4.27,5.18,.45],[d*1.68,3.99,5.26,.63],[d*2.91,2.29,5.38,.29]])
 }else{
  form(p,stone,[[.63,1.56,1.51,3.3],[1.29,2.36,1.77,3.35],[2.71,1.92,1.31,3.92],[3.21,1.44,.84,3.82]],10)
 }
 // Winged diadem, chipped points, raised centre stone.
 for(let i=0;i<3;i++)cone(p,i===1?shade:light,0,9.42+i*.58,0,5.01,5.07,.59,22)
 for(let i=-5;i<=5;i++){
  const a=.36*i,h=(k>0?5.95:4.87)-.63*Math.abs(i)+(i%2?.36:0)
  lock(p,i%2?stone:light,[[4.83*sin(a),10.34,4.86*cos(a),.93],[5.01*sin(a),11.49,4.91*cos(a),.79],
   [5.48*sin(a),10.34+h,5.31*cos(a),.064]],5)
 }
 box(p,light,0,10.08,5.09,1.56,1.56,.43).rotation.z=PI/4
 box(p,shade,0,10.08,5.39,.85,.85,.31).rotation.z=PI/4
}
function sentinel(p,k,c,lit,dark){
 // Upper arm, sleeve, heavy cuff, open palm and articulated fingers.
 // Both hands reach upstream. Offset the elbows for an open silhouette.
 const d=-k,wrist=d*10.77
 lock(p,c,[[d*8.1,48.83,1.09,4.01],[d*10.29,44.61,4.29,3.57],
  [d*10.84,42.64,8.56,3.28],[wrist,45.16,13.19,3.07],[wrist,48.85,16.89,2.42]],12)
 for(let i=0;i<4;i++){
  const band=ring(p,i%2?dark:lit,wrist,46.57+i*.61,14.64+i*.59,2.86-i*.137,.272,14)
  band.rotation.x=-.83
 }
 form(p,c,[[47.87,2.02,1.98,16.16,wrist],[50.44,2.26,1.26,17.94,wrist],
  [53.17,3.02,1.18,18.72,wrist],[55.73,2.91,1.01,18.93,wrist]],12)
 for(let j=0;j<4;j++){
  const n=j-1.5,x=wrist+n*1.44,h=62.06-.271*(j-1)**2+(k<0?.38:0)
  lock(p,j%2?lit:c,[[x,54.3,18.91,.879],[x+.05*n,57.01,19.04,.765],
    [x+.16*n,h-1.36,19.29,.612],[x+.22*n,h-.34,19.52,.49],[x+.22*n,h,19.54,.26]],9)
 }
 lock(p,c,[[wrist-d*1.1,51.66,18.54,1.29],[wrist-d*3.03,53.64,19.21,1.11],[wrist-d*4.12,56.36,19.58,.61]],9)
 // The hand at rest closes around a long weapon.
 const x=k*7.08
 lock(p,c,[[k*8.1,49.02,0,4.43],[k*10.15,41.62,3.36,3.72],[k*9.43,36.14,6.31,3.21],[x,32.36,8.99,2.51]],11)
 for(let i=0;i<4;i++)ball(p,i%2?c:lit,x,29.37+i*1.09,9.31,2.36,.97,1.77,8)
 if(k>0){
  rod(p,dark,[x,24.47,9.77],[x,36.39,9.77],.77,10)
  ball(p,lit,x,36.61,9.77,1.46,1.55,1.37)
  form(p,lit,[[5.51,.08,.14,9.66,x],[11.02,1.51,.63,9.66,x],[26.1,1.66,.77,9.66,x]],4)
  lock(p,c,[[x-5.24,24.72,9.7,.37],[x-3,26.13,9.7,.92],[x,26.88,9.7,1.12],[x+3,26.13,9.7,.92],[x+5.24,24.72,9.7,.37]])
 }else{
  rod(p,dark,[x,5.6,9.69],[x,40.56,9.69],.775,10)
  for(const d of both)form(p,lit,[[32.8,.1,.18,9.96,x+d*5.63],[35.35,1.87,.69,9.96,x+d*3.94],
    [38.35,3.28,.94,9.96,x+d*2.68],[40.7,2.71,.57,9.96,x+d*2.37],[42.75,.04,.04,9.96,x+d*4.1]],7)
 }
}
// The pair are independent scans. Keep their vertex occlusion and the
// original asymmetry of the robes, sword, crown and cliff on each bank.
export function pillars(ctx){
 const {site,models,maps,rand}=ctx
 if(!models['river-king-1']||!models['river-king-2'])return reserveGate(ctx)
 for(const k of both){
  const p=site(k<0?.565:.589,k*25.6,-1.1)
  const bust=models[k>0?'river-king-1':'river-king-2'].clone()
  bust.scale.setScalar(83)
  bust.rotation.y=.318-k*.197
  bust.traverse(o=>{
   if(!o.isMesh)return
   o.material=solid(k<0?0x9a9a8b:0x929390,{vertexColors:true,normalMap:maps.sn,
    normalScale:new T.Vector2(.32,.32),roughness:.93,emissive:0x0a1013})
   o.material.onBeforeCompile=shader=>{
    shader.uniforms.grain={value:maps.stone}
    shader.vertexShader='varying vec2 grainUv;\n'+shader.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\ngrainUv=uv;')
    shader.fragmentShader='uniform sampler2D grain; varying vec2 grainUv;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
     float stain=texture2D(grain, grainUv*vec2(2.8,.43)).g;
     vec3 grainColor=texture2D(grain,grainUv).rgb;
     diffuseColor.rgb*=(.45+grainColor*.88+stain*.71)*mix(vec3(.53,.64,.62),vec3(1.),smoothstep(.0,2.4,grainUv.y));
    `)
   }
   o.receiveShadow=true
  })
  p.add(bust)
  const bank=group(p),bed=limestone(maps,0x747574)
  // Join the scanned plinths to the walls. A worn scree bank hides
  // the cut at the end of each model clear of the drivable channel.
  for(let i=0;i<32;i++){
   const z=rand(-13,27),size=rand(1.31,6.8)
   const x=k*(rand(-5.3,7.3)+Math.abs(z)*.24)
   ball(bank,bed,x,.21,z,size*1.36,size*.83,size,8).rotation.z=rand(-.86,.86)
  }
  for(let i=0;i<10;i++){
   const z=rand(-9,12),high=rand(17,39)
   const x=k*rand(8,16)
   form(bank,bed,[[-3,11,9,z,x],[8,9,7,z,x],[high*.77,8,5,z-1,x+4*k],[high,5,3,z-3,x+6*k]],9,.16,5)
  }
  for(let j=0;j<18;j++){
   const z=-54+j*4.6,x=k*(rand(22,32)+.33*Math.max(0,z)),h=rand(28,54)
   form(bank,bed,[[-5,18,12,z,x],[9,15,10,z,x],[h*.76,12,10,z-3,x+k*5],[h,7,6,z-7,x+k*8]],10,.19,6)
  }
  for(let j=0;j<54;j++){
   const z=rand(-26,31),r=rand(.55,3.5)
   ball(bank,j%5?bed:0x586147,k*rand(1,21),.8,z,r,r*.76,r*1.4,6)
  }
  bake(bank)
  const key=new T.PointLight(0xffe7c1,270,93,1.34)
  key.position.set(-k*17,76,34);p.add(key)
 }
}
function reserveGate(ctx){
 const {site,maps,rand}=ctx,shade=limestone(maps,0x565b59),lit=limestone(maps,0xd1c5a8)
 const bed=limestone(maps,0x838681)
 for(const k of both){
  const p=site(k>0?.59:.564,k*23.19,-1.06)
  p.rotation.y-=k*.15
  p.scale.set(1.055,1.115,1.055)
  const c=limestone(maps,k<0?0xa39e90:0x999c98)
  // The stone continues behind each figure into its own bank.
  for(let i=0;i<13;i++){
   const z=-24+3*i,h=71-i*3.07+rand(-6,6)
   const x=k*(12+rand(-1,6)+.73*i)
   form(p,bed,[[-5,17,13,z,x],[14,13,10,z,x],[h*.77,9,7,z-2,x+k*3],[h,4,4,z-5,x+k*6]],8,.15,5)
  }
  for(let j=0;j<5;j++)cone(p,j===3?shade:bed,0,j*1.42,0,15-j*.67,14.84-j*.67,1.51,12)
  for(let j=0;j<41;j++){
   const a=2*PI*j/41,h=rand(.2,2.12)
   ball(p,bed,14.64*sin(a),.79,14.64*cos(a),1.97,h,2.04,6)
  }
  form(p,c,[[5.3,12.19,10],[9.81,11.71,9.28],[17.2,10.39,8.61,.33,.53*k],[27.41,8.7,7.66,.19,.66*k],[36,7.27,6.51],
    [44,8.18,5.86],[49.33,10.4,6.41],[52.18,9.11,5.22],[55.26,4.48,4.19]],48,.084,13)
  for(const d of both){
   for(let j=0;j<6;j++){
    const x=d*(1.38*j+.48)
    const fold=.61*sin(j*1.84+k*d)
    lock(p,j%2?bed:c,[[x*1.21+fold,6.03,9.28-j*.49,.69],
     [x*1.16,15.84+j*.85,8.34-j*.36,.64],
     [x*.93+fold,26.8+fold*3,7.25-j*.28,.53],
     [x*.76,37.55,6.27-j*.24,.41],[x*.64,43,5.83-j*.33,.12]],8)
   }
   for(let j=0;j<4;j++)lock(p,j%2?lit:shade,[[d*5.4,54.7-j,1.04,.85],
    [d*(8.51-.48*j),50.65-j,4.34,.87],[d*(4.34-.38*j),44.71-j*1.53,6.83,.74],
    [d*.27,40.62-j*1.71,7.41,.48]],9)
   const brooch=group(p,d*6.77,48.26,5.98)
   ring(brooch,lit,0,0,.06,1.71,.29,12);ball(brooch,shade,0,0,0,1.66,1.66,.48)
   for(let j=0;j<4;j++)box(brooch,lit,0,0,.46,.26,2.94,.25).rotation.z=j*PI/4
  }
  portrait(p,k,c,lit,shade);sentinel(p,k,c,lit,shade)
  // The mantle is cut into the cliff behind the shoulders. Nested
  // grooves and a leaf border catch the light from the approaching raft.
  for(const side of both){
   for(let i=0;i<12;i++){
    const x=side*(8.21+.43*i),z=2.8-.63*i,h=52-.54*i
    lock(p,i%3===0?shade:c,[[x*1.1,6,z+1,1.7],[x*1.05,22,z,1.29],
     [x,h-6,z+.91,1.12],[x*.71,h,2.1,.87],[side*3.7,55.2,1,.36]],13)
   }
   for(let i=0;i<9;i++){
    const x=side*(.52+i*.68),y=39.5+.82*i
    lock(p,lit,[[x,y,7.8,.07],[x+.43*side,y+.74,7.81,.31],[x+.29*side,y+1.62,7.62,.03]],8)
   }
   for(let i=0;i<6;i++){
    const z=8.41-i*.21,x=side*(.63+i*.92)
    lock(p,shade,[[x*1.38,7.05,z+1.71,.14],[x*1.13,18,z,.19],[x,29,z-.94,.06]],7)
   }
  }
  for(let i=0;i<3;i++){
   const x=-k*10.77
   lock(p,shade,[[x-2,51+i,19.65,.06],[x-.61,51.7+i,19.95,.09],[x+1.92,52.2+i,19.82,.04]])
  }
  for(let i=0;i<32;i++){
   const a=PI*(i/32-.5)
   const relief=group(p,13.36*sin(a),4.52,13.36*cos(a))
   relief.rotation.y=a
   box(relief,lit,0,0,0,1.08,1.08,.25).rotation.z=PI/4
   box(relief,shade,0,0,.16,.65,.65,.16).rotation.z=PI/4
  }
  // Moss and scree on the upstream edges connect the plinths to shore.
  for(let j=0;j<51;j++){
   const a=PI*1.42*(j/51-.5),r=13.91+rand(-1.51,1.14)
   ball(p,j%3?bed:0x46513d,r*sin(a),rand(.68,2.03),r*cos(a),rand(.31,1.54),rand(.24,1.71),1.11,6)
  }
  bake(p)
 }
}
