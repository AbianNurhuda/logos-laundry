import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, Search, Filter } from 'lucide-react';
import Button from '../../components/ui/Button';

const AdminServices = () => {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  // Form State
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    name: '',
    category_id: '',
    price: '',
    unit: 'kg'
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [servicesRes, categoriesRes] = await Promise.all([
        fetch('/api/services'),
        fetch('/api/services/categories')
      ]);
      
      const servicesData = await servicesRes.json();
      const categoriesData = await categoriesRes.json();
      
      setServices(servicesData);
      setCategories(categoriesData);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (service = null) => {
    if (service) {
      setIsEditing(true);
      setFormData({
        id: service.id,
        name: service.name,
        category_id: service.category_id,
        price: service.price,
        unit: service.unit
      });
    } else {
      setIsEditing(false);
      setFormData({
        id: null,
        name: '',
        category_id: categories[0]?.id || '',
        price: '',
        unit: 'kg'
      });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = isEditing ? `/api/services/${formData.id}` : '/api/services';
      const method = isEditing ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setShowModal(false);
        fetchData(); // Refresh list
      } else {
        alert('Gagal menyimpan layanan');
      }
    } catch (error) {
      console.error('Submit error:', error);
      alert('Terjadi kesalahan');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Apakah Anda yakin ingin menghapus layanan ini?')) return;
    
    try {
      const response = await fetch(`/api/services/${id}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        fetchData();
      } else {
        alert('Gagal menghapus layanan');
      }
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  // --- Category Management ---
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [categoryForm, setCategoryForm] = useState({ name: '', icon: 'List', description: '' });

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/services/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(categoryForm)
      });
      const data = await response.json();
      if (response.ok) {
        setCategoryForm({ name: '', icon: 'List', description: '' });
        fetchData(); 
      } else {
        alert(data.message || 'Gagal menambah kategori');
      }
    } catch (error) {
      console.error(error);
      alert('Terjadi kesalahan');
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!confirm('Hapus kategori? Layanan harus kosong.')) return;
    try {
      const response = await fetch(`/api/services/categories/${id}`, { method: 'DELETE' });
      const data = await response.json();
      if (response.ok) fetchData();
      else alert(data.message || 'Gagal menghapus kategori');
    } catch (error) {
      console.error(error);
    }
  };

  const filteredServices = services.filter(service => {
    const matchSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = selectedCategory === 'Semua' || service.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex flex-col md:flex-row justify-between gap-4 items-center">
          <div className="flex-1 w-full flex gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Cari layanan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary text-sm"
              />
            </div>
            
            {/* Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary text-sm bg-white cursor-pointer"
            >
              <option value="Semua">Semua Kategori</option>
              {categories.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="flex gap-2">
            <Button onClick={() => setShowCategoryModal(true)} variant="outline" className="flex items-center gap-2 px-4 py-2.5">
              <Filter size={18} /> Kelola Kategori
            </Button>
            <Button onClick={() => handleOpenModal()} className="flex items-center gap-2 px-4 py-2.5">
              <Plus size={18} /> Tambah Layanan
            </Button>
          </div>
        </div>
      </div>

      {/* Services List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map(service => (
          <div key={service.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-start mb-3">
              <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-lg font-medium">
                {service.category}
              </span>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => handleOpenModal(service)}
                  className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Edit size={16} />
                </button>
                <button 
                  onClick={() => handleDelete(service.id)}
                  className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            
            <h3 className="font-bold text-gray-800 text-lg mb-1">{service.name}</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-brand-primary font-bold text-xl">Rp {service.price.toLocaleString()}</span>
              <span className="text-gray-400 text-sm">/ {service.unit}</span>
            </div>
          </div>
        ))}
        
        {filteredServices.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-400 bg-white rounded-2xl border border-dashed border-gray-200">
            <p>Tidak ada layanan ditemukan</p>
          </div>
        )}
      </div>

      {/* Modal Form */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-fade-in-up">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                {isEditing ? 'Edit Layanan' : 'Tambah Layanan Baru'}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Layanan</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                  placeholder="Contoh: Cuci Kiloan Express"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                <select
                  required
                  value={formData.category_id}
                  onChange={e => setFormData({...formData, category_id: e.target.value})}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                >
                  <option value="">Pilih Kategori</option>
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Harga (Rp)</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: e.target.value})}
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                    placeholder="7000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Satuan</label>
                  <select
                    required
                    value={formData.unit}
                    onChange={e => setFormData({...formData, unit: e.target.value})}
                    className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                  >
                    <option value="kg">Kg</option>
                    <option value="pcs">Pcs</option>
                    <option value="stell">Stell</option>
                    <option value="meter">Meter</option>
                    <option value="set">Set</option>
                    <option value="pasang">Pasang</option>
                    <option value="m²">m²</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <Button 
                  type="button" 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setShowModal(false)}
                >
                  Batal
                </Button>
                <Button 
                  type="submit" 
                  variant="primary" 
                  className="flex-1 flex justify-center items-center gap-2"
                >
                  <Save size={18} /> Simpan
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Modal */}
      {showCategoryModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-fade-in-up">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-900">Kelola Kategori</h3>
              <button onClick={() => setShowCategoryModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-6">
              {/* Add New Category */}
              <form onSubmit={handleCategorySubmit} className="flex gap-2">
                <input
                  type="text"
                  required
                  placeholder="Nama Kategori Baru"
                  value={categoryForm.name}
                  onChange={e => setCategoryForm({...categoryForm, name: e.target.value})}
                  className="flex-1 px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none"
                />
                <Button type="submit" variant="primary">
                  <Plus size={18} />
                </Button>
              </form>

              {/* List Categories */}
              <div className="max-h-60 overflow-y-auto space-y-2">
                {categories.map(c => (
                  <div key={c.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                    <span className="font-medium text-gray-700">{c.name}</span>
                    <button 
                      onClick={() => handleDeleteCategory(c.id)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminServices;
