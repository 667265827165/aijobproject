import { Router } from 'express';
import * as jobsController from '../controllers/jobsController';

const router = Router();

router.get('/', jobsController.searchJobs);
router.get('/:id', jobsController.getJob);
router.post('/', jobsController.createJob);
router.post('/:id/apply', jobsController.applyJob);

export default router;
