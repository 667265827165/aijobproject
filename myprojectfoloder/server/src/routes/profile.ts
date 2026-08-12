import { Router } from 'express';
import { protect, authorize } from '../middleware/auth';
import { getProfile, saveJobSeekerProfile, saveEmployerProfile } from '../controllers/profileController';

const router = Router();

router.use(protect);
router.get('/', getProfile);
router.put('/jobseeker', authorize(['JOB_SEEKER']), saveJobSeekerProfile);
router.put('/employer', authorize(['EMPLOYER']), saveEmployerProfile);

export default router;
