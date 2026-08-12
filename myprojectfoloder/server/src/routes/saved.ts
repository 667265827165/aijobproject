import { Router } from 'express';
import * as ctrl from '../controllers/savedController';

const router = Router();

router.post('/:id/save', ctrl.saveJob);
router.delete('/:id/save', ctrl.unsaveJob);
router.get('/saved', ctrl.getSaved);

export default router;
