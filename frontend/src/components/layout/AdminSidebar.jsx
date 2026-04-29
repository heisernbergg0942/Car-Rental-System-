import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Car, LayoutDashboard, CalendarCheck, Users, BarChart3,
  LogOut, ChevronRight, Settings, Shield
} from 'lucide-react';

const adminLinks = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/cars', icon: Car, label: 'Manage Cars' },
  { to: '/admin/bookings', icon: CalendarCheck, label: 'Bookings' },
  { to: '/admin/users', icon: Users, label: 'Users' },
  { to: '/admin/reports', icon: BarChart3, label: 'Reports' },
];

export default function AdminSidebar({ isOpen, onClose }) {
  const location = useLocation();
  const { logout, switchRole } = useAuth();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-primary-100 z-30 flex flex-col transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>

        {/* Logo */}
        <div className="p-6 border-b border-primary-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center shadow-sm">
              <Car size={20} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-primary-900 leading-none">GreenDrive</p>
              <p className="text-xs text-primary-500 font-medium mt-0.5">Admin Panel</p>
            </div>
          </div>
        </div>

        {/* Admin Badge */}
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 bg-primary-50 rounded-xl px-3 py-2">
            <Shield size={14} className="text-primary-600" />
            <span className="text-xs font-semibold text-primary-700">Administrator</span>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
          {adminLinks.map(({ to, icon: Icon, label }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                onClick={onClose}
                className={`sidebar-link ${active ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span>{label}</span>
                {active && <ChevronRight size={14} className="ml-auto" />}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-primary-100 space-y-2">
          <button
            onClick={switchRole}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-primary-600 hover:bg-primary-50 transition-all text-sm font-medium"
          >
            <Settings size={16} />
            Switch to User View
          </button>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-red-500 hover:bg-red-50 transition-all text-sm font-medium"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
