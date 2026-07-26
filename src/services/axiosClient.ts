import axios from 'axios';

// Get base URL from environment or localStorage configuration
const getBaseUrl = () => {
  const savedConfig = localStorage.getItem('medimind_api_config');
  if (savedConfig) {
    try {
      const parsed = JSON.parse(savedConfig);
      if (parsed.useFastApi && parsed.fastApiBaseUrl) {
        return parsed.fastApiBaseUrl;
      }
    } catch {
      // ignore
    }
  }
  return '/api';
};

export const axiosClient = axios.create({
  baseURL: getBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 20000,
});

// Dynamic baseURL interceptor
axiosClient.interceptors.request.use(
  (config) => {
    config.baseURL = getBaseUrl();
    const token = localStorage.getItem('medimind_auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn('Unauthorized request to MediMind API.');
    }
    return Promise.reject(error);
  }
);
