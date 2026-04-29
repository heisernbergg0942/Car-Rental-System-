import { useState } from 'react';
import AdminSidebar from '../../components/layout/AdminSidebar';
import AdminHeader from '../../components/layout/AdminHeader';
import { Plus, Search, Edit2, Trash2, X } from 'lucide-react';
import { cars as initialCars } from '../../data/mockData';

const statusOptions = ['available', 'booked', 'maintenance'];
const statusStyle = { available: 'badge-available', booked: 'badge-booked', maintenance: 'badge-maintenance' };
const statusLabel = { available: 'Tersedia', booked: 'Disewa', maintenance: 'Maintenance' };
const emptyForm = { name: '', brand: '', type: 'MPV', price: '', seats: '', fuel: 'Petrol', transmission: 'Automatic', color: '', plate: '', status: 'available', year: '' };

export default function AdminCars() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cars, setCars] = useState(initialCars);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteId, setDeleteId] = useState(null);

  const filtered = cars.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.brand.toLowerCase().includes(search.toLowerCase()) ||
    c.plate.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setForm(emptyForm); setEditingId(null); setModalOpen(true); };
  const openEdit = (car) => { setForm({ ...car, price: String(car.price), seats: String(car.seats), year: String(car.year) }); setEditingId(car.id); setModalOpen(true); };
  const handleSave = (e) => {
    e.preventDefault();
    if (editingId) {
      setCars(prev => prev.map(c => c.id === editingId ? { ...c, ...form, price: Number(form.price), seats: Number(form.seats) } : c));
    } else {
      setCars(prev => [...prev, { ...form, id: Date.now(), price: Number(form.price), seats: Number(form.seats), rating: 4.5, reviews: 0, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80' }]);
    }
    setModalOpen(false);
  };
  const handleDelete = () => { setCars(prev => prev.filter(c => c.id !== deleteId)); setDeleteId(null); };

  return (
    <div className="flex h-screen bg-primary-50 overflow-hidden">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-64">
        <AdminHeader title="Kelola Armada" onMenuToggle={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="flex items-center gap-2 bg-white rounded-xl border border-primary-100 px-4 py-2.5 flex-1 shadow-sm">
              <Search size={15} className="text-primary-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari mobil..." className="bg-transparent flex-1 outline-none text-sm placeholder-gray-400" />
            </div>
            <button onClick={openAdd} className="btn-primary"><Plus size={16} /> Tambah Mobil</button>
          </div>
          {/* Summary pills */}
          <div className="flex gap-3 mb-5">
            {statusOptions.map(s => (
              <div key={s} className="bg-white rounded-xl border border-primary-100 px-4 py-2 shadow-sm text-center">
                <p className="text-lg font-bold text-primary-900">{cars.filter(c => c.status === s).length}</p>
                <p className="text-xs text-gray-400">{statusLabel[s]}</p>
              </div>
            ))}
          </div>
          {/* Table */}
          <div className="bg-white rounded-2xl border border-primary-100 shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-primary-50 border-b border-primary-100">
                  <tr>{['Mobil','Tipe','Transmisi','Harga/hari','Plat','Status','Aksi'].map(h=>(
                    <th key={h} className="text-left text-xs font-semibold text-gray-400 px-5 py-4">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-primary-50">
                  {filtered.map(car => (
                    <tr key={car.id} className="hover:bg-primary-50/40 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img src={car.image} alt={car.name} className="w-12 h-9 object-cover rounded-lg" onError={e=>{e.target.src='https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=200&q=80';}} />
                          <div>
                            <p className="font-semibold text-primary-900">{car.name}</p>
                            <p className="text-xs text-gray-400">{car.brand} · {car.year}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-gray-600">{car.type}</td>
                      <td className="px-5 py-4 text-gray-600">{car.transmission}</td>
                      <td className="px-5 py-4 font-semibold text-primary-700">Rp {car.price.toLocaleString('id-ID')}</td>
                      <td className="px-5 py-4 font-mono text-xs text-gray-500">{car.plate}</td>
                      <td className="px-5 py-4"><span className={statusStyle[car.status]}>{statusLabel[car.status]}</span></td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button onClick={()=>openEdit(car)} className="p-1.5 rounded-lg hover:bg-primary-100 text-primary-600 transition-all"><Edit2 size={14}/></button>
                          <button onClick={()=>setDeleteId(car.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-all"><Trash2 size={14}/></button>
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

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-soft w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-primary-100">
              <h2 className="text-lg font-bold text-primary-900">{editingId ? 'Edit Kendaraan' : 'Tambah Kendaraan'}</h2>
              <button onClick={()=>setModalOpen(false)} className="p-2 rounded-lg hover:bg-primary-50 text-gray-400"><X size={18}/></button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[['name','Nama Mobil','Toyota Avanza'],['brand','Merek','Toyota'],['year','Tahun','2023'],['color','Warna','Silver'],['plate','Plat Nomor','B 1234 AB']].map(([key,label,ph])=>(
                  <div key={key}><label className="block text-xs font-semibold text-gray-500 mb-1">{label.toUpperCase()}</label>
                    <input value={form[key]} required onChange={e=>setForm({...form,[key]:e.target.value})} className="input" placeholder={ph}/></div>
                ))}
                <div><label className="block text-xs font-semibold text-gray-500 mb-1">HARGA/HARI</label>
                  <input type="number" value={form.price} required onChange={e=>setForm({...form,price:e.target.value})} className="input" placeholder="350000"/></div>
                <div><label className="block text-xs font-semibold text-gray-500 mb-1">KAPASITAS</label>
                  <input type="number" value={form.seats} required onChange={e=>setForm({...form,seats:e.target.value})} className="input" placeholder="7"/></div>
                <div><label className="block text-xs font-semibold text-gray-500 mb-1">TIPE</label>
                  <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})} className="input">
                    {['MPV','SUV','Hatchback','City Car','Sedan'].map(t=><option key={t}>{t}</option>)}
                  </select></div>
                <div><label className="block text-xs font-semibold text-gray-500 mb-1">BBM</label>
                  <select value={form.fuel} onChange={e=>setForm({...form,fuel:e.target.value})} className="input">
                    <option>Petrol</option><option>Diesel</option><option>Electric</option>
                  </select></div>
                <div><label className="block text-xs font-semibold text-gray-500 mb-1">TRANSMISI</label>
                  <select value={form.transmission} onChange={e=>setForm({...form,transmission:e.target.value})} className="input">
                    <option>Automatic</option><option>Manual</option>
                  </select></div>
                <div><label className="block text-xs font-semibold text-gray-500 mb-1">STATUS</label>
                  <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})} className="input">
                    {statusOptions.map(s=><option key={s} value={s}>{statusLabel[s]}</option>)}
                  </select></div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={()=>setModalOpen(false)} className="btn-secondary flex-1 justify-center">Batal</button>
                <button type="submit" className="btn-primary flex-1 justify-center">{editingId?'Simpan':'Tambah'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-soft p-6 max-w-sm w-full text-center">
            <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4"><Trash2 size={24} className="text-red-500"/></div>
            <h3 className="font-bold text-primary-900 mb-1">Hapus Kendaraan?</h3>
            <p className="text-sm text-gray-400 mb-5">Tindakan ini tidak dapat dibatalkan.</p>
            <div className="flex gap-3">
              <button onClick={()=>setDeleteId(null)} className="btn-secondary flex-1 justify-center">Batal</button>
              <button onClick={handleDelete} className="btn-danger flex-1 justify-center">Hapus</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
