import { useState } from 'react';
import AdminSidebar from '../../components/layout/AdminSidebar';
import AdminHeader from '../../components/layout/AdminHeader';
import { Search, Eye, X } from 'lucide-react';
import { bookings as initialBookings } from '../../data/mockData';

const statusStyle = {
  active:    'badge-booked',
  completed: 'badge-available',
  pending:   'bg-blue-100 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full',
  cancelled: 'bg-red-100 text-red-700 text-xs font-semibold px-2.5 py-1 rounded-full',
};
const statusLabel = { active: 'Aktif', completed: 'Selesai', pending: 'Menunggu', cancelled: 'Dibatalkan' };
const allStatuses = ['Semua', 'Aktif', 'Selesai', 'Menunggu', 'Dibatalkan'];
const tabMap = { 'Semua': null, 'Aktif': 'active', 'Selesai': 'completed', 'Menunggu': 'pending', 'Dibatalkan': 'cancelled' };

export default function AdminBookings() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [bookings, setBookings] = useState(initialBookings);
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('Semua');
  const [selected, setSelected] = useState(null);

  const filtered = bookings.filter(b => {
    const matchSearch = b.user.toLowerCase().includes(search.toLowerCase()) ||
      b.car.toLowerCase().includes(search.toLowerCase()) ||
      b.id.toLowerCase().includes(search.toLowerCase());
    const matchTab = !tabMap[tab] || b.status === tabMap[tab];
    return matchSearch && matchTab;
  });

  const updateStatus = (id, status) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
    if (selected?.id === id) setSelected(prev => ({ ...prev, status }));
  };

  return (
    <div className="flex h-screen bg-primary-50 overflow-hidden">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-64">
        <AdminHeader title="Kelola Booking" onMenuToggle={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="flex items-center gap-2 bg-white rounded-xl border border-primary-100 px-4 py-2.5 flex-1 shadow-sm">
              <Search size={15} className="text-primary-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari ID, pelanggan, atau mobil..." className="bg-transparent flex-1 outline-none text-sm placeholder-gray-400" />
            </div>
          </div>
          {/* Tabs */}
          <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
            {allStatuses.map(t => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all border
                  ${tab === t ? 'bg-primary-500 text-white border-primary-500' : 'border-primary-200 text-primary-700 hover:bg-primary-50 bg-white'}`}>
                {t}
                <span className="ml-1.5 text-xs opacity-70">
                  ({t === 'Semua' ? bookings.length : bookings.filter(b => b.status === tabMap[t]).length})
                </span>
              </button>
            ))}
          </div>
          {/* Table */}
          <div className="bg-white rounded-2xl border border-primary-100 shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-primary-50 border-b border-primary-100">
                  <tr>{['ID Booking','Pelanggan','Kendaraan','Tanggal','Durasi','Total','Status','Aksi'].map(h=>(
                    <th key={h} className="text-left text-xs font-semibold text-gray-400 px-5 py-4">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-primary-50">
                  {filtered.map(b => (
                    <tr key={b.id} className="hover:bg-primary-50/40 transition-colors">
                      <td className="px-5 py-4 font-mono text-xs text-primary-500 font-semibold">{b.id}</td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-primary-900">{b.user}</p>
                        <p className="text-xs text-gray-400">{b.email}</p>
                      </td>
                      <td className="px-5 py-4 text-primary-800">{b.car}</td>
                      <td className="px-5 py-4 text-gray-500 text-xs">{b.startDate}<br/>{b.endDate}</td>
                      <td className="px-5 py-4 text-gray-600">{b.days} hari</td>
                      <td className="px-5 py-4 font-semibold text-primary-700">Rp {b.total.toLocaleString('id-ID')}</td>
                      <td className="px-5 py-4"><span className={statusStyle[b.status]}>{statusLabel[b.status]}</span></td>
                      <td className="px-5 py-4">
                        <button onClick={() => setSelected(b)} className="p-1.5 rounded-lg hover:bg-primary-100 text-primary-600 transition-all"><Eye size={14}/></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div className="text-center py-12 text-gray-400">
                  <p className="font-medium">Tidak ada booking ditemukan</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Detail Drawer */}
      {selected && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-end">
          <div className="bg-white h-full w-full max-w-md shadow-soft overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-primary-100">
              <h2 className="text-lg font-bold text-primary-900">Detail Booking</h2>
              <button onClick={() => setSelected(null)} className="p-2 rounded-lg hover:bg-primary-50 text-gray-400"><X size={18}/></button>
            </div>
            <div className="p-6 space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-primary-500 bg-primary-50 px-3 py-1 rounded-lg">{selected.id}</span>
                <span className={statusStyle[selected.status]}>{statusLabel[selected.status]}</span>
              </div>
              {[
                ['Pelanggan', selected.user],
                ['Email', selected.email],
                ['Kendaraan', selected.car],
                ['Lokasi Pickup', selected.pickup],
                ['Tanggal Mulai', selected.startDate],
                ['Tanggal Selesai', selected.endDate],
                ['Durasi', `${selected.days} hari`],
                ['Total Pembayaran', `Rp ${selected.total.toLocaleString('id-ID')}`],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between items-center border-b border-primary-50 pb-3">
                  <span className="text-sm text-gray-400">{label}</span>
                  <span className="text-sm font-semibold text-primary-900">{val}</span>
                </div>
              ))}
              <div>
                <p className="text-xs font-semibold text-gray-400 mb-2">UBAH STATUS</p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(statusLabel).map(([key, label]) => (
                    <button key={key} onClick={() => updateStatus(selected.id, key)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all
                        ${selected.status === key ? 'bg-primary-500 text-white border-primary-500' : 'border-primary-200 text-primary-700 hover:bg-primary-50'}`}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
