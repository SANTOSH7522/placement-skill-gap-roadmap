import {validateRoadmapRequest} from '../engine/roadmapEngine.js';
export function validateRoadmap(req,res,next){const result=validateRoadmapRequest(req.body);if(!result.valid)return res.status(400).json({success:false,message:'Please correct the highlighted fields.',errors:result.errors});next();}
