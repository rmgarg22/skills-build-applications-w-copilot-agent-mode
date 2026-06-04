import express from 'express';
import mongoose from 'mongoose';

import './models/User';
import './models/Team';
import './models/Activity';
import './models/LeaderboardEntry';
import './models/Workout';

const app = express();
const PORT = Number(process.env.PORT) || 8000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/octofit_db';

const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : 'http://localhost:8000';

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'octofit-tracker-backend',
    port: PORT,
    mongo: mongoose.connection.readyState,
  });
});

app.get('/api/config', (_req, res) => {
  res.json({ baseUrl, mongoUri: MONGO_URI, mongoDb: 'octofit_db' });
});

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
