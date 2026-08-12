import { Request, Response } from 'express';
import User from '../models/User';
import Company from '../models/Company';
import Job from '../models/Job';

export const dashboard = async (req: Request, res: Response) => {
  try {
    const usersCount = await User.countDocuments();
    const companiesCount = await Company.countDocuments();
    const jobsCount = await Job.countDocuments();
    const activeJobsCount = await Job.countDocuments({ status: 'ACTIVE' });
    res.json({ success: true, data: { usersCount, companiesCount, jobsCount, activeJobsCount } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const verifyCompany = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const company = await Company.findByIdAndUpdate(id, { verified: true }, { new: true });
    if (!company) return res.status(404).json({ success: false, message: 'Company not found' });
    res.json({ success: true, data: company });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const manageJob = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { action } = req.body;
    const update: any = {};
    if (action === 'verify') update.isVerified = true;
    if (action === 'pause') update.status = 'PAUSED';
    if (action === 'resume') update.status = 'ACTIVE';
    if (action === 'close') update.status = 'CLOSED';
    const job = await Job.findByIdAndUpdate(id, update, { new: true });
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });
    res.json({ success: true, data: job });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
