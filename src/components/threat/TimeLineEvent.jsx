import React from 'react';
import { motion } from 'framer-motion';
import { Clock, AlertCircle, AlertTriangle, Info } from 'lucide-react';

const TimelineEvent = ({ event, index }) => {
  const typeConfig = {
    critical: { color: 'red', icon: AlertCircle, bg: 'bg-red-500/10', border: 'border-red-500/30' },
    warning: { color: 'yellow', icon: AlertTriangle, bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' },
    info: { color: 'blue', icon: Info, bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
  };

  const config = typeConfig[event.type];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`flex gap-4 ${config.bg} ${config.border} border-l-4 p-4 rounded-r-lg`}
    >
      <div className="flex-shrink-0">
        <Icon className={`w-6 h-6 text-${config.color}-500`} />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className="text-gray-400 text-sm">{event.time}</span>
        </div>
        <h3 className="text-white font-semibold mb-1">{event.title}</h3>
        <p className="text-gray-400 text-sm mb-2">{event.description}</p>
        <p className="text-gray-500 text-xs font-mono">{event.details}</p>
      </div>
    </motion.div>
  );
};

export default TimelineEvent;