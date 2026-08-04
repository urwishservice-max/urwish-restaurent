import axios from 'axios';

let rawUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/';
if (!rawUrl.includes('/api')) {
  rawUrl = rawUrl.endsWith('/') ? `${rawUrl}api/` : `${rawUrl}/api/`;
} else {
  rawUrl = rawUrl.endsWith('/') ? rawUrl : `${rawUrl}/`;
}

const api = axios.create({
  baseURL: rawUrl,
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;
