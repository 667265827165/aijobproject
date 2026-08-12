import { Router } from 'express';
import { protect, authorize } from '../middleware/auth';
import { dashboard, verifyCompany, manageJob } from '../controllers/adminController';

const router = Router();

router.use(protect, authorize(['ADMIN']));
router.get('/dashboard', dashboard);
router.put('/company/:id/verify', verifyCompany);
router.put('/job/:id', manageJob);

export default router;
