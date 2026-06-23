import React from 'react';
import { ResponsiveContainer } from 'recharts';

const ChartCard = ({ title, children }) => {
  return (
    <div className="bg-white rounded-2xl shadow-[0_2px_15px_rgba(0,0,0,0.03)] p-6 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1 relative overflow-hidden group">
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-fuchsia-400 to-purple-500"></div>
      <h3 className="text-lg font-bold text-gray-800 mb-6">{title}</h3>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartCard;
