import api from './axios';

const productService = {

  // Get all products
  getAllProducts: () => {
    return api.get('/products');
  },

  // Get single product
  getProductById: (id) => {
    return api.get(`/products/${id}`);
  },

  // Create product (ADMIN)
  addProduct: (productData) => {
    return api.post('/products', productData);
  },

  // Update product (ADMIN)
  updateProduct: (id, productData) => {
    return api.put(`/products/${id}`, productData);
  },

  // Delete product (ADMIN)
  deleteProduct: (id) => {
    return api.delete(`/products/${id}`);
  },

  // Search product
  searchProducts: (keyword, category) => {
    const params = {};
    if (keyword) params.keyword = keyword;
    if (category) params.category = category;
    return api.get('/products/search', { params });
  }

};

export default productService;