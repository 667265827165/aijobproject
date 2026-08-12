import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../src/models/User';
import Job from '../src/models/Job';
import Company from '../src/models/Company';
import City from '../src/models/City';
import Category from '../src/models/Category';

dotenv.config();

const db = process.env.DATABASE_URL || 'mongodb://localhost:27017/jobflow';

const cityList = ['Hyderabad','Bengaluru','Chennai','Mumbai','Delhi','Pune','Kolkata','Gurugram','Noida','Vijayawada','Visakhapatnam','Rajahmundry','Bhimavaram','Tadepalligudem','Eluru','Surat','Ahmedabad','Lucknow','Indore','Bhopal'];
const categories = ['Technology','Engineering','Healthcare','Finance','Retail','Driving','Delivery','Construction','Hospitality','Education','Marketing','Design','Administration','Freelance','Internships'];

async function seed() {
  await mongoose.connect(db);
  console.log('Seeding database...');
  await User.deleteMany({});
  await Job.deleteMany({});
  await Company.deleteMany({});
  await City.deleteMany({});
  await Category.deleteMany({});

  const bcrypt = require('bcryptjs');
  const salt = await bcrypt.genSalt(10);
  const hashed = await bcrypt.hash('demo123', salt);
  const demoSeeker = await User.create({ name: 'Demo Seeker', email: 'demo-seeker@example.com', passwordHash: hashed, role: 'JOB_SEEKER', isVerified: true });
  const demoEmployer = await User.create({ name: 'Demo Employer', email: 'demo-employer@example.com', passwordHash: hashed, role: 'EMPLOYER', isVerified: true });
  const demoAdmin = await User.create({ name: 'Demo Admin', email: 'demo-admin@example.com', passwordHash: hashed, role: 'ADMIN', isVerified: true });

  // categories
  for (const c of categories) { await Category.create({ name: c }); }

  // cities
  for (const c of cityList) { await City.create({ name: c, state: 'State', jobCount: 0 }); }

  // companies
  const companies = [] as any[];
  for (let i = 0; i < 15; i++) {
    const comp = await Company.create({ name: `Acme Corp ${i+1}`, industry: ['Technology','Retail','Finance'][i%3], city: cityList[i % cityList.length], verified: i%3===0 });
    companies.push(comp);
  }

  // create 60 jobs across cities and categories
  const jobTitles = ['React Developer','Full Stack Engineer','Data Analyst','UI/UX Designer','AI Engineer','Driver','Electrician','Accountant','Teacher','Cook'];
  for (let i = 0; i < 60; i++) {
    const city = cityList[i % cityList.length];
    const title = jobTitles[i % jobTitles.length] + (i+1);
    const company = companies[i % companies.length];
    const category = categories[i % categories.length];
    const job = await Job.create({
      title,
      description: `Sample description for ${title}`,
      companyId: company._id,
      employerId: demoEmployer._id,
      category,
      skills: ['Communication','Teamwork','Problem Solving'].slice(0, (i%3)+1),
      location: city,
      city,
      salaryMin: 3 + (i%10),
      salaryMax: 5 + (i%10),
      status: 'ACTIVE',
      isVerified: true,
    });
    // increment city count
    await City.findOneAndUpdate({ name: city }, { $inc: { jobCount: 1 } });
  }

  console.log('Seed complete');
  process.exit(0);
}

seed().catch((e) => { console.error(e); process.exit(1); });
