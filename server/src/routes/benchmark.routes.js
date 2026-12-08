import {Router} from 'express';import {listBenchmarks} from '../controllers/benchmark.controller.js';
const router=Router();router.get('/',listBenchmarks);export default router;
