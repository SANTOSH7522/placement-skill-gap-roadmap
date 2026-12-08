import {generateRoadmap} from '../engine/roadmapEngine.js';
import {storage} from '../services/storage.service.js';
export async function generate(req,res,next){try{const data=generateRoadmap(req.body);const saved=await storage.save(data);res.status(201).json({success:true,roadmapId:saved.id,data});}catch(e){next(e);}}
export async function preview(req,res,next){try{res.json({success:true,data:generateRoadmap(req.body)});}catch(e){next(e);}}
export async function history(req,res,next){try{const page=Math.max(1,Number.parseInt(req.query.page,10)||1),limit=Math.min(50,Math.max(1,Number.parseInt(req.query.limit,10)||20));const items=await storage.list({page,limit});res.json({success:true,data:items,page,limit});}catch(e){next(e);}}
export async function remove(req,res,next){try{const ok=await storage.remove(req.params.id);if(!ok)return res.status(404).json({success:false,message:'Roadmap not found.'});res.json({success:true});}catch(e){next(e);}}
