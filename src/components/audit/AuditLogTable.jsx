import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Clock, Activity } from 'lucide-react';

const PatternCard = ({ pattern, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="border-2 border-purple-500/30 bg-purple-500/5 rounded-lg p-4"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-white font-semibold flex-1">{pattern.title}</h3>
        <Brain className="w-5 h-5 text-purple-400" />
      </div>

      <p className="text-gray-400 text-sm mb-3">{pattern.description}</p>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="bg-[#1E1E1E] rounded p-2">
          <p className="text-xs text-gray-400 mb-1">Confianza</p>
          <p className="text-purple-400 font-bold">{pattern.confidence}%</p>
        </div>
        <div className="bg-[#1E1E1E] rounded p-2">
          <p className="text-xs text-gray-400 mb-1">Ocurrencias</p>
          <p className="text-[#007BFF] font-bold">{pattern.occurrences}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 text-gray-400 text-xs">
        <Clock className="w-3 h-3" />
        <span>Última detección: {pattern.lastSeen}</span>
      </div>
    </motion.div>
  );
};

export default PatternCard;