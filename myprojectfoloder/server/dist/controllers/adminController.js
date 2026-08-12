"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.manageJob = exports.verifyCompany = exports.dashboard = void 0;
const User_1 = __importDefault(require("../models/User"));
const Company_1 = __importDefault(require("../models/Company"));
const Job_1 = __importDefault(require("../models/Job"));
const dashboard = async (req, res) => {
    try {
        const usersCount = await User_1.default.countDocuments();
        const companiesCount = await Company_1.default.countDocuments();
        const jobsCount = await Job_1.default.countDocuments();
        const activeJobsCount = await Job_1.default.countDocuments({ status: 'ACTIVE' });
        res.json({ success: true, data: { usersCount, companiesCount, jobsCount, activeJobsCount } });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.dashboard = dashboard;
const verifyCompany = async (req, res) => {
    try {
        const { id } = req.params;
        const company = await Company_1.default.findByIdAndUpdate(id, { verified: true }, { new: true });
        if (!company)
            return res.status(404).json({ success: false, message: 'Company not found' });
        res.json({ success: true, data: company });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.verifyCompany = verifyCompany;
const manageJob = async (req, res) => {
    try {
        const { id } = req.params;
        const { action } = req.body;
        const update = {};
        if (action === 'verify')
            update.isVerified = true;
        if (action === 'pause')
            update.status = 'PAUSED';
        if (action === 'resume')
            update.status = 'ACTIVE';
        if (action === 'close')
            update.status = 'CLOSED';
        const job = await Job_1.default.findByIdAndUpdate(id, update, { new: true });
        if (!job)
            return res.status(404).json({ success: false, message: 'Job not found' });
        res.json({ success: true, data: job });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.manageJob = manageJob;
