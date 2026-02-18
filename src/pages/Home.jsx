import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ShieldCheck, Truck, MapPin, Phone } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Home = () => {
  const services = [
    {
      title: 'Cuci Kiloan',
      price: 'Mulai Rp 7.000 / kg',
      description: 'Layanan cuci komplit (cuci, kering, setrika) dengan pilihan waktu: Reguler (2 hari), Express (1 hari), atau Kilat (6 jam).',
      icon: '🧺'
    },
    {
      title: 'Cuci Satuan',
      price: 'Mulai Rp 15.000 / pcs',
      description: 'Perawatan khusus untuk pakaian premium seperti Jas, Gaun, Bedcover, dan Karpet agar tetap awet dan bersih.',
      icon: '👔'
    },
    {
      title: 'Cuci Sepatu & Tas',
      price: 'Mulai Rp 25.000 / pcs',
      description: 'Membersihkan noda membandel pada sepatu dan tas kesayangan Anda dengan teknik khusus.',
      icon: 'shoe' 
    }
  ];

  const features = [
    {
      icon: <Clock className="w-8 h-8 text-brand-primary" />,
      title: 'Proses Cepat',
      desc: 'Pilihan layanan kilat 6 jam selesai untuk kebutuhan mendesak Anda.'
    },
    {
      icon: <Truck className="w-8 h-8 text-brand-primary" />,
      title: 'Antar Jemput',
      desc: 'Tidak perlu repot keluar rumah, kurir kami siap menjemput cucian kotor Anda.'
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-brand-primary" />,
      title: 'Higienis & Wangi',
      desc: 'Menggunakan deterjen berkualitas dan teknologi modern, pakaian bersih maksimal.'
    }
  ];

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative bg-brand-secondary/30 pt-16 pb-24 overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-brand-accent/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2 space-y-6">
              <span className="inline-block px-4 py-1.5 bg-brand-primary/10 text-brand-primary font-semibold rounded-full text-sm">
                ✨ Laundry Premium Bandung
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Bersih Kilat, <br/>
                <span className="text-brand-primary">Wangi Memikat.</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                Solusi cuci pakaian tanpa ribet. Kami jemput, cuci, dan antar kembali dalam kondisi rapi dan wangi. Fokus pada kegiatan Anda, biarkan kami yang mencuci.
              </p>
              <div className="flex gap-4 pt-4">
                <Link to="/booking">
                  <Button className="flex items-center gap-2">
                    Pesan Sekarang <ArrowRight size={18} />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button variant="outline">Lihat Layanan</Button>
                </Link>
              </div>
            </div>
            
            {/* Hero Image Illustration */}
            <div className="md:w-1/2 relative">
              <div className="relative z-10 bg-white p-4 rounded-3xl shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1545173168-9f1947eebb8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Laundry Service" 
                  className="rounded-2xl w-full h-[400px] object-cover"
                />
                
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce-slow">
                  <div className="bg-green-100 p-2 rounded-full text-green-600">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Jaminan</p>
                    <p className="font-bold text-gray-800">100% Bersih</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Kenapa Memilih Logos Laundry?</h2>
            <p className="text-gray-600">Kami memberikan pelayanan terbaik untuk menjaga kualitas pakaian Anda tetap prima.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center p-8 hover:-translate-y-2 transition-transform duration-300">
                <div className="bg-brand-secondary/50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-brand-primary">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
           <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <span className="text-brand-primary font-semibold mb-2 block">Layanan Kami</span>
              <h2 className="text-3xl font-bold text-gray-900">Solusi Lengkap Kebutuhan Cucian</h2>
            </div>
            <Link to="/services">
              <Button variant="ghost" className="hidden md:flex items-center gap-2">
                Lihat Semua <ArrowRight size={18} />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="flex flex-col h-full border-0 shadow-lg">
                <div className="text-4xl mb-6 bg-brand-secondary/30 w-16 h-16 rounded-full flex items-center justify-center">
                  {service.icon === 'shoe' ? '👟' : service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-brand-primary font-semibold mb-4 text-lg">{service.price}</p>
                <p className="text-gray-600 mb-8 flex-grow">{service.description}</p>
                <Link to={`/booking?category=${encodeURIComponent(
                  service.title === 'Cuci Kiloan' ? 'Kiloan' : 
                  service.title === 'Cuci Satuan' ? 'Satuan' : 
                  service.title === 'Cuci Sepatu & Tas' ? 'Sepatu & Tas' : 'Kiloan'
                )}`} className="mt-auto">
                  <Button variant="outline" className="w-full">Pilih Layanan ini</Button>
                </Link>
              </Card>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link to="/services">
              <Button variant="ghost" className="flex items-center gap-2 mx-auto">
                Lihat Semua <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Location & Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="bg-brand-primary rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-accent/20 rounded-full blur-3xl -ml-16 -mb-16"></div>
            
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-4 py-1.5 bg-white/20 text-white font-semibold rounded-full text-sm mb-6 backdrop-blur-sm">
                  📍 Lokasi & Kontak
                </span>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                  Kunjungi Outlet Kami
                </h2>
                <p className="text-teal-100 text-lg mb-8 leading-relaxed">
                  Kami siap melayani kebutuhan laundry Anda dengan sepenuh hati. Silakan datang langsung atau hubungi kami untuk layanan antar-jemput.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Alamat</h4>
                      <p className="text-teal-100">Jl. Dr. Setiabudi No. 193, Gegerkalong,<br/>Kec. Sukasari, Kota Bandung, Jawa Barat 40153</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Jam Operasional</h4>
                      <p className="text-teal-100">Senin - Minggu: 07.00 - 21.00 WIB</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Kontak</h4>
                      <p className="text-teal-100">0895-3071-8413 (WhatsApp)</p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 flex gap-4">
                   <a 
                    href="https://wa.me/6289530718413" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex"
                  >
                    <Button variant="white" className="flex items-center gap-2">
                       Chat WhatsApp
                    </Button>
                  </a>
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex"
                  >
                    <Button variant="outline-white" className="flex items-center gap-2 bg-transparent">
                       Lihat di Maps
                    </Button>
                  </a>
                </div>
              </div>

              {/* Map/Image Placeholder */}
              <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden shadow-lg border-4 border-white/20">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.244301740263!2d107.59218207573981!3d-6.861279267126131!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e6b943c2c5ff%3A0x391300976288094!2sUniversitas%20Pendidikan%20Indonesia!5e0!3m2!1sid!2sid!4v1708320000000!5m2!1sid!2sid" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, minHeight: '400px' }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi Logos Laundry"
                  className="absolute inset-0 w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
