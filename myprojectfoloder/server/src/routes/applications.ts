import { Router } from 'express';
import * as ctrl from '../controllers/applicationsController';

const router = Router();

router.post('/:jobId/apply', ctrl.applyToJob);
router.get('/my', ctrl.myApplications);
router.get('/employer', ctrl.employerApplications);
router.put('/:id/status', ctrl.updateApplicationStatus);

export default router;
