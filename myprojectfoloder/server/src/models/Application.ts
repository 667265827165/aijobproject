import mongoose, { Schema, Document } from 'mongoose';

export type AppStatus = 'APPLIED'|'VIEWED'|'SHORTLISTED'|'INTERVIEW'|'SELECTED'|'REJECTED';

export interface IApplication extends Document {
  jobId: mongoose.Types.ObjectId;
  jobSeekerId: mongoose.Types.ObjectId;
  resumeId?: mongoose.Types.ObjectId;
  coverLetter?: string;
  status: AppStatus;
  appliedAt: Date;
  updatedAt: Date;
}

const ApplicationSchema = new Schema(
  {
    jobId: { type: Schema.Types.ObjectId, ref: 'Job', required: true },
    jobSeekerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    resumeId: { type: Schema.Types.ObjectId, ref: 'Resume' },
    coverLetter: String,
    status: { type: String, enum: ['APPLIED','VIEWED','SHORTLISTED','INTERVIEW','SELECTED','REJECTED'], default: 'APPLIED' },
  },
  { timestamps: { createdAt: 'appliedAt', updatedAt: 'updatedAt' } }
);

ApplicationSchema.index({ jobId: 1, jobSeekerId: 1 }, { unique: true });

export default mongoose.model<IApplication>('Application', ApplicationSchema);
