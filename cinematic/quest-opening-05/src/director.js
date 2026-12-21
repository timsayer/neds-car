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
 12:[[.165,.25,.315,1.32,0,.059]],13:[[.369,.499,.375,.86,3,.072],[.562,.596,-.22,1.6,7,.047]],
 // The four bridge views use the span-relative framing in compose().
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
 11:[.637,11.2,4.5,.426,.577,.055,59],
 12:[.559,0,7.8,.272,.457,.058,51],
 13:[.527,18.1,2.35,.399,.511,.056,54],
 15:[.612,-12.1,2.33,.437,.583,.068,49],
 19:[.75,-10.3,3.37,.625,.728,.051,51],
 20:[.537,11,3.2,.392,.495,.06,53],
 28:[.54,-9.62,2.81,.384,.516,.061,53],
 17:[.58,-11.3,2.12,.394,.563,.065,50],
 7:[.491,15.52,2.69,.337,.482,.058,44],
 8:[.456,-16.8,5.31,.269,.419,.076,65],
 10:[.514,-18.8,2.86,.368,.51,.081,48]
}
export function compose(cam,target,f,x,side,forward){
 const id=f.seg.id
 if(id===14){
  // Aim into the same span from the rising balcony, high overlook and
  // falling gallery. Return the sightline to the road inside each tunnel.
  const u=f.u,w=bridgeView(u)
  if(!w)return
  const origin=side.clone().multiplyScalar(x).add({x:f.x,y:f.y,z:f.z})
  const centre=f.seg.centre
  const line=side.clone().set(centre.x-6-26*ease(.31,.63,u),centre.y+17-23*ease(.68,.746,u),centre.z-10).sub(origin)
  const bearing=clamp(Math.atan2(line.dot(side),line.dot(forward)),-1.79,1.79)
  const ray=forward.clone().multiplyScalar(Math.cos(bearing)).addScaledVector(side,Math.sin(bearing))
  const back=origin.clone().addScaledVector(ray,-12.8)
  back.y+=5.4+1.1*windowed(u,.58,.74,.07)
  const aim=origin.clone().addScaledVector(ray,18)
  aim.y+=2.27+line.y*.277-1.8*(1-ease(.23,.339,u))
  cam.position.lerp(back,w);target.lerp(aim,w)
  cam.fov=mix(cam.fov,49+9*ease(.28,.396,u)+11*ease(.594,.69,u),w)
  return
 }
 const key=id===13&&f.u>.556?[.627,-17.2,4.9,.573,.61,.017,57]:id===17&&f.u>.658?[.881,-15,1.73,.749,.873,.071,53]:focus[id]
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

export function bridgeView(u){
 return windowed(u,.144,.257,.03)+windowed(u,.347,.462,.029)+windowed(u,.532,.576,.026)+windowed(u,.648,.75,.03)
}
