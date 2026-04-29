import { useState } from 'react';
import { Calendar, Car, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import UserNavbar from '../../components/layout/UserNavbar';
import Footer from '../../components/layout/Footer';
import { bookings } from '../../data/mockData';

const statusConfig = {
  active:    { icon: Clock,        color: 'badge-booked',       label: 'Aktif' },
  completed: { icon: CheckCircle,  color: 'badge-available',    label: 'Selesai' },
  pending:   { icon: AlertCircle,  color: 'bg-blue-100 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full', label: 'Menunggu' },
  cancelled: { icon: XCircle,      color: 'bg-red-100 text-red-700 text-xs font-semibold px-2.5 py-1 rounded-full', label: 'Dibatalkan' },
};

const tabs = ['Semua', 'Aktif', 'Selesai', 'Menunggu', 'Dibatalkan'];
const tabMap = { 'Semua': null, 'Aktif': 'active', 'Selesai': 'completed', 'Menunggu': 'pending', 'Dibatalkan': 'cancelled' };

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState('Semua');
  const userBookings = bookings.filter(b => b.userId === 1); // current user
  const filtered = activeTab === 'Semua' ? userBookings : userBookings.filter(b => b.status === tabMap[activeTab]);

  return (
    <div className="min-h-screen flex flex-col">
      <UserNavbar />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary-900 mb-1">Riwayat Booking</h1>
          <p className="text-gray-500">Semua histori penyewaan kendaraan Anda</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 mb-6">
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all border
                ${activeTab === tab ? 'bg-primary-500 text-white border-primary-500 shadow-sm' : 'border-primary-200 text-primary-700 hover:bg-primary-50'}`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Booking Cards */}
        {filtered.length > 0 ? (
          <div className="space-y-4">
            {filtered.map(booking => {
              const cfg = statusConfig[booking.status];
              const StatusIcon = cfg.icon;
              return (
                <div key={booking.id} className="bg-white rounded-2xl border border-primary-100 shadow-card p-5 hover:border-primary-300 transition-all duration-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Car size={20} className="text-primary-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs text-primary-500 bg-primary-50 px-2 py-0.5 rounded">{booking.id}</span>
                          <span className={cfg.color}>{cfg.label}</span>
                        </div>
                        <h3 className="font-bold text-primary-900">{booking.car}</h3>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-sm text-gray-500">
                          <span className="flex items-center gap-1.5">
                            <Calendar size={13} /> {booking.startDate} — {booking.endDate}
                          </span>
                          <span>{booking.days} hari · {booking.pickup}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary-700">Rp {booking.total.toLocaleString('id-ID')}</p>
                      <p className="text-xs text-gray-400">Total pembayaran</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Calendar size={28} className="text-primary-400" />
            </div>
            <h3 className="font-semibold text-primary-900 mb-1">Belum ada booking</h3>
            <p className="text-sm text-gray-400 mb-6">Yuk mulai perjalanan pertama Anda!</p>
            <a href="/cars" className="btn-primary inline-flex">Cari Mobil Sekarang</a>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
