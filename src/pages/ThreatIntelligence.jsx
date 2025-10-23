import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Brain, TrendingUp, AlertTriangle, FileText } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/components/ui/use-toast';
import TimelineEvent from '@/components/threat/TimeLineEvent';
import AnomalyCard from '@/components/threat/AnomalyCard';

const ThreatIntelligence = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const timelineEvents = [
    {
      time: '14:23:45',
      type: 'critical',
      title: 'Intento de acceso no autorizado',
      description: 'IP 192.168.1.45 intentó acceder al servidor de base de datos',
      details: 'Usuario: admin | Intentos: 15 | Protocolo: SSH'
    },
    {
      time: '13:45:12',
      type: 'warning',
      title: 'Tráfico anómalo detectado',
      description: 'Volumen inusual de tráfico HTTPS saliente desde 10.0.0.127',
      details: 'Volumen: 2.5GB | Destino: 45.67.89.123 | Puerto: 443'
    },
    {
      time: '12:15:33',
      type: 'critical',
      title: 'Malware identificado',
      description: 'Ransomware detectado en WS-FINANCE-07',
      details: 'Hash: a3f5b2c1... | Familia: Ryuk | Estado: Contenido'
    },
    {
      time: '11:30:21',
      type: 'info',
      title: 'Escaneo de puertos',
      description: 'Escaneo sistemático desde 203.45.67.89',
      details: 'Puertos: 22, 80, 443, 3389 | Herramienta: Nmap'
    },
    {
      time: '10:05:18',
      type: 'warning',
      title: 'Phishing detectado',
      description: 'Correo sospechoso dirigido a departamento financiero',
      details: 'Remitente: ceo@suspicious.com | Adjuntos: invoice.exe'
    }
  ];

  const anomalies = [
    {
      title: 'Comportamiento anómalo de usuario',
      severity: 'high',
      description: 'Usuario admin accediendo a recursos fuera de horario laboral',
      timestamp: '2024-01-15 02:34:12',
      confidence: 87
    },
    {
      title: 'Patrón de tráfico inusual',
      severity: 'medium',
      description: 'Incremento del 300% en peticiones DNS desde subnet 10.0.5.0/24',
      timestamp: '2024-01-15 01:15:45',
      confidence: 72
    },
    {
      title: 'Acceso a recursos sensibles',
      severity: 'critical',
      description: 'Múltiples intentos de acceso a archivos de configuración del sistema',
      timestamp: '2024-01-15 00:45:33',
      confidence: 94
    }
  ];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      toast({
        title: "Búsqueda iniciada",
        description: `Buscando: ${searchQuery}`,
      });
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Threat Intelligence</h1>
          <p className="text-gray-400 mt-1">Análisis y correlación de eventos de seguridad</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
      >
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Search className="w-5 h-5 text-[#007BFF]" />
          Búsqueda Avanzada
        </h2>
        <div className="flex gap-4">
          <Input
            type="text"
            placeholder="Buscar por IP, hash, usuario, fecha..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="flex-1 bg-[#1E1E1E] border-[#007BFF]/30 text-white"
          />
          <Button 
            onClick={handleSearch}
            className="bg-[#007BFF] hover:bg-[#0056b3]"
          >
            Buscar
          </Button>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-sm text-gray-400">Búsquedas rápidas:</span>
          {['192.168.1.45', 'admin', 'SSH', 'Última hora'].map((tag) => (
            <button
              key={tag}
              onClick={() => setSearchQuery(tag)}
              className="px-3 py-1 bg-[#1E1E1E] border border-[#007BFF]/30 rounded-full text-sm text-gray-300 hover:bg-[#007BFF]/20 transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </motion.div>

      <Tabs defaultValue="timeline" className="w-full">
        <TabsList className="bg-[#121212] border border-[#007BFF]/30">
          <TabsTrigger value="timeline" className="data-[state=active]:bg-[#007BFF]">
            Timeline de Eventos
          </TabsTrigger>
          <TabsTrigger value="anomalies" className="data-[state=active]:bg-[#007BFF]">
            Comportamiento Anómalo
          </TabsTrigger>
          <TabsTrigger value="reports" className="data-[state=active]:bg-[#007BFF]">
            Reportes
          </TabsTrigger>
        </TabsList>

        <TabsContent value="timeline" className="mt-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
          >
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#007BFF]" />
              Correlación de Eventos - Últimas 24 horas
            </h2>
            <div className="space-y-4">
              {timelineEvents.map((event, index) => (
                <TimelineEvent key={index} event={event} index={index} />
              ))}
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="anomalies" className="mt-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
          >
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <Brain className="w-5 h-5 text-[#007BFF]" />
              Detección de Anomalías
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {anomalies.map((anomaly, index) => (
                <AnomalyCard key={index} anomaly={anomaly} index={index} />
              ))}
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="reports" className="mt-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-[#121212] border border-[#007BFF]/30 rounded-lg p-6"
          >
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#007BFF]" />
              Reportes Automáticos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'Reporte Diario de Amenazas', date: '15 Enero 2024', status: 'Generado' },
                { title: 'Análisis Semanal de Vulnerabilidades', date: '14 Enero 2024', status: 'Generado' },
                { title: 'Resumen Mensual de Incidentes', date: '1 Enero 2024', status: 'Generado' },
                { title: 'Reporte de Cumplimiento ISO 27001', date: 'En progreso', status: 'Generando' },
              ].map((report, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#1E1E1E] border border-[#007BFF]/30 rounded-lg p-4 hover:border-[#007BFF] transition-colors cursor-pointer"
                  onClick={() => toast({ description: "🚧 Esta función no está implementada aún! 🚀" })}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-white font-semibold mb-1">{report.title}</h3>
                      <p className="text-gray-400 text-sm">{report.date}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs ${
                      report.status === 'Generado' 
                        ? 'bg-green-500/20 text-green-500' 
                        : 'bg-yellow-500/20 text-yellow-500'
                    }`}>
                      {report.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ThreatIntelligence;