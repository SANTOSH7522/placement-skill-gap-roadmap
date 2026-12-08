import {mkdir,readFile,writeFile,rename} from 'node:fs/promises';
import {dirname,resolve} from 'node:path';
import {randomUUID} from 'node:crypto';
import Roadmap from '../models/Roadmap.js';
import {isDbConnected} from '../config/database.js';
const file=resolve('data/local-roadmaps.json');let queue=Promise.resolve();
async function readLocal(){try{const x=JSON.parse(await readFile(file,'utf8'));if(!Array.isArray(x))throw new Error('Local roadmap store must contain an array.');return x;}catch(e){if(e.code==='ENOENT'){await mkdir(dirname(file),{recursive:true});await writeFile(file,'[]','utf8');return [];}if(e instanceof SyntaxError){const backup=`${file}.corrupt-${Date.now()}`;await rename(file,backup);await writeFile(file,'[]','utf8');return [];}throw e;}}
async function writeLocal(rows){await mkdir(dirname(file),{recursive:true});const tmp=`${file}.${randomUUID()}.tmp`;await writeFile(tmp,JSON.stringify(rows,null,2),'utf8');await rename(tmp,file);}
const serialized=(fn)=>{const result=queue.then(fn);queue=result.catch(()=>{});return result;};
export const storage={
 async save(data){if(isDbConnected()){try{const doc=await Roadmap.create({role:data.role,tier:data.tier,targetDate:data.targetDate,readinessScore:data.readinessScore,data});return {id:String(doc._id),...data};}catch{}}
  const id=randomUUID();return serialized(async()=>{const rows=await readLocal();const record={id,...data};rows.unshift(record);await writeLocal(rows);return record;});},
 async list({page=1,limit=20}={}){if(isDbConnected()){try{const rows=await Roadmap.find().sort({createdAt:-1}).skip((page-1)*limit).limit(limit).lean();return rows.map(x=>({id:String(x._id),...x.data}));}catch{}}
  const rows=await serialized(readLocal);return rows.slice((page-1)*limit,page*limit);},
 async remove(id){if(isDbConnected()){try{return Boolean(await Roadmap.findByIdAndDelete(id));}catch{}}
  return serialized(async()=>{const rows=await readLocal(),next=rows.filter(x=>x.id!==id);if(next.length===rows.length)return false;await writeLocal(next);return true;});}
};
