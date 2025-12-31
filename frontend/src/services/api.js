import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL 
  ? `${process.env.REACT_APP_API_URL}/api`
  : 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  // For multipart requests (FormData), ensure Content-Type is not set manually
  // This allows the browser to set it with the correct boundary
  if (config.data instanceof FormData) {
    // Remove any manually set Content-Type to let browser handle it
    if (config.headers['Content-Type']) {
      delete config.headers['Content-Type'];
    }
  }
  return config;
});

export const authAPI = {
  login: (username, password) =>
    api.post('/auth/login', { username, password }),
  register: (userData) => api.post('/auth/register', userData),
};

export const productAPI = {
  getAll: () => api.get('/products'),
  getById: (id) => api.get(`/products/${id}`),
  getByType: (type) => api.get(`/products/type/${type}`),
  getByCategory: (categoryId) => api.get(`/products/category/${categoryId}`),
  getLatest: (limit = 8) => api.get(`/products/latest?limit=${limit}`),
};

export const categoryAPI = {
  getAll: () => api.get('/categories'),
  getByType: (type) => api.get(`/categories/type/${type}`),
};

export const orderAPI = {
  create: (orderData) => api.post('/orders', orderData),
  getMyOrders: () => api.get('/orders/my-orders'),
  getOrderCount: () => api.get('/orders/count'),
};

export const adminAPI = {
  getAllOrders: () => api.get('/admin/orders'),
  getOrderById: (orderId) => api.get(`/admin/orders/${orderId}`),
  getOrdersByStatus: (status) => api.get(`/admin/orders/status/${status}`),
  updateOrderStatus: (orderId, status) =>
    api.put(`/admin/orders/${orderId}/status`, { status }),
  updateOrder: (orderId, orderData) =>
    api.put(`/admin/orders/${orderId}`, orderData),
  deleteOrder: (orderId) => api.delete(`/admin/orders/${orderId}`),
  getAllUsers: () => api.get('/admin/users'),
  getUserById: (userId) => api.get(`/admin/users/${userId}`),
  createUser: (userData) => api.post('/admin/users', userData),
  updateUser: (userId, userData) => api.put(`/admin/users/${userId}`, userData),
  deleteUser: (userId) => api.delete(`/admin/users/${userId}`),
  getAllProducts: () => api.get('/admin/products'),
  getProductById: (productId) => api.get(`/admin/products/${productId}`),
  createProduct: (productData) => api.post('/admin/products', productData),
  updateProduct: (productId, productData) => api.put(`/admin/products/${productId}`, productData),
  deleteProduct: (productId) => api.delete(`/admin/products/${productId}`),
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    // Use the api instance - the interceptor will add the token automatically
    // Don't set headers manually to avoid conflicts with the interceptor
    return api.post('/admin/upload', formData);
  },
};

export default api;

