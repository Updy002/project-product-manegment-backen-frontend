import api from './axios';

const supplierService = {
  getSuppliers: () => api.get('/suppliers'),
  
  createSupplier: (supplierData) => {
    return api.post('/suppliers', supplierData);
  },

  updateSupplier: (id, supplierData) => {
    return api.put(`/suppliers/${id}`, supplierData);
  },

  deleteSupplier: (id) => {
    return api.delete(`/suppliers/${id}`);
  }
};

export default supplierService;
