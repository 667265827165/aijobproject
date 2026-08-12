import mongoose, { Schema, Document } from 'mongoose';

export type InterviewStatus = 'SCHEDULED'|'COMPLETED'|'CANCELLED';

export interface IInterview extends Document {
  applicationId?: mongoose.Types.ObjectId;
  jobId: mongoose.Types.ObjectId;
  candidateId: mongoose.Types.ObjectId;
  employerId: mongoose.Types.ObjectId;
  date: Date;
  meetingLink?: string;
  notes?: string;
  status: InterviewStatus;
}

const InterviewSchema = new Schema(
  {
    applicationId: { type: Schema.Types.ObjectId, ref: 'Application' },
    jobId: { type: Schema.Types.ObjectId, ref: 'Job', required: true },
    candidateId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    employerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, required: true },
    meetingLink: String,
    notes: String,
    status: { type: String, enum: ['SCHEDULED','COMPLETED','CANCELLED'], default: 'SCHEDULED' },
  },
  { timestamps: true }
);

export default mongoose.model<IInterview>('Interview', InterviewSchema);
