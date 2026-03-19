import axios from 'axios';

const baseURL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Mocking Axios to avoid actual network requests since this is frontend-only
// We override the request method to simulate response delays and return mock data
api.interceptors.request.use(async (config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 600));

  // If we wanted to actually call a backend, we would just return config
  // But for this frontend-only 프로젝트, we might want to throw an error or handle it in a mock adapter
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;
