"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveEmployerProfile = exports.saveJobSeekerProfile = exports.getProfile = void 0;
const JobSeekerProfile_1 = __importDefault(require("../models/JobSeekerProfile"));
const EmployerProfile_1 = __importDefault(require("../models/EmployerProfile"));
const getProfile = async (req, res) => {
    try {
        const userId = req.user._id;
        if (!userId)
            return res.status(401).json({ success: false, message: 'Unauthorized' });
        const seekerProfile = await JobSeekerProfile_1.default.findOne({ userId });
        const employerProfile = await EmployerProfile_1.default.findOne({ userId });
        res.json({ success: true, data: { seekerProfile, employerProfile } });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.getProfile = getProfile;
const saveJobSeekerProfile = async (req, res) => {
    try {
        const userId = req.user._id;
        const payload = req.body;
        const profile = await JobSeekerProfile_1.default.findOneAndUpdate({ userId }, { ...payload, userId }, { upsert: true, new: true });
        res.json({ success: true, data: profile });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.saveJobSeekerProfile = saveJobSeekerProfile;
const saveEmployerProfile = async (req, res) => {
    try {
        const userId = req.user._id;
        const payload = req.body;
        const profile = await EmployerProfile_1.default.findOneAndUpdate({ userId }, { ...payload, userId }, { upsert: true, new: true });
        res.json({ success: true, data: profile });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.saveEmployerProfile = saveEmployerProfile;
