/**
 * Auth Routes
 */

import express from 'express';
import { loginHandler, verifyHandler } from '../controllers/authController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// POST /api/auth/login
router.post('/login', loginHandler);

// GET /api/auth/verify  (protected — checks if token still valid)
router.get('/verify', authMiddleware, verifyHandler);

export default router;
