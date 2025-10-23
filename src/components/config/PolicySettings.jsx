import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const PolicySettings = () => {
  const policies = [
    {
      title: 'Bloqueo Automático de IP',
      description: 'Bloquear automáticamente IPs después de 5 intentos fallidos de login',
      enabled: true,
      icon: Lock
    },
    {
      title: 'Deshabilitar Usuario',
      description: 'Deshabilitar cuenta de usuario tras detección de actividad sospechosa',
      enabled: true,
      icon: AlertTriangle
    },
    {
      title: 'Notificación de Amenazas',
      description: 'Enviar alertas inmediatas al equipo SOC ante amenazas críticas',
      enabled: true,
      icon: Shield
    },
  ];

  const handleToggle = () => {
    toast({
      description: "🚧 Esta función no está implementada aún! 🚀"
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
    >
      <h2 className="text-xl font-semibold text-white mb-6">Políticas de Respuesta Automatizada</h2>
      
      <div className="space-y-4">
        {policies.map((policy, index) => {
          const Icon = policy.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#1E1E1E] border border-[#007BFF]/30 rounded-lg p-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-4 flex-1">
                  <Icon className="w-6 h-6 text-[#007BFF] flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-1">{policy.title}</h3>
                    <p className="text-gray-400 text-sm">{policy.description}</p>
                  </div>
                </div>
                <Button
                  onClick={handleToggle}
                  variant={policy.enabled ? 'default' : 'outline'}
                  size="sm"
                  className={policy.enabled ? 'bg-green-500 hover:bg-green-600' : 'border-gray-500'}
                >
                  {policy.enabled ? 'Activado' : 'Desactivado'}
                </Button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default PolicySettings;