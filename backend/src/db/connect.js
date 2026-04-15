/**
 * MongoDB connection helper
 * Skips gracefully if MONGODB_URI is not configured
 */

import mongoose from 'mongoose';
import config from '../config/index.js';

const connectDB = async () => {
  if (!config.mongodb.uri) {
    console.warn('[DB] ⚠️  MONGODB_URI not set. User database features disabled.');
    console.warn('[DB]     Add MONGODB_URI to backend/.env to enable user accounts.');
    return false;
  }

  try {
    await mongoose.connect(config.mongodb.uri, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('[DB] ✅ MongoDB connected successfully');
    return true;
  } catch (err) {
    console.error('[DB] ❌ MongoDB connection failed:', err.message);
    console.warn('[DB]    Running without database — user features unavailable.');
    return false;
  }
};

export default connectDB;
