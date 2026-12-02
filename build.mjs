import {mkdir,copyFile,cp} from 'node:fs/promises';
import {resolve} from 'node:path';
const root=resolve(import.meta.dirname,'..');await mkdir(resolve(root,'dist'),{recursive:true});
for(const f of ['index.html','app.js','data.js','components.js','styles.css','teacher.css','teacher-view.js','v2.js','roles.js'])await copyFile(resolve(root,f),resolve(root,'dist',f));
await cp(resolve(root,'assets'),resolve(root,'dist/assets'),{recursive:true});console.log('Build estático concluído: dist/');
