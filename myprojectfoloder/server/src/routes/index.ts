import { Router } from 'express';
import authRoutes from './auth';
import jobsRoutes from './jobs';
import usersRoutes from './users';
import applicationsRoutes from './applications';
import savedRoutes from './saved';
import companiesRoutes from './companies';
import notificationsRoutes from './notifications';
import interviewsRoutes from './interviews';
import profileRoutes from './profile';
import resumeRoutes from './resume';
import categoriesRoutes from './categories';
import citiesRoutes from './cities';
import adminRoutes from './admin';

const router = Router();

router.use('/auth', authRoutes);
router.use('/jobs', jobsRoutes);
router.use('/users', usersRoutes);
router.use('/applications', applicationsRoutes);
router.use('/jobs', savedRoutes);
router.use('/companies', companiesRoutes);
router.use('/notifications', notificationsRoutes);
router.use('/interviews', interviewsRoutes);
router.use('/profile', profileRoutes);
router.use('/resume', resumeRoutes);
router.use('/categories', categoriesRoutes);
router.use('/cities', citiesRoutes);
router.use('/admin', adminRoutes);

export default router;
