import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Mail, MessageSquare } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const NotificationSettings = () => {
  const channels = [
    { id: 'email', label: 'Email', icon: Mail, enabled: true },
    { id: 'sms', label: 'SMS', icon: MessageSquare, enabled: false },
    { id: 'push', label: 'Notificaciones Push', icon: Bell, enabled: true },
  ];

  const events = [
    { id: 'critical', label: 'Amenazas Críticas', severity: 'critical' },
    { id: 'high', label: 'Amenazas Altas', severity: 'high' },
    { id: 'incidents', label: 'Nuevos Incidentes', severity: 'medium' },
    { id: 'reports', label: 'Reportes Generados', severity: 'low' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
    >
      <h2 className="text-xl font-semibold text-white mb-6">Configuración de Notificaciones</h2>
      
      <div className="space-y-6">
        <div>
          <h3 className="text-white font-semibold mb-4">Canales de Notificación</h3>
          <div className="space-y-3">
            {channels.map((channel, index) => {
              const Icon = channel.icon;
              return (
                <motion.div
                  key={channel.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 bg-[#1E1E1E] border border-[#007BFF]/30 rounded-lg p-4"
                >
                  <Checkbox id={channel.id} defaultChecked={channel.enabled} />
                  <Icon className="w-5 h-5 text-[#007BFF]" />
                  <Label htmlFor={channel.id} className="text-white cursor-pointer flex-1">
                    {channel.label}
                  </Label>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Eventos a Notificar</h3>
          <div className="space-y-3">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-center gap-3 bg-[#1E1E1E] border border-[#007BFF]/30 rounded-lg p-4"
              >
                <Checkbox id={event.id} defaultChecked />
                <Label htmlFor={event.id} className="text-white cursor-pointer flex-1">
                  {event.label}
                </Label>
                <span className={`px-2 py-1 rounded text-xs ${
                  event.severity === 'critical' ? 'bg-red-500/20 text-red-500' :
                  event.severity === 'high' ? 'bg-orange-500/20 text-orange-500' :
                  event.severity === 'medium' ? 'bg-yellow-500/20 text-yellow-500' :
                  'bg-blue-500/20 text-blue-500'
                }`}>
                  {event.severity}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default NotificationSettings;