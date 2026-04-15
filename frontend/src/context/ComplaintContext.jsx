import { createContext, useContext, useState, useCallback } from 'react';
import { generateComplaint, downloadPDF } from '../services/complaintService';

const ComplaintContext = createContext(null);

export const ComplaintProvider = ({ children }) => {
  const [complaintData, setComplaintData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [aiInsights, setAiInsights] = useState(null);

  const submitComplaint = useCallback(async (formData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await generateComplaint(formData);
      setComplaintData(response.data);
      setAiInsights(response.data.aiAnalysis);
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.error?.message || 'Failed to generate complaint';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const downloadComplaintPDF = useCallback(async (complaintText) => {
    setIsLoading(true);
    setError(null);
    
    try {
      await downloadPDF({
        ...complaintData,
        complaintText
      });
    } catch (err) {
      const errorMessage = err.response?.data?.error?.message || 'Failed to download PDF';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [complaintData]);

  const resetComplaint = useCallback(() => {
    setComplaintData(null);
    setError(null);
    setAiInsights(null);
  }, []);

  const value = {
    complaintData,
    isLoading,
    error,
    aiInsights,
    submitComplaint,
    downloadComplaintPDF,
    resetComplaint,
    setError
  };

  return (
    <ComplaintContext.Provider value={value}>
      {children}
    </ComplaintContext.Provider>
  );
};

export default ComplaintContext;
