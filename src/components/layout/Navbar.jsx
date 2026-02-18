import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, WashingMachine } from 'lucide-react';
import Button from '../ui/Button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-brand-primary p-2 rounded-xl text-white">
              <WashingMachine size={24} />
            </div>
            <span className="text-xl font-bold text-gray-800 tracking-tight">LOGOS Laundry</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-600 hover:text-brand-primary font-medium transition-colors">Beranda</Link>
            <Link to="/services" className="text-gray-600 hover:text-brand-primary font-medium transition-colors">Layanan</Link>
            <Link to="/tracking" className="text-gray-600 hover:text-brand-primary font-medium transition-colors">Cek Status</Link>
            <Link to="/booking">
              <Button variant="primary">Pesan Sekarang</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-600" onClick={toggleMenu}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="flex flex-col p-4 gap-4">
            <Link to="/" className="text-gray-600 font-medium py-2" onClick={toggleMenu}>Beranda</Link>
            <Link to="/services" className="text-gray-600 font-medium py-2" onClick={toggleMenu}>Layanan</Link>
            <Link to="/tracking" className="text-gray-600 font-medium py-2" onClick={toggleMenu}>Cek Status</Link>
            <Link to="/booking" onClick={toggleMenu}>
              <Button variant="primary" className="w-full justify-center">Pesan Sekarang</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
