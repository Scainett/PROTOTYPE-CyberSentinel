import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Clock, AlertTriangle } from 'lucide-react';

const PredictionCard = ({ prediction, index }) => {
  const severityColors = {
    critical: 'border-red-500/50 bg-red-500/10',
    high: 'border-orange-500/50 bg-orange-500/10',
    medium: 'border-yellow-500/50 bg-yellow-500/10',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`border-2 ${severityColors[prediction.severity]} rounded-lg p-4`}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-white font-semibold flex-1">{prediction.title}</h3>
        <AlertTriangle className={`w-5 h-5 ${
          prediction.severity === 'critical' ? 'text-red-500' :
          prediction.severity === 'high' ? 'text-orange-500' :
          'text-yellow-500'
        }`} />
      </div>

      <div className="mb-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-400 text-sm">Probabilidad</span>
          <span className="text-purple-400 font-bold">{prediction.probability}%</span>
        </div>
        <div className="w-full bg-[#1E1E1E] rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${prediction.probability}%` }}
            transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
            className="bg-gradient-to-r from-purple-500 to-[#007BFF] h-2 rounded-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
        <Clock className="w-4 h-4" />
        <span>{prediction.timeframe}</span>
      </div>

      <div className="bg-[#1E1E1E] rounded p-3">
        <p className="text-xs text-gray-400 mb-1">Recomendación:</p>
        <p className="text-white text-sm">{prediction.recommendation}</p>
      </div>
    </motion.div>
  );
};

export default PredictionCard;