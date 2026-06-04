import { Team } from '../models/Team';
import { createResourceRouter } from './resourceRouter';

export const teamsRouter = createResourceRouter(Team);
