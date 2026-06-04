import { LeaderboardEntry } from '../models/LeaderboardEntry';
import { createResourceRouter } from './resourceRouter';

export const leaderboardRouter = createResourceRouter(LeaderboardEntry);
