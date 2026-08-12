import { Router } from 'express';
import * as ctrl from '../controllers/interviewsController';

const router = Router();

router.post('/', ctrl.scheduleInterview);
router.get('/', ctrl.listInterviewsForUser);

export default router;
