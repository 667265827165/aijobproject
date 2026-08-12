"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.listCities = void 0;
const City_1 = __importDefault(require("../models/City"));
const Job_1 = __importDefault(require("../models/Job"));
const listCities = async (req, res) => {
    try {
        const cities = await City_1.default.find().sort({ name: 1 });
        const counts = await Job_1.default.aggregate([
            { $match: { status: 'ACTIVE' } },
            { $group: { _id: '$city', count: { $sum: 1 } } },
        ]);
        const citiesWithCount = cities.map((city) => ({
            ...city.toObject(),
            jobCount: counts.find((item) => item._id === city.name)?.count || 0,
        }));
        res.json({ success: true, data: citiesWithCount });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};
exports.listCities = listCities;
