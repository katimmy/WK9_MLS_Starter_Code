import axiosInstance from '../api/axiosInstance';
import { AI_API } from '../config/apiConfig.js';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const summarizeThread = async (title, content) => {
  const res = await axiosInstance.post(
    AI_API.SUMMARIZE,
    { title, content },
    { headers: getAuthHeaders() }
  );
  return res.data.data.summary;
};

export const rephraseText = async (text) => {
  const res = await axiosInstance.post(
    AI_API.REPHRASE,
    { text },
    { headers: getAuthHeaders() }
  );
  return res.data.data.rephrased;
};
