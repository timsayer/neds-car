import {defineConfig} from 'vite';
import fs from 'node:fs';
import path from 'node:path';
const legacy=fs.existsSync(path.resolve('../neds-car-dev/docs'))?path.resolve('../neds-car-dev/docs'):path.resolve('../../docs');
export default defineConfig({base:'./',resolve:{alias:{'@legacy':legacy}},plugins:[{name:'share-three-r170',resolveId(source,importer){if(source==='./three.js'&&importer?.startsWith(legacy))return this.resolve('three',importer,{skipSelf:true})}}],build:{assetsInlineLimit:0,sourcemap:false}});
