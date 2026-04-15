/**
 * Complaint Routes - API route definitions
 * User auth is optional — attaches userId if token present
 */

import express from 'express';
import jwt from 'jsonwebtoken';
import { generateComplaintHandler, downloadPDFHandler } from '../controllers/complaintController.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import config from '../config/index.js';

const router = express.Router();

/**
 * Optional user auth middleware.
 * If a valid Bearer token is present, sets req.user.
 * Never sends a 401 — anonymous requests always proceed.
 */
const optionalUserAuth = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith('Bearer ')) return next();

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, config.userJwt.secret);
    if (decoded.role === 'user') {
      req.user = decoded;
    }
  } catch {
    // Invalid / expired token — just continue as anonymous
  }
  next();
};

router.post('/generate', optionalUserAuth, asyncHandler(generateComplaintHandler));
router.post('/download-pdf', asyncHandler(downloadPDFHandler));

export default router;
