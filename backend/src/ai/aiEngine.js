/**
 * AI Engine — Google Gemini Integration
 * Replaces Ollama with Gemini API for reliable cloud-based AI analysis.
 * Falls back gracefully if the API key is missing or quota is exceeded.
 */

import { GoogleGenerativeAI } from '@google/generative-ai';
import config from '../config/index.js';

// ─── Client Initialization ────────────────────────────────────────────────────

let genAI = null;
let isAvailable = false;

if (config.gemini?.apiKey) {
  try {
    genAI = new GoogleGenerativeAI(config.gemini.apiKey);
    isAvailable = true;
    console.log(`[AI Engine] ✅ Google Gemini initialized (Model: ${config.gemini.model})`);
  } catch (err) {
    console.warn('[AI Engine] ⚠️ Failed to initialize Gemini client:', err.message);
  }
} else {
  console.warn('[AI Engine] ⚠️ GEMINI_API_KEY not set. AI features will be disabled.');
}

// ─── Model selection with fallback ───────────────────────────────────────────

const PRIMARY_MODEL   = config.gemini?.model   || 'gemini-1.5-flash';
const FALLBACK_MODEL  = config.gemini?.fallback || 'gemini-2.0-flash-lite';

const getModel = (modelName) => genAI.getGenerativeModel({ model: modelName });

// ─── JSON sanitizer ───────────────────────────────────────────────────────────
// Gemini sometimes wraps response in ```json … ```
const sanitizeJson = (text) => {
  if (!text) return null;
  let clean = text.trim();
  clean = clean.replace(/^```json\s*/i, '').replace(/^```\s*/, '').replace(/\s*```$/, '').trim();
  return clean;
};

// ─── Core runner with fallback model ─────────────────────────────────────────

const runWithFallback = async (prompt, taskName) => {
  const models = [PRIMARY_MODEL, FALLBACK_MODEL];
  let lastQuotaError = null;

  for (const modelName of models) {
    try {
      const model = getModel(modelName);
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      return { text, model: modelName };
    } catch (err) {
      const isQuota = err.status === 429 || err.message?.includes('quota') || err.message?.includes('RESOURCE_EXHAUSTED');
      const isNotFound = err.status === 404 || err.message?.includes('not found');
      console.warn(`[AI Engine] ${taskName} failed on ${modelName}:`, err.message);

      if (isQuota) {
        // Record quota error but keep trying remaining models
        lastQuotaError = err;
        console.warn(`[AI Engine] Quota hit on ${modelName}, trying next model…`);
        continue;
      }
      if (isNotFound) {
        console.warn(`[AI Engine] Model ${modelName} not found, trying next model…`);
        continue;
      }
      // Unexpected error — rethrow immediately
      throw err;
    }
  }

  // All models exhausted — surface quota error to complaintService
  if (lastQuotaError) {
    const quotaErr = new Error(lastQuotaError.message || 'AI quota exceeded on all models.');
    quotaErr.isQuotaError = true;
    quotaErr.quotaType = lastQuotaError.message?.includes('minute') ? 'minute' : 'daily';
    throw quotaErr;
  }

  throw new Error('All AI models failed.');
};

// ─── Issue Analysis ───────────────────────────────────────────────────────────

const analyzeIssue = async (issueText) => {
  if (!issueText || !isAvailable) return null;

  const prompt = `You are an expert Indian consumer law legal assistant.
Analyze the consumer complaint below and respond ONLY with a valid JSON object — no markdown, no extra text.

Complaint: "${issueText.slice(0, 1500)}"

JSON format:
{
  "summary": "1-2 sentence summary",
  "legalStrength": "Strong" | "Moderate" | "Weak",
  "applicableLaws": [{ "name": "string", "section": "string", "relevance": "string" }],
  "recommendedActions": ["string"],
  "forumToApproach": "string",
  "timeLimit": "string"
}`;

  try {
    const { text } = await runWithFallback(prompt, 'issueAnalysis');
    const clean = sanitizeJson(text);
    return JSON.parse(clean);
  } catch (err) {
    if (err.isQuotaError) throw err; // bubble up so complaintService can flag it
    console.error('[AI Engine] analyzeIssue error:', err.message);
    return null;
  }
};

// ─── Draft Analysis ───────────────────────────────────────────────────────────

const analyzeDraft = async (draftText) => {
  if (!draftText || !isAvailable) return null;

  const prompt = `You are an expert Indian consumer law legal assistant.
Critique this legal complaint draft and respond ONLY with a valid JSON object — no markdown, no extra text.

Draft: "${draftText.slice(0, 2000)}"

JSON format:
{
  "grammarScore": 0-100,
  "clarityScore": 0-100,
  "suggestions": [{ "type": "add"|"remove"|"improve", "text": "string", "original": "string" }],
  "missingElements": ["string"],
  "improvedTone": "string",
  "legalStrengthening": "string"
}`;

  try {
    const { text } = await runWithFallback(prompt, 'draftAnalysis');
    const clean = sanitizeJson(text);
    return JSON.parse(clean);
  } catch (err) {
    if (err.isQuotaError) throw err;
    console.error('[AI Engine] analyzeDraft error:', err.message);
    return null;
  }
};

// ─── Aliases ──────────────────────────────────────────────────────────────────

const enhanceComplaint = async (complaintData) => analyzeIssue(complaintData.issue);
const isAIAvailable = () => isAvailable;

export { analyzeIssue, enhanceComplaint, analyzeDraft, isAIAvailable };
