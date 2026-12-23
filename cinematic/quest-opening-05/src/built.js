import * as T from 'three'
import {V,box,ball,cone,rod,group,ring,bake,model,mat,solid,glow,halo,anchor,merge,inst} from './kit.js'
import {signArt} from './sign.js'
import {sides} from './cast.js'
import {at,frame,PI,TAU,mix,ease,windowed,clamp} from './route.js'
const {sin,cos}=Math
export const stone=0x827c79,base=0x483c3a,marble=0xe8d9bf,pale=0xe4d6b1,gold=0xf1bf62,ebony=0x282835,bark=0x6b4228,linen=0xffe8c1
export function build(ctx){
 const {g,site,anim,root,stat,rand,maps}=ctx
 const set=(u,x=0,h=0)=>site(u,x,h,stat)
 const center=(y=0,parent=stat)=>{
  const c=g.centre,r=group(parent,c.x,c.y+y,c.z)
  r.rotation.y=g.angle
  return r
 }
 const lamp=(p,x,y,z,r=.32,c=0xffb545)=>{
  ball(p,glow(c,3.6),x,y,z,r,r*1.41,r,8);cone(p,base,x,y+r*1.48,z,r*1.09,.084,r*.42)
  halo(p,c,x,y,z,r*12,.57)
 }
 const writing=(p,text,y,w,pony=false)=>{
  const h=w*(pony?.21:.23)
  box(p,bark,0,y,0,w+.32,h+.23,.38)
  return model(p,new T.PlaneGeometry(w,h),signArt(text,pony),0,y,.24,false)
 }
 function arch(u,c=stone,h=11,ornate=true,width=9.1,depth=3.6){
  const p=set(u)
  for(let k of sides){
   box(p,c,k*(width+1.3),h*.5-3,0,2.72,h+6,depth)
   for(let v of [.6,h-3.3,h-2.6,h+.56])box(p,ornate?gold:base,k*(width+1.26),v,0,3.17,.46,depth+.37)
   if(ornate)lamp(p,k*width,h*.46,depth*.57,.42)
   rod(p,c,[k*width,h-3.5,0],[k*(width-4.5),h+.2,0],.66,6)
  }
  box(p,c,0,h+.88,0,2*width+5.3,2.25,depth)
  if(ornate){
   box(p,gold,0,h+2.15,0,2*width+6.3,.42,depth+.41)
   ring(p,gold,0,h+.81,depth*.51,1.53,.14)
   for(let i=-2;i<=2;i++)cone(p,c,i*3.92,h+3.31,0,.97,.07,2.63,6)
  }
  return p
 }
 function gate(u,c=base,h=12,magic=false){
  arch(u,c,h,!magic,9.3,4)
  for(let k of sides){
   const p=site(u),leaf=group(p,k*4.65,h*.5,0)
   box(leaf,c,0,0,0,9.34,h,.77)
   const line=magic?glow(0x70f7ff,2.3):gold
   for(let i=-4;i<=4;i++)box(leaf,magic?ebony:bark,i,0,.43,.14,h,.18)
   for(let i of [-1,0,1])box(leaf,line,0,i*(h*.5-.52),.55,9.31,.22,.24)
   if(magic){
    for(let j=0;j<2;j++)ring(leaf,line,0,0,.62,3.1-j*.32,.092)
    for(let j=-2;j<3;j++)rod(leaf,line,[0,-2,.67],[j*1.14,2-Math.abs(j)*.62,.67],.085)
    halo(p,0x57cfff,4.3*k,6,1,13)
   }else for(let i of [-1,1])rod(leaf,0xd4aa60,[4.13*i,-h*.4,.62],[-4.13*i,h*.4,.62],.17)
   bake(leaf);anim.push(v=>{const f=ease(u-74/g.len,u-29/g.len,v);p.children[0].position.x=k*(4.65+9.84*f)})
  }
 }
 function passage(a,b,c=ebony,h=12,timber=false,light=0xffa149){
  const n=Math.ceil((b-a)*g.len/5.7)
  for(let j=0;j<=n;j++){
   const u=mix(a,b,j/n),p=set(u),step=(b-a)*g.len/n
   for(const k of sides){
    box(p,c,k*11,h*.45-2,0,3.33,h+6,step+3.52)
    rod(p,timber?bark:c,[k*9.6,h-4,0],[k*5.2,h,0],.64,7)
    box(p,timber?bark:base,k*9.54,h*.5,0,.96,h,1)
    if(j%3===1)lamp(p,8.9*k,h*.48,0,.51,light)
    if(timber&&j%2===0){
     const w=group(p,k*9.2,2.66,0)
     for(let r=0;r<5;r++){
      box(w,bark,0,-2+r*.92,0,1,.135,4.73)
      for(let i=-3;i<=3;i++)box(w,[0x9b3022,0xdbbd70,0x39523e,0x773523][(r+i+3)%4],0,-1.52+r*.92,.57*i,.75,.7,.48)
     }
    }
   }
   box(p,c,0,h+.37,0,24,2.3,step+4.38)
   box(p,timber?bark:base,0,h-.85,0,20,.37,.87)
  }
 }
 function tower(p,x,z,H=16,r=4,c=stone,roof=ebony,spire=true){
  const s=group(p,x,0,z)
  cone(s,c,0,H*.5-5,0,r*1.14,r,H+10,12)
  for(let q of [.07,.58,.95,1])cone(s,q===.95?base:c,0,H*q,0,r*1.09,r*1.14,.57,12)
  for(let i=0;i<10;i++){
   let a=TAU*i/10
   const w=group(s,r*sin(a),H*.79,r*cos(a));w.rotation.y=a
   box(w,base,0,0,0,.88,2.8,.29);box(w,glow(0xffba68,1.4),0,-.07,.19,.47,2.1,.15)
   if(!spire)box(w,c,0,H*.21+.76,0,1.36,1.54,.92)
  }
  if(spire){
   cone(s,roof,0,H+r*.99,0,r*1.29,.11,r*2.13,12)
   cone(s,gold,0,H+r*2.18,0,.37,0,1.85)
  }return s
 }
 const column=(p,x,z,H,c=marble)=>{
  box(p,c,x,H*.5-6,z,2.5,H+12,2.5)
  for(let a of [0,.06,.88,.95])box(p,a===.06?gold:c,x,H*a,z,3.53,.9,3.53)
  for(let k of sides)rod(p,c,[x,H*.74,z],[x+k*4.83,H,z],.93,6)
 }
 const homes=(u,x,scale=1.65,angle=-Math.sign(x)*1.29)=>{
  const r=set(u,x,-.38),h=modelsClone('hill-home',r,scale)
  h.rotation.y=angle
  const door=[0x376740,0x88482a,0x3b5e66,0x99372b][Math.floor(u*47)%4]
  h.traverse(o=>{if(o.material?.name?.startsWith('Green paint')){o.material=o.material.clone();o.material.color.setHex(door)}})
  const d=group(r,0,-1,0);d.rotation.y=angle
  ball(d,solid(0xb7b471,{map:maps.grass}),0,-.61,-4.85*scale,scale*7.23,scale*3.33,scale*4.55,18)
  for(let k of sides){
   let l=group(d,k*scale*4,0,4.1*scale)
   for(let j=-2;j<3;j++)cone(l,bark,j*1.64,.8,0,.18,.11,2.5)
   box(l,bark,0,1.41,0,7.6,.26,.22)
  }
  return h
 }
 function modelsClone(name,p,scale=1){
  const source=ctx.models[name],q=source.clone(true)
  p.add(q);q.scale.setScalar(scale)
  return q
 }
 function house(u,x,w=13,h=9,colour=0xdcc295,roof=0x7e3829,name=''){
  const p=set(u,x);p.rotation.y-=Math.sign(x)*1.35
  box(p,colour,0,h*.5-2,0,w,h+4,9)
  for(let k of sides){
   box(p,roof,k*w*.25,h+w*.137,0,w*.691,.74,11).rotation.z=-k*.52
   rod(p,base,[k*(w*.5+.45),h,4.77],[0,h+w*.274,4.77],.31)
  }
  for(let i=0;i<9;i++)box(p,colour,0,h+w*.035*i,0,w*(1-i/9),.75,8.7)
  box(p,base,w*.31,h+1,-1,1.34,6,1.46);box(p,base,w*.31,h+4.2,-1,1.71,.6,1.86)
  for(let j=-2;j<=2;j++)box(p,base,j*w*.24,h*.5,4.58,.31,h,.36)
  for(let i=0;i<=2;i++)box(p,base,0,i*h*.5,4.62,w+.44,.37,.36)
  for(let j=-2;j<=2;j++)for(let a=0;a<2;a++){
   if(j===0&&!a)continue
   const z=group(p,j*w*.183,h*(a?.749:.248),4.96)
   box(z,base,0,0,0,1.68,2.67,.21)
   box(z,glow(0xffb358,1.78),0,0,.18,1.37,2.24,.11)
   box(z,bark,0,0,.31,.119,2.22,.08);box(z,bark,0,0,.31,1.39,.123,.08)
  }
  box(p,bark,0,1.88,4.95,2.33,3.85,.21)
  if(name){const sign=group(p,0,0,5.51);writing(sign,name,h*.52,Math.min(w*.79,11))}
  return p
 }
 const rubble=(u,k,n=7,h=1)=>{
  const p=set(u,k*14)
  for(let i=0;i<n;i++)ball(p,i%2?0x817a70:0x635f60,k*rand(0,4),rand(-2,h),rand(-7,7),rand(1,4),rand(1.3,4),rand(1,4),6).rotation.z=rand(-1,1)
 }
 Object.assign(ctx,{set,center,arch,gate,passage,tower,column,homes,house,lamp,writing,modelsClone,rubble})
}
