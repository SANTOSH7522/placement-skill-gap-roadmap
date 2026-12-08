import {Router} from 'express';import {isDbConnected} from '../config/database.js';
const router=Router();router.get('/',(req,res)=>res.json({status:'ok',dbConnected:isDbConnected(),timestamp:new Date().toISOString()}));export default router;
