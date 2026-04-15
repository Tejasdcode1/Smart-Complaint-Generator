import { useState, useCallback } from 'react';
import { generateComplaint, downloadPDF } from '../services/complaintService';

const useComplaintGenerator = () => {
  const [complaintResult, setComplaintResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [aiQuotaExceeded, setAiQuotaExceeded] = useState(false);
  const [aiWarning, setAiWarning] = useState(null);
  const [quotaType, setQuotaType] = useState(null); // 'daily' | 'minute' | null

  const generateComplaintHandler = useCallback(async (formData) => {
    setIsLoading(true);
    setError(null);
    setAiQuotaExceeded(false);
    setAiWarning(null);
    setQuotaType(null);

    try {
      const result = await generateComplaint(formData);
      const data = result.data;

      // Surface AI quota/warning info from the backend
      if (data.aiQuotaExceeded) {
        setAiQuotaExceeded(true);
        setAiWarning(data.aiWarning || 'AI quota exceeded. The complaint was generated without AI analysis.');
        setQuotaType(data.quotaType || 'daily');
      }

      setComplaintResult(data);
      return data;
    } catch (err) {
      const errorMessage =
        err.response?.data?.error?.message || 'Failed to generate complaint. Please try again.';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const downloadPDFHandler = useCallback(async (complaintText) => {
    if (!complaintResult) {
      setError('No complaint data available');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const blob = await downloadPDF({ ...complaintResult, complaintText });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `complaint-${Date.now()}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      const errorMessage = err.response?.data?.error?.message || 'Failed to download PDF';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [complaintResult]);

  const reset = useCallback(() => {
    setComplaintResult(null);
    setError(null);
    setAiQuotaExceeded(false);
    setAiWarning(null);
    setQuotaType(null);
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return {
    complaintResult,
    isLoading,
    error,
    aiQuotaExceeded,
    aiWarning,
    quotaType,
    generateComplaint: generateComplaintHandler,
    downloadPDF: downloadPDFHandler,
    reset,
    clearError,
  };
};

export default useComplaintGenerator;
