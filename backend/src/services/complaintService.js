/**
 * Complaint Service - Business logic orchestration layer
 * Coordinates between AI Engine, Law Engine, and Template Engine
 * No formatting logic here - delegates to appropriate engines
 */

import { analyzeIssue } from '../ai/aiEngine.js';
import { detectLaws } from '../engines/lawEngine.js';
import { generateComplaintLetter } from '../engines/templateEngine.js';
import { addComplaint } from './complaintStore.js';

/**
 * Validate complaint input data
 * @param {Object} data - The complaint data
 * @throws {Error} - If validation fails
 */
const validateComplaintData = (data) => {
  const errors = [];

  if (!data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
    errors.push('Name is required');
  }

  if (!data.email || typeof data.email !== 'string' || !data.email.includes('@')) {
    errors.push('Valid email is required');
  }

  if (!data.company || typeof data.company !== 'string' || data.company.trim().length === 0) {
    errors.push('Company name is required');
  }

  if (!data.issue || typeof data.issue !== 'string' || data.issue.trim().length === 0) {
    errors.push('Issue description is required');
  }

  if (data.amount !== undefined) {
    if (typeof data.amount !== 'number' || data.amount < 0) {
      errors.push('Amount must be a positive number');
    }
  }

  if (errors.length > 0) {
    const error = new Error('Validation failed');
    error.statusCode = 400;
    error.details = errors;
    throw error;
  }
};

/**
 * Generate a complete complaint with law suggestions
 * @param {Object} complaintData - Raw complaint data from user
 * @returns {Object} - Complete complaint result
 */
const generateComplaint = async (complaintData) => {
  validateComplaintData(complaintData);

  const normalizedData = {
    name: complaintData.name.trim(),
    email: complaintData.email.trim().toLowerCase(),
    company: complaintData.company.trim(),
    issue: complaintData.issue.trim(),
    amount: typeof complaintData.amount === 'number' ? complaintData.amount : 0,
    incidentDate: complaintData.incidentDate || null,
    userId: complaintData.userId || null
  };

  // Run AI analysis — degrade gracefully on quota / API errors
  let aiAnalysis = null;
  let aiQuotaExceeded = false;
  let aiWarning = null;
  let quotaType = null;

  try {
    aiAnalysis = await analyzeIssue(normalizedData.issue);
  } catch (err) {
    if (err.isQuotaError) {
      aiQuotaExceeded = true;
      aiWarning = err.message;
      quotaType = err.quotaType || 'daily'; // 'daily' | 'minute'
      console.warn(`[complaintService] AI quota exceeded (${quotaType}) — continuing without AI analysis.`);
    } else {
      console.error('[complaintService] Unexpected AI error:', err.message);
    }
  }

  const lawResult = detectLaws(normalizedData.issue);
  const complaintText = generateComplaintLetter(normalizedData);

  const result = {
    success: true,
    complaintText,
    suggestedLaws: lawResult.suggestedLaws,
    nextSteps: lawResult.nextSteps,
    aiAnalysis,
    aiQuotaExceeded,
    aiWarning,
    quotaType,
    metadata: {
      processedAt: new Date().toISOString(),
      hasAIAnalysis: aiAnalysis !== null
    }
  };

  // Persist to admin store (persistent DB)
  await addComplaint({
    ...normalizedData,
    suggestedLaws: lawResult.suggestedLaws,
    aiAnalysis,
    complaintText
  });

  return result;
};

/**
 * Process complaint for PDF generation (returns plain text)
 * @param {Object} complaintData - Raw complaint data
 * @returns {Object} - Processed data for PDF
 */
const prepareForPDF = async (complaintData) => {
  validateComplaintData(complaintData);

  const normalizedData = {
    name: complaintData.name.trim(),
    email: complaintData.email.trim().toLowerCase(),
    company: complaintData.company.trim(),
    issue: complaintData.issue.trim(),
    amount: typeof complaintData.amount === 'number' ? complaintData.amount : 0,
    incidentDate: complaintData.incidentDate || null
  };

  const { generatePlainTextComplaint } = await import('../engines/templateEngine.js');
  const complaintText = generatePlainTextComplaint(normalizedData);

  return {
    complaintText,
    company: normalizedData.company,
    customerName: normalizedData.name,
    customerEmail: normalizedData.email
  };
};

export { generateComplaint, prepareForPDF, validateComplaintData };
