import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 20000, // Cancel request if it takes longer than 10 seconds
  headers: {
    'Content-Type': 'application/json',
  },
  // withCredentials: true, // Uncomment if sending cookies/sessions to your backend
});

export default api;