import { TrendingUp, TrendingDown } from 'lucide-react';

export default function StatCard({ label, value, icon: Icon, color = 'primary', trend, trendValue }) {
  const colors = {
    primary: { bg: 'bg-primary-50', icon: 'bg-primary-500', text: 'text-primary-600' },
    amber:   { bg: 'bg-amber-50',   icon: 'bg-amber-500',   text: 'text-amber-600' },
    blue:    { bg: 'bg-blue-50',    icon: 'bg-blue-500',    text: 'text-blue-600' },
    rose:    { bg: 'bg-rose-50',    icon: 'bg-rose-500',    text: 'text-rose-600' },
  };
  const c = colors[color] || colors.primary;

  return (
    <div className="bg-white rounded-2xl border border-primary-100 shadow-card p-5 hover:shadow-soft transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 ${c.icon} rounded-xl flex items-center justify-center shadow-sm`}>
          <Icon size={20} className="text-white" />
        </div>
        {trendValue !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full
            ${trend === 'up' ? 'bg-primary-50 text-primary-600' : 'bg-red-50 text-red-500'}`}>
            {trend === 'up' ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {trendValue}%
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-primary-900 leading-none mb-1">{value}</p>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  );
}
