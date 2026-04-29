import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Car, Eye, EyeOff, LogIn } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '', role: 'user' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.email || !form.password) { setError('Lengkapi semua field'); return; }
    login(form.role);
    navigate(form.role === 'admin' ? '/admin' : '/');
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-3xl shadow-soft border border-primary-100 p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
              <Car size={26} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-primary-900">Masuk ke GreenDrive</h1>
            <p className="text-gray-500 text-sm mt-1">Selamat datang kembali 👋</p>
          </div>

          {/* Role Toggle */}
          <div className="flex bg-primary-50 rounded-xl p-1 mb-6">
            {['user', 'admin'].map(r => (
              <button key={r} onClick={() => setForm({ ...form, role: r })}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all capitalize
                  ${form.role === r ? 'bg-white text-primary-700 shadow-sm' : 'text-gray-400 hover:text-primary-600'}`}>
                {r === 'user' ? '👤 User' : '🛡️ Admin'}
              </button>
            ))}
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-2.5 rounded-xl mb-4">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">EMAIL</label>
              <input type="email" value={form.email} required
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="input" placeholder="nama@email.com" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">PASSWORD</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} value={form.password} required
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  className="input pr-10" placeholder="••••••••" />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary-600">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div className="flex justify-end">
              <a href="#" className="text-xs text-primary-600 hover:underline font-medium">Lupa Password?</a>
            </div>
            <button type="submit" className="btn-primary w-full justify-center py-3">
              <LogIn size={16} /> Masuk
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Belum punya akun?{' '}
            <Link to="/register" className="text-primary-600 font-semibold hover:underline">Daftar di sini</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
