/**
 * User Routes
 */

import express from 'express';
import {
  registerHandler,
  loginHandler,
  getMeHandler,
  myComplaintsHandler,
  deleteMyComplaintHandler
} from '../controllers/userController.js';
import userAuthMiddleware from '../middleware/userAuthMiddleware.js';

const router = express.Router();

// Public
router.post('/register', registerHandler);
router.post('/login', loginHandler);

// Protected
router.get('/me', userAuthMiddleware, getMeHandler);
router.get('/my-complaints', userAuthMiddleware, myComplaintsHandler);
router.delete('/complaints/:id', userAuthMiddleware, deleteMyComplaintHandler);

export default router;
