import express from 'express';
import mongoose from 'mongoose';

import { baseUrl, PORT } from './config';
import { MONGO_DB_NAME, MONGO_URI } from './config/database';
import './models/User';
import './models/Team';
import './models/Activity';
import './models/LeaderboardEntry';
import './models/Workout';
import { activitiesRouter } from './routes/activities';
import { leaderboardRouter } from './routes/leaderboard';
import { teamsRouter } from './routes/teams';
import { usersRouter } from './routes/users';
import { workoutsRouter } from './routes/workouts';

export const app = express();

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
  res.json({ baseUrl, mongoUri: MONGO_URI, mongoDb: MONGO_DB_NAME });
});

app.use('/api/users', usersRouter);
app.use('/api/teams', teamsRouter);
app.use('/api/activities', activitiesRouter);
app.use('/api/leaderboard', leaderboardRouter);
app.use('/api/workouts', workoutsRouter);

app.use((error: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(error);
  res.status(500).json({ message: 'Internal server error' });
});
