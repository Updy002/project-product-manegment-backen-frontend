import { useState, useEffect, useMemo, useRef } from 'react';
import { Plus, Trash2, Edit2, X, Search, Download, Printer, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import productService from '../../services/productService';
import { useAuth } from '../../context/AuthContext';
import ConfirmDialog from '../../components/ConfirmDialog';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import { validateName, validateDescription, validatePrice, validateQuantity, validateEmail, validatePhone, validateCategory, trimValue, sanitizeNumericInput } from '../../utils/validation';

const ProductList = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'ADMIN';

  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editProductId, setEditProductId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [pendingReset, setPendingReset] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [errors, setErrors] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });

  const firstInvalidRef = useRef(null);

  // Search/Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'ELECTRONICS',
    price: '',
    quantity: '',
    supplierName: '',
    supplierEmail: '',
    supplierPhone: '',
    tags: ''
  });

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await productService.getAllProducts();
      setProducts(response.data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error('Unable to load products right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    try {
      const response = await productService.searchProducts(searchQuery, selectedCategory);
      setProducts(response.data || []);
      setCurrentPage(1);
    } catch (error) {
      console.error("Error searching products:", error);
      toast.error('Search failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSearch();
  }, [selectedCategory]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let normalizedValue = trimValue(value);

    if (name === 'price') {
      normalizedValue = sanitizeNumericInput(normalizedValue, true);
      if (normalizedValue.includes('.')) {
        const [whole, decimal] = normalizedValue.split('.');
        normalizedValue = `${whole}.${decimal.slice(0, 2)}`;
      }
    }

    if (name === 'quantity') {
      normalizedValue = sanitizeNumericInput(normalizedValue, false);
    }

    if (name === 'supplierPhone') {
      normalizedValue = sanitizeNumericInput(normalizedValue, false);
    }

    if (name === 'name') {
      normalizedValue = normalizedValue.replace(/\s{2,}/g, ' ');
    }

    setFormData({ ...formData, [name]: normalizedValue });
    setHasUnsavedChanges(true);
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      category: 'ELECTRONICS',
      price: '',
      quantity: '',
      supplierName: '',
      supplierEmail: '',
      supplierPhone: '',
      tags: ''
    });
    setErrors({});
    setHasUnsavedChanges(false);
  };

  const handleOpenAddModal = () => {
    setIsEditing(false);
    setEditProductId(null);
    resetForm();
    setIsModalOpen(true);
  };

  const handleEdit = (product) => {
    setIsEditing(true);
    setEditProductId(product.id);
    setFormData({
      name: product.name || '',
      description: product.description || '',
      category: product.category || 'ELECTRONICS',
      price: product.price || '',
      quantity: product.quantity || '',
      supplierName: product.supplier?.name || '',
      supplierEmail: product.supplier?.contactEmail || '',
      supplierPhone: product.supplier?.phone || '',
      tags: product.tags ? product.tags.join(', ') : ''
    });
    setErrors({});
    setHasUnsavedChanges(false);
    setIsModalOpen(true);
  };

  const validateForm = () => {
    const nextErrors = {};
    const nameError = validateName(formData.name);
    const descriptionError = validateDescription(formData.description);
    const priceError = validatePrice(formData.price);
    const quantityError = validateQuantity(formData.quantity);
    const categoryError = validateCategory(formData.category);
    const emailError = validateEmail(formData.supplierEmail, false);
    const phoneError = validatePhone(formData.supplierPhone, false, 10);

    if (nameError) nextErrors.name = nameError;
    if (descriptionError) nextErrors.description = descriptionError;
    if (priceError) nextErrors.price = priceError;
    if (quantityError) nextErrors.quantity = quantityError;
    if (categoryError) nextErrors.category = categoryError;
    if (emailError) nextErrors.supplierEmail = emailError;
    if (phoneError) nextErrors.supplierPhone = phoneError;

    setErrors(nextErrors);
    return { valid: Object.keys(nextErrors).length === 0, errors: nextErrors };
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const validation = validateForm();
    if (!validation.valid) {
      const firstErrorField = Object.keys(validation.errors)[0];
      const fieldMap = {
        name: 'name',
        description: 'description',
        price: 'price',
        quantity: 'quantity',
        category: 'category',
        supplierEmail: 'supplierEmail',
        supplierPhone: 'supplierPhone'
      };
      const resolvedField = fieldMap[firstErrorField] || 'name';
      const fieldRef = document.querySelector(`[name="${resolvedField}"]`);
      fieldRef?.focus();
      toast.error('Please fix the highlighted fields before submitting.');
      return;
    }

    if (submitting) return;
    setSubmitting(true);

    const payload = {
      name: trimValue(formData.name),
      description: trimValue(formData.description),
      price: parseFloat(formData.price),
      quantity: parseInt(formData.quantity, 10),
      category: trimValue(formData.category),
      supplier: {
        name: trimValue(formData.supplierName),
        contactEmail: trimValue(formData.supplierEmail),
        phone: trimValue(formData.supplierPhone)
      },
      tags: formData.tags ? formData.tags.split(',').map(t => t.trim()).filter(t => t.length > 0) : []
    };

    try {
      if (isEditing) {
        await productService.updateProduct(editProductId, payload);
        toast.success('Product updated successfully.');
      } else {
        await productService.addProduct(payload);
        toast.success('Product created successfully.');
      }
      setIsModalOpen(false);
      resetForm();
      await fetchProducts();
    } catch (error) {
      console.error("Error saving product:", error);
      let errorMsg = error.response?.data?.message || 'Failed to save product.';
      if (error.response?.data?.errors) {
        const serverErrors = error.response.data.errors;
        errorMsg = Object.entries(serverErrors).map(([field, msg]) => `${field}: ${msg}`).join("\n");
      } else if (error.response?.data?.error) {
        errorMsg = error.response.data.error;
      }
      toast.error(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  const confirmDelete = (id) => {
    setPendingDeleteId(id);
    setConfirmOpen(true);
  };

  const handleDelete = async () => {
    if (!pendingDeleteId) return;
    const targetProduct = products.find((product) => product.id === pendingDeleteId);
    if (targetProduct && products.length <= 1) {
      toast.error('At least one product must remain in the system.');
      setConfirmOpen(false);
      setPendingDeleteId(null);
      return;
    }

    try {
      await productService.deleteProduct(pendingDeleteId);
      setProducts(products.filter((product) => product.id !== pendingDeleteId));
      toast.success('Product deleted successfully.');
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error(error.response?.data?.message || 'Failed to delete product.');
    } finally {
      setConfirmOpen(false);
      setPendingDeleteId(null);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'AVAILABLE':
        return 'bg-emerald-100 text-emerald-700';
      case 'OUT_OF_STOCK':
        return 'bg-red-100 text-red-700';
      case 'DISCONTINUED':
        return 'bg-slate-100 text-slate-700';
      default:
        return 'bg-blue-100 text-blue-700';
    }
  };

  const sortedProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const query = searchQuery.toLowerCase();
      return (
        product.name?.toLowerCase().includes(query) ||
        product.description?.toLowerCase().includes(query) ||
        product.category?.toLowerCase().includes(query) ||
        product.supplier?.name?.toLowerCase().includes(query)
      );
    });

    filtered.sort((a, b) => {
      const aValue = a[sortConfig.key] ?? '';
      const bValue = b[sortConfig.key] ?? '';
      const comparison = String(aValue).localeCompare(String(bValue), undefined, { sensitivity: 'base' });
      return sortConfig.direction === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [products, searchQuery, sortConfig]);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return sortedProducts.slice(start, start + rowsPerPage);
  }, [sortedProducts, currentPage, rowsPerPage]);

  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / rowsPerPage));

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, rowsPerPage]);

  const handleSort = (key) => {
    setSortConfig((current) => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const exportTable = (type) => {
    const rows = sortedProducts.map((product) => ({
      Name: product.name,
      Category: product.category,
      Supplier: product.supplier?.name || 'N/A',
      Price: product.price,
      Stock: product.quantity,
      Status: product.status
    }));

    if (type === 'excel') {
      const header = Object.keys(rows[0] || {}).join('\t');
      const body = rows.map((row) => Object.values(row).join('\t')).join('\n');
      const blob = new Blob([`${header}\n${body}`], { type: 'text/tab-separated-values;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'products-export.tsv';
      link.click();
      toast.success('Table exported successfully.');
      return;
    }

    const printWindow = window.open('', '', 'width=900,height=700');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head><title>Products Report</title></head>
          <body style="font-family: Arial, sans-serif; padding: 24px;">
            <h2>Products Report</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <thead><tr><th style="border-bottom: 1px solid #ccc; padding: 8px; text-align:left;">Name</th><th style="border-bottom: 1px solid #ccc; padding: 8px; text-align:left;">Category</th><th style="border-bottom: 1px solid #ccc; padding: 8px; text-align:left;">Supplier</th><th style="border-bottom: 1px solid #ccc; padding: 8px; text-align:left;">Price</th><th style="border-bottom: 1px solid #ccc; padding: 8px; text-align:left;">Stock</th><th style="border-bottom: 1px solid #ccc; padding: 8px; text-align:left;">Status</th></tr></thead>
              <tbody>${rows.map((row) => `<tr><td style="padding: 8px;">${row.Name}</td><td style="padding: 8px;">${row.Category}</td><td style="padding: 8px;">${row.Supplier}</td><td style="padding: 8px;">${row.Price}</td><td style="padding: 8px;">${row.Stock}</td><td style="padding: 8px;">${row.Status}</td></tr>`).join('')}</tbody>
            </table>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Inventory Dashboard</h1>
          <p className="text-slate-500">Manage and track your product stock levels.</p>
        </div>
        {isAdmin && (
          <button 
            onClick={handleOpenAddModal}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg transition-all"
          >
            <Plus size={20} /> Add New Product
          </button>
        )}
      </div>

      {/* Search and Filters */}
      <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search products by name or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm text-sm"
          />
          <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
        </div>
        <div className="w-full md:w-64">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm text-sm"
          >
            <option value="">All Categories</option>
            <option value="ELECTRONICS">ELECTRONICS</option>
            <option value="CLOTHING">CLOTHING</option>
            <option value="FOOD">FOOD</option>
            <option value="BOOKS">BOOKS</option>
            <option value="FURNITURE">FURNITURE</option>
          </select>
        </div>
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-2xl transition-all shadow-sm text-sm"
        >
          Search
        </button>
      </form>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-slate-500">Showing {sortedProducts.length} record{sortedProducts.length === 1 ? '' : 's'}</div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => exportTable('excel')} className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"><Download size={16} /> Export</button>
          <button onClick={() => exportTable('pdf')} className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"><Printer size={16} /> Print</button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100">
                {[
                  { key: 'name', label: 'Product' },
                  { key: 'category', label: 'Category' },
                  { key: 'supplierName', label: 'Supplier' },
                  { key: 'price', label: 'Price' },
                  { key: 'quantity', label: 'Stock' },
                  { key: 'status', label: 'Status' }
                ].map((column) => (
                  <th key={column.key} className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <button type="button" onClick={() => handleSort(column.key)} className="flex items-center gap-1">
                      {column.label}
                      {sortConfig.key === column.key && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                    </button>
                  </th>
                ))}
                {isAdmin && (
                  <th className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan={isAdmin ? 7 : 6} className="p-10 text-center text-slate-500"><LoadingSpinner message="Loading products..." /></td>
                </tr>
              ) : sortedProducts.length === 0 ? (
                <tr>
                  <td colSpan={isAdmin ? 7 : 6} className="p-10 text-center text-slate-500"><EmptyState title="No products found" description="Try another search or add a new product to get started." /></td>
                </tr>
              ) : (
                paginatedProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-5">
                      <p className="font-bold text-slate-800">{product.name}</p>
                      <p className="text-sm text-slate-400 mb-1">{product.description}</p>
                      {product.tags && product.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {product.tags.map((tag, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] font-medium">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </td>
                    <td className="p-5 text-sm font-medium text-slate-600">{product.category}</td>
                    <td className="p-5 text-sm text-slate-600">
                      <div>
                        <p className="font-semibold text-slate-700">{product.supplier?.name || 'N/A'}</p>
                        {product.supplier?.contactEmail && (
                          <p className="text-xs text-slate-400">{product.supplier.contactEmail}</p>
                        )}
                        {product.supplier?.phone && (
                          <p className="text-xs text-slate-400">{product.supplier.phone}</p>
                        )}
                      </div>
                    </td>
                    <td className="p-5 font-bold text-blue-600">${product.price}</td>
                    <td className="p-5 font-semibold text-slate-700">{product.quantity}</td>
                    <td className="p-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${getStatusBadge(product.status)}`}>
                        {product.status}
                      </span>
                    </td>
                    {isAdmin && (
                      <td className="p-5">
                        <div className="flex gap-2">
                          <button 
                            onClick={() => handleEdit(product)} 
                            className="p-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-blue-100 hover:text-blue-600 transition-colors"
                            title="Edit product"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button 
                            onClick={() => confirmDelete(product.id)} 
                            className="p-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-red-100 hover:text-red-600 transition-colors"
                            title="Delete product"
                            disabled={products.length <= 1}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col gap-3 border-t border-slate-100 p-4 md:flex-row md:items-center md:justify-between">
          <div className="text-sm text-slate-500">Page {currentPage} of {totalPages}</div>
          <div className="flex items-center gap-2">
            <select value={rowsPerPage} onChange={(e) => setRowsPerPage(Number(e.target.value))} className="rounded-xl border border-slate-200 px-3 py-2 text-sm">
              <option value={5}>5 per page</option>
              <option value={10}>10 per page</option>
              <option value={20}>20 per page</option>
            </select>
            <button onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))} disabled={currentPage === 1} className="rounded-xl border border-slate-200 p-2 disabled:opacity-50"><ChevronLeft size={16} /></button>
            <button onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))} disabled={currentPage === totalPages} className="rounded-xl border border-slate-200 p-2 disabled:opacity-50"><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
            <motion.div initial={{ y: 20, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 10, scale: 0.98 }} className="bg-white rounded-3xl p-8 w-full max-w-2xl shadow-2xl my-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  {isEditing ? 'Edit Product' : 'Add Product'}
                </h2>
                <button onClick={() => {
                  if (hasUnsavedChanges) {
                    setPendingReset(true);
                  } else {
                    setIsModalOpen(false);
                  }
                }} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>
              
              <form onSubmit={handleSave} className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Product Name</label>
                  <input 
                    name="name" 
                    value={formData.name} 
                    placeholder="Product Name" 
                    onChange={handleInputChange} 
                    className={`w-full p-4 bg-slate-50 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-sm ${errors.name ? 'border border-red-400' : 'border border-transparent'}`} 
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Description</label>
                  <textarea 
                    name="description" 
                    value={formData.description} 
                    placeholder="Description" 
                    onChange={handleInputChange} 
                    className={`w-full p-4 bg-slate-50 rounded-2xl focus:ring-2 focus:ring-blue-500 h-20 resize-none outline-none text-sm ${errors.description ? 'border border-red-400' : 'border border-transparent'}`} 
                  />
                  {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Category</label>
                  <select 
                    name="category" 
                    value={formData.category} 
                    onChange={handleInputChange} 
                    className={`w-full p-4 bg-slate-50 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-sm ${errors.category ? 'border border-red-400' : 'border border-transparent'}`}
                  >
                    <option value="">Select category</option>
                    <option value="ELECTRONICS">ELECTRONICS</option>
                    <option value="CLOTHING">CLOTHING</option>
                    <option value="FOOD">FOOD</option>
                    <option value="BOOKS">BOOKS</option>
                    <option value="FURNITURE">FURNITURE</option>
                  </select>
                  {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Tags (comma separated)</label>
                  <input 
                    name="tags" 
                    value={formData.tags} 
                    placeholder="e.g. laptop, tech, premium" 
                    onChange={handleInputChange} 
                    className="w-full p-4 bg-slate-50 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-sm border border-transparent" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Price ($)</label>
                  <input 
                    name="price" 
                    type="text"
                    inputMode="decimal"
                    value={formData.price} 
                    placeholder="Price" 
                    onChange={handleInputChange} 
                    className={`w-full p-4 bg-slate-50 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-sm ${errors.price ? 'border border-red-400' : 'border border-transparent'}`} 
                  />
                  {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Quantity</label>
                  <input 
                    name="quantity" 
                    type="text"
                    inputMode="numeric"
                    value={formData.quantity} 
                    placeholder="Quantity" 
                    onChange={handleInputChange} 
                    className={`w-full p-4 bg-slate-50 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-sm ${errors.quantity ? 'border border-red-400' : 'border border-transparent'}`} 
                  />
                  {errors.quantity && <p className="mt-1 text-sm text-red-600">{errors.quantity}</p>}
                </div>

                <div className="col-span-2 border-t border-slate-100 pt-4 mt-2">
                  <h3 className="text-sm font-bold text-slate-700 mb-3">Supplier Information</h3>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Supplier Name</label>
                      <input 
                        name="supplierName" 
                        value={formData.supplierName} 
                        placeholder="Name" 
                        onChange={handleInputChange} 
                        className="w-full p-3 bg-slate-50 border border-transparent rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-xs" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Supplier Email</label>
                      <input 
                        name="supplierEmail" 
                        type="email"
                        value={formData.supplierEmail} 
                        placeholder="Email" 
                        onChange={handleInputChange} 
                        className={`w-full p-3 bg-slate-50 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-xs ${errors.supplierEmail ? 'border border-red-400' : 'border border-transparent'}`} 
                      />
                      {errors.supplierEmail && <p className="mt-1 text-sm text-red-600">{errors.supplierEmail}</p>}
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase">Supplier Phone</label>
                      <input 
                        name="supplierPhone" 
                        value={formData.supplierPhone} 
                        placeholder="Phone" 
                        onChange={handleInputChange} 
                        className={`w-full p-3 bg-slate-50 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-xs ${errors.supplierPhone ? 'border border-red-400' : 'border border-transparent'}`} 
                      />
                      {errors.supplierPhone && <p className="mt-1 text-sm text-red-600">{errors.supplierPhone}</p>}
                    </div>
                  </div>
                </div>

                <div className="col-span-2 flex justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (hasUnsavedChanges) {
                        setPendingReset(true);
                      } else {
                        setIsModalOpen(false);
                      }
                    }}
                    className="px-6 py-3 rounded-2xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-100 transition-all"
                  >
                    Cancel
                  </button>
                  <button type="submit" disabled={submitting} className="px-6 py-3 rounded-2xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:bg-blue-400 transition-all">
                    {submitting ? 'Saving...' : isEditing ? 'Update Product' : 'Save Product'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        isOpen={confirmOpen}
        title="Are you sure?"
        message="This action cannot be undone."
        onCancel={() => {
          setConfirmOpen(false);
          setPendingDeleteId(null);
        }}
        onConfirm={handleDelete}
      />

      <ConfirmDialog
        isOpen={pendingReset}
        title="Discard changes?"
        message="You have unsaved changes."
        onCancel={() => setPendingReset(false)}
        onConfirm={() => {
          setPendingReset(false);
          setIsModalOpen(false);
          resetForm();
        }}
      />
    </div>
  );
};

export default ProductList;