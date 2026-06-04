import mongoose from 'mongoose';

export const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/octofit_db';
export const MONGO_DB_NAME = 'octofit_db';

export function connectDatabase(): Promise<typeof mongoose> {
  return mongoose.connect(MONGO_URI, { dbName: MONGO_DB_NAME });
}
