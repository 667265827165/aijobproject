"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const User_1 = __importDefault(require("../src/models/User"));
const Job_1 = __importDefault(require("../src/models/Job"));
const Company_1 = __importDefault(require("../src/models/Company"));
const City_1 = __importDefault(require("../src/models/City"));
const Category_1 = __importDefault(require("../src/models/Category"));
dotenv_1.default.config();
const db = process.env.DATABASE_URL || 'mongodb://localhost:27017/jobflow';
const cityList = ['Hyderabad', 'Bengaluru', 'Chennai', 'Mumbai', 'Delhi', 'Pune', 'Kolkata', 'Gurugram', 'Noida', 'Vijayawada', 'Visakhapatnam', 'Rajahmundry', 'Bhimavaram', 'Tadepalligudem', 'Eluru', 'Surat', 'Ahmedabad', 'Lucknow', 'Indore', 'Bhopal'];
const categories = ['Technology', 'Engineering', 'Healthcare', 'Finance', 'Retail', 'Driving', 'Delivery', 'Construction', 'Hospitality', 'Education', 'Marketing', 'Design', 'Administration', 'Freelance', 'Internships'];
async function seed() {
    await mongoose_1.default.connect(db);
    console.log('Seeding database...');
    await User_1.default.deleteMany({});
    await Job_1.default.deleteMany({});
    await Company_1.default.deleteMany({});
    await City_1.default.deleteMany({});
    await Category_1.default.deleteMany({});
    const bcrypt = require('bcryptjs');
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash('demo123', salt);
    const demoSeeker = await User_1.default.create({ name: 'Demo Seeker', email: 'demo-seeker@example.com', passwordHash: hashed, role: 'JOB_SEEKER', isVerified: true });
    const demoEmployer = await User_1.default.create({ name: 'Demo Employer', email: 'demo-employer@example.com', passwordHash: hashed, role: 'EMPLOYER', isVerified: true });
    const demoAdmin = await User_1.default.create({ name: 'Demo Admin', email: 'demo-admin@example.com', passwordHash: hashed, role: 'ADMIN', isVerified: true });
    // categories
    for (const c of categories) {
        await Category_1.default.create({ name: c });
    }
    // cities
    for (const c of cityList) {
        await City_1.default.create({ name: c, state: 'State', jobCount: 0 });
    }
    // companies
    const companies = [];
    for (let i = 0; i < 15; i++) {
        const comp = await Company_1.default.create({ name: `Acme Corp ${i + 1}`, industry: ['Technology', 'Retail', 'Finance'][i % 3], city: cityList[i % cityList.length], verified: i % 3 === 0 });
        companies.push(comp);
    }
    // create 60 jobs across cities and categories
    const jobTitles = ['React Developer', 'Full Stack Engineer', 'Data Analyst', 'UI/UX Designer', 'AI Engineer', 'Driver', 'Electrician', 'Accountant', 'Teacher', 'Cook'];
    for (let i = 0; i < 60; i++) {
        const city = cityList[i % cityList.length];
        const title = jobTitles[i % jobTitles.length] + (i + 1);
        const company = companies[i % companies.length];
        const category = categories[i % categories.length];
        const job = await Job_1.default.create({
            title,
            description: `Sample description for ${title}`,
            companyId: company._id,
            employerId: demoEmployer._id,
            category,
            skills: ['Communication', 'Teamwork', 'Problem Solving'].slice(0, (i % 3) + 1),
            location: city,
            city,
            salaryMin: 3 + (i % 10),
            salaryMax: 5 + (i % 10),
            status: 'ACTIVE',
            isVerified: true,
        });
        // increment city count
        await City_1.default.findOneAndUpdate({ name: city }, { $inc: { jobCount: 1 } });
    }
    console.log('Seed complete');
    process.exit(0);
}
seed().catch((e) => { console.error(e); process.exit(1); });
