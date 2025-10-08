import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Add a response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// Products API
export const productsAPI = {
  // Get all products with filters and sorting
  getProducts: async (params = {}) => {
    try {
      const response = await api.get('/products', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      // Return a default structure if API fails
      return {
        products: [],
        pagination: {
          current: 1,
          pages: 1,
          total: 0,
          limit: 20
        }
      };
    }
  },

  // Get single product by ID
  getProduct: async (id) => {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching product:', error);
      throw error;
    }
  },

  // Get all categories
  getCategories: async () => {
    try {
      const response = await api.get('/categories');
      return response.data;
    } catch (error) {
      console.error('Error fetching categories:', error);
      // Return empty array if API fails
      return [];
    }
  },

  // Get related products by category
  getRelatedProducts: async (categoryId, excludeId, limit = 4) => {
    try {
      const response = await api.get('/products', {
        params: {
          category: categoryId,
          limit: limit + 1, // Get one extra to exclude the current product
          exclude: excludeId
        }
      });
      // Filter out the current product and limit to requested amount
      const products = response.data.products || response.data;
      return products.filter(product => product.id !== excludeId).slice(0, limit);
    } catch (error) {
      console.error('Error fetching related products:', error);
      // Return empty array if API fails
      return [];
    }
  }
};

export default api;