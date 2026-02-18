import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ShoppingBag, Plus, Minus, Trash2, Send, X, CheckCircle, Copy } from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { sendWhatsApp, formatBookingMessage } from '../utils/fonnte';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';

const Booking = () => {
  const { services, categories, cart, addToCart, removeFromCart, updateQty, totalAmount, clearCart } = useOrder();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  
  // Initialize from URL, but allow changing via state
  const [activeCategory, setActiveCategory] = useState(params.get('category') || "Semua");

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    notes: ''
  });

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [orderSummary, setOrderSummary] = useState(null);
  const [copied, setCopied] = useState(false);
  const [waStatus, setWaStatus] = useState(null);

  // Filter services based on active category
  const filteredServices = activeCategory === "Semua" 
    ? services 
    : services.filter(s => s.category === activeCategory);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return alert('Keranjang masih kosong!');
    
    // Generate Order ID (Simple Timestamp for display, backend might generate its own or use this)
    const orderId = `ORD-${Date.now().toString().slice(-6)}`;
    
    // Prepare Data for API
    const orderData = {
      id: orderId,
      customer: formData,
      items: [...cart],
      total: totalAmount,
      status: 'Pesanan Diterima'
    };

    try {
      // 1. Submit to Backend API
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.message || 'Gagal membuat pesanan');
      }

      // 2. Set order summary for popup (Visual only)
      setOrderSummary({
        id: orderId,
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        items: [...cart],
        total: totalAmount,
        date: new Date(),
      });

      // 3. Show popup
      setShowModal(true);

      // 4. Send WA notification via Fonnte API (background)
      // Note: We're keeping this client-side for now as requested, 
      // but ideally this should move to the backend TRIGGER.
      const ownerPhone = localStorage.getItem('logos_owner_phone') || '089530718413';
      const waMessage = formatBookingMessage({
          ...orderData,
          date: new Date().toISOString()
      });
      
      // Send to owner
      const ownerResult = await sendWhatsApp(ownerPhone, waMessage);
      
      // Send confirmation to customer
      const customerMessage = `*🧺 LOGOS Laundry*\n\nHalo *${formData.name}*!\nPesanan Anda telah kami terima.\n\n*ID Pemesanan:* ${orderId}\n*Total Estimasi:* Rp ${totalAmount.toLocaleString()}\n\nSimpan ID ini untuk cek status cucian Anda di website kami. Terima kasih! 🙏`;
      await sendWhatsApp(formData.phone, customerMessage);

      setWaStatus(ownerResult.success ? 'sent' : 'failed');

      // 5. Clear cart and form
      clearCart();
      setFormData({ name: '', phone: '', address: '', notes: '' });

    } catch (error) {
      console.error('Checkout Error:', error);
      alert('Terjadi kesalahan saat membuat pesanan. Silakan coba lagi.');
    }
  };

  const handleCopyId = (id) => {
    navigator.clipboard.writeText(id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-brand-primary pt-24 pb-12 px-4 rounded-b-[3rem]">
        <div className="container mx-auto text-center text-white">
          <h1 className="text-3xl font-bold mb-2">Pilih Layanan & Pesan</h1>
          <p className="opacity-90">Kami jemput cucian Anda secepatnya.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Service Catalog */}
          <div className="lg:w-2/3 space-y-6">
            <Card className="p-6">              
              <div className="space-y-6">
                
                {/* Category Pills */}
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                  <button 
                    onClick={() => setActiveCategory("Semua")}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                      activeCategory === "Semua" 
                        ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/30' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Semua
                  </button>
                  {categories.map(cat => (
                    <button 
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.name)}
                      className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                        activeCategory === cat.name
                          ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/30' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>

                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-gray-800 border-l-4 border-brand-primary pl-3">
                    {activeCategory === "Semua" ? "Semua Layanan" : activeCategory}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredServices.map(service => (
                    <div key={service.id} className="border border-gray-100 rounded-xl p-4 hover:border-brand-primary/30 transition-colors flex justify-between items-center bg-white shadow-sm">
                      <div>
                        <h3 className="font-semibold text-gray-800 text-sm">{service.name}</h3>
                        <p className="text-brand-primary font-bold text-sm">Rp {service.price.toLocaleString()} / {service.unit}</p>
                      </div>
                      <Button 
                        variant="primary" 
                        className="px-3 py-1.5 text-xs h-8 flex items-center gap-1 whitespace-nowrap"
                        onClick={() => addToCart(service)}
                      >
                        <Plus size={14} /> Tambah
                      </Button>
                    </div>
                  ))}
                </div>
                
                {filteredServices.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    Tidak ada layanan tersedia di kategori ini.
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Cart & Checkout */}
          <div className="lg:w-1/3">
            <div className="sticky top-24 space-y-6">
              {/* Cart Summary */}
              <Card>
                <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
                  <h3 className="text-lg font-bold text-gray-800">Keranjang</h3>
                  <button onClick={() => updateQty(null, -999)} className="text-xs text-red-500 hover:underline">Hapus Semua</button>
                </div>
                
                {cart.length === 0 ? (
                  <div className="text-center py-8">
                    <ShoppingBag className="w-12 h-12 text-gray-200 mx-auto mb-2" />
                    <p className="text-gray-500 text-sm">Belum ada layanan dipilih.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between items-center text-sm">
                        <div className="flex-1">
                          <p className="font-medium text-gray-800 line-clamp-1">{item.name}</p>
                          <p className="text-gray-500 text-xs">Rp {item.price.toLocaleString()}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateQty(item.id, -1)} className="p-1 hover:bg-gray-100 rounded text-gray-600"><Minus size={14} /></button>
                          <span className="font-medium w-4 text-center text-xs">{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)} className="p-1 hover:bg-gray-100 rounded text-gray-600"><Plus size={14} /></button>
                          <button onClick={() => removeFromCart(item.id)} className="p-1 text-red-500 hover:bg-red-50 rounded ml-1"><Trash2 size={14} /></button>
                        </div>
                      </div>
                    ))}
                    <div className="border-t border-gray-100 pt-3 flex justify-between items-center font-bold text-lg text-brand-primary">
                      <span>Total Estimasi</span>
                      <span>Rp {totalAmount.toLocaleString()}</span>
                    </div>
                  </div>
                )}
              </Card>

              {/* Guest Form */}
              <Card>
                <h3 className="text-lg font-bold text-gray-800 mb-4">Informasi Pengiriman</h3>
                <form onSubmit={handleCheckout} className="space-y-4">
                  <Input 
                    label="Nama Pemesan" 
                    name="name" 
                    required 
                    value={formData.name} 
                    onChange={handleInputChange} 
                    placeholder="Contoh: Budi Santoso"
                  />
                  <Input 
                    label="Nomor WhatsApp" 
                    name="phone" 
                    type="tel" 
                    required 
                    value={formData.phone} 
                    onChange={handleInputChange} 
                    placeholder="08123456789"
                  />
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-gray-700 ml-1">Alamat Lengkap</label>
                    <textarea 
                      name="address" 
                      required
                      className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all duration-200 placeholder:text-gray-400 min-h-[80px] text-sm"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Jalan, Nomor Rumah, Patokan..."
                    ></textarea>
                  </div>
                   <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-gray-700 ml-1">Catatan Tambahan (Opsional)</label>
                    <textarea 
                      name="notes" 
                      className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all duration-200 placeholder:text-gray-400 min-h-[60px] text-sm"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Contoh: Pagar warna hitam..."
                    ></textarea>
                  </div>
                  <Button type="submit" variant="accent" className="w-full flex justify-center items-center gap-2 mt-4 shadow-lg shadow-brand-accent/20">
                    <Send size={18} /> Kirim Booking
                  </Button>
                </form>
              </Card>
            </div>
          </div>

        </div>
      </div>

      {/* Success Modal */}
      {showModal && orderSummary && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div 
            className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 relative animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              onClick={() => setShowModal(false)} 
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={20} />
            </button>

            {/* Success Icon */}
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Booking Berhasil! 🎉</h2>
              <p className="text-gray-500 text-sm mt-1">Pesanan Anda telah diterima</p>
            </div>

            {/* Order Details */}
            <div className="bg-gray-50 rounded-2xl p-5 space-y-3 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">ID Pemesanan</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-brand-primary text-lg">{orderSummary.id}</span>
                  <button 
                    onClick={() => handleCopyId(orderSummary.id)}
                    className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors text-gray-400 hover:text-gray-600"
                    title="Salin ID"
                  >
                    <Copy size={14} />
                  </button>
                </div>
              </div>
              {copied && (
                <p className="text-xs text-green-600 text-right">✓ ID berhasil disalin!</p>
              )}
              <div className="border-t border-gray-200 pt-3 flex justify-between">
                <span className="text-sm text-gray-500">Nama</span>
                <span className="text-sm font-medium text-gray-800">{orderSummary.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">No. WA</span>
                <span className="text-sm font-medium text-gray-800">{orderSummary.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Tanggal</span>
                <span className="text-sm font-medium text-gray-800">
                  {orderSummary.date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-3">
                <p className="text-sm text-gray-500 mb-2">Detail Pesanan:</p>
                {orderSummary.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm text-gray-700">
                    <span>{item.qty}x {item.name}</span>
                    <span>Rp {(item.price * item.qty).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between items-center">
                <span className="font-bold text-gray-900">Total Estimasi</span>
                <span className="font-bold text-brand-primary text-lg">Rp {orderSummary.total.toLocaleString()}</span>
              </div>
            </div>

            {/* WA Status Notice */}
            <div className={`rounded-xl p-4 text-center mb-4 border ${
              waStatus === 'sent' 
                ? 'bg-green-50 border-green-200' 
                : waStatus === 'failed' 
                  ? 'bg-yellow-50 border-yellow-200'
                  : 'bg-blue-50 border-blue-200'
            }`}>
              <p className={`text-sm ${
                waStatus === 'sent' ? 'text-green-700' : waStatus === 'failed' ? 'text-yellow-700' : 'text-blue-700'
              }`}>
                {waStatus === 'sent' 
                  ? '✅ Notifikasi WhatsApp telah terkirim otomatis!'
                  : waStatus === 'failed'
                    ? '⚠️ Notifikasi WA gagal terkirim. Admin akan menghubungi Anda.'
                    : '⏳ Mengirim notifikasi WhatsApp...'}
              </p>
            </div>

            <Button 
              variant="primary" 
              className="w-full flex justify-center items-center gap-2"
              onClick={() => setShowModal(false)}
            >
              <CheckCircle size={16} /> Tutup
            </Button>

            <p className="text-xs text-gray-400 text-center mt-4">
              Simpan ID Pemesanan untuk melacak status cucian Anda.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Booking;
