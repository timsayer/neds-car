import bpy, math, random, os
from mathutils import Vector
from math import sin, cos, pi
random.seed(39)
OUT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../public/models'))
os.makedirs(OUT,exist_ok=True)
def clear():
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
def mat(name, rgb, rough=.82, metal=0, emission=0):
 m=bpy.data.materials.get(name) or bpy.data.materials.new(name);m.diffuse_color=(*rgb,1);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*rgb,1);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal
 if emission: p.inputs['Emission Color'].default_value=(*rgb,1);p.inputs['Emission Strength'].default_value=emission
 return m
stone=[mat('Shale '+str(i), c) for i,c in enumerate([(.27,.26,.22),(.36,.33,.27),(.42,.38,.3),(.2,.21,.19),(.48,.44,.36)])]
wood=[mat('Oak '+str(i),c) for i,c in enumerate([(.18,.078,.033),(.24,.12,.052),(.35,.18,.071),(.12,.05,.02)])]
grass=mat('Turf',(.095,.20,.057),.99);earth=mat('Earth',(.19,.11,.06));plaster=mat('Honey plaster',(.58,.42,.25))
doorcols=[mat('Green paint '+str(i),c,.58) for i,c in enumerate([(.075,.24,.14),(.10,.31,.18),(.085,.27,.13),(.13,.35,.18)])]
trim=mat('Warm copper',(.52,.27,.07),.34,.75);dark=mat('Iron',(.055,.048,.035),.45,.55);glass=mat('Amber lamplight',(1,.48,.11),.26,0,2.4)
cloth=[mat('Canvas '+str(i),c) for i,c in enumerate([(.78,.48,.15),(.56,.12,.095),(.28,.31,.16),(.87,.78,.56),(.16,.28,.31)])]
def setup(obj,m,loc=None,smooth=False):
 if loc:obj.location=loc
 obj.data.materials.append(m)
 if smooth:
  for p in obj.data.polygons:p.use_smooth=True
 return obj
def box(loc,scale,m,bevel=0,rot=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.dimensions=scale;o.rotation_euler.z=rot
 bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);setup(o,m)
 if bevel:
  mod=o.modifiers.new('rounded edges','BEVEL');mod.width=bevel;mod.segments=2
  mod=o.modifiers.new('weighted normals','WEIGHTED_NORMAL')
 return o
def ell(loc,scale,m,segments=16,rings=8):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=segments,ring_count=rings,location=loc)
 o=bpy.context.object;o.scale=scale;return setup(o,m,smooth=True)
def cyl(loc,r,depth,m,vertices=20,axis='z'):
 bpy.ops.mesh.primitive_cylinder_add(vertices=vertices,radius=r,depth=depth,location=loc);o=bpy.context.object
 if axis=='y':o.rotation_euler.x=pi/2
 return setup(o,m,smooth=True)
def rod(a,b,r,m,vertices=8):
 a,b=Vector(a),Vector(b);o=cyl((a+b)/2,r,(b-a).length,m,vertices);o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler();return o
def ring(loc,r,tube,m):
 bpy.ops.mesh.primitive_torus_add(major_segments=48,minor_segments=8,location=loc,major_radius=r,minor_radius=tube,rotation=(pi/2,0,0));return setup(bpy.context.object,m,smooth=True)
def mesh(name,verts,faces,m):
 me=bpy.data.meshes.new(name);me.from_pydata(verts,[],faces);me.update();o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o);setup(o,m);return o
def arch(cx,cy,cz,r,thick,n=19):
 for i in range(n):
  a=2*pi*i/n
  o=box((cx+cos(a)*r,cy,cz+sin(a)*r),(thick,.39,2*pi*r/n*.95),random.choice(stone),.07)
  o.rotation_euler.y=-a
def roundwindow(x,z,r):
 cyl((x,-.47,z),r,.14,glass,32,'y');ring((x,-.59,z),r,.09,wood[1])
 rod((x-r,-.65,z),(x+r,-.65,z),.052,wood[0]);rod((x,-.65,z-r),(x,-.65,z+r),.052,wood[0])
 arch(x,-.42,z,r+.13,.17,13)
def export(name):
 # join by material; preserve visual groups and fast draw calls
 for o in list(bpy.context.scene.objects):
  if o.type=='MESH':
   bpy.context.view_layer.objects.active=o;o.select_set(True)
   for mod in list(o.modifiers):
    try:bpy.ops.object.modifier_apply(modifier=mod.name)
    except:pass
   o.select_set(False)
 for m in list(bpy.data.materials):
  objs=[o for o in bpy.context.scene.objects if o.type=='MESH' and len(o.data.materials)==1 and o.data.materials[0]==m]
  if not objs:continue
  bpy.ops.object.select_all(action='DESELECT')
  for o in objs:o.select_set(True)
  bpy.context.view_layer.objects.active=objs[0];bpy.ops.object.join();objs[0].name=m.name
 bpy.ops.object.select_all(action='SELECT')
 bpy.ops.export_scene.gltf(filepath=os.path.join(OUT,name+'.glb'),export_format='GLB',export_apply=True,export_yup=True)
clear()
# Sunk grass-roof house. Wall follows sloping roof, round door, twin windows, masonry.
rv=[];rf=[]
for j in range(25):
 y=.02+j*9/24
 k=max(.01,math.sqrt(max(0,1-(y/9.1)**2)))
 for i in range(49):
  a=pi*i/48
  rv.append((6.1*k*cos(a),y,.18+4.50*k*sin(a)))
for j in range(24):
 for i in range(48):
  q=j*49+i;rf.append((q,q+49,q+50,q+1))
roof=mesh('sweeping turf roof',rv,rf,grass)
uv=roof.data.uv_layers.new(name='UVMap')
for poly in roof.data.polygons:
 poly.use_smooth=True
 for li in poly.loop_indices:
  co=roof.data.vertices[roof.data.loops[li].vertex_index].co;uv.data[li].uv=((co.x+6)/3,co.y/3)

# Facade is in front of grass roof, lower than profile. Rounded plaster field bordered by actual masonry.
verts=[(-5.5,-.1,0),(-5.5,-.1,1.15)]
for i in range(33):
 a=pi-i*pi/32;verts.append((5.5*cos(a),-.1,1.15+3.1*sin(a)))
verts.append((5.5,-.1,0))
mesh('arched plaster wall',verts,[tuple(range(len(verts)))],plaster)
# better front earth/grass ledge by stone blocks lining facade arch
for i in range(27):
 a=pi*i/26;x=5.5*cos(a);z=1.15+3.1*sin(a)
 o=box((x,-.18,z),(.52,.8,.40),random.choice(stone),.08);o.rotation_euler.y= -math.atan2(3.1*cos(a),-5.5*sin(a))
for side in (-1,1):
 for row in range(3):
  for i in range(5):
   x=side*(2.0+i*.72)+.16*(row%2); box((x,-.28,.20+row*.36),(.69,.56,.34),random.choice(stone),.055)
# circular painted doorway with clipped planks and black seams
cx=0;cz=1.55;r=1.46
cyl((cx,-.41,cz),r+.02,.15,dark,48,'y')
for i in range(12):
 x=-r+(i+.5)*(2*r/12);h=2*math.sqrt(max(0,r*r-x*x))
 box((x,-.52,cz),(.231,.11,h*.985),doorcols[i%4],.024)
ring((0,-.62,cz),r+.025,.12,wood[1]);ring((0,-.75,cz),r-.065,.026,trim)
arch(0,-.31,cz,r+.29,.30,24)
ell((0,-.78,1.55),(.10,.08,.10),trim)
for z in (1.02,2.10):box((-.76,-.66,z),(.82,.08,.10),dark,.02)
roundwindow(-3.38,2.01,.77);roundwindow(3.38,2.01,.77)
# lanterns, threshold, flowerboxes and steps
for x in (-1.94,1.94):
 rod((x,-.35,2.9),(x,-.91,2.9),.05,dark)
 cyl((x,-.86,2.56),.20,.44,glass,6)
 for z in (2.29,2.82):cyl((x,-.86,z),.25,.08,dark,6)
 for dx in (-.15,.15):
  for dy in (-.14,.14):rod((x+dx,-.86+dy,2.33),(x+dx,-.86+dy,2.79),.025,dark)
for i in range(3):box((0,-.94-i*.44,.13-i*.025),(3.35+i*.28,.65,.28-i*.07),random.choice(stone),.08)
for x in (-3.4,3.4):
 box((x,-.76,1.05),(1.65,.68,.3),wood[1],.06)
 for i in range(13):
  xx=x+random.uniform(-.7,.7);yy=-.83+random.uniform(-.23,.23);zz=1.25+random.uniform(0,.28)
  ell((xx,yy,zz),(.14,.16,.16),grass,8,5)
  ell((xx,yy,zz+.15),(.075,.075,.075),random.choice(cloth[:3]),8,4)
# chimney stacks made of staggered stones
for row in range(8):
 for i in range(3):
  for j in range(2):
   box((2.8+(i-1)*.29,2.2+(j-.5)*.40,3.4+row*.28),(.30,.41,.27),random.choice(stone),.025)
box((2.8,2.2,5.65),(1.13,1.04,.18),stone[2],.055);box((2.8,2.2,5.77),(.58,.55,.07),dark,.02)
# tiny secondary roof ventilation
rod((-3.2,1.8,3.2),(-3.2,1.8,4.55),.16,wood[0]);cyl((-3.2,1.8,4.55),.27,.09,dark,12)
export('hill-home')
clear()
# trestle banquet table with stools, barrels, pottery and original table settings
box((0,0,.91),(3.1,1.25,.15),wood[2],.045)
for a in (-1,1):
 for b in (-1,1):rod((a*1.18,b*.46,.08),(a*.98,b*.39,.85),.095,wood[0])
rod((-1.2,0,.35),(1.2,0,.35),.09,wood[1])
for a in (-1,1):
 box((0,a*.94,.46),(2.8,.38,.14),wood[1],.04)
 for x in (-1.05,1.05):box((x,a*.94,.23),(.20,.29,.48),wood[0],.025)
# barrels with hoops, mugs/plates, candles
for x in (-1.06,-.48,.42,1.03):
 cyl((x,-.27,1.03),.17,.08,cloth[3],12)
 cyl((x+.19,.21,1.12),.105,.30,wood[1],12)
 ring((x+.30,.21,1.12),.095,.018,wood[2])
for x in (-.8,.8):
 cyl((x,0,1.17),.045,.40,cloth[3],10);ell((x,0,1.42),(.05,.05,.10),glass,10,6)
export('banquet')
clear()
# Pavillion: layered fabric panels, scalloped fringe, guy lines
for x in (-2.6,2.6):
 for y in (-2.6,2.6):
  rod((x,y,0),(x,y,3.25),.095,wood[1]);rod((x,y,2.95),(x*1.25,y*1.25,.05),.025,wood[0])
for i in range(32):
 a=i*2*pi/32;b=(i+1)*2*pi/32
 def pt(t,r,z):
  q=r/max(abs(cos(t)),abs(sin(t)))
  return (q*cos(t),q*sin(t),z)
 v=[pt(a,2.65,3.2),pt(b,2.65,3.2),pt(b,1.55,4.03),pt(a,1.55,4.03),(0,0,5.03)]
 mesh('canvas panel',v,[(0,1,2,3),(3,2,4)],cloth[0 if (i//2)%2 else 1])
 mesh('border',[pt(a,2.65,3.2),pt(b,2.65,3.2),pt(b,2.65,2.94),pt((a+b)/2,2.65,2.82),pt(a,2.65,2.94)],[(0,1,2,3,4)],cloth[3])
rod((0,0,.05),(0,0,5.25),.11,wood[0]);ell((0,0,5.30),(.14,.14,.14),trim)
export('pavilion')
clear()
# Woodland waymarker, bespoke wooden cart model
for x in (-1,1):
 for y in (-.8,.8):
  tor=ring((x,y,.53),.53,.075,dark);tor.rotation_euler=(0,pi/2,0)
  cyl((x,y,.53),.13,.18,wood[2],12).rotation_euler.y=pi/2
  for i in range(10):rod((x,y,.53),(x,y+.49*cos(i*pi/5),.53+.49*sin(i*pi/5)),.04,wood[1])
box((0,0,.75),(1.47,2.1,.18),wood[2],.05)
for i in range(4):
 for x in (-.70,.70):box((x,-.75+i*.5,1.05),(.13,.47,.60),wood[i],.025)
for y in (-1,1):box((0,y,1.05),(1.48,.15,.60),wood[0],.035)
for x in (-.54,.54):rod((x,-1,.76),(x,-2.4,.56),.075,wood[2])
for x,y in ((-.23,-.3),(.31,.31)):
 cyl((x,y,1.2),.32,.71,wood[1],16)
 for z in (.91,1.43):cyl((x,y,z),.336,.065,dark,16)
export('cart')
