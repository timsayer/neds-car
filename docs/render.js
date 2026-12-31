// Shared 3D geometry for the WebGL and software paths.
import {SUMMIT,MOON,RING,NED,POLLY,JESSE,GREAT_OCEAN,SILVERSTONE,GOODWOOD} from './courses.js';
import * as T from './three.js';
import {RoundedBoxGeometry} from './round.js';
export {T};
export const V=(...p)=>new T.Vector3(...p), PI=Math.PI, TAU=PI*2, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export function group(parent,x=0,y=0,z=0){
  const q=new T.Object3D();q.position.set(x,y,z);if(parent)parent.add(q);return q;
}
export function mesh(p,geo,color,x=0,y=0,z=0,gloss=.02){
  const q=group(p,x,y,z);q.geo=geo;q.color=color;q.gloss=gloss;return q;
}
const cache=new Map();
function shape(k,fn){if(!cache.has(k))cache.set(k,fn());return cache.get(k)}
export function ball(p,c,x,y,z,w,h,d,g=.05,n=16){
 const q=mesh(p,shape('s'+n,()=>new T.SphereGeometry(1,n,Math.max(5,n*.625|0))),c,x,y,z,g);
 q.scale.set(w,h,d);return q;
}
export function box(p,c,x,y,z,w,h,d,r=0,g=.05){
 if(r)return mesh(p,shape([w,h,d,r].join(),()=>new RoundedBoxGeometry(w,h,d,r>.05?2:1,r)),c,x,y,z,g);
 const q=mesh(p,shape('b',()=>new T.BoxGeometry()),c,x,y,z,g);q.scale.set(w,h,d);return q;
}
export function cyl(p,c,x,y,z,r,h,rt=r,n=16,g=.03){
 let q=mesh(p,shape('c'+[rt/r,n],()=>new T.CylinderGeometry(rt/r,1,1,n)),c,x,y,z,g);
 q.scale.set(r,h,r);return q;
}
export function ring(p,c,x,y,z,r,t,g=.08,n=32){
 return mesh(p,shape('t'+[r,t,n],()=>new T.TorusGeometry(r,t,7,n)),c,x,y,z,g);
}
export function rod(p,c,a,b,r,g=.04,n=10){
 const d=V(...b).sub(V(...a)), mid=V(...a).addScaledVector(d,.5);
 const q=cyl(p,c,mid.x,mid.y,mid.z,r,d.length(),r,n,g);
 q.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return q;
}
export function faces(p,c,v,idx,g=-1){
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v.flat(),3));
 geo.setIndex(idx);geo.computeVertexNormals();return mesh(p,geo,c,0,0,0,g);
}
export function quad(p,c,...v){return faces(p,c,v,[0,1,2,0,2,3])}
export function shade(p,x,y,z,w,d,opacity=.45,soft=.55){
 const v=[[0,0,0]],a=[opacity],idx=[];
 for(let j=0;j<2;j++)for(let i=0;i<24;i++){
  let r=j?1:soft, t=i*TAU/24;
  v.push([r*Math.cos(t),0,r*Math.sin(t)]);a.push(j?0:opacity);
  let k=i+1,l=(i+1)%24+1;
  if(j)idx.push(k,k+24,l,l,k+24,l+24);else idx.push(0,k,l);
 }
 let q=faces(p,0x101331,v,idx);q.alpha=a;q.position.set(x,y,z);q.scale.set(w,1,d);return q;
}
// Collapse rigid parts into indexed batches, storing the local normal and paint at each vertex.
export function batch(p){
 p.updateWorldMatrix(true,true);const inv=p.matrixWorld.clone().invert(),buf=[],tri=[],sh=[],bounds=new T.Box3(),point=V(),normal=V();
 p.traverse(q=>{
  if(!q.geo)return;
  const m=inv.clone().multiply(q.matrixWorld),nm=new T.Matrix3().getNormalMatrix(m);
  let b=buf.length/11,geo=q.geo,ix=geo.index?.array,{position:pos,normal:n}=geo.attributes,c=q.color;
  for(let i=0;i<pos.count;i++){
   point.fromBufferAttribute(pos,i).applyMatrix4(m);bounds.expandByPoint(point);
   normal.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();
   const col=Array.isArray(c)?c[i]:c;
   buf.push(point.x,point.y,point.z,normal.x,normal.y,normal.z,col>>16,(col>>8)&255,col&255,q.gloss,q.alpha?q.alpha[i]:1)
  }
  let arr=q.alpha?sh:tri;for(let i=0;i<(ix?ix.length:pos.count);i++)arr.push(b+(ix?ix[i]:i));
 });
 p.clear();p.data={v:new Float32Array(buf),idx:new Uint32Array(tri),sh:new Uint32Array(sh),sphere:bounds.getBoundingSphere(new T.Sphere())};return p;
}
export function renderer(canvas,forceSoftware=false){
 let gl=!forceSoftware&&canvas.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'high-performance'});
 const skies=[
 [[12,108,212],[53,179,255],[180,239,255],[242,250,228]],
 [[40,91,167],[216,141,117],[255,210,150],[255,232,174]],
 [[4,116,199],[30,211,254],[180,249,251],[210,250,255]],
 [[86,64,160],[217,138,201],[255,204,193],[254,231,189]],
 [[19,32,95],[40,111,177],[141,224,243],[214,248,255]],
 null,null,[[29,98,171],[80,170,219],[255,202,153],[230,165,146]],
 [[3,3,22],[9,11,46],[45,40,88],[31,28,59]],
 [[22,77,167],[80,166,235],[180,219,237],[255,231,165]],
 [[26,74,147],[88,158,209],[209,228,236],[237,247,242]],
 [[37,92,167],[107,180,224],[246,228,203],[254,235,190]]
 ];
 let sky=[[0,153,245],[66,199,255],[180,239,255],[242,250,228]];
 let gpu,ctx,pixels,depth,img,W,H;
 const grain=new Uint8Array(256*256*4);
  let seed=791;
  const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  for(let i=0;i<grain.length;i++)grain[i]=rnd()*256;
  function sample(x,y,step){
   let i=Math.floor(x/step)*step,j=Math.floor(y/step)*step;
   let a=x/step-Math.floor(x/step),b=y/step-Math.floor(y/step);
   a=a*a*(3-2*a);b=b*b*(3-2*b);
   let get=(x,y)=>grain[4*((y&255)*256+(x&255))];
   return ((1-a)*get(i,j)+a*get(i+step,j))*(1-b)+b*((1-a)*get(i,j+step)+a*get(i+step,j+step))
  }
  for(let j=0;j<256;j++)for(let i=0;i<256;i++){
   let k=(j*256+i)*4;
   grain[k+1]=.44*sample(i,j,16)+.28*sample(i,j,8)+.18*sample(i,j,4)+.1*sample(i,j,2);
   grain[k+2]=.64*sample(i,j*4,8)+.36*sample(i,j*4,4);
  }

 if(gl){
  const pr=gl.createProgram();
  function shader(kind,src){let s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s);
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(pr,s)}
  shader(gl.VERTEX_SHADER,`#version 300 es
  layout(location=0) in vec3 xyz;
  layout(location=1) in vec3 norm;
  layout(location=2) in vec3 paint;
  layout(location=3) in vec2 surface;
  uniform mat4 model;
  uniform mat4 viewProj;
  uniform vec3 eye;
  uniform vec4 night;
  uniform float theatre;
  uniform float time;
  uniform vec4 atlantic;
  uniform vec2 sunCast;
  uniform vec4 beam;
  uniform vec3 hazeColour;
  uniform float mountain;
  uniform mat4 skyRays;
  uniform float altitude0;
  uniform bool city;
  uniform bool london;
  uniform vec4 coastBox;
  out vec3 wp;
  out float road;
  out float lane;
  out vec4 col;
  void main(){
    wp=vec3(0.);road=0.;lane=0.;
    if(surface.x < -1.5 && surface.x > -2.25){
      gl_Position=vec4(xyz.xy,0.99999,1.0);col=vec4(paint/255.,1.);
      wp=(skyRays*vec4(xyz.xy,1.,1.)).xyz;road=-1.;
      return;
    }
    vec3 p=(model*vec4(xyz,1.)).xyz;
    if(mountain<-.5){
      // Orthographic projection along the rays from the ocean. The sun
      // is at (-1,1,-.44), so p.xz + p.y * (1,.44) is invariant.
      if(mountain< -1.5)
        gl_Position=vec4((p.xz+p.y*sunCast-coastBox.xy)/coastBox.zw,(altitude0-p.y)/224.,1.);
      else gl_Position=vec4(((p.xz+p.y*vec2(1.,.44))-coastBox.xy)/coastBox.zw,(64.-p.y)/112.,1.);
      col=vec4(1.);
      return;
    }
    if(atlantic.x>0.&&surface.x>3.7&&surface.x<3.9){
      float gust=sin(.71*p.z+.82*p.x+time*3.1)+.52*sin(1.38*p.z-time*2.45);
      p.x+=.057*gust;p.z+=.038*gust;
    }
    gl_Position=viewProj*vec4(p-eye,1.);
    float depth=gl_Position.w;
    vec3 rgb=paint;
    float spec=(atlantic.x>0.&&surface.x>3.7&&surface.x<3.9)?0.:surface.x;
    // District meshes have vertical walls. Store the window coordinates
    // in the spare normal.y and opacity slots, without a second buffer.
    if(city&&spec>=10.&&spec<=12.){
      vec3 wall=vec3(norm.x,0.,norm.z);
      float light=.765+.31*max(0.,dot(wall,normalize(vec3(-.64,1.,-1.16))));
      wp=p;road=spec;lane=norm.y;col=vec4(paint*light/255.,surface.y);return;
    }
    wp=p;
    if(spec< -2.25)road=6.;
    else if(spec< -1.37)road=2.;
    else if(spec< -1.12){road=1.;lane=norm.x;}
    if(mountain>5.5){
      if(spec>=0.){
        vec3 n=normalize(mat3(model)*norm);
        vec3 light=normalize(vec3(-1.,1.,-.44));
        float direct=max(0.,dot(n,light));
        float ambient=.714+.16*n.y;
        vec3 e=normalize(eye-p);
        float rim=1.-abs(clamp(dot(e,n),-1.,1.));
        float glint=spec*pow(max(0.,dot(reflect(-light,n),e)),24.);
        rgb=paint*(ambient*vec3(.92,1.,1.1)+direct*vec3(.51,.44,.31))+
            vec3(201.,228.,255.)*(glint+rim*rim*(.069+spec*.48));
        if(spec<.001&&paint.g>paint.b&&paint.g>paint.r*1.06)road=7.;
      }else if(spec< -2.25)road=6.;
      else if(spec< -1.44)road=3.;
      else if(spec< -1.37)road=2.;
      else if(spec< -1.28)road=4.;
      else if(spec< -1.26){road=4.;lane=1.;}
      else if(spec< -1.12){road=1.;lane=norm.x;}
      else if(spec< -1.06)road=8.;
      else if(spec>-.97&&spec<-.92)road=5.;
      col=vec4(rgb/255.,surface.y);
      return;
    }
    if(spec>=0.){
      vec3 n=normalize(mat3(model)*norm);
      vec3 sunDir=atlantic.x>0.?normalize(vec3(.39,atlantic.z,-.92)):mountain>4.5?normalize(vec3(-.64,1.,-1.16)):vec3(.46,.81,-.36);
      float sun=max(0.,dot(n,sunDir));
      float l=.75+.16*n.y+.32*sun;
      float shine=0.,rim=0.;
      if(spec>.001&&depth<32.){
        vec3 e=normalize(eye-p);
        float facing=abs(dot(e,n));
        float refl=2.*sun*facing-dot(e,sunDir);
        float edge=max(0.,1.-facing);
        rim=edge*edge*(.4+max(0.,n.y))*(25.+spec*85.);
        shine=255.*spec*pow(clamp(refl,0.,1.),22.)+rim;
      }
      rgb=rgb*vec3(l,l+.015,.91+.11*n.y+.12*sun)+shine+vec3(0.,rim*.13,rim*.32+4.);
    }
    if(spec>=0. && theatre>0.)rgb*=mix(vec3(1.),vec3(.39,.46,.62),theatre);
    float fog=clamp((depth-20.)/210.,0.,1.);
    fog*=1.28-.38*fog;
    if(mountain>.5)fog=min(.92,1.-exp(-max(0.,depth-24.)*.0045));
    if(mountain>1.5&&mountain<2.5){
      fog=1.-exp(-max(0.,depth-30.)*.0031);
      if(spec>=0.)rgb=rgb*vec3(.92,.97,1.1)+vec3(2.,3.,6.);
      if(spec>-.97&&spec<-.92)road=3.;
      if(spec>-.92&&spec<-.86)road=4.;
    }
    if(mountain>2.5){
      fog=min(1.,pow(max(0.,depth-36.)/425.,1.45));
      if(spec>-.97&&spec<-.92)road=5.;
      if(spec>-.86&&spec<-.82)road=7.;
      if(spec>-.90&&spec<-.86&&mountain>4.5)road=8.;
    }
    if(mountain>4.5){
      // Large river and ground triangles require per-fragment haze.
      fog=0.;
      if(city&&road<.5){
        if(paint.r<=68.&&paint.g==96.&&paint.b==128.)lane=3.;
        else if(paint.r>140.&&paint.r>paint.b*1.07&&paint.g>paint.r*.69&&
           spec>.01&&spec<.052&&abs((mat3(model)*norm).y)<.1)lane=2.;
      }
    }
    if(atlantic.x>.0){
      if(road==2.)lane=norm.x;
      if(spec< -1.32&&spec> -1.36)road=16.;
      if(spec< -1.06&&spec> -1.07)road=17.;
      if(spec< -1.03&&spec> -1.06)road=13.;
      if(spec< -1.08&&spec> -1.10)road=14.;
      if(spec< -1.10&&spec> -1.12)road=15.;
      if(road==0.&&spec>=0.&&abs(paint.r-paint.b)<52.&&abs(paint.r-paint.g)<42.&&paint.r<193.)lane=1.;
    }
    if(night.x>.5){
      wp=p;
      if(spec< -1.15)road=1.;
      if(spec>=0.){
        vec3 n=mat3(model)*norm;
        float edge=pow(1.-abs(clamp(dot(n,normalize(eye-p)),-1.,1.)),3.);
        rgb*=vec3(.77,.76,.96);
        rgb+=vec3(52.,115.,180.)*edge*max(0.,n.y+.25)*min(1.,spec*6.);
        rgb+=vec3(12.,17.,23.)*max(0.,n.y);
      }
      float mist=1.-exp(-max(0.,depth-6.)*.023);
      vec3 haze=mix(vec3(62.,83.,128.),vec3(40.,27.,80.),smoothstep(0.,14.,p.y));
      rgb=mix(rgb,haze,mist);
      rgb+=vec3(68.,109.,157.)*night.y*(.34+mist);
    }else rgb=mix(rgb,hazeColour,fog);
    col=vec4(clamp(rgb/255.,0.,1.),surface.y);
  }`);
  shader(gl.FRAGMENT_SHADER,`#version 300 es
  precision highp float;
  in vec4 col;
  out vec4 outColor;
  in vec3 wp;
  in float road;
  in float lane;
  uniform vec3 eye;
  uniform vec4 night;
  uniform vec4 beam;
  uniform sampler2D grit;
  uniform float mountain;
  float cells(vec3 p){
    p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
  }
  vec3 starscape(vec3 ray,float t){
    // The dust lane and stars are anchored to the same unit sphere.
    vec2 uv=ray.xy*.32+ray.z*vec2(.27,.49);
    vec3 space=vec3(.008,.012,.062)+vec3(.135,.083,.257)*exp(-abs(ray.y)*7.);
    float dust=texture(grit,uv).g*.62+texture(grit,uv*3.4).g*.29+texture(grit,uv*9.).g*.09;
    float lane=ray.y+ray.x*.32-.199+.24*(dust-.5);
    float core=exp(-abs(lane)*6.);
    vec3 nebula=mix(vec3(.47,.08,.52),vec3(.04,.32,.64),smoothstep(-.16,.16,lane));
    space+=core*(nebula*smoothstep(.19,.76,dust)+vec3(.27,.24,.4)*smoothstep(.55,.84,dust));
    for(int k=0;k<2;k++){
     vec3 grid=ray*(k==0?83.:205.);
     float n=cells(floor(grid));
     float d=length(fract(grid)-.5);
     float star=smoothstep(.91,1.,n)*(1.-smoothstep(.025,.25,d));
     star+=smoothstep(.99,1.,n)*.32*(1.-smoothstep(.09,.49,d));
     space+=mix(vec3(.71,.9,1.),vec3(1.,.79,.62),step(.993,n))*star*(1.36+.22*sin(t*2.+n*408.));
    }
    // Meteor shower. Each streak crosses the sky once, then fades out.
    for(int i=0;i<2;i++){
      float k=float(i),a=fract(t*.125+.41*k);
      vec2 head=vec2(cos(6.283*a),sin(6.283*a));
      float tail=dot(ray.xz,vec2(head.y,-head.x));
      if(tail>-.016&&tail<.24&&dot(ray.xz,head)>0.){
       float width=abs(ray.y-.41+.31*a-.22*tail);
       float light=(1.-smoothstep(.001,.006,width+max(0.,-tail)))*(1.-smoothstep(.0,.24,tail));
       float coreGlow=exp(-length(vec2(width,tail))*158.);
       float fade=smoothstep(.0,.04,a)*(1.-smoothstep(.945,1.,a));
       space+=fade*(mix(vec3(.31,.78,1.),vec3(1.,.62,.34),k)*light+.81*coreGlow);
      }
    }
    // A blue world, cloud swirls and a backlit atmosphere on the first straight.
    vec3 centre=normalize(vec3(-.64,.269,-1.));
    vec3 u=normalize(cross(centre,vec3(0.,1.,0.))),v=cross(u,centre);
    vec2 disc=vec2(dot(ray,u),dot(ray,v))/.159;
    float r=length(disc);
    if(dot(ray,centre)>0.){
     space+=vec3(.04,.34,.84)*exp(-abs(r-1.)*18.);
     if(r<1.){
      float z=sqrt(1.-r*r);
      vec3 norm=vec3(disc,z);
      vec2 tex=vec2(atan(disc.x,z),asin(disc.y))*.188+vec2(.284+t*.0016,.45);
      float terrain=texture(grit,tex).g*.65+texture(grit,tex*3.).g*.25+texture(grit,tex*9.).g*.1;
      vec3 sea=mix(vec3(.019,.14,.53),vec3(.03,.65,.85),smoothstep(.32,.52,terrain));
      vec3 land=mix(vec3(.056,.32,.21),vec3(.68,.72,.44),smoothstep(.54,.77,terrain));
      vec3 surface=mix(sea,land,smoothstep(.52,.548,terrain));
      vec2 flow=tex+vec2(.2+t*.00072,.039*sin(tex.x*33.));
      vec2 p=flow-vec2(.73,.39);
      flow+=vec2(-p.y,p.x)*2.*exp(-length(p)*22.);
      float clouds=texture(grit,flow*1.3).g*.56+texture(grit,flow*2.8).g*.28+texture(grit,flow*1.77).b*.16;
      surface=mix(surface,vec3(.95,1.,1.),smoothstep(.458,.676,clouds));
      float sun=smoothstep(-.22,.73,dot(norm,normalize(vec3(.8,.47,.33))));
      vec3 edge=vec3(.32,.7,1.)*pow(1.-z,2.)*(.42+sun);
      space=surface*(.14+.93*sun)+edge+vec3(.074,.19,.6)*(1.-z);
     }
    }
    // On the return run a ringed planet marks the direction of travel.
    centre=normalize(vec3(-.585,.269,1.));u=normalize(cross(centre,vec3(0.,1.,0.)));v=cross(u,centre);
    disc=vec2(dot(ray,u),dot(ray,v))/.134;
    disc=mat2(.93,-.367,.367,.93)*disc;
    r=length(disc);float ring=length(disc*vec2(1.,4.2));
    if(dot(ray,centre)>0.){
     if(r<1.){
      float z=sqrt(1.-r*r),a=disc.y+.074*z;
      a+=.015*texture(grit,disc*.24+vec2(.004*t,0.)).b;
      float bands=.48+.24*sin(a*29.)+.13*sin(a*61.)+.15*cos(a*18.);
      float shade=.55*smoothstep(.15,.235,disc.y)*(1.-smoothstep(.34,.42,disc.y));
      space=mix(vec3(.88,.22,.23),vec3(1.,.81,.54),bands)*(.27+.9*max(0.,z*.72-disc.x*.66))*(1.-shade);
      space+=vec3(.62,.28,.3)*pow(1.-z,2.);
     }
     if((r>1.||disc.y<0.)&&ring>1.27&&ring<2.4&&abs(ring-1.95)>.045)
      space=mix(space,vec3(1.,.78,.54),.58+.2*cos(26.*ring)+.16*sin(68.*ring));
    }
    return space;
  }
  uniform float time;
  uniform vec2 realm;
  uniform highp sampler2DShadow coastDepth;
  uniform bool hasCoastDepth;
  uniform vec4 coastBox;
  // A fixed sun vector keeps the sky, sunlight on the river and the
  // shade under the bridges in the same world as the turning camera.
  uniform bool city;
  uniform bool london;
  uniform vec3 skyTop;
  uniform vec3 skyMiddle;
  uniform vec3 hazeColour;
  uniform vec4 climate; // cloud threshold, warmth, sunlight azimuth x/z
  uniform float altitude0;
  const vec3 sunlight=vec3(1.,.88,.65);
  vec3 sunDirection(){
    return normalize(vec3(climate.z,.235-.12*climate.y,climate.w));
  }
  vec3 weatherSky(vec3 dir){
    float nightfall=realm.y;
    float dusk=climate.y;
    float h=max(0.,dir.y);
    vec2 wind=time*vec2(.00134,-.00039);
    // Distant high ice streaks remain thin. Lower cumulus moves on
    // a second plane, so the layers cross one another during a lap.
    vec2 p=dir.xz/(h+.103);
    vec2 uv=.034*p+wind;
    vec3 cloud=texture(grit,uv).rgb;
    vec3 fine=texture(grit,.121*p+wind*2.43).rgb;
    vec3 high=texture(grit,dir.xz/(h+.08)*vec2(.052,.033)+.25*wind).rgb;
    float cover=smoothstep(.008,.118,h);
    float field=cloud.g+.38*(fine.g-.5)+.075*(fine.r-.5);
    float edge=climate.x;
    float alpha=smoothstep(edge-.028,edge+.085,field)*cover;
    float cirrus=smoothstep(.48,.79,high.b+.43*(high.g-.5))*.29*cover;
    // An extra sample on the side towards the sun approximates the
    // self-shaded cloud base, leaving the sunward rim bright.
    float lit=texture(grit,uv+normalize(climate.zw)*.013).g;
    float depth=smoothstep(edge-.1,edge+.19,lit+.21*(field-.5)-.13*h);
    float silver=clamp(.45+1.92*(field-lit),0.,1.);
    vec3 cloudLight=mix(vec3(1.,.99,.963),vec3(1.,.75,.565),dusk);
    vec3 cloudBase=mix(vec3(.57,.69,.82),vec3(.411,.30,.537),dusk);
    vec3 cloudBody=mix(cloudLight,cloudBase,depth*.91);
    cloudBody+=vec3(.082,.076,.047)*silver;
    cloudBody=mix(cloudBody,skyMiddle/255.,nightfall*.82);
    vec3 sky=mix(hazeColour,skyMiddle,smoothstep(-.045,.213,h));
    sky=mix(sky,skyTop,smoothstep(.078,.61,h))/255.;
    float axial=max(0.,dot(dir,sunDirection()));
    float disc=max(0.,1.-axial);
    float haze=exp(-9.*disc);
    vec3 glow=mix(vec3(1.,.846,.628),vec3(.55,.76,1.),nightfall);
    sky+=glow*((.119+.116*dusk)*haze+.34*exp(-99.*disc))*(1.-nightfall*.75);
    sky=mix(sky,cloudLight,cirrus*(1.-nightfall));
    sky=mix(sky,cloudBody,alpha*(.965-.47*nightfall));
    // Light decays under a thick cloud. No bright disc punched through it.
    float beam=1.-alpha*(.52+.35*depth);
    sky+=glow*beam*(.32*exp(-599.*disc)+1.29*(1.-smoothstep(.00076,.00097,disc)));
    if(nightfall>.0){
      vec3 grid=dir*94.;
      float seed=cells(floor(grid));
      float star=smoothstep(.90,.99,seed)*(1.-smoothstep(.02,.29,length(fract(grid)-.5)));
      sky+=vec3(.95,.84,1.)*star*nightfall*(1.25+.25*sin(time*2.8+seed*120.))*(1.-.83*alpha);
    }
    return sky;
  }
  // Wild Atlantic Way. Use world coordinates so the cloud shadows, road
  // repairs and rock strata remain fixed when a new tile streams in.
  uniform vec4 atlantic;
  uniform vec2 sunCast;
  float bank(vec2 x){return texture(grit,x).g;}
  vec3 atlSun(){return normalize(vec3(.39,atlantic.z,-.92));}
  vec3 atlLight(){return mix(vec3(1.,.945,.84),vec3(1.,.63,.32),atlantic.w);}
  vec3 atlAir(vec3 dir){
    float facing=max(dot(dir,atlSun()),0.);
    return hazeColour/255.*(.84+.13*facing)+atlLight()*(.09+.18*atlantic.w)*pow(facing,14.);
  }
  vec3 atlSky(vec3 dir){
    float h=max(.0,dir.y);
    vec3 sun=atlSun();
    float aim=max(dot(dir,sun),0.);
    vec3 air=atlAir(dir),light=atlLight();
    vec3 sky=mix(air,skyMiddle/255.,smoothstep(.0,.32,h));
    sky=mix(sky,skyTop/255.,smoothstep(.17,.8,h));
    vec2 wind=vec2(.0016,-.00059)*time;
    vec2 p=dir.xz/(h+.088);
    vec2 uv=p*vec2(.048,.038)+wind+eye.xz*.000074;
    float high=texture(grit,p*.052+wind*.41).b;
    sky=mix(sky,vec3(1.,.953,.883),.19*smoothstep(.47,.8,high));
    float big=bank(uv);
    float mid=bank(uv.yx*2.7+wind.yx*.72);
    float tiny=bank(uv*7.7+vec2(.06,.13));
    float tuft=bank(uv.yx*18.1);
    float cumulus=big+.46*(mid-.5)+.22*(tiny-.5)+.093*(tuft-.5);
    float cloud=smoothstep(atlantic.x-.024,atlantic.x+.084,cumulus);
    float nearSun=bank(uv+sun.xz*.008);
    float farSun=bank(uv+sun.xz*.021);
    float thick=smoothstep(atlantic.x-.11,atlantic.x+.27,.5*nearSun+.27*farSun+.23*cumulus+.13*(mid-.5));
    float rim=clamp(.24+2.6*(big-nearSun)+.4*(tiny-.5),0.,1.);
    vec3 shade=mix(vec3(.30,.37,.45),vec3(.32,.276,.34),atlantic.w);
    vec3 cloudTop=mix(vec3(.996,.99,.973),vec3(1.,.693,.42),atlantic.w*.88);
    vec3 body=mix(cloudTop,shade,clamp(thick*.96+.13*(.5-mid)-.17*rim,0.,1.));
    body+=light*(.21*rim+.12*(tuft-.5)+.22*(tiny-.5))*pow(aim,4.);
    float d=max(0.,1.-aim);
    float beam=1.-cloud*(.37+.60*thick);
    sky+=light*(.135*exp(-d*6.)+.21*exp(-d*45.));
    sky=mix(sky,body,cloud);
    sky=mix(air,sky,smoothstep(.005,.147,h));
    // Perspective haze shafts through gaps in the cloud deck.
    float stripe=bank(normalize(dir.xz+vec2(.0001))*.37+wind*.37);
    sky+=light*exp(-d*7.)*(.18*max(.0,stripe-.33)+beam*(.115+.36*exp(-d*154.)));
    sky+=light*beam*(.26*exp(-d*1200.)+2.6*(1.-smoothstep(.00019,.00024,d)));
    return sky/(1.+.62*max(vec3(0.),sky-.86));
  }
  vec3 atlSea(vec3 dir,float dist){
    vec2 q=wp.xz;
    float detail=1.-smoothstep(49.,320.,dist);
    vec3 a=texture(grit,q*vec2(.019,.046)+time*vec2(.009,.015)).rgb;
    vec3 b=texture(grit,q.yx*vec2(.037,.013)+time*vec2(-.017,.006)).rgb;
    vec3 c=texture(grit,q*vec2(.074,.141)+time*vec2(.025,-.03)).rgb;
    float swell=sin(dot(q,vec2(.79,.41))+time*1.78+3.9*a.g);
    vec2 perturb=(a.gb-.5)*.49+(b.bg-.5)*.37+(c.gb-.5)*.22*detail+vec2(.032,.015)*swell;
    vec3 n=normalize(vec3(perturb.x,1.,perturb.y));
    vec3 r=reflect(dir,n);
    float glancing=1.-clamp(dot(n,-dir),.0,1.);
    float foamZone=1.-smoothstep(4.,25.,lane);
    vec3 deep=vec3(.018,.138,.18);
    vec3 shoal=vec3(.052,.396,.384);
    float shallows=clamp(foamZone*.72+.25+.5*(a.g+b.g-1.),.0,1.);
    vec3 water=mix(deep,shoal,shallows);
    vec3 mirror=mix(atlAir(r),skyMiddle/255.,smoothstep(.02,.43,r.y));
    mirror*=.77+.21*b.g;
    water=mix(water,mirror,.075+.64*pow(glancing,3.8));
    float sun=max(dot(r,atlSun()),0.);
    water+=atlLight()*(.097*pow(sun,15.)+.55*pow(sun,220.)+1.4*pow(sun,1300.));
    float breaker=sin(.92*lane+time*2.1+4.*a.g+3.*b.b);
    float foam=smoothstep(.675,.835,.42*a.b+.28*b.g+.30*c.g+.23*breaker+.09*swell);
    float whitecap=smoothstep(.785,.885,a.g+.57*(b.b-.5)+.16*swell);
    float lace=clamp(foamZone*(foam+.75*(1.-smoothstep(3.,7.,lane+3.*a.b)))+.53*whitecap,0.,1.);
    return mix(water,vec3(.76,.884,.876)+.19*(c.r-.5),lace*detail);
  }
  vec3 atlStone(vec3 n,float dist){
    vec2 p=vec2(wp.x+wp.z*.73,wp.y+.085*wp.x+.035*wp.z);
    vec3 a=texture(grit,p*vec2(.048,.019)).rgb;
    vec3 b=texture(grit,p*vec2(.012,.097)).rgb;
    vec3 chip=texture(grit,p*.29).rgb;
    float vein=p.y+.4*a.g+.15*chip.g;
    float seam=abs(fract(vein*.69)-.5);
    float band=smoothstep(.34,.48,seam)*(1.-smoothstep(60.,155.,dist));
    float rust=smoothstep(.39,.73,b.g+.32*(a.g-.5));
    vec3 rock=mix(vec3(.236,.232,.235),vec3(.479,.404,.32),rust);
    float cracks=smoothstep(.64,.77,a.g+.13*b.b);
    rock*=(.92+.64*(chip.g-.5)+.41*(chip.r-.5)+.35*(a.b-.5)-.31*band-.39*cracks);
    rock*=.58+.42*smoothstep(-3.92,-.9,wp.y+1.2*b.g);
    float moss=smoothstep(.61,.86,n.y+.29*(b.g-.46)+.34*(a.g-.5))*smoothstep(-2.,.7,wp.y);
    return mix(rock,vec3(.33,.384,.168)*(.58+.86*b.g),moss);
  }
  vec3 atlGrass(vec3 n,float dist){
    vec2 q=wp.xz+wp.y*vec2(.31,.44);
    vec3 a=texture(grit,q*.0093).rgb;
    vec3 b=texture(grit,q*.0617).rgb;
    vec3 fine=texture(grit,q*vec2(.376,.26)).rgb;
    float g=.58*a.g+.29*b.g+.13*fine.g;
    float peat=smoothstep(.49,.74,g+.22*(b.b-.5)+.0016*wp.y);
    vec3 grass=mix(vec3(.13,.25,.106),vec3(.526,.556,.187),smoothstep(.19,.62,g));
    grass=mix(grass,vec3(.493,.373,.192),.73*peat);
    grass+=vec3(.17,.116,.156)*smoothstep(.67,.89,b.g+.32*(a.g-.5));
    grass*=.95+.45*(fine.g-.5)+.32*(fine.r-.5)+.2*(b.r-.5);
    if(dist>29.&&n.y>.75){
      vec2 p=mat2(.91,.42,-.42,.91)*q/vec2(54.,39.)+.123*(a.gg-.5);
      vec2 border=abs(fract(p)-.5);
      float hedge=smoothstep(.462,.493,max(border.x,border.y));
      float plots=cells(vec3(floor(p),3.));
      float f=smoothstep(29.,74.,dist)*(1.-smoothstep(100.,230.,dist));
      grass*=1.+f*((plots-.5)*.24-hedge*.49);
    }
    float steep=1.-smoothstep(.31,.67,n.y+.32*(b.g-.5));
    if(steep>0.)grass=mix(grass,atlStone(n,dist),steep);
    return grass;
  }
  vec3 atlRoad(vec3 dir,float dist,vec3 n){
    vec3 a=texture(grit,wp.xz*.24).rgb;
    vec3 b=texture(grit,wp.xz*.043).rgb;
    vec3 repairs=texture(grit,wp.xz*.008).rgb;
    float edge=smoothstep(6.6,8.,abs(lane));
    float tyre=abs(abs(abs(lane)-3.65)-.92+.21*(b.g-.5));
    float wear=1.-smoothstep(.09,.47,tyre);
    float detail=1.-smoothstep(24.,108.,dist);
    float shine=atlantic.y;
    float film=smoothstep(.57,.74,.46*b.g+.54*repairs.g+.087*a.g+.09*shine-.135*wear);
    float rough=(a.r-.5)*.134+(a.g-.5)*.11+.095*(b.g-.5);
    vec3 asphalt=mix(vec3(.307,.299,.282),vec3(.141,.155,.16),shine*.77+.23*film);
    asphalt+=detail*(rough*(1.-film*.52)-.032*wear-.052*edge+.055*(repairs.g-.5));
    vec3 reflected=reflect(dir,normalize(n+vec3(a.g-.5,.0,b.b-.5)*.082));
    float glint=max(0.,dot(reflected,atlSun()));
    float incidence=pow(1.-clamp(dot(-dir,n),0.,1.),4.);
    vec3 sky=mix(atlAir(reflected),skyMiddle/255.,smoothstep(.0,.44,reflected.y));
    float coat=(.055+shine*(.19+.57*film))*incidence;
    asphalt=mix(asphalt,sky,coat*detail);
    asphalt+=atlLight()*(.14+.7*shine)*(.15+.73*film)*pow(glint,68.)*detail*(.55+.67*a.g);
    return asphalt;
  }
  vec3 atlScene(vec3 base){
    if(road<-.5)return atlSky(normalize(wp));
    vec3 v=wp-eye;float d=max(length(v),.001);vec3 dir=v/d;
    vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
    if(n.y<0.)n=-n;
    vec3 sun=atlSun(),light=atlLight(),c=base;
    float face=clamp(dot(n,sun),0.,1.);
    float wet=atlantic.y;
    bool water=road>1.5&&road<2.5;
    bool land=road>4.5;
    if(water)c=atlSea(dir,d);
    else if(road>16.5){
      vec2 ridgeUV=wp.xz*.78+wp.y*vec2(.13,.74);
      float scrub=bank(ridgeUV*.027)+.55*(bank(ridgeUV*.09)-.5);
      float moor=smoothstep(.35,.76,scrub+.12*n.y);
      c=mix(atlStone(n,d),vec3(.385,.416,.194)*(.52+.92*bank(ridgeUV*.071)),moor);
    }
    else if(road>15.5){
      float froth=bank(wp.xz*.19+time*.032)+.3*bank(wp.zx*.046-time*.016);
      if(froth<.52)discard;
      c=mix(vec3(.157,.427,.46),vec3(.87,.941,.92),smoothstep(.48,.77,froth));
    }
    else if(road>14.5)c=vec3(.71,.628,.495)*(.93+.35*(bank(wp.xz*.16)-.5));
    else if(road>13.5)c=mix(vec3(.34,.31,.267),vec3(.65,.59,.488),bank(wp.xz*.11))*(.74+.48*texture(grit,wp.xz*.43).r-.23*wet);
    else if(road>12.5)c=atlStone(n,d);
    else if(land)c=atlGrass(n,d);
    else if(road>.5)c=atlRoad(dir,d,n);
    else{
      float grey=dot(c,vec3(.265,.66,.075));
      c=mix(vec3(grey),c,.82);
      bool green=c.g>c.r*1.03&&c.g>c.b*1.18;
      vec2 uv=wp.xz+wp.y*vec2(.47,.89);
      vec3 grain=texture(grit,uv*.176).rgb;
      if(green){
        c*=vec3(.77,.85,.77)*(.88+.74*(grain.g-.44)+.41*(grain.r-.5));
        c+=vec3(.18,.129,.033)*pow(max(0.,dot(dir,sun)),4.)*grain.g;
      }else if(lane>.5&&abs(n.y)<.55){
        vec2 st=vec2(dot(wp.xz,vec2(n.z,-n.x))*.99,wp.y*2.3);
        st.x+=floor(st.y)*.5;
        float gap=max(abs(fract(st.x)-.5),abs(fract(st.y)-.5));
        c*=.93+.26*(grain.g-.5)+.105*(grain.r-.5)-.19*smoothstep(.43,.49,gap)*(1.-smoothstep(15.,47.,d));
      }else if(c.b>c.r*1.3&&c.g>c.r*1.2&&grey<.49){
        vec3 r=reflect(dir,n);
        c=mix(c,skyMiddle/255.,.26*smoothstep(-.4,.4,r.y));
        c+=.39*light*pow(max(dot(r,sun),0.),37.);
      }else c*=.954+.117*(grain.g-.5);
    }
    float clouds=bank((wp.xz+wp.y*sunCast)*.00096+time*vec2(.0016,-.00059));
    float dim=smoothstep(atlantic.x-.046,atlantic.x+.18,clouds);
    float shade=0.;
    if(hasCoastDepth&&d<84.){
      vec2 u=(wp.xz+wp.y*sunCast-coastBox.xy)/(coastBox.zw*2.)+.5;
      if(all(lessThan(abs(u-.5),vec2(.48)))){
        float size=float(textureSize(coastDepth,0).x);
        float bias=(.115+.28*(1.-n.y))*1536./size;
        float z=.5+(altitude0-wp.y-bias)/448.;
        vec2 step0=vec2(.84,-.35)/size;
        float lit=texture(coastDepth,vec3(u,z))*.4;
        lit+=.15*(texture(coastDepth,vec3(u+step0,z))+texture(coastDepth,vec3(u-step0,z))+
           texture(coastDepth,vec3(u+step0.yx,z))+texture(coastDepth,vec3(u-step0.yx,z)));
        shade=(1.-lit)*(1.-smoothstep(49.,84.,d));
      }
    }
    if(!water){
      float slope=road>16.5?.92+.16*face:land?.63+.31*n.y+.39*face:1.;
      vec3 direct=mix(vec3(1.09,1.055,.964),vec3(1.164,.904,.689),atlantic.w);
      c*=slope*mix(direct,vec3(.695,.769,.846),dim*.75);
      c*=mix(vec3(1.),vec3(.509,.602,.729),shade*(1.-dim*.54));
    }else c*=1.-.39*shade-.17*dim;
    vec3 air=atlAir(dir);
    float seaHaze=exp(-max(.0,wp.y+3.)*.039);
    float fog=1.-exp(-max(0.,d-11.)*(.0028+.0019*wet+.0024*seaHaze));
    float rim=pow(max(0.,dot(dir,sun)),9.);
    air+=light*(.073+.115*atlantic.w)*rim;
    c=mix(c,air,max(fog,smoothstep(300.,561.,d)));
    c+=light*rim*(.017+.054*fog)*(1.-dim*.55);
    return clamp((c-.36)*1.068+.362+vec3(.0,.006,.009),0.,1.);
  }
  vec3 coastColour(vec3 c){
    vec3 ray=wp-eye;
    float dist=length(ray);
    float detail=1.-smoothstep(23.,156.,dist);
    vec3 dir=ray/max(.001,dist);
    if(road<-.5)return weatherSky(normalize(wp));
    float forest=mountain>6.5?0.:smoothstep(1405.,1500.,-wp.z)*(1.-smoothstep(1790.,1852.,-wp.z));
    vec2 xz=wp.xz;
    float gleam=max(0.,dot(dir,sunDirection()));
    vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
    vec2 wall=vec2(abs(n.x)>.735?wp.z:wp.x,wp.y);
    if(road>.5&&road<1.5){
      // Tarmac aggregate, subtle rubber left by traffic and the grazing
      // reflection of the sky. The wear follows the bends in road space.
      vec3 gritA=texture(grit,xz*.214).rgb;
      vec3 grain=texture(grit,xz*.037).rgb;
      float wheel=abs(abs(abs(lane)-3.56)-.81+.25*(grain.g-.5));
      float groove=1.-smoothstep(.064,.46,wheel);
      float shoulder=smoothstep(6.,8.,abs(lane));
      float sheen=pow(1.-abs(dir.y),5.);
      c=c*vec3(1.,.979,.946)+vec3(.13,.19,.22)*sheen;
      c+=detail*((gritA.r-.5)*.13+(gritA.g-.5)*.089+(grain.g-.5)*.041-.034*groove-.054*shoulder);
    }else if(road>1.5&&road<3.5){
      // Interfering swells, surf foam and a glint path across Bass Strait.
      vec3 wave=texture(grit,xz*vec2(.062,.018)+vec2(-.011,.003)*time).rgb;
      vec3 ripples=texture(grit,xz.yx*vec2(.059,.084)+vec2(.004,-.019)*time).rgb;
      float choppy=wave.g+.45*(ripples.g-.5)+.21*(ripples.b-.5);
      float foam=smoothstep(.725,.832,choppy);
      float sunpath=pow(gleam,14.)*smoothstep(.58,.78,ripples.b+.6*(wave.g-.5));
      if(road>2.5){
        c=mix(vec3(.12,.667,.683),vec3(.98,1.,1.),smoothstep(.23,.588,choppy+.11*ripples.r));
      }else{
        float shallows=smoothstep(.52,.87,c.g);
        c=mix(vec3(.012,.286,.511),vec3(.056,.765,.728),shallows);
        c+=vec3(.08,.27,.31)*(choppy-.47);
        c=mix(c,vec3(.65,.864,.93),foam*.92);
        c+=vec3(.2,.33,.37)*pow(1.-abs(dir.y),5.)*.35+sunlight*sunpath;
      }
    }else if(road>3.5&&road<4.5){
      // Limestone bedding planes continue across triangle boundaries.
      // The long waves fold the seams, the finer grain breaks their edges.
      vec3 stone=texture(grit,wall*vec2(.03,.049)).rgb;
      vec3 chips=texture(grit,wall*.146).rgb;
      float strata=wp.y+.67*stone.g+.11*chips.g+.05*wp.x+.42*sin((wp.z+.48*wp.x)*.176)+.31*sin(.84*wp.y);
      float layers=fract(strata*.62);
      float seam=1.-smoothstep(.012,.106,abs(layers-.23));
      float light=clamp(dot(n,normalize(vec3(-1.,1.,-.44))),0.,1.);
      float base=(c.r+.75*c.g)*.5;
      c=mix(c,vec3(.893,.675,.458),mix(.55,.028,lane))*(.85+.32*base);
      c*=.712+.447*light;
      c+=vec3(.83,.83,.77)*((stone.g-.5)*.31+(stone.b-.5)*.16+
        detail*((chips.g-.5)*.245+(chips.r-.5)*.117-.107*seam+.046*layers));
      c*=.64+.36*smoothstep(-12.,-7.6,wp.y);
    }else if(road>5.5&&road<6.5){
      // Reflect clouds in the glass while retaining the view through it.
      vec3 reflected=weatherSky(vec3(dir.x,abs(dir.y),dir.z));
      c=mix(vec3(.35,.83,.9),reflected,1.-abs(dir.y))+.26*pow(gleam,8.);
    }else if(road>7.5){
      vec3 gravel=texture(grit,xz*.213).rgb;
      vec3 dust=texture(grit,xz*.0081).rgb;
      float dunes=sin(wp.x*3.7+wp.z*2.04+2.8*gravel.g+3.7*dust.g);
      float stone=smoothstep(.72,.85,.59*gravel.r+.41*gravel.g);
      float iron=smoothstep(.63,.78,dust.g+.4*(dust.b-.5));
      c+=vec3(1.,.87,.68)*((gravel.r-.5)*.126+(gravel.g-.5)*.176+.022*dunes+.116*stone)*detail;
      c+=vec3(.185,.149,.094)*(dust.g-.5-iron*.44)*detail;
    }else if(road>4.5){
      vec2 leaves=abs(n.y)>.6?xz:wall;
      vec3 scrub=texture(grit,leaves*.142).rgb;
      float flecks=.65*scrub.g+.19*scrub.r+.16*scrub.b;
      if(road<5.5)c=mix(c,vec3(.23,.394,.244),.64*forest);
      c*=.797+.288*smoothstep(.28,.66,flecks);
      c+=vec3(.202,.24,.12)*(flecks-.43);
    }
    if(hasCoastDepth){
      vec2 uv=(xz+wp.y*vec2(1.,.44)-coastBox.xy)/(coastBox.zw*2.)+.5;
      if(uv.x>.001&&uv.x<.999&&uv.y>.001&&uv.y<.999){
        // Avoid sampling the same steep cliff face as its own occluder.
        float facing=abs(dot(n,vec3(-1.,1.,-.44)));
        float bias=.27+(1.-abs(n.y))*.91/max(.2,facing);
        bias*=4096./float(textureSize(coastDepth,0).y);
        float dark=1.-texture(coastDepth,vec3(uv,(64.-wp.y-bias)/224.+.5));
        dark*=mix(.33,1.,smoothstep(.18,.76,facing));
        c*=mix(vec3(1.),vec3(.632,.716,.825),dark);
      }
    }
    float cloud=texture(grit,(xz+wp.y*vec2(1.,.44))*.00081+time*vec2(.00134,-.00039)).g;
    c*=mix(vec3(1.),vec3(.825,.886,.945),smoothstep(climate.x+.03,climate.x+.211,cloud)*detail);
    float fog=1.-exp(-max(0.,dist-11.)*(.00241+.00198*forest));
    float haze=smoothstep(275.,517.,dist);
    vec3 air=mix(hazeColour/255.,vec3(.646,.812,.818),forest*(1.-haze))+sunlight*gleam*gleam*.046;
    if(mountain>6.5){
     c*=mix(vec3(1.),vec3(1.063,.827,.705),realm.x);
     air=mix(air,vec3(.996,.66,.454),realm.x*.43);
    }
    return mix(c,air,mix(fog,1.,haze));
  }
  void main(){
    vec3 c=col.rgb;
    if(mountain<-.5){outColor=vec4(1.);return;}
    if(atlantic.x>0.){outColor=vec4(atlScene(c),col.a);return;}
    if(mountain>5.5){outColor=vec4(coastColour(c),col.a);return;}
    if(night.x>.5){
      vec2 delta=wp.xz-beam.xy;
      float ahead=dot(delta,beam.zw);
      float side=abs(dot(delta,vec2(beam.w,-beam.z)));
      float dist=length(eye-wp);
      float light=(1.-smoothstep(3.,24.,ahead))*smoothstep(1.,3.,ahead)
        *(1.-smoothstep(.3,.95+max(ahead,0.)*.35,abs(side-.91)));
      if(road>.5){
        vec2 uv=wp.xz;
        vec3 a=texture(grit,uv*.14).rgb;
        float b=texture(grit,uv*.041+a.gb*.022).g;
        float wet=smoothstep(.45,.78,b+a.g*.11);
        vec2 ref=gl_FragCoord.xy/night.zw;
        float f=1.-smoothstep(9.,63.,dist);
        float grain=a.r*.084+a.g*.067-.076;
        float trail=ref.x+.18*grain+.068*(a.b-.5);
        c+=f*(grain*.62+vec3(.066,.16,.22)*wet*(.37+.6*a.r)+
          vec3(.62,.22,.035)*pow(max(0.,1.-abs(abs(trail-.5)-.34)*7.),4.)*(.16+wet)*a.b+
          vec3(.23,.41,.64)*exp(-abs(trail-.54)*12.)*(.12+wet)*a.r);
        c+=light*vec3(.48,.44,.29)*(.45+wet*.38+grain);
      }else if(wp.y<3.&&col.a>.99){
        c+=light*vec3(.24,.17,.075)*max(0.,1.-wp.y/3.);
      }
    }
    else if(road<-.5){
      vec3 dir=normalize(wp);
      if(mountain>1.5&&mountain<2.5)c=starscape(dir,time);
      else{
        c=weatherSky(dir);
        if(mountain>3.5&&mountain<4.5&&realm.x>.0){
          float shafts=texture(grit,dir.xz*.28+time*.007).b;
          c+=vec3(.14,.5,.47)*realm.x*smoothstep(.15,.84,dir.y)*shafts;
        }
      }
    }
    else{
      vec3 along=wp-eye;
      float dist=length(along);
      float detail=1.-smoothstep(29.,140.,dist);
      float distanceFade=1.-smoothstep(13.,105.,dist);
      vec2 uv=wp.xz;
      if(road>9.5){
        // Windows are anchored to the actual edges and floor counts of
        // the polygon. Fade fine divisions before they become sub-pixel.
        vec2 grid=vec2(lane,col.a);
        vec2 a=abs(fract(grid)-.5);
        vec2 aa=clamp(fwidth(grid)*.55,vec2(.006),vec2(.23));
        float seed=cells(vec3(floor(grid),floor(col.g*83.)));
        bool glazed=road>11.5;
        vec2 bay=glazed?vec2(.467,.432):road>10.5?vec2(.358,.36):vec2(.284,.343);
        vec2 pane=1.-smoothstep(bay-aa,bay+aa,a);
        vec2 trim=1.-smoothstep(bay+vec2(.052,.039)-aa,bay+vec2(.052,.039)+aa,a);
        vec3 frame=mix(c,vec3(.93,.86,.71),glazed?.14:.66);
        vec3 sky=mix(vec3(.105,.183,.24),vec3(.383,.586,.716),seed*.62+.23);
        sky+=vec3(.07,.086,.11)*smoothstep(1.,21.,wp.y);
        sky*=.81+.19*step(.32,fract(grid.y));
        if(seed>.925&&!glazed)sky=vec3(.87,.68,.411);
        float bars=1.-smoothstep(.012,.032+aa.x,a.x);
        bars=max(bars,1.-smoothstep(.01,.031+aa.y,abs(fract(grid.y)-.57)));
        sky=mix(sky,frame,bars*(1.-smoothstep(12.,55.,dist))*(glazed?.4:.76));
        vec3 facade=mix(mix(c,frame,trim.x*trim.y),sky,pane.x*pane.y);
        float sill=1.-smoothstep(.013,.039+aa.y,abs(fract(grid.y)-.082));
        facade=mix(facade,frame,sill*.47*detail);
        c=mix(mix(c,vec3(.31,.44,.52),glazed?.65:.22),facade,1.-smoothstep(104.,315.,dist));
        c*=.83+.17*smoothstep(0.,4.,wp.y);
      }else if(road<.5&&lane>1.5&&dist<79.){
        vec3 normal=normalize(cross(dFdx(wp),dFdy(wp)));
        if(lane>2.5){
          vec3 reflected=reflect(along/max(.01,dist),normal);
          float window=smoothstep(-.075,.38,reflected.y);
          float shine=pow(max(0.,dot(reflected,sunDirection())),35.);
          c+=vec3(.09,.118,.122)*window+sunlight*shine*.281;
        }else{
          // Ashlar courses run level on walls regardless of alignment.
          vec2 stone=vec2(dot(wp.xz,vec2(-normal.z,normal.x)),wp.y)*vec2(1.81,3.76);
          stone.x+=mod(floor(stone.y),2.)*.5;
          vec2 gaps=abs(fract(stone)-.5);
          float mortar=smoothstep(.443,.498,max(gaps.x,gaps.y));
          float brick=cells(vec3(floor(stone),.5));
          c*=1.+(.065*(brick-.5)-.081*mortar)*(1.-smoothstep(13.,46.,dist));
        }
      }else if(road>7.5){
        // Staggered stone pavers on urban promenades. Fading the joints
        // avoids the flicker of subpixel lines on a phone display.
        vec2 paving=uv*vec2(.86,1.57);
        paving.x+=.5*mod(floor(paving.y),2.);
        vec2 joint=abs(fract(paving)-.5);
        float line=smoothstep(.462,.496,max(joint.x,joint.y));
        float chip=(texture(grit,uv*.34).r-.5)*.061;
        c+=distanceFade*(chip+.058*(cells(vec3(floor(paving),0.))-.5)-line*.136*(1.-smoothstep(9.,27.,dist)));
      }else if(road>6.5){
        float w=texture(grit,uv*.013+time*.0008).g;
        float streak=texture(grit,uv*.12).r;
        c+=vec3(.18,.18,.16)*(w+streak*.26-.45)*distanceFade;
        c+=vec3(.32,.4,.44)*pow(1.-abs(normalize(along).y),5.)*distanceFade;
      }else if(road>5.5){
        c+=vec3(.3,.5,.62)*(.25+.55*pow(1.-abs(normalize(along).y),3.));
      }else if(road>4.5){
        // Two independent scales keep shoulders from reading as smooth
        // coloured planes under either the chase or cockpit camera.
        vec3 large=texture(grit,uv*.0052).rgb;
        vec3 gritA=texture(grit,uv*.157).rgb;
        float grain=.23*(gritA.g-.5)+.092*(gritA.r-.5);
        float warm=smoothstep(.00,.24,c.r-c.b);
        float sand=sin(wp.x*1.64+wp.z*3.7+5.8*large.g+.83*gritA.g);
        float pebble=smoothstep(.765,.87,.63*gritA.r+.37*gritA.g)*.13;
        c*=1.+(large.g-.5)*.35*detail;
        c+=mix(vec3(.77,.98,.59),vec3(.98,.77,.55),warm)*detail*(grain+pebble+sand*.02*warm);
      }else if(road>3.5){
        float goo=texture(grit,uv*.13+time*.012).g;
        c=mix(c,vec3(.79,1.,.29),smoothstep(.42,.68,goo)*distanceFade);
      }else if(road>2.5){
        // Soft layers of regolith. The low-frequency detail survives
        // the wide view from a jump without turning into sparkling noise.
        float dust=texture(grit,uv*.0035).g,rock=texture(grit,uv*.037).g;
        c+=(dust-.5)*vec3(.17,.145,.19)+distanceFade*((rock-.5)*.089+(texture(grit,uv*.14).r-.5)*.059);
      }else if(road>1.5){
        // Wind roughens the river at two angles. Ripples catch the sky and
        // a tight band of highlights tracks the sun across the water.
        vec3 view=along/max(dist,.001);
        vec3 wave=texture(grit,uv*vec2(.036,.087)+time*vec2(-.009,.022)).rgb;
        vec3 ripple=texture(grit,uv.yx*vec2(.063,.031)+time*vec2(.01,-.013)).rgb;
        float swell=.52*wave.g+.34*ripple.g+.14*ripple.b;
        float surface=abs(view.y);
        float fresnel=pow(1.-surface,3.3);
        float crest=smoothstep(.71,.84,wave.b+.63*(ripple.g-.5));
        float shimmer=pow(max(0.,dot(vec3(view.x,surface,view.z),sunDirection())),18.);
        vec3 reflection=mix(skyMiddle,hazeColour,fresnel)/255.;
        c=mix(c,reflection,clamp(.59*fresnel+.55*(swell-.43),.053,.8));
        c+=vec3(.16,.38,.44)*(swell-.5)*detail;
        c+=vec3(.19,.24,.25)*crest*detail;
        c+=sunlight*shimmer*(.14+.94*crest)*(1.-realm.y);
      }else if(road>.5){
        // Dry aggregate, rubber traces and a cool sky sheen across the
        // asphalt. Lane coordinates follow the track through every bend.
        vec3 a=texture(grit,uv*.18).rgb;
        vec3 b=texture(grit,uv*.033).rgb;
        float flecks=(a.r-.5)*.093+(a.g-.5)*.078+(b.g-.5)*.043;
        float tyre=abs(abs(abs(lane)-3.66)-.83+.16*(b.g-.5));
        float wear=1.-smoothstep(.062,.43,tyre);
        float edge=smoothstep(6.1,8.,abs(lane));
        float grazing=1.-abs(along.y)/max(dist,.001);
        c+=detail*(flecks-.024*wear-.048*edge);
        c+=vec3(.057,.085,.11)*pow(grazing,5.)*(.61+.49*b.g)*detail;
        if(mountain>1.5&&mountain<2.5){
          float glow=smoothstep(3.49,6.22,abs(lane));
          c+=mix(vec3(.017,.153,.261),vec3(.241,.045,.165),smoothstep(240.,320.,wp.x))*glow*detail;
        }
      }
      if(mountain>3.5&&mountain<4.5&&realm.x>.0){
        float sun=texture(grit,wp.xz*.035+time*.017).g;
        c=mix(c,c*vec3(.81,.99,1.06)+vec3(.05,.2,.22)*smoothstep(.55,.82,sun),realm.x);
      }
      if(mountain<1.5||mountain>2.5){
        // A cloud's shadow moves across road and scenery together.
        float cloud=texture(grit,(uv+wp.y*vec2(.48,.84))*.00081+time*vec2(.00134,-.00039)).g;
        float gloom=smoothstep(climate.x+.048,climate.x+.2,cloud)*detail;
        c*=mix(vec3(1.),vec3(.838,.884,.947),gloom);
        c*=mix(vec3(1.),vec3(1.058,.948,.882),climate.y*detail);
        c*=mix(vec3(1.),vec3(.722,.771,.91),realm.y*detail);
      }
      if(hasCoastDepth){
        // Cache local sunlight for the streamed part of the road. Apply
        // it to the asphalt and the kart, right down to the water below.
        vec2 shadowUV=(uv+wp.y*vec2(.64,1.16)-coastBox.xy)/(coastBox.zw*2.)+.5;
        if(dist<72.&&all(lessThan(abs(shadowUV-.5),vec2(.49)))){
          vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
          float facing=abs(dot(n,vec3(-.64,1.,-1.16)));
          float bias=(.145+.319*(1.-abs(n.y))/max(.22,facing))*1536./float(textureSize(coastDepth,0).x);
          float visibility=texture(coastDepth,vec3(shadowUV,.5+(altitude0-wp.y-bias)/448.));
          float dark=(1.-visibility)*(1.-smoothstep(39.,72.,dist));
          dark*=mix(.38,1.,smoothstep(.19,.95,facing))*(1.-realm.y*.87);
          c*=mix(vec3(1.),vec3(.624,.716,.836),dark);
        }
      }
      if(mountain>4.5){
        float fog=city?smoothstep(42.,london?733.:555.,dist-max(0.,eye.y-35.)*.72):smoothstep(22.,471.,dist);
        if(mountain>5.3&&mountain<5.5)fog=.8*smoothstep(75.,840.,dist);
        // Preserve the far silhouettes but keep the road easy to read.
        c=mix(c,hazeColour/255.,.92*fog);
      }
    }
    outColor=vec4(c,road>9.5?1.:col.a);
  }`);
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));
  gl.useProgram(pr);gl.enable(gl.DEPTH_TEST);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,grain);gl.generateMipmap(gl.TEXTURE_2D);
  const loc=s=>gl.getUniformLocation(pr,s),nightU=loc('night'),theatreU=loc('theatre'),beamU=loc('beam'),model=loc('model'),vp=loc('viewProj'),pos=loc('eye');
  const cache=new WeakMap(),shaded=[];
  function upload(data){
   const vao=gl.createVertexArray();gl.bindVertexArray(vao);
   const buffer=gl.createBuffer();
   gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,data.v,gl.STATIC_DRAW);
   const combined=new Uint32Array(data.idx.length+data.sh.length);
   combined.set(data.idx);combined.set(data.sh,data.idx.length);
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,combined,gl.STATIC_DRAW);
   for(let i=0;i<4;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i===3?2:3,gl.FLOAT,false,44,i*12)}
   cache.set(data,vao);return vao;
  }
  const skyVAO=upload({
   v:new Float32Array([ -1,-1,0, 0,0,0, 0,0,0, -2,1,
                         3,-1,0, 0,0,0, 0,0,0, -2,1,
                        -1, 3,0, 0,0,0, 0,0,0, -2,1 ]),
   idx:new Uint32Array([0,1,2]),sh:[]
  });
  const mountainU=loc("mountain"),rayU=loc("skyRays"),realmU=loc('realm');
  const cityU=loc('city'),londonU=loc('london');
  const skyTopU=loc('skyTop'),skyMiddleU=loc('skyMiddle'),climateU=loc('climate');
  const hazeU=loc('hazeColour'),timeU=loc('time');
  // Bake the coast once on entry. Player karts, moving rivals and their
  // contact shadows remain dynamic. One hardware-filtered depth lookup
  // replaces a second geometry pass every frame, even in the rear view.
  const coastBoxU=loc('coastBox');
  const coastDepthU=loc('hasCoastDepth');
  gl.uniform1i(loc('coastDepth'),1);
  function depthTexture(width,height){
    const texture=gl.createTexture(),t=gl.TEXTURE_2D;
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(t,texture);
    gl.texImage2D(t,0,gl.DEPTH_COMPONENT16,width,height,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_SHORT,null);
    gl.texParameteri(t,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(t,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(t,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);
    gl.texParameteri(t,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(t,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.activeTexture(gl.TEXTURE0);
    return texture
  }
  const blank=depthTexture(1,1);
  let coastSource,depthMap;
  function bindDepth(texture){
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texture);gl.activeTexture(gl.TEXTURE0)
  }
  function bake(source){
    if(coastSource===source)return;
    coastSource=source;
    bindDepth(blank);
    if(depthMap){gl.deleteTexture(depthMap);depthMap=null}
    gl.uniform1i(coastDepthU,0);
    if(!source)return;
    // Keep the map to 2 MiB on small devices, 8 MiB at full detail.
    const device=globalThis.navigator;
    const compact=device?.deviceMemory<=4||device?.hardwareConcurrency<=4||W*H<240000;
    const height=Math.min(compact?2048:4096,gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_VIEWPORT_DIMS)[1]);
    const width=height>>2;
    const fbo=gl.createFramebuffer();
    const texture=depthTexture(width,height);
    bindDepth(blank);
    gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,texture,0);
    gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE){
      gl.viewport(0,0,width,height);gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.18,1);
      gl.uniform1f(mountainU,-1);
      source.traverseVisible(obj=>{
        if(obj.moving)return;
        const data=obj.data;if(!data||!data.idx.length)return;
        gl.bindVertexArray(cache.get(data)||upload(data));
        gl.uniformMatrix4fv(model,false,obj.matrixWorld.elements);
        gl.drawElements(gl.TRIANGLES,data.idx.length,gl.UNSIGNED_INT,0)
      });
      gl.disable(gl.POLYGON_OFFSET_FILL);depthMap=texture;
    }else gl.deleteTexture(texture);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(fbo);
    gl.viewport(0,0,W,H);
    if(depthMap){bindDepth(depthMap);gl.uniform1i(coastDepthU,1)}
  }
  // For long point-to-point routes and the two cities, fit a reusable
  // square to the current district. It is stationary until the camera
  // leaves the central cell. The depth pass only includes static scenery.
  const altitudeU=loc('altitude0'),centre=V(),caster=new T.Sphere();
  const atlanticU=loc('atlantic'),castU=loc('sunCast');
  let district,framebuffer,localMap,lastSource,castX=.64,castZ=1.16,oldCast;
  const shadowWidth=Math.min(globalThis.navigator?.deviceMemory<=4||globalThis.navigator?.hardwareConcurrency<=4?1024:1536,
   gl.getParameter(gl.MAX_TEXTURE_SIZE),...gl.getParameter(gl.MAX_VIEWPORT_DIMS));
  function stationary(p){
    if(!p.visible||p.moving)return;
    const data=p.data;
    if(data&&data.idx.length){
      caster.copy(data.sphere).applyMatrix4(p.matrixWorld);
      const {center:c,radius:r}=caster;
      if(Math.abs(c.x+castX*c.y-centre.x)<112+(castX===.64?1.2:Math.hypot(1,castX))*r&&Math.abs(c.z+castZ*c.y-centre.z)<112+(castZ===1.16?1.54:Math.hypot(1,castZ))*r){
        gl.bindVertexArray(cache.get(data)||upload(data));
        gl.uniformMatrix4fv(model,false,p.matrixWorld.elements);
        gl.drawElements(gl.TRIANGLES,data.idx.length,gl.UNSIGNED_INT,0)
      }
    }
    for(const child of p.children)stationary(child)
  }
  function districtLight(source,eye){
    if(!source){
      if(district){
        bindDepth(blank);gl.uniform1i(coastDepthU,0);
        gl.deleteFramebuffer(framebuffer);gl.deleteTexture(localMap);
        framebuffer=localMap=district=lastSource=null
      }
      return
    }
    if(!district){
      district=true;framebuffer=gl.createFramebuffer();
      localMap=depthTexture(shadowWidth,shadowWidth);
      gl.bindFramebuffer(gl.FRAMEBUFFER,framebuffer);
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,localMap,0);
      gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
      if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){
        gl.deleteFramebuffer(framebuffer);gl.deleteTexture(localMap);
        framebuffer=localMap=null;
        gl.uniform1i(coastDepthU,0);bindDepth(blank)
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER,null)
    }
    if(!localMap)return;
    const x=eye.x+castX*eye.y,z=eye.z+castZ*eye.y;
    if(oldCast===castZ&&source===lastSource&&Math.abs(centre.x-x)<32&&Math.abs(centre.z-z)<32&&Math.abs(centre.y-eye.y)<90)return;
    // Snap shadow texels to the same lattice across cache refreshes.
    centre.set(Math.round(x/28)*28,Math.round(eye.y/28)*28,Math.round(z/28)*28);lastSource=source;oldCast=castZ;
    bindDepth(blank);
    gl.bindFramebuffer(gl.FRAMEBUFFER,framebuffer);
    gl.viewport(0,0,shadowWidth,shadowWidth);gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.14,1);
    gl.uniform1f(mountainU,-2);
    gl.uniform4f(coastBoxU,centre.x,centre.z,112,112);gl.uniform1f(altitudeU,centre.y);
    stationary(source);
    gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.viewport(0,0,W,H);bindDepth(localMap);gl.uniform1i(coastDepthU,1)
  }
  gpu=(world,eye)=>{
   const atl=backdrop?.atlantic;
   // Quantised elevation keeps the local light map stable between updates.
   const slope=atl?Math.max(.32,Math.round(atl[2]*32)/32):1;
   castX=atl?-.39/slope:.64;castZ=atl?.92/slope:1.16;
   gl.uniform2f(castU,castX,castZ);
   if(atl)gl.uniform4f(atlanticU,...atl);else gl.uniform4f(atlanticU,0,0,0,0);
   const terrain=mountain>4.5&&mountain<5.5&&world.children.find(o=>o.terrain);
   if(mountain>=6){
     districtLight(null,eye);
     if(mountain>6.5)gl.uniform4f(coastBoxU,0,-3750,235,4160);
     else gl.uniform4f(coastBoxU,16,-1152,208,1408);
     bake(world.coastalTerrain?world:world.children.find(o=>o.coastalTerrain))
   }else{
     bake(undefined);
     // Dark theatrical sequences use diffuse moonlight and emissive practicals;
     // omit the expensive directional daylight shadow pass there.
     districtLight(backdrop?.cinemaLighting>.55?null:terrain,eye)
   }
   gl.uniform1i(cityU,backdrop?.city?1:0);gl.uniform1i(londonU,backdrop?.london?1:0);
   gl.uniform4f(climateU,threshold,warmth,east,north);
   gl.uniform3f(skyTopU,...high);
   gl.uniform3f(skyMiddleU,...middle);
   gl.uniform3f(hazeU,...mist);
   gl.uniform2f(realmU,backdrop?.sunset||backdrop?.wet||0,backdrop?.night||0);
   gl.uniform1f(mountainU,mountain);
   gl.uniformMatrix4fv(rayU,false,rays.elements);
   gl.uniform1f(timeU,clock);
   gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
   gl.uniformMatrix4fv(vp,false,cam.elements);gl.uniform3f(pos,eye.x,eye.y,eye.z);
   gl.uniform4f(nightU,night?1:0,flash,W,H);gl.uniform1f(theatreU,backdrop?.cinemaLighting||0);gl.uniform4f(beamU,...beam);
   shaded.length=0;
   world.traverseVisible(obj=>{
    const data=obj.data;if(!data||!inView(obj,eye))return;
    gl.bindVertexArray(cache.get(data)||upload(data));
    gl.uniformMatrix4fv(model,false,obj.matrixWorld.elements);
    gl.drawElements(gl.TRIANGLES,data.idx.length,gl.UNSIGNED_INT,0);
    if(data.sh.length)shaded.push(obj);
   });
   // Opaque geometry rejects hidden sky fragments before the expensive
   // cloud samples, especially in busy city streets and tunnels.
   if(!night){gl.bindVertexArray(skyVAO);gl.drawElements(gl.TRIANGLES,3,gl.UNSIGNED_INT,0)}
   gl.enable(gl.BLEND);gl.depthMask(false);
   for(let obj of shaded){
    gl.bindVertexArray(cache.get(obj.data));gl.uniformMatrix4fv(model,false,obj.matrixWorld.elements);
    gl.drawElements(gl.TRIANGLES,obj.data.sh.length,gl.UNSIGNED_INT,obj.data.idx.length*4);
   }
   gl.depthMask(true);gl.disable(gl.BLEND);
  };
 }else ctx=canvas.getContext('2d',{alpha:true});
 function resize(w,h){
  if(W===w&&H===h)return;
  W=canvas.width=w;H=canvas.height=h;
  if(gpu)gl.viewport(0,0,W,H);
  else{img=ctx.createImageData(W,H);pixels=new Uint32Array(img.data.buffer);depth=new Float32Array(W*H)}
 }
 let out=new Float32Array(7*131072),indices=new Uint32Array(524288),shadows=new Uint32Array(65536);
 const space=new T.Matrix4(),cam=new T.Matrix4(),frustum=new T.Frustum(),sphere=new T.Sphere();
 function inView(obj,eye){
  sphere.copy(obj.data.sphere).applyMatrix4(obj.matrixWorld);
  return frustum.intersectsSphere(sphere)&&(!obj.range||sphere.center.distanceToSquared(eye)<obj.range*obj.range);
 }
 const rays=new T.Matrix4();
 // Distinct weather above each road. Dusk is driven by route position so
 // players arriving together see the same light, even after a pause.
 let high,middle,mist,threshold,warmth,east,north;
 const mixColour=(a,b,k)=>a.map((v,i)=>v+k*(b[i]-v));
 const copper=[[45,61,140],[206,97,113],[255,173,103]];
 const ochre=[[22,71,151],[77,157,223],[253,219,183]];
 const tropics=[[16,95,184],[72,178,241],[190,238,242]];
 function climate(id){
   high=sky[0];middle=sky[1];mist=sky[2];
   east=mountain>5.5?-.8:mountain>4.5?-.48:.46;
   north=mountain>5.5?-.36:mountain>4.5?-.87:-.89;
   threshold=id===16||id===29||id===SILVERSTONE ? .486 : id===15||id===30 ? .514 :
    id===17||id===18||id===22||backdrop?.red ? .578 : .538;
   if(backdrop?.trip){
     const source=backdrop.red?ochre:id===24||id===27?tropics:sky,k=backdrop.sunset;
     high=mixColour(source[0],copper[0],k);
     middle=mixColour(source[1],copper[1],k);
     mist=mixColour(source[2],copper[2],k)
   }
   warmth=clamp((mist[0]-mist[2]+31)/116);
   if(backdrop?.wet)threshold+=backdrop.wet*.5;
   if(backdrop?.atlantic){threshold=backdrop.atlantic[0];warmth=backdrop.atlantic[3];east=.39;north=-.92}
 }
 let mountain=false,clock=0,night=false,flash=0,beam=[0,0,0,-1],backdrop;
 function draw(scene,camera,options={}){
  backdrop=options.backdrop;
  clock=options.time||0;sky=backdrop?.sky||skies[options.track]||skies[0];
  night=!!options.night;flash=options.flash||0;beam=options.beam||beam;
  scene.updateMatrixWorld();camera.updateMatrixWorld();
  cam.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);frustum.setFromProjectionMatrix(cam);
  mountain=backdrop?.lava?5.4:backdrop?.trip?7:options.track===GREAT_OCEAN?6:(backdrop?.tour||options.track===SILVERSTONE||options.track===GOODWOOD)?5:options.track===SUMMIT?1:options.track===MOON?2:options.track===RING||options.track===NED?3:options.track===POLLY||options.track===JESSE?4:0;
  climate(options.track);
  rays.copy(camera.matrixWorld).setPosition(0,0,0).multiply(camera.projectionMatrixInverse);
  if(gpu){
   // Subtract eye before projection. At the end of a 23 km road, applying a
   // single combined view-projection otherwise loses sign and kerb depth.
   space.copy(camera.matrixWorldInverse).setPosition(0,0,0);
   cam.multiplyMatrices(camera.projectionMatrix,space);
   return gpu(scene,camera.position)
  }
  let nv=0,ni=0,ns=0;
  if(night)pixels.fill(0);else [nv,ni]=softSky();
  let eye=camera.position;
  scene.traverseVisible(obj=>{
   const data=obj.data;if(!data)return;
   if(!inView(obj,eye))return;
   // The software rasteriser transforms every vertex. Keep small props
   // near the driver, with progressively longer sightlines for larger
   // models. Facades have their own far versions to maintain the skyline.
   const reach=76+4.6*sphere.radius;
   if(!obj.facade&&sphere.center.distanceToSquared(eye)>reach*reach)return;
   const {v,idx,sh}=data, m=space.multiplyMatrices(cam,obj.matrixWorld).elements,wm=obj.matrixWorld.elements;
   if((nv+v.length/11+4)*7>out.length){let tmp=new Float32Array(out.length*2+v.length);tmp.set(out);out=tmp}
   if(ni+idx.length>indices.length){let tmp=new Uint32Array(indices.length*2+idx.length);tmp.set(indices);indices=tmp}
   if(ns+sh.length>shadows.length){let tmp=new Uint32Array(shadows.length*2+sh.length);tmp.set(shadows);shadows=tmp}
   for(let i=0;i<idx.length;i++)indices[ni++]=nv+idx[i];
   for(let i=0;i<sh.length;i++)shadows[ns++]=nv+sh[i];
   for(let i=0;i<v.length;i+=11){
    const x=v[i],y=v[i+1],z=v[i+2],k=nv++*7;
    out[k]=m[0]*x+m[4]*y+m[8]*z+m[12];out[k+1]=m[1]*x+m[5]*y+m[9]*z+m[13];
    const d=out[k+2]=m[3]*x+m[7]*y+m[11]*z+m[15];
    let r=v[i+6],g=v[i+7],b=v[i+8],spec=v[i+9];
    const district=spec>=10&&spec<=12;
    if(district)spec=.025;
    if(backdrop?.atlantic&&spec>3.7&&spec<3.9)spec=0;
    if(spec>=0){
     const u=v[i+3],a=district?0:v[i+4],w=v[i+5],
      nx=wm[0]*u+wm[4]*a+wm[8]*w,ny=wm[1]*u+wm[5]*a+wm[9]*w,nz=wm[2]*u+wm[6]*a+wm[10]*w;
     const sun=Math.max(0,nx*.46+ny*.81-nz*.36),l=.75+.16*ny+.32*sun;
     let shine=0,rim=0;
     if(spec>.001&&d<32){
      const ex=eye.x-(wm[0]*x+wm[4]*y+wm[8]*z+wm[12]),ey=eye.y-(wm[1]*x+wm[5]*y+wm[9]*z+wm[13]),ez=eye.z-(wm[2]*x+wm[6]*y+wm[10]*z+wm[14]);
      const inv=1/Math.sqrt(ex*ex+ey*ey+ez*ez+.00001),facing=Math.abs((ex*nx+ey*ny+ez*nz)*inv);
      const refl=(2*sun*facing-(ex*.46+ey*.81-ez*.36)*inv);
      const edge=Math.max(0,1-facing);
      rim=edge*edge*(.4+Math.max(0,ny))*(25+spec*85);
      shine=255*spec*(refl>.72?Math.pow(Math.min(1,refl),22):0)+rim;
     }
     r=r*l+shine;g=g*(l+.015)+shine+rim*.13;b=b*(.91+.11*ny+.12*sun)+shine+rim*.32+4;
    }
    if(night){
     let height=wm[1]*x+wm[5]*y+wm[9]*z+wm[13];
     if(backdrop?.atlantic&&spec>3.7&&spec<3.9)spec=0;
     if(spec>=0){r*=.79;g*=.79;b*=.98}
     if(spec< -1.15){
      let dx=wm[0]*x+wm[4]*y+wm[8]*z+wm[12]-beam[0],dz=wm[2]*x+wm[6]*y+wm[10]*z+wm[14]-beam[1];
      let along=dx*beam[2]+dz*beam[3],side=Math.abs(dx*beam[3]-dz*beam[2]);
      let lit=clamp((along-1)/2)*clamp((24-along)/18)*clamp(1.3-Math.abs(side-1)/(.95+Math.max(along,0)*.35));
      let grit=10*Math.sin(dx*133+dz*828);
      r+=lit*83+grit;g+=lit*81+grit;b+=lit*61+grit;
     }
     let mist=1-Math.exp(-Math.max(0,d-6)*.023),fall=clamp(height/14);
     r+=(62-22*fall-r)*mist+flash*68*(.34+mist);
     g+=(83-56*fall-g)*mist+flash*109*(.34+mist);
     b+=(128-48*fall-b)*mist+flash*157*(.34+mist);
    }
    if(spec>=0&&backdrop?.cinemaLighting){const a=backdrop.cinemaLighting;r*=1-.61*a;g*=1-.54*a;b*=1-.38*a}
    let fog=night?0:clamp((d-20)/210);fog*=1.28-.38*fog;
    if(mountain)fog=Math.min(.92,1-Math.exp(-Math.max(0,d-24)*.0045));
    if(backdrop?.city)fog=(spec>-.97&&spec<-.92||spec>-.9&&spec<-.86||spec< -1.37&&spec> -1.5)?0:Math.min(.91,Math.max(0,d-43)*.0022);
    if(backdrop?.lava)fog=Math.min(.78,Math.max(0,d-55)*.00103);
    out[k+3]=clamp(r+(mist[0]-r)*fog,0,255);out[k+4]=clamp(g+(mist[1]-g)*fog,0,255);out[k+5]=clamp(b+(mist[2]-b)*fog,0,255);
    let alpha=district?1:v[i+10];
    if(!night&&alpha===1){
     if(spec< -1.37&&spec> -1.5)alpha=252;
     else if(spec< -1.12&&spec> -1.3)alpha=254;
     else if((spec>-.97&&spec<-.92)||(spec< -1.06&&spec> -1.12))alpha=253;
     else if(spec>-.9&&spec<-.86&&mountain===5)alpha=251
    }
    out[k+6]=alpha;
   }
  });
  {depth.fill(0);soft(nv,indices,ni,shadows,ns,eye);ctx.putImageData(img,0,0)}
 }
 // The fallback runs when a browser has disabled WebGL. Evaluate the
 // moving sky on a coarse lattice, then use the existing scan converter
 // to interpolate it. Rays come from the camera, including bank and pitch.
 function softSky(){
   const m=rays.elements;
   const columns=Math.min(116,Math.ceil(W/7)),rows=Math.min(53,Math.ceil(H/7));
   const dusk=backdrop?.night||0,moon=mountain===2;
   const sunHeight=.235-.12*warmth,invSun=1/Math.hypot(east,sunHeight,north);
   const mix=(a,b,t)=>a+t*(b-a),clear=1-dusk*.65;
   function noise(x,y){
     const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j;
     const u=(i&255)*4,v=(i+1&255)*4,f=(j&255)*1024+1,g=(j+1&255)*1024+1;
     return mix(mix(grain[f+u],grain[f+v],a),mix(grain[g+u],grain[g+v],a),b)/255
   }
   let index=0,k=0;
   for(let j=0;j<=rows;j++)for(let i=0;i<=columns;i++){
     const u=2*i/columns-1,v=1-2*j/rows;
     const x=u*m[0]+v*m[4]+m[8]+m[12],y=u*m[1]+v*m[5]+m[9]+m[13],z=u*m[2]+v*m[6]+m[10]+m[14];
     const inv=1/Math.sqrt(x*x+y*y+z*z),h=Math.max(0,y*inv);
     const t=clamp(h*5),knee=clamp((h-.12)*2.22);
     let r=mix(mix(mist[0],middle[0],t),high[0],knee);
     let g=mix(mix(mist[1],middle[1],t),high[1],knee);
     let b=mix(mix(mist[2],middle[2],t),high[2],knee);
     if(moon&&h>0){
       // The lightweight renderer uses the same world-space directions as
       // the shader, keeping the planets fixed in the sky as the kart turns.
       const rx=x*inv,rz=z*inv,a=rx*82+rz*69,f=h*82+rz*125;
       const density=noise(a,f)*.7+noise(a*3.4,f*3.4)*.3;
       const band=h+rx*.32-.199+.24*(density-.5);
       const dust=Math.exp(-Math.abs(band)*6)*clamp((density-.19)*1.7);
       const stellar=Math.max(0,(noise(a*2.9,f*3.9)-.773)*530);
       const blue=clamp(.5+band*3);
       r+=(110-95*blue)*dust+stellar;g+=(18+59*blue)*dust+stellar;b+=153*dust+stellar;
       const earth=rz<0;
       const ex=earth?(rx*.842-rz*.539)/.159:(-rx*.863-rz*.505)/.134;
       const ey=earth?(h*.975+rx*.119+rz*.186)/.159:(h*.974+rx*.115-rz*.195)/.134;
       if(Math.abs(ex)<2.6&&Math.abs(ey)<2&&Math.abs(rz)>.39){
        const dist=Math.sqrt(ex*ex+ey*ey);
        if(earth&&dist<1.32){
         const rim=clamp(1-Math.abs(dist-1)*4);
         if(dist<1){
          const lit=.31+.66*clamp(.68+.72*ex+.32*ey),p=noise(ex*34+clock*.22,ey*24);
          const cloud=clamp((noise(ex*50,ey*42+17)-.47)*5),land=clamp((p-.49)*9);
          r=mix(8+47*land,238,cloud)*lit;
          g=mix(94+47*land,248,cloud)*lit;
          b=mix(210-105*land,255,cloud)*lit
         }
         r+=23*rim;g+=91*rim;b+=182*rim
        }else if(!earth){
         const sx=.93*ex+.367*ey,sy=.93*ey-.367*ex;
         const ring=Math.sqrt(sx*sx+sy*sy*17.64);
         if(dist<1){
          const light=.3+.55*clamp(.69-.95*sx),stripe=.52+.3*Math.sin(sy*19);
          r=251*light;g=(91+121*stripe)*light;b=(72+63*stripe)*light
         }
         if((dist>=1||sy<0)&&ring>1.24&&ring<2.38){
          const glow=.64+.15*Math.cos(21*ring);
          r=mix(r,255,glow);g=mix(g,193,glow);b=mix(b,131,glow)
         }
        }
       }
     }
     if(h>0&&!moon){
       const scale=inv*8.8/(h+.103),a=x*scale+clock*.343,f=z*scale-clock*.098;
       const bank=noise(a,f),fluff=noise(3.34*a-clock*.26,3.34*f+clock*.12);
       const field=bank+.36*(fluff-.5);
       const cover=clamp((field-threshold+.026)*8)*clamp(h*9.2)*clear;
       const shade=clamp((field-threshold)*4.2)*62;
       const d=Math.max(0,1-(x*east+y*sunHeight+z*north)*inv*invSun);
       const light=(31*Math.exp(-11*d)+111*Math.exp(-190*d)+199*clamp((.00125-d)*2100))*(1-.83*cover)*clear;
       r=mix(r,255-shade,cover)+light;
       g=mix(g,252-shade*.77-54*warmth,cover)+light*.86;
       b=mix(b,246-shade*.47-89*warmth,cover)+light*.63;
     }
     out[k++]=650*u;out[k++]=650*v;out[k++]=650;
     out[k++]=Math.min(255,r);out[k++]=Math.min(255,g);out[k++]=Math.min(255,b);out[k++]=1;
     if(i&&j){
       const d=j*(columns+1)+i,a=d-columns-2;
       indices[index++]=a;indices[index++]=a+1;indices[index++]=d;
       indices[index++]=a;indices[index++]=d;indices[index++]=d-1
     }
   }
   return [k/7,index]
 }
 // Reconstruct world position from the reciprocal depth buffer, only for
 // the nearest visible ground texels. Material tags occupy the otherwise
 // opaque alpha byte until this pass, before the translucent layers.
 function tintPixel(i,tag,shift){
   const col=pixels[i],type=col>>>24;
   if(type===255||type===0)return;
   // Each pixel must be opaque even on the edge of a material. Check
   // its own channels before applying a packed RGB change.
   const overflow=((col&255)+shift|((col>>8)&255)+shift|((col>>16)&255)+shift)&~255;
   pixels[i]=0xff000000|(tag===type&&!overflow?col+shift*65793:col)
 }
 function surfacePass(eye){
   const m=rays.elements;
   const dx=2*m[0]/W,dz=2*m[2]/W;
   const x0=m[8]+m[12]-m[0]+.5*dx,z0=m[10]+m[14]-m[2]+.5*dz;
   // Group adjacent pixels in pairs to keep the fallback light on
   // large canvases. Skip sky, buildings, translucent faces and cars.
   const wind=clock*3|0,drift=clock*1.4|0;
   for(let y=0;y<H;y+=2){
     const v=1-(2*y+1)/H;
     const u=x0+v*m[4],w=z0+v*m[6],end=y+1<H?W:0;
     for(let i=y*W,j=0;j<W;i+=2,j+=2){
       const type=pixels[i]>>>24;
       const dist=type===255||type===0?Infinity:1/depth[i];
       let delta=0;
       if(dist<115){
         const wx=eye.x+(u+j*dx)*dist,wz=eye.z+(w+j*dz)*dist;
         if(type===252){
           const a=grain[4*((wz*13+wind&255)*256+(wx*2-clock&255))+1];
           const b=grain[4*((wx*8-drift&255)*256+(wz*4+clock*2&255))+2];
           delta=(a-115)*.27+(b-123)*.17+(b>196&&a>149?54:0)
         }else{
           const key=4*((wz*43&255)*256+(wx*43&255));
           const coarse=4*((wz*3&255)*256+(wx*3&255));
           delta=(grain[key]-128)*.049+(grain[key+1]-128)*.084+(grain[coarse+1]-128)*(type===254?.091:.231);
           if(type===251&&dist<25){
             const row=wz*1.57,p=wx*.86+(Math.floor(row)&1)*.5;
             if(p-Math.floor(p)<.064||row-Math.floor(row)<.073)delta-=17
           }
         }
         if(dist>35)delta*=.0125*(115-dist)
       }
       const shift=delta|0;
       tintPixel(i,type,shift);
       if(j+1<W)tintPixel(i+1,type,shift);
       if(end){
         tintPixel(i+W,type,shift);
         if(j+1<W)tintPixel(i+W+1,type,shift)
       }
     }
   }
 }
 // Software projection. Clip against the near plane, then scan-convert with reciprocal depth.
 function soft(nv,idx,ni,sh,ns,eye){
  const v=out;
  function project(k){
   let iz=1/v[k+2];v[k]=(1+v[k]*iz)*W*.5;v[k+1]=(1-v[k+1]*iz)*H*.5;v[k+2]=iz
  }
  for(let i=0;i<nv*7;i+=7)if(v[i+2]>=.05)project(i);else v[i+2]-=1;
  function intersect(i,j,k){
   const iz=v[i+2],z=1/iz,t=(.05-z)/(v[j+2]+1-z);
   v[k]=((v[i]/W*2-1)*z)*(1-t)+v[j]*t;v[k+1]=((1-v[i+1]/H*2)*z)*(1-t)+v[j+1]*t;v[k+2]=.05;
   for(let l=3;l<7;l++)v[k+l]=v[i+l]*(1-t)+v[j+l]*t;project(k);return k;
  }
  function triangle(a,b,c,blend){
   if(v[b+1]<v[a+1]){let t=a;a=b;b=t}
   if(v[c+1]<v[a+1]){let t=a;a=c;c=t}
   if(v[c+1]<v[b+1]){let t=b;b=c;c=t}
   const mark=v[a+6]>250?v[a+6]<<24:0xff000000;
   const x=v[a],y=v[a+1],dx=v[c]-x,dy=v[c+1]-y,bx=v[b]-x,by=v[b+1]-y;
   const first=Math.max(0,Math.ceil(y-.5)),last=Math.min(H,Math.ceil(v[c+1]-.5));
   if(first>=last||Math.max(x,v[b],v[c])<0||Math.min(x,v[b],v[c])>=W)return;
   const det=bx*dy-by*dx;if(Math.abs(det)<.0001)return;
   const X=dy/det,Y=-by/det,U=-dx/det,L=bx/det;
   const dz=v[b+2]-v[a+2],ez=v[c+2]-v[a+2],dr=v[b+3]-v[a+3],er=v[c+3]-v[a+3],dg=v[b+4]-v[a+4],eg=v[c+4]-v[a+4],db=v[b+5]-v[a+5],eb=v[c+5]-v[a+5],da=v[b+6]-v[a+6],ea=v[c+6]-v[a+6];
   const iz=dz*X+ez*Y,ir=dr*X+er*Y,ig=dg*X+eg*Y,ib=db*X+eb*Y,ia=da*X+ea*Y;
   for(let row=first;row<last;row++){
    let h=row+.5-y,x0=x+h*dx/dy,x1=h<by?x+h*bx/by:v[b]+(h-by)*(dx-bx)/(dy-by);
    let start=Math.max(0,Math.ceil(Math.min(x0,x1)-.5)),end=Math.min(W,Math.ceil(Math.max(x0,x1)-.5));
    if(end<=start)continue;
    const f=(start+.5-x)*X+h*U,s=(start+.5-x)*Y+h*L;
    let z=v[a+2]+dz*f+ez*s,r=v[a+3]+dr*f+er*s,g=v[a+4]+dg*f+eg*s,bl=v[a+5]+db*f+eb*s,alpha=v[a+6]+da*f+ea*s;
    let i=row*W+start,stop=row*W+end;
    if(blend){
     for(;i<stop;i++,z+=iz,alpha+=ia)if(z>depth[i]){
      const col=pixels[i],m=1-alpha;
      pixels[i]=0xff000000|((col&255)*m+16*alpha)|((((col>>8)&255)*m+19*alpha)<<8)|((((col>>16)&255)*m+49*alpha)<<16);
     }
    }else for(;i<stop;i++,z+=iz,r+=ir,g+=ig,bl+=ib)if(z>depth[i]){
      depth[i]=z;pixels[i]=mark|r|(g<<8)|(bl<<16);
    }
   }
  }
  const k=nv*7;
  for(let pass=0;pass<2;pass++){
   if(pass&&!night)surfacePass(eye);
   let arr=pass?sh:idx,N=pass?ns:ni;
   for(let i=0;i<N;i+=3){
    let a=arr[i]*7,b=arr[i+1]*7,c=arr[i+2]*7;
    let mask=(v[a+2]>0?1:0)|(v[b+2]>0?2:0)|(v[c+2]>0?4:0);
    if(mask===7){triangle(a,b,c,pass);continue}if(!mask)continue;
    if(mask===2||mask===5){let t=b;b=a;a=t}
    if(mask===4||mask===3){let t=c;c=a;a=t}
    if(v[a+2]>0)triangle(a,intersect(a,b,k),intersect(a,c,k+7),pass);
    else{intersect(b,a,k);intersect(c,a,k+7);triangle(k,b,c,pass);triangle(k,c,k+7,pass)}
   }
  }
 }
 return {draw,resize,hardware:!!gpu};
}
