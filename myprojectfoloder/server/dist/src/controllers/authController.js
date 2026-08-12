"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const User_1 = __importDefault(require("../models/User"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const signToken = (user) => {
    const secret = process.env.JWT_SECRET || 'dev_secret';
    return jsonwebtoken_1.default.sign({ id: user._id, role: user.role }, secret, { expiresIn: '7d' });
};
const register = async (req, res) => {
    try {
        const { name, email, password, phone, role } = req.body;
        if (!email || !password || !name)
            return res.status(400).json({ success: false, message: 'Missing fields' });
        const existing = await User_1.default.findOne({ email });
        if (existing)
            return res.status(409).json({ success: false, message: 'Email already registered' });
        const salt = await bcryptjs_1.default.genSalt(10);
        const hash = await bcryptjs_1.default.hash(password, salt);
        const user = await User_1.default.create({ name, email, passwordHash: hash, phone, role: role || 'JOB_SEEKER' });
        const token = signToken(user);
        res.json({ success: true, data: { user: { id: user._id, email: user.email, name: user.name, role: user.role }, token } });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return res.status(400).json({ success: false, message: 'Missing fields' });
        const user = await User_1.default.findOne({ email });
        if (!user)
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        const ok = await bcryptjs_1.default.compare(password, user.passwordHash);
        if (!ok)
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        const token = signToken(user);
        res.json({ success: true, data: { user: { id: user._id, email: user.email, name: user.name, role: user.role }, token } });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.login = login;
