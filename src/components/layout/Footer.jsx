import React from 'react';
import { Facebook, Instagram, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">LOGOS Laundry</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Solusi cuci cepat, bersih, dan higienis untuk pakaian kesayangan Anda. 
              Kami merawat pakaian Anda seperti milik sendiri.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/10 p-2 rounded-lg hover:bg-brand-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-lg hover:bg-brand-primary transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Tautan Cepat</h4>
            <ul className="space-y-3">
              <li><a href="/" className="hover:text-brand-primary transition-colors">Beranda</a></li>
              <li><a href="/services" className="hover:text-brand-primary transition-colors">Daftar Layanan</a></li>
              <li><a href="/tracking" className="hover:text-brand-primary transition-colors">Cek Status Laundry</a></li>
              <li><a href="/booking" className="hover:text-brand-primary transition-colors">Pesan Antar-Jemput</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Hubungi Kami</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-brand-primary mt-1" size={20} />
                <span>Jl. Merpati Indah No. 12B,<br/>Kota Bandung, Jawa Barat</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-brand-primary" size={20} />
                <span>+62 812-3456-7890</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Logos Laundry. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
