import { Request, Response } from 'express';
import Category from '../models/Category';
import Job from '../models/Job';

export const listCategories = async (req: Request, res: Response) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    const counts = await Job.aggregate([
      { $match: { status: 'ACTIVE' } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
    ]);
    const categoriesWithCount = categories.map((cat) => ({
      ...cat.toObject(),
      count: counts.find((item) => item._id === cat.name)?.count || 0,
    }));
    res.json({ success: true, data: categoriesWithCount });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
