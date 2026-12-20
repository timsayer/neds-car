import subprocess, json, pathlib, concurrent.futures
def get(url):return subprocess.check_output(["curl","-fLs","--max-time","25",url])
from PIL import Image
from io import BytesIO
p=pathlib.Path(__file__).resolve().parents[1]/'public/tex';p.mkdir(exist_ok=True)
jobs=[('leafy_grass','grass'),('park_dirt','road'),('rough_wood','wood'),('mossy_stone_wall','stone')]
def run(job):
 asset,name=job
 try:
  j=json.loads(get('https://api.polyhaven.com/files/'+asset))
  for k,suffix in [('Diffuse','color'),('nor_gl','normal')]:
   if k not in j:
    print(asset,'keys',list(j));continue
   url=j[k]['1k']['jpg']['url']
   b=get(url)
   im=Image.open(BytesIO(b)).convert('RGB');im.thumbnail((768,768));im.save(p/(name+'-'+suffix+'.jpg'),quality=82,optimize=True)
   print(name,suffix,url,flush=True)
 except Exception as e: print(asset,e,flush=True)
with concurrent.futures.ThreadPoolExecutor(4) as pool:list(pool.map(run,jobs))
try:
 j=json.loads(get('https://api.polyhaven.com/files/belfast_sunset_puresky'))
 url=j['hdri']['1k']['hdr']['url'];r=get(url);(p/'sky.hdr').write_bytes(r);print(url,flush=True)
except Exception as e:print('sky',e,flush=True)
