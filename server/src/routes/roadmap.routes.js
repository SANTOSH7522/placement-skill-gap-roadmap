import {Router} from 'express';import {generate,preview} from '../controllers/roadmap.controller.js';import {validateRoadmap} from '../middleware/validateRequest.js';
const router=Router();router.post('/generate',validateRoadmap,generate);router.post('/preview',validateRoadmap,preview);export default router;
