import mongoose, { Schema, Document } from 'mongoose';

export interface IEmployerProfile extends Document {
  userId: mongoose.Types.ObjectId;
  companyId: mongoose.Types.ObjectId;
  fullName: string;
  designation?: string;
  phone?: string;
  profileImage?: string;
}

const EmployerProfileSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    companyId: { type: Schema.Types.ObjectId, ref: 'Company', required: true },
    fullName: { type: String, required: true },
    designation: String,
    phone: String,
    profileImage: String,
  },
  { timestamps: true }
);

export default mongoose.model<IEmployerProfile>('EmployerProfile', EmployerProfileSchema);
