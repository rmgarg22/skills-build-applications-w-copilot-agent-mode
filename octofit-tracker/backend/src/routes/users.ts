import { User } from '../models/User';
import { createResourceRouter } from './resourceRouter';

export const usersRouter = createResourceRouter(User);
