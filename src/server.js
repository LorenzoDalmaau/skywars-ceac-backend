import { createServer } from 'http';
import app from './app.js';
import { env } from './config/env.js';
import { logger } from './utils/logger.js';

const PORT = env.PORT;

const server = createServer(app);

server.listen(PORT, () => {
  logger.info(`SkyWars API escuchando en puerto ${PORT}`);
});

process.on('unhandledRejection', (err) => {
  logger.error('Unhandled Rejection', err);
  process.exit(1);
});

process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception', err);
  process.exit(1);
});

