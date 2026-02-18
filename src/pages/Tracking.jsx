import React, { useState } from 'react';
import { Search, CheckCircle, Circle, Inbox, ListOrdered, Truck, WashingMachine, Shirt, Package } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';

const Tracking = () => {
  const [search, setSearch] = useState('');
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Dummy order history data
  const dummyOrders = [
    { id: 'ORD-240201', name: 'Budi Santoso', date: '2026-02-16T10:30:00', total: 45000, status: 'Selesai' },
    { id: 'ORD-240202', name: 'Siti Rahayu', date: '2026-02-16T11:15:00', total: 72000, status: 'Siap Diantar' },
    { id: 'ORD-240203', name: 'Andi Pratama', date: '2026-02-16T13:00:00', total: 35000, status: 'Proses Setrika' },
    { id: 'ORD-240204', name: 'Dewi Lestari', date: '2026-02-16T14:20:00', total: 90000, status: 'Proses Cuci' },
    { id: 'ORD-240205', name: 'Rizky Firmansyah', date: '2026-02-16T15:45:00', total: 28000, status: 'Dijemput Kurir' },
    { id: 'ORD-240206', name: 'Lia Amelia', date: '2026-02-17T08:00:00', total: 55000, status: 'Dalam Antrian' },
    { id: 'ORD-240207', name: 'Fajar Nugraha', date: '2026-02-17T08:30:00', total: 120000, status: 'Pesanan Diterima' },
    { id: 'ORD-240208', name: 'Maya Putri', date: '2026-02-15T09:10:00', total: 40000, status: 'Selesai' },
    { id: 'ORD-240209', name: 'Hendra Wijaya', date: '2026-02-15T10:00:00', total: 65000, status: 'Selesai' },
    { id: 'ORD-240210', name: 'Nisa Aulia', date: '2026-02-17T09:15:00', total: 30000, status: 'Proses Cuci' },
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

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search.trim()) return;

    setSearched(true);
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(`/api/orders/${search}`);
      const data = await response.json();

      if (response.ok) {
        setResult(data);
      } else {
        setError('Order ID tidak ditemukan. Mohon periksa kembali.');
      }
    } catch (err) {
      console.error(err);
      setError('Terjadi kesalahan saat mencari data. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20 pt-24 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Cek Status Laundry</h1>
          <p className="text-gray-600">Masukkan ID Pesanan atau Nomor WA untuk melacak cucian Anda.</p>
        </div>

        <Card className="mb-8">
          <form onSubmit={handleSearch} className="flex gap-4">
            <Input 
              placeholder="Contoh: ORD-123456 atau 0812..." 
              className="flex-grow"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button type="submit" variant="primary" className="flex items-center gap-2">
              <Search size={20} /> Cari
            </Button>
          </form>
        </Card>

        {searched && !result && (
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-100 mb-8">
            <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
              <Search size={32} />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Pesanan Tidak Ditemukan</h3>
            <p className="text-gray-500">Coba periksa kembali ID atau Nomor WA yang Anda masukkan.</p>
          </div>
        )}

        {result && (
          <div className="space-y-6 animate-fade-in-up mb-8">
            <Card className="border-l-4 border-l-brand-primary">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Order #{result.id}</h2>
                  <p className="text-gray-500 text-sm">{new Date(result.date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusStyle(result.status)}`}>
                  {result.status}
                </span>
              </div>
              
              <div className="border-t border-gray-100 pt-4 mt-4">
                <p className="text-gray-600"><span className="font-semibold">Nama:</span> {result.customer.name}</p>
                <p className="text-gray-600"><span className="font-semibold">Alamat:</span> {result.customer.address}</p>
              </div>
            </Card>

            <Card>
              <h3 className="text-lg font-bold text-gray-900 mb-6">Status Pengerjaan</h3>
              <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>

                <div className="space-y-6 relative z-10">
                  {result.timeline.map((item, index) => {
                    // Icon mapping per status
                    const getStatusIcon = (status) => {
                      switch (status) {
                        case 'Pesanan Diterima': return <Inbox size={16} />;
                        case 'Dalam Antrian': return <ListOrdered size={16} />;
                        case 'Dijemput Kurir': return <Truck size={16} />;
                        case 'Proses Cuci': return <WashingMachine size={16} />;
                        case 'Proses Setrika': return <Shirt size={16} />;
                        case 'Siap Diantar': return <Package size={16} />;
                        case 'Selesai': return <CheckCircle size={16} />;
                        default: return <Circle size={16} />;
                      }
                    };

                    return (
                      <div key={index} className="flex items-start gap-4">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center border-4 shrink-0 transition-all duration-300 ${
                          item.active 
                            ? 'bg-brand-primary border-brand-secondary text-white shadow-md shadow-brand-primary/30' 
                            : 'bg-white border-gray-200 text-gray-300'
                        }`}>
                          {item.active ? getStatusIcon(item.status) : <Circle size={16} />}
                        </div>
                        <div className="pt-1">
                          <h4 className={`font-semibold ${item.active ? 'text-gray-900' : 'text-gray-400'}`}>{item.status}</h4>
                          {item.time && (
                            <p className="text-xs text-gray-500 mt-0.5">
                              {new Date(item.time).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })} • {new Date(item.time).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Rincian Cucian</h3>
              <div className="space-y-3">
                {result.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-gray-600 border-b border-gray-50 last:border-0 pb-2 last:pb-0">
                    <span>{item.qty}x {item.name}</span>
                    <span>Rp {(item.price * item.qty).toLocaleString()}</span>
                  </div>
                ))}
                <div className="flex justify-between font-bold text-lg text-brand-primary pt-2 border-t border-gray-100">
                  <span>Total</span>
                  <span>Rp {result.total.toLocaleString()}</span>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* History Table */}
        <Card className="mt-2">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">Histori Cucian</h3>
            <span className="text-sm text-gray-500">{dummyOrders.length} pesanan</span>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="text-left py-3 px-4 font-semibold text-gray-500 uppercase text-xs tracking-wider">Order ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-500 uppercase text-xs tracking-wider">Pelanggan</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-500 uppercase text-xs tracking-wider">Tanggal</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-500 uppercase text-xs tracking-wider">Total</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-500 uppercase text-xs tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {dummyOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="py-3 px-4 font-mono font-semibold text-brand-primary">{order.id}</td>
                    <td className="py-3 px-4 text-gray-800 font-medium">{order.name}</td>
                    <td className="py-3 px-4 text-gray-500">
                      {new Date(order.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="py-3 px-4 text-right text-gray-800 font-semibold">Rp {order.total.toLocaleString()}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusStyle(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {dummyOrders.map((order) => (
              <div key={order.id} className="border border-gray-100 rounded-xl p-4 bg-white">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-mono font-semibold text-brand-primary text-sm">{order.id}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getStatusStyle(order.status)}`}>
                    {order.status}
                  </span>
                </div>
                <p className="font-medium text-gray-800 text-sm">{order.name}</p>
                <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
                  <span>{new Date(order.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  <span className="font-semibold text-gray-800">Rp {order.total.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Tracking;
