"""Convert the supplied Sketchfab GLBs for the mobile renderer. Python 3,
numpy, scipy, Pillow and meshoptimizer. Pass the source directory as argv[1].
The runtime supplies the poses. This bakes world transforms and normalises height."""
from pathlib import Path
import numpy as np,struct,sys,json,io,gzip,meshoptimizer
from scipy.spatial.transform import Rotation
from PIL import Image
dest=Path('public/actors')
dest.mkdir(exist_ok=True,parents=True)
def pack(name,path,target,res):
 raw=path.read_bytes()
 n=struct.unpack_from('<I',raw,12)[0]
 src=json.loads(raw[20:20+n]);base=28+n
 def buffer(i):
  b=src['bufferViews'][i];s=base+b.get('byteOffset',0)
  return memoryview(raw)[s:s+b['byteLength']]
 def attr(i):
  a=src['accessors'][i];view=src['bufferViews'][a['bufferView']]
  dtype=np.dtype({5126:'f',5123:'H',5125:'I',5121:'B'}[a['componentType']])
  cols={'SCALAR':1,'VEC3':3,'VEC2':2}[a['type']]
  return np.ndarray((a['count'],cols),dtype,buffer(a['bufferView']),a.get('byteOffset',0),strides=(view.get('byteStride',cols*dtype.itemsize),dtype.itemsize))
 chunks={}
 def node(i,parent):
  o=src['nodes'][i];m=np.eye(4)
  if 'matrix' in o:m=np.array(o['matrix']).reshape(4,4).T
  else:
   m[:3,3]=o.get('translation',[0]*3)
   m[:3,:3]=Rotation.from_quat(o.get('rotation',[0,0,0,1])).as_matrix()@np.diag(o.get('scale',[1]*3))
  w=parent@m
  if 'mesh' in o:
   for prim in src['meshes'][o['mesh']]['primitives']:
    a=prim['attributes'];mat=prim['material']
    v=(attr(a['POSITION'])@w[:3,:3].T+w[:3,3]).astype('f')
    nor=attr(a['NORMAL'])@np.linalg.inv(w[:3,:3]) if 'NORMAL' in a else v*0
    nor/=np.maximum(1e-9,np.linalg.norm(nor,axis=1)[:,None])
    uv=attr(a['TEXCOORD_0']) if 'TEXCOORD_0' in a else v[:,:2]*0
    chunks.setdefault(mat,[]).append((v,nor.astype('f'),uv,attr(prim['indices']).ravel()))
  for j in o.get('children',[]):node(j,w)
 for i in src['scenes'][0]['nodes']:node(i,np.eye(4))
 data=bytearray()
 d=dict(asset=dict(version='2.0',generator='Neds Car mobile cast',copyright=src['asset'].get('copyright','See credits.html')),scene=0,scenes=[dict(nodes=[0])],nodes=[dict(mesh=0,name=name)],meshes=[dict(primitives=[])],materials=[],textures=[],images=[],bufferViews=[],accessors=[])
 def view(b):
  off=len(data);data.extend(b);data.extend(b'\0'*(-len(data)%4))
  d['bufferViews'].append(dict(buffer=0,byteOffset=off,byteLength=len(b)))
  return len(d['bufferViews'])-1
 def acc(a,kind):
  if a.dtype.char=='f':
   scale=16384
   a=(a*scale).round()/scale
  x=dict(bufferView=view(a.tobytes()),type=kind,count=len(a),componentType={'f':5126,'H':5123,'I':5125}[a.dtype.char])
  if kind=='VEC3':x.update(min=a.min(0).tolist(),max=a.max(0).tolist())
  d['accessors'].append(x);return len(d['accessors'])-1
 vv=np.concatenate([v for l in chunks.values() for v,*_ in l]);lo=vv.min(0);hi=vv.max(0);center=(lo+hi)/2;center[1]=lo[1]
 h=hi[1]-lo[1];size=sum(len(z[3]) for l in chunks.values() for z in l)
 print(name,'extent',(hi-lo)/h)
 count=0
 for mat,pieces in chunks.items():
  vs,ns,us,fs=zip(*pieces);v=(np.concatenate(vs)-center)/h;norm=np.concatenate(ns);uv=np.concatenate(us)
  ix=np.concatenate([x+k for x,k in zip(fs,np.cumsum([0]+[len(a) for a in vs]))]).astype('I')
  print(mat,v.min(0).round(3),v.max(0).round(3),end=' ')
  if name=='darklord' and mat in (0,1):print('skip duplicate armour');continue
  if name=='scout' and mat==1:print('skip overlay');continue
  if name=='elderwood':
   # Ground plane at the root line, remove the scan's plinth and thin
   # very short edges before optimising the remaining texture seams.
   v=v[:,[2,1,0]].copy()
   v[:,2]*=-1
   norm=norm[:,[2,1,0]].copy();norm[:,2]*=-1
   ix=ix.reshape(-1,3);ix=ix[v[ix,1].max(1)>.066].ravel()
   v[:,1]-=.066
   grid=(v*196).round().astype('i').view('V12').ravel()
   _,index,r=np.unique(grid,return_index=True,return_inverse=True)
   tri=r[ix].reshape(-1,3)
   keep=(tri[:,0]!=tri[:,1])&(tri[:,1]!=tri[:,2])&(tri[:,2]!=tri[:,0])
   ix=ix.reshape(-1,3)[keep].ravel()
   v=v[index[r]]
  if name=='darklord':v[:,0]+=.65
  if name=='river':
   ix=ix.reshape(-1,3);ix=ix[v[ix,1].max(1)>.086].ravel()
   v[:,1]-=.08
  if name=='court':
   # Keep the vault and side chapels. Clear the dais and back wall
   # only in the central aisle to open an uninterrupted driving lane.
   ix=ix.reshape(-1,3);a=v[ix]
   ix=ix[~((abs(a[:,:,0]).min(1)<.197)&(a[:,:,1].min(1)<.275)&(a[:,:,1].max(1)>.025))].ravel()
   if not len(ix):continue
  if target*3<size and len(ix)>1400:
   # Reconnect identical segment boundaries before edge collapse.
   _,which,reindex=np.unique(np.hstack((v,uv)).view('V20').ravel(),return_index=True,return_inverse=True)
   ix=reindex[ix].astype('I');v=v[which];norm=norm[which];uv=uv[which]
   out=np.empty_like(ix)
   num=meshoptimizer.simplify(out,ix,v,target_index_count=max(1152,int(target*len(ix)/size)*3),target_error=.06)
   ix=out[:num]
  pick,ix=np.unique(ix,return_inverse=True);count+=len(ix)//3
  print(len(ix)//3)
  indices=acc(ix.astype('H' if len(pick)<65536 else 'I'),'SCALAR')
  attrs=dict(POSITION=acc(v[pick].astype('f'),'VEC3'),NORMAL=acc(norm[pick].astype('f'),'VEC3'),TEXCOORD_0=acc(uv[pick].astype('f'),'VEC2'))
  d['meshes'][0]['primitives'].append(dict(attributes=attrs,indices=indices,material=len(d['materials'])))
  m=src['materials'][mat];p=m.get('pbrMetallicRoughness',{});tex=p.get('baseColorTexture',m.get('extensions',{}).get('KHR_materials_pbrSpecularGlossiness',{}).get('diffuseTexture'))
  paint=dict(roughnessFactor=.79,metallicFactor=.21 if name=='darklord' else 0)
  if tex:
   img=src['images'][src['textures'][tex['index']]['source']]
   im=Image.open(io.BytesIO(buffer(img['bufferView'])));im.thumbnail((res,res))
   jpg=io.BytesIO();im.convert('RGB').save(jpg,'JPEG',quality=88,optimize=True)
   paint['baseColorTexture']=dict(index=len(d['textures']))
   d['textures'].append(dict(source=len(d['images'])))
   d['images'].append(dict(bufferView=view(jpg.getvalue()),mimeType='image/jpeg'))
  else:paint['baseColorFactor']=p.get('baseColorFactor',[.35,.31,.28,1])
  d['materials'].append(dict(doubleSided=True,pbrMetallicRoughness=paint))
 d['buffers']=[dict(byteLength=len(data))]
 j=json.dumps(d,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
 out=struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(data),len(j),b'JSON')+j+struct.pack('<I4s',len(data),b'BIN\0')+data
 path=dest/(name+'.glb.gz');path.write_bytes(gzip.compress(out,6,mtime=0));print(name,count,path.stat().st_size)
for name,file,target,res in [('strider','aragorn_lotr_conquest',12000,768),('darklord','sauron',16000,1024),('river','gollum_weta_workshop',27000,1024),('elderwood','treebeard_drzewiec_sculpture',33000,512),('court','minas_tirith_throne_room_test_v1',46000,512),('scout','gollum',32000,1024)]:
 if len(sys.argv)<3 or name in sys.argv[2:]:pack(name,Path(sys.argv[1])/(file+'.glb'),target,res)
