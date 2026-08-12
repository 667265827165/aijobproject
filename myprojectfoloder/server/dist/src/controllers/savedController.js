"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSaved = exports.unsaveJob = exports.saveJob = void 0;
const SavedJob_1 = __importDefault(require("../models/SavedJob"));
const saveJob = async (req, res) => {
    try {
        const { id } = req.params; // job id
        const { userId } = req.body;
        if (!userId)
            return res.status(400).json({ success: false, message: 'userId required' });
        try {
            const saved = await SavedJob_1.default.create({ userId, jobId: id });
            return res.status(201).json({ success: true, data: saved });
        }
        catch (err) {
            if (err.code === 11000)
                return res.status(409).json({ success: false, message: 'Already saved' });
            throw err;
        }
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.saveJob = saveJob;
const unsaveJob = async (req, res) => {
    try {
        const { id } = req.params;
        const { userId } = req.body;
        await SavedJob_1.default.findOneAndDelete({ userId, jobId: id });
        res.json({ success: true });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.unsaveJob = unsaveJob;
const getSaved = async (req, res) => {
    try {
        const { userId } = req.query;
        if (!userId)
            return res.status(400).json({ success: false, message: 'userId required' });
        const items = await SavedJob_1.default.find({ userId }).populate('jobId');
        res.json({ success: true, data: items });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.getSaved = getSaved;
