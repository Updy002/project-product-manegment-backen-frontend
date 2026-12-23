import { useState, useEffect } from 'react';
import { Plus, Search, DollarSign, Calendar, User, ShoppingBag, X, CheckCircle, Package } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import salesService from '../../services/salesService';
import productService from '../../services/productService';
import { validateQuantity, trimValue, sanitizeNumericInput } from '../../utils/validation';

const Sales = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'ADMIN';

  const [sales, setSales] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ productId: '', quantity: 1 });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterUser, setFilterUser] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const fetchSales = async () => {
    try {
      const response = await salesService.getSales();
      setSales(response.data);
    } catch (error) {
      console.error("Error fetching sales:", error);
      toast.error('Failed to load sales history.');
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await productService.getAllProducts();
      setProducts(response.data.filter(p => p.quantity > 0)); // Only show products with stock for selling
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchSales(), fetchProducts()]);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleProductChange = (e) => {
    const prodId = e.target.value;
    setFormData({ ...formData, productId: prodId });
    const prod = products.find(p => p.id.toString() === prodId);
    setSelectedProduct(prod || null);
    setErrors((prev) => ({ ...prev, productId: '' }));
  };

  const handleQuantityChange = (e) => {
    const normalizedValue = sanitizeNumericInput(trimValue(e.target.value), false);
    setFormData({ ...formData, quantity: normalizedValue });
    setErrors((prev) => ({ ...prev, quantity: '' }));
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!trimValue(formData.productId)) nextErrors.productId = 'Please select a product.';
    const quantityError = validateQuantity(formData.quantity);
    if (quantityError) nextErrors.quantity = quantityError;
    if (selectedProduct && Number(formData.quantity) > selectedProduct.quantity) {
      nextErrors.quantity = `Insufficient stock. Only ${selectedProduct.quantity} items available.`;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSellSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error('Please fix the highlighted fields before submitting.');
      return;
    }

    if (actionLoading) return;
    setActionLoading(true);
    try {
      const payload = {
        productId: parseInt(formData.productId, 10),
        quantity: parseInt(formData.quantity, 10),
      };
      await salesService.createSale(payload);
      toast.success('Sale completed successfully!');
      setIsModalOpen(false);
      setFormData({ productId: '', quantity: 1 });
      setSelectedProduct(null);
      setErrors({});
      await Promise.all([fetchSales(), fetchProducts()]);
    } catch (error) {
      console.error("Error completing sale:", error);
      toast.error(error.response?.data?.message || 'Failed to complete sale.');
    } finally {
      setActionLoading(false);
    }
  };

  const filteredSales = sales.filter(sale => {
    const matchesSearch = sale.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sale.username.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesUser = filterUser ? sale.username.toLowerCase() === filterUser.toLowerCase() : true;
    return matchesSearch && matchesUser;
  });

  // Get unique users who made sales for filtering (Admin only)
  const uniqueUsers = [...new Set(sales.map(s => s.username))];

  return (
    <div className="p-8 max-w-7xl mx-auto bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900">{isAdmin ? 'All Sales Transactions' : 'Your Sales Hub'}</h1>
          <p className="text-slate-500">{isAdmin ? 'Monitor system-wide sales records and stats.' : 'Record sales and view your transaction history.'}</p>
        </div>
        {!isAdmin && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold shadow-lg transition-all"
          >
            <Plus size={20} /> Sell Product
          </button>
        )}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search by product name or cashier..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm text-sm"
          />
          <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
        </div>
        {isAdmin && uniqueUsers.length > 0 && (
          <div className="w-full md:w-64">
            <select
              value={filterUser}
              onChange={(e) => setFilterUser(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm text-sm"
            >
              <option value="">All Cashiers/Users</option>
              {uniqueUsers.map(u => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-100">
              {['Product', 'Cashier', 'Qty Sold', 'Unit Price', 'Total Revenue', 'Sale Date'].map((h) => (
                <th key={h} className="p-5 text-xs font-bold text-slate-400 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {loading ? (
              <tr>
                <td colSpan="6" className="p-10 text-center text-slate-500">Loading sales history...</td>
              </tr>
            ) : filteredSales.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-10 text-center text-slate-500">No sales transactions found.</td>
              </tr>
            ) : (
              filteredSales.map((sale) => (
                <tr key={sale.id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="p-5 font-bold text-slate-800 flex items-center gap-3">
                    <ShoppingBag className="text-blue-500" size={18} />
                    {sale.productName}
                  </td>
                  <td className="p-5 text-sm text-slate-600 font-medium flex items-center gap-2">
                    <User size={14} className="text-slate-400" />
                    {sale.username}
                  </td>
                  <td className="p-5 text-sm font-semibold text-slate-700">{sale.quantity}</td>
                  <td className="p-5 text-sm text-slate-500 font-semibold">${sale.unitPrice.toFixed(2)}</td>
                  <td className="p-5 font-bold text-emerald-600 flex items-center gap-1">
                    <DollarSign size={14} />
                    {sale.totalPrice.toFixed(2)}
                  </td>
                  <td className="p-5 text-sm text-slate-400 font-medium flex items-center gap-2">
                    <Calendar size={14} />
                    {new Date(sale.saleDate).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal - Sell Product */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black text-slate-900">Sell Product</h2>
              <button onClick={() => { setIsModalOpen(false); setSelectedProduct(null); }} className="p-2 hover:bg-slate-100 rounded-full">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSellSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Select Product</label>
                <select
                  value={formData.productId}
                  onChange={handleProductChange}
                  className={`w-full p-4 bg-slate-50 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm ${errors.productId ? 'border border-red-400' : 'border border-transparent'}`}
                >
                  <option value="">-- Choose Product --</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.name} (Stock: {p.quantity})</option>
                  ))}
                </select>
                {errors.productId && <p className="mt-1 text-sm text-red-600">{errors.productId}</p>}
              </div>

              {selectedProduct && (
                <div className="p-4 bg-blue-50 rounded-xl flex items-center gap-3 text-blue-800 text-sm">
                  <Package size={18} />
                  <div>
                    <span className="font-bold">Available Stock:</span> {selectedProduct.quantity} units
                    <br />
                    <span className="font-bold">Unit Price:</span> ${selectedProduct.price.toFixed(2)}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Quantity to Sell</label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={formData.quantity}
                  onChange={handleQuantityChange}
                  className={`w-full p-4 bg-slate-50 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm ${errors.quantity ? 'border border-red-400' : 'border border-transparent'}`}
                />
                {errors.quantity && <p className="mt-1 text-sm text-red-600">{errors.quantity}</p>}
              </div>

              {selectedProduct && formData.quantity > 0 && (
                <div className="pt-2 flex justify-between border-t text-slate-800 font-bold">
                  <span>Total Amount:</span>
                  <span className="text-emerald-600">${(selectedProduct.price * formData.quantity).toFixed(2)}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={actionLoading}
                className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 disabled:bg-emerald-400 transition-all flex items-center justify-center gap-2"
              >
                {actionLoading ? 'Processing...' : 'Complete Transaction'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sales;
