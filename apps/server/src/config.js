import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:3000',
  db: {
    host: process.env.DB_HOST ?? '127.0.0.1',
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? 'root',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_NAME ?? 'rojgarpath',
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT ?? 10),
  },
  jwtSecret: process.env.JWT_SECRET ?? 'development-secret',
  sessionSecret: process.env.SESSION_SECRET ?? 'development-session-secret',
};
