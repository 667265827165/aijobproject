import mongoose, { Schema, Document } from 'mongoose';

export interface ICity extends Document {
  name: string;
  state?: string;
  jobCount?: number;
}

const CitySchema = new Schema(
  {
    name: { type: String, required: true, unique: true },
    state: String,
    jobCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model<ICity>('City', CitySchema);
