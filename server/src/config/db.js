import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDB() {
  if (!env.MONGODB_URI) {
    console.warn(
      '[DB] Warning: MONGODB_URI is not set. Add it to server/.env (see .env.example) to persist data.'
    );
    return false;
  }

  mongoose.set('strictQuery', true);

  try {
    const conn = await mongoose.connect(env.MONGODB_URI);
    console.log(`[DB] Connected to MongoDB: ${conn.connection.host}/${conn.connection.name}`);
    return true;
  } catch (err) {
    console.error('[DB] MongoDB connection error:', err.message);
    throw err;
  }
}
