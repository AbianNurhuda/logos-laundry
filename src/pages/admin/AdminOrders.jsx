import { useState, useEffect } from 'react';
import { Search, ChevronDown, Send, RefreshCw } from 'lucide-react';
import { sendWhatsApp, formatStatusMessage } from '../../utils/fonnte';

const STATUS_LIST = [
  'Pesanan Diterima',
  'Dalam Antrian',
  'Dijemput Kurir',
  'Proses Cuci',
  'Proses Setrika',
  'Siap Diantar',
  'Selesai',
];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [selectedOrder, setSelectedOrder] = useState(null); // Added for potential future use or detail view
  const [notification, setNotification] = useState(null);
  const [waStatus, setWaStatus] = useState(null); // To show WA send status per order
  const [updatingId, setUpdatingId] = useState(null); // Track which order is being updated

  // Fetch orders from API
  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/orders');
      const data = await response.json();
      // Assuming API returns orders in desired order or sort here if needed
      if (Array.isArray(data)) {
        setOrders(data.reverse()); // Assuming we want the latest first
      } else {
        console.error('API returned non-array:', data);
        setOrders([]);
      }
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      showNotification('error', 'Gagal memuat pesanan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Pesanan Diterima': return 'bg-blue-100 text-blue-700';
      case 'Dalam Antrian': return 'bg-yellow-100 text-yellow-700';
      case 'Dijemput Kurir': return 'bg-orange-100 text-orange-700';
      case 'Proses Cuci': return 'bg-cyan-100 text-cyan-700';
      case 'Proses Setrika': return 'bg-purple-100 text-purple-700';
      case 'Siap Diantar': return 'bg-indigo-100 text-indigo-700';
      case 'Selesai': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    // Optimistic UI update
    setOrders(prev => prev.map(o =>
      o.id === orderId ? { ...o, status: newStatus } : o
    ));

    try {
      // 1. Update in Backend
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      if (!response.ok) {
        // If backend update fails, revert optimistic UI update
        fetchOrders(); // Re-fetch to ensure data consistency
        throw new Error('Failed to update status on server');
      }

      // 2. Update Local State (already done optimistically, but ensure timeline is updated if needed)
      // For now, we only update the status field. If timeline needs to be updated on client,
      // the API should return the updated order or we re-fetch.
      // For simplicity, we'll assume the API handles timeline updates and we just update status.
      setOrders(prev => prev.map(o => {
        if (o.id === orderId) {
          // If the API returns the full updated order, use it. Otherwise, just update status.
          // For now, we'll assume the API handles timeline updates and we just update status.
          return { ...o, status: newStatus };
        }
        return o;
      }));

      // Update selected order if open
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder(prev => ({ ...prev, status: newStatus }));
      }

      // 3. Send WhatsApp Notification (Client-side for now)
      const order = orders.find(o => o.id === orderId);
      if (order) {
        const message = formatStatusMessage(order, newStatus); // Pass full order object
        const result = await sendWhatsApp(order.customer.phone, message);

        if (result.success) {
           setWaStatus({ id: orderId, status: 'sent', message: 'Notifikasi WA terkirim' });
           showNotification('success', `Status diperbarui & WA terkirim ke ${order.customer.name}`);
        } else {
           setWaStatus({ id: orderId, status: 'failed', message: 'Gagal kirim WA' });
           showNotification('warning', `Status diperbarui, tapi WA gagal terkirim. ${result.message || ''}`);
        }
        setTimeout(() => setWaStatus(null), 3000);
      } else {
        showNotification('success', `Status pesanan ${orderId} berhasil diperbarui.`);
      }

    } catch (error) {
      console.error('Update Status Error:', error);
      showNotification('error', 'Gagal memperbarui status. Silakan coba lagi.');
      // Revert UI if optimistic update was done and failed
      fetchOrders();
    }
  };

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const filteredOrders = orders.filter(order => {
    const matchSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (order.customer?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (order.customer?.phone || '').includes(searchTerm);
    const matchStatus = filterStatus === 'Semua' || order.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Notification */}
      {notification && (
        <div className={`px-5 py-3 rounded-xl text-sm font-medium flex items-center gap-2 animate-fade-in-up ${
          notification.type === 'success' ? 'bg-green-100 text-green-700 border border-green-200' :
          notification.type === 'warning' ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' :
          'bg-red-100 text-red-700 border border-red-200'
        }`}>
          <Send size={16} />
          {notification.message}
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Cari berdasarkan ID, nama, atau no. WA..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary text-sm transition-all duration-200"
            />
          </div>

          {/* Filter Status */}
          <div className="relative">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary text-sm bg-white cursor-pointer transition-all duration-200"
            >
              <option value="Semua">Semua Status</option>
              {STATUS_LIST.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
          </div>

          {/* Refresh */}
          <button
            onClick={fetchOrders}
            className="px-4 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-600 transition-colors flex items-center gap-2 text-sm"
          >
            <RefreshCw size={16} /> Refresh
          </button>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-900">Daftar Pesanan</h3>
          <span className="text-sm text-gray-500">{filteredOrders.length} pesanan</span>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <Search className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Tidak ada pesanan ditemukan</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-50">
                  <th className="text-left py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Order ID</th>
                  <th className="text-left py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Pelanggan</th>
                  <th className="text-left py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Alamat</th>
                  <th className="text-left py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Tanggal</th>
                  <th className="text-right py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Total</th>
                  <th className="text-center py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Status</th>
                  <th className="text-center py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-6 font-mono font-semibold text-brand-primary">{order.id}</td>
                    <td className="py-4 px-6">
                      <p className="font-medium text-gray-800">{order.customer?.name || 'Unknown'}</p>
                      <p className="text-xs text-gray-400">{order.customer?.phone || '-'}</p>
                    </td>
                    <td className="py-4 px-6 text-gray-500 max-w-[200px] truncate">{order.customer?.address || '-'}</td>
                    <td className="py-4 px-6 text-gray-500 whitespace-nowrap">
                      {new Date(order.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="py-4 px-6 text-right font-semibold text-gray-800 whitespace-nowrap">
                      Rp {order.total.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusStyle(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      {order.status !== 'Selesai' ? (
                        <div className="relative inline-block">
                          <select
                            value={""}
                            onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                            disabled={updatingId === order.id}
                            className="appearance-none bg-brand-primary text-white text-xs font-semibold px-4 py-2 pr-8 rounded-lg cursor-pointer hover:bg-teal-700 transition-colors disabled:opacity-50"
                          >
                            <option value="" disabled>
                              {updatingId === order.id ? 'Updating...' : 'Update'}
                            </option>
                            {STATUS_LIST.filter(s => s !== order.status).map(s => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" size={14} />
                        </div>
                      ) : (
                        <span className="text-xs text-green-600 font-medium">✓ Done</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
