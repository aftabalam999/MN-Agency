import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to add JWT token if exists
api.interceptors.request.use((config) => {
  const adminData = JSON.parse(localStorage.getItem('adminInfo'));
  if (adminData && adminData.token) {
    config.headers.Authorization = `Bearer ${adminData.token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;
