import axios from 'axios';

const API_BASE = 'http://localhost:3001/api';

// Get all advocate rules
export const getAdvocateRules = async () => {
  try {
    const response = await axios.get(`${API_BASE}/advocate-rules`);
    return response.data;
  } catch (error) {
    console.error('Error fetching advocate rules:', error);
    throw error;
  }
};

// Get single advocate rule
export const getAdvocateRule = async (id) => {
  try {
    const response = await axios.get(`${API_BASE}/advocate-rules/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching advocate rule:', error);
    throw error;
  }
};

// Create advocate rule (admin)
export const createAdvocateRule = async (ruleData, token) => {
  try {
    const response = await axios.post(`${API_BASE}/advocate-rules`, ruleData, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) {
    console.error('Error creating advocate rule:', error);
    throw error;
  }
};

// Update advocate rule (admin)
export const updateAdvocateRule = async (id, ruleData, token) => {
  try {
    const response = await axios.put(`${API_BASE}/advocate-rules/${id}`, ruleData, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) {
    console.error('Error updating advocate rule:', error);
    throw error;
  }
};

// Delete advocate rule (admin)
export const deleteAdvocateRule = async (id, token) => {
  try {
    const response = await axios.delete(`${API_BASE}/advocate-rules/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) {
    console.error('Error deleting advocate rule:', error);
    throw error;
  }
};
