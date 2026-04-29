import { Link } from 'react-router-dom';
import { Car, ArrowRight, Shield, Clock, MapPin, Star, CheckCircle } from 'lucide-react';
import UserNavbar from '../../components/layout/UserNavbar';
import Footer from '../../components/layout/Footer';
import CarCard from '../../components/shared/CarCard';
import { cars } from '../../data/mockData';

const features = [
  { icon: Shield, title: 'Terjamin & Aman', desc: 'Armada terawat dengan asuransi penuh untuk ketenangan perjalanan Anda.' },
  { icon: Clock, title: 'Fleksibel 24 Jam', desc: 'Tersedia kapan saja, antar-jemput di lokasi pilihan Anda.' },
  { icon: MapPin, title: 'Antar ke Mana Saja', desc: 'Layanan antar jemput ke bandara, hotel, dan seluruh kota.' },
];

const steps = [
  { num: '01', title: 'Pilih Mobil', desc: 'Pilih kendaraan sesuai kebutuhan dan anggaran Anda.' },
  { num: '02', title: 'Isi Form Booking', desc: 'Tentukan tanggal, lokasi pengambilan, dan detail perjalanan.' },
  { num: '03', title: 'Konfirmasi & Bayar', desc: 'Selesaikan pembayaran dan terima konfirmasi booking.' },
  { num: '04', title: 'Nikmati Perjalanan', desc: 'Kendaraan siap diantar ke lokasi yang Anda tentukan.' },
];

export default function HomePage() {
  const featured = cars.filter(c => c.status === 'available').slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      <UserNavbar />

      {/* Hero */}
      <section className="gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-72 h-72 bg-primary-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-56 h-56 bg-primary-300 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <Star size={13} className="fill-primary-500 text-primary-500" />
              Dipercaya lebih dari 1.000+ pelanggan
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-primary-900 leading-tight mb-6">
              Rental Mobil <br />
              <span className="text-gradient">Mudah & Terpercaya</span>
            </h1>
            <p className="text-lg text-primary-700 mb-10 leading-relaxed max-w-lg">
              Temukan kendaraan impian Anda dari armada lengkap kami. Harga transparan, proses cepat, perjalanan menyenangkan.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/cars" className="btn-primary text-base px-7 py-3">
                Lihat Armada <ArrowRight size={18} />
              </Link>
              <Link to="/bookings" className="btn-secondary text-base px-7 py-3">
                Riwayat Saya
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 mt-12">
              {[['500+', 'Armada Aktif'], ['10K+', 'Perjalanan'], ['4.8', 'Rating']].map(([val, lbl]) => (
                <div key={lbl}>
                  <p className="text-2xl font-bold text-primary-700">{val}</p>
                  <p className="text-xs text-primary-500 font-medium">{lbl}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary-900 mb-3">Mengapa Memilih GreenDrive?</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Kami berkomitmen memberikan pengalaman rental terbaik dengan layanan profesional</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card text-center hover:border-primary-300 hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icon size={24} className="text-primary-600" />
              </div>
              <h3 className="font-bold text-primary-900 mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Cars */}
      <section className="bg-white border-y border-primary-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-primary-900 mb-1">Armada Pilihan</h2>
              <p className="text-gray-500">Kendaraan tersedia dan siap berangkat</p>
            </div>
            <Link to="/cars" className="btn-secondary text-sm">
              Lihat Semua <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map(car => <CarCard key={car.id} car={car} />)}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary-900 mb-3">Cara Booking Mudah</h2>
          <p className="text-gray-500">Hanya 4 langkah untuk memulai perjalanan Anda</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ num, title, desc }, i) => (
            <div key={num} className="relative text-center">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-primary-200 border-dashed border-t border-primary-300" />
              )}
              <div className="w-12 h-12 bg-primary-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 font-bold text-lg shadow-sm">
                {num}
              </div>
              <h3 className="font-bold text-primary-900 mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary-600 py-16 mx-4 sm:mx-6 lg:mx-8 rounded-3xl mb-20 max-w-7xl lg:mx-auto">
        <div className="text-center px-6">
          <h2 className="text-3xl font-bold text-white mb-3">Siap Memulai Perjalanan?</h2>
          <p className="text-primary-200 mb-8 max-w-md mx-auto">Daftar sekarang dan dapatkan promo 20% untuk booking pertama Anda!</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/cars" className="bg-white text-primary-700 font-semibold px-8 py-3 rounded-xl hover:bg-primary-50 transition-all">
              Cari Mobil
            </Link>
            <Link to="/register" className="border border-white text-white font-semibold px-8 py-3 rounded-xl hover:bg-primary-500 transition-all">
              Daftar Gratis
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
