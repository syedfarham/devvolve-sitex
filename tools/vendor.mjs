import { mkdir, copyFile } from 'node:fs/promises';
await mkdir('design/vendor',{recursive:true});
for(const file of ['three.module.js','three.core.js']) await copyFile(`node_modules/three/build/${file}`,`design/vendor/${file}`);
await copyFile('node_modules/three/LICENSE','design/vendor/THREE-LICENSE.txt');
