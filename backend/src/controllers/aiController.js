/**
 * AI Controller — legal analysis via Ollama API
 */

import { analyzeIssue, analyzeDraft } from '../ai/aiEngine.js';

const aiAnalyzeHandler = async (req, res) => {
  const { issue } = req.body;

  if (!issue || typeof issue !== 'string' || issue.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: { message: 'issue text is required.' }
    });
  }

  try {
    const analysis = await analyzeIssue(issue.trim());

    if (!analysis) {
      return res.status(503).json({
        success: false,
        error: {
          message:
            'AI analysis is currently unavailable. Your complaint was processed using the local law engine.'
        }
      });
    }

    return res.status(200).json({ success: true, data: analysis });
  } catch (err) {
    console.error('[AI Controller]', err.message);
    return res.status(500).json({
      success: false,
      error: { message: err.message || 'Failed to analyze issue with AI.' }
    });
  }
};

const aiAnalyzeDraftHandler = async (req, res) => {
  const { draft } = req.body;

  if (!draft || typeof draft !== 'string' || draft.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: { message: 'draft text is required.' }
    });
  }

  try {
    const analysis = await analyzeDraft(draft.trim());

    if (!analysis) {
      return res.status(503).json({
        success: false,
        error: { message: 'Failed to analyze draft. AI service might be temporarily unavailable.' }
      });
    }

    return res.status(200).json({ success: true, data: analysis });
  } catch (err) {
    console.error('[AI Controller - Draft]', err.message);
    return res.status(500).json({
      success: false,
      error: { message: err.message || 'Failed to analyze draft with AI.' }
    });
  }
};

export { aiAnalyzeHandler, aiAnalyzeDraftHandler };
