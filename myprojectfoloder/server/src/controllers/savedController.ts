import { Request, Response } from 'express';
import SavedJob from '../models/SavedJob';

export const saveJob = async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // job id
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ success: false, message: 'userId required' });
    try {
      const saved = await SavedJob.create({ userId, jobId: id });
      return res.status(201).json({ success: true, data: saved });
    } catch (err:any) {
      if (err.code === 11000) return res.status(409).json({ success: false, message: 'Already saved' });
      throw err;
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const unsaveJob = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;
    await SavedJob.findOneAndDelete({ userId, jobId: id });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const getSaved = async (req: Request, res: Response) => {
  try {
    const { userId } = req.query as any;
    if (!userId) return res.status(400).json({ success: false, message: 'userId required' });
    const items = await SavedJob.find({ userId }).populate('jobId');
    res.json({ success: true, data: items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
