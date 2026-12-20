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
verts=[];faces=[];g=''
for line in open(os.path.join(ROOT,'tools/assets/makehuman-base.obj')):
 t=line.split()
 if not t:continue
 if t[0]=='v':verts.append(tuple(map(float,t[1:4])))
 elif t[0]=='g':g=t[1]
 elif t[0]=='f' and g=='body':
  ids=[int(s.split('/')[0])-1 for s in t[1:]]
  if min(verts[i][1] for i in ids)>6.47:faces.append(ids)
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
def build_head(p,skin,skinlight,hair,white,eye,age=False,wizard=False):
 # MakeHuman head retains the actual anatomical features and topology.
 f=.165 if not wizard else .18
 # Adapt shape to character archetypes, not to any actor likeness.
 vs=[]
 for i in headids:
  x,y,z=verts[i];xx=x*f*(1.02 if age else .98);zz=(y-6.55)*f;yy=-(z-.48)*f
  if age:zz*=.97;yy*=1.05
  vs.append((xx,yy,zz))
 o=geo('AnatomicalHead',vs,headfaces,skin,p)
 # Two inset eyes with iris/pupil and eyelids, actual head geometry supplies nose and lips.
 for s in [-1,1]:
  x=s*.308*f;z=(7.285-6.55)*f;y=-(1.23-.48)*f
  sphere(p,(x,y,z),(.026,.024,.019),white,12,8)
  sphere(p,(x,y-.019,z),(.010,.006,.012),eye,12,8)
  sphere(p,(x,y-.024,z),(.0048,.003,.0062),mat('Pupil','201C19'),10,6)
  brow=mat('Eyebrows '+hair.name,hair.name.split('_')[-1] if len(hair.name.split('_')[-1])==6 else '736555')
  tube(p,[(x-.026,y-.002,z+.027),(x,y-.011,z+.035),(x+.027,y+.001,z+.027)],[.005,.008,.004],hair,7)
  # carefully subtle eyelid edge
  tube(p,[(x-.024,y-.003,z+.002),(x,y-.020,z+.017),(x+.023,y-.003,z+.002)],[.0025,.004,.0025],skinlight,6)
 # Hair cap and irregular curls or long layered locks.
 sphere(p,(0,.018,.237),(.157,.153,.118),hair,20,12)
 if wizard:
  for s in [-1,1]:
   for j in range(15):
    x=s*(.105+random.uniform(0,.055));y=range_random(-.045,.065);z=.253-random.uniform(0,.03)
    pts=[(x,y,z),(x+s*.025,y+.01,z-.115),(x+s*.012,y+.013,z-.28),(x+s*.04,y+.040,z-.54+random.uniform(-.03,.04))]
    tube(p,pts,[.022,.026,.020,.007],hair,7)
  beard=mat('Beard silver','B7B8AA');beard2=mat('Beard shade','828480')
  for j in range(42):
   a=(j/41*2-1);x=a*.115;z=.09+.04*abs(a);y=-.15+abs(a)*.02
   pts=[(x,y,z),(x*1.04+random.uniform(-.012,.012),y-.068,z-.10),(x*.84+random.uniform(-.018,.018),y-.106,z-.30),(x*.45+random.uniform(-.022,.022),y-.116,z-.54-random.random()*.10)]
   tube(p,pts,[.012,.018,.015,.002],beard if j%3 else beard2,7)
  for s in [-1,1]:
   tube(p,[(0,-.126,.116),(s*.045,-.160,.093),(s*.090,-.142,.081),(s*.103,-.129,.045)],[.012,.018,.014,.004],beard,8)
 else:
  for j in range(48):
   a=random.uniform(0,2*pi);z=random.uniform(.22,.332)
   factor=max(.3,sqrt(max(0,1-((z-.23)/.135)**2)))
   # Taller curl at back and ears; leave the brow uncovered.
   x=.144*factor*cos(a);y=.129*factor*sin(a)+.016
   if y<-.06 and z<.26:continue
   r=random.uniform(.025,.044)*(1.12 if age else 1)
   s2=sphere(p,(x,y,z),(r,r*.85,r*1.07),hair,9,6);s2.rotation_euler=(random.random(),random.random(),random.random())
def range_random(a,b):return random.uniform(a,b)
def mantle(p,m,n=32,open_front=True):
 vs=[];fs=[];start=-pi/2+.43;end=3*pi/2-.43
 for j,(z,rx,ry,cy) in enumerate([(0.26,.17,.105,0),(.15,.268,.17,.025),(-.12,.30,.23,.04),(-.43,.33,.25,.045),(-.70,.345,.27,.055)]):
  for i in range(n+1):
   a=start+(end-start)*i/n;w=1+.06*sin(a*7+j*.43);vs.append((rx*cos(a)*w,cy+ry*sin(a)*w,z+.012*cos(a*6)))
  if j:
   for i in range(n):
    a=(j-1)*(n+1)+i;b=a+1;fs.append((a,b,b+n+1,a+n+1))
 return geo('DrapedCape',vs,fs,m,p)
def make_character(name,coat_rgb,vest_rgb,cloak_rgb,hair_rgb,skin_rgb,eye_rgb,wizard=False,elder=False,stocky=False,cap=False):
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 root=empty('RigRoot');torso=empty('Torso',root,(0,0,.76 if not wizard else 1.04))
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
 if not wizard:
  garment(torso,[(-.38,.238*sw,.152,.012),(-.19,.207*sw,.129,0)],coat,28,.05)
 else:
  garment(torso,[(-1.0,.38,.27,.06),(-.74,.34,.235,.03),(-.51,.30,.205,.02),(-.32,.24,.162,0),(-.18,.207,.135,0)],coat,36,.07)
  for s in [-1,1]:tube(torso,[(s*.055,-.140,-.11),(s*.072,-.196,-.45),(s*.11,-.24,-.7),(s*.19,-.25,-.96)],[.012,.016,.016,.009],cloak,9)
 cape=empty('Cape',torso,(0,0,.03));mantle(cape,cloak)
 sphere(torso,(.11,-.13,.19),(.025,.012,.025),gold,12,8)
 # neck collar, visible anatomical face and hair
 head=empty('Head',torso,(0,0,.30))
 garment(head,[(-.04,.068,.067,0),(.085,.066,.069,0)],skin,16)
 build_head(head,skin,skinlight,hair,white,eye,elder,wizard)
 if wizard:
  hat=empty('Hat',head,(0,.01,.285))
  brim=garment(hat,[(-.024,.36,.31,0),(-.006,.42,.36,0),(.011,.40,.34,0),(.030,.16,.142,0)],cloak,40,.04)
  # Lopsided tapered crown; simple original silhouette, band and irregular tip.
  garment(hat,[(.008,.165,.144,0),(.056,.151,.125,0),(.15,.122,.103,.01),(.235,.086,.072,.045),(.302,.047,.038,.105),(.325,.012,.01,.17),(.316,.004,.004,.205)],cloak,32,.04)
  garment(hat,[(.023,.166,.145,0),(.067,.158,.139,0)],leather,32,.012)
 elif cap:
  garment(head,[(.245,.16,.145,0),(.28,.169,.148,.005),(.326,.103,.102,.015),(.35,.038,.045,.01)],cloak,24,.02)
 # Separate shoulder and elbow pivots for convincing gesture animation.
 for s,k in [(-1,'L'),(1,'R')]:
  arm=empty('UpperArm'+k,torso,(s*.205*sw,0,.20))
  sleeveProf=[(-.24,.083,.071,0),(-.17,.093,.080,0),(-.03,.102,.092,0),(.035,.079,.079,0)]
  garment(arm,sleeveProf,coat,20,.055)
  fore=empty('Forearm'+k,arm,(0,0,-.224));garment(fore,[(-.216,.053,.049,0),(-.16,.072,.067,0),(-.03,.080,.075,0),(.018,.079,.069,0)],coat,18,.05)
  garment(fore,[(-.232,.056,.052,0),(-.189,.057,.053,0)],linen,18)
  hand=empty('Hand'+k,fore,(0,0,-.232));sphere(hand,(0,-.004,-.043),(.042,.025,.065),skin,12,8)
  for j in range(4):tube(hand,[(-.026+j*.017,-.009,-.058),(-.027+j*.017,-.01,-.105),(-.024+j*.017,-.021,-.119)],[.009,.009,.005],skin,6)
  tube(hand,[(s*.033,-.003,-.037),(s*.052,-.014,-.058),(s*.047,-.022,-.079)],[.012,.01,.007],skin,6)
  if wizard and k=='R':
   # Crooked wooden walking staff, attached to the hand pivot.
   staff=mat('Weathered walnut','65513C',.9)
   tube(hand,[(.10,-.01,-.73),(.10,-.02,-.4),(.07,-.03,.0),(.11,-.04,.54),(.085,-.02,.74),(.11,-.05,.83)],[.021,.023,.027,.032,.026,.013],staff,10)
   for j in range(3):tube(hand,[(.085,-.02,.74),(.05+j*.04,-.02,.81),(.04+j*.055,-.03,.89+j*.025)],[.018,.014,.009],staff,7)
 # Legs and feet: tapered trousers, ankle cuffs, articulated knees.
 for s,k in [(-1,'L'),(1,'R')]:
  hip=empty('Thigh'+k,root,(s*.106*sw,0,.53 if not wizard else .59))
  garment(hip,[(-.235,.095,.094,0),(-.12,.108,.107,0),(0,.111,.108,0)],black,18,.045)
  shin=empty('Shin'+k,hip,(0,0,-.215));garment(shin,[(-.20,.062,.063,0),(-.105,.082,.08,0),(.017,.090,.088,0)],coat if elder else black,18,.044)
  if wizard:
   sphere(shin,(0,-.07,-.23),(.076,.17,.055),leather,16,8)
  else:
   sphere(shin,(0,-.014,-.188),(.062,.062,.070),skin,12,8)
   sphere(shin,(0,-.061,-.248),(.084,.135,.053),skin,16,8)
   for j in range(4):sphere(shin,(-.054+j*.033,-.159,-.25),(.019,.035,.019),skin,8,6)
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
# Distinct original fantasy designs, not the film costumes/actor models.
make_character('grey-wanderer','535C65','717B7B','3E4C54','A4AAA7','AD8269','5B6A76',wizard=True)
if not os.environ.get('WIZARD_ONLY'):make_character('birthday-host','6D4F55','A46535','58434B','C3BCAD','B89073','69765D',elder=True,stocky=True)
if not os.environ.get('WIZARD_ONLY'):make_character('young-traveller','625B42','89543E','345F53','44392F','B18973','557A8D')
if not os.environ.get('WIZARD_ONLY'):make_character('gardener','88734C','B19A6E','6B5F42','AD8757','BD926F','655B45',stocky=True)
if not os.environ.get('WIZARD_ONLY'):make_character('lantern-keeper','596B73','A68C58','6B4A63','786046','B99173','707D70',cap=True)
if not os.environ.get('WIZARD_ONLY'):make_character('fiddler','70534A','85977B','595968','9C6544','A87B5E','717146')
