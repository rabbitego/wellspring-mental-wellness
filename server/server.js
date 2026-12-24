import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { env, isProd } from './src/config/env.js';
import { connectDB } from './src/config/db.js';
import { ensureResourcesSeeded } from './src/seed/seedResources.js';
import { isGeminiConfigured } from './src/services/geminiService.js';
import { notFound, errorHandler } from './src/middleware/errorHandler.js';

import authRoutes from './src/routes/authRoutes.js';
import moodRoutes from './src/routes/moodRoutes.js';
import journalRoutes from './src/routes/journalRoutes.js';
import chatRoutes from './src/routes/chatRoutes.js';
import resourceRoutes from './src/routes/resourceRoutes.js';
import postRoutes from './src/routes/postRoutes.js';
import dashboardRoutes from './src/routes/dashboardRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Trust proxy for Render.com rate limiting & HTTPS headers
app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: false,
  })
);

const allowedOrigins = env.CLIENT_URL.split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || !isProd || allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan(isProd ? 'combined' : 'dev'));

// Gentle API rate limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests. Please slow down briefly.' },
});

app.use('/api', apiLimiter);

// Health endpoint for Render.com health checks
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    service: 'Wellspring API',
    environment: env.NODE_ENV,
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    geminiConfigured: isGeminiConfigured(),
    timestamp: new Date().toISOString(),
  });
});

// REST API routes
app.use('/api/auth', authRoutes);
app.use('/api/moods', moodRoutes);
app.use('/api/journals', journalRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Serve built React frontend in production (single-service Render deploy)
const clientDistPath = path.resolve(__dirname, '../client/dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

app.use(notFound);
app.use(errorHandler);

async function startServer() {
  try {
    const dbConnected = await connectDB();
    if (dbConnected) {
      await ensureResourcesSeeded();
    }
  } catch (err) {
    console.warn('[Startup] Starting without active DB connection:', err.message);
  }

  app.listen(env.PORT, () => {
    console.log(
      `[Server] Wellspring API running on http://localhost:${env.PORT} (${env.NODE_ENV})`
    );
  });
}

startServer();
