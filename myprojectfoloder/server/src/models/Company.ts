import mongoose, { Schema, Document } from 'mongoose';

export interface ICompany extends Document {
  name: string;
  logo?: string;
  coverImage?: string;
  description?: string;
  industry?: string;
  website?: string;
  email?: string;
  phone?: string;
  location?: string;
  city?: string;
  state?: string;
  employeeCount?: number;
  verified?: boolean;
}

const CompanySchema = new Schema(
  {
    name: { type: String, required: true, index: true },
    logo: String,
    coverImage: String,
    description: String,
    industry: String,
    website: String,
    email: String,
    phone: String,
    location: String,
    city: String,
    state: String,
    employeeCount: Number,
    verified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<ICompany>('Company', CompanySchema);
