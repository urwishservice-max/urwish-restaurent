import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor for Token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const restaurantService = {
  getAll: () => api.get('/restaurants'),
  getOne: (id) => api.get(`/restaurants/${id}`),
  update: (id, data) => api.put(`/restaurants/${id}`, data),
};

export const menuService = {
  getByRestaurant: (rId) => api.get(`/menu/restaurant/${rId}`),
  addItem: (data) => api.post('/menu', data),
  updateItem: (id, data) => api.put(`/menu/${id}`, data),
  deleteItem: (id) => api.delete(`/menu/${id}`),
};

export const orderService = {
  getByRestaurant: (rId) => api.get(`/orders/restaurant/${rId}`),
  updateStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
  getPopular: (rId) => api.get(`/orders/analytics/popular/${rId}`),
};

export default api;
