import axios from 'axios';

const API_URL = '/api/attendance';

const getAuthHeader = () => {
  const token = JSON.parse(localStorage.getItem('auth-storage'))?.state?.token;
  return { Authorization: `Bearer ${token}` };
};

export const checkIn = async () => {
  const response = await axios.post(`${API_URL}/checkin`, {}, { headers: getAuthHeader() });
  return response.data;
};

export const checkOut = async () => {
  const response = await axios.post(`${API_URL}/checkout`, {}, { headers: getAuthHeader() });
  return response.data;
};

export const getMyHistory = async (startDate, endDate) => {
  const response = await axios.get(`${API_URL}/my-history`, {
    params: { startDate, endDate },
    headers: getAuthHeader()
  });
  return response.data;
};

export const getMySummary = async () => {
  const response = await axios.get(`${API_URL}/my-summary`, { headers: getAuthHeader() });
  return response.data;
};

export const getTodayStatus = async () => {
  const response = await axios.get(`${API_URL}/today`, { headers: getAuthHeader() });
  return response.data;
};

export const getAllAttendance = async (filters) => {
  const response = await axios.get(`${API_URL}/all`, {
    params: filters,
    headers: getAuthHeader()
  });
  return response.data;
};

export const exportAttendance = async (startDate, endDate) => {
  const response = await axios.get(`${API_URL}/export`, {
    params: { startDate, endDate },
    headers: getAuthHeader()
  });
  return response.data;
};
