import React from 'react';
import { Link } from 'react-router-dom';
import { Shirt, Scissors, Archive, ShoppingBag, Box, Ticket, Folder } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useOrder } from '../context/OrderContext';

const IconMap = {
  ShoppingBag: <ShoppingBag className="w-6 h-6" />,
  Shirt: <Shirt className="w-6 h-6" />,
  Archive: <Archive className="w-6 h-6" />,
  Scissors: <Scissors className="w-6 h-6" />,
  Box: <Box className="w-6 h-6" />,
  Ticket: <Ticket className="w-6 h-6" />,
  Folder: <Folder className="w-6 h-6" />
};

const Services = () => {
  const { categories: apiCategories, services } = useOrder();

  // Map API data to UI structure
  const categories = apiCategories.map(cat => {
    return {
      title: cat.name,
      icon: IconMap[cat.icon] || <Folder className="w-6 h-6" />, 
      description: cat.description,
      items: services.filter(s => s.category === cat.name).map(s => ({
        name: s.name,
        price: `Rp ${s.price.toLocaleString()} / ${s.unit}`
      }))
    };
  });

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-20 px-4">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Daftar Layanan & Harga</h1>
          <p className="text-gray-600 text-lg">Transparan, terjangkau, dan tanpa biaya tersembunyi. Pilih layanan yang sesuai dengan kebutuhan Anda.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category, index) => (
            <Card key={index} className="hover:border-brand-primary/30 transition-colors">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-brand-secondary text-brand-primary rounded-xl flex items-center justify-center">
                  {category.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{category.title}</h2>
                  <p className="text-sm text-gray-500">{category.description}</p>
                </div>
              </div>

              <div className="space-y-4">
                {category.items.length > 0 ? (
                  category.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center border-b border-gray-50 last:border-0 pb-3 last:pb-0">
                      <span className="font-medium text-gray-700">{item.name}</span>
                      <span className="font-bold text-brand-primary">{item.price}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-400 text-sm italic">Belum ada layanan di kategori ini.</p>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <Link to={`/booking?category=${encodeURIComponent(category.title)}`}>
                  <Button variant="outline" className="w-full">Pesan {category.title}</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>

        {/* Promo Section */}
        <div className="mt-20 bg-brand-dark rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Butuh Layanan Khusus?</h2>
            <p className="text-gray-400 mb-8">
              Kami juga melayani cuci gorden, stroller bayi, helm, dan perlengkapan bayi lainnya.
              Hubungi kami untuk konsultasi harga.
            </p>
            <a 
              href="https://wa.me/6281234567890?text=Halo%20Logos%20Laundry,%20saya%20mau%20tanya%20harga%20cuci%20khusus..." 
              target="_blank" 
              rel="noreferrer"
            >
              <Button variant="primary">Hubungi WhatsApp Admin</Button>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Services;
