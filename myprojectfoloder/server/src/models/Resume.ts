import mongoose, { Schema, Document } from 'mongoose';

export interface IResume extends Document {
  userId: mongoose.Types.ObjectId;
  title?: string;
  summary?: string;
  skills?: string[];
  experience?: any[];
  education?: any[];
  projects?: any[];
  certifications?: string[];
  resumeFile?: string;
}

const ResumeSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: String,
    summary: String,
    skills: [String],
    experience: [Schema.Types.Mixed],
    education: [Schema.Types.Mixed],
    projects: [Schema.Types.Mixed],
    certifications: [String],
    resumeFile: String,
  },
  { timestamps: true }
);

export default mongoose.model<IResume>('Resume', ResumeSchema);
