import axios from 'axios';

const API_URL = '/api/dashboard';

const getAuthHeader = () => {
  const token = JSON.parse(localStorage.getItem('auth-storage'))?.state?.token;
  return { Authorization: `Bearer ${token}` };
};

export const getEmployeeDashboard = async () => {
  const response = await axios.get(`${API_URL}/employee`, { headers: getAuthHeader() });
  return response.data;
};

export const getManagerDashboard = async () => {
  const response = await axios.get(`${API_URL}/manager`, { headers: getAuthHeader() });
  return response.data;
};
