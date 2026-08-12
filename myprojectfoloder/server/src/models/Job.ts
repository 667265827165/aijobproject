import mongoose, { Schema, Document } from 'mongoose';

export type JobStatus = 'DRAFT' | 'ACTIVE' | 'PAUSED' | 'CLOSED' | 'EXPIRED';

export interface IJob extends Document {
  title: string;
  description: string;
  companyId: mongoose.Types.ObjectId;
  employerId: mongoose.Types.ObjectId;
  category: string;
  skills: string[];
  location: string;
  city: string;
  state?: string;
  country?: string;
  salaryMin?: number;
  salaryMax?: number;
  salaryType?: string;
  experienceMin?: number;
  experienceMax?: number;
  jobType?: string;
  workMode?: string;
  requirements?: string[];
  responsibilities?: string[];
  benefits?: string[];
  status: JobStatus;
  isVerified: boolean;
  views: number;
  applicationsCount: number;
  createdAt: Date;
  updatedAt: Date;
  expiresAt?: Date;
}

const JobSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    companyId: { type: Schema.Types.ObjectId, ref: 'Company' },
    employerId: { type: Schema.Types.ObjectId, ref: 'User' },
    category: { type: String, index: true },
    skills: { type: [String], default: [] },
    location: { type: String },
    city: { type: String, index: true },
    state: String,
    country: String,
    salaryMin: Number,
    salaryMax: Number,
    salaryType: String,
    experienceMin: Number,
    experienceMax: Number,
    jobType: String,
    workMode: String,
    requirements: [String],
    responsibilities: [String],
    benefits: [String],
    status: { type: String, enum: ['DRAFT','ACTIVE','PAUSED','CLOSED','EXPIRED'], default: 'DRAFT' },
    isVerified: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
    applicationsCount: { type: Number, default: 0 },
    expiresAt: Date,
  },
  { timestamps: true }
);

JobSchema.index({ title: 'text', description: 'text', skills: 'text', category: 'text', location: 'text', city: 'text' });

export default mongoose.model<IJob>('Job', JobSchema);
