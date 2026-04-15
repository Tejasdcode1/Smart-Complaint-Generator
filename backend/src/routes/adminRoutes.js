/**
 * Admin Routes — protected by JWT
 */

import express from 'express';
import { listComplaintsHandler, statsHandler, deleteComplaintHandler, updateComplaintHandler } from '../controllers/adminController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// All admin routes require valid JWT
router.use(authMiddleware);

// GET /api/admin/complaints
router.get('/complaints', listComplaintsHandler);

// DELETE /api/admin/complaints/:id
router.delete('/complaints/:id', deleteComplaintHandler);

// PUT /api/admin/complaints/:id
router.put('/complaints/:id', updateComplaintHandler);

// GET /api/admin/stats
router.get('/stats', statsHandler);

export default router;
