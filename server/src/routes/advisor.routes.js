import {Router} from 'express';import {advise} from '../controllers/advisor.controller.js';
const router=Router();router.post('/advise',advise);export default router;
