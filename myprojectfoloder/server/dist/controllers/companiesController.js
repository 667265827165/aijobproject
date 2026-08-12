"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.listCompanies = exports.getCompany = exports.updateCompany = exports.createCompany = void 0;
const Company_1 = __importDefault(require("../models/Company"));
const createCompany = async (req, res) => {
    try {
        const payload = req.body;
        const c = await Company_1.default.create(payload);
        res.status(201).json({ success: true, data: c });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.createCompany = createCompany;
const updateCompany = async (req, res) => {
    try {
        const { id } = req.params;
        const c = await Company_1.default.findByIdAndUpdate(id, req.body, { new: true });
        if (!c)
            return res.status(404).json({ success: false, message: 'Company not found' });
        res.json({ success: true, data: c });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.updateCompany = updateCompany;
const getCompany = async (req, res) => {
    try {
        const { id } = req.params;
        const c = await Company_1.default.findById(id);
        if (!c)
            return res.status(404).json({ success: false, message: 'Company not found' });
        res.json({ success: true, data: c });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.getCompany = getCompany;
const listCompanies = async (req, res) => {
    try {
        const items = await Company_1.default.find().limit(50).sort({ createdAt: -1 });
        res.json({ success: true, data: items });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.listCompanies = listCompanies;
