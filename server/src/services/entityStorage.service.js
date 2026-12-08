import {mkdir,readFile,writeFile,rename} from 'node:fs/promises';
import {dirname,resolve} from 'node:path';
import {randomUUID} from 'node:crypto';
import StudentEntity from '../models/StudentEntity.js';
import {isDbConnected} from '../config/database.js';
const file=resolve('data/student-entities.json');let queue=Promise.resolve();
async function readAll(){try{const rows=JSON.parse(await readFile(file,'utf8'));if(!Array.isArray(rows))throw new Error('Invalid student store.');return rows;}catch(e){if(e.code==='ENOENT'){await mkdir(dirname(file),{recursive:true});await writeFile(file,'[]','utf8');return [];}if(e instanceof SyntaxError){await rename(file,`${file}.corrupt-${Date.now()}`);await writeFile(file,'[]','utf8');return [];}throw e;}}
async function writeAll(rows){await mkdir(dirname(file),{recursive:true});const tmp=`${file}.${randomUUID()}.tmp`;await writeFile(tmp,JSON.stringify(rows,null,2),'utf8');await rename(tmp,file);}
function serialized(fn){const result=queue.then(fn);queue=result.catch(()=>{});return result;}
export const entityStorage={
 async list(type){let dbRows=[];if(isDbConnected()){try{dbRows=(await StudentEntity.find({type}).sort({updatedAt:-1}).lean()).map(x=>({id:x.entityId,...x.payload}));}catch{}}const local=await serialized(async()=> (await readAll()).filter(x=>x.type===type).map(x=>x.payload));const merged=new Map(local.map(x=>[x.id,x]));for(const x of dbRows)if(!merged.has(x.id))merged.set(x.id,x);return [...merged.values()].sort((a,b)=>String(b.updatedAt||b.createdAt||'').localeCompare(String(a.updatedAt||a.createdAt||'')));},
 async get(type,id){const rows=await this.list(type);return rows.find(x=>x.id===id)||null;},
 async upsert(type,id,payload){const entityId=id||payload?.id||randomUUID(),record={...payload,id:entityId};await serialized(async()=>{const rows=await readAll(),i=rows.findIndex(x=>x.type===type&&x.payload.id===entityId);if(i<0)rows.unshift({type,payload:record});else rows[i]={type,payload:record};await writeAll(rows);});if(isDbConnected()){try{await StudentEntity.findOneAndUpdate({type,entityId},{type,entityId,payload:record},{upsert:true,new:true,setDefaultsOnInsert:true});}catch{}}return record;},
 async remove(type,id){let removedDb=false;if(isDbConnected()){try{removedDb=Boolean(await StudentEntity.findOneAndDelete({type,entityId:id}));}catch{}}const removedLocal=await serialized(async()=>{const rows=await readAll(),next=rows.filter(x=>!(x.type===type&&x.payload.id===id));if(next.length===rows.length)return false;await writeAll(next);return true;});return removedDb||removedLocal;}
};
