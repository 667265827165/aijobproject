"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateApplicationStatus = exports.employerApplications = exports.myApplications = exports.applyToJob = void 0;
const Application_1 = __importDefault(require("../models/Application"));
const Job_1 = __importDefault(require("../models/Job"));
const Notification_1 = __importDefault(require("../models/Notification"));
const applyToJob = async (req, res) => {
    try {
        const { jobId } = req.params;
        const { userId, resumeId, coverLetter } = req.body;
        if (!userId)
            return res.status(400).json({ success: false, message: 'userId required' });
        const job = await Job_1.default.findById(jobId);
        if (!job)
            return res.status(404).json({ success: false, message: 'Job not found' });
        // prevent duplicate by unique index
        try {
            const app = await Application_1.default.create({ jobId, jobSeekerId: userId, resumeId, coverLetter });
            job.applicationsCount = (job.applicationsCount || 0) + 1;
            await job.save();
            // notify employer
            await Notification_1.default.create({ userId: job.employerId, title: 'New application', message: `New application for ${job.title}` });
            await Notification_1.default.create({ userId, title: 'Application submitted', message: `You applied to ${job.title}` });
            return res.status(201).json({ success: true, data: app });
        }
        catch (err) {
            if (err.code === 11000)
                return res.status(409).json({ success: false, message: 'Already applied' });
            throw err;
        }
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.applyToJob = applyToJob;
const myApplications = async (req, res) => {
    try {
        const { userId } = req.query;
        if (!userId)
            return res.status(400).json({ success: false, message: 'userId required' });
        const items = await Application_1.default.find({ jobSeekerId: userId }).sort({ appliedAt: -1 }).populate('jobId');
        res.json({ success: true, data: items });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.myApplications = myApplications;
const employerApplications = async (req, res) => {
    try {
        const { employerId } = req.query;
        if (!employerId)
            return res.status(400).json({ success: false, message: 'employerId required' });
        // find jobs by employer and then applications
        const jobs = await Job_1.default.find({ employerId }).select('_id');
        const jobIds = jobs.map(j => j._id);
        const items = await Application_1.default.find({ jobId: { $in: jobIds } }).sort({ appliedAt: -1 }).populate('jobId').populate('jobSeekerId');
        res.json({ success: true, data: items });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.employerApplications = employerApplications;
const updateApplicationStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const app = await Application_1.default.findByIdAndUpdate(id, { status }, { new: true });
        if (!app)
            return res.status(404).json({ success: false, message: 'Application not found' });
        // notify candidate
        await Notification_1.default.create({ userId: app.jobSeekerId, title: 'Application status updated', message: `Your application status: ${status}` });
        res.json({ success: true, data: app });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.updateApplicationStatus = updateApplicationStatus;
