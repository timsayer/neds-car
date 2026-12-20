"""Read a regional OSM PBF once. Keep assembled areas, including relations and holes."""
from pathlib import Path
import osmium as osm
import sys, json
from collections import Counter
import shapely
from shapely.geometry import box

def extract(src,out):
    bounds=box(-.213,51.457,-.004,51.558)
    shapely.prepare(bounds)
    factory=osm.geom.WKBFactory()
    keys=('building','building:part','leisure','landuse','natural','highway','water')
    stream=osm.FileProcessor(src).with_areas(osm.filter.KeyFilter(*keys)).with_filter(osm.filter.KeyFilter(*keys))
    counts=Counter()
    with open(out,'w') as f:
        for o in stream:
            area=o.is_area()
            if area:
                if 'building' in o.tags:kind='b'
                elif 'building:part' in o.tags:kind='p'
                elif o.tags.get('leisure') in ('park','garden','common','pitch') or o.tags.get('landuse') in ('grass','recreation_ground','village_green','forest') or o.tags.get('natural') in ('wood','scrub','grassland'):kind='g'
                elif o.tags.get('water') in ('pond','lake','reservoir','basin') or o.tags.get('natural')=='water' and not o.tags.get('water'):kind='w'
                else:continue
                ring=next(iter(o.outer_rings()),None)
                if not ring:continue
                first=ring[0]
            elif o.is_way() and o.tags.get('highway') in ('motorway','trunk','primary','secondary','tertiary','unclassified','residential','living_street','service','pedestrian','footway','path','cycleway') and len(o.nodes)>1:
                kind='r';first=o.nodes[0]
            elif o.is_node() and o.tags.get('natural')=='tree':kind='t';first=o
            else:continue
            if not first.location.valid() or not (-.218<first.lon<.005 and 51.452<first.lat<51.563):continue
            try:
                geom=shapely.from_wkb(factory.create_multipolygon(o) if area else factory.create_linestring(o) if kind=='r' else factory.create_point(o))
            except (RuntimeError,osm.InvalidLocationError,shapely.GEOSException):continue
            if not bounds.intersects(geom):continue
            ident=o.orig_id()*(1 if o.from_way() else -1) if area else o.id
            tags={k:v for k,v in o.tags if k in (*keys,'height','building:levels','building:material','roof:shape','name','layer','bridge','tunnel','location','covered','min_height','building:min_level','indoor','amenity','shop','historic','religion')}
            f.write(json.dumps([kind,ident,tags,geom.wkb_hex],separators=(',',':'))+'\n')
            counts[kind]+=1
    print('Extracted',dict(counts))

if __name__=='__main__':extract(sys.argv[1],sys.argv[2])
