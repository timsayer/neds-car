"""World Builder: bake OSM building ways and park polygons into Ned's Car coordinates.
Original project code; generated data © OpenStreetMap contributors (ODbL).
Requires Shapely 2; input XML from the nine documented small OSM API extracts.
Usage: python tools/build-london-footprints.py /path/to/osm-extracts
"""
from collections import defaultdict, Counter
from pathlib import Path
import json, math, re, subprocess, sys, xml.etree.ElementTree as ET
from shapely.geometry import Polygon, LineString, Point
from shapely.geometry.polygon import orient
from shapely.validation import make_valid

ROOT=Path(__file__).resolve().parents[1]
SRC=Path(sys.argv[1])
route=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {chooseTrack,length,frame} from './docs/track.js';
import {capitals} from './docs/capitals.js';
chooseTrack(29);
let path=[];for(let s=0;s<length;s+=1.5) {let f=frame(s);path.push([f.pos.x,f.pos.z])}
console.log(JSON.stringify({path,length,scale:capitals[29].scale}))
"""],cwd=ROOT,text=True))
ORIGIN_LAT,ORIGIN_LON=51.50815,-.07422
scale=route['scale']; kx=111320*math.cos(math.radians(ORIGIN_LAT))*scale; kz=111195*scale
def project(lat,lon):return ((lon-ORIGIN_LON)*kx,-(lat-ORIGIN_LAT)*kz)
line=LineString(route['path']+[route['path'][0]])
corridor=line.buffer(104)
# Preserve existing 17-unit racing road AND 13.75-unit outer pavement.
clear=line.buffer(15.5)
def tags(e):return {t.attrib['k']:t.attrib['v'] for t in e.findall('tag')}
def polys(g):
 if g.is_empty:return []
 if g.geom_type=='Polygon':return [g]
 if hasattr(g,'geoms'):return [p for q in g.geoms for p in polys(q)]
 return []
def num(v):
 try:
  m=re.match(r'^\s*(\d+(?:\.\d+)?)\s*(?:m)?\s*$',str(v))
  return float(m.group(1)) if m else 0
 except:return 0
def encoded(poly):
 # Coordinates are decimetre game units (same coordinate space as track).
 p=orient(poly,sign=1)
 return [[round(axis*10) for a in list(r.coords)[:-1] for axis in a] for r in [p.exterior,*p.interiors]]
nodes={};ways={}
for f in sorted(SRC.glob('*.osm')):
 root=ET.parse(f).getroot()
 for n in root.findall('node'):nodes[n.attrib['id']]=project(float(n.attrib['lat']),float(n.attrib['lon']))
 for w in root.findall('way'):
  wayid=w.attrib['id']; t=tags(w)
  if 'building' in t or t.get('leisure') in ('park','garden') or t.get('landuse') in ('grass','recreation_ground') or t.get('natural')=='wood':
   ways[wayid]=(t,[n.attrib['ref'] for n in w.findall('nd')])
print('input nodes',len(nodes),'building/green ways',len(ways))
choices=defaultdict(list);parks=[];counts=Counter()
for id,(t,nds) in ways.items():
 if len(nds)<4 or nds[0]!=nds[-1] or any(x not in nodes for x in nds):continue
 p=make_valid(Polygon([nodes[n] for n in nds]))
 if p.is_empty or not p.intersects(corridor):continue
 if 'building' not in t:
  # Greenspaces provide occupancy; their detailed trees are still authored by the game.
  for g in polys(p.intersection(corridor).difference(clear).simplify(.65,preserve_topology=True)):
   if g.area>70:parks.append([int(id),encoded(g)])
  continue
 if t['building'] in ('roof','shed','garage','garages','hut','construction','ruins','toilets','bridge','service'):continue
 for geom in polys(p):
  if geom.area<4 or geom.area>8500 or geom.distance(line)>100:continue
  trimmed=geom.intersection(corridor).difference(clear)
  if trimmed.area<geom.area*.52:continue
  for g in polys(trimmed.simplify(.16,preserve_topology=True)):
   if g.area<4 or g.area<geom.area*.32 or len(g.exterior.coords)>80:continue
   # Avoid very thin slivers after widening the race road.
   if g.area/g.length<.6:continue
   c=g.representative_point(); s=line.project(c); distance=g.distance(line)
   if distance>103:continue
   actual=num(t.get('height'));floors=num(t.get('building:levels'))
   if actual>300:actual=0
   if floors>85:floors=0
   kind=t.get('building','yes')
   material=t.get('building:material','')
   modern=kind in ('office','commercial','industrial','retail','warehouse','apartments') and (actual>22 or floors>=6)
   ftype=2 if modern else 1 if kind in ('commercial','office','retail','industrial','warehouse') else 0
   roof=(1 if t.get('roof:shape') in ('gabled','hipped','half-hipped','pyramidal') else 2 if t.get('roof:shape')=='flat' else 0)
   wall=(1 if 'brick' in material else 2 if material in ('stone','limestone','sandstone') else 3 if material in ('glass','metal') else 0)
   # score gives street-facing polygons priority, but retains the varied skyline.
   score=distance + (0 if actual or floors else 4) - min(22,math.sqrt(g.area)*.65)
   entry=[int(id),round(actual,1),round(floors,1),ftype,roof,wall,1 if g.area<geom.area*.995 else 0,encoded(g)]
   choices[int(s//90)].append((score,entry))
selected=[]
for sector,entries in sorted(choices.items()):
 # Preserve neighbourhood distribution on the entire circuit, not just the City.
 entries.sort(key=lambda x:(x[0],x[1][0]))
 selected.extend(e for _,e in entries[:30])
 print('sector',sector,'candidates',len(entries),'selected',min(len(entries),30))
print('selected',len(selected),'parks',len(parks),'known height/levels',sum(bool(x[1] or x[2]) for x in selected),'clipped',sum(x[6] for x in selected))
payload='// © OpenStreetMap contributors, ODbL 1.0. See LONDON-WORLDBUILDER.md.\n// [osm way id, height m, levels, kind, roof, material, clipped, rings (decimetre game units)]\nexport const londonFootprints='+json.dumps(selected,separators=(',',':'))+';\nexport const londonGreen='+json.dumps(parks,separators=(',',':'))+';\n'
(ROOT/'docs/london-footprints.js').write_text(payload)
