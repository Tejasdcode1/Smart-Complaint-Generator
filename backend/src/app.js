/**
 * Smart Consumer Complaint Generator — Backend Entry Point
 */

import express from 'express';
import cors from 'cors';
import config from './config/index.js';
import connectDB from './db/connect.js';
import complaintRoutes from './routes/complaintRoutes.js';
import authRoutes from './routes/authRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import userRoutes from './routes/userRoutes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

// Connect to MongoDB (non-blocking)
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Smart Consumer Complaint Generator API is running',
    timestamp: new Date().toISOString()
  });
});

// API root endpoint
app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Smart Consumer Complaint Generator API',
    version: '1.0.0',
    endpoints: {
      health: 'GET /health',
      complaints: 'GET/POST /api/complaints',
      auth: 'POST /api/auth/login',
      users: 'POST /api/users/register | POST /api/users/login',
      ai: 'POST /api/ai/analyze',
      admin: 'Protected routes at /api/admin'
    },
    timestamp: new Date().toISOString()
  });
});

// Public routes
app.use('/api/complaints', complaintRoutes);
app.use('/api/auth', authRoutes);       // Admin auth
app.use('/api/users', userRoutes);      // User auth & profile
app.use('/api/ai', aiRoutes);

// Protected admin routes
app.use('/api/admin', adminRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const PORT = config.port;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📋 Environment: ${config.nodeEnv}`);
  console.log(`🔗 API: http://localhost:${PORT}/api`);
  console.log(`🔐 Admin: POST /api/auth/login`);
  console.log(`👤 Users: POST /api/users/register | POST /api/users/login`);
  console.log(`🧠 AI: POST /api/ai/analyze`);
});

export default app;
