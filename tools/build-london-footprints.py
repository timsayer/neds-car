"""Bake the OSM London extract into district data for Ned's Car. See docs/LONDON-WORLDBUILDER.md."""
from pathlib import Path
from collections import Counter, defaultdict
import math, sys, json, base64, re, subprocess
import shapely as sh
import numpy as np
from shapely.geometry import LineString, Polygon, Point
from shapely.geometry.polygon import orient

ROOT=Path(__file__).resolve().parents[1]
src=Path(sys.argv[1])
dest=ROOT/'docs'
survey=json.loads(subprocess.check_output(['node','tools/survey-london.mjs'],cwd=ROOT))
scale=survey['scale']
kx=111320*math.cos(math.radians(51.50815))*scale
kz=111195*scale
def project(coords):return (coords-[-.07422,51.50815])*[kx,-kz]
path=LineString(survey['path']+[survey['path'][0]])
river=Polygon([(a['x'],a['y']) for a in survey['water']])
def reserve(item):
    x,z=item['x']-1.4,item['z']-1.4
    c,t=item['c'],item['t']
    return Polygon([(item['p']['x']+u*c+v*t,item['p']['z']-u*t+v*c) for u,v in [(-x,-z),(x,-z),(x,z),(-x,z)]])
protected=sh.union_all([reserve(a) for a in survey['reserved']]+[river.buffer(.72)])
# Bake against actual raised kerbs and quays. Do not discard whole city
# blocks where the arcade-scale raceway slices through one corner.
clear=sh.union_all([protected,path.buffer(14.95)])
streetClear=sh.union_all([protected,river.buffer(2.65),path.buffer(13.78)])
# Buffer short, open sections separately. Large closed-line buffers can
# drop the interior of self-touching circuits on some GEOS versions.
def coverage(radius):
    coords=list(path.coords)
    area=sh.union_all([LineString(coords[i:i+41]).buffer(radius,quad_segs=40) for i in range(0,len(coords)-1,40)])
    assert area.contains(path)
    return area
core=coverage(560)
zone=coverage(1410)
# Both ships have a public apron leading down to the water's edge.
aprons=[]
for name,reach in [('HMS Belfast',25),('Golden Hinde',16)]:
    sight=next(q for q in survey['sights'] if q['name']==name)
    hull=Point(sight['pos']['x'],sight['pos']['z'])
    dock=path.project(hull)
    apron=sh.union_all([hull.buffer(reach),path.interpolate(dock-46).buffer(5),path.interpolate(dock+5).buffer(5)]).convex_hull
    aprons.append(apron)
clear=sh.union_all([clear,*aprons])
sh.prepare(core)
for geom in [clear,streetClear,zone,protected]:sh.prepare(geom)
def num(v):
    m=re.fullmatch(r'\s*(\d+(?:\.\d+)?)\s*m?\s*',str(v))
    return float(m.group(1)) if m else 0
def parts(g,kind):
    if g.is_empty:return
    if g.geom_type==kind:yield g
    elif hasattr(g,'geoms'):
        for child in g.geoms:yield from parts(child,kind)
def put(b,n):
    while n>127:
        b.append((n&127)|128)
        n>>=7
    b.append(n)
def signed(b,n):put(b,2*n if n>=0 else -2*n-1)
def record(kind,ident,h,flags,rings):
    b=bytearray()
    put(b,kind);signed(b,ident);put(b,h);put(b,flags);put(b,len(rings))
    x=z=0
    for ring in rings:
        put(b,len(ring))
        for a,c in ring:
            nx=round(a*10);nz=round(c*10)
            signed(b,nx-x);signed(b,nz-z)
            x,z=nx,nz
    return b
def rings(p):
    p=orient(p,1)
    return [list(r.coords)[:-1] for r in [p.exterior,*p.interiors]]
stats=Counter()
items=[]
for row in src.open():
    kind,ident,t,wkb=json.loads(row)
    if t.get('location')=='underground' or t.get('tunnel') in ('yes','building_passage') or t.get('indoor')=='yes' or t.get('layer','0').startswith('-'):continue
    if kind=='r' and t.get('bridge')=='yes':continue
    p=sh.transform(sh.from_wkb(wkb),project)
    if not zone.intersects(p):continue
    if kind not in ('b','p') and not core.intersects(p):
        if kind not in ('w','g','r') or kind=='r' and t.get('highway') not in ('motorway','trunk','primary','secondary','tertiary','residential'):continue
    if not p.is_valid:p=sh.make_valid(p)
    items.append((kind,ident,t,p))
print('In district',Counter(q[0] for q in items),flush=True)
# Recover tagged heights from child parts where the parent outline has no height.
heights=[];centres=[]
for k,i,t,p in items:
    if k!='p':continue
    h=num(t.get('height')) or num(t.get('building:levels'))*3.25
    if 2<h<=320:heights.append(h);centres.append(p.representative_point())
tree=sh.STRtree(centres)
# Building IDs represented by their own authored models. Relations use negative IDs.
custom={10810446,33721672,44599803,140470549,-177044,539317283,5006061,4959489,31110737,369161987,369135772,-1239793,309413981,5987419,143113935,
        8877349,26183417,25298098,123444154,-1789966,297331784,-545040,30734422,633369346,
        128454313,90244113,367646970,166431059,717332347,23988892,59213570,5022282}
bands=defaultdict(list)
mapped=[];trees=[];roadways=[]
def insert(d,p,kind,ident,h,flags,geom):
    band=0 if d<=95 else 1 if d<=220 else 2 if d<=360 else 3
    x,z=p.centroid.coords[0]
    if d>560:
        band=1000+(math.floor(x/400)+16)*40+math.floor(z/400)+16
    bands[band].append((math.floor(x/65),math.floor(z/65),record(kind,ident,h,flags,geom)))
for kind,ident,t,p in items:
    if kind=='p':continue
    if kind=='t':
        trees.append((ident,p));continue
    if kind=='r':
        roadways.append((ident,t,p));continue
    d=p.distance(path) if core.intersects(p) else 9999
    if kind=='b':
        stats['sourceBuildings']+=1
        if ident in custom:
            stats['bespoke']+=1;continue
        building=t['building']
        if building in ('no','demolished','razed','ruins','collapsed','construction','bridge','underground','proposed') or t.get('building:levels')=='0' and not num(t.get('height')):
            stats['nonStanding']+=1;continue
        actual=num(t.get('height'))
        if actual>330:actual=0
        levels=num(t.get('building:levels'))
        if levels>100:levels=0
        h=actual or levels*3.25
        if not h:
            children=tree.query(p,predicate='contains')
            if len(children):h=max(heights[a] for a in children)
        mat=t.get('building:material','')
        hi=building in ('commercial','office','industrial','retail','hotel','warehouse','train_station')
        modern=mat in ('glass','metal','steel') or h>=50 or hi and h>22 and 'brick' not in mat
        wall=3 if modern else 1 if 'brick' in mat else 2 if mat in ('limestone','stone','sandstone') else 0
        short=building in ('house','houses','terrace','detached','semidetached_house','bungalow')
        small=building in ('roof','garage','garages','shed','hut','kiosk','service','toilets') or p.area<3
        pitched=t.get('roof:shape') in ('hipped','gabled','pyramidal','half-hipped')
        flags=wall+4*hi+8*short+16*small+32*pitched+64*bool(h)
        # Simplify *before* clearance. A final grid snap cleans tiny corners.
        g=p.simplify(.10 if d<55 else .23 if d<140 else .52 if d<300 else .82)
        clipped=clear.intersects(g)
        if clipped:g=g.difference(clear)
        if g.is_empty:
            stats['covered']+=1;continue
        g=sh.set_precision(g,.1)
        kept=False
        for q in parts(g,'Polygon'):
            if clipped and (q.area<2.6 or q.area/max(.01,q.length)<.41):continue
            if q.area<.32 or q.area/max(.01,q.length)<.095:continue
            # Do not use way ID as a unique polygon key. One relation can
            # contain separate wings, and a road cut can create fragments.
            insert(d,q,0,ident,round(h*10),flags+128*clipped,rings(q))
            kept=True;stats['meshes']+=1
            if d<=560:stats['coreMeshes']+=1
            if d<155:mapped.append(q)
        if kept:
            stats['buildings']+=1
            stats['tagged' if h else 'estimated']+=1
            if d<=560:stats['coreBuildings']+=1
            else:stats['outerBuildings']+=1
            if d>100:stats['behind100']+=1
            if d>300:stats['behind300']+=1
            if d<40:stats['front']+=1
            if clipped:stats['clipped']+=1
        else:stats['slivers']+=1
    elif kind in ('g','w') and (d<380 or p.area>120):
        shape=p.simplify(.45)
        if clear.intersects(shape):shape=shape.difference(clear)
        for q in parts(sh.set_precision(shape,.1),'Polygon'):
            if q.area<2:continue
            insert(d,q,1 if kind=='g' else 2,ident,0,0,rings(q))
            stats['greens' if kind=='g' else 'ponds']+=1
print('Buildings',dict(stats),flush=True)
assert stats['coreBuildings']>20000 and stats['buildings']>=100000
for ident,t,p in roadways:
    d=p.distance(path) if core.intersects(p) else 9999
    if d>340 and t['highway'] not in ('motorway','trunk','primary','secondary','tertiary','residential'):continue
    road=t['highway']
    size=0 if road in ('path','footway','cycleway') else 1 if road in ('service','pedestrian') else 3 if road in ('primary','secondary','trunk','motorway') else 2
    if size==0 and d>105:continue
    g=p.simplify(.21 if d<=340 else 1.1)
    if streetClear.intersects(g):g=g.difference(streetClear)
    kept=False
    for part in parts(g,'LineString'):
        if part.length<1:continue
        insert(d,part,3,ident,0,size,[list(part.coords)])
        kept=True
    if kept:
        stats['streetWays']+=1
        if d<=560:stats['coreWays']+=1
# Thin the original tree points to leave space for the stylised crowns.
blockTree=sh.STRtree(mapped)
spaced=set()
for ident,p in trees:
    d=p.distance(path) if core.intersects(p) else 9999
    if d<17 or d>158 or any(a.intersects(p) for a in aprons) or protected.intersects(p) or len(blockTree.query(p,predicate='dwithin',distance=1.45)):continue
    key=(math.floor(p.x/5),math.floor(p.y/5))
    if key in spaced:continue
    spaced.add(key);insert(d,p,4,ident,0,0,[list(p.coords)]);stats['trees']+=1
directory=dest/'london-blocks'
directory.mkdir(exist_ok=True)
for old in directory.glob('district-*.js'):old.unlink()
modules=[]
for band in sorted(bands):
    buf=bytearray()
    def save():
        file='district-%02d.js'%len(modules)
        (directory/file).write_text('// Map data © OpenStreetMap contributors, ODbL 1.0. See ../LONDON-WORLDBUILDER.md\nexport default "'+base64.b64encode(buf).decode()+'";\n')
        modules.append((band,file))
    for x,z,raw in sorted(bands[band]):
        if len(buf)+len(raw)>112000:save();buf.clear()
        buf.extend(raw)
    if buf:save()
intro='// Map data © OpenStreetMap contributors, ODbL 1.0. See LONDON-WORLDBUILDER.md\n'
near=[f for band,f in modules if band==0]
intro+=''.join(f"import d{i} from './london-blocks/{f}?v=ldn3';\n" for i,f in enumerate(near))
intro+='export const frontDistricts=['+','.join('d'+str(i) for i in range(len(near)))+'];\n'
intro+='export const rearDistricts=[\n'+''.join(f" ()=>import('./london-blocks/{f}?v=ldn3'),\n" for band,f in modules if 0<band<1000)+'];\n'
intro+='export const outerDistricts=[\n'
for band,f in modules:
    if band<1000:continue
    x,z=divmod(band-1000,40)
    intro+=f" {{x:{(x-15.5)*400:g},z:{(z-15.5)*400:g},load:()=>import('./london-blocks/{f}?v=ldn3')}},\n"
intro+='];\n'
intro+='export const mapTotals='+json.dumps(dict(stats),indent=1)+';\n'
(dest/'london-footprints.js').write_text(intro)
print(dict(stats),len(modules),'files',flush=True)
