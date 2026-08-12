import { Request, Response } from 'express';
import Resume from '../models/Resume';

export const getResume = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user._id;
    const resume = await Resume.findOne({ userId });
    res.json({ success: true, data: resume });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const saveResume = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user._id;
    const payload = req.body;
    const resume = await Resume.findOneAndUpdate({ userId }, { ...payload, userId }, { upsert: true, new: true });
    res.json({ success: true, data: resume });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
