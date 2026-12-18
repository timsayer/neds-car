import {EIGHT,atCross} from './eight.js';
import {current} from './track.js';
import {TAU,PI,group,box,ball,cyl,rod,shade,batch,clamp,ring} from './render.js';
import {frame,wrap,length,bend} from './track.js';
import {GRID} from './race.js';
const ink=0x12152e,white=0xfffbec,alloy=0x9ab2ce,both=[-1,1];

function build(scene,g,id){
 const {paint:c,trim:t,fur:k}=g;
 const root=group(scene),body=group(root),head=group(root,0,1.46,.22);
 const wheels=[];
 shade(body,0,.027,0,1.35,1.74,.74,.66);
 box(body,ink,0,.284,0,1.51,.21,2.65,.098);
 box(body,c,0,.443,0,1.422,.393,2.572,.17,.39);
 box(body,ink,0,.76,.56,1.149,.691,.349,.162,.22);
 ball(body,k,0,.898,.148,.417,.398,.366,.09,10);
 ball(body,t,0,1.004,.16,.474,.113,.377,.17,13);
 const nose=group(body,0,.647,-.893);nose.rotation.x=-.236;
 box(nose,c,0,0,0,1.034,.426,1.247,.198,.45);
 box(nose,t,0,.004,0,.222,.434,1.256,.107,.21);
 box(body,ink,0,.262,-1.39,1.93,.2,.3,.088);
 box(body,c,0,.364,-1.39,1.991,.17,.326,.075,.28);
 box(body,ink,0,.263,1.253,1.78,.186,.321,.092);
 box(body,t,0,.345,1.278,1.635,.061,.299,.026,.19);
 box(body,c,0,.566,1.13,1.39,.48,.439,.169,.34);
 box(body,c,0,.954,1.089,1.608,.144,.352,.065,.33).rotation.x=-.17;
 box(body,t,0,.988,1.1,.248,.121,.373,.046,.26).rotation.x=-.17;
 for(const s of both){
  box(body,c,s*.824,.486,0,.342,.367,.816,.163,.36);
  box(body,t,s*.824,.396,0,.37,.06,.816,.028);
  box(body,ink,s*.54,.81,1.045,.093,.412,.11,.031);
  box(body,t,s*.813,.968,1.088,.061,.253,.451,.023,.19);
  box(body,0xfff6ab,s*.692,.401,-1.548,.36,.091,.032,.013,-1);
  box(body,0xff2344,s*.475,.701,1.334,.291,.101,.065,.032,-1);
  rod(body,alloy,[s*.486,.482,1.256],[s*.486,.482,1.474],.11,.31,14);
  ball(body,ink,s*.486,.482,1.479,.086,.086,.019,0,10);
  rod(body,c,[s*.27,.94,.156],[s*.419,.829,-.313],.11);
  ball(body,white,s*.371,.917,-.438,.124,.124,.115,.04,9);
  for(let front of [false,true]){
   let w=group(root,s*.841,front?.351:.389,front?-.83:.852);
   let tire=group(w);tire.rotation.z=-PI/2;
   let r=front?.351:.389;
   cyl(tire,ink,0,0,0,r,.318,r,20,.06);
   for(let o of both)cyl(tire,0x21243c,0,o*.177,0,r*(o>0?1:.863),.061,r*(o>0?.863:1),20,.05);
   cyl(tire,alloy,0,s*.212,0,.22,.036,.219,16,.24);
   cyl(tire,c,0,s*.235,0,.159,.027,.16,12,.178);
   for(let j=0;j<3;j++)box(tire,ink,0,s*.253,0,.033,.02,.247).rotation.y=j*PI/3;
   cyl(tire,t,0,s*.265,0,.063,.034,.063,7);
   batch(w);wheels.push({w,front});
  }
 }
 // A large racing number is readable when closing in from behind.
 cyl(body,ink,0,.568,1.353,.238,.048,.238,18).rotation.x=PI/2;
 const segments=[[0,.129,0],[.081,.064,1],[.081,-.064,1],[0,-.129,0],[-.081,-.064,1],[-.081,.064,1],[0,0,0]];
 for(let n of ['12','01643','01623','1256'][id]){
  const [x,y,v]=segments[n];box(body,white,x,.566+y,1.38,v?.046:.196,v?.14:.047,.018,0,-1);
 }
 batch(body);
 // Four different helmets, each with a matching animal face and ears.
 ball(head,c,0,.04,.036,.577,.556,.565,.36,20);
 ball(head,t,0,.056,.036,.153,.553,.572,.22,18);
 ball(head,ink,0,-.023,-.169,.562,.452,.465,.14,18);
 ball(head,k,0,-.051,-.294,.475,.392,.412,.045,18);
 ball(head,white,0,-.19,-.531,.318,.158,.219,.02,12);
 ball(head,ink,0,-.106,-.726,.081,.061,.061,.25,10);
 for(let s of both){
  ball(head,ink,s*.188,.016,-.66,.069,.106,.047,.1,12);
  ball(head,white,s*.187,.067,-.695,.019,.026,.015,-1,7);
  cyl(head,ink,s*.549,.016,-.018,.153,.101,.153,14).rotation.z=PI/2;
  cyl(head,t,s*.608,.016,-.018,.101,.041,.101,14).rotation.z=PI/2;
  let ear=group(head,s*.345,.418,.012);ear.rotation.z=-s*(id===2?.21:.43);
  if(id===1||id===3){
   cyl(ear,k,0,.081,0,.228,.421,.037,8);cyl(ear,t,0,.245,0,.077,.153,.009,8);
  }else{
   let h=id===2?.364:.186;
   ball(ear,k,0,h*.31,0,.167,h,.127,.061,12);
   ball(ear,t,0,h*.31,-.07,.121,h*.73,.073,.11,10)
  }
  for(let i=0;i<2;i++){
   let q=group(head,s*(.245+i*.081),.04,.546-i*.051);q.rotation.y=s*.5;
   box(q,t,0,0,0,.044,.222-i*.064,.034,.013,.21).rotation.z=-.27;
  }
 }
 batch(head);
 root.visible=false;
 return (car,viewer,dt,clock,cockpit)=>{
  if(!car){root.visible=false;return}
  let gap=wrap(car.s-viewer.s+length/2)-length/2;
  // Keep a trailing car out of the chase camera's line of sight.
  const reverse=viewer.finish!=null;
  root.visible=reverse?Math.abs(gap)<95:
   (car.finish==null||viewer.lap===3)&&gap<103&&gap>(cockpit?-1.72:-5.1)&&
   !(gap<-1.93&&Math.abs(car.x-viewer.x)<1.89);
  if(!root.visible)return;
  let a=frame(car.s),turn=clamp(car.yaw*1.7+bend(car.s)*5,-1,1);
  root.position.copy(a.at(car.x,.011));root.rotation.y=a.yaw-car.yaw;
  root.rotation.z=car.shock>0?.067*car.jolt*(car.shock/.35)*Math.sin(car.shock*23):0;
  head.rotation.y=-turn*.39;head.rotation.z=.14*turn;
  head.position.y=1.46+.019*Math.sin(clock*9+id)+.045*(car.grit?Math.sin(clock*56):0);
  for(let {w,front} of wheels){w.rotation.order='YXZ';w.rotation.y=front?-turn*.36:0;w.rotation.x-=dt*car.speed/.37}
 };
}
import {makeKart} from './kart.js';
import {oncoming} from './roadplay.js';
import {separation,pose,peak} from './track.js';
export function paddock(scene){
 const fleet=group(scene);
 let models=[],game;
 return (run,viewer,dt,clock,cockpit,rear,high)=>{
  if(run!==game){
   fleet.clear();game=run;
   models=run?run.field.slice(1).map((car,i)=>car.sleigh?null:makeKart(fleet,car.design||[[1,2,6,3][i],i%3,[2,5,1,3][i],i,i%3,i,i%3,i%3,i%3,i,i,1+i],true)):[]
  }
  models.forEach((m,i)=>{
   if(!m)return;
   const car=run.field[i+1],gap=separation(viewer.s,car.s);
   const across=current===EIGHT?atCross(viewer,car,145):peak?.cross.some((x,k)=>Math.abs(viewer.s-x)<115&&Math.abs(car.s-peak.cross[1-k])<115);
   m.root.visible=!car.dnf&&(oncoming(viewer,car,185)||across||viewer.finish!=null&&Math.abs(gap)<105||viewer.finish==null&&(
    rear?gap<1&&gap>-100:gap<100&&gap>(cockpit?-1.72:high?-15:-5.1)&&
      (high||gap>=-1.93||Math.abs(car.x-viewer.x)>=1.89)));
   if(!m.root.visible)return;
   const ground=frame(car.s);
   pose(m.root,ground,car.x,.013,car.yaw+(car.spin?TAU*car.spin/1.12*car.spinDir:0),car.shock*.13*car.jolt);
   m.ride(car,ground);
   m.animate(dt,car.speed,clamp(car.yaw*1.7+bend(car.s)*5,-1,1),clock,false,false)
  })
 }
}
export function garage(scene){
 const models=GRID.slice(0,4).map((g,id)=>build(scene,g,id));
 return function update(run,viewer,dt,clock,first){
  while(models.length<(run?.field.length||0)-1)models.push(build(scene,GRID[models.length],models.length));
  models.forEach((pose,i)=>{const car=run?.field.find(q=>q.bot?.id===i);pose(car?.dnf?null:car,viewer,dt,clock,first)});
 };
}
