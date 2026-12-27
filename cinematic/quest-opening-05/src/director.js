import {ease,windowed,clamp,frame,PI,mix} from './route.js'
// Camera accents. Each has an approach and release, with neutral framing
// restored before the next driving decision. Degrees are not station units.
// [reveal, release, look across the road, lift, extra vertical FOV, fade]
const cues={
 1:[[.024,.058,-.24,1.19,-6,.021],
    [.153,.211,.246,.33,-1,.034],[.266,.345,.56,.41,-6,.043],
    [.388,.439,0,1.01,-7,.018],[.551,.581,.62,2.15,-4,.017],
    [.605,.742,-.24,4.78,7,.022],[.764,.808,-.714,2.02,-12,.019],[.865,.905,.53,.52,-15,.022]],
 2:[[.076,.134,.35,.45,-4,.04],[.207,.31,-.16,1,-4,.03],[.419,.607,.2,-1,4,.068]],
 3:[[.42,.536,.86,.38,-12,.042]],
 4:[[.294,.465,.727,.62,-8,.057]],5:[[.549,.725,.081,1.32,-7,.051]],
 6:[[.425,.584,0,2.41,-7,.062],[.655,.773,0,1.43,-4,.062]],7:[[.107,.219,.15,2,3,.07]],
 8:[[.668,.786,.183,1.04,-5,.078]],
 9:[[.262,.511,0,.51,-12,.075],[.47,.512,.25,.15,0,.046]],
 10:[[.108,.216,.09,3.6,4,.066],[.759,.821,-.18,1.5,-4,.053],[.87,.903,.221,1.53,-5,.036]],11:[[.406,.567,.19,2.06,4,.084]],
 12:[[.165,.25,.315,1.32,0,.059]],13:[[.369,.499,.375,.86,3,.072],[.562,.596,-.22,1.6,7,.047]],
 // The three bridge views use the span-relative framing in compose().
 15:[[.428,.608,-.39,.48,1,.089]],16:[[.211,.46,0,3.36,11,.09]],
 17:[[.296,.58,-.364,.81,0,.065]],18:[[.354,.521,-.281,0,2,.069]],
 19:[[.158,.304,-.302,2.7,7,.066],[.343,.446,.364,3,7,.051],[.542,.612,-.317,2.45,4,.058]],
 20:[[.409,.53,.38,1.1,1,.035]],21:[[.046,.125,.397,1.82,7,.049],[.596,.641,-.365,.7,7,.038]],
 22:[[.147,.424,-.26,1.35,8,.069],[.513,.711,.59,2.32,10,.073]],
 23:[[.351,.534,.24,.42,1,.079]],24:[[.31,.455,-.22,2.35,7,.081]],
 25:[[.438,.517,-.245,.1,1,.064],[.629,.761,.248,.1,1,.068]],
 26:[[.516,.64,-.25,.52,3,.09]],29:[[.46,.546,.21,3.2,8,.042]],
 27:[[.331,.49,-.41,1.2,3,.1]],28:[[.255,.411,0,.98,7,.129],[.501,.61,.167,2.2,9,.09],[.737,.843,.251,.65,2,.07]],
 30:[[.16,.436,.527,2.33,6,.138]],31:[[.406,.543,.459,1,3,.118]],32:[[.04,.226,-.41,3.76,12,.072],[.466,.55,.29,0,2,.061],[.724,.869,.335,2.88,8,.1]],
 33:[[.197,.38,-.29,2.45,4,.103]],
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

// Swing round the kart at a steady radius. Blending positions in a
// straight line can take the lens through the driver on the way out.
function trackGroup(cam,target,car,side,forward,line,w,distance,height,fov){
 const yaw=d=>Math.atan2(d.dot(side),d.dot(forward))
 const turn=clamp(yaw(line),-2.12,1.92)
 function orbit(point,sign,radius,y){
  const d=car.clone().sub(point).multiplyScalar(-sign)
  const a=mix(yaw(d),turn,w),r=sign*mix(Math.hypot(d.x,d.z),radius,w)
  const h=mix(point.y,y,w)
  point.copy(car).addScaledVector(forward,r*Math.cos(a)).addScaledVector(side,r*Math.sin(a))
  point.y=h
 }
 orbit(cam.position,-1,distance,car.y+height)
 orbit(target,1,Math.hypot(line.x,line.z),car.y+line.y)
 cam.fov=mix(cam.fov,fov,w)
}
// Keep the driver's kart in the lower centre. Aim from the actual lane at
// the action, then release the look before the car pulls alongside it.
const focus={
 // event station, offset, lift, begin, hold until, feather, lens
 6:[.873,-8.95,3.35,.803,.883,.043,46],
 11:[.637,11.2,4.5,.426,.577,.055,59],
 12:[.559,0,7.8,.517,.551,.019,61],
 13:[.527,18.1,2.35,.399,.511,.056,54],
 15:[.612,-12.1,3.1,.437,.59,.058,43],
 19:[.75,-10.3,3.37,.625,.728,.051,51],
 22:[.295,-17.63,5.75,.169,.263,.042,66],
 26:[.615,-11.71,3.86,.432,.583,.059,48],
 28:[.612,0,5.19,.493,.524,.022,68],
 30:[.642,-11.2,4.5,.486,.619,.052,49],
 31:[.602,0,3.8,.492,.555,.032,61],


 35:[.772,11.56,4.68,.646,.778,.042,45],
 38:[.69,28,7.82,.491,.662,.067,57],

 27:[.54,-9.62,2.81,.384,.516,.061,53],
 32:[.28,-14.8,6.92,.101,.258,.042,48],
 7:[.491,15.52,2.69,.337,.482,.058,44],
 8:[.456,-16.8,5.31,.269,.419,.076,65],
 10:[.514,-18.8,3.21,.368,.513,.071,45],
 18:[.557,-9.3,3.15,.416,.547,.052,38],
 23:[.571,10.41,2.06,.362,.559,.071,48],
 24:[.304,-11.5,2.22,.177,.273,.05,53],
 25:[.526,-12.31,3.06,.431,.53,.032,41]
}
export function compose(cam,target,f,x,side,forward){
 const id=f.seg.id
 // Use the clear shoulder as a miniature stage. Arc round the car as it
 // passes, keeping the road, hero and opponent in the same composition.
 if((id===28&&f.u>.728&&f.u<.908)||(id===29&&f.u>.79&&f.u<.983)){
  const field=id===28,v=f.u
  const w=field?windowed(v,.771,.874,.034):windowed(v,.849,.92,.037)
  if(!w)return
  const early=field?1-ease(.784,.831,v):0
  const place=frame(f.seg.start+f.seg.len*(field?.859:.905),field?14.2:11.99,field?3.54+4.1*early:3.21)
  const car=side.clone().set(f.x,f.y,f.z).addScaledVector(side,x)
  const look=side.clone().set(place.x,place.y,place.z)
  const line=look.clone().sub(car)
  const turn=clamp(Math.atan2(line.dot(side),line.dot(forward)),0,2.03)*w
  const ray=forward.clone().multiplyScalar(Math.cos(turn)).addScaledVector(side,Math.sin(turn))
  const back=car.clone().addScaledVector(ray,field?-12.65:-13.45)
  back.y+=field?4.59+2.37*early:5.71
  const aim=car.clone().addScaledVector(ray,Math.min(16,line.length()))
  aim.y+=field?2.37+2.73*early:2.93
  cam.position.lerp(back,w);target.lerp(aim,w)
  cam.fov=mix(cam.fov,field?39+6*early:39.5,w)
  return
 }
 if(id===39&&f.u>.5&&f.u<.765){
  const w=windowed(f.u,.579,.675,.067)
  if(!w)return
  const car=side.clone().set(f.x,f.y,f.z).addScaledVector(side,x)
  const family=frame(f.seg.start+f.seg.len*.674,10.1,1.6)
  const line=car.clone().set(family.x,family.y,family.z).sub(car)
  trackGroup(cam,target,car,side,forward,line,w,12.7,6.18,38)
  return
 }
 if(id===21&&f.u>.164&&f.u<.586){
  // Track the action in one continuous shot, keeping the kart in view.
  const w=windowed(f.u,.235,.533,.053)
  if(!w)return
  const car=side.clone().set(f.x,f.y,f.z).addScaledVector(side,x)
  const focus=frame(f.s+10.8,9.61,3.76)
  const look=car.clone().set(focus.x,focus.y,focus.z)
  const ray=look.clone().sub(car);ray.y=0;ray.normalize()
  const back=car.clone().addScaledVector(ray,-11.91)
  back.y+=4.16
  cam.position.lerp(back,w);target.lerp(look,w)
  cam.fov=mix(cam.fov,44.2,w)
  return
 }
 if(id===20&&f.u>.36&&f.u<.66){
  const w=windowed(f.u,.465,.55,.034)
  if(!w)return
  const car=side.clone().set(f.x,f.y,f.z).addScaledVector(side,x)
  const seat=frame(f.seg.start+.544*f.seg.len,11.9,3.42)
  const aim=car.clone().set(seat.x,seat.y,seat.z)
  const ray=aim.clone().sub(car);ray.y=0;ray.normalize()
  const back=car.clone().addScaledVector(ray,-13.2)
  back.y+=3.82
  cam.position.lerp(back,w);target.lerp(aim,w)
  cam.fov=mix(cam.fov,40.5,w)
  return
 }
 if(id===17&&f.u<.68){
  const w=windowed(f.u,.308,.617,.053),centre=f.seg.clearing
  const close=ease(.412,.522,f.u),lower=ease(.507,.592,f.u)
  const origin=side.clone().multiplyScalar(x).add({x:f.x,y:f.y,z:f.z})
  const aim=origin.clone().set(centre.x,centre.y+3.05-.89*lower,centre.z)
  aim.addScaledVector(forward,2.5*(1-close))
  const take=ease(.503,.609,f.u),px=2.48*close-4.18*take,pz=-5.47*take
  aim.x+=px*Math.cos(f.seg.angle)+pz*Math.sin(f.seg.angle)
  aim.z+=pz*Math.cos(f.seg.angle)-px*Math.sin(f.seg.angle)
  aim.y+=1.47*take
  trackGroup(cam,target,origin,side,forward,aim.sub(origin),w,11.78+1.95*close,5.13-.67*lower,36-5*close+7*take)
  return
 }
 if(id===33&&f.u<.789){
  const v=f.u,w=windowed(v,.643,.738,.044)
  if(!w)return
  const fall=ease(.683,.718,v),rise=windowed(v,.681,.689,.012)
  const origin=side.clone().multiplyScalar(x).add({x:f.x,y:f.y,z:f.z})
  const ledge=frame(f.seg.start+.724*f.seg.len,-11.7-9*fall)
  const aim=origin.clone().set(ledge.x,ledge.y+3.32+rise*1.96-9.6*fall,ledge.z)
  const ray=aim.clone().sub(origin);ray.y=0;ray.normalize()
  const back=origin.clone().addScaledVector(ray,-13.4+1.1*fall)
  // Keep the rear-view button above and to the right of the Ring.
  const right=ray.clone().set(-ray.z,0,ray.x)
  aim.addScaledVector(right,3.35-1.8*fall)
  back.addScaledVector(right,1.34)
  back.y+=6.73+10.46*ease(.68,.716,v)
  cam.position.lerp(back,w)
  target.lerp(aim,w)
  cam.fov=mix(cam.fov,50+3*fall,w)
  return
 }
 if(id===28&&(f.u<.18||f.u>=.908)){
  // A shallow shoulder view above the first rank. Frame the skyline
  // from outside the city and settle before crossing the gate.
  const plains=f.u<.18,w=plains?windowed(f.u,.04,.098,.039):windowed(f.u,.942,.959,.033)
  const origin=side.clone().set(f.x,f.y,f.z).addScaledVector(side,x)
  const back=origin.clone().addScaledVector(forward,plains?-15.6:-18.6).addScaledVector(side,plains?-4:4)
  back.y+=plains?8.72:11.2
  const aim=origin.clone().addScaledVector(forward,plains?30:58)
  aim.y+=plains?1.36:14
  cam.position.lerp(back,w);target.lerp(aim,w);cam.fov=mix(cam.fov,plains?67:70,w)
  return
 }
 if(id===22&&f.u>.193&&f.u<.439)return
 if(id===22&&f.u>.452&&f.u<.694){
  // The lower spiral is covered. Favour the bowler on the open turn,
  // looking under the crown as the throwing arm passes over the top.
  const w=windowed(f.u,.518,.562,.042)
  const actor=frame(f.seg.start+.602*f.seg.len,-15.17,11.6)
  const car=side.clone().set(f.x,f.y,f.z).addScaledVector(side,x)
  const point=side.clone().set(actor.x,actor.y,actor.z)
  const ray=point.clone().sub(car);ray.y=0;ray.normalize()
  const eye=car.clone().addScaledVector(ray,-13.75);eye.y+=5.22
  const aim=car.clone().addScaledVector(ray,13);aim.y+=5.17
  cam.position.lerp(eye,w);target.lerp(aim,w);cam.fov=mix(cam.fov,65,w)
  const follow=windowed(f.u,.605,.658,.034)
  if(follow>0){
   const spot=frame(f.seg.start+.705*f.seg.len,14.8,7.27)
   const ray=car.clone().set(spot.x,spot.y,spot.z).sub(car)
   const look=car.clone().addScaledVector(ray,.69)
   ray.y=0;ray.normalize()
   const back=car.clone().addScaledVector(ray,-13.42);back.y+=6.73
   cam.position.lerp(back,follow);target.lerp(look,follow);cam.fov=mix(cam.fov,47,follow)
  }
  return
 }
 if(id===22&&f.u<.17){
  // Establish the tower from above the first crossing, then descend
  // before the player has to commit to the tight turn.
  const w=windowed(f.u,.008,.085,.082),centre=f.seg.centre
  const origin=side.clone().set(f.x,f.y,f.z).addScaledVector(side,x)
  const view=origin.clone().addScaledVector(forward,-42).addScaledVector(side,-12*f.seg.side)
  view.y+=36;view.addScaledVector(forward,-25)
  const aim=origin.clone().set(centre.x,centre.y+55,centre.z)
  cam.position.lerp(view,w);target.lerp(aim,w)
  cam.fov=mix(cam.fov,90,w)
  return
 }
 if(id===16&&f.u<.505){
  const w=windowed(f.u,.206,.421,.076)
  target.y+=w*(3.65+9.8*ease(.286,.446,f.u))
  cam.fov+=w*12
 }
 if(id===14){
  const u=f.u,c=f.seg.centre,w=bridgeView(u)
  if(!w)return
  // Cross at balcony level, return above the arches, emerge at the lip.
  // Direction is tied to the world-space bridge, not a second set of actors.
  const origin=side.clone().multiplyScalar(x).add({x:f.x,y:f.y,z:f.z})
  const near=ease(.57,.653,u),fall=ease(.745,.802,u)
  const aim=origin.clone().set(c.x-8-11*ease(.218,.411,u)-20*ease(.627,.733,u),
     c.y+21-4*near-14*fall,c.z-10)
  // Keep the lens outside the kart when returning to the chase view.
  // Rotating the two rays also keeps the line of sight above the stone lip.
  const focus=aim.clone().sub(origin)
  const turn=Math.atan2(focus.dot(side),focus.dot(forward))
  const along=(v,back)=>{
   const off=v.clone().sub(origin)
   const sign=back?-1:1,a=sign*off.dot(forward),b=sign*off.dot(side)
   const d=back?16.54+3.16*near:Math.hypot(focus.x,focus.z)
   const angle=mix(Math.atan2(b,a),turn+(back?.176*fall:0),w)
   const r=sign*mix(Math.hypot(a,b),d,w)
   const height=back?4.79+2*windowed(u,.389,.463,.04)+4.52*fall:focus.y
   v.copy(origin).addScaledVector(forward,r*Math.cos(angle)).addScaledVector(side,r*Math.sin(angle))
   v.y+=mix(off.y,height,w)
  }
  along(cam.position,true)
  along(target,false)
  cam.fov=mix(cam.fov,47.5+6.8*ease(.26,.35,u)+12*near+4*fall,w)
  return
 }
 const key=id===31&&f.u<.27?[.26,2.8,4,.139,.222,.036,63]:id===33&&f.u>.788?[.979,39,28,.846,.89,.047,77]:id===31&&f.u>.65?[.811,-3.86,3.97,.694,.765,.038,52]:id===32&&f.u>.56?[.954,43,61,.648,.748,.081,75]:id===21&&f.u>.8?[.951,19.8,5.34,.847,.93,.029,57]:id===28&&f.u>.648&&f.u<.729?[.73,21,7.12,.667,.705,.018,61]:id===21&&f.u>.49?[.641,-11.3,3.4,.612,.625,.026,57]:
  id===22&&f.u>.53?[.705,14.8,7,.61,.689,.052,66]:
  id===22&&f.u>.316?[.419,-17.63,5.75,.353,.393,.041,66]:
  id===19&&f.u<.5?[.326,-12.66,8.21,.174,.304,.046,62]:id===25&&f.u>.6?[.745,11.7,2.1,.642,.72,.041,53]:id===13&&f.u>.556?[.636,-8.4,6.8,.558,.628,.026,70]:id===17&&f.u>.658?[.881,-15,1.73,.749,.873,.071,53]:focus[id]
 if(!key)return
 const [station,offset,h,a,b,feather,fov]=key,w=windowed(f.u,a,b,feather)
 if(!w)return
 const goal=frame(f.seg.start+station*f.seg.len,offset,h)
 const origin=side.clone().multiplyScalar(x).add({x:f.x,y:f.y,z:f.z})
 const line=origin.clone().set(goal.x,goal.y,goal.z).sub(origin)
 const bearing=clamp(Math.atan2(line.dot(side),line.dot(forward)),-1.33,1.33)
 const ray=forward.clone().multiplyScalar(Math.cos(bearing)).addScaledVector(side,Math.sin(bearing))
 const lookout=id===32&&f.u>.56||id===33&&f.u>.788
 const behind=origin.clone().addScaledVector(ray,lookout?-12.67:id===18?-7.76:id===35?-11.8:-10.15)
 behind.y+=lookout?4.12:id===18?3.43:id===35?4.3:f.seg.id===7?6.25:id===10?4.22:5.18
 const ahead=origin.clone().addScaledVector(ray,13)
 ahead.y+=lookout?10.44:mix(2.34,goal.y-f.y-.48,clamp(13/line.length()))
 cam.position.lerp(behind,w);target.lerp(ahead,w);cam.fov=mix(cam.fov,fov,w)
}

export function bridgeView(u){
 return windowed(u,.115,.219,.036)+windowed(u,.388,.476,.037)+windowed(u,.658,.797,.032)
}
