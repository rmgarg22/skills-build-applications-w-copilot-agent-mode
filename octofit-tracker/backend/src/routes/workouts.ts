import { Workout } from '../models/Workout';
import { createResourceRouter } from './resourceRouter';

export const workoutsRouter = createResourceRouter(Workout);
