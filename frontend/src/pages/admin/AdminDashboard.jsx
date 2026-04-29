import { useState } from 'react';
import AdminSidebar from '../../components/layout/AdminSidebar';
import AdminHeader from '../../components/layout/AdminHeader';
import StatCard from '../../components/shared/StatCard';
import { Car, Users, CalendarCheck, TrendingUp, Clock, CheckCircle, AlertCircle, BarChart2 } from 'lucide-react';
import { stats, bookings, revenueData } from '../../data/mockData';

const recent = bookings.slice(0, 5);

const statusStyle = {
  active:    'badge-booked',
  completed: 'badge-available',
  pending:   'bg-blue-100 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full',
  cancelled: 'bg-red-100 text-red-700 text-xs font-semibold px-2.5 py-1 rounded-full',
};
const statusLabel = { active: 'Aktif', completed: 'Selesai', pending: 'Menunggu', cancelled: 'Dibatalkan' };

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const maxRevenue = Math.max(...revenueData.map(d => d.revenue));

  return (
    <div className="flex h-screen bg-primary-50 overflow-hidden">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col overflow-hidden lg:ml-64">
        <AdminHeader title="Dashboard" onMenuToggle={() => setSidebarOpen(true)} />

        <main className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total Armada" value={stats.totalCars} icon={Car} color="primary" />
            <StatCard label="Tersedia" value={stats.availableCars} icon={CheckCircle} color="primary" trend="up" trendValue={5} />
            <StatCard label="Booking Aktif" value={stats.activeBookings} icon={CalendarCheck} color="amber" trend="up" trendValue={stats.bookingGrowth} />
            <StatCard label="Total Pengguna" value={stats.totalUsers} icon={Users} color="blue" trend="up" trendValue={3.2} />
          </div>

          {/* Revenue + Chart Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Revenue Card */}
            <div className="card lg:col-span-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-gray-500">PENDAPATAN BULAN INI</p>
                  <TrendingUp size={16} className="text-primary-500" />
                </div>
                <p className="text-3xl font-extrabold text-primary-900 mb-1">
                  Rp {(stats.monthlyRevenue / 1000000).toFixed(1)}jt
                </p>
                <div className="flex items-center gap-1 text-xs text-primary-600 font-semibold">
                  <TrendingUp size={12} /> +{stats.revenueGrowth}% dari bulan lalu
                </div>
              </div>
              <div className="mt-6 space-y-1">
                {[
                  { label: 'Booking selesai', val: '5 transaksi' },
                  { label: 'Rata-rata / booking', val: 'Rp 968rb' },
                  { label: 'Booking pending', val: '1 transaksi' },
                ].map(({ label, val }) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-gray-500">{label}</span>
                    <span className="font-medium text-primary-800">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Revenue Bar Chart */}
            <div className="card lg:col-span-2">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-bold text-primary-900">Grafik Pendapatan</h3>
                  <p className="text-xs text-gray-400">6 bulan terakhir</p>
                </div>
                <BarChart2 size={18} className="text-primary-400" />
              </div>
              <div className="flex items-end gap-2 h-40">
                {revenueData.map(({ month, revenue }) => {
                  const height = (revenue / maxRevenue) * 100;
                  return (
                    <div key={month} className="flex-1 flex flex-col items-center gap-1">
                      <div className="w-full relative group">
                        <div
                          className="w-full bg-primary-200 rounded-t-lg hover:bg-primary-400 transition-all duration-300 cursor-pointer"
                          style={{ height: `${height * 1.4}px` }}
                        />
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                          Rp {(revenue/1000000).toFixed(1)}jt
                        </div>
                      </div>
                      <span className="text-xs text-gray-400">{month}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Recent Bookings */}
          <div className="card">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-bold text-primary-900">Booking Terbaru</h3>
                <p className="text-xs text-gray-400">5 transaksi terakhir</p>
              </div>
              <a href="/admin/bookings" className="text-xs text-primary-600 font-semibold hover:underline">Lihat Semua →</a>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-primary-100">
                    {['ID', 'Pelanggan', 'Mobil', 'Tanggal', 'Total', 'Status'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-400 pb-3 pr-4">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary-50">
                  {recent.map(b => (
                    <tr key={b.id} className="hover:bg-primary-50/50 transition-colors">
                      <td className="py-3 pr-4 font-mono text-xs text-primary-500">{b.id}</td>
                      <td className="py-3 pr-4">
                        <p className="font-medium text-primary-900">{b.user}</p>
                        <p className="text-xs text-gray-400">{b.email}</p>
                      </td>
                      <td className="py-3 pr-4 text-primary-800">{b.car}</td>
                      <td className="py-3 pr-4 text-gray-500">{b.startDate}</td>
                      <td className="py-3 pr-4 font-semibold text-primary-700">Rp {b.total.toLocaleString('id-ID')}</td>
                      <td className="py-3">
                        <span className={statusStyle[b.status]}>{statusLabel[b.status]}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
