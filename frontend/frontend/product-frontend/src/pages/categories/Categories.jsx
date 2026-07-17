import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, X, FolderTree, Search } from 'lucide-react';
import toast from 'react-hot-toast';
import ConfirmDialog from '../../components/ConfirmDialog';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import { validateName, validateDescription, trimValue } from '../../utils/validation';
import categoryService from '../../services/categoryService';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editCategoryId, setEditCategoryId] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  const filteredCategories = categories.filter(cat => {
    const query = searchQuery.toLowerCase();
    return (
      (cat.name?.toLowerCase().includes(query)) ||
      (cat.description?.toLowerCase().includes(query))
    );
  });

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await categoryService.getCategories();
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
      toast.error('Failed to load categories.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const normalizedValue = trimValue(value).replace(/\s{2,}/g, ' ');
    setFormData({ ...formData, [name]: normalizedValue });
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleOpenAddModal = () => {
    setIsEditing(false);
    setEditCategoryId(null);
    setFormData({ name: '', description: '' });
    setIsModalOpen(true);
  };

  const handleEdit = (category) => {
    setIsEditing(true);
    setEditCategoryId(category.id);
    setFormData({
      name: category.name || '',
      description: category.description || ''
    });
    setIsModalOpen(true);
  };

  const validateForm = () => {
    const nextErrors = {};
    const nameError = validateName(formData.name);
    const descriptionError = validateDescription(formData.description);
    if (nameError) nextErrors.name = nameError;
    if (descriptionError) nextErrors.description = descriptionError;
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
        description: trimValue(formData.description)
      };
      if (isEditing) {
        await categoryService.updateCategory(editCategoryId, payload);
        toast.success('Category updated successfully.');
      } else {
        await categoryService.createCategory(payload);
        toast.success('Category created successfully.');
      }
      setIsModalOpen(false);
      setFormData({ name: '', description: '' });
      fetchCategories();
    } catch (error) {
      console.error("Error saving category:", error);
      let errorMsg = error.response?.data?.error || 'Failed to save category.';
      if (error.response?.data?.errors) {
        errorMsg = Object.entries(error.response.data.errors)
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
      await categoryService.deleteCategory(pendingDeleteId);
      toast.success('Category deleted successfully.');
      fetchCategories();
    } catch (error) {
      console.error("Error deleting category:", error);
      toast.error(error.response?.data?.error || 'Failed to delete category.');
    } finally {
      setConfirmOpen(false);
      setPendingDeleteId(null);
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-black text-slate-900">Categories</h1>
        <button 
          onClick={handleOpenAddModal}
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
        >
          <Plus size={20} /> Add Category
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-6 relative max-w-md">
        <input
          type="text"
          placeholder="Search categories by name or description..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm text-sm"
        />
        <Search className="absolute left-4 top-3.5 text-slate-400" size={18} />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-sm">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Description</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && categories.length === 0 ? (
              <tr>
                <td colSpan={3} className="p-8 text-center text-slate-500">
                  Loading categories...
                </td>
              </tr>
            ) : filteredCategories.length === 0 ? (
              <tr>
                <td colSpan={3} className="p-8 text-center text-slate-500">
                  No categories found.
                </td>
              </tr>
            ) : (
              filteredCategories.map((cat) => (
                <tr key={cat.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="p-4 font-bold flex items-center gap-3">
                    <FolderTree className="text-blue-500" size={18} /> {cat.name}
                  </td>
                  <td className="p-4 text-slate-600">{cat.description}</td>
                  <td className="p-4 flex gap-3">
                    <button 
                      onClick={() => handleEdit(cat)}
                      className="text-slate-400 hover:text-blue-600 transition-colors"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => confirmDelete(cat.id)}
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

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl">
            <div className="flex justify-between mb-6">
              <h2 className="text-2xl font-black">{isEditing ? 'Edit Category' : 'Add Category'}</h2>
              <button onClick={() => setIsModalOpen(false)}><X /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Category Name</label>
                <input 
                  name="name" 
                  value={formData.name} 
                  onChange={handleInputChange} 
                  placeholder="Category Name" 
                  className={`w-full p-4 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? 'border-red-400' : 'border-slate-200'}`} 
                />
                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Description</label>
                <input 
                  name="description" 
                  value={formData.description} 
                  onChange={handleInputChange} 
                  placeholder="Description" 
                  className={`w-full p-4 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 ${errors.description ? 'border-red-400' : 'border-slate-200'}`} 
                />
                {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
              </div>
              <button 
                type="submit" 
                disabled={submitting}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 disabled:bg-blue-400 transition-all"
              >
                {submitting ? 'Saving...' : (isEditing ? 'Update Category' : 'Save Category')}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;