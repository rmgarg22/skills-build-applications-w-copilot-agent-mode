import { Activity } from '../models/Activity';
import { createResourceRouter } from './resourceRouter';

export const activitiesRouter = createResourceRouter(Activity);
