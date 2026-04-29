import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Car, Menu, X, Bell, User, LogOut, Shield, ChevronDown } from 'lucide-react';
import { currentUser } from '../../data/mockData';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/cars', label: 'Browse Cars' },
  { to: '/bookings', label: 'My Bookings' },
];

export default function UserNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { switchRole, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 glass border-b border-primary-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-primary-500 rounded-xl flex items-center justify-center shadow-sm">
              <Car size={18} className="text-white" />
            </div>
            <span className="font-bold text-primary-900 text-lg">GreenDrive</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${location.pathname === to
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-600 hover:text-primary-700 hover:bg-primary-50'}`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2">
            <button className="relative p-2 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full"></span>
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-primary-50 transition-all"
              >
                <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {currentUser.avatar}
                </div>
                <span className="text-sm font-medium text-primary-800">{currentUser.name.split(' ')[0]}</span>
                <ChevronDown size={14} className="text-gray-400" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-12 w-52 bg-white rounded-2xl shadow-soft border border-primary-100 py-2 z-50">
                  <div className="px-4 py-2 border-b border-primary-50 mb-1">
                    <p className="text-sm font-semibold text-primary-900">{currentUser.name}</p>
                    <p className="text-xs text-gray-500">{currentUser.email}</p>
                  </div>
                  <button
                    onClick={() => { switchRole(); setProfileOpen(false); navigate('/admin'); }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-primary-700 hover:bg-primary-50 transition-all"
                  >
                    <Shield size={14} /> Switch to Admin
                  </button>
                  <button
                    onClick={logout}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-all"
                  >
                    <LogOut size={14} /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-primary-50"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-primary-100 px-4 py-4 space-y-2">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-all
                ${location.pathname === to ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-primary-50'}`}
            >
              {label}
            </Link>
          ))}
          <div className="pt-2 border-t border-primary-100 space-y-2">
            <button
              onClick={() => { switchRole(); setMenuOpen(false); navigate('/admin'); }}
              className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm text-primary-700 hover:bg-primary-50"
            >
              <Shield size={14} /> Switch to Admin
            </button>
            <button
              onClick={logout}
              className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50"
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
