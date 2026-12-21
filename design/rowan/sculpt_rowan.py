"""Blender 4.x: native editable sculpt surfaces, baked to mobile mesh/vertex pigments.
Run blender -b -P sculpt_rowan.py -- output-directory
All design original; Y-up/+Z forward at export. No texture dependency.
"""
import bpy, math, random, base64, struct, json, os, sys
from mathutils import Vector, noise
from math import sin,cos,pi,sqrt,exp
OUT=sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else os.path.dirname(__file__)
os.makedirs(OUT,exist_ok=True)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
random.seed(241)
def mix(a,b,t):return tuple(a[i]*(1-t)+b[i]*t for i in range(3))
def clamp(v,a=0,b=1):return max(a,min(b,v))
def rgb(n):return ((n>>16)&255,(n>>8)&255,n&255)
def pigment(base,p,rough=13,large=7):
    n=noise.noise_vector(Vector(p)*58)[0]
    m=noise.noise_vector(Vector(p)*8)[2]
    return tuple(int(clamp(c+n*rough+m*large,0,255)) for c in base)
def gauss(x,y,cx,cy,wx,hy):return exp(-((x-cx)/wx)**2-((y-cy)/hy)**2)
class Sculpt:
 def __init__(self,name):self.name=name;self.v=[];self.f=[];self.c=[]
 def add(self,p,c):self.v.append(tuple(p));self.c.append(tuple(round(clamp(v,0,255)) for v in c));return len(self.v)-1
 def ringgrid(self,fn,rows,cols,cap=True):
    ii=[]
    for i in range(rows+1):
      row=[]
      for j in range(cols):
        p,c=fn(i/rows,2*pi*j/cols);row.append(self.add(p,c))
      ii.append(row)
    for i in range(rows):
      for j in range(cols):
        k=(j+1)%cols;self.f.extend([(ii[i][j],ii[i][k],ii[i+1][k]),(ii[i][j],ii[i+1][k],ii[i+1][j])])
    if cap:
      for row,flip in [(ii[0],True),(ii[-1],False)]:
        p=tuple(sum(self.v[i][k] for i in row)/len(row) for k in range(3));q=self.add(p,self.c[row[0]])
        for j in range(cols):self.f.append((q,row[(j+1)%cols],row[j]) if flip else (q,row[j],row[(j+1)%cols]))
 def clothpatch(self,fn,rows,cols,thickness=.007,depthaxis=(0,0,1)):
    # Thin, double-sided textile shell with sewn edges.
    layers=[]
    for side in (0,1):
      grid=[]
      for i in range(rows+1):
        row=[]
        for j in range(cols+1):
          p,c=fn(i/rows,j/cols)
          p=Vector(p)-Vector(depthaxis)*thickness*side if not callable(depthaxis) else Vector(p)-Vector(depthaxis(i/rows,j/cols))*thickness*side
          row.append(self.add(p,c if side==0 else mix(c,(42,49,42),.18)))
        grid.append(row)
      layers.append(grid)
      for i in range(rows):
        for j in range(cols):
          a,b,c,d=grid[i][j],grid[i][j+1],grid[i+1][j+1],grid[i+1][j]
          self.f.extend([(a,b,c),(a,c,d)] if side==0 else [(a,c,b),(a,d,c)])
    a,b=layers
    edge=[(0,j) for j in range(cols+1)]+[(i,cols) for i in range(1,rows+1)]+[(rows,j) for j in range(cols-1,-1,-1)]+[(i,0) for i in range(rows-1,0,-1)]
    for k in range(len(edge)):
      i,j=edge[k];m,n=edge[(k+1)%len(edge)];self.f.extend([(a[i][j],a[m][n],b[m][n]),(a[i][j],b[m][n],b[i][j])])
 def ellipsoid(self,center,scale,base,rows=12,cols=20,deform=None):
    def fn(t,a):
      b=pi*t;u=sin(b);x=center[0]+scale[0]*u*cos(a);y=center[1]+scale[1]*cos(b);z=center[2]+scale[2]*u*sin(a)
      p=(x,y,z);p=deform(p,t,a) if deform else p
      return p,pigment(base,p)
    self.ringgrid(fn,rows,cols,False)
 def lock(self,start,end,amp,phase,width,depth,base,steps=10,sides=7,seed=0,bulge=0):
    # Tapered, flowing ribbon-like volumetric lock with irregular embedded highlights.
    vx=end[0]-start[0];vy=end[1]-start[1];vz=end[2]-start[2]
    def center(t):
      env=sin(pi*t);return Vector((start[0]+vx*t+amp*sin(t*pi*3+phase)*env,start[1]+vy*t,start[2]+vz*t+bulge*env+amp*.72*sin(t*pi*4+phase+.6)*env))
    def fn(t,a):
      p=center(t);d=(center(min(1,t+.006))-center(max(0,t-.006))).normalized()
      side=Vector((0,0,1)).cross(d).normalized();normal=d.cross(side).normalized()
      envelope=max(.018,(sin(pi*(.08+.92*t))**.75)*(1-.58*t))
      cross=1+.13*cos(a*3+phase)+.06*sin(t*12+a*2)
      v=p+side*(cos(a)*width*envelope*cross)+normal*(sin(a)*depth*envelope*cross)
      c=mix(base,(172,128,86),max(0,cos(a*3.0+phase+t*.8))*.14)
      c=mix(c,(62,39,24),.10+.10*sin(t*pi*3+phase)**2)
      return v,pigment(c,v,10,8)
    self.ringgrid(fn,steps,sides)
 def build(self):
    # Transform from game coordinates to Blender's Z-up and create an editable smooth mesh.
    m=bpy.data.meshes.new(self.name);m.from_pydata([(x,-z,y) for x,y,z in self.v],[],self.f);m.update()
    ob=bpy.data.objects.new(self.name,m);bpy.context.collection.objects.link(ob)
    for p in m.polygons:p.use_smooth=True
    # Recalculate consistent outward normals in mesh edit mode.
    bpy.context.view_layer.objects.active=ob;ob.select_set(True);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT');ob.select_set(False);m.update()
    ca=m.color_attributes.new(name='Woodland pigment',type='BYTE_COLOR',domain='POINT')
    for i,c in enumerate(self.c):ca.data[i].color_srgb=(*(v/255 for v in c),1)
    mat=bpy.data.materials.new(self.name+' / natural material');mat.use_nodes=True
    nd=mat.node_tree.nodes;links=mat.node_tree.links;bs=nd.get('Principled BSDF');bs.inputs['Roughness'].default_value=.87
    vc=nd.new('ShaderNodeVertexColor');vc.layer_name=ca.name;links.new(vc.outputs['Color'],bs.inputs['Base Color'])
    m.materials.append(mat);m.calc_loop_triangles()
    pos=[];norm=[];cols=[];idx=[]
    for i,v in enumerate(m.vertices):
      p=(v.co.x,v.co.z,-v.co.y);n=(v.normal.x,v.normal.z,-v.normal.y)
      pos.extend(round(clamp(x,-3.99,3.99)*8192) for x in p);norm.extend(round(clamp(x,-1,1)*127) for x in n);cols.extend(self.c[i])
    for t in m.loop_triangles:idx.extend(t.vertices)
    assert len(m.vertices)<65536
    b64=lambda fmt,data:base64.b64encode(struct.pack('<'+fmt*len(data),*data)).decode()
    print(self.name,len(m.vertices),len(idx)//3)
    return {'p':b64('h',pos),'n':b64('b',norm),'c':b64('B',cols),'i':b64('H',idx),'vertices':len(m.vertices),'triangles':len(idx)//3}
# Face sculpt: eye sockets, cheekbones, nasolabial shape, integrated nose bridge.
face=Sculpt('face')
def face_sculpt(p,t,a):
 x,y,z=p
 front=clamp(z/.12)
 if front>0:
    sockets=sum(gauss(x,y,s*.112,.124,.071,.053) for s in [-1,1])
    cheeks=sum(gauss(x,y,s*.176,.008,.08,.064) for s in [-1,1])
    bridge=.043*gauss(x,y,0,.118,.048,.115)
    nose=.079*gauss(x,y,0,.025,.077,.053)
    mouth=.029*gauss(x,y,0,-.074,.135,.086)
    smile_y=-.068+.034*(x/.112)**2
    mouth-=.019*exp(-((x/.109)**6)-((y-smile_y)/.021)**2)
    z+=front*(-.027*sockets+.021*cheeks+bridge+nose+mouth)
    # Weathered skin and asymmetry lightly sculpted, never dirt spots painted on the eye.
    z+=front*.003*sin(x*51+y*29)*cos(y*54-x*13)
 return (x,y,z)
face.ellipsoid((0,.075,0),(.299,.352,.269),rgb(0xc58b6d),46,64,face_sculpt)
# Vertex pigmentation over face: rosy ridges, weathering, creases and sun variation.
for i,(x,y,z) in enumerate(face.v):
 t=clamp(z/.19);r=gauss(x,y,0,.018,.079,.09)+sum(gauss(x,y,s*.18,.015,.083,.073) for s in [-1,1])
 c=mix(face.c[i],rgb(0xb77659),clamp(r*t*.45))
 shade=sum(gauss(x,y,s*.112,.13,.075,.06) for s in [-1,1])
 c=mix(c,rgb(0x8f6552),clamp(shade*t*.38))
 face.c[i]=tuple(round(k) for k in c)
for s in [-1,1]:
 face.ellipsoid((s*.29,.068,-.005),(.064,.095,.046),rgb(0xbd8466),12,16)
 face.ellipsoid((s*.319,.061,.029),(.023,.061,.018),rgb(0x9f6555),8,12)
# All lip, tooth and moustache geometry follows the same facial surface equation.
def skin_z(x,y):
 z=.269*sqrt(max(.0005,1-(x/.299)**2-((y-.075)/.352)**2))
 return face_sculpt((x,y,z),0,0)[2]
mouth=Sculpt('smile')
def smile_bounds(u):
 x=.113*u
 mid=-.069+.034*u*u
 h=sqrt(max(0,1-u*u))
 return x,mid+.020*h,mid-.027*h
# A flattened, recessed mouth cavity with dark interior colour and raised, attached lips.
def mouth_surface(t,u):
 x,top,bot=smile_bounds(2*u-1);y=top*(1-t)+bot*t
 p=(x,y,skin_z(x,y)+.002)
 return p,pigment(rgb(0x48251e),p,4,3)
mouth.clothpatch(mouth_surface,7,28,.002)
for lower in (False,True):
 def lip(t,a,lower=lower):
  u=2*t-1;x,top,bot=smile_bounds(u);h=sqrt(max(.001,1-u*u))
  y=bot if lower else top
  y+=h*cos(a)*(.012 if lower else .010)
  z=skin_z(x,y)+h*(.004+.009*sin(a))
  p=(x,y,z);return p,pigment(rgb(0xb47762 if lower else 0x9c5c4b),p,7,4)
 mouth.ringgrid(lip,30,8)
# Top teeth, shaped to the smile rather than a detached white tube.
def teeth(t,u):
 x=.086*(2*u-1);_,top,bot=smile_bounds(x/.113)
 y=top-.009-t*.014*sqrt(max(0,1-(x/.092)**2))
 p=(x,y,skin_z(x,y)+.007)
 shade=.05+.09*(abs(sin(u*8*pi))<.12)
 return p,tuple(round(v) for v in mix(rgb(0xe6d7bd),rgb(0x99816c),shade))
mouth.clothpatch(teeth,3,28,.003)
# A little pink lower inner lip/tongue, kept inside the opening.
def inner(t,u):
 x=.064*(2*u-1);_,top,bot=smile_bounds(x/.113)
 y=bot+.007+t*.009*sqrt(max(0,1-(x/.065)**2))
 p=(x,y,skin_z(x,y)+.0035);return p,pigment(rgb(0x9a5f55),p,3,3)
mouth.clothpatch(inner,3,20,.002)
# Nostrils projected directly onto the nose.
for side in [-1,1]:
 def nostril(t,a,side=side):
  x=side*.046+.0135*t*cos(a);y=.004+.006*t*sin(a)
  p=(x,y,skin_z(x,y)+.0015);return p,rgb(0x78483a)
 mouth.ringgrid(nostril,4,18,False)
# Flowing wood-dweller beard. Broad near jaw, irregular narrow twisted tips at chest.
beard=Sculpt('beard')
def beardbody(t,a):
 # A variable pear-shaped volume. The opening stays below the smile.
 y=-.155-.60*t
 w=(.266*(sin(pi*(.22+.78*t))**.60)+.012)*(1-.20*t)
 x=w*cos(a)+.018*sin(4*t)
 z=.165+.043*sin(pi*t)-.019*t+(.102+.021*sin(pi*t))*sin(a)
 # Natural ridged locks and changing outline
 x+=.013*sin(7*a+t*9)*sin(pi*t);z+=.015*sin(11*a-t*8)*sin(pi*t)
 if t<.22:y+=.13*abs(cos(a))*(1-t/.22)
 c=pigment(rgb(0x584030),(x,y,z),18,12)
 return (x,y,z),c
beard.ringgrid(beardbody,23,38)
rng=random.Random(81)
# Primary wavy sculpted tresses from sideburns and lower lip, with layered varied pigments.
for i in range(35):
 a=pi*(.025+.95*i/34)
 x=.256*cos(a);side=abs(cos(a));y=-.171+.171*side**1.6+rng.uniform(-.010,.011);z=min(.29,skin_z(x,y)+.022)
 start=(x,y,z)
 end=(x*.53+rng.uniform(-.043,.043),-.57-.085*(1-side)+rng.uniform(-.064,.052),.247+.067*sin(a)+rng.uniform(-.013,.042))
 base=mix(rgb(0x563928),rgb(0x976c47),rng.random()*.68)
 if i%9==0:base=mix(base,rgb(0xb3a38a),.46)
 amp=rng.uniform(.014,.036);phase=rng.uniform(0,2*pi);width=rng.uniform(.028,.042);depth=rng.uniform(.018,.027);bulge=.08+.047*sin(a)
 beard.lock(start,end,amp,phase,width,depth,base,12,8,bulge=bulge)
 # Two fine relief strands tracing every other lock. The colour and geometry
 # follow the underlying wave; visible at game distance without hair cards.
 if i%2==0:
    for j in [-1,1]:
      shift=.009*j;st=(start[0]+shift,start[1]-.018,start[2]+.014);en=(end[0]+shift,end[1]+.014,end[2]+.013)
      strand=mix(base,rgb(0x35261d) if j<0 else rgb(0xba8d62),.40)
      beard.lock(st,en,amp,phase,.0045,.0038,strand,9,5,bulge=bulge+.021)
# Fine tapered stray locks, directional detail readable in the native engine and at roadside scale.
for i in range(55):
 a=rng.uniform(.11,pi-.11);x=cos(a)*rng.uniform(.18,.255);z=.219+sin(a)*rng.uniform(.105,.139)
 start=(x,rng.uniform(-.27,-.175),z)
 end=(x*.50+rng.uniform(-.055,.055),rng.uniform(-.73,-.43),z-.005+rng.uniform(-.018,.035))
 base=mix(rgb(0x64452f),rgb(0xa77e51),rng.random()*.52)
 if i%7==0:base=mix(base,rgb(0xb8b1a0),.48)
 beard.lock(start,end,rng.uniform(.008,.022),rng.uniform(0,pi*2),rng.uniform(.006,.012),rng.uniform(.004,.009),base,8,5,bulge=.092+.028*sin(a))
# Full cheek beard: grow the sideburns down and forward across the cheekbones.
# Each curved patch follows the exact sculpted facial surface, with fine tapered
# locks crossing it and overlapping the longer beard instead of visibly stopping at the jaw.
def cheek_z(x,y):
 z=.269*sqrt(max(.005,1-(x/.299)**2-((y-.075)/.352)**2))
 return face_sculpt((x,y,z),0,0)[2]
def cheek_top(u):
 return -.070+.274*u**.78
for side in [-1,1]:
 def cheek(t,u):
    x=side*(.135+.148*u)
    top=cheek_top(u)+.010*sin(19*u+side)
    y=top*(1-t)+(-.245+.020*sin(u*pi))*t
    z=cheek_z(x,y)+.006+.022*sin(pi*t)*(1-.23*u)
    z+=.004*sin(47*u+t*10)*sin(pi*t)
    p=(x,y,z)
    c=pigment(mix(rgb(0x5a3827),rgb(0x9b6e4a),.20+.17*sin(24*u+t*13)),p,9,8)
    return p,tuple(round(v) for v in c)
 beard.clothpatch(cheek,12,20,.007)
 for k in range(19):
    u=(k+.4)/19
    x=side*(.139+.146*u);y=cheek_top(u)-rng.uniform(.01,.04)
    z=cheek_z(x,y)+.013
    end=(side*(.145+.105*u)+rng.uniform(-.014,.014),-.23-rng.uniform(.01,.128),.265+.054*(1-u)+rng.uniform(-.01,.015))
    base=mix(rgb(0x563925),rgb(0xa17d52),rng.random()*.58)
    if k%8==0:base=mix(base,rgb(0x9c8f7b),.45)
    beard.lock((x,y,z),end,rng.uniform(.010,.020),rng.uniform(0,pi*2),rng.uniform(.012,.021),rng.uniform(.008,.013),base,9,5,bulge=.034+.014*(1-u))
 # Small, irregular feathering along the sideburn edges.
 for k in range(12):
    u=(k+.2)/12;x=side*(.169+.114*u);y=cheek_top((abs(x)-.135)/.148)-.014
    z=cheek_z(x,y)+.009
    beard.lock((x,y,z),(x-side*.02,y-.087,z+.033),.006,k*.81,.006,.004,rgb(0x826043),6,5,bulge=.015)
# Chin growth: hair starts immediately below the lower lip, with a gently
# scalloped edge, then feeds into the long beard. The grin remains unobscured.
def chin_growth(t,u):
 x=(2*u-1)*.145
 top=-.118+.030*(abs(2*u-1)**1.6)+.004*sin(u*33)
 y=top*(1-t)+(-.247+.013*cos(u*pi*2))*t
 z=skin_z(x,y)+.008+.052*sin(pi*t*.7)+.006*sin(37*u+t*10)*t
 p=(x,y,z);return p,pigment(rgb(0x624331),p,11,9)
beard.clothpatch(chin_growth,13,30,.009)
for j in range(29):
 u=(j+.5)/29;x=(2*u-1)*.145
 y=-.122+.030*(abs(2*u-1)**1.6)+rng.uniform(-.003,.005)
 z=skin_z(x,y)+.010
 end=(x*.80+rng.uniform(-.016,.016),-.32-rng.uniform(.01,.12),.276+rng.uniform(-.02,.023))
 base=mix(rgb(0x63432e),rgb(0xa07851),rng.random()*.57)
 beard.lock((x,y,z),end,.010+rng.random()*.01,rng.uniform(0,2*pi),.014+rng.random()*.012,.010,base,9,6,bulge=.055)
# Moustache shaped as separately swept tapered strands, leaving an open smile visible.
for side in [-1,1]:
 for j in range(10):
    x=.017+j*.0056;y=-.022-j*.0013
    xe=.116+j*.005;ye=-.028-j*.0032
    beard.lock((side*x,y,skin_z(x,y)+.008),(side*xe,ye,skin_z(xe,ye)+.010),.003,j*.8,.008,.005,mix(rgb(0x60422e),rgb(0xa88157),j/13),8,6,bulge=.008)
# Hair behind and beside head: a woodland-weathered mane, not round curls.
hair=Sculpt('hair')
hair.ellipsoid((0,.17,-.123),(.302,.30,.207),rgb(0x65442f),16,28)
for i in range(32):
 a=pi+(i/31)*pi # side-to-side across back
 x=.277*cos(a);z=.235*sin(a)
 start=(x,.265+rng.uniform(-.06,.03),z)
 end=(x*1.05+rng.uniform(-.025,.025),-.225+rng.uniform(-.05,.085),z-.045)
 hair.lock(start,end,rng.uniform(.02,.041),rng.uniform(0,pi*2),rng.uniform(.039,.06),rng.uniform(.023,.035),mix(rgb(0x68452d),rgb(0x9d6a44),rng.random()*.6),10,7)
for s in [-1,1]:
 for i in range(6):
    hair.lock((s*(.267+i*.003),.265,.047-i*.026),(s*(.30+i*.004),-.10-i*.014,.014-i*.025),.022,i*.9,.035,.028,rgb(0x805536),9,7)
# Broad hand-shaped felt woodland hat. Original moss-brown crown with lopsided dipped brim.
hat=Sculpt('hat')
def brim(t,a):
 r=.288+.34*t
 x=r*cos(a)*(1+.045*sin(3*a))
 z=r*.82*sin(a)*(1+.045*cos(4*a))
 y=.326+.035*cos(a)-.012*sin(a)+t*(.065*sin(a*2+.5)-.018*sin(a)+.036*cos(a*3+.2))
 # Slouched edge and weave mottling.
 y+=.020*sin(7*a+.4)*t*t+.024*cos(3*a)*t
 c=pigment(mix(rgb(0x514b35),rgb(0x746c48),.27+.16*sin(a*4)),(x,y,z),17,12)
 if t>.91:c=mix(c,rgb(0x4c402c),.27)
 return (x,y,z),tuple(round(i) for i in c)
# Upper and underside layers with linked rim thickness.
for offset in [0,-.021]:
 def layer(t,a,off=offset):
    (x,y,z),c=brim(t,a);return (x,y+off,z),c if off==0 else tuple(round(v*.89) for v in c)
 hat.ringgrid(layer,10,64,False)
# Round rim edging follows the irregular silhouette.
def rim(t,a):
 (x,y,z),c=brim(1,a)
 ang=pi*2*t
 return (x+cos(a)*.009*cos(ang),y-.010+.012*sin(ang),z+sin(a)*.009*cos(ang)),pigment(rgb(0x554730),(x,y,z),10,6)
hat.ringgrid(rim,6,64,False)
def crown(t,a):
 # Broad low crown, pinched and bent off-centre; deliberately not a pointed wizard hat.
 y=.326+.284*t
 r=.339*(1-.16*t-.84*t**5)
 x=r*cos(a)-.095*t+.016*sin(3*a+t*2)*sin(pi*t);z=.81*r*sin(a)-.021*t
 y+=.022*cos(a)*(1-t)+.019*sin(2*a)*sin(pi*t)+.02*cos(a*2)*t
 c=pigment(rgb(0x5b5840),(x,y,z),20,13)
 return (x,y,z),c
hat.ringgrid(crown,20,48)
# Wrapped leather band: organic and weathered.
def band(t,a):
 r=.341-.009*t
 p=(r*cos(a)-.005*t,.342+.071*t+.019*cos(a),r*.81*sin(a))
 return p,pigment(rgb(0x4c392b),p,12,8)
hat.ringgrid(band,4,48,False)
# Original sprig of dried beech leaves, geometrically serrated/tapered with central spine.
for j in range(3):
 start=(.27,.415,-.04+j*.035);end=(.39+j*.018,.45+.063*j,.015+j*.02)
 hat.lock(start,end,.011,j*.4,.012,.01,rgb(0x756047),6,6)
 for k in range(2):
    origin=Vector((.31+.035*k+j*.015,.44+j*.045+k*.025,-.01+j*.035))
    direction=Vector((.085,.06 if k else .094,.044*(1 if k else -1)));tip=origin+direction
    # Thin double-sided sculpted leaf
    def dried(t,a,origin=origin,direction=direction,j=j):
      w=sin(pi*t)*(.028-.003*j)*(1+.14*sin(13*t*pi))
      side=Vector((-.7,.65,.15));v=origin+direction*t+side*(w*cos(a))+Vector((0,0,.004*sin(a)*sin(pi*t)))
      return v,pigment(rgb(0x9e8950),v,13,10)
    hat.ringgrid(dried,8,6)
# A fitted upper coat with softer shoulders, weathered wool and an open long hem.
coat=Sculpt('coat')
profile=[(-.225,.421),(-.15,.435),(.03,.411),(.21,.415),(.35,.435),(.46,.389),(.53,.31),(.58,.205),(.61,.035)]
def interp(t):
 y=profile[0][0]+(profile[-1][0]-profile[0][0])*t
 for (a,ra),(b,rb) in zip(profile,profile[1:]):
  if y<=b:return y,ra+(rb-ra)*(y-a)/(b-a)
 return y,.015
def wool(t,a):
 y,r=interp(t)
 wrinkle=.012*sin(9*a+t*4)+.007*sin(15*a-t*9)
 x=(r+wrinkle)*cos(a);z=(r+wrinkle)*.73*sin(a)
 z+=.066*exp(-((y+.015)/.23)**2)*max(0,sin(a))**2
 z+=.011*sin(8*a+t*13)*sin(pi*t)
 p=(x,y,z);base=rgb(0x305e5e);c=pigment(base,p,15,13)
 c=mix(c,rgb(0x68817b),.14*max(0,(t-.6)/.4))
 return p,tuple(round(v) for v in c)
coat.ringgrid(wool,30,56)
# Long two-piece hanging coat skirt. It opens in the front and has an overlapping
# rear vent; the hem is uneven, flared, and rippled like cloth rather than a cylinder.
tails=[]
for side,name in [(1,'coat_tail_R'),(-1,'coat_tail_L')]:
 obj=Sculpt(name)
 def drape(t,u,side=side):
    frontgap=.15+.50*t**.8
    backgap=-.045+.125*t
    a=(pi/2-frontgap)*(1-u)+(-pi/2+backgap)*u
    flare=.425+.135*t+.024*sin(pi*t)
    wrinkle=(.012+.041*t**1.25)*sin(u*7*pi+t*.85+side*.4)+.008*sin(u*13*pi-t*4.6)
    r=flare+wrinkle
    x=side*r*cos(a)
    z=r*.80*sin(a)-.019*t
    length=.50+.14*sin(pi*u)**.8+.045*cos(u*2*pi+.5*side)
    y=-t*length+.045*t*t*sin(u*8*pi+side*.7)
    # A slightly curled front edge and hem catch light like folded fabric.
    z+=.025*t*sin(u*3*pi)*sin(pi*t)+.019*t**4*cos(u*8*pi)
    p=(x,y,z)
    c=pigment(rgb(0x315b5c),p,14,11)
    c=mix(c,rgb(0x405548),.16*t)
    c=mix(c,rgb(0x234344),.14*max(0,-wrinkle/.05))
    if min(u,1-u)<.022 or t>.95:c=mix(c,rgb(0x827b59),.42)
    return p,tuple(round(v) for v in c)
 def outward(t,u,side=side):
    a=(pi/2-(.15+.50*t**.8))*(1-u)+(-pi/2+(-.045+.125*t))*u
    return (side*cos(a),0,sin(a))
 obj.clothpatch(drape,20,32,.013,outward)
 tails.append(obj)
# Front waistcoat sewn to the upper torso, softly folded instead of an isolated oval.
vest=Sculpt('vest')
def vestfront(t,u):
 y=.43-.59*t
 width=.128+.105*sin(pi*t*.82)
 x=(2*u-1)*width
 _,r=interp(clamp((y-profile[0][0])/(profile[-1][0]-profile[0][0])))
 a=sqrt(max(.01,1-(x/(r+.02))**2))
 z=(r+.026)*.73*a+.066*exp(-((y+.015)/.23)**2)*a*a+.025+.007*sin(u*4*pi+t*4)
 p=(x,y,z);c=pigment(rgb(0x9b5e3b),p,15,9)
 if min(u,1-u)<.045:c=mix(c,rgb(0x785037),.5)
 return p,tuple(round(v) for v in c)
vest.clothpatch(vestfront,15,14,.011)
# Flexible, loose lapels, their overlapping front edge actually hangs off the jacket.
lapels=Sculpt('lapels')
for side in [-1,1]:
 def lapel(t,u,side=side):
    y=.48-.62*t+.025*sin(u*pi)
    inner=.253-.10*sin(t*pi*.7)
    x=side*(inner+(.08+.036*sin(pi*t))*(u-.5))
    _,r=interp(clamp((y-profile[0][0])/(profile[-1][0]-profile[0][0])))
    a=sqrt(max(.01,1-(x/(r+.02))**2))
    z=(r+.028)*.73*a+.066*exp(-((y+.015)/.23)**2)*a*a+.043+.011*sin(pi*t)+.013*(1-u)
    p=(x,y,z);c=pigment(rgb(0x456a69),p,13,9)
    if u<.07:c=mix(c,rgb(0x93825e),.48)
    return p,tuple(round(v) for v in c)
 lapels.clothpatch(lapel,16,10,.010)
# Scarf cloth is a drooping, asymmetric ribbon with subtle folds.
scarf=Sculpt('scarf_tail')
def scarfcloth(t,u):
 w=.060+.026*t
 x=.065*t+.032*sin(pi*t)+(2*u-1)*w
 y=-.435*t+.018*t*t*sin(u*pi*2)
 z=.012+.06*sin(pi*t)+.025*sin(3*pi*u+t*4)
 p=(x,y,z);c=pigment(rgb(0x69515f),p,12,10)
 if t>.92:c=mix(c,rgb(0x8e6876),.35)
 return p,tuple(round(v) for v in c)
scarf.clothpatch(scarfcloth,16,12,.009)
# Sleeves: soft gathered shoulder and larger open, irregular sleeve cuffs.
def sleeve(name,top,bottom,upper):
 obj=Sculpt(name)
 def folded(t,a,inside=False):
  y=top*(1-t)+bottom*t
  if upper:r=.11+.037*sin(pi*t*.83);r*=.63+.37*min(1,t*4)
  else:r=.105+.048*t+.029*t**2
  crease=(.010*sin(5*a+t*7)+.008*sin(3*a-t*13))*sin(pi*t*.95)
  x=(r+crease)*cos(a);z=(r+crease)*.92*sin(a)
  y+=.012*sin(a*3+t)*sin(pi*t)+(.023*sin(a*2+.6)+.013*cos(5*a))*t**4
  if inside:x*=.92;z*=.92;y+=.006
  p=(x,y,z);c=pigment(rgb(0x345d60),p,15,10)
  c=mix(c,rgb(0x273e42),max(0,crease/.022)*.16)
  if not upper and t>.92:c=mix(c,rgb(0x7f7456),.30)
  if inside:c=mix(c,rgb(0x233b3a),.25)
  return p,tuple(round(v) for v in c)
 if upper:obj.ringgrid(folded,20,32)
 else:
    # Folded fabric with connected inside and outside, open at the hand.
    for inside in [False,True]:
      obj.ringgrid(lambda t,a,inside=inside:folded(t,a,inside),15,28,False)
    # Stitch perimeters into one watertight sleeve shell.
    n=16*28
    for start in (0,15*28):
      for j in range(28):
        a=start+j;b=start+(j+1)%28;obj.f.extend([(a,b,b+n),(a,b+n,a+n)])
 return obj
upper=sleeve('upper_sleeve',.038,-.345,True)
fore=sleeve('fore_sleeve',.057,-.313,False)
# Tailored trousers: a substantial pelvis/seat connecting both hip sockets.
# Local origin at the hip joint. The curved crotch sits below the hip line.
pantsbase=rgb(0x695a45)
pelvis=Sculpt('pelvis')
def pelvis_shape(t,a):
 y=.185-.305*t
 r=.31+.035*sin(pi*t)-.14*t**3
 x=r*cos(a)
 z=(.206+.030*sin(pi*t)-.088*t**3)*sin(a)+.018
 # A low rounded central crotch curves upward at each side to meet thigh roots.
 y-=.056*t**4*(sin(a)**2)
 z+=.006*sin(7*a+t*10)*sin(pi*t)
 x+=.006*sin(9*a-t*4)*sin(pi*t)
 p=(x,y,z);c=pigment(pantsbase,p,11,10)
 return p,c
pelvis.ringgrid(pelvis_shape,22,40)
# A stitched fly and central seam formed on the surface, not separate geometry.
for i,(x,y,z) in enumerate(pelvis.v):
 if z>.16:
  f=exp(-((x-.014)/.009)**2)*exp(-((y+.035)/.105)**2)
  pelvis.c[i]=tuple(round(v) for v in mix(pelvis.c[i],rgb(0x463b31),.38*f))
def legmesh(name,profile,base,rows=20,cols=24):
 obj=Sculpt(name)
 def section(t,a):
  y=profile[0][0]+(profile[-1][0]-profile[0][0])*t
  for (ya,ra,da,za),(yb,rb,db,zb) in zip(profile,profile[1:]):
   if y>=yb:
    u=(ya-y)/(ya-yb);r=ra+(rb-ra)*u;d=da+(db-da)*u;z0=za+(zb-za)*u;break
  else:r,d,z0=profile[-1][1:]
  fold=(.004+ .005*exp(-((t-.80)/.17)**2))*sin(5*a+t*13)+.004*sin(a*9-t*9)
  p=((r+fold)*cos(a),y,(d+fold)*sin(a)+z0)
  c=pigment(base,p,10,7)
  # A side seam and tonal folds define the long, tapered leg.
  shade=.14*max(0,cos(a*2))**24
  return p,tuple(round(v) for v in mix(c,rgb(0x3c3228),shade))
 obj.ringgrid(section,rows,cols)
 return obj
thigh=legmesh('thigh',[(.10,.115,.105,.004),(.045,.152,.140,.012),(-.06,.149,.141,.01),(-.19,.128,.121,.013),(-.30,.108,.105,.025),(-.39,.101,.103,.018),(-.415,.085,.085,.009)],pantsbase)
shin=legmesh('shin',[(.045,.089,.093,.014),(-.012,.103,.101,.006),(-.09,.113,.109,-.012),(-.20,.100,.098,-.014),(-.30,.084,.084,0),(-.385,.083,.085,.006)],pantsbase)
bootleg=legmesh('bootleg',[(-.09,.112,.117,-.009),(-.13,.115,.113,-.012),(-.21,.101,.103,-.013),(-.30,.092,.093,0),(-.38,.094,.099,.003),(-.42,.102,.104,.009)],rgb(0x785638),20,24)
# Export and preserve a native editable Blender source.
parts=[face,mouth,beard,hair,hat,coat,upper,fore,vest,lapels,scarf,pelvis,thigh,shin,bootleg]+tails;packed={}
for obj in parts:packed[obj.name]=obj.build()
# Save original authored Blender mesh geometry, not a mere render.
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(OUT+'/rowan-woodland-sculpt.blend'))
# Cross-platform ES module, baked normals and pigments for game engine.
with open(OUT+'/rowan-sculpt.mjs','w') as f:
 f.write('// Blender sculpt export: quantized vertices, normals, vertex pigments and triangle indices.\n')
 f.write("import {bodyData} from './rowan-sculpt-body.mjs?v=4';\n")
 f.write('const data={...bodyData,...'+json.dumps({k:v for k,v in packed.items() if k in ('face','smile','beard','hair','hat')},separators=(',',':'))+'};\n')
 f.write("""export function woodlandSculpt(T,name){
 const d=data[name];if(!d)throw new Error('Unknown sculpt '+name);
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const p=bytes(d.p),n=bytes(d.n),c=bytes(d.c),ix=bytes(d.i);
 const v=new DataView(p.buffer),iv=new DataView(ix.buffer);
 const positions=new Float32Array(d.vertices*3),normals=new Float32Array(d.vertices*3),colors=new Array(d.vertices);
 for(let i=0;i<positions.length;i++){positions[i]=v.getInt16(i*2,true)/8192;normals[i]=(n[i]<<24>>24)/127;}
 for(let i=0;i<d.vertices;i++)colors[i]=(c[i*3]<<16)|(c[i*3+1]<<8)|c[i*3+2];
 const indices=new Uint16Array(ix.length/2);for(let i=0;i<indices.length;i++)indices[i]=iv.getUint16(i*2,true);
 const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.BufferAttribute(positions,3));geometry.setAttribute('normal',new T.BufferAttribute(normals,3));geometry.setIndex(new T.BufferAttribute(indices,1));geometry.computeBoundingSphere();
 return {geometry,colors};
}
""")
with open(OUT+'/rowan-sculpt-body.mjs','w') as f:
 f.write('export const bodyData='+json.dumps({k:v for k,v in packed.items() if k not in ('face','smile','beard','hair','hat')},separators=(',',':'))+';\n')
print('Total sculpt tris',sum(x['triangles'] for x in packed.values()))
