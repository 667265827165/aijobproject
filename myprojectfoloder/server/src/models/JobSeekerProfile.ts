import mongoose, { Schema, Document } from 'mongoose';

export interface IJobSeekerProfile extends Document {
  userId: mongoose.Types.ObjectId;
  fullName: string;
  phone?: string;
  location?: string;
  city?: string;
  state?: string;
  profileImage?: string;
  headline?: string;
  summary?: string;
  skills?: string[];
  experience?: any[];
  education?: any[];
  projects?: any[];
  expectedSalary?: number;
  preferredJobType?: string;
  preferredWorkMode?: string;
  preferredLocations?: string[];
  resumeUrl?: string;
  profileCompletion?: number;
}

const JobSeekerProfileSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    fullName: String,
    phone: String,
    location: String,
    city: String,
    state: String,
    profileImage: String,
    headline: String,
    summary: String,
    skills: [String],
    experience: [Schema.Types.Mixed],
    education: [Schema.Types.Mixed],
    projects: [Schema.Types.Mixed],
    expectedSalary: Number,
    preferredJobType: String,
    preferredWorkMode: String,
    preferredLocations: [String],
    resumeUrl: String,
    profileCompletion: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model<IJobSeekerProfile>('JobSeekerProfile', JobSeekerProfileSchema);
