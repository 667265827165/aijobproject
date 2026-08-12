"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorize = exports.protect = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = __importDefault(require("../models/User"));
const protect = async (req, res, next) => {
    try {
        const auth = req.headers.authorization;
        if (!auth || !auth.startsWith('Bearer '))
            return res.status(401).json({ success: false, message: 'Unauthorized' });
        const token = auth.split(' ')[1];
        const secret = process.env.JWT_SECRET || 'dev_secret';
        const decoded = jsonwebtoken_1.default.verify(token, secret);
        const user = await User_1.default.findById(decoded.id).select('-passwordHash');
        if (!user)
            return res.status(401).json({ success: false, message: 'Unauthorized' });
        req.user = user;
        next();
    }
    catch (err) {
        console.error(err);
        res.status(401).json({ success: false, message: 'Unauthorized' });
    }
};
exports.protect = protect;
const authorize = (roles) => (req, res, next) => {
    if (!req.user)
        return res.status(401).json({ success: false, message: 'Unauthorized' });
    if (!roles.includes(req.user.role))
        return res.status(403).json({ success: false, message: 'Forbidden' });
    next();
};
exports.authorize = authorize;
