import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';

import { config } from './config.js';
import { testDatabaseConnection } from './db/pool.js';
import { seedDatabase } from './db/seed.js';
import publicRouter from './routes/public.js';
import adminRouter from './routes/admin.js';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: [config.corsOrigin, 'http://localhost:3000', 'http://localhost:5173'],
    credentials: true,
  }),
);
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan(config.nodeEnv === 'production' ? 'combined' : 'dev'));

app.use('/api', publicRouter);
app.use('/api/admin', adminRouter);

app.get('/health', async (_req, res) => {
  const isDbReady = await testDatabaseConnection();

  res.json({
    ok: true,
    service: 'rojgarpath-server',
    environment: config.nodeEnv,
    database: isDbReady ? 'connected' : 'not connected',
  });
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error('Server error:', err.message, err.stack);
  res.status(500).json({
    ok: false,
    message: config.nodeEnv === 'production' ? 'Internal server error' : err.message,
  });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).json({
    ok: false,
    message: 'Not found',
  });
});

const server = app.listen(config.port, async () => {
  console.log(`\n🚀 RojgarPath server running on http://localhost:${config.port}`);

  // Test database connection and seed if needed
  const isDbReady = await testDatabaseConnection();
  if (isDbReady) {
    console.log('✓ Database connected');
    try {
      await seedDatabase();
    } catch (error) {
      console.error('⚠️ Seeding skipped or partially complete:', error.message);
    }
  } else {
    console.error('✗ Database connection failed');
  }
  
  console.log(`\n📍 Public API: http://localhost:${config.port}/api`);
  console.log(`📍 Categories: http://localhost:${config.port}/api/categories`);
  console.log(`📍 Health check: http://localhost:${config.port}/health\n`);
});

process.on('SIGINT', () => {
  server.close(() => {
    process.exit(0);
  });
});

export default app;

