"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveResume = exports.getResume = void 0;
const Resume_1 = __importDefault(require("../models/Resume"));
const getResume = async (req, res) => {
    try {
        const userId = req.user._id;
        const resume = await Resume_1.default.findOne({ userId });
        res.json({ success: true, data: resume });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.getResume = getResume;
const saveResume = async (req, res) => {
    try {
        const userId = req.user._id;
        const payload = req.body;
        const resume = await Resume_1.default.findOneAndUpdate({ userId }, { ...payload, userId }, { upsert: true, new: true });
        res.json({ success: true, data: resume });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.saveResume = saveResume;
