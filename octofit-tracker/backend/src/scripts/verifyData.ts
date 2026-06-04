import { AddressInfo } from 'net';

import mongoose from 'mongoose';

import { app } from '../app';
import { MONGO_URI } from '../config';

const endpoints = [
  '/api/users/',
  '/api/teams/',
  '/api/activities/',
  '/api/leaderboard/',
  '/api/workouts/',
];

async function verifyData(): Promise<void> {
  await mongoose.connect(MONGO_URI, { dbName: 'octofit_db' });

  const server = app.listen(0, '127.0.0.1');

  try {
    await new Promise<void>((resolve) => {
      server.once('listening', resolve);
    });

    const { port } = server.address() as AddressInfo;

    for (const endpoint of endpoints) {
      const response = await fetch(`http://127.0.0.1:${port}${endpoint}`);

      if (!response.ok) {
        throw new Error(`${endpoint} returned HTTP ${response.status}`);
      }

      const body = (await response.json()) as unknown[];

      if (!Array.isArray(body) || body.length === 0) {
        throw new Error(`${endpoint} did not return seeded records`);
      }

      console.log(`${endpoint} returned ${body.length} records`);
    }
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => {
        if (error) {
          reject(error);
          return;
        }

        resolve();
      });
    });
    await mongoose.disconnect();
  }
}

verifyData().catch((error) => {
  console.error('API data verification failed:', error);
  process.exitCode = 1;
});
