import { Request, Response } from 'express';
import Job from '../models/Job';
import User from '../models/User';

export const searchJobs = async (req: Request, res: Response) => {
  try {
    const {
      keyword,
      city,
      state,
      category,
      skills,
      salaryMin,
      salaryMax,
      experienceMin,
      experienceMax,
      jobType,
      workMode,
      page = 1,
      limit = 12,
      sort = 'recent',
    } = req.query as any;

    const filter: any = { status: 'ACTIVE' };
    if (keyword) filter.$text = { $search: keyword };
    if (city) filter.city = city;
    if (state) filter.state = state;
    if (category) filter.category = category;
    if (skills) filter.skills = { $in: Array.isArray(skills) ? skills : skills.split(',') };
    if (salaryMin) filter.salaryMin = { $gte: Number(salaryMin) };
    if (salaryMax) filter.salaryMax = { $lte: Number(salaryMax) };
    if (experienceMin) filter.experienceMin = { $gte: Number(experienceMin) };
    if (experienceMax) filter.experienceMax = { $lte: Number(experienceMax) };
    if (jobType) filter.jobType = jobType;
    if (workMode) filter.workMode = workMode;

    const skip = (Number(page) - 1) * Number(limit);
    const sortMap: any = {
      recent: { createdAt: -1 },
      salaryAsc: { salaryMin: 1 },
      salaryDesc: { salaryMax: -1 },
      views: { views: -1 },
    };
    const total = await Job.countDocuments(filter);
    const items = await Job.find(filter)
      .populate('companyId')
      .skip(skip)
      .limit(Number(limit))
      .sort(sortMap[sort] || sortMap.recent);
    res.json({ success: true, data: { total, page: Number(page), limit: Number(limit), items } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const getJob = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const job = await Job.findById(id).populate('companyId');
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });
    job.views = (job.views || 0) + 1;
    await job.save();
    res.json({ success: true, data: job });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const createJob = async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    // In real app, require auth and employer role
    const job = await Job.create({ ...payload, status: payload.status || 'DRAFT' });
    res.status(201).json({ success: true, data: job });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const applyJob = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { userId, resumeId, coverLetter } = req.body;
    // Minimal: prevent duplicate application by userId to job
    // For now, just increment count and return success
    const job = await Job.findById(id);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });
    job.applicationsCount = (job.applicationsCount || 0) + 1;
    await job.save();
    // Create notification & application model later
    res.json({ success: true, message: 'Applied successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
