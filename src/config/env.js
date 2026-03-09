import dotenv from 'dotenv';

dotenv.config();

const required = (name, value) => {
  if (value === undefined || value === null || value === '') {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: Number(process.env.PORT) || 3000,
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5173',

  POSTGRES_USER: required('POSTGRES_USER', process.env.POSTGRES_USER),
  POSTGRES_PASSWORD: required('POSTGRES_PASSWORD', process.env.POSTGRES_PASSWORD),
  POSTGRES_DB: required('POSTGRES_DB', process.env.POSTGRES_DB),
  POSTGRES_PORT: Number(process.env.POSTGRES_PORT) || 5432,
  POSTGRES_HOST: process.env.POSTGRES_HOST || 'localhost',

  PLUGIN_INTERNAL_TOKEN: required('PLUGIN_INTERNAL_TOKEN', process.env.PLUGIN_INTERNAL_TOKEN),
  APP_NAME: process.env.APP_NAME || 'skywars-backend',
  APP_VERSION: process.env.APP_VERSION || '1.0.0',
};

