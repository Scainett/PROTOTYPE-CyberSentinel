import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, change, icon: Icon, color }) => {
  const colorClasses = {
    red: 'border-red-500/30 text-red-500',
    blue: 'border-[#007BFF]/30 text-[#007BFF]',
    yellow: 'border-yellow-500/30 text-yellow-500',
    green: 'border-green-500/30 text-green-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      className={`bg-[#121212] border ${colorClasses[color]} rounded-lg p-6`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
        <Icon className={`w-6 h-6 ${colorClasses[color]}`} />
      </div>
      <div className="flex items-end justify-between">
        <p className="text-3xl font-bold text-white">{value}</p>
        <span className={`text-sm font-semibold ${change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
          {change}
        </span>
      </div>
    </motion.div>
  );
};

export default StatCard;