import { Router } from 'express';
import * as ctrl from '../controllers/notificationsController';

const router = Router();

router.get('/', ctrl.getNotifications);
router.put('/:id/read', ctrl.markRead);

export default router;
