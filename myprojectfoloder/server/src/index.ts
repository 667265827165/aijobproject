import express from 'express';
import dotenv from 'dotenv';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import apiRouter from './routes';

dotenv.config();

const PORT = process.env.PORT || 4000;
const app = express();

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));

const limiter = rateLimit({ windowMs: 60_000, max: 200 });
app.use(limiter);

app.use('/api', apiRouter);

app.get('/', (req, res) => res.json({ success: true, data: 'JobFlow API' }));

async function start() {
  const db = process.env.DATABASE_URL || 'mongodb://localhost:27017/jobflow';
  try {
    await mongoose.connect(db);
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
}

start();
