import {roles,tiers,skills,benchmarks,presets} from '../data/benchmarks.js';
export function listBenchmarks(req,res){res.json({roles,tiers,skills,benchmarks,presets});}
