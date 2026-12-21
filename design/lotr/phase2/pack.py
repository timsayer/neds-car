"""Package a local, offline test copy. Only the level entry and its imports are bundled."""
from pathlib import Path
import base64,re,json,sys
root=Path('docs/phase2').resolve()
assets=root.parent/'withywindle-preview-04'
def data(file,kind):
    return 'data:'+kind+';base64,'+base64.b64encode(file.read_bytes()).decode()
modules={}
pattern=r"""(\bfrom\s*['"])(\.{1,2}/[^'"]+\.js)(['"])"""
def package(path):
    key=path.name
    if key in modules:return key
    def bind(m):
        dep=package((path.parent/m[2]).resolve())
        return m[1]+'@module/'+dep+m[3]
    src=re.sub(pattern,bind,path.read_text())
    if key=='world.js':
        images={p.stem:data(p,'image/jpeg') for p in (assets/'tex').glob('*.jpg') if p.stem.split('-')[0] in ('road','stone','wood','grass') and p.stem!='wood-normal'}
        expr="'../withywindle-preview-04/tex/'+name+'-'+type+'.jpg'"
        assert expr in src and len(images)==7
        src=src.replace(expr,json.dumps(images)+"[name+'-'+type]")
    modules[key]=src
    return key
package(root/'run.js')
html=(root/'index.html').read_text()
font='assets/russo-one-BfOuQF9V.woff2'
html=html.replace('../withywindle-preview-04/'+font,data(assets/font,'font/woff2'))
loader="""<script>
const mods=MODULES,urls={};
for(const [name,source] of Object.entries(mods)){
 const code=source.replace(/@module\\/([\\w.-]+)/g,(_,dep)=>urls[dep]);
 urls[name]=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
}
import(urls['run.js']).catch(err=>{
 document.querySelector('#intro').textContent='Open this file in a WebGL 2 browser. '+err.message;
 console.error(err)
});
</script>""".replace('MODULES',json.dumps(modules).replace('</','<\\/'))
html=html.replace('<script type="module" src="./run.js"></script>',loader)
assert len(html)>1000000
Path(sys.argv[1]).write_text(html)
