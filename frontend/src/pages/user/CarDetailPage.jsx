import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star, Users, Fuel, Cog, ArrowLeft, Calendar, MapPin, CheckCircle } from 'lucide-react';
import UserNavbar from '../../components/layout/UserNavbar';
import Footer from '../../components/layout/Footer';
import { cars } from '../../data/mockData';

export default function CarDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = cars.find(c => c.id === Number(id));

  const [form, setForm] = useState({ startDate: '', endDate: '', pickup: '', notes: '' });
  const [booked, setBooked] = useState(false);

  if (!car) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-primary-900 font-bold text-xl mb-2">Kendaraan tidak ditemukan</p>
        <Link to="/cars" className="btn-primary mt-4">Kembali ke Daftar Mobil</Link>
      </div>
    </div>
  );

  const days = form.startDate && form.endDate
    ? Math.max(1, Math.ceil((new Date(form.endDate) - new Date(form.startDate)) / 86400000))
    : 0;
  const total = days * car.price;

  const handleBook = e => {
    e.preventDefault();
    if (car.status !== 'available') return;
    setBooked(true);
  };

  if (booked) return (
    <div className="min-h-screen flex flex-col">
      <UserNavbar />
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-primary-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-primary-500" />
          </div>
          <h2 className="text-2xl font-bold text-primary-900 mb-2">Booking Berhasil!</h2>
          <p className="text-gray-500 mb-2">Booking <strong>{car.name}</strong> selama <strong>{days} hari</strong> telah dikonfirmasi.</p>
          <p className="text-primary-600 font-bold text-xl mb-8">Total: Rp {total.toLocaleString('id-ID')}</p>
          <div className="flex gap-3 justify-center">
            <Link to="/bookings" className="btn-primary">Lihat Booking Saya</Link>
            <Link to="/cars" className="btn-secondary">Cari Mobil Lain</Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <UserNavbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-primary-600 hover:text-primary-800 mb-6 font-medium transition-colors">
          <ArrowLeft size={18} /> Kembali
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Car Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="bg-white rounded-2xl border border-primary-100 shadow-card overflow-hidden">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-72 object-cover"
                onError={e => { e.target.src = 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80'; }}
              />
            </div>

            {/* Details */}
            <div className="card">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-primary-500 font-medium">{car.brand} · {car.year} · {car.type}</p>
                  <h1 className="text-2xl font-bold text-primary-900 mt-1">{car.name}</h1>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className={i < Math.round(car.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'} />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">{car.rating} ({car.reviews} ulasan)</span>
                  </div>
                </div>
                <span className={`text-xs font-semibold px-3 py-1.5 rounded-full
                  ${car.status === 'available' ? 'badge-available' : car.status === 'booked' ? 'badge-booked' : 'badge-maintenance'}`}>
                  {car.status === 'available' ? 'Tersedia' : car.status === 'booked' ? 'Disewa' : 'Maintenance'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { icon: Users, label: 'Kapasitas', val: `${car.seats} Orang` },
                  { icon: Fuel, label: 'BBM', val: car.fuel },
                  { icon: Cog, label: 'Transmisi', val: car.transmission },
                  { icon: MapPin, label: 'Plat Nomor', val: car.plate },
                ].map(({ icon: Icon, label, val }) => (
                  <div key={label} className="bg-primary-50 rounded-xl p-3 text-center">
                    <Icon size={16} className="text-primary-500 mx-auto mb-1" />
                    <p className="text-xs text-gray-400">{label}</p>
                    <p className="text-sm font-semibold text-primary-800">{val}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Booking Form */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <div className="mb-5">
                <p className="text-2xl font-bold text-primary-600">
                  Rp {car.price.toLocaleString('id-ID')}
                  <span className="text-sm font-normal text-gray-400"> /hari</span>
                </p>
                {days > 0 && (
                  <p className="text-sm text-gray-500 mt-1">
                    {days} hari = <span className="font-bold text-primary-700">Rp {total.toLocaleString('id-ID')}</span>
                  </p>
                )}
              </div>

              <form onSubmit={handleBook} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">TANGGAL MULAI</label>
                  <div className="relative">
                    <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-400" />
                    <input type="date" required value={form.startDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={e => setForm({ ...form, startDate: e.target.value })}
                      className="input pl-9" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">TANGGAL SELESAI</label>
                  <div className="relative">
                    <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-400" />
                    <input type="date" required value={form.endDate}
                      min={form.startDate || new Date().toISOString().split('T')[0]}
                      onChange={e => setForm({ ...form, endDate: e.target.value })}
                      className="input pl-9" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">LOKASI PENGAMBILAN</label>
                  <div className="relative">
                    <MapPin size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-400" />
                    <select value={form.pickup} required onChange={e => setForm({ ...form, pickup: e.target.value })} className="input pl-9">
                      <option value="">Pilih lokasi</option>
                      <option>Bandara Soetta</option>
                      <option>Kantor Pusat</option>
                      <option>Stasiun Gambir</option>
                      <option>Rumah (Antar)</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">CATATAN (OPSIONAL)</label>
                  <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })}
                    rows={2} className="input resize-none" placeholder="Permintaan khusus..." />
                </div>
                <button
                  type="submit"
                  disabled={car.status !== 'available'}
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200
                    ${car.status === 'available'
                      ? 'bg-primary-500 hover:bg-primary-600 text-white shadow-sm hover:shadow-md'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                >
                  {car.status === 'available' ? 'Booking Sekarang' : 'Tidak Tersedia'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
