import React from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, AlertTriangle, UserPlus, TrendingUp, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const IncidentCard = ({ incident, index }) => {
  const severityColors = {
    critical: 'border-red-500/50 bg-red-500/5',
    high: 'border-orange-500/50 bg-orange-500/5',
    medium: 'border-yellow-500/50 bg-yellow-500/5',
    low: 'border-blue-500/50 bg-blue-500/5',
  };

  const statusColors = {
    active: 'bg-red-500/20 text-red-500',
    investigating: 'bg-yellow-500/20 text-yellow-500',
    escalated: 'bg-orange-500/20 text-orange-500',
    resolved: 'bg-green-500/20 text-green-500',
  };

  const statusLabels = {
    active: 'Activo',
    investigating: 'Investigando',
    escalated: 'Escalado',
    resolved: 'Resuelto',
  };

  const handleAction = (action) => {
    toast({
      description: "🚧 Esta función no está implementada aún! 🚀"
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`border-2 ${severityColors[incident.severity]} rounded-lg p-4 hover:border-opacity-100 transition-all`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[#007BFF] font-mono text-sm font-semibold">{incident.id}</span>
            <span className={`px-2 py-1 rounded text-xs font-semibold ${statusColors[incident.status]}`}>
              {statusLabels[incident.status]}
            </span>
          </div>
          <h3 className="text-white font-semibold text-lg mb-2">{incident.title}</h3>
          <p className="text-gray-400 text-sm mb-3">{incident.description}</p>
        </div>
        <AlertTriangle className={`w-6 h-6 ${
          incident.severity === 'critical' ? 'text-red-500' :
          incident.severity === 'high' ? 'text-orange-500' :
          incident.severity === 'medium' ? 'text-yellow-500' :
          'text-blue-500'
        }`} />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
        <div className="flex items-center gap-2 text-gray-400">
          <MapPin className="w-4 h-4" />
          <span>{incident.origin}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-400">
          <Clock className="w-4 h-4" />
          <span>{incident.timestamp}</span>
        </div>
      </div>

      <div className="bg-[#1E1E1E] rounded p-3 mb-4">
        <p className="text-xs text-gray-400 mb-1">Impacto:</p>
        <p className="text-white text-sm">{incident.impact}</p>
        <p className="text-xs text-gray-400 mt-2 mb-1">Analista:</p>
        <p className="text-white text-sm">{incident.analyst}</p>
      </div>

      <div className="flex gap-2">
        <Button
          onClick={() => handleAction('assign')}
          size="sm"
          className="flex-1 bg-[#007BFF] hover:bg-[#0056b3]"
        >
          <UserPlus className="w-4 h-4 mr-1" />
          Asignar
        </Button>
        <Button
          onClick={() => handleAction('escalate')}
          size="sm"
          variant="outline"
          className="flex-1 border-orange-500/30 text-orange-500 hover:bg-orange-500/20"
        >
          <TrendingUp className="w-4 h-4 mr-1" />
          Escalar
        </Button>
        <Button
          onClick={() => handleAction('close')}
          size="sm"
          variant="outline"
          className="flex-1 border-green-500/30 text-green-500 hover:bg-green-500/20"
        >
          <XCircle className="w-4 h-4 mr-1" />
          Cerrar
        </Button>
      </div>
    </motion.div>
  );
};

export default IncidentCard;