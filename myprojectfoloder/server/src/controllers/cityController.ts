import { Request, Response } from 'express';
import City from '../models/City';
import Job from '../models/Job';

export const listCities = async (req: Request, res: Response) => {
  try {
    const cities = await City.find().sort({ name: 1 });
    const counts = await Job.aggregate([
      { $match: { status: 'ACTIVE' } },
      { $group: { _id: '$city', count: { $sum: 1 } } },
    ]);
    const citiesWithCount = cities.map((city) => ({
      ...city.toObject(),
      jobCount: counts.find((item) => item._id === city.name)?.count || 0,
    }));
    res.json({ success: true, data: citiesWithCount });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
