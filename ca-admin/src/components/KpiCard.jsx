import React from 'react';

const KpiCard = ({ title, value, icon: Icon, colorClass, trend, subtext }) => {
  return (
    <div className={`bg-white rounded-2xl shadow-[0_2px_15px_rgba(0,0,0,0.03)] p-6 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1 relative overflow-hidden group`}>
      {/* Top Gradient Border based on color class */}
      <div className={`absolute top-0 left-0 right-0 h-1.5 ${
        colorClass.includes('blue') ? 'bg-gradient-to-r from-blue-400 to-indigo-500' :
        colorClass.includes('green') ? 'bg-gradient-to-r from-emerald-400 to-teal-500' :
        colorClass.includes('red') ? 'bg-gradient-to-r from-pink-400 to-rose-500' :
        colorClass.includes('purple') ? 'bg-gradient-to-r from-purple-400 to-fuchsia-500' :
        colorClass.includes('yellow') || colorClass.includes('orange') ? 'bg-gradient-to-r from-amber-400 to-orange-500' :
        'bg-gradient-to-r from-gray-300 to-gray-400'
      }`}></div>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-shimmer z-0" />
      <div className="flex items-center justify-between mb-4 relative z-10">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{title}</h3>
        <div className={`p-3 rounded-full ${colorClass}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="flex items-baseline space-x-2">
        <h2 className="text-3xl font-bold text-gray-800">{value}</h2>
        {trend && (
          <span className={`text-sm font-medium ${trend > 0 ? 'text-green-500' : 'text-red-500'}`}>
            {trend > 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      {subtext && <p className="text-xs text-gray-400 mt-2">{subtext}</p>}
    </div>
  );
};

export default KpiCard;
