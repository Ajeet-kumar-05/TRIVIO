import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API_BASE = `${BACKEND_URL}/api`;

// Create axios instance with interceptors
const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
// SECURITY NOTE: Token stored in localStorage is vulnerable to XSS attacks.
// For production, migrate to httpOnly cookies with secure backend session management.
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ============= AUTH API =============
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

// ============= PRODUCTS API =============
export const productsAPI = {
  getAll: (params) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
  getVideoReviews: (productId) => api.get(`/products/${productId}/video-reviews`),
};

// ============= REVIEW REQUESTS API (OV2RS) =============
export const reviewRequestsAPI = {
  create: (productId) => api.post('/review-requests', { product_id: productId }),
  getAll: (status) => api.get('/review-requests', { params: { status } }),
  acceptTask: (requestId) => api.post('/creator/accept-task', { request_id: requestId }),
  getCreatorTasks: () => api.get('/creator/tasks'),
  uploadReview: (data) => api.post('/creator/upload-review', data),
};

// ============= WALLET API =============
export const walletAPI = {
  getBalance: () => api.get('/wallet/balance'),
  getTransactions: () => api.get('/wallet/transactions'),
};

// ============= ORDERS API =============
export const ordersAPI = {
  create: (data) => api.post('/orders', data),
  getAll: () => api.get('/orders'),
};

// ============= ADMIN API =============
export const adminAPI = {
  getAllReviewRequests: () => api.get('/admin/review-requests'),
  getStats: () => api.get('/admin/stats'),
};

export default api;
