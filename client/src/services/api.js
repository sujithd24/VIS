// API service for backend integration
// In production, replace these with actual API endpoints

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

const api = {
  // Products
  getProducts: () => Promise.resolve({ data: [] }),
  createProduct: (product) => Promise.resolve({ data: product }),
  updateProduct: (id, product) => Promise.resolve({ data: product }),
  deleteProduct: (id) => Promise.resolve({ data: { id } }),

  // Orders
  getOrders: (filters) => Promise.resolve({ data: [] }),
  updateOrderStatus: (id, status) => Promise.resolve({ data: { id, status } }),

  // Coupons
  getCoupons: () => Promise.resolve({ data: [] }),
  createCoupon: (coupon) => Promise.resolve({ data: coupon }),
  updateCoupon: (id, coupon) => Promise.resolve({ data: coupon }),
  deleteCoupon: (id) => Promise.resolve({ data: { id } }),

  // Returns
  getReturns: (filters) => Promise.resolve({ data: [] }),
  updateReturnStatus: (id, status) => Promise.resolve({ data: { id, status } }),

  // Warranty
  getWarrantyClaims: (filters) => Promise.resolve({ data: [] }),
  updateWarrantyStatus: (id, status) => Promise.resolve({ data: { id, status } }),

  // Content
  getPages: () => Promise.resolve({ data: [] }),
  createPage: (page) => Promise.resolve({ data: page }),
  updatePage: (id, page) => Promise.resolve({ data: page }),
  deletePage: (id) => Promise.resolve({ data: { id } }),

  getFaqs: () => Promise.resolve({ data: [] }),
  createFaq: (faq) => Promise.resolve({ data: faq }),
  updateFaq: (id, faq) => Promise.resolve({ data: faq }),
  deleteFaq: (id) => Promise.resolve({ data: { id } }),

  // Analytics
  getAnalytics: (timeRange) => Promise.resolve({ data: {} }),
  getMetrics: () => Promise.resolve({ data: {} }),
};

export default api;

