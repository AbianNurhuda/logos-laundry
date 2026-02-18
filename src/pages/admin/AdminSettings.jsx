
import { useState, useEffect } from 'react';
import { Save, Key, CheckCircle } from 'lucide-react';

const AdminSettings = () => {
  const [fonnteToken, setFonnteToken] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch('/api/settings');
        const data = await response.json();
        if (data) {
          setFonnteToken(data.fonnte_token || '');
          setOwnerPhone(data.owner_phone || '');
        }
      } catch (error) {
        console.error('Failed to fetch settings:', error);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fonnte_token: fonnteToken,
          owner_phone: ownerPhone,
        }),
      });

      if (response.ok) {
        // Also update localStorage for client-side usage if needed by other components temporarily
        localStorage.setItem('fonnte_token', fonnteToken);
        localStorage.setItem('logos_owner_phone', ownerPhone);
        
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        alert('Gagal menyimpan pengaturan.');
      }
    } catch (error) {
      console.error(error);
      alert('Terjadi kesalahan saat menyimpan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-1">Pengaturan WhatsApp (Fonnte)</h3>
        <p className="text-sm text-gray-500 mb-6">
          Masukkan API token dari{' '}
          <a href="https://fonnte.com" target="_blank" rel="noopener noreferrer" className="text-brand-primary underline">
            fonnte.com
          </a>{' '}
          untuk mengaktifkan notifikasi WhatsApp otomatis.
        </p>

        {success && (
          <div className="bg-green-100 text-green-700 border border-green-200 rounded-xl px-4 py-3 mb-6 text-sm flex items-center gap-2">
            <CheckCircle size={16} />
            Pengaturan berhasil disimpan!
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1.5 block">Fonnte API Token</label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="password"
                value={fonnteToken}
                onChange={(e) => setFonnteToken(e.target.value)}
                placeholder="Masukkan API token dari Fonnte"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary text-sm transition-all duration-200"
              />
            </div>
            <p className="text-xs text-gray-400 mt-1.5">Dapatkan token di menu Dashboard → Device di fonnte.com</p>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-1.5 block">Nomor WA Pemilik/Admin</label>
            <input
              type="tel"
              value={ownerPhone}
              onChange={(e) => setOwnerPhone(e.target.value)}
              placeholder="089530718413"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary text-sm transition-all duration-200"
            />
            <p className="text-xs text-gray-400 mt-1.5">Nomor ini akan menerima notifikasi pesanan baru dari customer</p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-brand-primary hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 shadow-lg shadow-brand-primary/30 flex items-center gap-2 disabled:opacity-50"
          >
            <Save size={18} /> {loading ? 'Menyimpan...' : 'Simpan Pengaturan'}
          </button>
        </form>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
        <h4 className="font-bold text-blue-800 mb-2">ℹ️ Cara Mendapatkan Token Fonnte</h4>
        <ol className="text-sm text-blue-700 space-y-1.5 list-decimal list-inside">
          <li>Daftar akun di <a href="https://fonnte.com" target="_blank" rel="noopener noreferrer" className="underline font-medium">fonnte.com</a></li>
          <li>Login dan hubungkan nomor WhatsApp Anda</li>
          <li>Scan QR code yang muncul dengan WhatsApp Anda</li>
          <li>Buka menu <strong>Device</strong> → salin <strong>Token</strong></li>
          <li>Paste token di kolom di atas dan klik Simpan</li>
        </ol>
      </div>
    </div>
  );
};

export default AdminSettings;
