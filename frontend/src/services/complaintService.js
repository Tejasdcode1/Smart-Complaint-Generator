import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const jsonClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

const pdfClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  responseType: 'blob'
});

export const generateComplaint = async (complaintData) => {
  const token = localStorage.getItem('user_token');
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  
  const response = await jsonClient.post('/complaints/generate', complaintData, { headers });
  return response.data;
};

export const downloadPDF = async (complaintData) => {
  const response = await pdfClient.post('/complaints/download-pdf', complaintData);
  return response.data;
};

export default jsonClient;
