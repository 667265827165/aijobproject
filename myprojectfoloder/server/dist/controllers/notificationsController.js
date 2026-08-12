"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.markRead = exports.getNotifications = void 0;
const Notification_1 = __importDefault(require("../models/Notification"));
const getNotifications = async (req, res) => {
    try {
        const { userId } = req.query;
        if (!userId)
            return res.status(400).json({ success: false, message: 'userId required' });
        const items = await Notification_1.default.find({ userId }).sort({ createdAt: -1 });
        const unread = items.filter(i => !i.isRead).length;
        res.json({ success: true, data: { items, unread } });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.getNotifications = getNotifications;
const markRead = async (req, res) => {
    try {
        const { id } = req.params;
        await Notification_1.default.findByIdAndUpdate(id, { isRead: true });
        res.json({ success: true });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.markRead = markRead;
