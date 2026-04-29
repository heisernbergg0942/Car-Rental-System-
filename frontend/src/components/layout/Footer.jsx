import { Car, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-primary-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-primary-400 rounded-xl flex items-center justify-center">
                <Car size={18} className="text-white" />
              </div>
              <span className="font-bold text-white text-lg">GreenDrive</span>
            </div>
            <p className="text-sm text-primary-300 leading-relaxed">
              Solusi rental mobil terpercaya dengan armada lengkap dan pelayanan terbaik untuk perjalanan Anda.
            </p>
              {/* Removed social icons for compatibility */}
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Navigasi</h4>
            <ul className="space-y-2.5 text-sm text-primary-300">
              {[['/', 'Beranda'], ['/cars', 'Armada Mobil'], ['/bookings', 'Riwayat Booking'], ['/login', 'Masuk']].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-primary-400 transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Car Types */}
          <div>
            <h4 className="font-semibold text-white mb-4">Tipe Kendaraan</h4>
            <ul className="space-y-2.5 text-sm text-primary-300">
              {['MPV', 'SUV', 'Hatchback', 'City Car', 'Sedan'].map(type => (
                <li key={type}><span className="hover:text-primary-400 cursor-pointer transition-colors">{type}</span></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Kontak</h4>
            <ul className="space-y-3 text-sm text-primary-300">
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="mt-0.5 text-primary-400 flex-shrink-0" />
                Jl. Sudirman No. 123, Jakarta Pusat 10220
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={14} className="text-primary-400" />
                +62 21 1234 5678
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={14} className="text-primary-400" />
                info@greendrive.id
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-800 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-primary-400">
          <p>© 2026 GreenDrive. All rights reserved.</p>
          <p>Dibuat dengan ❤️ untuk kemudahan perjalanan Anda</p>
        </div>
      </div>
    </footer>
  );
}
