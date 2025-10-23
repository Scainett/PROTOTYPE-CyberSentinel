import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Clock } from 'lucide-react';

const AnomalyCard = ({ anomaly, index }) => {
  const severityColors = {
    critical: 'border-red-500/50 bg-red-500/5',
    high: 'border-orange-500/50 bg-orange-500/5',
    medium: 'border-yellow-500/50 bg-yellow-500/5',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      className={`border-2 ${severityColors[anomaly.severity]} rounded-lg p-4`}
    >
      <h3 className="text-white font-semibold mb-2">{anomaly.title}</h3>
      <p className="text-gray-400 text-sm mb-3">{anomaly.description}</p>
      <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {anomaly.timestamp}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-gray-400 text-sm">Confianza:</span>
        <div className="flex items-center gap-2">
          <div className="w-24 bg-[#1E1E1E] rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${anomaly.confidence}%` }}
              transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
              className="bg-gradient-to-r from-[#007BFF] to-purple-500 h-2 rounded-full"
            />
          </div>
          <span className="text-[#007BFF] font-semibold text-sm">{anomaly.confidence}%</span>
        </div>
      </div>
    </motion.div>
  );
};

export default AnomalyCard;