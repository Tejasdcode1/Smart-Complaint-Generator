import express from 'express';
import { aiAnalyzeHandler, aiAnalyzeDraftHandler } from '../controllers/aiController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/analyze', aiAnalyzeHandler);
router.post('/analyze-draft', authMiddleware, aiAnalyzeDraftHandler);

export default router;
