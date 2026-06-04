import mongoose from 'mongoose';

import { app } from './app';
import { baseUrl, MONGO_URI, PORT } from './config';

async function startServer(): Promise<void> {
  await mongoose.connect(MONGO_URI, { dbName: 'octofit_db' });

  app.listen(PORT, () => {
    console.log(`OctoFit backend listening on ${baseUrl}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start backend:', error);
  process.exit(1);
});
