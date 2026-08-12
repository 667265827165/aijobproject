import { Request, Response } from 'express';
import JobSeekerProfile from '../models/JobSeekerProfile';
import EmployerProfile from '../models/EmployerProfile';

export const getProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user._id;
    if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized' });
    const seekerProfile = await JobSeekerProfile.findOne({ userId });
    const employerProfile = await EmployerProfile.findOne({ userId });
    res.json({ success: true, data: { seekerProfile, employerProfile } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const saveJobSeekerProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user._id;
    const payload = req.body;
    const profile = await JobSeekerProfile.findOneAndUpdate({ userId }, { ...payload, userId }, { upsert: true, new: true });
    res.json({ success: true, data: profile });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const saveEmployerProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user._id;
    const payload = req.body;
    const profile = await EmployerProfile.findOneAndUpdate({ userId }, { ...payload, userId }, { upsert: true, new: true });
    res.json({ success: true, data: profile });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
