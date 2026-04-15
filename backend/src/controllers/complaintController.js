/**
 * Complaint Controller - Request/Response handling layer
 * No business logic here - delegates to services
 */

import { generateComplaint, prepareForPDF, validateComplaintData } from '../services/complaintService.js';
import { streamPDF } from '../services/pdfService.js';

/**
 * Handle POST /api/complaints/generate
 * Generate a complete complaint with law suggestions
 */
const generateComplaintHandler = async (req, res, next) => {
  try {
    // Attach userId from user JWT if authenticated
    const bodyWithUser = {
      ...req.body,
      userId: req.user?.id || null
    };
    const result = await generateComplaint(bodyWithUser);

    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    if (error.statusCode === 400) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Validation failed',
          details: error.details
        }
      });
    }
    next(error);
  }
};

/**
 * Handle POST /api/complaints/download-pdf
 * Generate and download PDF of complaint letter
 */
const downloadPDFHandler = async (req, res, next) => {
  try {
    const { complaintText, ...rest } = req.body;

    if (!complaintText) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'complaintText is required'
        }
      });
    }

    const pdfData = {
      complaintText,
      company: rest.company || 'Company',
      customerName: rest.name || 'Customer',
      customerEmail: rest.email || 'N/A'
    };

    streamPDF(pdfData, res);
  } catch (error) {
    if (error.statusCode === 400) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Validation failed',
          details: error.details
        }
      });
    }
    next(error);
  }
};

export { generateComplaintHandler, downloadPDFHandler };
