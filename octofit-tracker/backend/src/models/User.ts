import { Schema, model } from 'mongoose';

const userSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    displayName: { type: String, required: true, trim: true },
    profileBio: { type: String, default: '' },
  },
  { timestamps: true }
);

export const User = model('User', userSchema);
