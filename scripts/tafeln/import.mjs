import {readdir,readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {join,relative,extname} from 'node:path';
const root=process.cwd(),input=join(root,'Tafeln'),destination=join(root,'src/content/tafeln/import-manifest.json');
await mkdir(join(root,'src/content/tafeln'),{recursive:true});
let manifest={version:1,sources:[]};try{manifest=JSON.parse(await readFile(destination,'utf8'));}catch(error){if(error.code!=='ENOENT')throw error;}
const extensions=new Set(['.jpg','.jpeg','.png','.webp']);
for(const subject of await readdir(input,{withFileTypes:true})){if(!subject.isDirectory())continue;for(const entry of await readdir(join(input,subject.name),{withFileTypes:true})){if(!entry.isFile()||!extensions.has(extname(entry.name).toLowerCase()))continue;const path=relative(root,join(input,subject.name,entry.name)),hash=createHash('sha256').update(await readFile(join(root,path))).digest('hex'),old=manifest.sources.find(s=>s.path===path);if(old){if(old.sha256!==hash){old.previousSha256=old.sha256;old.sha256=hash;old.status='review';old.note='Quelle geändert; Zuordnung erneut prüfen.';}}else manifest.sources.push({path,sha256:hash,boardId:null,status:'review',note:'Neue Quelle: Thema, Begriffe und Zielpunkte prüfen.'});}}
await writeFile(destination,JSON.stringify(manifest,null,2)+'\n');
console.log(`Erfasst: ${manifest.sources.length}; geprüft: ${manifest.sources.filter(s=>s.status==='imported').length}; offen: ${manifest.sources.filter(s=>s.status!=='imported').length}`);
