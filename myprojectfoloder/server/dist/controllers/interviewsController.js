"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.listInterviewsForUser = exports.scheduleInterview = void 0;
const Interview_1 = __importDefault(require("../models/Interview"));
const Notification_1 = __importDefault(require("../models/Notification"));
const scheduleInterview = async (req, res) => {
    try {
        const payload = req.body;
        const inv = await Interview_1.default.create(payload);
        // notify candidate and employer
        await Notification_1.default.create({ userId: inv.candidateId, title: 'Interview scheduled', message: `Interview for ${inv.jobId} on ${inv.date}` });
        await Notification_1.default.create({ userId: inv.employerId, title: 'Interview scheduled', message: `Interview with ${inv.candidateId} on ${inv.date}` });
        res.status(201).json({ success: true, data: inv });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.scheduleInterview = scheduleInterview;
const listInterviewsForUser = async (req, res) => {
    try {
        const { userId } = req.query;
        if (!userId)
            return res.status(400).json({ success: false, message: 'userId required' });
        const items = await Interview_1.default.find({ $or: [{ candidateId: userId }, { employerId: userId }] }).sort({ date: 1 });
        res.json({ success: true, data: items });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.listInterviewsForUser = listInterviewsForUser;
