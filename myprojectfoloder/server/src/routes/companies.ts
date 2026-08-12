import { Router } from 'express';
import * as ctrl from '../controllers/companiesController';

const router = Router();

router.post('/', ctrl.createCompany);
router.get('/', ctrl.listCompanies);
router.get('/:id', ctrl.getCompany);
router.put('/:id', ctrl.updateCompany);

export default router;
