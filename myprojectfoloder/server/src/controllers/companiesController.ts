import { Request, Response } from 'express';
import Company from '../models/Company';

export const createCompany = async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    const c = await Company.create(payload);
    res.status(201).json({ success: true, data: c });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const updateCompany = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const c = await Company.findByIdAndUpdate(id, req.body, { new: true });
    if (!c) return res.status(404).json({ success: false, message: 'Company not found' });
    res.json({ success: true, data: c });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const getCompany = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const c = await Company.findById(id);
    if (!c) return res.status(404).json({ success: false, message: 'Company not found' });
    res.json({ success: true, data: c });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const listCompanies = async (req: Request, res: Response) => {
  try {
    const items = await Company.find().limit(50).sort({ createdAt: -1 });
    res.json({ success: true, data: items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
