import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, X, Truck, Phone, Mail, Search } from 'lucide-react';
import toast from 'react-hot-toast';
import ConfirmDialog from '../../components/ConfirmDialog';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import { validateName, validateEmail, validatePhone, trimValue } from '../../utils/validation';
import supplierService from '../../services/supplierService';

const Suppliers = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editSupplierId, setEditSupplierId] = useState(null);
  const [formData, setFormData] = useState({ name: '', phone: '', contactEmail: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  const fetchSuppliers = async () => {
    setLoading(true);
    try {
      const response = await supplierService.getSuppliers();
      setSuppliers(response.data);
    } catch (err) {
      console.error("Error fetching suppliers:", err);
      toast.error('Failed to load suppliers.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const normalizedValue = trimValue(value).replace(/\s{2,}/g, ' ');
    setFormData({ ...formData, [name]: normalizedValue });
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleOpenAddModal = () => {
    setIsEditing(false);
    setEditSupplierId(null);
    setFormData({ name: '', phone: '', contactEmail: '' });
    setIsModalOpen(true);
  };

  const handleEdit = (sup) => {
    setIsEditing(true);
    setEditSupplierId(sup.id);
    setFormData({
      name: sup.name || '',
      phone: sup.phone || '',
      contactEmail: sup.contactEmail || ''
    });
    setIsModalOpen(true);
  };

  const validateForm = () => {
    const nextErrors = {};
    const nameError = validateName(formData.name);
    const emailError = validateEmail(formData.contactEmail);
    const phoneError = validatePhone(formData.phone);
    if (nameError) nextErrors.name = nameError;
    if (emailError) nextErrors.contactEmail = emailError;
    if (phoneError) nextErrors.phone = phoneError;
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error('Please fix the highlighted fields before submitting.');
      return;
    }
    if (submitting) return;
    setSubmitting(true);
    try {
      const payload = {
        name: trimValue(formData.name),
        contactEmail: trimValue(formData.contactEmail),
        phone: trimValue(formData.phone)
      };

      if (isEditing) {
        await supplierService.updateSupplier(editSupplierId, payload);
        toast.success('Supplier updated successfully.');
      } else {
        await supplierService.createSupplier(payload);
        toast.success('Supplier created successfully.');
      }
      setIsModalOpen(false);
      setFormData({ name: '', phone: '', contactEmail: '' });
      fetchSuppliers();
    } catch (err) {
      console.error("Error saving supplier:", err);
      let errorMsg = err.response?.data?.message || 'Failed to save supplier.';
      if (err.response?.data?.errors) {
        errorMsg = Object.entries(err.response.data.errors)
          .map(([field, msg]) => `${field}: ${msg}`)
          .join('\n');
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
    try {
      await supplierService.deleteSupplier(pendingDeleteId);
      toast.success('Supplier deleted successfully.');
      fetchSuppliers();
    } catch (err) {
      console.error("Error deleting supplier:", err);
      toast.error(err.response?.data?.message || 'Failed to delete supplier.');
    } finally {
      setConfirmOpen(false);
      setPendingDeleteId(null);
    }
  };

  const filteredSuppliers = suppliers.filter(sup => {
    const query = searchQuery.toLowerCase();
    return (
      (sup.name?.toLowerCase().includes(query)) ||
      (sup.phone?.toLowerCase().includes(query)) ||
      (sup.contactEmail?.toLowerCase().includes(query))
    );
  });

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-black text-slate-900">Suppliers</h1>
        <button 
          onClick={handleOpenAddModal}
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
        >
          <Plus size={20} /> Add Supplier
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-6 relative max-w-md">
        <input
          type="text"
          placeholder="Search suppliers by name, phone or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm text-sm"
        />
        <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-sm">
            <tr>
              <th className="p-4">Supplier Name</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Email</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && suppliers.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-8 text-center text-slate-500">
                  Loading suppliers...
                </td>
              </tr>
            ) : filteredSuppliers.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-8 text-center text-slate-500">
                  No suppliers found.
                </td>
              </tr>
            ) : (
              filteredSuppliers.map((sup) => (
                <tr key={sup.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="p-4 font-bold flex items-center gap-3">
                    <Truck className="text-orange-500" size={18} /> {sup.name}
                  </td>
                  <td className="p-4 text-slate-600 flex items-center gap-2"><Phone size={14} /> {sup.phone}</td>
                  <td className="p-4 text-slate-600 flex items-center gap-2"><Mail size={14} /> {sup.contactEmail}</td>
                  <td className="p-4 flex gap-3">
                    <button 
                      onClick={() => handleEdit(sup)}
                      className="text-slate-400 hover:text-blue-600 transition-colors"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => confirmDelete(sup.id)}
                      className="text-slate-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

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

      {/* Modal-ka */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl">
            <div className="flex justify-between mb-6">
              <h2 className="text-2xl font-black">{isEditing ? 'Edit Supplier' : 'Add Supplier'}</h2>
              <button onClick={() => setIsModalOpen(false)}><X /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Supplier Name</label>
                <input 
                  name="name" 
                  value={formData.name} 
                  onChange={handleInputChange} 
                  placeholder="Supplier Name" 
                  className={`w-full p-4 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? 'border-red-400' : 'border-slate-200'}`} 
                />
                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Phone Number</label>
                <input 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleInputChange} 
                  placeholder="Phone Number" 
                  className={`w-full p-4 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 ${errors.phone ? 'border-red-400' : 'border-slate-200'}`} 
                />
                {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Email Address</label>
                <input 
                  name="contactEmail" 
                  type="email"
                  value={formData.contactEmail} 
                  onChange={handleInputChange} 
                  placeholder="Email Address" 
                  className={`w-full p-4 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 ${errors.contactEmail ? 'border-red-400' : 'border-slate-200'}`} 
                />
                {errors.contactEmail && <p className="mt-1 text-sm text-red-600">{errors.contactEmail}</p>}
              </div>
              <button 
                type="submit" 
                disabled={submitting}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 disabled:bg-blue-400 transition-all flex items-center justify-center gap-2"
              >
                {submitting ? 'Saving...' : (isEditing ? 'Update Supplier' : 'Save Supplier')}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Suppliers;
