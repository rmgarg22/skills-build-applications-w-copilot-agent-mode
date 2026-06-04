import { Schema, model, Types } from 'mongoose';

const leaderboardEntrySchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: 'User', required: true, unique: true },
    points: { type: Number, required: true, default: 0, min: 0 },
    rank: { type: Number, required: true, default: 0, min: 0 },
  },
  { timestamps: true }
);

export const LeaderboardEntry = model('LeaderboardEntry', leaderboardEntrySchema);
