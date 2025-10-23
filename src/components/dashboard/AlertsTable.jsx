import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Clock } from 'lucide-react';

const AlertsTable = () => {
  const alerts = [
    { id: 1, severity: 'critical', message: 'Intento de acceso no autorizado', time: '14:23:45', source: '192.168.1.45' },
    { id: 2, severity: 'high', message: 'Tráfico anómalo detectado', time: '13:45:12', source: '10.0.0.127' },
    { id: 3, severity: 'medium', message: 'Escaneo de puertos', time: '12:15:33', source: '203.45.67.89' },
    { id: 4, severity: 'critical', message: 'Malware detectado', time: '11:30:21', source: 'WS-FINANCE-07' },
    { id: 5, severity: 'low', message: 'Actualización disponible', time: '10:05:18', source: 'Sistema' },
  ];

  const severityColors = {
    critical: 'bg-red-500/20 text-red-500 border-red-500/30',
    high: 'bg-orange-500/20 text-orange-500 border-orange-500/30',
    medium: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30',
    low: 'bg-blue-500/20 text-blue-500 border-blue-500/30',
  };

  return (
    <div className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6">
      <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
        <AlertTriangle className="w-5 h-5 text-[#007BFF]" />
        Alertas Recientes
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1E1E1E]">
              <th className="text-left py-3 px-4 text-gray-400 font-medium text-sm">Severidad</th>
              <th className="text-left py-3 px-4 text-gray-400 font-medium text-sm">Mensaje</th>
              <th className="text-left py-3 px-4 text-gray-400 font-medium text-sm">Origen</th>
              <th className="text-left py-3 px-4 text-gray-400 font-medium text-sm">Hora</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert, index) => (
              <motion.tr
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-b border-[#1E1E1E] hover:bg-[#1E1E1E]/50 transition-colors"
              >
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 rounded text-xs font-semibold border ${severityColors[alert.severity]}`}>
                    {alert.severity.toUpperCase()}
                  </span>
                </td>
                <td className="py-3 px-4 text-white">{alert.message}</td>
                <td className="py-3 px-4 text-gray-400 font-mono text-sm">{alert.source}</td>
                <td className="py-3 px-4 text-gray-400 text-sm flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {alert.time}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AlertsTable;