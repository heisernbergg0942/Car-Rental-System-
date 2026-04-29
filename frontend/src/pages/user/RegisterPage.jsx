import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Car, Eye, EyeOff, UserPlus, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = e => {
    e.preventDefault();
    if (form.password !== form.confirm) { setError('Password tidak cocok'); return; }
    if (form.password.length < 6) { setError('Password minimal 6 karakter'); return; }
    login('user');
    navigate('/');
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-soft border border-primary-100 p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
              <Car size={26} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-primary-900">Buat Akun Baru</h1>
            <p className="text-gray-500 text-sm mt-1">Bergabunglah dengan GreenDrive hari ini!</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-2.5 rounded-xl mb-4">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">NAMA LENGKAP</label>
              <input type="text" value={form.name} required
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="input" placeholder="Budi Santoso" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">EMAIL</label>
              <input type="email" value={form.email} required
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="input" placeholder="nama@email.com" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">NOMOR HP</label>
              <input type="tel" value={form.phone} required
                onChange={e => setForm({ ...form, phone: e.target.value })}
                className="input" placeholder="08xxxxxxxxxx" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">PASSWORD</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} value={form.password} required
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  className="input pr-10" placeholder="Min. 6 karakter" />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary-600">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">KONFIRMASI PASSWORD</label>
              <input type="password" value={form.confirm} required
                onChange={e => setForm({ ...form, confirm: e.target.value })}
                className="input" placeholder="Ulangi password" />
            </div>
            <button type="submit" className="btn-primary w-full justify-center py-3">
              <UserPlus size={16} /> Daftar Sekarang
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Sudah punya akun?{' '}
            <Link to="/login" className="text-primary-600 font-semibold hover:underline">Masuk di sini</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
