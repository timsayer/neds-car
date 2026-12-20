"""Original fantasy revellers based on the CC0 MakeHuman head mesh.
No film or game character models, actor likenesses, or film textures are used."""
import bpy, math, random, os, sys
from mathutils import Vector
from math import pi,sin,cos,sqrt
from collections import defaultdict
random.seed(137)
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
OUT=os.path.join(ROOT,'public/models');os.makedirs(OUT,exist_ok=True)
# Load only anatomical head polygons from MakeHuman CC0 source.
verts=[];faces=[];jaw=[];g=''
for line in open(os.path.join(ROOT,'tools/assets/makehuman-base.obj')):
 t=line.split()
 if not t:continue
 if t[0]=='v':verts.append(tuple(map(float,t[1:4])))
 elif t[0]=='g':g=t[1]
 elif t[0]=='f' and g=='body':
  ids=[int(s.split('/')[0])-1 for s in t[1:]]
  floor=min(verts[i][1] for i in ids)
  if floor>6.47:faces.append(ids)
  elif floor>6.04:jaw.append(ids)
headids=sorted(set(i for f in faces for i in f));ind={i:j for j,i in enumerate(headids)};headfaces=[[ind[i] for i in f] for f in faces]
def color(h):
 a=tuple(int(h[i:i+2],16)/255 for i in (0,2,4))
 return tuple(c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4 for c in a)
def mat(n,h,rough=.82,metal=0,em=0):
 m=bpy.data.materials.get(n) or bpy.data.materials.new(n);rgb=color(h);m.diffuse_color=(*rgb,1);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*rgb,1);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal
 if em:p.inputs['Emission Color'].default_value=(*rgb,1);p.inputs['Emission Strength'].default_value=em
 return m
def empty(n,p=None,at=(0,0,0)):
 o=bpy.data.objects.new(n,None);bpy.context.collection.objects.link(o);o.parent=p;o.location=at;return o
def geo(n,vs,fs,m,p,smooth=True):
 me=bpy.data.meshes.new(n);me.from_pydata(vs,[],fs);me.update();o=bpy.data.objects.new(n,me);bpy.context.collection.objects.link(o);o.parent=p;o.data.materials.append(m)
 for f in me.polygons:f.use_smooth=smooth
 return o
def sphere(p,at,scale,m,n=12,rings=8):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=n,ring_count=rings);o=bpy.context.object;o.parent=p;o.location=at;o.scale=scale;o.data.materials.append(m)
 for f in o.data.polygons:f.use_smooth=True
 return o
def tube(p,points,radii,m,n=9):
 # tapered swept cross sections along a curved strand. Supports clothing, hair and wood.
 vs=[];fs=[]
 for j,P in enumerate(points):
  P=Vector(P);D=(Vector(points[min(j+1,len(points)-1)])-Vector(points[max(0,j-1)])).normalized()
  ref=Vector((0,0,1)) if abs(D.z)<.9 else Vector((1,0,0));U=D.cross(ref).normalized();V=D.cross(U).normalized()
  r=radii[j] if isinstance(radii,(list,tuple)) else radii
  for i in range(n):
   a=2*pi*i/n;vs.append(tuple(P+r*(cos(a)*U+sin(a)*V)))
  if j:
   for i in range(n):
    a=(j-1)*n+i;b=(j-1)*n+(i+1)%n;fs.append((a,b,b+n,a+n))
 fs.append(tuple(reversed(range(n))));fs.append(tuple(range((len(points)-1)*n,len(points)*n)))
 return geo('swept',vs,fs,m,p)
def garment(p,profiles,m,n=24,fold=.0,closed=True):
 # A gently pleated fabric shell, independently tailored at each ring.
 vs=[];fs=[]
 for j,(z,rx,ry,cy) in enumerate(profiles):
  for i in range(n):
   a=2*pi*i/n;w=1+fold*(sin(a*7+j*.52)+.34*cos(a*11-j*.46));vs.append((rx*cos(a)*w,cy+ry*sin(a)*w,z+.006*sin(a*5)*fold*10))
  if j:
   for i in range(n):
    a=(j-1)*n+i;b=(j-1)*n+(i+1)%n;fs.append((a,b,b+n,a+n))
 if closed:fs+=[tuple(range(n-1,-1,-1)),tuple(range((len(profiles)-1)*n,len(profiles)*n))]
 return geo('cloth',vs,fs,m,p)
def box(p,at,size,m):
 bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.parent=p;o.location=at;o.scale=size;o.data.materials.append(m);return o
def disc(p,at,rx,ry,thick,m):
 return garment(p,[(at[2]-thick/2,rx,ry,at[1]),(at[2]+thick/2,rx,ry,at[1])],m,32,.015)
def rowan_face(p,hair,eye):
 # All coordinates are relative to the rigid Head joint. The old eye centre
 # lay behind the cheek. Follow the face curve and dome each eye outwards.
 ivory=mat('Warm sclera','FFF7E2');lash=mat('Lid line','512724')
 rim=mat('Limbal ring','132620');pupil=mat('Deep pupils','100E19')
 glint=mat('Catchlight','FFFFFF');brow=mat('Chestnut brow','652416')
 shade=mat('Chestnut lowlight','7F311E');shine=mat('Copper curls','AE5029')
 lips=mat('Lower lip','B96550');mouth=mat('Smile','4F1E20');teeth=mat('Cream teeth','FFEFCE')
 for side in [-1,1]:
  cx=side*.053;cz=.127
  def front(x,z):
   return .170-4.32*x*x+.015*(1-((x-cx)/.041)**2-((z-cz)/.032)**2)
  def patch(label,material,x0,z0,w,h,lift,almond=False,n=24):
   # Curved concentric patches keep pupil, iris and catchlight on the same
   # surface at profile angles. Winding faces the viewer along local -Y.
   vs=[(x0,-front(x0,z0)-lift,z0)];fs=[]
   for j in range(1,5):
    for i in range(n):
     a=i*2*pi/n;t=j*.25;dx=cos(a)*t;dz=sin(a)*t
     if almond: dz=dz*(1-.29*dx*dx)+.045*side*dx+.07*dx*dx
     x=x0+w*dx;z=z0+h*dz
     vs.append((x,-front(x,z)-lift,z))
     k=1+(j-1)*n;i0=k+i;i1=k+(i+1)%n
     fs.append((0,i0,i1) if j==1 else (i0-n,i0,i1,i1-n))
   geo(label,vs,fs,material,p)
  patch('Raised lid',lash,cx,cz+.001,.041,.029,.0005,True)
  patch('Sclera',ivory,cx,cz,.038,.024,.002,True)
  x=cx-.0015*side
  patch('Iris edge',rim,x,cz+.001,.021,.023,.0036)
  patch('Iris',eye,x,cz+.001,.018,.020,.0052)
  patch('Pupil',pupil,x,cz+.001,.0135,.017,.0067)
  patch('Catchlight',glint,x-.006,cz+.011,.0052,.0056,.0085,n=12)
  # Brows arch clear of the eyes at all angles. Vary the lift a little.
  lift=.004 if side<0 else -.003
  tube(p,[(side*x,-(.177-4.1*x*x),z+lift) for x,z in
   [(.016,.172),(.031,.181),(.051,.184),(.071,.18),(.088,.168),(.097,.161)]],
   [.005,.009,.010,.009,.005,.001],brow,10)
  # Trimmed sideburns and a curled forelock leave the eyebrows exposed.
  for x,y,z,r in [(.113,.078,.203,.027),(.12,.063,.18,.021),(.124,.054,.16,.015),
                   (.09,.112,.232,.03),(.066,.143,.243,.025)]:
   sphere(p,(side*x,-y,z),(r,.85*r,1.27*r),hair,12,8)
  # Root the moustache just under the nose and curl the tips upward.
  path=[(.002,.190,.038),(.017,.189,.041),(.036,.177,.039),
        (.055,.165,.037),(.074,.152,.038),(.088,.14,.048),(.09,.13,.058)]
  tube(p,[(side*x,-y,z) for x,y,z in path],[.006,.013,.014,.012,.008,.005,.001],shade,12)
  tube(p,[(side*x,-y-.008,z+.005) for x,y,z in path[:-1]],[.001,.006,.007,.006,.003,.0005],shine,10)
 # A crescent of teeth above a deeper smile. This sits over the original
 # lip seam, with the corners raised to meet the cheeks.
 def smile_band(label,m,width,top,bottom,offset):
  vs=[];fs=[]
  for j in range(25):
   x=width*(j-12)/12;t=(x/width)**2
   bend=.022*t
   y=.191-10*x*x+offset
   for k,z in enumerate([bottom,(bottom+top)/2,top]):
    vs.append((x,-y-.002*(k==1)*(1-t),z*(1-t)+bend))
    if j and k:
     a=j*3+k
     fs.append((a-4,a-1,a,a-3))
  geo(label,vs,fs,m,p)
 smile_band('Lip line',lips,.055,.025,-.012,.0)
 smile_band('Smile',mouth,.054,.024,-.005,.004)
 smile_band('Grin',teeth,.045,.023,.012,.007)
 for x,y,z in [(-.028,.16,.246),(-.005,.164,.236),(.017,.166,.241),(.032,.158,.25)]:
  sphere(p,(x,-y,z),(.029,.023,.031),hair,13,9)

def build_head(p,skin,skinlight,hair,white,eye,expressive=False):
 # MakeHuman head retains the actual anatomical features and topology.
 f=.165
 # Adapt shape to character archetypes, not to any actor likeness.
 vs=[]
 ids,polys=headids,headfaces
 if expressive:
  ids=sorted(set(headids).union(i for f in jaw for i in f))
  mapping={i:j for j,i in enumerate(ids)}
  polys=[[mapping[i] for i in f] for f in faces+jaw]
 for i in ids:
  x,y,z=verts[i];xx=x*f*.98;zz=(y-6.55)*f;yy=-(z-.48)*f
  if expressive and yy<-.09:
   # Lift the cheeks and the corners of the mouth under the curled tips.
   yy-=.009*math.exp(-((abs(xx)-.071)/.042)**2-((zz-.078)/.03)**2)
   zz+=.011*math.exp(-((abs(xx)-.047)/.022)**2-((zz-.01)/.03)**2)
  vs.append((xx,yy,zz))
 o=geo('AnatomicalHead',vs,polys,skin,p)
 if expressive:
  rowan_face(p,hair,eye)
 else:
  # Two inset eyes with iris/pupil and eyelids, actual head geometry supplies nose and lips.
  for s in [-1,1]:
   x=s*.308*f;z=(7.285-6.55)*f;y=-(1.23-.48)*f
   sphere(p,(x,y,z),(.026,.024,.019),white,12,8)
   sphere(p,(x,y-.019,z),(.010,.006,.012),eye,12,8)
   sphere(p,(x,y-.024,z),(.0048,.003,.0062),mat('Pupil','201C19'),10,6)
   tube(p,[(x-.026,y-.002,z+.027),(x,y-.011,z+.035),(x+.027,y+.001,z+.027)],[.005,.008,.004],hair,7)
   # carefully subtle eyelid edge
   tube(p,[(x-.024,y-.003,z+.002),(x,y-.020,z+.017),(x+.023,y-.003,z+.002)],[.0025,.004,.0025],skinlight,6)
 # Hair cap and irregular curls or long layered locks.
 sphere(p,(0,.018,.237),(.157,.153,.118),hair,20,12)

 for j in range(48):
   a=random.uniform(0,2*pi);z=random.uniform(.22,.332)
   factor=max(.3,sqrt(max(0,1-((z-.23)/.135)**2)))
   # Taller curl at back and ears; leave the brow uncovered.
   x=.144*factor*cos(a);y=.129*factor*sin(a)+.016
   if y<-.06 and z<.26:continue
   r=random.uniform(.025,.044)
   s2=sphere(p,(x,y,z),(r,r*.85,r*1.07),hair,9,6);s2.rotation_euler=(random.random(),random.random(),random.random())
def range_random(a,b):return random.uniform(a,b)
def make_character(name,coat_rgb,vest_rgb,cloak_rgb,hair_rgb,skin_rgb,eye_rgb,stocky=False):
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 root=empty('RigRoot');torso=empty('Torso',root,(0,0,.76))
 skin=mat(name+' skin',skin_rgb,.68);skinlight=mat(name+' eyelid',skin_rgb,.8)
 hair=mat(name+'_hair_'+hair_rgb,hair_rgb,.81);white=mat('Eye ivory','D7D0C5',.34);eye=mat(name+' iris',eye_rgb,.34)
 coat=mat(name+' woven coat',coat_rgb);vest=mat(name+' waistcoat',vest_rgb);cloak=mat(name+' wool cloak',cloak_rgb);linen=mat('Linen','CEBDA2');leather=mat('Brown leather','49362B');gold=mat('Bronze buttons','B18A48',.43,.52);black=mat('Charcoal cloth','332B28')
 sw=1.12 if stocky else 1.0
 # Torso: tailored waistcoat with rolled lapels, shirt opening and fabric folds.
 garment(torso,[(-.19,.205*sw,.125,0),(-.04,.216*sw,.133,0),(.13,.235*sw,.132,0),(.24,.208*sw,.11,0),(.31,.105,.075,0)],coat,28,.034)
 panel=garment(torso,[(-.18,.162*sw,.134,-.013),(-.04,.175*sw,.144,-.015),(.13,.182*sw,.146,-.014),(.24,.134,.118,-.020)],vest,24,.03)
 # Narrow shaped V-neck insert and lapels.
 geo('Linen shirt', [(-.077,-.15,.245),(.077,-.15,.245),(.041,-.165,.055),(-.04,-.165,.055)],[(0,1,2,3)],linen,torso,False)
 for s in [-1,1]:
  geo('Lapel',[(s*.08,-.142,.26),(s*.16,-.15,.17),(s*.065,-.182,.038),(s*.025,-.166,.17)],[(0,1,2,3)],coat,torso,False)
  for i in range(4):sphere(torso,(s*.055,-.162,-.12+i*.075),(.012,.008,.012),gold,10,6)
 # Belt hem and pouch
 garment(torso,[(-.15,.223*sw,.136,0),(-.095,.224*sw,.139,0)],leather,24,.012)
 box(torso,(0,-.145,-.122),(.065,.022,.046),gold)
 if name=='rowan':
  garment(torso,[(-.34,.26,.161,.015),(-.24,.249,.165,.012),(-.15,.209,.146,0)],coat,28,.05)
  garment(torso,[(-.34,.261,.165,.015),(-.305,.266,.174,.012)],gold,30,.044)
  garment(torso,[(.221,.155,.129,0),(.27,.152,.12,-.01),(.332,.119,.09,0)],cloak,30,.09)
  for side in [-1,1]:
   tube(torso,[(.05*side,-.119,.23),(.085*side,-.186,.16),(.084*side,-.167,.031)],[.038,.025,.014],cloak,9)
  # Split leather satchel with a brass catch.
  box(torso,(-.225,-.084,-.17),(.122,.152,.134),leather)
  sphere(torso,(-.225,-.176,-.15),(.028,.012,.022),gold)
 else:
  skirt=empty('Skirt',root,(0,0,.642))
  garment(skirt,[(-.56,.399,.33,0),(-.51,.367,.302,.016),(-.36,.311,.246,.008),(-.17,.29,.212,0),(0,.222,.158,0)],coat,48,.074)
  for z,w,d in [(-.544,.411,.34),(-.483,.372,.302),(-.078,.268,.202)]:
   garment(skirt,[(z,w,d,0),(z+.023,w-.006,d-.006,0)],gold,48,.071)
  for i in range(18):
   a=2*pi*i/18
   sphere(skirt,(.366*sin(a),.308*cos(a),-.42),(.018,.018,.024),linen)
  garment(torso,[(-.158,.245,.164,0),(-.08,.244,.158,0)],cloak,30,.049)
  sphere(torso,(.023,-.165,-.094),(.063,.029,.061),gold,14,9)
  garment(torso,[(.197,.241,.151,0),(.271,.252,.148,0),(.296,.124,.111,0)],linen,34,.038)
 sphere(torso,(.11,-.13,.19),(.025,.012,.025),gold,12,8)
 # neck collar, visible anatomical face and hair
 head=empty('Head',torso,(0,0,.353 if name=='rowan' else .30))
 if name=='rowan':head.scale=(1.12,1.12,1.12)
 garment(head,[(-.04,.068,.067,0),(.085,.066,.069,0)],skin,16)
 build_head(head,skin,skinlight,hair,white,eye,expressive=name=='rowan')
 if name=='rowan':
  cap=empty('Beret',head,(0,0,.29));cap.rotation_euler=(.02,.19,.03)
  garment(cap,[(-.027,.166,.158,0),(.024,.219,.206,.01),(.086,.192,.178,.012),(.126,.094,.088,.012),(.132,.002,.003,.012)],cloak,31,.029)
  garment(cap,[(-.021,.172,.17,0),(.001,.184,.176,.008)],gold,32,.01)
  sphere(cap,(-.116,-.16,.032),(.035,.021,.034),gold)
 else:
  sphere(head,(0,.093,.357),(.124,.125,.118),hair,17,13)
  for j in range(16):
   a=2*pi*j/16;x=.159*sin(a);y=.15*cos(a)+.018
   sphere(head,(x,y,.288),(.035,.034,.027),cloak if j%3 else gold)
   if j%2==0:
    for k in range(5):
     sphere(head,(x+.023*sin(2*pi*k/5),y+.024*cos(2*pi*k/5),.307),(.018,.018,.015),linen,8,5)
    sphere(head,(x,y,.314),(.014,.016,.015),gold)
  for s in [-1,1]:
   for i in range(9):
    sphere(head,(s*(.136+.017*sin(i*2.1)),.02+.023*cos(2*i),.22-i*.029),(.034,.046,.039),hair)
   sphere(head,(s*.146,-.024,.084),(.013,.017,.031),gold)
 # Separate shoulder and elbow pivots for convincing gesture animation.
 for s,k in [(-1,'L'),(1,'R')]:
  arm=empty('UpperArm'+k,torso,(s*.205*sw,0,.20))
  sleeveProf=[(-.24,.083,.071,0),(-.17,.093,.080,0),(-.03,.102,.092,0),(.035,.079,.079,0)]
  garment(arm,sleeveProf,linen if name=="iris" else coat,20,.055)
  fore=empty('Forearm'+k,arm,(0,0,-.224));garment(fore,[(-.216,.053,.049,0),(-.16,.072,.067,0),(-.03,.080,.075,0),(.018,.079,.069,0)],coat,18,.05)
  garment(fore,[(-.232,.056,.052,0),(-.189,.057,.053,0)],linen,18)
  hand=empty('Hand'+k,fore,(0,0,-.232));sphere(hand,(0,-.004,-.043),(.042,.025,.065),skin,12,8)
  for j in range(4):tube(hand,[(-.026+j*.017,-.009,-.058),(-.027+j*.017,-.01,-.105),(-.024+j*.017,-.021,-.119)],[.009,.009,.005],skin,6)
  tube(hand,[(s*.033,-.003,-.037),(s*.052,-.014,-.058),(s*.047,-.022,-.079)],[.012,.01,.007],skin,6)
 # Legs and feet: tapered trousers, ankle cuffs, articulated knees.
 for s,k in [(-1,'L'),(1,'R')]:
  hip=empty('Thigh'+k,root,(s*.106*sw,0,.53))
  garment(hip,[(-.235,.095,.094,0),(-.12,.108,.107,0),(0,.111,.108,0)],black,18,.045)
  shin=empty('Shin'+k,hip,(0,0,-.215));garment(shin,[(-.20,.062,.063,0),(-.105,.082,.08,0),(.017,.090,.088,0)],black,18,.044)
  garment(shin,[(-.247,.077,.078,0),(-.068,.093,.088,0),(-.05,.094,.087,0)],leather,17,.035)
  sphere(shin,(0,-.054,-.25),(.089,.151,.062),leather,16,8)
  box(shin,(0,-.094,-.116),(.059,.012,.032),gold)
 # Combine parts by parent/material for substantially fewer draw calls, preserve articulation.
 groups=defaultdict(list)
 for o in bpy.context.scene.objects:
  if o.type=='MESH' and o.parent and len(o.data.materials)==1:groups[(o.parent.name,o.data.materials[0].name)].append(o)
 for (parent,material),objs in groups.items():
  if len(objs)<2:continue
  bpy.ops.object.select_all(action='DESELECT')
  for o in objs:o.select_set(True)
  bpy.context.view_layer.objects.active=objs[0];bpy.ops.object.join();objs[0].name=parent+'_'+material
 bpy.ops.object.select_all(action='SELECT')
 bpy.ops.export_scene.gltf(filepath=os.path.join(OUT,name+'.glb'),export_format='GLB',export_apply=True,export_yup=True)

make_character('rowan','B9362E','F3C674','32624C','9F4427','D59872','4D6930',stocky=True)
if not os.getenv('ROWAN_ONLY'):
 make_character('iris','078883','26736E','E99537','3B1D2F','AB7153','724439')
