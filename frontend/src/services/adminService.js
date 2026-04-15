import axios from 'axios';

const API_BASE = 'http://localhost:3001/api';

export const loginAdmin = async (username, password) => {
  const res = await axios.post(`${API_BASE}/auth/login`, { username, password });
  return res.data;
};

export const fetchComplaints = async (token) => {
  const res = await axios.get(`${API_BASE}/admin/complaints`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const fetchStats = async (token) => {
  const res = await axios.get(`${API_BASE}/admin/stats`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const analyzeDraft = async (draft) => {
  const res = await axios.post(`${API_BASE}/ai/analyze-draft`, { draft });
  return res.data;
};

export const deleteComplaint = async (token, id) => {
  const res = await axios.delete(`${API_BASE}/admin/complaints/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export const updateComplaint = async (token, id, data) => {
  const res = await axios.put(`${API_BASE}/admin/complaints/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

const api = {
  loginAdmin,
  fetchComplaints,
  fetchStats,
  analyzeDraft,
  deleteComplaint,
  updateComplaint
};

export default api;
