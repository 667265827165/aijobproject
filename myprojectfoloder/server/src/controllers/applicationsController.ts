import { Request, Response } from 'express';
import Application from '../models/Application';
import Job from '../models/Job';
import Notification from '../models/Notification';

export const applyToJob = async (req: Request, res: Response) => {
  try {
    const { jobId } = req.params;
    const { userId, resumeId, coverLetter } = req.body;
    if (!userId) return res.status(400).json({ success: false, message: 'userId required' });
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });
    // prevent duplicate by unique index
    try {
      const app = await Application.create({ jobId, jobSeekerId: userId, resumeId, coverLetter });
      job.applicationsCount = (job.applicationsCount || 0) + 1;
      await job.save();
      // notify employer
      await Notification.create({ userId: job.employerId, title: 'New application', message: `New application for ${job.title}` });
      await Notification.create({ userId, title: 'Application submitted', message: `You applied to ${job.title}` });
      return res.status(201).json({ success: true, data: app });
    } catch (err:any) {
      if (err.code === 11000) return res.status(409).json({ success: false, message: 'Already applied' });
      throw err;
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const myApplications = async (req: Request, res: Response) => {
  try {
    const { userId } = req.query as any;
    if (!userId) return res.status(400).json({ success: false, message: 'userId required' });
    const items = await Application.find({ jobSeekerId: userId }).sort({ appliedAt: -1 }).populate('jobId');
    res.json({ success: true, data: items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const employerApplications = async (req: Request, res: Response) => {
  try {
    const { employerId } = req.query as any;
    if (!employerId) return res.status(400).json({ success: false, message: 'employerId required' });
    // find jobs by employer and then applications
    const jobs = await Job.find({ employerId }).select('_id');
    const jobIds = jobs.map(j=>j._id);
    const items = await Application.find({ jobId: { $in: jobIds } }).sort({ appliedAt: -1 }).populate('jobId').populate('jobSeekerId');
    res.json({ success: true, data: items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const updateApplicationStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const app = await Application.findByIdAndUpdate(id, { status }, { new: true });
    if (!app) return res.status(404).json({ success: false, message: 'Application not found' });
    // notify candidate
    await Notification.create({ userId: app.jobSeekerId, title: 'Application status updated', message: `Your application status: ${status}` });
    res.json({ success: true, data: app });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
