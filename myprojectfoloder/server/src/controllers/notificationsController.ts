import { Request, Response } from 'express';
import Notification from '../models/Notification';

export const getNotifications = async (req: Request, res: Response) => {
  try {
    const { userId } = req.query as any;
    if (!userId) return res.status(400).json({ success: false, message: 'userId required' });
    const items = await Notification.find({ userId }).sort({ createdAt: -1 });
    const unread = items.filter(i=>!i.isRead).length;
    res.json({ success: true, data: { items, unread } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const markRead = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await Notification.findByIdAndUpdate(id, { isRead: true });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
