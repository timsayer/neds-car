import {ease,windowed,clamp,frame,PI,mix} from './route.js'
// Camera accents. Each has an approach and release, with neutral framing
// restored before the next driving decision. Degrees are not station units.
// [reveal, release, look across the road, lift, extra vertical FOV, fade]
const cues={
 1:[[.024,.058,-.24,1.19,-6,.021],
    [.153,.211,.246,.33,-1,.034],[.266,.345,.56,.41,-6,.043],
    [.388,.439,0,1.01,-7,.018],[.551,.581,.62,2.15,-4,.017],
    [.605,.742,-.24,4.78,7,.022],[.764,.808,-.714,2.02,-12,.019]],
 2:[[.076,.134,.35,.45,-4,.04],[.207,.31,-.16,1,-4,.03],[.419,.607,.2,-1,4,.068]],
 3:[[.42,.536,.86,.38,-12,.042]],
 4:[[.294,.465,.727,.62,-8,.057]],5:[[.549,.725,.081,1.32,-7,.051]],
 6:[[.425,.584,0,2.41,-7,.062],[.655,.773,0,1.43,-4,.062]],7:[[.107,.219,.15,2,3,.07]],
 8:[[.668,.786,.183,1.04,-5,.078]],
 9:[[.262,.511,0,.51,-12,.075],[.47,.512,.25,.15,0,.046]],
 10:[[.108,.216,.09,3.6,4,.066],[.759,.821,-.18,1.5,-4,.053],[.87,.903,.221,1.53,-5,.036]],11:[[.406,.567,.19,2.06,4,.084]],
 12:[[.246,.419,.178,2,6,.094]],13:[[.369,.499,.375,.86,3,.072],[.562,.596,-.22,1.6,7,.047]],
 14:[[.153,.278,-.52,2,4,.068],[.361,.496,-.813,2,8,.047],[.582,.715,-1.035,2.35,11,.052]],
 15:[[.428,.608,-.39,.48,1,.089]],16:[[.211,.46,0,3.36,11,.09]],
 17:[[.356,.559,-.364,.81,0,.098]],18:[[.354,.521,-.281,0,2,.069]],
 19:[[.158,.304,-.302,2.7,7,.066],[.343,.446,.364,3,7,.051],[.542,.612,-.317,2.45,4,.058]],
 20:[[.353,.527,.48,1.64,6,.106]],21:[[.323,.533,.291,1,6,.075],[.596,.641,-.365,.7,7,.038]],
 22:[[.147,.331,.61,3.04,11,.118],[.495,.711,.91,2.85,11,.085]],
 23:[[.351,.534,.24,.42,1,.079]],24:[[.31,.455,-.22,2.35,7,.081]],
 25:[[.438,.517,-.245,.1,1,.064],[.629,.761,.248,.1,1,.068]],
 26:[[.516,.64,-.25,.52,3,.09]],27:[[.071,.221,.405,2.14,7,.053],[.67,.814,.62,2.2,8,.081]],
 28:[[.331,.49,-.41,1.2,3,.1]],29:[[.255,.411,0,.98,7,.129],[.501,.61,.167,2.2,9,.09],[.737,.843,.251,.65,2,.07]],
 30:[[.16,.436,.527,2.33,6,.138]],31:[[.406,.543,.459,1,3,.118]],32:[[.04,.226,-.41,3.76,12,.072],[.466,.55,.29,0,2,.061],[.724,.869,.335,2.88,8,.1]],
 33:[[.197,.38,.521,2.45,7,.103],[.555,.711,.575,1.24,5,.114]],
 34:[[.36,.612,.19,1.82,6,.106]],35:[[.517,.674,.31,1.24,3,.082]],
 36:[[.425,.542,-.183,1,1,.065]],37:[[.371,.476,.29,.51,3,.047]],
 38:[[.46,.719,.41,1.37,4,.086]],39:[[.555,.663,.28,.48,2,.06]]
}
export function direct(f){
 let angle=0,aim=0,zoom=0
 for(let [a,b,y,h,x,fade] of cues[f.seg.id]??[]){
  const w=windowed(f.u,a,b,fade)
  angle+=y*w;aim+=h*w;zoom+=x*w
 }
 return {angle,aim,zoom}
}

// Keep the driver's kart in the lower centre. Aim from the actual lane at
// the action, then release the look before the car pulls alongside it.
const focus={
 // event station, offset, lift, begin, hold until, feather, lens
 7:[.491,15.52,2.69,.337,.482,.058,44],
 8:[.456,-16.8,5.31,.269,.419,.076,65],
 10:[.514,-18.8,2.86,.368,.51,.081,48]
}
export function compose(cam,target,f,x,side,forward){
 const key=focus[f.seg.id]
 if(!key)return
 const [station,offset,h,a,b,feather,fov]=key,w=windowed(f.u,a,b,feather)
 if(!w)return
 const goal=frame(f.seg.start+station*f.seg.len,offset,h)
 const origin=side.clone().multiplyScalar(x).add({x:f.x,y:f.y,z:f.z})
 const line=origin.clone().set(goal.x,goal.y,goal.z).sub(origin)
 const bearing=clamp(Math.atan2(line.dot(side),line.dot(forward)),-1.33,1.33)
 const ray=forward.clone().multiplyScalar(Math.cos(bearing)).addScaledVector(side,Math.sin(bearing))
 const behind=origin.clone().addScaledVector(ray,-10.15)
 behind.y+=f.seg.id===7?6.25:5.18
 const ahead=origin.clone().addScaledVector(ray,13)
 ahead.y+=mix(2.34,goal.y-f.y-.48,clamp(13/line.length()))
 cam.position.lerp(behind,w);target.lerp(ahead,w);cam.fov=mix(cam.fov,fov,w)
}
