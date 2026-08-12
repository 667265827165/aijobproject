import { Request, Response } from 'express';
import Interview from '../models/Interview';
import Notification from '../models/Notification';

export const scheduleInterview = async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    const inv = await Interview.create(payload);
    // notify candidate and employer
    await Notification.create({ userId: inv.candidateId, title: 'Interview scheduled', message: `Interview for ${inv.jobId} on ${inv.date}` });
    await Notification.create({ userId: inv.employerId, title: 'Interview scheduled', message: `Interview with ${inv.candidateId} on ${inv.date}` });
    res.status(201).json({ success: true, data: inv });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const listInterviewsForUser = async (req: Request, res: Response) => {
  try {
    const { userId } = req.query as any;
    if (!userId) return res.status(400).json({ success: false, message: 'userId required' });
    const items = await Interview.find({ $or: [{ candidateId: userId }, { employerId: userId }] }).sort({ date: 1 });
    res.json({ success: true, data: items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
