import { Router } from 'express';
import * as usersController from '../controllers/usersController';

const router = Router();

router.get('/:id', usersController.getUser);
router.put('/:id', usersController.updateUser);

export default router;
