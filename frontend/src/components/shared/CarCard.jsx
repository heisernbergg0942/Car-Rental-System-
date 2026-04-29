import { Star, Users, Fuel, Cog, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

function StatusBadge({ status }) {
  const map = {
    available: 'badge-available',
    booked: 'badge-booked',
    maintenance: 'badge-maintenance',
  };
  const labels = { available: 'Tersedia', booked: 'Disewa', maintenance: 'Maintenance' };
  return <span className={map[status]}>{labels[status]}</span>;
}

export default function CarCard({ car }) {
  return (
    <div className="bg-white rounded-2xl border border-primary-100 shadow-card overflow-hidden group hover:shadow-soft hover:-translate-y-1 transition-all duration-300">
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-primary-50">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80'; }}
        />
        <div className="absolute top-3 left-3">
          <StatusBadge status={car.status} />
        </div>
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1">
          <Star size={12} className="text-amber-400 fill-amber-400" />
          <span className="text-xs font-semibold text-gray-700">{car.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="mb-3">
          <p className="text-xs text-primary-500 font-medium mb-0.5">{car.brand} · {car.type}</p>
          <h3 className="font-bold text-primary-900 text-base leading-snug">{car.name}</h3>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="flex flex-col items-center bg-primary-50 rounded-lg py-2 px-1">
            <Users size={13} className="text-primary-500 mb-1" />
            <span className="text-xs text-gray-600">{car.seats} Kursi</span>
          </div>
          <div className="flex flex-col items-center bg-primary-50 rounded-lg py-2 px-1">
            <Fuel size={13} className="text-primary-500 mb-1" />
            <span className="text-xs text-gray-600">{car.fuel}</span>
          </div>
          <div className="flex flex-col items-center bg-primary-50 rounded-lg py-2 px-1">
            <Cog size={13} className="text-primary-500 mb-1" />
            <span className="text-xs text-gray-600">{car.transmission === 'Automatic' ? 'Auto' : 'Manual'}</span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-primary-600">
              Rp {car.price.toLocaleString('id-ID')}
            </span>
            <span className="text-xs text-gray-400">/hari</span>
          </div>
          <Link
            to={`/cars/${car.id}`}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200
              ${car.status === 'available'
                ? 'bg-primary-500 hover:bg-primary-600 text-white shadow-sm'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed pointer-events-none'}`}
          >
            {car.status === 'available' ? 'Sewa Sekarang' : 'Tidak Tersedia'}
          </Link>
        </div>
      </div>
    </div>
  );
}
