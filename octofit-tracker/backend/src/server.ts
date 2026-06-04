import { app } from './app';
import { baseUrl, PORT } from './config';
import { connectDatabase } from './config/database';

async function startServer(): Promise<void> {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log(`OctoFit backend listening on ${baseUrl}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start backend:', error);
  process.exit(1);
});
