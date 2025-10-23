import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, Calendar } from 'lucide-react';

const ComplianceCard = ({ standard, index }) => {
  const statusConfig = {
    compliant: { color: 'green', icon: CheckCircle, bg: 'bg-green-500/10', border: 'border-green-500/30' },
    warning: { color: 'yellow', icon: AlertTriangle, bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' },
  };

  const config = statusConfig[standard.status];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      className={`${config.bg} border-2 ${config.border} rounded-lg p-4`}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-white font-semibold">{standard.name}</h3>
        <Icon className={`w-5 h-5 text-${config.color}-500`} />
      </div>
      
      <div className="mb-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-400 text-sm">Puntuación</span>
          <span className={`text-${config.color}-500 font-bold`}>{standard.score}%</span>
        </div>
        <div className="w-full bg-[#1E1E1E] rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${standard.score}%` }}
            transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
            className={`bg-${config.color}-500 h-2 rounded-full`}
          />
        </div>
      </div>

      <div className="space-y-1 text-xs text-gray-400">
        <div className="flex items-center gap-2">
          <Calendar className="w-3 h-3" />
          <span>Última auditoría: {standard.lastAudit}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-3 h-3" />
          <span>Próxima auditoría: {standard.nextAudit}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ComplianceCard;