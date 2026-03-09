import { testDatabaseConnection } from '../config/database.js';

export const healthController = {
  getStatus: async (req, res, next) => {
    try {
      const dbOk = await testDatabaseConnection();

      return res.status(200).json({
        status: 'ok',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        services: {
          database: dbOk ? 'up' : 'down',
        },
      });
    } catch (error) {
      return next(error);
    }
  },
};

