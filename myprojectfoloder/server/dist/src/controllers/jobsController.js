"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyJob = exports.createJob = exports.getJob = exports.searchJobs = void 0;
const Job_1 = __importDefault(require("../models/Job"));
const searchJobs = async (req, res) => {
    try {
        const { keyword, city, state, category, skills, salaryMin, salaryMax, experienceMin, experienceMax, jobType, workMode, page = 1, limit = 12, sort = 'recent', } = req.query;
        const filter = { status: 'ACTIVE' };
        if (keyword)
            filter.$text = { $search: keyword };
        if (city)
            filter.city = city;
        if (state)
            filter.state = state;
        if (category)
            filter.category = category;
        if (skills)
            filter.skills = { $in: Array.isArray(skills) ? skills : skills.split(',') };
        if (salaryMin)
            filter.salaryMin = { $gte: Number(salaryMin) };
        if (salaryMax)
            filter.salaryMax = { $lte: Number(salaryMax) };
        if (experienceMin)
            filter.experienceMin = { $gte: Number(experienceMin) };
        if (experienceMax)
            filter.experienceMax = { $lte: Number(experienceMax) };
        if (jobType)
            filter.jobType = jobType;
        if (workMode)
            filter.workMode = workMode;
        const skip = (Number(page) - 1) * Number(limit);
        const sortMap = {
            recent: { createdAt: -1 },
            salaryAsc: { salaryMin: 1 },
            salaryDesc: { salaryMax: -1 },
            views: { views: -1 },
        };
        const total = await Job_1.default.countDocuments(filter);
        const items = await Job_1.default.find(filter)
            .populate('companyId')
            .skip(skip)
            .limit(Number(limit))
            .sort(sortMap[sort] || sortMap.recent);
        res.json({ success: true, data: { total, page: Number(page), limit: Number(limit), items } });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.searchJobs = searchJobs;
const getJob = async (req, res) => {
    try {
        const { id } = req.params;
        const job = await Job_1.default.findById(id).populate('companyId');
        if (!job)
            return res.status(404).json({ success: false, message: 'Job not found' });
        job.views = (job.views || 0) + 1;
        await job.save();
        res.json({ success: true, data: job });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.getJob = getJob;
const createJob = async (req, res) => {
    try {
        const payload = req.body;
        // In real app, require auth and employer role
        const job = await Job_1.default.create({ ...payload, status: payload.status || 'DRAFT' });
        res.status(201).json({ success: true, data: job });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.createJob = createJob;
const applyJob = async (req, res) => {
    try {
        const { id } = req.params;
        const { userId, resumeId, coverLetter } = req.body;
        // Minimal: prevent duplicate application by userId to job
        // For now, just increment count and return success
        const job = await Job_1.default.findById(id);
        if (!job)
            return res.status(404).json({ success: false, message: 'Job not found' });
        job.applicationsCount = (job.applicationsCount || 0) + 1;
        await job.save();
        // Create notification & application model later
        res.json({ success: true, message: 'Applied successfully' });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.applyJob = applyJob;
