import {frame,clamp,rocks,gates,finish,raft,gap,air,layout} from './route.js';
export const pace=[28,34,41],step=1/120;
export const checkpoint=s=>gates.findLastIndex(g=>s>=g);
export function spawn(id,s=0,x=0){return {id,s,x,speed:0,side:0,steer:0,gate:checkpoint(s),rail:0,hits:0,touches:0,done:null,grace:0,contact:0}}
export function recover(c){
 // Retain station and all consumed gates. Even an airborne restart stays on its own span.
 c.x=0;c.side=c.steer=0;c.grace=.8;c.speed=Math.min(15,c.speed);
 if(Math.abs(c.s-gap)<11)c.speed=Math.max(c.speed,25);
 for(const r of rocks)if(Math.abs(c.s-r.s)<8)c.x=r.x>0?-4.7:4.7;
}
export function snapshot(c){const {root,model,...state}=c;return JSON.stringify({layout,state})}
export function restore(json){
 const q=JSON.parse(json),c=q.state;
 if(!c||![c.id,c.s,c.x,c.steer,c.side,c.speed,c.grace,c.contact,c.rail,c.touches,c.hits].every(Number.isFinite)||c.speed<0||c.speed>41||q.layout!==layout||c.gate!==checkpoint(c.s)||c.s>finish||c.s< -50||Math.abs(c.x)>6)throw Error('Invalid course snapshot');
 return c
}
export function order(cars){
 return [...cars].sort((a,b)=>(a.done??Infinity)-(b.done??Infinity)||b.gate-a.gate||b.s-a.s||a.id-b.id)
}
export function robot(c,mode){
 const side=c.id%2?1:-1,water=c.s>975&&c.s<1290;
 const target=water?side*4.65:side*(2.6+1.4*Math.sin(c.s*.013+c.id));
 const speed=pace[mode]*(1-.025*(c.id%4));
 return {steer:clamp((target-c.x)*.48-c.side*.053,-1,1),gas:c.speed<speed?1:0,brake:false}
}
export function contact(a,b){
 if(Math.abs(a.s-b.s)>5||a.grace>0||b.grace>0||a.done!==null||b.done!==null)return false;
 const water=Math.max(raft(a.s),raft(b.s)),dx=b.x-a.x;
 if(Math.abs(dx)>=2.1+water*.8||Math.abs(a.s-b.s)>=3.05+water*1.5)return false;
 const A=frame(a.s,a.x,air(a.s)),B=frame(b.s,b.x,air(b.s));
 return Math.abs(A.y-B.y)<2.4
}
function advance(c,input,mode,t){
 if(c.done!==null)return;
 const {s}=c,f=frame(s),wet=raft(s),dt=step,cap=pace[mode];
 c.grace-=dt;c.contact-=dt;
 c.steer+=(clamp(input.steer,-1,1)-c.steer)*dt*13;
 const force=input.brake?-24:input.gas?16:-5;
 const floor=Math.abs(s-gap)<=10?25:wet*17;
 // Momentum is guaranteed on the short launch apron, never on the rest of a bridge.
 const launch=clamp((s-gap+39)/29)*25;
 c.speed=clamp(c.speed+(force-f.slope*6)*dt,Math.max(floor,s<gap+10?launch:0),cap);
 const current=wet*.85*Math.sin((s-1020)*.037);
 const drift=-f.k*c.speed*c.speed*.065;
 const target=(c.steer*(wet?9.4:11.8)+drift+current)*clamp(c.speed/10);
 c.side+=(target-c.side)*dt*(12-wet*4);
 c.x+=dt*c.side;
 if(Math.abs(c.x)>6){
  if(c.contact<=0){c.speed=Math.max(floor,c.speed*.88);c.rail++}
  c.contact=.4;c.x=clamp(c.x,-6,6);c.side=-Math.sign(c.x)*1.2
 }
 const ds=c.speed*dt/(1-f.k*c.x);
 for(const r of rocks){
  const dz=s+ds-r.s,dx=c.x-r.x,clearance=r.r+1.4;
  if(Math.abs(dz)>clearance||dx*dx+dz*dz>=clearance**2)continue;
  const sign=Math.sign(dx)||1;
  c.x=r.x+sign*Math.sqrt(clearance**2-dz**2);c.side=sign*Math.max(2,sign*c.side);
  if(c.last!==r.s){c.last=r.s;c.speed=Math.max(floor,c.speed*.7);c.hits++}
 }
 c.s=Math.min(finish,c.s+ds);
 while(c.gate+1<gates.length&&c.s>=gates[c.gate+1])c.gate++;
 if(c.s>=finish){c.done=t+dt*(finish-s)/ds;c.speed=0}
}
export function tick(cars,inputs,mode,t){
 for(const c of cars)advance(c,inputs[c.id]??robot(c,mode),mode,t);
 for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){
  const a=cars[i],b=cars[j];if(!contact(a,b))continue;
  // Symmetric lateral separation without awarding either car extra station.
  const dir=Math.sign(b.x-a.x)||Math.sign(b.id-a.id);
  a.side-=dir*step*45;b.side+=dir*step*45;
  if(a.contact<=0&&b.contact<=0){a.touches++;b.touches++}
  a.contact=b.contact=.15;
 }
}
