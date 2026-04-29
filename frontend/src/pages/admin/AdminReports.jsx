import { useState } from 'react';
import AdminSidebar from '../../components/layout/AdminSidebar';
import AdminHeader from '../../components/layout/AdminHeader';
import { TrendingUp, Car, Users, CalendarCheck, BarChart2 } from 'lucide-react';
import { revenueData, bookings, cars } from '../../data/mockData';

const maxRev = Math.max(...revenueData.map(d => d.revenue));

const carTypeCount = cars.reduce((acc, c) => { acc[c.type] = (acc[c.type] || 0) + 1; return acc; }, {});
const carTypes = Object.entries(carTypeCount);
const maxType = Math.max(...Object.values(carTypeCount));

export default function AdminReports() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const totalRevenue = revenueData.reduce((s, d) => s + d.revenue, 0);
  const completedBookings = bookings.filter(b => b.status === 'completed').length;
  const avgPerBooking = Math.round(totalRevenue / revenueData.length);

  return (
    <div className="flex h-screen bg-primary-50 overflow-hidden">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-64">
        <AdminHeader title="Laporan & Statistik" onMenuToggle={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Pendapatan', value: `Rp ${(totalRevenue/1000000).toFixed(1)}jt`, icon: TrendingUp, sub: '6 bulan terakhir' },
              { label: 'Booking Selesai', value: completedBookings, icon: CalendarCheck, sub: 'dari total 7 booking' },
              { label: 'Rata-rata/Bulan', value: `Rp ${(avgPerBooking/1000).toFixed(0)}rb`, icon: BarChart2, sub: 'per bulan' },
              { label: 'Armada Aktif', value: cars.filter(c=>c.status==='available').length, icon: Car, sub: `dari ${cars.length} total` },
            ].map(({ label, value, icon: Icon, sub }) => (
              <div key={label} className="bg-white rounded-2xl border border-primary-100 shadow-card p-5">
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center mb-3">
                  <Icon size={18} className="text-primary-600" />
                </div>
                <p className="text-2xl font-extrabold text-primary-900 leading-none mb-1">{value}</p>
                <p className="text-sm font-medium text-primary-700">{label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Bar Chart */}
            <div className="bg-white rounded-2xl border border-primary-100 shadow-card p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold text-primary-900">Pendapatan Bulanan</h3>
                  <p className="text-xs text-gray-400">6 bulan terakhir</p>
                </div>
                <TrendingUp size={18} className="text-primary-400" />
              </div>
              <div className="space-y-3">
                {revenueData.map(({ month, revenue }) => (
                  <div key={month} className="flex items-center gap-3">
                    <span className="text-xs font-medium text-gray-500 w-8">{month}</span>
                    <div className="flex-1 bg-primary-50 rounded-full h-6 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full flex items-center justify-end pr-2 transition-all duration-700"
                        style={{ width: `${(revenue / maxRev) * 100}%` }}
                      >
                        <span className="text-xs font-bold text-white">{(revenue/1000000).toFixed(1)}jt</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Car Type Distribution */}
            <div className="bg-white rounded-2xl border border-primary-100 shadow-card p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold text-primary-900">Distribusi Armada</h3>
                  <p className="text-xs text-gray-400">berdasarkan tipe kendaraan</p>
                </div>
                <Car size={18} className="text-primary-400" />
              </div>
              <div className="space-y-3">
                {carTypes.map(([type, count]) => (
                  <div key={type} className="flex items-center gap-3">
                    <span className="text-xs font-medium text-gray-500 w-20 truncate">{type}</span>
                    <div className="flex-1 bg-primary-50 rounded-full h-6 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary-300 to-primary-500 rounded-full flex items-center justify-end pr-2"
                        style={{ width: `${(count / maxType) * 100}%` }}
                      >
                        <span className="text-xs font-bold text-white">{count}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Status Summary */}
          <div className="bg-white rounded-2xl border border-primary-100 shadow-card p-6">
            <h3 className="font-bold text-primary-900 mb-5">Ringkasan Status Booking</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Aktif', status: 'active', color: 'bg-amber-400' },
                { label: 'Selesai', status: 'completed', color: 'bg-primary-500' },
                { label: 'Menunggu', status: 'pending', color: 'bg-blue-400' },
                { label: 'Dibatalkan', status: 'cancelled', color: 'bg-red-400' },
              ].map(({ label, status, color }) => {
                const count = bookings.filter(b => b.status === status).length;
                const pct = Math.round((count / bookings.length) * 100);
                return (
                  <div key={status} className="text-center p-4 bg-primary-50 rounded-xl">
                    <div className={`w-3 h-3 ${color} rounded-full mx-auto mb-2`} />
                    <p className="text-2xl font-extrabold text-primary-900">{count}</p>
                    <p className="text-xs text-gray-500 font-medium">{label}</p>
                    <p className="text-xs text-primary-400 mt-1">{pct}%</p>
                  </div>
                );
              })}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
