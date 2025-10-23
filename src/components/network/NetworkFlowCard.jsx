import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Activity } from 'lucide-react';

const NetworkFlowCard = ({ connection, index }) => {
  const statusColors = {
    normal: 'border-green-500/30 bg-green-500/5',
    suspicious: 'border-red-500/30 bg-red-500/5',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`border ${statusColors[connection.status]} rounded-lg p-3`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 flex-1">
          <span className="text-white font-mono text-sm">{connection.source}</span>
          <ArrowRight className="w-4 h-4 text-[#007BFF]" />
          <span className="text-white font-mono text-sm">{connection.destination}</span>
        </div>
        <span className={`px-2 py-1 rounded text-xs ${
          connection.status === 'normal' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'
        }`}>
          {connection.protocol}
        </span>
      </div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-gray-400 flex items-center gap-1">
          <Activity className="w-3 h-3" />
          {connection.bandwidth}
        </span>
        <span className={connection.status === 'normal' ? 'text-green-500' : 'text-red-500'}>
          {connection.status === 'normal' ? 'Normal' : 'Sospechoso'}
        </span>
      </div>
    </motion.div>
  );
};

export default NetworkFlowCard;