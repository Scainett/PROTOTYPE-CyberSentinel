import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Filter, Search, UserPlus, TrendingUp, XCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/use-toast';
import IncidentCard from '@/components/incidents/IncidentCard';

const IncidentManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('all');

  const incidents = [
    {
      id: 'INC-2024-001',
      title: 'Intento de acceso no autorizado detectado',
      severity: 'critical',
      status: 'active',
      origin: '192.168.1.45',
      timestamp: '2024-01-15 14:23:45',
      description: 'Múltiples intentos de login fallidos desde IP sospechosa',
      impact: 'Alto - Posible compromiso de credenciales',
      analyst: 'Sin asignar'
    },
    {
      id: 'INC-2024-002',
      title: 'Tráfico anómalo detectado en puerto 443',
      severity: 'high',
      status: 'investigating',
      origin: '10.0.0.127',
      timestamp: '2024-01-15 13:45:12',
      description: 'Volumen inusual de tráfico HTTPS saliente',
      impact: 'Medio - Posible exfiltración de datos',
      analyst: 'Ana García'
    },
    {
      id: 'INC-2024-003',
      title: 'Malware detectado en endpoint',
      severity: 'critical',
      status: 'escalated',
      origin: 'WS-FINANCE-07',
      timestamp: '2024-01-15 12:15:33',
      description: 'Ransomware identificado en estación de trabajo',
      impact: 'Crítico - Riesgo de propagación',
      analyst: 'Carlos Ruiz'
    },
    {
      id: 'INC-2024-004',
      title: 'Escaneo de puertos detectado',
      severity: 'medium',
      status: 'active',
      origin: '203.45.67.89',
      timestamp: '2024-01-15 11:30:21',
      description: 'Escaneo sistemático de puertos desde IP externa',
      impact: 'Bajo - Reconocimiento de red',
      analyst: 'Sin asignar'
    },
    {
      id: 'INC-2024-005',
      title: 'Phishing reportado por usuario',
      severity: 'medium',
      status: 'resolved',
      origin: 'email@suspicious.com',
      timestamp: '2024-01-15 10:05:18',
      description: 'Correo de phishing dirigido a departamento financiero',
      impact: 'Medio - Intento de ingeniería social',
      analyst: 'Laura Martínez'
    },
    {
      id: 'INC-2024-006',
      title: 'Vulnerabilidad crítica en servidor web',
      severity: 'high',
      status: 'investigating',
      origin: 'SRV-WEB-01',
      timestamp: '2024-01-15 09:20:45',
      description: 'CVE-2024-0001 detectada en Apache 2.4.x',
      impact: 'Alto - Ejecución remota de código',
      analyst: 'Pedro Sánchez'
    }
  ];

  const filteredIncidents = incidents.filter(incident => {
    const matchesSearch = incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = filterSeverity === 'all' || incident.severity === filterSeverity;
    return matchesSearch && matchesSeverity;
  });

  const stats = {
    total: incidents.length,
    active: incidents.filter(i => i.status === 'active').length,
    investigating: incidents.filter(i => i.status === 'investigating').length,
    resolved: incidents.filter(i => i.status === 'resolved').length,
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Gestión de Incidentes</h1>
          <p className="text-gray-400 mt-1">Monitoreo y respuesta ante incidentes de seguridad</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Incidentes</p>
              <p className="text-2xl font-bold text-white mt-1">{stats.total}</p>
            </div>
            <AlertCircle className="w-8 h-8 text-[#007BFF]" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-[#121212] border border-red-500/30 rounded-lg p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Activos</p>
              <p className="text-2xl font-bold text-white mt-1">{stats.active}</p>
            </div>
            <XCircle className="w-8 h-8 text-red-500" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-[#121212] border border-yellow-500/30 rounded-lg p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">En Investigación</p>
              <p className="text-2xl font-bold text-white mt-1">{stats.investigating}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-yellow-500" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-[#121212] border border-green-500/30 rounded-lg p-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Resueltos</p>
              <p className="text-2xl font-bold text-white mt-1">{stats.resolved}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
      >
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Buscar por ID o título..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-[#1E1E1E] border-[#007BFF]/30 text-white"
            />
          </div>
          
          <div className="flex gap-2">
            <Button
              variant={filterSeverity === 'all' ? 'default' : 'outline'}
              onClick={() => setFilterSeverity('all')}
              className="bg-[#1E1E1E] border-[#007BFF]/30"
            >
              Todos
            </Button>
            <Button
              variant={filterSeverity === 'critical' ? 'default' : 'outline'}
              onClick={() => setFilterSeverity('critical')}
              className="bg-[#1E1E1E] border-red-500/30 text-red-500"
            >
              Crítico
            </Button>
            <Button
              variant={filterSeverity === 'high' ? 'default' : 'outline'}
              onClick={() => setFilterSeverity('high')}
              className="bg-[#1E1E1E] border-orange-500/30 text-orange-500"
            >
              Alto
            </Button>
            <Button
              variant={filterSeverity === 'medium' ? 'default' : 'outline'}
              onClick={() => setFilterSeverity('medium')}
              className="bg-[#1E1E1E] border-yellow-500/30 text-yellow-500"
            >
              Medio
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredIncidents.map((incident, index) => (
            <IncidentCard key={incident.id} incident={incident} index={index} />
          ))}
        </div>

        {filteredIncidents.length === 0 && (
          <div className="text-center py-12">
            <AlertCircle className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400">No se encontraron incidentes</p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default IncidentManagement;