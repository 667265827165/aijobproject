import { Router } from 'express';
import { protect, authorize } from '../middleware/auth';
import { getResume, saveResume } from '../controllers/resumeController';

const router = Router();

router.use(protect);
router.get('/', authorize(['JOB_SEEKER']), getResume);
router.post('/', authorize(['JOB_SEEKER']), saveResume);
router.put('/', authorize(['JOB_SEEKER']), saveResume);

export default router;
