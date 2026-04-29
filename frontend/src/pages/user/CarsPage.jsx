import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import UserNavbar from '../../components/layout/UserNavbar';
import Footer from '../../components/layout/Footer';
import CarCard from '../../components/shared/CarCard';
import { cars } from '../../data/mockData';

const types = ['Semua', 'MPV', 'SUV', 'Hatchback', 'City Car'];
const transmissions = ['Semua', 'Automatic', 'Manual'];
const priceRanges = [
  { label: 'Semua', min: 0, max: Infinity },
  { label: '< Rp 300rb', min: 0, max: 299999 },
  { label: 'Rp 300rb – 500rb', min: 300000, max: 499999 },
  { label: '> Rp 500rb', min: 500000, max: Infinity },
];

export default function CarsPage() {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('Semua');
  const [transmission, setTransmission] = useState('Semua');
  const [priceRange, setPriceRange] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = cars.filter(car => {
    const range = priceRanges[priceRange];
    return (
      (search === '' || car.name.toLowerCase().includes(search.toLowerCase()) || car.brand.toLowerCase().includes(search.toLowerCase())) &&
      (type === 'Semua' || car.type === type) &&
      (transmission === 'Semua' || car.transmission === transmission) &&
      (car.price >= range.min && car.price <= range.max)
    );
  });

  const clearFilters = () => {
    setSearch(''); setType('Semua');
    setTransmission('Semua'); setPriceRange(0);
  };

  const hasFilters = search || type !== 'Semua' || transmission !== 'Semua' || priceRange !== 0;

  return (
    <div className="min-h-screen flex flex-col">
      <UserNavbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary-900 mb-1">Armada Mobil</h1>
          <p className="text-gray-500">Temukan kendaraan yang tepat untuk perjalanan Anda</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl border border-primary-100 shadow-card p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 flex items-center gap-2 bg-primary-50 rounded-xl px-4 py-2.5">
              <Search size={16} className="text-primary-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Cari merek atau nama mobil..."
                className="bg-transparent flex-1 outline-none text-sm text-primary-900 placeholder-primary-300"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all
                ${showFilters ? 'bg-primary-500 text-white border-primary-500' : 'border-primary-200 text-primary-700 hover:bg-primary-50'}`}
            >
              <Filter size={15} /> Filter
            </button>
            {hasFilters && (
              <button onClick={clearFilters} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-red-500 border border-red-200 hover:bg-red-50 transition-all">
                <X size={15} /> Reset
              </button>
            )}
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 pt-4 border-t border-primary-100">
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-2">TIPE KENDARAAN</p>
                <div className="flex flex-wrap gap-2">
                  {types.map(t => (
                    <button key={t} onClick={() => setType(t)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border
                        ${type === t ? 'bg-primary-500 text-white border-primary-500' : 'border-primary-200 text-primary-700 hover:bg-primary-50'}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-2">TRANSMISI</p>
                <div className="flex flex-wrap gap-2">
                  {transmissions.map(t => (
                    <button key={t} onClick={() => setTransmission(t)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border
                        ${transmission === t ? 'bg-primary-500 text-white border-primary-500' : 'border-primary-200 text-primary-700 hover:bg-primary-50'}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-2">HARGA PER HARI</p>
                <div className="flex flex-wrap gap-2">
                  {priceRanges.map((r, i) => (
                    <button key={r.label} onClick={() => setPriceRange(i)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border
                        ${priceRange === i ? 'bg-primary-500 text-white border-primary-500' : 'border-primary-200 text-primary-700 hover:bg-primary-50'}`}>
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results count */}
        <p className="text-sm text-gray-500 mb-5">
          Menampilkan <span className="font-semibold text-primary-700">{filtered.length}</span> kendaraan
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map(car => <CarCard key={car.id} car={car} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search size={28} className="text-primary-400" />
            </div>
            <h3 className="font-semibold text-primary-900 mb-1">Tidak ada kendaraan ditemukan</h3>
            <p className="text-sm text-gray-400">Coba ubah filter atau kata kunci pencarian Anda</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
