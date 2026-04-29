import { useState } from 'react';
import AdminSidebar from '../../components/layout/AdminSidebar';
import AdminHeader from '../../components/layout/AdminHeader';
import { Search, Eye, Ban, CheckCircle, X } from 'lucide-react';
import { users as initialUsers } from '../../data/mockData';

export default function AdminUsers() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (id) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u));
    if (selected?.id === id) setSelected(prev => ({ ...prev, status: prev.status === 'active' ? 'suspended' : 'active' }));
  };

  return (
    <div className="flex h-screen bg-primary-50 overflow-hidden">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-64">
        <AdminHeader title="Kelola Pengguna" onMenuToggle={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Stats pills */}
          <div className="flex gap-3 mb-5">
            {[['Total Pengguna', users.length], ['Aktif', users.filter(u=>u.status==='active').length], ['Ditangguhkan', users.filter(u=>u.status==='suspended').length]].map(([label, val]) => (
              <div key={label} className="bg-white rounded-xl border border-primary-100 px-4 py-2 shadow-sm text-center">
                <p className="text-lg font-bold text-primary-900">{val}</p>
                <p className="text-xs text-gray-400">{label}</p>
              </div>
            ))}
          </div>
          {/* Search */}
          <div className="flex items-center gap-2 bg-white rounded-xl border border-primary-100 px-4 py-2.5 shadow-sm mb-5">
            <Search size={15} className="text-primary-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nama atau email..." className="bg-transparent flex-1 outline-none text-sm placeholder-gray-400" />
          </div>
          {/* Table */}
          <div className="bg-white rounded-2xl border border-primary-100 shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-primary-50 border-b border-primary-100">
                  <tr>{['Pengguna','Telepon','Bergabung','Total Booking','Status','Aksi'].map(h=>(
                    <th key={h} className="text-left text-xs font-semibold text-gray-400 px-5 py-4">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-primary-50">
                  {filtered.map(u => (
                    <tr key={u.id} className="hover:bg-primary-50/40 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold text-sm flex-shrink-0">
                            {u.avatar}
                          </div>
                          <div>
                            <p className="font-semibold text-primary-900">{u.name}</p>
                            <p className="text-xs text-gray-400">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-gray-600">{u.phone}</td>
                      <td className="px-5 py-4 text-gray-500 text-xs">{u.joined}</td>
                      <td className="px-5 py-4 text-center">
                        <span className="bg-primary-50 text-primary-700 font-semibold text-sm px-3 py-1 rounded-lg">{u.bookings}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={u.status === 'active' ? 'badge-available' : 'bg-red-100 text-red-700 text-xs font-semibold px-2.5 py-1 rounded-full'}>
                          {u.status === 'active' ? 'Aktif' : 'Ditangguhkan'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button onClick={() => setSelected(u)} className="p-1.5 rounded-lg hover:bg-primary-100 text-primary-600 transition-all"><Eye size={14}/></button>
                          <button onClick={() => toggleStatus(u.id)}
                            className={`p-1.5 rounded-lg transition-all ${u.status === 'active' ? 'hover:bg-red-50 text-red-400' : 'hover:bg-primary-100 text-primary-500'}`}>
                            {u.status === 'active' ? <Ban size={14}/> : <CheckCircle size={14}/>}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Detail Drawer */}
      {selected && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-end">
          <div className="bg-white h-full w-full max-w-sm shadow-soft overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-primary-100">
              <h2 className="text-lg font-bold text-primary-900">Detail Pengguna</h2>
              <button onClick={() => setSelected(null)} className="p-2 rounded-lg hover:bg-primary-50 text-gray-400"><X size={18}/></button>
            </div>
            <div className="p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold text-xl mx-auto mb-3">
                  {selected.avatar}
                </div>
                <h3 className="font-bold text-primary-900 text-lg">{selected.name}</h3>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${selected.status === 'active' ? 'badge-available' : 'bg-red-100 text-red-700'}`}>
                  {selected.status === 'active' ? 'Aktif' : 'Ditangguhkan'}
                </span>
              </div>
              <div className="space-y-3 mb-6">
                {[['Email',selected.email],['Telepon',selected.phone],['Bergabung',selected.joined],['Total Booking',`${selected.bookings} booking`]].map(([label,val])=>(
                  <div key={label} className="flex justify-between border-b border-primary-50 pb-3">
                    <span className="text-sm text-gray-400">{label}</span>
                    <span className="text-sm font-semibold text-primary-900">{val}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => toggleStatus(selected.id)}
                className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all ${selected.status === 'active' ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-primary-500 hover:bg-primary-600 text-white'}`}>
                {selected.status === 'active' ? '🚫 Tangguhkan Akun' : '✅ Aktifkan Akun'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
