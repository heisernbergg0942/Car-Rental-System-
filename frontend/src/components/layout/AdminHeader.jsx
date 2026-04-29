import { useState } from 'react';
import { Menu, Bell, Search, ChevronDown, Settings, LogOut, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function AdminHeader({ onMenuToggle, title }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const { switchRole, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-sm border-b border-primary-100 px-6 py-3">
      <div className="flex items-center justify-between gap-4">

        {/* Left: Hamburger + Title */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuToggle}
            className="lg:hidden p-2 rounded-lg hover:bg-primary-50 text-gray-500 transition-all"
          >
            <Menu size={20} />
          </button>
          <div>
            <h1 className="text-lg font-bold text-primary-900 leading-none">{title}</h1>
            <p className="text-xs text-gray-400 mt-0.5">Welcome back, Admin</p>
          </div>
        </div>

        {/* Right: Search + Actions */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="hidden sm:flex items-center gap-2 bg-primary-50 rounded-xl px-3 py-2 w-56">
            <Search size={15} className="text-primary-400" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent text-sm text-primary-800 placeholder-primary-300 outline-none flex-1"
            />
          </div>

          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-primary-50 text-gray-500 transition-all">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full ring-2 ring-white"></span>
          </button>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-primary-50 transition-all"
            >
              <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                AD
              </div>
              <span className="hidden sm:block text-sm font-medium text-primary-800">Admin</span>
              <ChevronDown size={14} className="text-gray-400" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-12 w-48 bg-white rounded-2xl shadow-soft border border-primary-100 py-2 z-50">
                <button
                  onClick={() => { switchRole(); navigate('/'); setProfileOpen(false); }}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-primary-700 hover:bg-primary-50 transition-all"
                >
                  <User size={14} /> User View
                </button>
                <button
                  onClick={() => setProfileOpen(false)}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-primary-50 transition-all"
                >
                  <Settings size={14} /> Settings
                </button>
                <div className="border-t border-primary-50 my-1" />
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
      </div>
    </header>
  );
}
