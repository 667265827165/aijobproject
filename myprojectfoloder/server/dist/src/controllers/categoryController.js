"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.listCategories = void 0;
const Category_1 = __importDefault(require("../models/Category"));
const Job_1 = __importDefault(require("../models/Job"));
const listCategories = async (req, res) => {
    try {
        const categories = await Category_1.default.find().sort({ name: 1 });
        const counts = await Job_1.default.aggregate([
            { $match: { status: 'ACTIVE' } },
            { $group: { _id: '$category', count: { $sum: 1 } } },
        ]);
        const categoriesWithCount = categories.map((cat) => ({
            ...cat.toObject(),
            count: counts.find((item) => item._id === cat.name)?.count || 0,
        }));
        res.json({ success: true, data: categoriesWithCount });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.listCategories = listCategories;
