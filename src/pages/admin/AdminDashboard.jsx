import { useState, useEffect } from 'react';
import { ShoppingBag, DollarSign, Clock, CheckCircle, TrendingUp } from 'lucide-react';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch('/api/orders');
        const data = await response.json();
        if (Array.isArray(data)) {
          setOrders(data);
        } else {
          console.error('API returned non-array:', data);
          setOrders([]); // Fallback to empty array
        }
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);
  const activeOrders = orders.filter(o => o.status !== 'Selesai');
  const completedOrders = orders.filter(o => o.status === 'Selesai');
  const totalRevenue = completedOrders.reduce((sum, o) => sum + o.total, 0);

  const stats = [
    { label: 'Total Pesanan', value: orders.length, icon: ShoppingBag, color: 'bg-blue-500', bgLight: 'bg-blue-50' },
    { label: 'Pesanan Aktif', value: activeOrders.length, icon: Clock, color: 'bg-amber-500', bgLight: 'bg-amber-50' },
    { label: 'Selesai', value: completedOrders.length, icon: CheckCircle, color: 'bg-green-500', bgLight: 'bg-green-50' },
    { label: 'Pendapatan', value: `Rp ${totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'bg-brand-primary', bgLight: 'bg-brand-secondary' },
  ];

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

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.bgLight} p-3 rounded-xl`}>
                <stat.icon className={`w-6 h-6 ${stat.color === 'bg-brand-primary' ? 'text-brand-primary' : ''}`} style={{ color: stat.color !== 'bg-brand-primary' ? stat.color.replace('bg-', '').replace('-500', '') : undefined }} />
              </div>
              <TrendingUp size={16} className="text-green-500" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="px-6 py-5 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-900">Pesanan Terbaru</h3>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Belum ada pesanan</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-50">
                  <th className="text-left py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Order ID</th>
                  <th className="text-left py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Pelanggan</th>
                  <th className="text-left py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Tanggal</th>
                  <th className="text-right py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Total</th>
                  <th className="text-center py-3 px-6 font-semibold text-gray-500 text-xs uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(-10).reverse().map((order) => (
                  <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-6 font-mono font-semibold text-brand-primary">{order.id}</td>
                    <td className="py-4 px-6">
                      <p className="font-medium text-gray-800">{order.customer?.name || 'Unknown'}</p>
                      <p className="text-xs text-gray-400">{order.customer?.phone || '-'}</p>
                    </td>
                    <td className="py-4 px-6 text-gray-500">
                      {new Date(order.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="py-4 px-6 text-right font-semibold text-gray-800">Rp {order.total.toLocaleString()}</td>
                    <td className="py-4 px-6 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusStyle(order.status)}`}>
                        {order.status}
                      </span>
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

export default AdminDashboard;
